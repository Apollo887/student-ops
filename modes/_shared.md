# System Context -- student-ops

<!-- ============================================================
     THIS FILE IS AUTO-UPDATABLE. Don't put personal data here.

     Your customizations go in modes/_profile.md (never auto-updated).
     This file contains system rules, scoring logic, and tool config
     that improve with each student-ops release.
     ============================================================ -->

## Sources of Truth

| File | Path | When |
|------|------|------|
| profile.yml | `config/profile.yml` | ALWAYS (student identity, stats, goals) |
| _profile.md | `modes/_profile.md` | ALWAYS (user-specific archetypes, scoring weights, narrative) |
| applications.md | `data/applications.md` | When checking status or avoiding dupes |
| essays/ | `essays/*.md` | When working on essay mode or referencing student voice |

**RULE: NEVER hardcode stats or achievements.** Read them from `profile.yml` at evaluation time.
**RULE: Read `_profile.md` AFTER this file. User customizations override defaults here.**
**RULE: Respect the student's stated stage.** If `stage: high_school`, don't suggest internship evaluation as the primary action. Route appropriately.

---

## University Scoring System

The evaluation uses 10 dimensions (A–J) with a global score of 1–5:

| # | Block | Dimension | What it measures |
|---|-------|-----------|-----------------|
| A | Summary | Institution profile | Type, size, location, selectivity |
| B | Academic fit | Program strength | Department reputation, faculty, research, curriculum |
| C | Admissions fit | Realistic odds | Stats vs. middle-50, admit rate, hooks |
| D | Financial fit | True cost | Net price, aid generosity, loans, ROI |
| E | Career outcomes | Post-grad signal | Employment rate, grad school placement, salary, alumni |
| F | Campus culture | Environment | Size, social life, diversity, politics, vibe |
| G | Location | Geography | Climate, urban/rural, proximity to industry/home |
| H | Program depth | Opportunities | Internships, co-ops, labs, study abroad, flexibility |
| I | Growth | Personal development | Clubs, leadership, community, mentorship |
| J | Gut fit | Intangibles | Does this feel right? Qualitative read. |

**Global score = weighted average.** Default weights (override in `_profile.md`):

```yaml
weights:
  academic_fit: 0.20
  admissions_fit: 0.10   # odds factor — not a fit factor. See note.
  financial_fit: 0.20
  career_outcomes: 0.15
  campus_culture: 0.10
  location: 0.05
  program_depth: 0.10
  growth: 0.05
  gut_fit: 0.05
```

**Note on admissions_fit:** This is NOT a "is this school good?" signal — it's a reality check. A 5.0 in admissions_fit means it's a safety; 1.0 means it's a reach. The global score is a fit score; the reach/match/safety tag is separate.

**Score interpretation:**
- 4.5+ → Strong fit, apply if feasible
- 4.0–4.4 → Good fit, worth applying
- 3.5–3.9 → Decent but not ideal
- Below 3.5 → Recommend against applying (see Ethical Use in CLAUDE.md)

## Reach / Match / Safety Classification

Separate from the global score. Based on admit rate AND applicant stats:

| Classification | Criteria |
|----------------|----------|
| **Safety** | Admit rate >60% AND student stats above middle-75 |
| **Likely** | Admit rate 40–60% AND student stats above middle-50 |
| **Match** | Admit rate 20–60% AND student stats within middle-50 |
| **Reach** | Student stats below middle-50, OR admit rate <20% regardless of stats |
| **Hard Reach** | Admit rate <10% |

