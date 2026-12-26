# API and integration contracts

All endpoints validate taxonomy parameters on the server, return only approved public projections matching exact approved revisions, and omit all private/auth fields.

- **`GET /api/catalog/tree?locale=en|de`**
  - Returns the active versioned faculty → department → course taxonomy plus available semester terms.
  - Supports caching keyed by catalog version and locale.
- **`GET /api/directory/summary?faculty=&department=&courseCode=&term=`**
  - Returns separate origin counts: `{ taxonomy, counts: { pastExam, recalledQuestion, aiPracticeExam }, coverageStatus }`.
  - Returns `400` for incompatible filter combinations (e.g. course not in selected faculty).
  - Returns `200` with zero counts when valid taxonomy has no approved records yet.
- **`GET /api/directory/items?origin=archive-metadata|student-recalled|ai-generated&faculty=&department=&courseCode=&term=&q=&cursor=&limit=`**
  - Requires an explicit single `origin` so responses never mix exam kinds.
  - Returns `{ origin, items, nextCursor, totalMatching }` with only the fields allowed for that origin's projection shape.
  - Returns `400` for missing/unknown `origin`, invalid `term`, or mismatched taxonomy filters.
- **Detail routes (delegating to owning use cases):**
  - `GET /api/archive/{slug}` (past exam metadata + authorized source link; `404` if hidden/withdrawn).
  - `GET /api/recollections?courseCode=&term=&sitting=` (approved anonymous batches only).
  - Practice set detail route (defined in [01-ai-practice-exam-generator](../../ai-exam-generation/01-ai-practice-exam-generator/api.md)).
- **`POST /api/reports`**
  - Actor: authenticated student (or per finalized moderation policy).
  - Input: `{ kind, slug, category, note }` (categories: `copyright`, `personal_data`, `active_exam_leak`, `wrong_taxonomy`, `other`).
  - Rate-limited; writes to restricted moderation queue only. Returns `202 Accepted` with opaque ticket ID.
- **Error states:** `400` invalid filter/origin, `401` if login gate enabled and session missing, `404` absent or withdrawn item, `429` report throttling, `503` fail-closed if visibility check or storage fails.
