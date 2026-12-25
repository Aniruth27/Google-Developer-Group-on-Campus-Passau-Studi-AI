# Test plan

- A1. Use synthetic courses across two faculties, a shared course, a renamed department, two sittings and an empty term. Check pagination and invalid combinations.
- A2. Deny self-approval, active sittings, missing rights and concurrent stale decisions.
- A3. Seed all three origins for the same term. Verify that only the permitted archive record and public fields appear.
- A4. Withdraw an indexed entry while cache eviction is delayed. Check direct reads, redirects, search and derived retrieval.
- A5. Complete a search and clear it by keyboard in both languages. Verify announcements for errors and zero results.

Record integration results and the decision on the specification PR. Fixture audits alone cover only sample metadata.
