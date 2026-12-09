import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  deleteDoc,
  collection,
  query,
  where,
  limit,
  onSnapshot,
  getDocFromServer,
  serverTimestamp,
  getDocs,
  runTransaction,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { LeaderboardEntry, StudentRecord } from '../types';
import { EXAM_CODES_27XX, ExamCode27xx } from './examCodeMixer';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const CLASSROOM_CODE = 'KHOI12_2027';
export const PUBLIC_STUDENT_AUTHOR_UID = 'PUBLIC_STUDENT_KHOI12';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Validate connection to Firestore on startup
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

export function sanitizeFirestoreId(rawId: string): string {
  const cleaned = String(rawId || '')
    .replace(/[^a-zA-Z0-9_\-]/g, '_')
    .slice(0, 120);
  return cleaned || `id_${Date.now()}`;
}

export async function signInWithGooglePopup(): Promise<User | null> {
  const provider = new GoogleAuthProvider();
  const res = await signInWithPopup(auth, provider);
  return res.user;
}

export async function signOutFirebase(): Promise<void> {
  await signOut(auth);
}

export { onAuthStateChanged };
export type { User };

export const MAX_CLOUD_RECORDS = 5000;

function roundTwoDecimals(val: unknown, minVal: number, maxVal: number): number {
  const num = Number(val ?? 0);
  if (Number.isNaN(num)) return minVal;
  const clamped = Math.min(maxVal, Math.max(minVal, num));
  return Math.round(clamped * 100) / 100;
}

