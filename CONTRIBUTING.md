# Contributing to Student-Ops

Thanks for wanting to help. Student-ops is built for students navigating one of the most consequential decisions of their lives — contributions should hold that seriousness.

## Where to start

1. Check [issues](../../issues) for `good-first-issue` and `help-wanted` labels.
2. Join discussions before filing a large PR.
3. Read `CLAUDE.md` and `DATA_CONTRACT.md` — these are the system's constitution.

## Contribution types we welcome

- **New modes** — e.g., gap year evaluation, grad school planning, study abroad, military / service academy
- **Translations** — create `modes/{lang}/` with all mode files translated + locale-specific rules (e.g., UK UCAS, German Abitur, French Bac)
- **Portal scanners** — add support for new scholarship databases, university data sources, internship boards
- **Scoring calibrations** — if your weights worked well for a specific student profile, open an issue sharing the pattern
- **Bug fixes** — always welcome, especially in `merge-tracker.mjs` and `verify-pipeline.mjs`
- **Docs** — improving the onboarding flow is high-leverage

## Contribution types to avoid

- ❌ Essay-generation "shortcuts" that bypass the multi-draft process
- ❌ Features that help students misrepresent themselves
- ❌ Features that inflate admissions odds or push students toward debt
- ❌ Scraping that violates portal ToS
- ❌ Personalization pushed into system-layer files

## Process

1. **Open an issue first** for any non-trivial change. Align on the approach before coding.
2. **Fork & branch** — descriptive branch name (`feat/gap-year-mode`, `fix/tracker-dedup`).
3. **Write / update tests** — if you added a script, add a test in `test-all.mjs`.
4. **Make a PR** — link the issue. Describe the change, the motivation, and screenshots / examples if UI-facing.
5. **Wait for CI** — checks must pass.
6. **Review** — a maintainer will review. Address feedback; pushback is welcome but stay constructive.
7. **Merge** — maintainer merges after approval.

## Code style

- Node.js, ES modules (`.mjs`)
- YAML for configuration, Markdown for data
- No TypeScript (keeps the barrier low for student contributors)
- Comments only when the *why* is non-obvious

## Translations

When adding `modes/{lang}/`:

- Translate all mode files (_shared, university, essay, scholarship, financial, internship, career-path, compare, deadline, tracker, apply, scan, pipeline, batch, _profile.template)
- Adapt to local admissions systems:
  - **UK**: UCAS, personal statement structure, A-levels, BTECs
  - **Germany**: Abitur, NC (Numerus Clausus), Studienkolleg for internationals
  - **France**: Parcoursup, Bac, CPGE, grandes écoles
  - **India**: JEE, NEET, CUET, private universities
  - **Canada**: per-province systems (OUAC, applyalberta, etc.)
- Include locale-specific financial sections (student loans, government programs, grants)

## Governance

See `GOVERNANCE.md` for the contributor ladder and maintainer process.

## Code of Conduct

All contributors must follow `CODE_OF_CONDUCT.md`. Zero tolerance for harassment or discrimination.

## Questions

- For help using student-ops → [Discussions](../../discussions) or Discord
- For bugs or feature requests → [Issues](../../issues)
- For security concerns → see `SECURITY.md`
