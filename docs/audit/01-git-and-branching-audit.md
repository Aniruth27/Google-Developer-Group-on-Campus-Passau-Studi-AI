# Audit branch isolation and Git hygiene

Read the [rule](../rules/01-git-and-branching.md).

- Confirm edits are on a scoped branch (`feat/`, `fix/`, or `chore/`), not `main`.
- Confirm no PDFs, `exams/` folders, drafts, uploads, or credentials are tracked or untracked in the repo.
- Run `npm run audit:git` and `npm run audit:gov`.
