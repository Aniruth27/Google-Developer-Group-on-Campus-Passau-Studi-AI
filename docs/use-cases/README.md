# Use-case first development

Copy the eight-file [_template](_template/description.md) into the category that owns the change. Assign an owner, record design decisions, and obtain approval on the spec PR before implementation. Update requirements and acceptance evidence when the design changes.

- [Exam archive](exam-archive/README.md) covers faculty/department/course taxonomy, past-exam archive metadata, search, and takedowns.
- [Student contributions](student-contributions/README.md) covers student login, submitting remembered exam questions for a specific term/year, moderation, and anonymity.
- [AI exam generation](ai-exam-generation/README.md) covers grounded synthetic practice exam generation, bilingual disclosure, and quality review.

| File | Required information |
| --- | --- |
| `description.md` | Audience, problem, outcome, owner, status, and scope |
| `requirements.md` | Observable behavior, auth, integrity, copyright, AI safety, and acceptance criteria |
| `spec.md` | Architecture, services, trust boundaries, AI grounding, and takedown handling |
| `data-model.md` | Fields, origins, taxonomy keys, revisions, anonymity, and invariants |
| `api.md` | Public and private operations, inputs, outputs, rate limits, and errors |
| `ui-ux.md` | Student, contributor, and moderator UX, EN/DE localization, and accessibility |
| `test-plan.md` | Verification scenarios, negative auth/PII tests, edge cases, and evidence |
| `tasks.md` | Sequenced work, dependencies, decisions, and handover |
