/**
 * Phase 0: Firestore Security Rules Verification Spec for Dirty Dozen Payloads
 */
export interface SecurityTestCase {
  id: number;
  name: string;
  collection: 'examSubmissions' | 'studentRoster';
  docId: string;
  operation: 'create' | 'update' | 'delete' | 'list';
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_TESTS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated create submission',
    collection: 'examSubmissions',
    docId: 'sub_1',
    operation: 'create',
    auth: null,
    payload: { submissionId: 'sub_1' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified email create submission',
    collection: 'examSubmissions',
    docId: 'sub_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'student@example.com', email_verified: false },
    payload: { submissionId: 'sub_1', authorUid: 'u1' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Identity spoofing authorUid mismatch',
    collection: 'examSubmissions',
    docId: 'sub_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'student@example.com', email_verified: true },
    payload: { submissionId: 'sub_1', authorUid: 'u2' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow field injection',
    collection: 'examSubmissions',
    docId: 'sub_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'student@example.com', email_verified: true },
    payload: { submissionId: 'sub_1', authorUid: 'u1', ghostField: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Path ID mismatch with payload submissionId',
    collection: 'examSubmissions',
    docId: 'sub_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'student@example.com', email_verified: true },
    payload: { submissionId: 'sub_other', authorUid: 'u1' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Oversized playerName > 120 chars',
    collection: 'examSubmissions',
    docId: 'sub_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'student@example.com', email_verified: true },
    payload: {
      submissionId: 'sub_1',
      authorUid: 'u1',
      playerName: 'A'.repeat(200),
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Score out of bounds (> 10)',
    collection: 'examSubmissions',
    docId: 'sub_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'student@example.com', email_verified: true },
    payload: {
      submissionId: 'sub_1',
      authorUid: 'u1',
      score: 12.5,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Forged createdAt timestamp',
    collection: 'examSubmissions',
    docId: 'sub_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'student@example.com', email_verified: true },
    payload: {
      submissionId: 'sub_1',
      authorUid: 'u1',
      createdAt: 123456789,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Update immutable exam submission',
    collection: 'examSubmissions',
    docId: 'sub_1',
    operation: 'update',
    auth: { uid: 'u1', email: 'student@example.com', email_verified: true },
    payload: { score: 10 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Invalid classroomCode pattern in studentRoster',
    collection: 'studentRoster',
    docId: 'st_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'student@example.com', email_verified: true },
    payload: {
      studentId: 'st_1',
      authorUid: 'u1',
      classroomCode: 'INVALID/CODE!',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Unauthorized delete by non-owner non-admin',
    collection: 'examSubmissions',
    docId: 'sub_1',
    operation: 'delete',
    auth: { uid: 'u_intruder', email: 'intruder@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Update immutable studentRoster record',
    collection: 'studentRoster',
    docId: 'st_1',
    operation: 'update',
    auth: { uid: 'u1', email: 'student@example.com', email_verified: true },
    payload: { name: 'Hacked' },
    expected: 'PERMISSION_DENIED',
  },
];
