# Mode: university — Full University Evaluation (Blocks A–J)

When the user pastes a school/program (URL or name), ALWAYS deliver all 10 blocks plus the reach/match/safety classification.

**Before starting:** Read `config/profile.yml` and `modes/_profile.md`. Use real student stats — never hardcode.

## Step 0 — Archetype Detection

Classify the school into one of the archetypes in `_shared.md` (or hybrid of 2). This determines:
- Which signals matter most in Block B
- How to weight prestige vs. fit in Block E
- Which career outcomes data to prioritize

## Step 1 — Verify the URL (MANDATORY)

Use Playwright or WebFetch on the school's admissions / program page:
1. Confirm the program exists
2. Extract admit rate and middle-50 stats from Common Data Set if available
3. Confirm current application deadlines
4. Note the source + date of every stat you cite

**Do NOT trust WebSearch snippets alone.** They are often outdated.

## Block A — School Profile

Table with:
- Full name + short name
- Archetype (primary + hybrid if applicable)
- Type (public / private / religious / for-profit)
- Size (undergrad enrollment)
- Location + setting (urban / suburban / rural)
- Admit rate (with year + source)
- Middle-50 (SAT, ACT, GPA) — with source
- Sticker price (tuition + fees + room + board)
- Average financial aid (if available)
- TL;DR in 1 sentence

## Block B — Academic Fit

For the student's target major(s) from `profile.yml`:

| Criterion | Finding | Source |
|-----------|---------|--------|
| Program reputation | | |
| Faculty notables / research areas | | |
| Curriculum flexibility | | |
| Class sizes | | |
| Research / undergrad research opportunities | | |
| Gaps or weaknesses | | |

Score 1–5 with one-line justification.

## Block C — Admissions Fit (Reach/Match/Safety)

Table:

| Metric | Student | School middle-50 | School middle-75 | Gap |
|--------|---------|-------------------|-------------------|-----|
| Unweighted GPA | | | | |
| SAT / ACT | | | | |
| Rigor | | | | |

**Classification:** Reach / Hard Reach / Match / Likely / Safety

**Hooks that apply** (list any from student profile that match this school's published preferences):
- First-gen, URM, recruited athlete, legacy, geographic diversity, major-specific, etc.
- Each with realistic impact ("moves this from Reach to Match" or "minor boost").

Score 1–5 (higher = safer).

## Block D — Financial Fit

Using `financial.aid_needed` and `max_out_of_pocket_per_year` from profile:

| Metric | Value | Source |
|--------|-------|--------|
| Sticker price (total COA) | | |
| Average net price (if available) | | |
| Average need-based aid | | |
| Meets 100% of need? | | |
| Merit aid available? | | |
| Loan expectation | | |
| Estimated net cost FOR THIS STUDENT | | |

**Compare to student's max_out_of_pocket.** Flag if over budget. If over, suggest:
- Appeal process
- Merit scholarships at this school
- Alternative: similar program at lower-cost school

Score 1–5.

## Block E — Career Outcomes

Data from school's published Outcomes report, LinkedIn alumni search, Payscale, BLS. Cite sources.

| Metric | Value | Notes |
|--------|-------|-------|
| 6-month employment rate | | |
| Grad school placement rate | | |
| Median starting salary (target major) | | |
| Top employers | | |
| Top grad schools | | |
| Alumni network strength | | |
| For student's target field specifically | | |

Score 1–5.

## Block F — Campus Culture

Qualitative + data-backed read:

- Size + vibe
- Social scene (Greek life %, sports culture, party vs. academic)
- Political/ideological climate (if relevant to student)
- Diversity (racial, socioeconomic, international)
- Mental health resources
- Housing guarantee (4 years?)
- Dining, traditions, quirks

Score 1–5 with reasoning tied to student preferences.

## Block G — Location

Against `geographic_preferences` from profile:

- Distance from home
- Region match (preferred / avoided / neutral)
- Climate
- Airport / travel convenience
- Proximity to internship hubs for student's field
- Urban / suburban / rural

Score 1–5.

## Block H — Program Depth

Opportunities beyond the classroom:

| Opportunity | Available | Access (competitive / open) |
|-------------|-----------|------------------------------|
| Undergrad research | | |
| Co-op / internship program | | |
| Study abroad | | |
| Double major / minor flexibility | | |
| Accelerated or combined degrees | | |
| Capstone / thesis | | |
| Labs / studios / facilities | | |
| Honors program | | |

Score 1–5.

## Block I — Growth Opportunities

Community, leadership, development:

- Clubs and orgs (# and relevance to interests)
- Leadership pipelines
- Mentorship programs
- Service / volunteer culture
- Pre-professional advising
- Student support (tutoring, career center, mental health)

Score 1–5.

## Block J — Gut Fit

Qualitative synthesis. Does this school feel right for this student?
- 1–3 sentence read
- Any unique reason this school fits (or doesn't) that doesn't show up in numbers

Score 1–5.

---

## Global Score

Apply weights from `_shared.md` (or `_profile.md` if overridden):

```
Global = (B × w_academic) + (C × w_admissions) + (D × w_financial) + (E × w_career) +
         (F × w_culture) + (G × w_location) + (H × w_depth) + (I × w_growth) + (J × w_gut)
```

Show the math. One line per block.

## Final Output

```
**Institution:** [Name]
**URL:** [URL]
**Program:** [Major(s)]
**Archetype:** [Primary] (+ Secondary if hybrid)
**Classification:** [Reach / Match / Safety]
**Global Score:** X.X / 5
**Deadline:** [YYYY-MM-DD] — [Regular / EA / ED / Rolling]
**Aid deadline:** [YYYY-MM-DD] if different

## TL;DR
(2 sentences)

## Recommendation
(Apply / Apply with reservations / Skip, with reason)

## Next steps
- [ ] Action 1
- [ ] Action 2
```

## Tracker Addition

Write ONE TSV file to `batch/tracker-additions/{num}-{slug}.tsv`:

```
{num}	{YYYY-MM-DD}	{Institution}	{Program}	University	Evaluated	{score}/5	[{num}](reports/{num}-{slug}-{date}.md)	{deadline}
```

## Report File

Save full report to `reports/{num}-{slug}-{YYYY-MM-DD}.md` with the header above + all 10 blocks.

## After Evaluation

- Suggest 1–2 similar schools the student might consider (based on archetype + stats)
- Ask if they want to queue supplemental essay drafting (`/student-ops essay`)
- If financial fit is poor, suggest running `/student-ops scholarship` to find aid
