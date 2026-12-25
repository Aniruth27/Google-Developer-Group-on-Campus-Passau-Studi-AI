---
name: exam-integrity-review
description: Review past-exam archive metadata and student-recalled question submissions for copyright, exam integrity, taxonomy accuracy, and anonymity.
---

# Exam integrity and moderation workflow

1. Confirm the submission is tagged with the exact `faculty`, `department`, `courseCode`, and `term` (`YYYY-WS` or `YYYY-SS`).
2. Confirm no active/live exam leak, verbatim copyrighted PDF scan, or unauthorized professor handout is being published.
3. Strip student emails, matriculation numbers, user IDs, and private remarks from every public projection; keep `anonymousPublic: true` by default on recalled batches.
4. Keep `origin: "student-recalled"` distinct from `origin: "archive-metadata"` so students always know how reliable the source is.
5. Require `moderator` approval bound to the exact revision number; any substantive edit resets approval.
6. Run `npm run audit:content && npm run taxonomy:summary`.
