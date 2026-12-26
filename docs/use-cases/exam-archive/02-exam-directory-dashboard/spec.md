# Technical specification

## Architecture and data flow

1. **Server-side catalog & directory service:** Resolves faculties, departments, courses, and valid terms against a versioned taxonomy catalog. Rejects mismatched combinations (for example a course outside the selected faculty) with `400`.
2. **Independent origin projections:** The dashboard calls typed server-side projection queries for each origin separately:
   - `past-exam` → approved archive metadata only (`sourceUrl`, `rightsCleared: true`, `sitting`).
   - `recalled-question` → approved anonymous groups only (`anonymousPublic: true`, no owner ID, email, timestamps, or moderator notes).
   - `ai-practice-exam` → academic-reviewer-approved synthetic sets only (`disclosure`, `groundedInTerms`, `modelDisclosure`, `humanReviewed: true`).
3. **Summary counts:** Returns separate counters per origin for each faculty, department, course, and term—mirroring the structure demonstrated by `scripts/taxonomy-summary.mjs`. Never merge counts into a single ambiguous "exams" number when listing official availability.
4. **Search & pagination:** Cursor-based pagination per origin tab with deterministic sorting (`term DESC`, `courseCode ASC`, `sitting ASC`). Search operates on approved public metadata fields only—never on private drafts, rejected revisions, raw prompts, or moderation notes.
5. **Takedown & cache invalidation:** Every list, detail, count, and redirect rechecks publication state and exact approved revision. Withdrawing an item blocks access immediately and triggers asynchronous cache and search-index purging (aligned with [01-faculty-exam-archive](../01-faculty-exam-archive/spec.md) and [AI generation quality runbook](../../../runbooks/ai-generation-quality.md)).
6. **Dashboard session boundary:** If the dashboard is gated behind university login (open decision #3), validate the session using [02-university-auth-and-dashboard](../../student-contributions/02-university-auth-and-dashboard/spec.md) and set `Cache-Control: private, no-store` on personalized views. Never mix user profile fields into cached catalog responses.

## Open technical assumptions

- **Stack (decided, see the [tech stack rule](../../../rules/12-tech-stack.md)):** Next.js 15 App Router, React 19, TypeScript, Custom CSS + `styled-components`, `lucide-react`, `recharts` for coverage charts, `jspdf` for approved exports, and Supabase PostgreSQL with strict RLS policies enforcing public-projection separation. Search backend and caching strategy remain open.

## Implementation mapping on Supabase

- **Tables:** `faculties`, `departments`, `courses`, `course_department_map`, and one table per origin (`past_exams`, `recalled_question_groups`, `ai_practice_exams`) with `revision`, `approved_revision`, `approved_role`, `state`, and `withdrawn_at`. RLS is enabled on all of them with **no direct `select` grant** to `anon` or `authenticated`.
- **Public projections:** One `security definer` view or RPC per origin (for example `directory_past_exams(filters…)`) returns only rows where `state = 'published'`, `approved_revision = revision`, the approval role matches the origin, and `withdrawn_at is null`, plus only that origin's projection columns. This puts the visibility recheck in the database on every read, so withdrawal takes effect immediately.
- **Server access:** Route Handlers and Server Components call the projections through the server Supabase client after `auth.getUser()` (if the login gate is enabled). Summary counts come from a separate RPC returning `{ pastExam, recalledQuestion, aiPracticeExam }`.
- **Charts and export:** `recharts` coverage charts render per-origin series from the summary RPC. `jspdf` exports are limited to AI practice sheets and summaries, with disclosures embedded.
- Confirm exact package versions, EU region, and the `styled-components` SSR registry against official documentation before implementation.
- Real exam PDFs, leaked papers, and student PII must never be committed to Git; all tests and preview indexes use synthetic `example-*` records and `.invalid` URLs.
