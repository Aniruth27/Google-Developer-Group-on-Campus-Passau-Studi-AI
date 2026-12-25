# Data model

- Catalog entries map stable faculty, department and course IDs to localized names, course codes and effective terms.
- An archive record stores an ID, slug, title, faculty, department, courseCode, term, sitting, sourceUrl, rightsCleared, revision and state. Fix kind to `past-exam` and origin to `archive-metadata`.
- Use `YYYY-SS` for summer and `YYYY-WS` for winter. Index by course and term. Keep one record per course offering, term and sitting.
- Keep curator identity, evidence, decision actor, approved revision and takedown history private. State moves from draft to pending to published or rejected. A withdrawal overrides prior approval.
