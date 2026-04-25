#!/usr/bin/env node
/**
 * student-ops test suite
 * Run: node test-all.mjs
 * Exit 0 = all pass. Exit 1 = failures found.
 */

import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';

const ROOT = dirname(fileURLToPath(import.meta.url));
const path = (...parts) => join(ROOT, ...parts);

let passed = 0;
let failed = 0;
const failures = [];

function ok(label) {
  process.stdout.write(`  ✓ ${label}\n`);
  passed++;
}

function fail(label, detail = '') {
  process.stdout.write(`  ✗ ${label}${detail ? ': ' + detail : ''}\n`);
  failed++;
  failures.push(label);
}

function section(title) {
  process.stdout.write(`\n${title}\n${'-'.repeat(title.length)}\n`);
}

function fileExists(rel) {
  return existsSync(path(rel));
}

function readFile(rel) {
  return readFileSync(path(rel), 'utf8');
}

function check(label, cond, detail = '') {
  cond ? ok(label) : fail(label, detail);
}

// ─── Section 1: Required files ────────────────────────────────────────────────
section('Required files');

const requiredFiles = [
  'CLAUDE.md',
  'AGENTS.md',
  'DATA_CONTRACT.md',
  'CONTRIBUTING.md',
  'CODE_OF_CONDUCT.md',
  'GOVERNANCE.md',
  'SECURITY.md',
  'SUPPORT.md',
  'LEGAL_DISCLAIMER.md',
  'LICENSE',
  'README.md',
  'CHANGELOG.md',
  'CITATION.cff',
  'VERSION',
  'package.json',
  '.gitignore',
  'scan.mjs',
  'merge-tracker.mjs',
  'verify-pipeline.mjs',
  'update-system.mjs',
  'test-all.mjs',
  'config/profile.example.yml',
  'templates/states.yml',
  'templates/portals.example.yml',
  'data/applications.md',
  'data/pipeline.md',
  'data/scan-history.tsv',
  'data/deadlines.md',
  '.github/workflows/test.yml',
  '.github/dependabot.yml',
  '.github/PULL_REQUEST_TEMPLATE.md',
  '.github/ISSUE_TEMPLATE/bug_report.md',
  '.github/ISSUE_TEMPLATE/feature_request.md',
  '.claude/skills/student-ops/SKILL.md',
  'docs/ARCHITECTURE.md',
  'docs/SETUP.md',
  'docs/CUSTOMIZATION.md',
];

for (const f of requiredFiles) {
  check(`exists: ${f}`, fileExists(f));
}

// ─── Section 2: Required mode files ───────────────────────────────────────────
section('Mode files');

const requiredModes = [
  '_shared.md', '_profile.template.md',
  'university.md', 'essay.md', 'scholarship.md', 'financial.md',
  'internship.md', 'career-path.md', 'compare.md', 'deadline.md',
  'tracker.md', 'apply.md', 'pipeline.md', 'batch.md', 'scan.md',
];

for (const m of requiredModes) {
  check(`modes/${m} exists`, fileExists(`modes/${m}`));
}

// ─── Section 3: templates/states.yml validity ─────────────────────────────────
section('templates/states.yml');

try {
  const raw = readFile('templates/states.yml');
  const doc = yaml.load(raw);
  check('parses as valid YAML', true);
  check('has states array', Array.isArray(doc?.states));
  const labels = doc?.states?.map(s => s.label) ?? [];
  const required = ['Researching', 'Evaluated', 'Applied', 'Deferred', 'Waitlisted', 'Accepted', 'Rejected', 'Enrolled', 'Declined', 'SKIP'];
  for (const s of required) {
    check(`state exists: ${s}`, labels.includes(s));
  }
  check('each state has id, label, description', doc.states.every(s => s.id && s.label && s.description));
} catch (e) {
  fail('states.yml parse', e.message);
}

// ─── Section 4: config/profile.example.yml validity ───────────────────────────
section('config/profile.example.yml');

try {
  const raw = readFile('config/profile.example.yml');
  const doc = yaml.load(raw);
  check('parses as valid YAML', true);
  check('has student.stage', !!doc?.student?.stage);
  check('has student.full_name', !!doc?.student?.full_name);
  check('has academics block', !!doc?.academics);
  check('has academics.gpa_unweighted', doc?.academics?.gpa_unweighted !== undefined);
  check('has financial block', !!doc?.financial);
  check('has career_goals', !!doc?.career_goals);
} catch (e) {
  fail('profile.example.yml parse', e.message);
}

// ─── Section 5: package.json validity ─────────────────────────────────────────
section('package.json');

try {
  const pkg = JSON.parse(readFile('package.json'));
  check('parses as valid JSON', true);
  check('has name', !!pkg.name);
  check('has version', !!pkg.version);
  check('has type: module', pkg.type === 'module');
  check('has js-yaml dependency', !!pkg.dependencies?.['js-yaml']);
  check('has scan script', !!pkg.scripts?.scan);
  check('has merge script', !!pkg.scripts?.merge);
  check('has verify script', !!pkg.scripts?.verify);
  check('has test script', !!pkg.scripts?.test);
} catch (e) {
  fail('package.json parse', e.message);
}

// ─── Section 6: .gitignore user-layer exclusions ──────────────────────────────
section('.gitignore user-layer protection');

