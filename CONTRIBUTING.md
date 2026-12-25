# Contributing

1. Sync `main`, create a scoped branch, and prepare or update an [eight-file use case](docs/use-cases/README.md). Get the specification reviewed first.
2. Include only synthetic exam metadata, recalled-question batches, or AI-practice-exam fixtures in Git. Never commit real exam PDFs, copyrighted lecture notes, student IDs, emails, moderation notes, or API keys.
3. Use Conventional Commits such as `docs(archive): specify faculty taxonomy filters` or `fix(ai): enforce bilingual practice-exam disclosure`.
4. Run `npm run audit && npm run lint && npm run build`, `npm run taxonomy:summary`, and `npm test`, then complete the [PR template](.github/pull_request_template.md).
5. Request chapter code-owner review. Consult the [moderation, AI quality, and privacy runbooks](docs/runbooks/README.md) for real-world data, copyright, or AI provider decisions.

After cloning, install the pre-push guard with `git config core.hooksPath .githooks`. Configure required checks and review policies in GitHub when the remote is created.
