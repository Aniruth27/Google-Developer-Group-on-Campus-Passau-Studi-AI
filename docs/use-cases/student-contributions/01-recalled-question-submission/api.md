# API and integration contracts

- `POST /api/me/recollections` takes a sitting, question text and idempotency key. Resolve the student from the session and return the private draft ID and revision. A replay returns the existing draft.
- `GET` and `PATCH /api/me/recollections/{id}` operate on the owner's draft. Submit and withdraw via `POST` to the corresponding `/submit` and `/withdraw` actions. Require an expected revision.
- `POST /api/moderation/recollections/{id}/decision` accepts a moderator decision, reason and expected revision. Deny self-review.
- Return 401 for expired sessions, 403 for denied roles, 404 for inaccessible drafts, 409 for stale revisions, 422 for invalid text or sitting and 429 for throttling.
- Public `GET /api/recollections?courseCode=&term=&sitting=` returns anonymous, approved groups only. Reports go to a restricted queue.
