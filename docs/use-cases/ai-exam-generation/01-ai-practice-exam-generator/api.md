# API and integration contracts

- Signed-in students request a candidate with `POST /api/practice/jobs` using offering, term, topics, locale and an idempotency key. Return 202 with a private job ID. Replays reuse the reservation.
- `GET /api/practice/jobs/{id}` returns status to the requester only. Withhold candidate text until approved.
- `POST /api/review/practice/{id}/decision` takes a decision and expected revision from an academic reviewer. Reject conflicts with 409.
- `GET /api/practice/{slug}` returns a visible set, disclosures, questions and solutions. Return 404 for hidden content.
- Use 401 for missing login, 403 for forbidden decisions, 422 for insufficient cleared material, 429 for limits and 503 when generation is disabled. Keep provider details out of errors.
