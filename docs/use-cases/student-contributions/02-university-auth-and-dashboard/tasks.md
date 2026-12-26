# Implementation tasks

- [ ] Confirm open decisions with chapter leads: web framework, database, auth library/provider, email provider, hosting, allowed university email domain(s), and MFA/SSO plan (including investigating Microsoft Entra ID / Azure AD and Shibboleth).
- [ ] Assign an auth/platform owner and privacy/GDPR reviewer; obtain approval on this specification PR before writing implementation code.
- [ ] Verify official documentation for the selected framework and auth SDK versions; document secret key names in `.env.example` only (never commit real secrets).
- [ ] Build private auth schema, migrations, domain allowlist validation, password hashing, session management, and single-use hashed email/reset tokens.
- [ ] Implement `/api/auth/*` and `/api/me` endpoints with rate limits, CSRF protection, `Cache-Control: private, no-store`, and server-side role guards.
- [ ] Build localized (EN/DE) sign-up, verification, login, password-reset, account-deletion, and authenticated dashboard shell UI with full keyboard/screen-reader accessibility.
- [ ] Execute U1–U7 including negative auth, cross-user, wrong-role, CSRF, rate-limit, and privacy-projection checks using synthetic `.invalid` accounts.
- [ ] Update privacy notice, Impressum links, and retention/deletion cleanup job per the [privacy and rights runbook](../../../runbooks/privacy-and-rights.md) before launch.
