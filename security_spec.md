# Security Specification (Phase 0 — Payload-First Security TDD)

## 1. Data Invariants
1. A `UserProfile` at `/users/{userId}` can only be read, created, updated, or deleted by the verified authenticated owner (`request.auth.uid == userId && request.auth.token.email_verified == true`).
2. A `QuizSession` at `/users/{userId}/sessions/{sessionId}` cannot exist without an existing parent `/users/{userId}` owned by `request.auth.uid`.
3. `QuizSession` documents are immutable once completed (`allow update: if false`).
4. All timestamps (`createdAt`, `updatedAt`) MUST equal `request.time` on write; `createdAt` and `uid` are immutable on update.
5. No shadow fields or oversized strings/arrays are permitted (`hasOnly`, `.size()` bounds on every string and array).

## 2. Dirty Dozen Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated read** of `/users/u1` (`request.auth == null`).
2. **Cross-user profile read** (`auth.uid == 'u2'` reading `/users/u1`).
3. **Unverified email write** (`email_verified == false` creating `/users/u1`).
4. **Identity spoofing** (`auth.uid == 'u1'` writing `uid: 'u2'` in `/users/u1`).
5. **Shadow field injection** on create (`isAdmin: true` added to `/users/u1`).
6. **Oversized document ID** (`/users/u1/sessions/<150-char-id>`).
7. **Orphaned session write** (creating `/users/u1/sessions/s1` when `/users/u1` does not exist).
8. **Session mutation after completion** (updating `accuracyPct: 100` on existing `/users/u1/sessions/s1`).
9. **Client-forged timestamp** (`createdAt` set to past date instead of `request.time`).
10. **Immutable field tampering** (updating `uid` or `createdAt` on `/users/u1`).
11. **Array flooding** (`doneModules` with 50 items or `seenQuestionIds` with 500 items or `items` with 120 items).
12. **Value poisoning on whitelisted key** (updating `displayName` to a 500-character string or non-string boolean).
