# Customization Guide

student-ops is designed to be made yours. Claude can edit your files directly — just ask.

## The golden rule

**Always customize in `modes/_profile.md` or `config/profile.yml`. Never in `modes/_shared.md`.**

`_shared.md` is the system layer — it updates with new releases. `_profile.md` is your layer — it never gets overwritten.

## Common customizations

### Change scoring weights

Tell Claude: *"Weight financial fit at 30% instead of 20% — I need heavy scholarship funding."*

Claude will update `modes/_profile.md` with your custom weights. The university evaluator reads these on every session.

### Add deal-breakers

Tell Claude: *"Add a deal-breaker: no schools in states without abortion access."*

Claude adds it to `_profile.md`. Any school that hits a deal-breaker gets flagged regardless of score.

### Add target schools to your list

Tell Claude: *"Add Northeastern, Drexel, and UMass Amherst to my match list."*

Claude updates `config/profile.yml` → `lists.match`.

### Configure the scanner

Edit `portals.yml` to:
- Add/remove scholarship sources
- Update search keywords for your target field
- Add companies to the internship scanner

### Translate modes

Student-ops ships in English. To add a language (e.g., Spanish):

1. Create `modes/es/` directory
2. Copy modes you want to translate
3. Translate, keeping the block structure (`## Bloque A`, etc.)
4. Tell Claude: *"Use Spanish modes"* — it will load from `modes/es/`

Community translations are very welcome — see [CONTRIBUTING.md](../CONTRIBUTING.md).

### Essay voice calibration

In `modes/_profile.md`, under `essay_voice`, add:
- Writing samples Claude should match
- Words/phrases to avoid ("passionate about", "always dreamed")
- Tone notes (formal vs. conversational)
- Clichés specific to you that Claude should flag

### Custom archetypes

If the built-in school archetypes (Research University, Liberal Arts College, Technical Institute, etc.) don't fit your search — tell Claude to add your own. It will edit `_profile.md`.

Example: *"Add a 'Conservatory' archetype for music schools — scoring should weight performance faculty and ensemble opportunities."*

## What Claude can edit

Claude has permission to edit all files in the user layer:

| File | What you can change |
|------|-------------------|
| `config/profile.yml` | All personal data, academic stats, goals, financial constraints |
| `modes/_profile.md` | Scoring weights, deal-breakers, archetypes, essay voice, notes to Claude |
| `portals.yml` | Scanner sources, search keywords |
| `data/applications.md` | Status updates, notes (existing rows only) |
| `data/deadlines.md` | Deadline additions |

## What Claude should NOT edit

| File | Why |
|------|-----|
| `modes/_shared.md` | System layer — updates overwrite it |
| `CLAUDE.md` | System layer |
| Any file in `templates/` | Source of truth for scripts |

If you want to change system defaults for everyone (e.g., add a new scoring dimension), open a PR instead.
