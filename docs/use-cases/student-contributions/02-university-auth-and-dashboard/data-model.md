# Data model

All authentication and account tables live strictly in **private operational storage**, separate from `past-exam`, `recalled-question`, and `ai-practice-exam` public projection tables.

**Supabase mapping:** `users`, `sessions`, and `auth_tokens` below describe the required properties. Supabase Auth provides them as `auth.users` (bcrypt password hash, `email_confirmed_at`), `auth.sessions`/refresh tokens, and its single-use email OTP tokens. Studi AI adds `public.profiles` (`id` → `auth.users.id`, `role`, `preferred_locale`, `status`, timestamps) and `public.role_audit_log`, both with RLS enabled. No Studi AI table stores passwords or tokens.

- **`users` (private):**
  - `id` — opaque internal UUID/identifier (never exposed publicly)
  - `emailNormalized` — unique lowercase university email (restricted; never returned in public views or logs)
  - `passwordHash` — adaptive password hash string (never returned by any API)
  - `role` — enum: `student` (default), `curator`, `moderator`, `academic-reviewer`
  - `preferredLocale` — `en` or `de`
  - `status` — `pending_verification`, `active`, `suspended`, `deleted`
  - `emailVerifiedAt` — timestamp or `null`
  - `createdAt`, `updatedAt`, `deletedAt`
- **`sessions` (private):**
  - `id` — opaque session record ID
  - `userId` — foreign key to `users.id`
  - `tokenHash` — hashed opaque session token (unique index)
  - `expiresAt`, `lastSeenAt`, `revokedAt`
- **`auth_tokens` (private, single-use):**
  - `id`, `userId`, `purpose` (`verify_email` | `reset_password`)
  - `tokenHash` — hashed high-entropy token (unique index)
  - `expiresAt`, `consumedAt`, `createdAt`
- **`role_audit_log` (restricted operational log):**
  - `id`, `targetUserId`, `actorUserId`, `previousRole`, `newRole`, `reason`, `createdAt`
- **Indexes & invariants:**
  - Unique index on `users.emailNormalized` (while active/pending; scrub or tombstone safely on deletion according to retention policy).
  - Never store matriculation numbers, real names, or exam PDFs in auth records unless approved by a separate privacy decision.
  - Public archive and recollection projections must omit `userId`, `emailNormalized`, and all auth metadata.
  - Synthetic test users must use reserved `.invalid` email addresses (for example `student@example.invalid`) and never real Passau accounts.
