# Mode: scan — Search Portals for New Opportunities

Use `scan.mjs` to hit portals directly (low LLM cost) and surface new schools, scholarships, or internships matching the student's profile.

## When to invoke

- "Find scholarships I'm eligible for"
- "Show me schools that match my stats"
- "Scan for CS internships this summer"
- "/student-ops scan"

## Sources

Configured in `portals.yml`. Defaults:

### Universities
- IPEDS (federal data, free)
- College Scorecard API (federal, free)
- Common Data Sets (school-published, free but per-school)

### Scholarships
- Fastweb (aggregator, verify before trusting)
- Scholarships.com
- College Board BigFuture Scholarship Search
- Niche
- School-specific merit lists

### Internships
- Handshake (if student has access)
- LinkedIn Jobs (scraped)
- Greenhouse / Ashby / Lever direct (per company)
- Company careers pages

## Step 1 — Pick the scan scope

Ask what to search for:
1. Schools matching profile (CS majors, need-blind, Northeast, etc.)
2. Scholarships matching profile
3. Internships matching target roles

## Step 2 — Run scan.mjs

```bash
node scan.mjs --type=scholarship --student=config/profile.yml
```

Outputs JSON of matches, each with:
- Name
- URL
- Amount / rank / deadline
- Match confidence against profile

## Step 3 — Dedup against tracker

Scan `data/applications.md` and `data/scan-history.tsv`. Exclude already-seen items.

## Step 4 — Show results

| Match | Name | Amount/Key detail | Deadline | Confidence |
|-------|------|-------------------|----------|------------|
| ... | ... | ... | ... | High/Med/Low |

## Step 5 — Queue

Ask: "Which of these should I add to your pipeline for evaluation?"

Add selected ones to `data/pipeline.md` and `data/scan-history.tsv`.

## Step 6 — Proactive suggestions

Beyond what the scan surfaced, consider:
- Scholarships matching a specific award in the student's profile (e.g., "Coca-Cola Scholars if they're in top 10% with leadership")
- Schools not in the scan source but known for the target field
- Emerging or hidden-gem opportunities

Let the student know when you're recommending based on your own judgment vs. scan data.
