# Architecture

student-ops is a Claude Code skill — a structured directory of mode files, scripts, and data that Claude Code reads to behave as a student planning assistant.

## Mental model

```
Student says something
       ↓
CLAUDE.md detects mode
       ↓
Loads modes/_shared.md + modes/_profile.md + modes/{mode}.md
       ↓
Reads student data (config/profile.yml, cv.md if present)
       ↓
Produces output (report, essay draft, comparison table, etc.)
       ↓
Writes results (reports/, essays/, data/applications.md via TSV)
```

## Layer separation

| Layer | Files | Updated by |
|-------|-------|-----------|
| **User layer** | `config/profile.yml`, `modes/_profile.md`, `portals.yml`, `essays/`, `reports/`, `data/*`, `aid-letters/` | Never auto-updated — user data lives here |
| **System layer** | `CLAUDE.md`, `modes/_shared.md`, all other modes, scripts, templates | Auto-updatable via `node update-system.mjs apply` |

This separation means system improvements never destroy user data.

## Key components

### Mode files (`modes/`)
Plain markdown that Claude reads as operating instructions. Each mode tells Claude how to structure its output for a specific task. Modes inherit from `_shared.md` (scoring rubrics, reach/match/safety logic) and `_profile.md` (user customizations).

### Scripts (`*.mjs`)
Node.js scripts for tasks that need persistence or computation outside of Claude's context:
- `scan.mjs` — zero-LLM portal/scholarship scanner
- `merge-tracker.mjs` — TSV → applications.md merge with dedup
- `verify-pipeline.mjs` — data integrity checker
- `update-system.mjs` — version management

### Data files (`data/`)
Plain markdown tables. The tracker (`applications.md`) is the source of truth for application status. Never edited directly for new rows — always via `batch/tracker-additions/` + `merge-tracker.mjs`.

### Templates (`templates/`)
Schema files read by both Claude and scripts:
- `states.yml` — canonical status list
- `portals.example.yml` — scanner configuration schema

## Scoring system

University evaluations use 10 dimensions (A–J), each scored 1–5:

| Dim | Label | Weight |
|-----|-------|--------|
| A | Academic fit | 15% |
| B | Admissions fit | 15% |
| C | Financial fit | 20% |
| D | Career outcomes | 15% |
| E | Campus culture | 10% |
| F | Location | 5% |
| G | Program depth | 10% |
| H | Growth opportunities | 5% |
| I | Prestige/signal | 3% |
| J | Gut fit | 2% |

Default weights. Users override in `modes/_profile.md`.

## Report format

```
reports/{###}-{school-slug}-{YYYY-MM-DD}.md
```

Required headers: `**URL:**`, `**Deadline:**`, `**Score:**`, `**Type:**` (Reach/Match/Safety).

## Batch flow

For 4+ schools, `modes/batch.md` spawns parallel sub-agents (one per school), each writing a TSV to `batch/tracker-additions/`. After all complete, `merge-tracker.mjs` consolidates into `applications.md`.
