# API and integration contracts

- Public `GET /api/archive?faculty=&department=&courseCode=&term=&cursor=` returns visible metadata and a next cursor. Return 400 for incompatible filters and an empty collection for missing coverage.
- Public `GET /api/archive/{slug}` returns visible metadata and an authorized source link. Return 404 for hidden or absent records.
- Curators submit a source and sitting via `POST /api/archive/drafts`. Validate the institutional HTTPS source and prevent duplicate sittings.
- Moderators send a decision and expected revision to `POST /api/archive/{id}/decisions`. Return 403 for forbidden actors and 409 on conflicts. Retrying a decision ID must preserve the original result.
- Authorized moderators can withdraw via `POST /api/archive/{id}/withdraw`. Repeated withdrawal leaves the item hidden.
