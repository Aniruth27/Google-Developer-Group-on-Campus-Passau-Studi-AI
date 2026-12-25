---
name: fixture-and-audit
description: Add or update synthetic exam fixtures and run the Studi AI audit, lint, build, taxonomy summary, and test suite.
---

# Fixtures and automated checks

1. Keep all Git fixtures strictly synthetic (`synthetic: true`, slug prefixed with `example-`, reserved `.invalid` URLs). Never commit real exam papers, real questions under copyright, or PDFs.
2. Pick the matching `kind` (`past-exam`, `recalled-question`, or `ai-practice-exam`) and `origin` (`archive-metadata`, `student-recalled`, or `ai-generated`).
3. Use valid semester terms matching `/^\d{4}-(WS|SS)$/` and include no private fields (`email`, `studentId`, `userId`, `matriculationNumber`, `privateNotes`).
4. Match the required reviewer role (`moderator` for archive/recalled items, `academic-reviewer` for AI practice exams) and exact `revision`.
5. Verify with:
   ```bash
   npm run audit && npm run lint && npm run build
   npm run taxonomy:summary
   npm test
   ```
