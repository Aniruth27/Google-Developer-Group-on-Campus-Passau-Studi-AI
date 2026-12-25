# Audit privacy, copyright (UrhG), and data hygiene

Read the [rule](../rules/06-privacy-copyright-and-data.md).

- Confirm `rightsCleared: true` on archive entries and zero PII (`email`, `studentId`, `userId`, `matriculationNumber`, `privateNotes`) in fixtures or public projections.
- Confirm PDF/exam upload paths stay outside Git.
- Run `npm run audit:gov` and `npm run audit:content`.
