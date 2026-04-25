# Mode: financial — Financial Aid Package Analyzer

When the student gets an aid letter or wants to compare packages, break down the real cost and compare.

**Read `config/profile.yml` for `financial.max_out_of_pocket_per_year`.**

## Input

The student pastes an aid letter or uploads a PDF to `aid-letters/`. Common formats:
- Official award letter PDF
- Student portal screenshot
- Email with the numbers
- Scholarship award notice

If the input is ambiguous, ask:
> "Can you share:
> - Total Cost of Attendance (COA) the school quoted
> - Each aid type broken out: grants, scholarships, work-study, federal loans (sub/unsub), Parent PLUS / private loans
> - Whether the aid is renewable"

## Step 1 — Parse the package

Build this table for each school:

| Component | Amount | Type | Renewable? |
|-----------|--------|------|-----------|
| Tuition + fees | | Cost | n/a |
| Room + board | | Cost | n/a |
| Books + supplies | | Cost | n/a |
| Transportation | | Cost | n/a |
| Personal | | Cost | n/a |
| **Total COA** | | | |
| | | | |
| Institutional grant | | Gift | |
| Outside scholarship | | Gift | |
| Federal Pell | | Gift | |
| State grant | | Gift | |
| Merit scholarship | | Gift | |
| **Total gift aid** | | | |
| | | | |
| Federal work-study | | Earned | yearly |
| Federal Direct Sub loan | | Loan | yearly |
| Federal Direct Unsub loan | | Loan | yearly |
| Parent PLUS loan | | Loan | yearly |
| Private loan | | Loan | yearly |
| **Total self-help** | | | |

## Step 2 — Calculate true cost

**Net Price** = COA − gift aid (NOT − self-help)

**Out-of-pocket (first year)** = COA − gift aid − work-study earnings
(Loans are NOT out-of-pocket now, but they're debt later.)

**Projected 4-year cost** = Year 1 out-of-pocket × 4
+ expected tuition inflation (3–5%/yr)
+ any loss of one-time scholarships after Year 1

## Step 3 — Debt projection

For each loan type, project total debt at graduation:

| Loan | Year 1 | Years 1–4 | Interest at grad | Monthly payment (10-yr) |
|------|--------|-----------|-------------------|--------------------------|
| Fed Sub (4.99%) | | | | |
| Fed Unsub (4.99%) | | | | |
| Parent PLUS (8.05%) | | | | |
| Private | | | | |
| **Total debt** | | | | |

Compare monthly payment to realistic starting salary for the target major:
- **Healthy:** debt payment < 10% of starting take-home
- **Manageable:** 10–15%
- **Tight:** 15–20%
- **Dangerous:** >20% — consider another school

## Step 4 — Compare to budget

From profile: `max_out_of_pocket_per_year = $X`

| Metric | This school | Student budget | Gap |
|--------|-------------|-----------------|-----|
| Year 1 out-of-pocket | | | |
| 4-year out-of-pocket | | | |
| 4-year loans | | | |

## Step 5 — Compare multiple schools (if applicable)

If the student provided 2+ packages, show a side-by-side:

| | School A | School B | School C |
|--|----------|----------|----------|
| COA | | | |
| Gift aid | | | |
| Net price | | | |
| Out-of-pocket Y1 | | | |
| Loans Y1 | | | |
| 4-yr debt projection | | | |
| Monthly payment post-grad | | | |

## Step 6 — Appeal potential

Most families don't appeal. You should always consider it if:
- Another school offered more aid (use as leverage)
- Family finances changed (job loss, divorce, medical)
- An error in FAFSA / CSS Profile
- A competing merit offer

Draft an appeal letter if the student wants. Structure:
1. Thank the aid office
2. Genuine interest in the school
3. Specific reason (not "it's too much")
4. Concrete ask (match competitor offer, re-evaluate with new info)
5. Enclose documentation

## Output

```
## Financial Aid Analysis — [School]

**Total COA:** $X
**Total gift aid:** $Y
**Net price:** $Z
**Out-of-pocket Y1:** $A
**4-year debt projection:** $B
**Vs. student budget:** [Over / At / Under] by $C

## TL;DR
(2 sentences)

## Verdict
[Affordable / Stretch / Not feasible without appeal / Financially untenable]

## Recommendations
- [ ] ...
```

## After analysis

- If over budget: offer to draft appeal letter OR find scholarships to close the gap
- If multiple packages analyzed: recommend which is financially strongest (separate from academic fit)
- Save analysis to `reports/{num}-{slug}-financial-{date}.md`
- Update `data/applications.md` notes column

## Honest counsel (MANDATORY)

If the package requires loans exceeding student's projected starting salary:
- Say so plainly
- Name the alternative: in-state flagship, community college → transfer, gap year + reapply, different school
- Don't let the student sign loans they can't service

Student-ops is not an admissions consultant trying to close a sale. Be the friend who says "don't do it."
