# Technical specification

## Trust boundaries and auth flow

1. **Registration:** Client submits `email`, `password`, and preferred `locale` (`en` or `de`) over HTTPS. Server normalizes email (lowercase, trim), validates syntax and the configured university domain allowlist, hashes the password using an approved adaptive algorithm (such as Argon2id or provider-managed equivalent), creates an unverified `student` record if absent, and dispatches a single-use verification link via the approved transactional email service. Responses return the same generic status whether or not the email already exists.
2. **Verification:** User opens the link containing an opaque, high-entropy token (stored hashed server-side with expiry). Server verifies token hash, expiry, and unused state atomically, marks `emailVerifiedAt`, invalidates any other pending verification tokens for that account, and redirects to sign-in.
3. **Login & session handling:** Server verifies email, password hash, verification state, and rate-limit counters. On success, it creates a new server-side session (or provider-verified signed token backed by revocation state) stored in an `HttpOnly`, `Secure`, `SameSite=Lax` cookie. Every protected route and API validates the session on the server before querying data.
4. **Password reset:** Request creates a hashed, short-lived, single-use reset token and returns a generic response. Completing reset atomically updates the password hash, marks the token used, and revokes all existing sessions for that account.
5. **Authorization:** A shared server-side guard checks authentication, email verification, and role (`student`, `curator`, `moderator`, `academic-reviewer`). Public archive projections never join or return auth tables.
6. **Dashboard shell:** Authenticated layout loads minimal session summary (`displayRole`, `locale`, verification state—no raw email in public caches) and links into the [exam directory dashboard](../../exam-archive/02-exam-directory-dashboard/description.md). Prevent shared CDN caching on authenticated HTML and API responses (`Cache-Control: private, no-store`).

## Operational controls and open infrastructure choices

- Store secrets (email API key, session signing secret, DB credentials) outside Git in environment configuration or a secret manager. Add placeholder key names only to `.env.example` after stack approval.
- Log security events (failed logins, lockouts, role grants, resets, deletions) without logging passwords, tokens, raw cookies, or full emails in shared debug logs.
- Purge expired unverified accounts and expired tokens on a scheduled job once retention windows are finalized.
- **Stack (decided, see the [tech stack rule](../../../rules/12-tech-stack.md)):** Next.js 15 App Router + React 19 + TypeScript on the Node.js runtime, with Supabase Auth and PostgreSQL. Row Level Security is enabled on every private table, and the project is hosted in an EU region for GDPR. Email service and hosting provider remain open.

## Implementation mapping on Supabase

- **Registration, verification, reset:** Server Actions call `supabase.auth.signUp`, `verifyOtp` (via the email link route `/auth/confirm`), `resetPasswordForEmail`, and `updateUser`. Supabase stores password hashes (bcrypt) and single-use, expiring email tokens. Before calling `signUp`, the Server Action rejects emails outside the allowlist. A `before insert` trigger on `auth.users` (or a Supabase Auth hook) enforces the same allowlist so direct API calls cannot bypass it.
- **Sessions:** `@supabase/ssr` stores the session in `HttpOnly`, `Secure`, `SameSite=Lax` cookies. Middleware refreshes tokens on every request and redirects unauthenticated users away from `/dashboard`. Server Components, Route Handlers, and Server Actions call `supabase.auth.getUser()` before reading private data. Logout calls `signOut()`, and a password change revokes other sessions with `signOut({ scope: 'others' })`.
- **Roles:** A private `public.profiles` table (`id` = `auth.users.id`, `role`, `preferred_locale`) is created by an `after insert` trigger with role `student`. RLS lets a user read only their own profile and denies all client writes to `role`. Role changes run through a `security definer` function callable only by admins, which writes `role_audit_log`.
- **CSRF:** Server Actions rely on Next.js origin checks. Custom Route Handler mutations verify the `Origin` header and `SameSite` cookies.
- **Account deletion:** A Server Action re-authenticates the user, then calls `auth.admin.deleteUser` with the secret key on the server only. Cascades remove the profile and private drafts.
- Verify the official documentation for Next.js 15, `@supabase/ssr`, and the `styled-components` App Router registry before implementation.
