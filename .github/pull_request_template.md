## Summary and scope

Link the use case, its review decision, affected faculty/exam surfaces, and reviewer evidence. Note changes to exam origin separation, student auth/anonymity, AI prompts/grounding, public projections, caches, and takedowns.

## Checks

- [ ] `npm run audit && npm run lint && npm run build`, `npm run taxonomy:summary`, and `npm test` passed
- [ ] Unauthenticated users, wrong-role actors, and cross-student accesses were tested on affected routes
- [ ] `past-exam`, `recalled-question`, and `ai-practice-exam` remain strictly separated and labeled
- [ ] No real exam PDFs, copyrighted materials, student IDs, emails, or examiner private data were added to Git or fixtures
- [ ] AI-generated practice exams carry EN/DE disclosures, grounding metadata, and human review checks
- [ ] Localization (EN/DE), keyboard/math accessibility, and takedown cache invalidation were reviewed where applicable

## AI-assisted development

Record tools/models used, prompt or generation summary, grounding source terms, and human verification performed.