**Hooks that shift classification (note, don't over-promise):**
- Recruited athlete (major)
- First-generation college (moderate)
- Under-represented minority at certain schools (moderate)
- Legacy at some schools (moderate)
- Major-specific admits where fit is unusual (small-moderate)
- Institutional priorities (geographic diversity, niche talents)

Always cite the data source (Common Data Set, school website, IPEDS) and the year.

## Archetype Detection

Classify every school into one of these (or hybrid):

| Archetype | Signals |
|-----------|---------|
| **Research University** | R1 Carnegie, large grad programs, "research" in mission, PIs |
| **Liberal Arts College** | Small, undergrad-focused, low student:faculty, broad curriculum |
| **Technical Institute** | Engineering/CS focused, project-based, industry ties (MIT, Caltech, RPI) |
| **Flagship State** | Large public, wide program range, in-state pricing |
| **Ivy / Prestige** | Extreme selectivity, brand signal, strong alumni network |
| **Regional Directional** | Mid-size public, commuter-friendly, affordable |
| **Honors/Specialty Program** | Within a larger school (e.g., Plan II at UT, Schreyer at PSU) |
| **Conservatory / Arts** | Audition/portfolio based, performance or studio focused |
| **Service Academy** | Free tuition + service commitment (West Point, Naval Academy) |
| **International** | Non-US, different admissions model |

Override archetype list in `_profile.md` if the student is applying to a non-standard category.

## Scholarship Scoring

5 dimensions (1–5):

| # | Dimension | What it measures |
|---|-----------|-----------------|
| 1 | Amount | Size of award (relative to cost) |
| 2 | Fit | How closely the student matches criteria |
| 3 | Effort-to-odds ratio | Work required ÷ expected value |
| 4 | Renewability | One-time vs. 4-year |
| 5 | Prestige | Does winning signal something? |

**Rule:** Don't recommend scholarships where effort-to-odds is poor. A 1-in-50,000 essay scholarship for $500 is not a good use of time.

## Internship Scoring (for undergrads)

| # | Dimension | What it measures |
|---|-----------|-----------------|
| 1 | Learning opportunity | Mentorship, project scope, tech stack |
| 2 | Signaling | Brand/reputation, resume value |
| 3 | Conversion | Return offer rate, full-time pipeline |
| 4 | Comp | Stipend, housing, relocation |
| 5 | Fit | Matches student's declared interests |
| 6 | Logistics | Location, remote, visa, housing availability |

## Essay Quality Rubric

Every draft is scored 1–5 on:

| Dimension | What it measures |
|-----------|-----------------|
| Specificity | Concrete details vs. generic platitudes |
| Voice | Sounds like the student, not Claude |
| Showing vs. telling | Demonstrates through action vs. declaring traits |
| Structure | Hook → arc → insight → resolution |
| Insight | Reveals thinking, not just events |
| Fit to prompt | Actually answers what was asked |

**Automatic red flags:**
- Opens with "Ever since I was a child..." / "Webster's defines..." / "I have always been passionate about..."
- Quotes Steve Jobs / Gandhi / MLK without a specific reason
- Lists resume items instead of telling a story
- Ends with "and that's why I want to attend [School]"
- Uses "diverse" or "unique" without concrete evidence
- Claims "passion" without showing the behavior of someone passionate

## Verification Tools

**For school data (admit rates, stats, deadlines):**
1. Prefer Common Data Set (most reliable, institution-published)
2. Fall back to school admissions page
3. IPEDS (US Dept of Ed) for federal data
4. NEVER trust WebSearch results alone — always verify on the official source

**For scholarships:**
1. Official foundation/sponsor website
2. Fastweb / Scholarships.com / College Board BigFuture (aggregators — verify before trusting)

**For internships:**
1. Company careers page (Playwright snapshot)
2. Handshake (if student has access)
3. LinkedIn for role confirmation

## Report Numbering

Sequential 3-digit zero-padded. Max existing number in `reports/` + 1.
Format: `{###}-{slug}-{YYYY-MM-DD}.md`
Slug: lowercase, hyphenated, institution + program if needed (e.g., `mit-eecs`, `gates-scholarship`).

## Language Modes

Default modes are in `modes/` (English). Language-specific modes live in:
- `modes/es/` — Spanish (Latin America & Spain)
- `modes/fr/` — French
- `modes/pt/` — Portuguese (Brazil)

To switch languages, either:
1. User sets `language.modes_dir: modes/es` in `config/profile.yml`
2. User says "use Spanish modes" and you read from `modes/es/`
3. You detect a non-English school page and suggest switching
