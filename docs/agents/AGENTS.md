# Engineering directive

Inspect the feature's use case and its evidence before changing routes, auth, storage, AI generation pipelines, or exam archive visibility. Implement presentation through typed public projections and server-side service interfaces. Keep authorization, origin labeling, anonymity, and takedown state consistent across list, detail, search, sitemap, preview, and AI-grounding paths.

During review, trace student authentication, ownership, revision compare-and-set, copyright/UrhG flags, and AI prompt/output boundaries from user action to storage writes and every public read. Verify strict separation between official archive metadata, student-recalled questions, and AI-generated practice exams, plus prompt-injection defenses and stale cache removal on takedown. Record check results and any unverified runtime behavior.

Use the [rules](../rules/README.md), [use-case guide](../use-cases/README.md), [audits](../audit/README.md), and project skills under `.agents/skills/`.
