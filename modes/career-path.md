# Mode: career-path — Career Path Research

When the student asks "if I study X, what careers open up?" or "what's the path from [major] to [career]?" — research the realistic trajectory and share it, sources cited.

**Read `config/profile.yml` for `career_goals` and `target_fields`.**

## When to invoke

- "What can I do with a major in X?"
- "How do people become [career]?"
- "Is [career] worth pursuing?"
- "Should I do a PhD / MBA / MD?"
- "What's the pipeline from [school/major] to [job]?"

## Framework: 5 layers

### Layer 1 — The direct path

What does the "typical" linear route look like?
- Undergrad major
- Common internships / research during undergrad
- First job or grad school
- 5-year trajectory
- 10-year trajectory

Sources:
- BLS occupational outlook handbook
- LinkedIn alumni search (e.g., "filtered by major X at school Y")
- Professional association data (e.g., APA for psychology, ACM for CS)

### Layer 2 — The adjacent paths

What other careers does this major open? (Often 5–10 legitimate options.)
For each:
- Common entry point
- Whether it needs grad school
- Whether current undergrad is sufficient
- Salary range

### Layer 3 — The hidden paths

Less obvious career exits. Examples:
- CS major → quantitative finance
- English major → UX writing
- Biology major → patent law (via JD)

### Layer 4 — The credentialing cost

Be honest about gatekeeping:
- Jobs that require a PhD (research scientist, professor)
- Jobs that require a specific grad degree (MD, JD, MBA)
- Jobs where undergrad prestige still matters (IB, MBB consulting, top law)
- Jobs where skills > credentials (SWE, product, design, content)

### Layer 5 — Market reality

- BLS growth projections
- Displacement risk (AI, automation, offshoring)
- Geographic concentration (must you live in a specific city?)
- Compensation curve (starting → median → top decile)

## Structured output

```markdown
## Career Paths from [Major / Field]

### Direct path (the "expected" route)
1. Undergrad: ...
2. Internships: ...
3. First job: ... | Grad school: ...
4. 5-year: ...
5. 10-year: ...

### Adjacent paths (5–7 legitimate pivots)

| Career | Entry path | Grad needed? | Median salary | Note |
|--------|-----------|--------------|----------------|------|
| ... | ... | ... | ... | ... |

### Hidden paths (non-obvious but accessible)
- ...
- ...

### Credential requirements
- [Career A] requires [credential]
- [Career B] is accessible without further credentials

### Market outlook
- Growth: [X]% over 10 years (BLS)
- Displacement risk: ...
- Geographic concentration: ...
- Salary curve: entry $X → median $Y → top decile $Z

### Sources
- [BLS link]
- [LinkedIn alumni query]
- [Industry report]
- [Date of data]
```

## Honest framing

- Don't pitch a field you're not an expert in. Show the data, let the student decide.
- If a field has a brutal 80% attrition rate (e.g., academic tenure), say so.
- If a field is accessible without a specific major, say so — it's usually better for a student to hear "your major doesn't limit you here."
- Don't under-sell unglamorous-but-stable paths (accounting, actuarial science, nursing, teaching).
- For creative fields (film, music, fine art), address income realism.

## After research

- If the student is considering this path: offer to map universities strong in this field (`/student-ops university`)
- If the student is deciding between paths: offer a compare-paths output (two side by side)
- If the path requires grad school: offer to map the grad application timeline
