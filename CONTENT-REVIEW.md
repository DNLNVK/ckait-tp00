# Academy content acceptance policy
Every question (including all options, flashcard wording and feedback) and every chapter (including examples, checks and exam items) requires two documented content passes before Academy 1.0.
- Pass 1: compare each claim with the relevant official exam source, legislation or authoritative technical document. Record document, exact locator, URL or internal document identifier, edition/effective date, review date and findings.
- Pass 2: independently re-check the claim and qualifications against the applicable primary source; check the first pass, consistency across modules, and all distractors. For legislation distinguish exam key, currently effective law and future changes. Record the same evidence fields. If only one source exists, independently reread it; do not claim independent human review.
- Missing source, unavailable standard, ambiguous answer or unresolved contradiction = blocked, not verified. Do not invent numeric limits, rules, sources or quotations.
- Examples may be explicitly hypothetical; every technical or legal conclusion must be supported.
- Existing sourceCompared and sourceEdition flags are legacy progress indicators, not proof of two passes. No historical review is automatically promoted to verified.
- A content change invalidates both passes for the affected entry. Before final release run the integrity audit with ACADEMY_RELEASE=1; this requires all entries to have both passes accepted. Manual source verification remains necessary; CI validates documentation, not legal truth.
