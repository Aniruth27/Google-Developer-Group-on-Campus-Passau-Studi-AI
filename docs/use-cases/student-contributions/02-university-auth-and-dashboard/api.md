# API and integration contracts

All endpoints require HTTPS, return `Cache-Control: private, no-store`, enforce CSRF checks on cookie-authenticated mutations, and never expose internal user IDs or password hashes.

- **`POST /api/auth/register`**
  - Actor: unauthenticated visitor.
  - Input: `{ email, password, locale }`.
  - Validation: allowed university domain, password policy, rate limit.
  - Output: `202 Accepted` with generic confirmation message (prevents account enumeration). Returns `400`/`422` for invalid domain or weak password, `429` when throttled.
- **`POST /api/auth/verify-email`**
  - Actor: visitor with verification token.
  - Input: `{ token }`.
  - Output: `200 OK` on atomic single-use verification; `400`/`410` for invalid, expired, or already-used token.
- **`POST /api/auth/resend-verification`**
  - Actor: unauthenticated visitor (rate-limited by IP and email hash).
  - Input: `{ email }`.
  - Output: `202 Accepted` generic response. Returns `429` when throttled.
- **`POST /api/auth/login`**
  - Actor: unauthenticated visitor.
  - Input: `{ email, password }`.
  - Output: `200 OK` setting `HttpOnly`, `Secure`, `SameSite=Lax` session cookie and returning minimal projection `{ role, preferredLocale, emailVerified: true }`. Returns `401` with generic message for invalid credentials, `403` if email is unverified or account suspended (with generic guidance only after valid credentials check or safe flow), `429` when throttled.
- **`POST /api/auth/logout`**
  - Actor: authenticated user.
  - Output: `204 No Content`, revokes server session and clears cookie.
- **`POST /api/auth/password-reset/request`**
  - Actor: unauthenticated visitor (rate-limited).
  - Input: `{ email }`.
  - Output: `202 Accepted` generic response.
- **`POST /api/auth/password-reset/confirm`**
  - Actor: visitor with reset token.
  - Input: `{ token, newPassword }`.
  - Output: `200 OK`, updates hash, marks token consumed, revokes all active sessions. Returns `400`/`410` for invalid/expired token, `422` for weak password.
- **`GET /api/me`**
  - Actor: authenticated user.
  - Output: `200 OK` with `{ role, preferredLocale, emailVerifiedAt, canModerate, canReviewAcademic }` (no raw email unless explicitly needed on a private account page; never exposed to other users or public endpoints). Returns `401` when unauthenticated or session revoked.
- **`DELETE /api/me`**
  - Actor: authenticated user (requires fresh password confirmation or re-auth).
  - Output: `202`/`204`, revokes sessions, removes private drafts/credentials per retention policy, and queues anonymized cleanup.
- **Error envelope:** `{ code, messageKey }` localized on the client in EN and DE; never leak stack traces or SQL/provider internals.
