# Governance

Student-ops follows a BDFL (Benevolent Dictator For Life) model with a contributor ladder.

## Roles

### Participant
Anyone who uses student-ops, joins Discord, or participates in Discussions.

### Contributor
Has merged at least one PR.

### Triager
Trusted community members with issue triage permissions. Can label, close spam, and route issues.

### Reviewer
Can approve PRs. Does not merge.

### Maintainer
Full write access. Merges PRs, cuts releases, sets roadmap.

### BDFL
Final decision-maker on architectural questions.

## Progression

- Contributor → Triager: consistent, helpful participation (2–3 months)
- Triager → Reviewer: quality PR reviews, understands the codebase
- Reviewer → Maintainer: nominated by existing maintainers, confirmed by BDFL

## Decisions

- **Small changes** (docs, bugfixes, minor features): reviewer approval + maintainer merge
- **Modes and scoring logic**: 2 maintainer approvals
- **Data contract changes**: BDFL approval required
- **Security fixes**: expedited, any maintainer can merge

## Disagreements

Disagreements get discussed in the relevant issue or PR. If unresolved after reasonable back-and-forth, BDFL decides.

## Release cadence

- Patch (bug fixes, doc updates): as needed
- Minor (new modes, non-breaking): monthly or as features land
- Major (breaking changes): rare, announced 30+ days in advance

## Contact

- Maintainers: listed in CODEOWNERS (when added)
- BDFL: see repo owner on GitHub
- Security: see `SECURITY.md`
