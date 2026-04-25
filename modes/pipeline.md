# Mode: pipeline — Process the Inbox

The pipeline is `data/pipeline.md` — an inbox of URLs and names the student has queued for evaluation but hasn't processed yet.

## When to invoke

- "Process my pipeline"
- "/student-ops pipeline"
- "Run through my queue"

## Format of pipeline.md

```markdown
# Pipeline

- [ ] https://admissions.mit.edu/apply/first-year
- [ ] https://www.stanford.edu/admission/
- [ ] local:jds/harvard-supplemental.txt
- [ ] Brown University CS
- [ ] Gates Millennium Scholarship 2026
- [x] ~~https://caltech.edu/admissions~~ (processed 2026-04-20 → reports/014-caltech-2026-04-20.md)
```

## Step 1 — Classify each item

For each unprocessed `[ ]` item, determine type:

| Signal | Type | Route to mode |
|--------|------|---------------|
| URL matches school admissions page | University | `university` |
| URL matches scholarship foundation page | Scholarship | `scholarship` |
| URL matches internship / job board | Internship | `internship` |
| Plain text school name | University | `university` |
| Plain text scholarship name | Scholarship | `scholarship` |
| `local:jds/...` | Already-fetched page | route by content |

If ambiguous, ask the user.

## Step 2 — Decide batch or sequential

- If ≤3 items: process sequentially, showing each evaluation in full
- If 4+ items: route to `batch` mode and process in parallel

## Step 3 — Process

For each item:
1. Route to correct evaluation mode
2. Save report to `reports/`
3. Write TSV to `batch/tracker-additions/`
4. Update pipeline.md: strike through processed line with `[x] ~~URL~~ (processed YYYY-MM-DD → reports/...)`

## Step 4 — Merge tracker

After processing all items:
```bash
node merge-tracker.mjs
```

## Step 5 — Summary

Show:
- N items processed
- Scores and classifications
- Any dealbreaker flags (financial, archetype mismatch)
- Deadline urgency flags

## Step 6 — Next-step prompts

- "3 schools scored 4.5+. Want to start drafting 'Why us' essays?"
- "All 4 scored below 3.5. Want to search for better-fit options?"
- "Top-scoring school has a deadline in 12 days. Focus there?"

## Hygiene

If pipeline.md has items older than 30 days still unprocessed, flag:
> "You have 6 items in your pipeline older than a month. Want me to process them now, or clear the ones that are no longer relevant?"
