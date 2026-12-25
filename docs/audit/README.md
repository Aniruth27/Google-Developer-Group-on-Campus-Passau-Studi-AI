# Audit playbooks

Run `npm run audit` for automated checks and `npm run taxonomy:summary` for the synthetic faculty/term breakdown. Use these playbooks and record manual evidence whenever a change affects archive content, student submissions, or AI generation.

- [Branch isolation and Git hygiene](01-git-and-branching-audit.md) · `npm run audit:git`
- [Commits and pull requests](02-commit-and-push-audit.md) · `npm run audit:gov`
- [Exam archive and integrity](03-exam-archive-and-integrity-audit.md) · `npm run audit:content`
- [Student submissions and authentication](04-student-submissions-and-auth-audit.md) · reviewer or integration check
- [AI exam generation and disclosure](05-ai-exam-generation-audit.md) · `npm run audit:content`
- [Privacy, copyright (UrhG), and data hygiene](06-privacy-copyright-and-data-audit.md) · `npm run audit:gov` & `npm run audit:content`
- [Specification-first development](07-use-cases-and-specifications-audit.md) · `npm run audit:use-cases`
- [Localization, accessibility, and study UX](08-localization-and-accessibility-audit.md) · reviewer or integration check
- [Data architecture, revisions, and public reads](09-data-architecture-and-public-reads-audit.md) · reviewer or integration check
- [AI provider and prompt safety](10-ai-provider-and-prompt-safety-audit.md) · reviewer or integration check
- [Faculty, department, and course taxonomy](11-faculty-and-course-taxonomy-audit.md) · `npm run taxonomy:summary`

The starter audits inspect repository governance (including blocking PDF/exam paths), use-case completeness, project skills (`npm run audit:skills`), and synthetic exam fixtures. Production auth, copyright clearance, LLM grounding quality, takedown latency, and accessibility require separate evidence.
