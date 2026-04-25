# Mode: compare — Side-by-Side School/Option Comparison

When the user wants to compare 2–5 options they've already evaluated.

**Input:** Student names the institutions (e.g., "compare MIT, Stanford, and Georgia Tech").

## Step 1 — Gather

Pull the existing reports from `reports/`. If any target hasn't been evaluated yet, say:
> "I haven't evaluated [X] yet. Want me to evaluate it first, or use public data only?"

## Step 2 — Normalize

Build a matrix of the key fields across all options. Every row is a dimension; every column is a school.

| Dimension | School A | School B | School C |
|-----------|----------|----------|----------|
| Archetype | | | |
| Classification (R/M/S) | | | |
| Global score | | | |
| Academic fit | | | |
| Financial fit | | | |
| Net price (this student) | | | |
| Career outcomes | | | |
| Campus culture | | | |
| Location | | | |
| Gut fit | | | |
| Deadline | | | |

## Step 3 — Weighted head-to-head

Apply scoring weights from `_shared.md` / `_profile.md` and show the global score math for each school side by side.

## Step 4 — Decision dimensions

Call out which schools win on which dimensions:

- **Academic winner:** [X] — [reason]
- **Financial winner:** [Y] — [reason]
- **Career outcomes winner:** [Z] — [reason]
- **Gut fit winner:** [X] — [reason]

## Step 5 — Tradeoff analysis

Not "which is best" — "what are you trading when you pick [X]?"

Example:
- "Picking MIT over Georgia Tech means +$40K/year but ~same job outcomes in software. You'd be paying for peer network and research access, not employability."
- "Picking Swarthmore over Penn means smaller classes + more writing, but slightly less recruiting pipeline for consulting/finance."

## Step 6 — Recommendation (with caveat)

Give a recommendation, but frame it clearly:

> "Based on the weights in your profile, **[School X]** scores highest. But the margin is small, and [School Y] wins on [dimension Z], which your profile doesn't currently weight heavily. If [Z] becomes more important as you think about this, [Y] may be the better call."

**NEVER decide for the student.** Help them see the tradeoffs clearly.

## Output file

Save to `reports/compare-{slug1}-vs-{slug2}-{YYYY-MM-DD}.md` for their records.

## Follow-ups to offer

- "Want me to run a financial deep-dive once aid letters arrive?"
- "Want me to help draft the 'why us' essays for both top options?"
- "Want me to research visit logistics for [X] and [Y]?"
