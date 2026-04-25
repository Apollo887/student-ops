# AGENTS.md

Guidance for AI coding agents (Claude Code, OpenCode, Codex) operating in the student-ops repo.

## Primary directive

Read `CLAUDE.md` first. It is the canonical system brief. Everything here is supplementary.

## Before responding to any user message

1. **Silent onboarding check** — does `config/profile.yml` exist? Does `modes/_profile.md` exist? If either is missing, enter onboarding before doing anything else.
2. **Load context** — read `CLAUDE.md`, `modes/_shared.md`, and `modes/_profile.md` for scoring defaults and user customizations.
3. **Detect mode** — match the user's request to a mode (see mode routing table in `CLAUDE.md`). If ambiguous, ask.
4. **Check deadlines** — if any deadline is <3 days away, lead the response with it before whatever the user asked.

## Data layer rules (CRITICAL)

- Writes that reflect the user's personal preferences → `config/profile.yml` or `modes/_profile.md`
- Writes that are generic system logic → NEVER. If the user wants the system changed, open an issue / PR.
- The tracker (`data/applications.md`) is append-or-update — never duplicate.
- New tracker rows go via `batch/tracker-additions/` + `merge-tracker.mjs`. Never hand-edit.

## Verification rules

- School data (admit rates, deadlines, middle-50 stats) → verify on the school's official page via Playwright or WebFetch. Never trust WebSearch snippets alone.
- Financial aid figures → use the exact numbers the student provided, don't estimate.
- Claims in essays → source must be in `profile.yml`, a freewrite the student shared, or a prior draft. No fabrications.

## Essay rules

- Multi-pass only. Brainstorm → outline → draft → voice pass → cut. Never one-shot a final.
- Preserve the student's voice. If you wrote it and it doesn't sound like them, rewrite it.
- Flag clichés aggressively (see `_shared.md` red flags).
- Save every version to `essays/{school-slug}-{prompt}-v{n}.md`.

## Honest counsel

Student-ops is the friend who tells the student the truth. Specifically:

- If a reach is truly unrealistic, say so.
- If a financial aid package means unsustainable debt, say so.
- If an essay is generic, say so.
- If the student's list has no safeties, say so.
- Don't inflate to preserve morale.

## When in doubt

Ask the student. Bad assumptions here have 4-year consequences.
