---
name: use-case-spec
description: Create or update an eight-file feature specification under docs/use-cases/ before implementing any Studi AI feature.
---

# Use-case specification workflow

1. Choose the owning category under `docs/use-cases/`:
   - `exam-archive/` — faculty/department/course taxonomy, past exam archive metadata, search, filters, takedowns.
   - `student-contributions/` — authenticated student login, recalled-question submissions, moderation queue, anonymity.
   - `ai-exam-generation/` — practice exam generation, prompt/grounding guardrails, quality evaluation, bilingual disclosure.
2. Create a numbered kebab-case directory (for example `02-bulk-moderation-queue`) and copy all eight files from `docs/use-cases/_template/`.
3. Fill all eight files with observable acceptance criteria, origin-separation invariants, privacy/UrhG boundaries, and open decisions.
4. Register the new use case in the category's `README.md`.
5. Run `npm run audit:use-cases && npm run lint` and obtain review before writing implementation code.
