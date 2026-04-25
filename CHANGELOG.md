# Changelog

All notable changes to student-ops will be documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] — 2026-04-24

### Added
- Initial public release
- `CLAUDE.md` — system brain, onboarding flow, data contract enforcement
- `AGENTS.md` — guidance for AI coding agents
- `DATA_CONTRACT.md` — user/system layer separation
- Core modes:
  - `university` — 10-block school evaluation (A–J) with reach/match/safety
  - `essay` — multi-pass essay assistant for Common App, supplementals, scholarship, activities
  - `scholarship` — effort-to-odds scoring, eligibility matching
  - `financial` — aid package analyzer with debt projection and appeal drafting
- Secondary modes: `internship`, `career-path`, `compare`, `deadline`, `tracker`, `apply`, `scan`, `pipeline`, `batch`
- `scan.mjs` — portal scanner (scholarships, universities, internships)
- `merge-tracker.mjs` — TSV merging into applications.md with dedup
- `verify-pipeline.mjs` — data integrity checks
- `update-system.mjs` — version management
- `templates/states.yml` — canonical application states
- `templates/portals.example.yml` — portal configuration template
- `config/profile.example.yml` — student profile template
- Community files: README, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, SUPPORT, GOVERNANCE, LEGAL_DISCLAIMER

### Not yet implemented
- College Scorecard API integration (`scan.mjs` stub)
- Handshake / LinkedIn internship scanning (`scan.mjs` stub)
- Remote update endpoint (`update-system.mjs` returns up-to-date placeholder)
- Test suite (`test-all.mjs`)
- Translations (English only)
- Dashboard UI