export async function saveSubmissionToFirestore(
  entry: LeaderboardEntry
): Promise<void> {
  const authorUid = auth.currentUser?.uid
    ? sanitizeFirestoreId(auth.currentUser.uid)
    : PUBLIC_STUDENT_AUTHOR_UID;

  const submissionId = sanitizeFirestoreId(
    entry.id ||
      `sub_${entry.date || Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  );
  const path = `examSubmissions/${submissionId}`;

  const cleanPlayerName =
    String(entry.playerName || 'Học sinh').trim().slice(0, 120) || 'Học sinh';
  const cleanClassName =
    String(entry.className || '12A1').trim().toUpperCase().slice(0, 40) || '12A1';
  const cleanExamTitle =
    String(entry.examTitle || 'Đề 01').trim().slice(0, 120) || 'Đề 01';

  const payload = {
    submissionId,
    authorUid,
    classroomCode: CLASSROOM_CODE,
    playerName: cleanPlayerName,
    className: cleanClassName,
    examId: Math.max(1, Math.round(Number(entry.examId || 1))),
    examTitle: cleanExamTitle,
    score: roundTwoDecimals(entry.score, 0, 10),
    partIScore: roundTwoDecimals(entry.partIScore, 0, 3),
    partIIScore: roundTwoDecimals(entry.partIIScore, 0, 4),
    partIIIScore: roundTwoDecimals(entry.partIIIScore, 0, 3),
    totalCorrectPartI: Math.min(
      12,
      Math.max(0, Math.round(Number(entry.totalCorrectPartI ?? 0)))
    ),
    totalCorrectPartII: Math.min(
      4,
      Math.max(0, Math.round(Number(entry.totalCorrectPartII ?? 0)))
    ),
    totalCorrectPartIII: Math.min(
      6,
      Math.max(0, Math.round(Number(entry.totalCorrectPartIII ?? 0)))
    ),
    timeSpentSeconds: Math.min(
      10800,
      Math.max(0, Math.round(Number(entry.timeSpentSeconds || 0)))
    ),
    violationCount: Math.min(
      100,
      Math.max(0, Math.round(Number(entry.violationCount || 0)))
    ),
    submittedAtMs: Math.max(1, Math.round(Number(entry.date || Date.now()))),
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'examSubmissions', submissionId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveStudentToFirestore(
  student: StudentRecord
): Promise<void> {
  const authorUid = auth.currentUser?.uid
    ? sanitizeFirestoreId(auth.currentUser.uid)
    : PUBLIC_STUDENT_AUTHOR_UID;

  const studentId = sanitizeFirestoreId(student.id);
  const path = `studentRoster/${studentId}`;

  const cleanName =
    String(student.name || 'Học sinh').trim().slice(0, 120) || 'Học sinh';
  const cleanClassName =
    String(student.className || '12A1').trim().toUpperCase().slice(0, 40) || '12A1';

  const payload = {
    studentId,
    authorUid,
    classroomCode: CLASSROOM_CODE,
    name: cleanName,
    className: cleanClassName,
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'studentRoster', studentId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteStudentFromFirestore(
  studentId: string
): Promise<void> {
  const cleanId = sanitizeFirestoreId(studentId);
  const path = `studentRoster/${cleanId}`;

  try {
    await deleteDoc(doc(db, 'studentRoster', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteSubmissionFromFirestore(
  submissionId: string
): Promise<void> {
  const cleanId = sanitizeFirestoreId(submissionId);
  const path = `examSubmissions/${cleanId}`;

  try {
    await deleteDoc(doc(db, 'examSubmissions', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function clearAllSubmissionsFromFirestore(): Promise<void> {
  const path = 'examSubmissions';
  try {
    const q = query(
      collection(db, path),
      where('classroomCode', '==', CLASSROOM_CODE),
      limit(MAX_CLOUD_RECORDS)
    );
    const snap = await getDocs(q);
    const promises: Promise<void>[] = [];
    snap.forEach((docSnap) => {
      promises.push(deleteDoc(doc(db, path, docSnap.id)));
    });
    await Promise.all(promises);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchLatestFirestoreData(): Promise<{
  submissions: LeaderboardEntry[];
  students: StudentRecord[];
}> {
  const subQuery = query(
    collection(db, 'examSubmissions'),
    where('classroomCode', '==', CLASSROOM_CODE),
    limit(MAX_CLOUD_RECORDS)
  );
  const rosterQuery = query(
    collection(db, 'studentRoster'),
    where('classroomCode', '==', CLASSROOM_CODE),
    limit(MAX_CLOUD_RECORDS)
  );

  const [subSnap, rosterSnap] = await Promise.all([
    getDocs(subQuery),
    getDocs(rosterQuery),
  ]);

  const submissions: LeaderboardEntry[] = [];
  subSnap.forEach((docSnap) => {
    const d = docSnap.data();
    submissions.push({
      id: d.submissionId || docSnap.id,
      playerName: d.playerName || 'Học sinh',
      className: d.className || '12A1',
      examId: d.examId || 1,
      examTitle: d.examTitle || 'Đề 01',
      score: Number(d.score || 0),
      partIScore: Number(d.partIScore ?? 0),
      partIIScore: Number(d.partIIScore ?? 0),
      partIIIScore: Number(d.partIIIScore ?? 0),
      totalCorrectPartI: Number(d.totalCorrectPartI ?? 0),
      totalCorrectPartII: Number(d.totalCorrectPartII ?? 0),
      totalCorrectPartIII: Number(d.totalCorrectPartIII ?? 0),
      timeSpentSeconds: Number(d.timeSpentSeconds || 0),
      violationCount: Number(d.violationCount || 0),
      date: Number(d.submittedAtMs || Date.now()),
    });
  });

  const students: StudentRecord[] = [];
  rosterSnap.forEach((docSnap) => {
    const d = docSnap.data();
    students.push({
      id: d.studentId || docSnap.id,
      name: d.name || 'Học sinh',
      className: d.className || '12A1',
      createdAt: Date.now(),
    });
  });

  return { submissions, students };
}

export function subscribeToFirestoreSubmissions(
  onUpdate: (entries: LeaderboardEntry[], newlyAdded?: LeaderboardEntry[]) => void
): () => void {
  const path = 'examSubmissions';
  const q = query(
    collection(db, path),
    where('classroomCode', '==', CLASSROOM_CODE),
    limit(MAX_CLOUD_RECORDS)
  );

  let isInitialLoad = true;

  return onSnapshot(
    q,
    (snapshot) => {
      const list: LeaderboardEntry[] = [];
      const added: LeaderboardEntry[] = [];

      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          id: d.submissionId || docSnap.id,
          playerName: d.playerName || 'Học sinh',
          className: d.className || '12A1',
          examId: d.examId || 1,
          examTitle: d.examTitle || 'Đề 01',
          score: Number(d.score || 0),
          partIScore: Number(d.partIScore ?? 0),
          partIIScore: Number(d.partIIScore ?? 0),
          partIIIScore: Number(d.partIIIScore ?? 0),
          totalCorrectPartI: Number(d.totalCorrectPartI ?? 0),
          totalCorrectPartII: Number(d.totalCorrectPartII ?? 0),
          totalCorrectPartIII: Number(d.totalCorrectPartIII ?? 0),
          timeSpentSeconds: Number(d.timeSpentSeconds || 0),
          violationCount: Number(d.violationCount || 0),
          date: Number(d.submittedAtMs || Date.now()),
        });
      });

      if (!isInitialLoad) {
        snapshot.docChanges().forEach((change) => {
          if (change.type === 'added') {
            const d = change.doc.data();
            added.push({
              id: d.submissionId || change.doc.id,
              playerName: d.playerName || 'Học sinh',
              className: d.className || '12A1',
              examId: d.examId || 1,
              examTitle: d.examTitle || 'Đề 01',
              score: Number(d.score || 0),
              partIScore: Number(d.partIScore ?? 0),
              partIIScore: Number(d.partIIScore ?? 0),
              partIIIScore: Number(d.partIIIScore ?? 0),
              totalCorrectPartI: Number(d.totalCorrectPartI ?? 0),
              totalCorrectPartII: Number(d.totalCorrectPartII ?? 0),
              totalCorrectPartIII: Number(d.totalCorrectPartIII ?? 0),
              timeSpentSeconds: Number(d.timeSpentSeconds || 0),
              violationCount: Number(d.violationCount || 0),
              date: Number(d.submittedAtMs || Date.now()),
            });
          }
        });
      }

      isInitialLoad = false;
      onUpdate(list, added);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function subscribeToFirestoreRoster(
  onUpdate: (students: StudentRecord[]) => void
): () => void {
  const path = 'studentRoster';
  const q = query(
    collection(db, path),
    where('classroomCode', '==', CLASSROOM_CODE),
    limit(MAX_CLOUD_RECORDS)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: StudentRecord[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          id: d.studentId || docSnap.id,
          name: d.name || 'Học sinh',
          className: d.className || '12A1',
          createdAt: Date.now(),
        });
      });
      onUpdate(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

/**
 * Atomically claims the next exam code (2701 -> 2702 -> 2703 -> 2704 -> 2701)
 * in Firebase Cloud Firestore for a given base examId, ensuring that any 2 consecutive
 * students who choose the same base exam (even on different phones/computers)
 * always receive 2 different exam codes.
 */
export async function claimNextExamCodeFromFirestore(
  examId: number
): Promise<ExamCode27xx> {
  const cleanExamId = Math.max(1, Math.round(Number(examId || 1)));
  const counterId = sanitizeFirestoreId(`exam_${cleanExamId}`);
  const counterRef = doc(db, 'examCodeCounters', counterId);
  const path = `examCodeCounters/${counterId}`;

  const authorUid = auth.currentUser?.uid
    ? sanitizeFirestoreId(auth.currentUser.uid)
    : PUBLIC_STUDENT_AUTHOR_UID;

  try {
    const nextCode = await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(counterRef);
      if (!snap.exists()) {
        const firstCode: ExamCode27xx = EXAM_CODES_27XX[0];
        transaction.set(counterRef, {
          counterId,
          authorUid,
          classroomCode: CLASSROOM_CODE,
          examId: cleanExamId,
          seq: 0,
          lastCode: firstCode,
          updatedAt: serverTimestamp(),
        });
        return firstCode;
      }

      const data = snap.data();
      const prevSeq = Math.max(0, Math.round(Number(data.seq || 0)));
      const nextSeq = prevSeq + 1;
      const code: ExamCode27xx = EXAM_CODES_27XX[nextSeq % 4];

      transaction.update(counterRef, {
        authorUid,
        seq: nextSeq,
        lastCode: code,
        updatedAt: serverTimestamp(),
      });

      return code;
    });

    return nextCode;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
