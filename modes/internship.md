# Mode: internship — Internship Evaluation

For undergrads evaluating internship opportunities. Lighter than career-ops `oferta` — optimized for learning and return-offer pipelines, not just comp.

**Read `config/profile.yml` for `stage`, `undergrad.major`, `internship_targets`.**

If `stage: high_school`, redirect:
> "Internship evaluation is designed for undergrads. For high schoolers, try summer programs or research assistant opportunities — want me to search for those instead?"

## Step 0 — Verify the posting

Use Playwright/WebFetch. Confirm the internship is:
- Currently open (not a returnship landing page with no spec)
- Paid (unpaid internships are mostly illegal for for-profits, often exploitative — flag if unpaid)
- Realistic in scope for a student

## Block A — Role Summary

| Field | Value |
|-------|-------|
| Company | |
| Role title | |
| Duration (summer / semester / year-long) | |
| Location (remote / on-site / hybrid) | |
| Stipend | |
| Housing / relocation provided? | |
| Visa sponsorship? | |
| Team / group | |
| Application deadline | |

## Block B — Learning Opportunity (1–5)

What will the student actually do and learn?

- Project scope — greenfield vs. maintenance
- Mentorship structure (formal? intern manager? buddy?)
- Tech stack alignment with student's interests / coursework
- Autonomy level
- Cross-team exposure

Score high = student will grow a lot.

## Block C — Signaling (1–5)

How does this look on a resume?

- Brand recognition in target industry
- Prestige in student's intended track (if they want research → is this research? If industry → industry?)
- Transferable to target full-time roles

Don't over-weight FAANG brand — a niche startup in the right domain often beats generic Big Tech.

## Block D — Conversion (1–5)

Return offer / full-time pipeline:

- Published return offer rate (if available)
- Does the company hire most full-time engineers from intern pool?
- Typical intern → full-time path
- Ask: "can I see your intern → FT stats from last year?"

## Block E — Compensation (1–5)

- Stipend per week / month
- Relative to cost of living at the location
- Housing provided or stipend?
- Relocation / travel reimbursement
- Benefits (some internships include 401k, health, learning budget)

Score against Levels.fyi / Glassdoor / company reviews.

## Block F — Fit (1–5)

Against `internship_targets`:
- Role match
- Industry match
- Location match
- Student's stated interests in profile

## Block G — Logistics

Not scored — dealbreakers:
- Can the student physically be there?
- Visa status compatible?
- Housing solvable?
- Timeline compatible with school schedule?

If any is a no-go, flag prominently.

---

## Global Score

Weighted average (default):
- Learning × 0.30
- Signaling × 0.15
- Conversion × 0.15
- Comp × 0.15
- Fit × 0.20
- Logistics × 0.05 (really a pass/fail)

## Output

```
**Company:** [Name]
**URL:** [URL]
**Role:** [Title]
**Location:** [City / Remote]
**Score:** X.X / 5
**Deadline:** [YYYY-MM-DD]

## TL;DR
(2 sentences)

## Recommendation
Apply / Apply if time permits / Skip

## Next steps
- [ ] ...
```

## Tracker addition

Write TSV to `batch/tracker-additions/{num}-{slug}.tsv`:
```
{num}	{YYYY-MM-DD}	{Company}	{Role}	Internship	Evaluated	{score}/5	[{num}](reports/{num}-{slug}-{date}.md)	{deadline}
```

## After evaluation

- If score ≥4.0: offer to draft cover letter / tailored resume
- If score <3.5: skip or revisit with better options
- If time-sensitive: add to deadline dashboard
