# User Profile — Student-Ops

<!-- ============================================================
     THIS FILE IS YOURS. Never auto-updated by student-ops releases.

     Put user-specific content here:
     - Custom archetypes (e.g., "I'm applying to conservatories")
     - Custom scoring weights
     - Personal narrative, essay voice, deal-breakers
     - Parent/family context the AI should know about
     ============================================================ -->

## How to use this file

Anything the student says that changes how evaluations should work goes HERE, not in `_shared.md`.

Examples:
- "I care more about financial fit than prestige" → adjust scoring weights below
- "I want to major in music composition" → add Conservatory/Arts archetype
- "Don't recommend schools east of the Mississippi" → add to geographic filter
- "Mom works at [School], we get 50% tuition" → financial override

---

## Custom Scoring Weights (optional)

If the default weights in `_shared.md` don't fit your priorities, override them here. Must sum to 1.00.

```yaml
# Uncomment and edit to use custom weights
# scoring_weights:
#   academic_fit: 0.25
#   admissions_fit: 0.05
#   financial_fit: 0.30       # weight cost heavily
#   career_outcomes: 0.15
#   campus_culture: 0.10
#   location: 0.05
#   program_depth: 0.05
#   growth: 0.03
#   gut_fit: 0.02
```

---

## Custom Archetypes

Add non-standard school types relevant to your search. Examples:

```yaml
# custom_archetypes:
#   - name: "Music Conservatory"
#     signals: ["audition required", "BM degree", "studio teacher", "performance focus"]
#     priority_criteria: ["studio teacher reputation", "performance opportunities", "location near industry"]
#   - name: "3/2 Engineering Program"
#     signals: ["3+2", "combined degree with engineering school"]
```

---

## Personal Narrative

Copy key parts from `config/profile.yml` here if you want the AI to weight them heavily in evaluations and essays:

**Headline:**
> (your one-line description)

**Defining moments** (used by essay mode):
-

**What makes you unique:**
-

---

## Deal-breakers (absolute)

Things that auto-SKIP a school:
-

Things that auto-SKIP an internship/job:
-

---

## Soft preferences

Things that should lower scores but not auto-skip:
-

---

## Family & Financial Context

(Private — not included in essays, but the AI uses this for realistic recommendations)

- Parent contribution expected:
- Siblings in college:
- Special circumstances (medical, divorce, first-gen, etc.):
- 529 plan / savings:
- Willingness to take federal loans:
- Willingness to take private loans: (usually: no)

---

## Essay Voice Notes

Instructions for the essay mode:

- Tone: (formal / conversational / reflective / witty / other)
- Things I overuse: (words, phrases to avoid in drafts)
- Sentence style: (short and punchy / flowing / mixed)
- Topics I will NOT write about:
- Topics I want to write about:

---

## Relationships

If you're applying to the same schools/scholarships as someone else (sibling, friend), note it here:
-

---

## Notes to the AI

Anything else you want the AI to remember:
-
