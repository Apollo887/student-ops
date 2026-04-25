# Mode: apply — Live Application Assistant

The student is in front of an application form and wants help filling it out. Common App, Coalition App, direct portals, scholarship forms, internship applications.

## When to invoke

- "Help me fill out the Common App"
- "I'm applying to [X] — walk me through it"
- "/student-ops apply"

## Golden rule

**NEVER click Submit.** Draft fields, fill them, verify them. Always stop before submission. The student reviews and submits.

## Step 1 — Identify the form

Ask what platform/form:
- Common App
- Coalition App
- Direct school portal (which school)
- Scholarship form
- Internship / job application
- FAFSA
- CSS Profile

## Step 2 — Pull data

Read `config/profile.yml` and any existing reports for this school. The student's data should already be there.

If fields appear that aren't in the profile:
- Ask the student
- After confirming, OFFER to add to `config/profile.yml` for future applications
- Never just invent data

## Step 3 — Walk through sections

For common sections, show the student what to fill in:

### Personal & Family
- Name, contact, demographics (from profile.yml)
- Parent/guardian info — ask if not in profile
- Sibling info — ask if not in profile

### Education
- High school or college name, CEEB code
- GPA (unweighted AND weighted)
- Class rank (if reported)
- Test scores (Superscore if school allows)

### Activities (Common App limit: 10 slots, 150 char each)
- Read `profile.yml` extracurriculars
- Convert each to the 150-char format per essay mode spec
- Offer to improve phrasing

### Essays
- Personal statement → route to `essay` mode (sub-mode common-app)
- Supplementals → route to `essay` mode (sub-mode why-school / why-major / community)

### Short-answer questions
For common ones ("What do you want to major in?", "Who will write your recs?"), help strategize.

### Recommendations
- Who has the student asked?
- How recent?
- Are they diverse (different angle)? Avoid: 2 teachers from the same subject
- Draft a "thank you + heads up" email to each recommender

## Step 4 — Verify

Before the student hits Submit:
1. Read every field back to them
2. Flag any inconsistencies (e.g., "Your GPA in the form shows 3.85 but you wrote 3.87 in the profile")
3. Check essay word counts haven't gone over
4. Check file uploads (transcript, activity resume)
5. Remind them: application fee, official test score send, transcript sent

## Step 5 — STOP

> "Everything looks correct. I'll stop here — review the form once in your own eyes, then submit when you're ready. After you submit, come back and tell me so I can update the tracker."

## Step 6 — Post-submit

When student says "I submitted [X]":
- Update `data/applications.md` status to `Applied`
- Note the submit date
- Add follow-up reminder (e.g., "check portal in 4 weeks if no response")

## Special forms

### FAFSA
- Walk through each section: student info, school selection (up to 20), parent info, financial info
- Emphasize accuracy over speed
- Don't guess tax numbers — have the student pull them from returns

### CSS Profile
- More invasive than FAFSA (home equity, etc.)
- Separate checklist
- Fee can be waived for low-income students — flag this

### Scholarship forms
- Often have non-obvious requirements (notarized transcript, specific essay structure)
- Check carefully, don't skip
