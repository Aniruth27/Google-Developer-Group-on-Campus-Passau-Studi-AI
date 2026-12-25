# Data model

- A private contribution contains an opaque ID, owner reference, offering ID, faculty, department, courseCode, term, sitting, questions, revision and state. Restrict the owner link and review history to authorized operations.
- States include draft, held, pending, approved, rejected and withdrawn. Store a moderator decision against the submission ID and revision. A new revision starts as a draft.
- Group public text by offering, term and sitting. Expose a separate public slug, `recalled-question` kind, `student-recalled` origin and `anonymousPublic: true`. Omit internal IDs, timestamps, notes and account metadata.
- Index owner and state privately. Limit duplicate request keys to one per account and operation.
