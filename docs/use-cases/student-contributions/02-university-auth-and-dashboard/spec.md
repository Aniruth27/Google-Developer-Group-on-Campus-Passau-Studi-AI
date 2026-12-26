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
- Framework, auth library/provider, database engine, email service, and hosting remain proposed for review (target proposal: Next.js 15 App Router + React 19 + TypeScript + Supabase Auth/PostgreSQL with Row Level Security enabled on every private table, hosted in an EU region for GDPR). Verify official documentation for the exact selected versions—including Supabase SSR cookie handling with Next.js Middleware/Server Actions and `styled-components` App Router SSR setup—before implementation.
