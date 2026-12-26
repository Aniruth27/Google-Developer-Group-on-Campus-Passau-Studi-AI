# Google Developer Group on Campus Passau — Studi AI

A student-focused exam archive and AI-assisted practice exam platform for the University of Passau across all faculties and departments. Authenticated students can contribute exam questions they remember (logged by faculty, department, course, and semester/year for moderation), and the platform can generate clearly labeled **synthetic AI practice exams** grounded in approved course data.

## Start here

- [Agent instructions](AGENTS.md) and [contributing guide](CONTRIBUTING.md)
- [Project skills](.agents/skills/use-case-spec/SKILL.md) (`use-case-spec`, `exam-integrity-review`, `ai-exam-generation`, `fixture-and-audit`)
- [Project rules](docs/rules/README.md) and [audit playbooks](docs/audit/README.md)
- [Eight-file use-case template](docs/use-cases/README.md)
- [Faculty exam archive](docs/use-cases/exam-archive/01-faculty-exam-archive/description.md)
- [Student recalled-question submission](docs/use-cases/student-contributions/01-recalled-question-submission/description.md)
- [AI practice exam generator](docs/use-cases/ai-exam-generation/01-ai-practice-exam-generator/description.md)
- [Moderation, AI quality, and privacy runbooks](docs/runbooks/README.md)
- [Website AI-driven development reference](docs/reference/README.md)

## Tech stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Custom CSS + `styled-components`, `lucide-react`, `recharts`, `jspdf`
- **Backend:** Next.js 15 API Routes, Server Actions & Middleware (Node.js), Supabase (Auth + PostgreSQL with Row Level Security)

Details and guardrails are in the [tech stack rule](docs/rules/12-tech-stack.md).

## Verification

Use Node.js 24 and npm. The starter tooling has no package dependencies.

```bash
npm ci
npm run audit && npm run lint && npm run build
npm run taxonomy:summary
npm test
```

The build writes a preview index of synthetic examples to `dist/demo-preview-index.json`. GitHub CI runs the audit, lint, build, and test checks. Enable the local push guard after cloning with `git config core.hooksPath .githooks`.

The use cases are proposed for review. The tech stack is decided (see above). The LLM provider, transactional email provider, hosting, and university copyright clearance policy are still open decisions. This repository starts with specifications, agent skills, synthetic fixtures, and validation tooling.
