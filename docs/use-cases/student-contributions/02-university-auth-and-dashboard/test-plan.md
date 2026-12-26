# Test plan

All automated tests use synthetic `.invalid` email addresses (such as `student@example.invalid`) and never real student credentials.

- **U1 (Registration & verification):**
  - Reject non-university email domains (e.g. `user@example.com`) and weak passwords with `422`.
  - Confirm unverified users cannot access protected dashboard APIs (`401`/`403`).
  - Confirm valid verification token activates account once and fails on replay (`400`/`410`).
  - Confirm expired verification tokens are rejected and resend stays rate-limited (`429`).
- **U2 (Login, logout & reset):**
  - Confirm identical generic responses on unknown email vs. wrong password vs. duplicate registration vs. password-reset request (no account enumeration).
  - Confirm session cookie flags (`HttpOnly`, `Secure`, `SameSite=Lax`) and session rotation on login.
  - Confirm logout and password reset revoke existing sessions immediately.
- **U3 (Authorization & role checks):**
  - Confirm unauthenticated requests to `/api/me`, dashboard data, and mutation routes return `401`.
  - Confirm submitting `role: "moderator"` or `role: "academic-reviewer"` during registration is ignored/rejected and always defaults to `student`.
  - Confirm `student` accounts receive `403` on moderator/reviewer endpoints.
- **U4 (Privacy & projection audit):**
  - Inspect `/api/me`, public archive, recollection, and dashboard payloads to confirm `passwordHash`, `tokenHash`, session tokens, and cross-user emails never appear.
  - Verify `Cache-Control: private, no-store` on authenticated responses.
- **U5 (Abuse & failure handling):**
  - Trigger rate limits on login/register/reset and verify `429`.
  - Confirm CSRF rejection on cookie-authenticated mutations missing/invalid origin or token.
  - Simulate email provider or auth DB outage and verify endpoints fail closed without leaking internals.
- **U6 (EN/DE & accessibility):**
  - Complete sign-up, login, error recovery, and logout using keyboard only in both English and German; verify focus moves to error summary and labels/announcements work with screen readers.
- **U7 (Account deletion):**
  - Confirm deletion requires fresh re-authentication, removes sessions/credentials, blocks subsequent login, and leaves public archive records intact and anonymized.
