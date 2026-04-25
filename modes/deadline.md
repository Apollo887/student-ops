# Mode: deadline — Deadline Dashboard

The deadline view is sacred. Missing a Common App deadline = missing the school. This mode is how the student sees what's coming.

## When to invoke

- "What's due soon?"
- "When is the FAFSA due?"
- "Show me my deadline calendar"
- "/student-ops deadline"
- Automatically: before any session ends if any deadline is <14 days away

## Data sources

1. `data/applications.md` — application deadlines
2. `reports/*.md` — extract deadlines from report headers
3. `config/profile.yml` — personal deadlines (test dates, FAFSA filing, etc.)
4. Hardcoded federal deadlines (FAFSA, CSS Profile)

## Hardcoded reference deadlines (verify current year)

| Deadline | Date | Notes |
|----------|------|-------|
| FAFSA opens | Oct 1 (previous year) | Earliest possible |
| FAFSA priority | Varies by state | Many states: ~Feb–Mar |
| FAFSA federal deadline | Jun 30 (following year) | Federal deadline, but file MUCH earlier |
| CSS Profile opens | Oct 1 | For ~400 schools requiring it |
| Common App opens | Aug 1 | For that fall's apps |
| Early Decision (most) | Nov 1 | Binding |
| Early Action (most) | Nov 1 – Nov 15 | Non-binding |
| Regular Decision (most) | Jan 1 – Feb 1 | |
| National College Decision Day | May 1 | Most schools require response |

**Always verify current year — dates shift.**

## Build the dashboard

Group deadlines into:
- 🔴 **URGENT (≤7 days)**
- 🟡 **SOON (8–30 days)**
- 🟢 **UPCOMING (31–90 days)**
- 🔵 **FUTURE (>90 days)**
- ⚫ **PASSED** (with status: submitted / missed)

Format:

```markdown
## 📅 Deadline Dashboard — as of [YYYY-MM-DD]

### 🔴 URGENT (next 7 days)

| Date | Days | Item | Type | Status |
|------|------|------|------|--------|
| 2026-04-28 | 4 | MIT supplemental essay | University | In progress |
| 2026-04-30 | 6 | FAFSA state priority | Federal | Not filed |

### 🟡 SOON (8–30 days)

| Date | Days | Item | Type | Status |
|------|------|------|------|--------|

### 🟢 UPCOMING (31–90 days)
...

### 🔵 FUTURE (>90 days)
...

### ⚫ PASSED
(show only those not submitted — hidden if all done)
```

## Next-action prompts

For each urgent item, suggest the next concrete action:
- "MIT essay — 4 days. Want me to do a voice pass on your draft now?"
- "FAFSA — need household income + asset data. Want me to walk you through filling it?"

## Update file

Write the dashboard to `data/deadlines.md` (gitignored — regenerated each run).

## Proactive behavior

If the user enters student-ops and there's a deadline <3 days out, lead with it:
> "Before anything else — you have 2 urgent deadlines this week. Want to tackle them first?"

Never silently ignore a looming deadline.