try {
  const gi = readFile('.gitignore');
  const userLayerFiles = ['config/profile.yml', 'modes/_profile.md', 'portals.yml', 'essays/', 'output/', 'aid-letters/'];
  for (const f of userLayerFiles) {
    check(`gitignores: ${f}`, gi.includes(f));
  }
} catch (e) {
  fail('.gitignore read', e.message);
}

// ─── Section 7: README quality ────────────────────────────────────────────────
section('README.md quality');

try {
  const readme = readFile('README.md');
  check('has CI badge', readme.includes('actions/workflows/test.yml/badge.svg'));
  check('has Claude Code badge', readme.includes('Claude_Code'));
  check('has Node.js badge', readme.includes('Node.js'));
  check('has license badge', readme.includes('License'));
  check('mentions career-ops', readme.includes('career-ops'));
  check('has ethical disclaimer', readme.toLowerCase().includes('not an admissions consultant') || readme.toLowerCase().includes('filter'));
  check('has quick start section', readme.toLowerCase().includes('quick start') || readme.toLowerCase().includes('getting started'));
  check('has mode table', readme.includes('|'));
  check('min 200 chars', readme.length >= 200);
} catch (e) {
  fail('README read', e.message);
}

// ─── Section 8: CLAUDE.md completeness ────────────────────────────────────────
section('CLAUDE.md completeness');

try {
  const claude = readFile('CLAUDE.md');
  check('min 3000 chars', claude.length >= 3000);
  check('has onboarding section', claude.toLowerCase().includes('onboarding'));
  check('has data contract reference', claude.toLowerCase().includes('data contract') || claude.toLowerCase().includes('user layer'));
  check('has mode routing table', claude.includes('university') && claude.includes('essay'));
  check('has ethical use section', claude.toLowerCase().includes('ethical'));
  check('has canonical states reference', claude.toLowerCase().includes('canonical'));
} catch (e) {
  fail('CLAUDE.md read', e.message);
}

// ─── Section 9: modes/_shared.md completeness ─────────────────────────────────
section('modes/_shared.md completeness');

try {
  const shared = readFile('modes/_shared.md');
  check('min 1500 chars', shared.length >= 1500);
  check('has scoring dimensions', shared.includes('Academic fit') || shared.includes('academic fit'));
  check('has reach/match/safety logic', shared.toLowerCase().includes('reach') && shared.toLowerCase().includes('safety'));
  check('has essay quality rubric', shared.toLowerCase().includes('essay') || shared.toLowerCase().includes('voice'));
} catch (e) {
  fail('_shared.md read', e.message);
}

// ─── Section 10: CITATION.cff validity ────────────────────────────────────────
section('CITATION.cff');

try {
  const cff = readFile('CITATION.cff');
  check('has cff-version', cff.includes('cff-version'));
  check('has title', cff.includes('title:'));
  check('has authors', cff.includes('authors:'));
  check('has license', cff.includes('license:'));
} catch (e) {
  fail('CITATION.cff read', e.message);
}

// ─── Section 11: Script syntax (import check) ─────────────────────────────────
section('Script syntax');

const scripts = ['scan.mjs', 'merge-tracker.mjs', 'verify-pipeline.mjs', 'update-system.mjs'];
for (const s of scripts) {
  try {
    const content = readFile(s);
    check(`${s} is non-empty`, content.length > 100);
    check(`${s} uses ES modules`, content.includes('import ') || content.includes('export '));
  } catch (e) {
    fail(`${s} read`, e.message);
  }
}

// ─── Section 12: data files ────────────────────────────────────────────────────
section('data files');

check('data/ folder exists', fileExists('data'));
check('data/.gitkeep exists', fileExists('data/.gitkeep'));

// User-layer data files — only checked when present (not in CI)
if (fileExists('data/applications.md')) {
  try {
    const apps = readFile('data/applications.md');
    check('applications.md has header row', apps.includes('Institution'));
    check('applications.md has column for Deadline', apps.includes('Deadline'));
    check('applications.md has column for Type', apps.includes('Type'));
  } catch (e) {
    fail('applications.md read', e.message);
  }
} else {
  ok('applications.md not present (user-layer, expected in CI)');
}

if (fileExists('data/pipeline.md')) {
  try {
    const pipeline = readFile('data/pipeline.md');
    check('pipeline.md exists and readable', pipeline.length >= 10);
  } catch (e) {
    fail('pipeline.md read', e.message);
  }
} else {
  ok('pipeline.md not present (user-layer, expected in CI)');
}

if (fileExists('data/deadlines.md')) {
  try {
    const deadlines = readFile('data/deadlines.md');
    check('deadlines.md exists and readable', deadlines.length >= 10);
  } catch (e) {
    fail('deadlines.md read', e.message);
  }
} else {
  ok('deadlines.md not present (user-layer, expected in CI)');
}

// ─── Summary ──────────────────────────────────────────────────────────────────
process.stdout.write('\n' + '═'.repeat(40) + '\n');
process.stdout.write(`student-ops test suite: ${passed} passed, ${failed} failed\n`);

if (failures.length > 0) {
  process.stdout.write('\nFailed checks:\n');
  for (const f of failures) {
    process.stdout.write(`  • ${f}\n`);
  }
  process.exit(1);
} else {
  process.stdout.write('All checks passed.\n');
  process.exit(0);
}
