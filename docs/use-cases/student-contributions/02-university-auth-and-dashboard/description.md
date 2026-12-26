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

## Tech stack (decided)

This use case follows the project [tech stack rule](../../../rules/12-tech-stack.md):

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Custom CSS + `styled-components`, `lucide-react` (icons), `recharts` (charts/analytics), `jspdf` (PDF generation for approved exports such as study/practice sheets).
- **Backend:** Next.js 15 API Routes (Route Handlers), Server Actions & Middleware (Node.js runtime).
- **Auth & database:** Supabase. Supabase Auth handles university email/password, verification, and password reset, with cookies managed by `@supabase/ssr`. PostgreSQL uses Row Level Security on every table for strict isolation.
- **Deliberate deviation from the website reference:** The chapter website snapshot (`docs/reference/website-aidd/`) uses Next.js 16+ and Tailwind CSS v4. Studi AI intentionally standardizes on Next.js 15 + `styled-components` as decided by the chapter leads.

## Open decisions (confirm before implementation)

1. Remaining infrastructure choices not fixed by the tech stack: Supabase EU region/project ownership, validation library (proposed `zod`), i18n approach (proposed typed EN/DE dictionaries), Supabase Auth SMTP provider, rate-limit store, and testing tools (proposed Vitest + Playwright).
2. Exact allowlist of accepted university email domains (for example `@uni-passau.de` and `@ads.uni-passau.de`) and whether alumni or guest accounts are excluded.
3. Whether university email/password auth stays permanent or transitions to official university SSO later (investigate Microsoft Entra ID / Azure AD and Shibboleth options with the university).
4. Whether matriculation numbers are explicitly excluded (recommended default: do not collect).
5. Session lifetime, idle timeout, and whether MFA is required for `moderator` and `academic-reviewer` roles.
6. Account retention window for unverified sign-ups and audit-log retention after account deletion.
