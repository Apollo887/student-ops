# Setup Guide

## Requirements

- [Claude Code](https://docs.claude.com/en/docs/claude-code/setup) v2.0+
- Node.js 18+ (`node --version`)
- npm 9+ (`npm --version`)

## Installation

```bash
# Clone the repo
git clone https://github.com/Apollo887/student-ops.git
cd student-ops

# Install dependencies
npm install
```

## First run

Open Claude Code inside the `student-ops` directory:

```bash
cd student-ops
claude
```

Say `hi`. Claude will detect that it's inside student-ops (via CLAUDE.md) and start the onboarding flow automatically.

Onboarding takes ~5 minutes and sets up:
1. Your stage (high school / undergrad / grad)
2. Your academic profile (GPA, test scores, extracurriculars)
3. Your goals (target schools, career interests, financial constraints)
4. Your tracker and deadline calendar
5. Your portal config for the scanner

## Manual setup (optional)

If you prefer to configure manually before starting Claude:

```bash
# Copy and fill in the profile template
cp config/profile.example.yml config/profile.yml
# Edit config/profile.yml with your details

# Copy the portal config
cp templates/portals.example.yml portals.yml

# Copy the profile customization template
cp modes/_profile.template.md modes/_profile.md
```

Then open Claude Code — it will detect the files and skip onboarding.

## Running scripts

```bash
# Scan for matching scholarships
node scan.mjs --type=scholarship

# Scan for matching universities
node scan.mjs --type=university

# Integrity check
node verify-pipeline.mjs

# Merge batch evaluations into tracker
node merge-tracker.mjs

# Check for student-ops updates
node update-system.mjs check
```

Or use the npm shortcuts:

```bash
npm run scan      # node scan.mjs
npm run merge     # node merge-tracker.mjs
npm run verify    # node verify-pipeline.mjs
npm test          # node test-all.mjs
```

## Playwright setup (optional)

Playwright enables live application form-filling (`modes/apply.md`). To install browsers:

```bash
npx playwright install chromium
```

Without this, all modes work except live form-filling.

## Updating student-ops

```bash
node update-system.mjs check    # see if an update is available
node update-system.mjs apply    # apply update (user data never touched)
node update-system.mjs rollback # undo last update
```

## Troubleshooting

**Claude doesn't enter student-ops mode**
→ Make sure you run `claude` from inside the `student-ops` directory. The CLAUDE.md file must be in the current working directory.

**`node` not found**
→ Install Node.js from https://nodejs.org (LTS version recommended).

**`verify-pipeline.mjs` reports errors**
→ This is expected if you have tracker rows pointing to reports that don't exist yet. Evaluate schools first to generate reports.

**Scan returns no results**
→ Check that `portals.yml` exists (copy from `templates/portals.example.yml`) and `config/profile.yml` is filled in.
