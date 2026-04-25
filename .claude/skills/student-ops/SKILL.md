# student-ops skill

AI-powered college and career planning pipeline for students.

## Activation

This skill activates when Claude Code is opened inside a `student-ops` directory (CLAUDE.md is present). No explicit `/student-ops` command needed — Claude reads CLAUDE.md on session start and enters student-ops mode automatically.

## What this skill does

Routes student planning tasks to the correct mode file in `modes/`. Manages a unified tracker (`data/applications.md`) covering universities, scholarships, internships, and jobs. Maintains student profile across sessions (`config/profile.yml`, `modes/_profile.md`).

## Mode routing

| If the student says... | Mode loaded |
|------------------------|-------------|
| Paste a school URL/name | `modes/university.md` (auto-pipeline) |
| "Evaluate [school]" | `modes/university.md` |
| "Help with my essay" / "Common App" / "Why [school]" | `modes/essay.md` |
| "Find scholarships" / "Evaluate [scholarship]" | `modes/scholarship.md` |
| "Compare [school A] vs [school B]" | `modes/compare.md` |
| "Analyze my aid letter" / "financial aid" | `modes/financial.md` |
| "Evaluate this internship" | `modes/internship.md` |
| "What can I do with [major]?" | `modes/career-path.md` |
| "What's coming up?" / "Deadlines" | `modes/deadline.md` |
| "Application status" / "How am I doing?" | `modes/tracker.md` |
| "Help me fill out [form]" | `modes/apply.md` |
| "Scan for scholarships" / "Find schools" | `modes/scan.md` → `scan.mjs` |
| "Process my list" | `modes/pipeline.md` |
| "Evaluate all these schools" (4+) | `modes/batch.md` |

## Key files

| File | Purpose |
|------|---------|
| `CLAUDE.md` | Full system instructions — always loaded first |
| `config/profile.yml` | Student profile (stage, academics, goals, finances) |
| `modes/_profile.md` | User customizations (deal-breakers, score weights, essay voice) |
| `modes/_shared.md` | Shared scoring system, rubrics, archetypes |
| `data/applications.md` | Master tracker — all applications, statuses, deadlines |
| `data/pipeline.md` | Inbox of URLs/schools to process |
| `data/deadlines.md` | Deadline calendar |
| `templates/states.yml` | Canonical statuses |
| `reports/` | Evaluation reports |
| `essays/` | Essay drafts (all versions) |

## Scripts

```bash
node scan.mjs --type=scholarship   # find matching scholarships
node scan.mjs --type=university    # find matching schools
node merge-tracker.mjs             # merge batch/tracker-additions/ into applications.md
node verify-pipeline.mjs           # integrity check
node update-system.mjs check       # check for updates
```

## Ethical constraints (enforced by CLAUDE.md)

- Never fabricate admissions statistics — use real Common Data Set ranges
- Never inflate reach-school odds to be encouraging
- Never present loans as "aid" in financial analysis
- Never click Submit on any application — always stop for user review
- Always flag when a financial package is untenable
