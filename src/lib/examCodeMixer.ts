import { Question, QuestionPartI, QuestionPartII, QuestionPartIII } from '../types';

export const EXAM_CODES_27XX = ['2701', '2702', '2703', '2704'] as const;
export type ExamCode27xx = (typeof EXAM_CODES_27XX)[number];

export interface ShuffledExamVariant {
  examId: number;
  baseExamTitle: string;
  examCode: ExamCode27xx;
  variantIndex: number; // 0 -> 2701, 1 -> 2702, 2 -> 2703, 3 -> 2704
  fullTitle: string; // e.g. "Đề 17 - Mã đề 2701"
  questions: Question[];
}

const LOCAL_SEQ_STORAGE_KEY = 'thpt2027_exam_code_seq_v1';

// Deterministic seeded PRNG (Mulberry32)
function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  const rng = createSeededRng(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

// 4 mutually disjoint derangement permutations for 4 items (Latin square)
// Guarantees that across 2701, 2702, 2703, 2704, no item stays in the same slot between variants
const LATIN_4: number[][] = [
  [0, 1, 2, 3],
  [1, 2, 3, 0],
  [2, 3, 0, 1],
  [3, 0, 1, 2],
];

// 4 mutually distinct permutations for 6 items (Part III)
const PERM_6_BY_VARIANT: number[][] = [
  [0, 1, 2, 3, 4, 5],
  [1, 3, 5, 0, 2, 4],
  [2, 5, 1, 4, 0, 3],
  [4, 0, 3, 5, 1, 2],
];

// 4 mutually distinct permutations for 12 items (Part I)
const PERM_12_BY_VARIANT: number[][] = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  [3, 7, 11, 1, 5, 9, 2, 6, 10, 0, 4, 8],
  [6, 10, 1, 4, 8, 11, 0, 3, 7, 9, 2, 5],
  [9, 4, 8, 10, 0, 2, 7, 11, 3, 5, 1, 6],
];

function applyVariantPermutation<T>(baseArr: T[], variantIdx: number, presetPerms: number[][]): T[] {
  const n = baseArr.length;
  if (n <= 1) return [...baseArr];
  const v = ((variantIdx % 4) + 4) % 4;

  if (n === 12 && presetPerms === PERM_12_BY_VARIANT) {
    return PERM_12_BY_VARIANT[v].map((idx) => baseArr[idx]);
  }
  if (n === 4 && presetPerms === LATIN_4) {
    return LATIN_4[v].map((idx) => baseArr[idx]);
  }
  if (n === 6 && presetPerms === PERM_6_BY_VARIANT) {
    return PERM_6_BY_VARIANT[v].map((idx) => baseArr[idx]);
  }

  // Fallback for custom question counts: cyclic shift + stride
  const shift = ((v + 1) * Math.max(1, Math.floor(n / 4))) % n || v % n;
  const result: T[] = [];
  for (let i = 0; i < n; i++) {
    result.push(baseArr[(i + shift) % n]);
  }
  return result;
}

function statementsHaveCrossReference(statements: { key: string; text: string }[]): boolean {
  const refRegex = /\b(ý|mệnh đề|câu|phương án|kết quả)\s*[a-d]\b/i;
  return statements.some((s) => refRegex.test(s.text || ''));
}

/**
 * Generates a specific shuffled variant (2701, 2702, 2703, or 2704) from a base exam.
 * Preserves the 3-part GDPT 2018 structure while shuffling questions within each part
 * and shuffling options A, B, C, D in Part I (and statements a, b, c, d in Part II when independent).
 */
