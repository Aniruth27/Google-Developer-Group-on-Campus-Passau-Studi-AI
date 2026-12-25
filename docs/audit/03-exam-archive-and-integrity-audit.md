# Audit exam archive and integrity

Read the [rule](../rules/03-exam-archive-and-integrity.md).

- Verify strict separation of `past-exam` (`archive-metadata`), `recalled-question` (`student-recalled`), and `ai-practice-exam` (`ai-generated`).
- Confirm no leaked active exam papers or mislabeled items exist.
- Run `npm run audit:content`.
