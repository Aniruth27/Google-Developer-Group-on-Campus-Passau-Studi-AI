# Implementation tasks

- [x] Tech stack decided (see the [tech stack rule](../../../rules/12-tech-stack.md)).
- [ ] Confirm open decisions with chapter leads: mock-exam classification, metadata-only vs. PDF file hosting (UrhG), auth-gated vs. public read access, and catalog source.
- [ ] Assign an archive lead and obtain approval on this specification PR before writing implementation code.
- [ ] Write Supabase migrations for the taxonomy and per-origin tables, RLS policies, and projection views/RPCs. Seed synthetic `example-*` data.
- [ ] Implement versioned catalog loader and taxonomy validation (supporting shared courses and historical renames).
- [ ] Implement `/api/catalog/tree`, `/api/directory/summary`, `/api/directory/items` (single explicit `origin`), and `/api/reports` with exact-revision visibility checks and takedown enforcement.
- [ ] Build the EN/DE dashboard directory UI with faculty/department/course/term drill-down, three strictly separated origin tabs, separate counts, empty-coverage vs. error states, and report dialog.
- [ ] Run D1–D7 integration and accessibility checks using synthetic `example-*` fixtures; confirm zero private fields leak into any public response.
- [ ] Update `scripts/audit/content.mjs` and tests only if a new approved exam kind (such as official lecturer mock exam) is added by team decision.
- [ ] Complete takedown cache-invalidation drill per the [moderation and takedown runbook](../../../runbooks/exam-moderation-and-takedown.md) before launch.
