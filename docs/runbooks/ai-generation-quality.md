# AI generation quality and safety

- Approve the LLM provider, data-processing terms, and cost/rate limits before enabling live generation.
- Keep system instructions isolated from retrieved student-recalled content to defend against prompt injection.
- Verify EN/DE disclosures (`AI-generated practice exam` / `KI-generierte Übungsklausur`), `groundedInTerms`, and `modelDisclosure` on every generated output.
- Sample generated exams and answer keys with an `academic-reviewer` to catch hallucinations, broken formulas, or misleading grading rubrics.
- Maintain a tested feature flag / kill switch to disable generation immediately if quality or safety regresses.
