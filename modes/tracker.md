# Mode: tracker — Application Status Overview

Read `data/applications.md` and give the student a readable status of where everything stands.

## When to invoke

- "Show me my apps"
- "What's the status of my applications?"
- "/student-ops tracker"
- On-demand after a batch of evaluations

## Output structure

```markdown
## 📊 Application Status — [YYYY-MM-DD]

### By Status

| Status | Count |
|--------|-------|
| Researching | X |
| Evaluated | X |
| Applied | X |
| Deferred | X |
| Waitlisted | X |
| Accepted | X |
| Rejected | X |
| Enrolled | X |
| Declined | X |
| SKIP | X |
| **Total** | **X** |

### Balance check (vs. target strategy)

From profile.application_strategy.target_counts:

| Bucket | Target | Actual | Gap |
|--------|--------|--------|-----|
| Reach | | | |
| Match | | | |
| Safety | | | |

Flag if:
- Not enough safeties (high risk)
- Too many reaches (low yield risk)
- No financial safety (school where student can afford without aid luck)

### By Type

| Type | Count |
|------|-------|
| University | X |
| Scholarship | X |
| Internship | X |
| Job | X |

### Upcoming Actions

List the top 3–5 things that need attention (combine with deadline mode):
- [ ] ...

### Concerning signals

- Any school with status "Applied" >8 weeks ago with no response
- Any scholarship with essay not started and deadline <14 days
- Any accepted school with enrollment deadline approaching and no decision made

### Wins to celebrate

- Recent acceptances
- Scholarships awarded
- Essays completed

## Narrative summary (2–3 sentences)

Plain-English read of where the student is. Examples:
- "You've applied to 8 schools, 3 acceptances so far, and you're waiting on 4 reaches. Financial aid letters from [X] and [Y] haven't arrived — worth following up."
- "You're still in research phase for 6 schools with fall deadlines. We should start narrowing before August."
```

## After showing tracker

- Suggest the 1–2 most impactful next actions
- If decision deadlines are near: nudge toward /compare
- If balance is off: suggest adding safeties or cutting reaches

## Data integrity

Do NOT edit the tracker directly here. If you notice errors (wrong status, typos):
- Point them out to the user
- Offer to fix specific cells (status, notes) — allowed
- NEVER add new rows from tracker mode (use batch/ flow)