export function buildShuffledExamVariant(
  examId: number,
  baseExamTitle: string,
  baseQuestions: Question[],
  examCode: ExamCode27xx
): ShuffledExamVariant {
  const variantIndex = Math.max(0, EXAM_CODES_27XX.indexOf(examCode));
  const cleanBaseTitle = stripExamCodeFromTitle(baseExamTitle);

  const partIBase = baseQuestions.filter((q): q is QuestionPartI => q.section === 'PART_I');
  const partIIBase = baseQuestions.filter((q): q is QuestionPartII => q.section === 'PART_II');
  const partIIIBase = baseQuestions.filter((q): q is QuestionPartIII => q.section === 'PART_III');

  // Seeded base ordering per examId so each base exam has its own baseline mix
  const numExamSeed = Number(examId) || 1;
  const seededPartI = seededShuffle(partIBase, numExamSeed * 101 + 17);
  const seededPartII = seededShuffle(partIIBase, numExamSeed * 211 + 31);
  const seededPartIII = seededShuffle(partIIIBase, numExamSeed * 307 + 47);

  // Permute questions distinctly for variantIndex (0 -> 2701, 1 -> 2702, 2 -> 2703, 3 -> 2704)
  const mixedPartIQuestions = applyVariantPermutation(seededPartI, variantIndex, PERM_12_BY_VARIANT);
  const mixedPartIIQuestions = applyVariantPermutation(seededPartII, variantIndex, LATIN_4);
  const mixedPartIIIQuestions = applyVariantPermutation(seededPartIII, variantIndex, PERM_6_BY_VARIANT);

  const optionKeys: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
  const statementKeys: ('a' | 'b' | 'c' | 'd')[] = ['a', 'b', 'c', 'd'];

  // 1. Rebuild Part I (IDs 1..12) with shuffled options A, B, C, D
  const finalPartI: QuestionPartI[] = mixedPartIQuestions.map((origQ, idx) => {
    const newId = idx + 1;
    const origOptions = origQ.options || [];
    if (origOptions.length !== 4) {
      return {
        ...origQ,
        id: newId,
      };
    }

    const origCorrectKey = origQ.correctAnswer;
    const origCorrectIdx = Math.max(
      0,
      origOptions.findIndex((o) => o.key === origCorrectKey)
    );

    // Use Latin square row based on (origQ.id + variantIndex) % 4 so the 4 variants
    // place the correct option at 4 different letters (A, B, C, D)!
    const permRow = LATIN_4[(origQ.id + variantIndex) % 4];
    const newOptions = permRow.map((oldIdx, newPos) => ({
      key: optionKeys[newPos],
      text: origOptions[oldIdx].text,
    }));

    const newCorrectPos = permRow.indexOf(origCorrectIdx);
    const newCorrectKey = optionKeys[newCorrectPos >= 0 ? newCorrectPos : 0];

    const baseExplanation = (origQ.explanation || '').replace(
      /\n*\*\(Mã đề 27\d{2}:.*?\)\*$/s,
      ''
    );
    const updatedExplanation = `${baseExplanation}\n\n*(Mã đề ${examCode}: Đáp án đúng là **${newCorrectKey}**)*`;

    return {
      ...origQ,
      id: newId,
      options: newOptions,
      correctAnswer: newCorrectKey,
      explanation: updatedExplanation,
    };
  });

  // 2. Rebuild Part II (IDs 13..16)
  const finalPartII: QuestionPartII[] = mixedPartIIQuestions.map((origQ, idx) => {
    const newId = finalPartI.length + idx + 1;
    const origStatements = origQ.statements || [];

    if (origStatements.length !== 4 || statementsHaveCrossReference(origStatements)) {
      return {
        ...origQ,
        id: newId,
      };
    }

    const permRow = LATIN_4[(origQ.id + variantIndex) % 4];
    const newStatements = permRow.map((oldIdx, newPos) => ({
      key: statementKeys[newPos],
      text: origStatements[oldIdx].text,
      correct: Boolean(origStatements[oldIdx].correct),
    }));

    const summaryKey = newStatements
      .map((s) => `${s.key}) ${s.correct ? 'Đúng' : 'Sai'}`)
      .join(' • ');
    const baseExplanation = (origQ.explanation || '').replace(
      /\n*\*\(Mã đề 27\d{2}:.*?\)\*$/s,
      ''
    );

    return {
      ...origQ,
      id: newId,
      statements: newStatements,
      explanation: `${baseExplanation}\n\n*(Mã đề ${examCode}: ${summaryKey})*`,
    };
  });

  // 3. Rebuild Part III (IDs 17..22)
  const finalPartIII: QuestionPartIII[] = mixedPartIIIQuestions.map((origQ, idx) => {
    const newId = finalPartI.length + finalPartII.length + idx + 1;
    return {
      ...origQ,
      id: newId,
    };
  });

  return {
    examId,
    baseExamTitle: cleanBaseTitle,
    examCode,
    variantIndex,
    fullTitle: `${cleanBaseTitle} - Mã đề ${examCode}`,
    questions: [...finalPartI, ...finalPartII, ...finalPartIII],
  };
}

