#!/usr/bin/env node
/**
 * merge-tracker.mjs — merge batch/tracker-additions/*.tsv into data/applications.md
 *
 * Rules:
 *   - Never duplicate (institution, program) entries. If exists, UPDATE in place.
 *   - Add new rows sorted by deadline (nearest first, then by number).
 *   - Validate status against templates/states.yml.
 *   - Move processed TSVs to batch/tracker-additions/.merged/
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TRACKER = path.join(__dirname, "data", "applications.md");
const ADDITIONS = path.join(__dirname, "batch", "tracker-additions");
const MERGED = path.join(ADDITIONS, ".merged");
const STATES = path.join(__dirname, "templates", "states.yml");

const COLUMNS = ["#", "Date", "Institution", "Program", "Type", "Score", "Status", "Deadline", "Notes"];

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

function ensureTracker() {
  if (fs.existsSync(TRACKER)) return;
  fs.mkdirSync(path.dirname(TRACKER), { recursive: true });
  const header =
    "# Applications Tracker\n\n" +
    "| # | Date | Institution | Program | Type | Score | Status | Deadline | Notes |\n" +
    "|---|------|-------------|---------|------|-------|--------|----------|-------|\n";
  fs.writeFileSync(TRACKER, header);
}

function parseTracker() {
  const raw = fs.readFileSync(TRACKER, "utf8");
  const lines = raw.split(/\r?\n/);
  const rows = [];
  let inTable = false;
  let headerIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l.startsWith("| # |")) { inTable = true; headerIdx = i; continue; }
    if (l.startsWith("|---")) continue;
    if (inTable && l.startsWith("|")) {
      const cells = l.split("|").slice(1, -1).map((c) => c.trim());
      if (cells.length >= 9) rows.push({ cells, original: l });
    } else if (inTable && !l.startsWith("|")) {
      inTable = false;
    }
  }
  return { lines, rows, headerIdx };
}

function readAdditions() {
  if (!fs.existsSync(ADDITIONS)) return [];
  const out = [];
  for (const f of fs.readdirSync(ADDITIONS)) {
    if (!f.endsWith(".tsv")) continue;
    const p = path.join(ADDITIONS, f);
    const content = fs.readFileSync(p, "utf8").trim();
    for (const line of content.split(/\r?\n/)) {
      const cells = line.split("\t");
      if (cells.length !== 9) {
        console.warn(`WARN: ${f} has ${cells.length} columns, expected 9. Skipping line.`);
        continue;
      }
      // Convert from TSV column order (status before score) to applications.md order (score before status)
      // TSV: num, date, institution, program, type, status, score, report, deadline
      // MD: num, date, institution, program, type, score, status, deadline, notes
      const [num, date, institution, program, type, status, score, report, deadline] = cells;
      out.push({ file: p, row: { num, date, institution, program, type, score, status, deadline, notes: report } });
    }
  }
  return out;
}

function normalizeStatus(status, validSet) {
  const cleaned = status.replace(/\*\*/g, "").trim();
  if (validSet.has(cleaned.toLowerCase())) return cleaned;
  console.warn(`WARN: Status "${status}" not in canonical states. Using "Evaluated".`);
  return "Evaluated";
}

function rowToLine(r) {
  return `| ${r.num} | ${r.date} | ${r.institution} | ${r.program} | ${r.type} | ${r.score} | ${r.status} | ${r.deadline} | ${r.notes} |`;
}

function merge() {
  ensureTracker();
  const validStates = loadStates();
  const { lines, rows, headerIdx } = parseTracker();
  const additions = readAdditions();
  if (additions.length === 0) {
    console.log("No additions to merge.");
    return;
  }

  // Build index of existing rows by institution+program
  const existing = new Map();
  for (const r of rows) {
    const [num, date, institution, program, ...rest] = r.cells;
    const key = `${institution.toLowerCase()}|${program.toLowerCase()}`;
    existing.set(key, r);
  }

  const newRows = [];
  let updates = 0;
  for (const { file, row } of additions) {
    row.status = normalizeStatus(row.status, validStates);
    const key = `${row.institution.toLowerCase()}|${row.program.toLowerCase()}`;
    if (existing.has(key)) {
      // Update in place — preserve original num if different
      const orig = existing.get(key);
      const origNum = orig.cells[0];
      row.num = origNum;
      orig.updated = rowToLine(row);
      updates++;
    } else {
      newRows.push(row);
    }
  }

  // Rewrite: replace updated rows, append new rows
  const outLines = [...lines];
  // Find the first empty line after the table to insert before
  let insertAt = lines.length;
  let inTable = false;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith("| # |")) inTable = true;
    else if (inTable && !lines[i].startsWith("|")) { insertAt = i; break; }
  }

  // Apply updates
  for (const r of rows) {
    if (r.updated) {
      const idx = outLines.indexOf(r.original);
      if (idx >= 0) outLines[idx] = r.updated;
    }
  }

  // Sort new rows by deadline ascending
  newRows.sort((a, b) => {
    const da = a.deadline && a.deadline !== "rolling" ? a.deadline : "9999-12-31";
    const db = b.deadline && b.deadline !== "rolling" ? b.deadline : "9999-12-31";
    return da.localeCompare(db);
  });

  const newLines = newRows.map(rowToLine);
  outLines.splice(insertAt, 0, ...newLines);

  fs.writeFileSync(TRACKER, outLines.join("\n"));
  console.log(`✓ Merged ${newRows.length} new, updated ${updates} existing.`);

  // Move processed TSVs
  if (!fs.existsSync(MERGED)) fs.mkdirSync(MERGED, { recursive: true });
  for (const { file } of additions) {
    const dest = path.join(MERGED, path.basename(file));
    fs.renameSync(file, dest);
  }
}

merge();
