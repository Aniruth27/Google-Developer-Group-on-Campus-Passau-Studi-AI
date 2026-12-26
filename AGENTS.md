# Studi AI Agent Rules

Read the [engineering directive](docs/agents/AGENTS.md), [rules](docs/rules/README.md), [audit playbooks](docs/audit/README.md), and relevant project skills under `.agents/skills/`.

1. Work on a scoped `feat/`, `fix/`, or `chore/` branch. Direct development, commits, and pushes on `main` are prohibited.
2. Locate or prepare the [eight-file use case](docs/use-cases/README.md) and obtain review before implementation. Use the [tech stack](docs/rules/12-tech-stack.md) and verify official framework, Supabase, and AI SDK documentation for the pinned versions.
3. Never commit real exam PDFs, leaked papers, student emails, matriculation numbers, or examiner personal data to Git. Use synthetic fixtures (`example-*` slugs, `.invalid` URLs) in Git and tests.
4. Keep `past-exam`, `recalled-question`, and `ai-practice-exam` strictly distinct in storage, approval queues, APIs, and UI labels. Never present AI-generated or recalled content as an official past exam.
5. Require authenticated student login for recalled-question submissions, server-side ownership/role checks, and human moderation (`moderator` or `academic-reviewer`) on the exact revision before public release. Keep contributor identities anonymous in public views.
6. Label every AI-generated exam clearly in EN and DE (`AI-generated practice exam` / `KI-generierte Übungsklausur`) with model/grounding disclosure. Do not send copyrighted papers or student PII to unapproved AI providers.
7. Respect university exam integrity and German copyright law (UrhG). Enforce takedown and cache invalidation across all public routes and search indexes.
8. Run `npm run audit && npm run lint && npm run build` and `npm test` before requesting review.
