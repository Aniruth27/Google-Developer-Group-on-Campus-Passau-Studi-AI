# University email authentication and student dashboard

- **Status:** Proposed for review (Milestone 1 specification PR)
- **Owner:** Pending assignment (auth and platform lead)
- **Reviewers:** Chapter code owners (`@SerhatKumas`, `@Udalmia`) and designated privacy/GDPR reviewer
- **Personas:** Prospective University of Passau student, signed-in student, curator, moderator, academic reviewer

## Problem and outcome

Studi AI requires authenticated student accounts before enabling private dashboard state, recalled-question submissions, or AI study tools. Students need a straightforward sign-up and login flow using their university email address and password, plus a unified dashboard home that connects them to all faculties, departments, courses, and exam origins.

This use case defines account registration, university email verification, login/logout, password reset, session security, role-based access boundaries, and account deletion so Milestone 1 can be built securely without leaking student identities into public archive or fixture data.

## Scope

**In scope**
- Sign-up with an approved university email domain and password, email verification before dashboard access, login, logout, and password reset.
- Server-side session management and role checks (`student`, `curator`, `moderator`, `academic-reviewer`).
- Authenticated dashboard shell linking to the [exam directory dashboard](../../exam-archive/02-exam-directory-dashboard/description.md), future [recalled-question submissions](../01-recalled-question-submission/description.md), and [AI practice library](../../ai-exam-generation/01-ai-practice-exam-generator/description.md).
- Self-service account deletion aligned with GDPR and the [privacy and rights runbook](../../../runbooks/privacy-and-rights.md).

**Out of scope**
- Recalled-question authoring and moderation UI (covered by [01-recalled-question-submission](../01-recalled-question-submission/description.md)).
- AI-assisted exam uploads and duplicate prevention (planned for Milestone 2).
- AI practice exam generation jobs (covered by [01-ai-practice-exam-generator](../../ai-exam-generation/01-ai-practice-exam-generator/description.md)).
- University SSO integration (Microsoft Entra ID / Azure AD or Shibboleth — recorded as an open decision below).

## Proposed tech stack (for review)

Not yet finalized until approved in this specification PR:

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Custom CSS + `styled-components`, `lucide-react` (icons), `recharts` (charts/analytics), `jspdf` (PDF generation for approved exports such as study/practice sheets).
- **Backend:** Next.js 15 API Routes, Server Actions & Middleware (Node.js runtime).
- **Auth & database:** Supabase (Supabase Auth for university email/password, verification, and password reset; PostgreSQL with Row Level Security for strict table isolation).
- **Note for team review:** The chapter website reference snapshot (`docs/reference/website-aidd/`) uses Next.js 16+ and Tailwind CSS v4—confirm whether Studi AI intentionally standardizes on Next.js 15 + `styled-components` instead. Also confirm the EU hosting region (GDPR), validation library (e.g. `zod`), i18n library (`next-intl` or typed EN/DE dictionary), transactional email (Supabase SMTP / Resend), rate limiting, testing stack (Vitest + Playwright), and future LLM provider.

## Open decisions (confirm before implementation)

1. Approve or revise the proposed tech stack above (including EU hosting region, validation, i18n, email/SMTP provider, rate limiting, and testing tools).
2. Exact allowlist of accepted university email domains (for example `@uni-passau.de` and `@ads.uni-passau.de`) and whether alumni or guest accounts are excluded.
3. Whether university email/password auth stays permanent or transitions to official university SSO later (investigate Microsoft Entra ID / Azure AD and Shibboleth options with the university).
4. Whether matriculation numbers are explicitly excluded (recommended default: do not collect).
5. Session lifetime, idle timeout, and whether MFA is required for `moderator` and `academic-reviewer` roles.
6. Account retention window for unverified sign-ups and audit-log retention after account deletion.
