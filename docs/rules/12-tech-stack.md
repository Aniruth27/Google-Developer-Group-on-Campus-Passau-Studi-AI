# Tech stack

Studi AI is built on the stack below. Use these tools for new work. Changing a stack entry needs its own reviewed specification PR. Check the official documentation for the pinned major version before writing code.

## Frontend

- **Next.js 15 (App Router)** with **React 19** and **TypeScript** (`strict`). Use Server Components by default. Add `"use client"` only where a component needs state, effects, or browser APIs.
- **Custom CSS + `styled-components`.** Use CSS custom properties for design tokens (colors, spacing, light/dark themes) and `styled-components` for component styles. Register styles through a `useServerInsertedHTML` style registry in the root layout so App Router SSR does not flash unstyled content. `styled-components` runs only in Client Components.
- **`lucide-react`** for icons. Decorative icons get `aria-hidden`. An icon never replaces a text label for exam origin (see [localization and accessibility](08-localization-and-accessibility.md)).
- **`recharts`** for coverage and analytics charts (Client Components only). Every chart has a text or table alternative, and charts never merge counts across `past-exam`, `recalled-question`, and `ai-practice-exam`.
- **`jspdf`** for client-side PDF export of approved synthetic material only (for example AI practice sheets with their EN/DE disclosure printed on every page). Never use it to reproduce copyrighted exam papers (see [privacy, copyright and data](06-privacy-copyright-and-data.md)).

## Backend

- **Next.js 15 Route Handlers (`app/api/**/route.ts`), Server Actions, and Middleware** on the Node.js runtime. Handlers and actions stay thin. Validation, authorization, and public projections live in typed server-side services (see [data architecture](09-data-architecture-and-public-reads.md)).
- **Supabase**:
  - **Supabase Auth** for university-email sign-up, email verification, login, logout, and password reset. Session cookies are managed with `@supabase/ssr` and refreshed in Middleware. Server code calls `supabase.auth.getUser()` (which revalidates the token) before trusting a session. Never trust `getSession()` alone on the server.
  - **Supabase PostgreSQL** with **Row Level Security enabled on every table**. Private tables (profiles, roles, submissions, reports, audit logs) are never readable through public projections. Public reads go through views or RPCs that return only the approved projection for one exam origin.
  - The **service-role / secret key** is used only in server code, never in Client Components, and never with a `NEXT_PUBLIC_` prefix.
  - Schema changes ship as SQL migrations under `supabase/migrations/`. Seeds use synthetic `example-*` data and `.invalid` URLs only.
  - Host the Supabase project in an **EU region** (GDPR).

## Still open (decide in the owning use case)

Validation library (proposed `zod`), EN/DE i18n approach (proposed typed dictionaries), transactional email/SMTP provider for Supabase Auth, rate-limit store, test tooling (proposed Vitest + Playwright), hosting provider, and the LLM provider for Milestones 2–3.
