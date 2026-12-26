# Test plan

Use synthetic `example-*` fixtures spanning at least two faculties, one shared cross-department course, a renamed department, multiple sittings within a term, and an empty term.

- **D1 (Taxonomy & filters):**
  - Verify cascading faculty → department → course → term filters and shared-course visibility across both mapped departments.
  - Confirm historical links resolve after a department/course rename.
  - Confirm mismatched filter combinations return `400`.
- **D2 (Strict origin separation):**
  - Seed all three origins for the same `(faculty, department, courseCode, term)`.
  - Verify `/api/directory/summary` returns separate counts and `/api/directory/items` rejects missing/combined origins with `400`.
  - Confirm UI never merges counts or renders recalled/AI items inside the `Past exams` tab.
- **D3 (Disclosures & anonymity):**
  - Verify `Past exam` / `Altklausur`, `Student recollection` / `Gedächtnisprotokoll`, and `AI-generated practice exam` / `KI-generierte Übungsklausur` appear in EN and DE.
  - Verify `recalled-question` payloads contain zero identity/private fields (`email`, `userId`, `studentId`, `matriculationNumber`, `privateNotes`).
  - Verify `ai-practice-exam` items display `groundedInTerms`, `modelDisclosure`, `humanReviewed`, and error warning.
- **D4 (Approval & takedown visibility):**
  - Seed an entry with stale approval (`approval.revision !== revision`) and verify it is excluded from summary counts, lists, and details.
  - Withdraw a published entry while cache eviction is delayed and confirm list, count, detail, and redirect all stop serving it immediately.
- **D5 (Empty vs. error states):**
  - Verify valid empty term renders the "no coverage yet" message (distinct from `503` backend outage banner).
- **D6 (Keyboard & EN/DE accessibility):**
  - Navigate faculties, switch origin tabs, filter, clear filters, and open/close the report dialog using keyboard only in EN and DE; confirm `aria-live` updates.
- **D7 (Reporting):**
  - Submit a report, verify `202` ticket response, rate-limit behavior (`429`), and verify reports are invisible in public APIs.
