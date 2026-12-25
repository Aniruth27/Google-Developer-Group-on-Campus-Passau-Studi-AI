# Data model

- Each job stores an opaque ID, private requester reference, offering, topic selection, request key, budget reservation and state. Deduplicate on requester and key.
- Each practice revision stores a slug, title, faculty, department, courseCode, target term, questions, worked solutions, points, groundedInTerms and modelDisclosure. Record source IDs and revisions privately.
- Fix kind to `ai-practice-exam` and origin to `ai-generated`. Require nonempty unique source terms. Keep `humanReviewed` false until an academic reviewer approves this revision.
- Jobs may be queued, running, failed or canceled. Candidates move from pending to approved or rejected. Superseded or withdrawn revisions are hidden. Index public sets by course and target term.
