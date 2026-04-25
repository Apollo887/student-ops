# Mode: batch — Parallel Evaluation of Multiple Items

When the user has 4+ schools, scholarships, or internships to evaluate, run them in parallel with sub-agents.

## When to invoke

- User pastes list of 4+ URLs / names
- Pipeline mode decides to batch
- User says "evaluate these schools" and lists many
- "/student-ops batch"

## Architecture

- Each item → spawn a sub-agent (Claude Code `Task` / `Agent` tool)
- Each sub-agent runs the appropriate mode (university / scholarship / internship)
- Each writes its own report to `reports/`
- Each writes its own TSV to `batch/tracker-additions/`
- Main agent waits for all to complete, then runs `merge-tracker.mjs`

## Step 1 — Parse the list

Accept any of:
- Bulleted list
- Numbered list
- Line-separated
- Comma-separated
- Mixed URLs and names

Classify each item (university / scholarship / internship).

## Step 2 — Confirm scope

Show the parsed list back to user:
> "I'll evaluate these 12 items in parallel:
> - 8 universities
> - 3 scholarships
> - 1 internship
>
> Estimated time: ~5 minutes. OK to proceed?"

## Step 3 — Spawn workers

For each item, spawn a sub-agent with a self-contained prompt:
- Target: "Evaluate [item] using mode: [university/scholarship/internship]"
- Reference: profile.yml path, _profile.md path, _shared.md path
- Output: report path, TSV path (pre-assigned numbers)
- Constraint: if no Playwright available in headless mode, use WebFetch with `**Verification:** unconfirmed (batch mode)` flag

## Step 4 — Reserve sequential numbers

Before spawning, scan `reports/` and reserve numbers. First item gets max+1, next max+2, etc. Pass the assigned number to each worker.

## Step 5 — Wait and collect

Let all workers finish. Collect their report paths and TSV paths.

## Step 6 — Merge

Run `node merge-tracker.mjs` to merge all tracker additions into `data/applications.md`.

## Step 7 — Summary

Show a compact summary table:

| # | Item | Type | Classification | Score | Verdict |
|---|------|------|----------------|-------|---------|
| 001 | MIT | Univ | Hard Reach | 4.3 | Apply |
| 002 | Stanford | Univ | Hard Reach | 4.1 | Apply |
| 003 | Gates | Scholarship | — | 4.6 | Apply high priority |
| 004 | [X] | Univ | Match | 3.2 | Skip — financial |

Plus:
- Top picks (score ≥4.0 + feasible)
- Skip list (with reason)
- Dealbreaker flags
- Any verification warnings

## Step 8 — Follow-up prompts

- "Want to start essays for the top 3 universities?"
- "Financial aid scenarios for top picks?"
- "Compare the top 3 side-by-side?"