/**
 * Generates all 4 shuffled variants (2701, 2702, 2703, 2704) for a base exam.
 */
export function buildAllFourExamVariants(
  examId: number,
  baseExamTitle: string,
  baseQuestions: Question[]
): ShuffledExamVariant[] {
  return EXAM_CODES_27XX.map((code) =>
    buildShuffledExamVariant(examId, baseExamTitle, baseQuestions, code)
  );
}

/**
 * Strips any "- Mã đề 27xx" or "(Mã đề 27xx)" suffix to recover the clean base exam title (e.g. "Đề 17").
 */
export function stripExamCodeFromTitle(rawTitle?: string): string {
  if (!rawTitle) return 'Đề 01';
  return rawTitle
    .replace(/\s*[-•|]\s*Mã\s*đề\s*27\d{2}/gi, '')
    .replace(/\s*\(\s*Mã\s*(?:đề\s*)?27\d{2}\s*\)/gi, '')
    .trim();
}

/**
 * Extracts the 27xx exam code from a submission examTitle if present (e.g. "2701").
 */
export function extractExamCodeFromTitle(rawTitle?: string): string | null {
  if (!rawTitle) return null;
  const match = rawTitle.match(/270[1-4]/);
  return match ? match[0] : null;
}

/**
 * Local round-robin sequence helper so that on the same browser or offline,
 * consecutive selections of the same base exam always rotate 2701 -> 2702 -> 2703 -> 2704.
 * Also avoids repeating `avoidCode` if provided (e.g., from the latest classroom submission).
 */
export function getNextLocalExamCode(
  examId: number,
  avoidCode?: string | null
): ExamCode27xx {
  let map: Record<string, number> = {};
  try {
    const raw = localStorage.getItem(LOCAL_SEQ_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') map = parsed;
    }
  } catch {}

  const key = `exam_${examId}`;
  const prevSeq = typeof map[key] === 'number' ? map[key] : -1;
  let nextSeq = prevSeq + 1;
  let candidate = EXAM_CODES_27XX[nextSeq % 4];

  if (avoidCode && candidate === avoidCode) {
    nextSeq += 1;
    candidate = EXAM_CODES_27XX[nextSeq % 4];
  }

  map[key] = nextSeq;
  try {
    localStorage.setItem(LOCAL_SEQ_STORAGE_KEY, JSON.stringify(map));
  } catch {}

  return candidate;
}

export function syncLocalExamCodeSeq(examId: number, assignedCode: ExamCode27xx): void {
  let map: Record<string, number> = {};
  try {
    const raw = localStorage.getItem(LOCAL_SEQ_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') map = parsed;
    }
  } catch {}

  const idx = EXAM_CODES_27XX.indexOf(assignedCode);
  if (idx >= 0) {
    map[`exam_${examId}`] = idx;
    try {
      localStorage.setItem(LOCAL_SEQ_STORAGE_KEY, JSON.stringify(map));
    } catch {}
  }
}
