# Security Specification (Phase 0: Payload-First Security TDD)

## 1. Data Invariants

1. **Default-Deny Catch-All**: Every path not explicitly matched is denied (`allow read, write: if false;`).
2. **Verified Authentication & Identity Integrity**:
   - Every write operation requires an authenticated, email-verified user (`request.auth != null && request.auth.token.email_verified == true`).
   - `authorUid` in incoming payloads MUST strictly equal `request.auth.uid`.
   - Path variable IDs (`{submissionId}`, `{studentId}`) MUST match `^[a-zA-Z0-9_\-]+$` with length `1..128` and equal the corresponding ID field inside the document (`incoming().submissionId == submissionId`, `incoming().studentId == studentId`).
3. **Strict Key & Volumetric Boundaries**:
   - `ExamSubmission` documents MUST contain exact required keys (`hasAll` and `hasOnly`), bounded strings (`playerName <= 120`, `className <= 40`, `examTitle <= 120`, `classroomCode <= 64`), bounded numbers (`0 <= score <= 10`, `0 <= timeSpentSeconds <= 10800`), and server timestamp `createdAt == request.time`.
   - `StudentRoster` documents MUST contain exact required keys (`hasAll` and `hasOnly`), bounded strings (`name <= 120`, `className <= 40`, `classroomCode <= 64`), and server timestamp `createdAt == request.time`.
4. **Secure List Queries**:
   - `allow list` on `/examSubmissions/{submissionId}` and `/studentRoster/{studentId}` MUST evaluate `resource.data.classroomCode == 'KHOI12_2027' || resource.data.authorUid == request.auth.uid || isAdmin()` so queries are strictly scoped by rule evaluation.
5. **Immutable Submissions**:
   - Exam submissions are immutable once created (`allow update: if false`), and only the teacher admin (`nnthanhbtx@gmail.com` or `/admins/{uid}`) or original author can delete a record.

## 2. The "Dirty Dozen" Payloads

1. **Unauthenticated Write**: Creating `/examSubmissions/sub_1` with `request.auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Write**: Creating `/examSubmissions/sub_1` with `email_verified == false` -> `PERMISSION_DENIED`.
3. **Identity Spoofing (`authorUid` mismatch)**: Setting `authorUid: "user_b"` when authenticated as `"user_a"` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection**: Including extra key `"isAdmin": true` in `/examSubmissions/sub_1` -> `PERMISSION_DENIED`.
5. **Path ID Poisoning**: Creating `/examSubmissions/sub_1` where `payload.submissionId == "sub_2"` -> `PERMISSION_DENIED`.
6. **Oversized String ("Denial of Wallet")**: Setting `playerName` to a 500-character string (`> 120`) -> `PERMISSION_DENIED`.
7. **Score Out of Bounds**: Setting `score: 15` (`> 10`) or `score: -1` -> `PERMISSION_DENIED`.
8. **Forged Client Timestamp**: Setting `createdAt` to a past timestamp instead of `request.time` -> `PERMISSION_DENIED`.
9. **Unauthorized Mutation of Terminal Submission**: Attempting `updateDoc` on an existing `/examSubmissions/sub_1` -> `PERMISSION_DENIED`.
10. **Invalid Classroom Code Pattern**: Setting `classroomCode: "BAD/CODE!"` -> `PERMISSION_DENIED`.
11. **Unauthorized Delete by Non-Owner/Non-Admin**: User B attempting to delete User A's submission -> `PERMISSION_DENIED`.
12. **Unscoped List Query**: Attempting to list `/examSubmissions` without matching `classroomCode == 'KHOI12_2027'` or `authorUid` -> `PERMISSION_DENIED`.
