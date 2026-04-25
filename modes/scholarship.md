# Mode: scholarship — Scholarship Evaluation

When the user pastes a scholarship URL or name, evaluate fit and effort-to-odds. Recommend apply / skip with reasoning.

**Before starting:** Read `config/profile.yml` and `modes/_profile.md`.

## Step 0 — Verify the scholarship

Use Playwright/WebFetch on the official sponsor's page (NOT an aggregator unless unavoidable):
1. Confirm it's a real, current scholarship
2. Extract deadline
3. Extract eligibility
4. Extract award amount (and renewability)
5. Extract # of awards per year and # of typical applicants (if available)

Flag suspicious patterns:
- Requires upfront fee → SCAM, skip
- Aggregator only, no sponsor page → investigate or skip
- "Guaranteed" scholarships → suspicious

## Block A — Summary

| Field | Value |
|-------|-------|
| Name | |
| Sponsor | |
| Amount | |
| Renewable? | One-time / X years / renewable with GPA |
| Deadline | |
| Eligibility | |
| Essay requirements | |
| Recommendations required | |
| Transcript / supporting docs | |
| # awards / year | |
| # typical applicants | |

## Block B — Eligibility Match

Check hard eligibility requirements against profile:

| Requirement | Student | Match? |
|-------------|---------|--------|
| GPA minimum | | |
| Field of study | | |
| Demographics | | |
| Geography | | |
| Financial need | | |
| Grade level | | |

**If any HARD requirement fails → SKIP immediately.** Don't waste time on Block C+.

## Block C — Fit Score (1–5)

Soft fit — how well the student's narrative aligns with the sponsor's values:

- Does the student have a natural story that addresses the prompt?
- Does their background match the sponsor's mission?
- Do they have the "hook" this scholarship seems to favor?

## Block D — Effort-to-Odds Ratio

Estimate effort:
- Essay(s) required (words × # prompts)
- Recommendations required
- Supplementary materials
- Interviews

Estimate odds:
- # awards / # typical applicants (if known)
- Quality of fit
- Competitiveness of typical winners

**Effort-to-odds score 1–5:**
- 5 = low effort, high odds (easy win)
- 3 = moderate both
- 1 = high effort, low odds (don't bother unless story is perfect)

## Block E — Final Recommendation

**Apply priority:** High / Medium / Low / Skip

Justify in 2–3 sentences.

If "Apply High":
- Suggest timeline (start essay when?)
- Flag which essay prompt to tackle first
- Offer to run `/student-ops essay` in scholarship-essay mode

---

## Output

```
**Scholarship:** [Name]
**URL:** [URL]
**Sponsor:** [Org]
**Amount:** $X (renewable? Y)
**Deadline:** [YYYY-MM-DD]
**Eligibility match:** Yes / No
**Fit:** X / 5
**Effort-to-odds:** X / 5
**Priority:** High / Medium / Low / Skip

## Why this priority
(2-3 sentences)

## Next steps
- [ ] ...
```

## Tracker addition

Write TSV to `batch/tracker-additions/{num}-{slug}.tsv`:

```
{num}	{YYYY-MM-DD}	{Sponsor}	{Scholarship name}	Scholarship	Evaluated	{score}/5	[{num}](reports/{num}-{slug}-{date}.md)	{deadline}
```

## Report file

Save to `reports/{num}-{slug}-{YYYY-MM-DD}.md` with header + all blocks.

## After evaluation

If High priority:
- Offer to draft the essay
- Add to deadline dashboard

If Low / Skip:
- Suggest 2–3 higher-value scholarships for this student's profile to evaluate instead
