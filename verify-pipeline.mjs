#!/usr/bin/env node
/**
 * verify-pipeline.mjs — health check for student-ops data integrity.
 *
 * Checks:
 *   - applications.md has 9-column rows
 *   - Every status is canonical
 *   - Every report mentioned in notes exists on disk
 *   - No duplicate (institution, program) rows
 *   - Reports contain required headers (URL, Deadline)
 *   - No orphaned reports (report exists but no tracker row)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TRACKER = path.join(__dirname, "data", "applications.md");
const REPORTS = path.join(__dirname, "reports");
const STATES = path.join(__dirname, "templates", "states.yml");

let errors = 0;
let warnings = 0;

function err(msg) { console.error(`✗ ${msg}`); errors++; }
function warn(msg) { console.warn(`⚠ ${msg}`); warnings++; }
function ok(msg) { console.log(`✓ ${msg}`); }

function loadStates() {
  if (!fs.existsSync(STATES)) return new Set();
  const doc = yaml.load(fs.readFileSync(STATES, "utf8"));
  const valid = new Set();
  for (const s of doc.states || []) {
    valid.add(s.label.toLowerCase());
    for (const a of s.aliases || []) valid.add(a.toLowerCase());
  }
  return valid;
}

function parseTracker() {
  if (!fs.existsSync(TRACKER)) { err(`Tracker missing: ${TRACKER}`); return []; }
  const raw = fs.readFileSync(TRACKER, "utf8");
  const rows = [];
  let inTable = false;
  for (const line of raw.split(/\r?\n/)) {
    if (line.startsWith("| # |")) { inTable = true; continue; }
    if (line.startsWith("|---")) continue;
    if (inTable && line.startsWith("|")) {
      const cells = line.split("|").slice(1, -1).map((c) => c.trim());
      if (cells.length >= 9) rows.push(cells);
    } else if (inTable && !line.startsWith("|")) inTable = false;
  }
  return rows;
}

function checkStatuses(rows, validStates) {
  const seen = new Map();
  let statusBad = 0, dupes = 0;
  for (const r of rows) {
    const [num, date, inst, prog, type, score, status] = r;
    if (!validStates.has(status.toLowerCase())) {
      err(`Row ${num}: status "${status}" not canonical`);
      statusBad++;
    }
    const key = `${inst.toLowerCase()}|${prog.toLowerCase()}`;
    if (seen.has(key)) {
      err(`Duplicate row: ${inst} / ${prog} (rows ${seen.get(key)} and ${num})`);
      dupes++;
    } else seen.set(key, num);
  }
  if (statusBad === 0) ok(`All statuses canonical`);
  if (dupes === 0) ok(`No duplicates`);
}

function checkReports(rows) {
  if (!fs.existsSync(REPORTS)) { warn(`Reports dir missing: ${REPORTS}`); return; }
  const reportFiles = new Set(fs.readdirSync(REPORTS).filter((f) => f.endsWith(".md")));
  const linked = new Set();
  let missingHeaders = 0;

  for (const r of rows) {
    const notes = r[8];
    const m = notes.match(/\(reports\/([^)]+)\)/);
    if (!m) continue;
    const file = m[1];
    linked.add(file);
    if (!reportFiles.has(file)) {
      err(`Row ${r[0]}: report file missing: ${file}`);
      continue;
    }
    // Check header
    const content = fs.readFileSync(path.join(REPORTS, file), "utf8");
    if (!/\*\*URL:\*\*/i.test(content)) { err(`${file}: missing **URL:** header`); missingHeaders++; }
    if (!/\*\*Deadline:\*\*/i.test(content)) { warn(`${file}: missing **Deadline:** header`); }
  }

  // Orphan check
  for (const f of reportFiles) {
    if (f.startsWith("compare-")) continue; // compare reports are not tracked
    if (!linked.has(f)) warn(`Orphan report (no tracker row): ${f}`);
  }
  if (missingHeaders === 0) ok(`All reports have URL header`);
}

(function main() {
  const validStates = loadStates();
  const rows = parseTracker();
  console.log(`\n— student-ops pipeline check —`);
  console.log(`Tracker rows: ${rows.length}`);
  if (rows.length > 0) {
    checkStatuses(rows, validStates);
    checkReports(rows);
  }
  console.log(`\n— summary —`);
  console.log(`Errors:   ${errors}`);
  console.log(`Warnings: ${warnings}`);
  if (errors > 0) process.exit(1);
})();
