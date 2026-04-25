#!/usr/bin/env node
/**
 * scan.mjs — zero-LLM portal scanner
 *
 * Scans configured portals (portals.yml) for universities / scholarships /
 * internships matching the student's profile. Emits JSON of matches.
 *
 * Usage:
 *   node scan.mjs --type=university
 *   node scan.mjs --type=scholarship
 *   node scan.mjs --type=internship
 *   node scan.mjs --type=all
 *
 * Matches are deduped against data/scan-history.tsv.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORTALS = path.join(__dirname, "portals.yml");
const PROFILE = path.join(__dirname, "config", "profile.yml");
const HISTORY = path.join(__dirname, "data", "scan-history.tsv");

function parseArgs(argv) {
  const args = { type: "all" };
  for (const a of argv.slice(2)) {
    const m = a.match(/^--([^=]+)=(.+)$/);
    if (m) args[m[1]] = m[2];
  }
  return args;
}

function loadYaml(p) {
  if (!fs.existsSync(p)) return null;
  return yaml.load(fs.readFileSync(p, "utf8"));
}

function loadHistory() {
  if (!fs.existsSync(HISTORY)) return new Set();
  return new Set(
    fs.readFileSync(HISTORY, "utf8")
      .split(/\r?\n/)
      .filter(Boolean)
      .map((l) => l.split("\t")[1])
  );
}

function appendHistory(matches, type) {
  fs.mkdirSync(path.dirname(HISTORY), { recursive: true });
  const now = new Date().toISOString().slice(0, 10);
  const lines = matches.map((m) => `${now}\t${m.id}\t${type}\t${m.name}`);
  fs.appendFileSync(HISTORY, lines.join("\n") + "\n");
}

// ============================================================
// Scholarship scanners
// ============================================================

function scanNamedScholarships(portals, profile, history) {
  const named = portals?.scholarships || [];
  const curated = portals?.named_scholarships || [];
  const out = [];
  for (const s of curated) {
    const id = `named:${s.name.toLowerCase().replace(/\s+/g, "-")}`;
    if (history.has(id)) continue;
    out.push({
      id,
      source: "curated",
      type: "scholarship",
      name: s.name,
      url: s.url,
      amount: s.amount || null,
      deadline_month: s.deadline_month,
      eligibility: s.eligibility,
      match_confidence: scoreNamedScholarshipFit(s, profile),
    });
  }
  return out;
}

function scoreNamedScholarshipFit(scholarship, profile) {
  // Simple heuristic matching
  let score = 0;
  const elig = (scholarship.eligibility || "").toLowerCase();
  const fin = profile?.financial || {};
  const stage = profile?.student?.stage;
  if (stage !== "high_school" && stage !== "undergrad") return 0;

  if (elig.includes("pell") && fin.aid_needed) score += 0.3;
  if (elig.includes("low-income") && ["low", "middle"].includes(fin.family_income_bracket)) score += 0.3;
  if (elig.includes("top 10") || elig.includes("top 20")) {
    const rank = profile?.academics?.class_rank || "";
    if (/top 10|top 5|top 20/i.test(rank)) score += 0.3;
  }
  if (elig.includes("stem") || elig.includes("science")) {
    const fields = (profile?.career_goals?.target_fields || []).join(" ").toLowerCase();
    if (/computer|engineer|science|math|bio|chem|physics/.test(fields)) score += 0.3;
  }
  if (elig.includes("leadership")) {
    if ((profile?.extracurriculars || []).some((e) => /captain|president|leader|founder/i.test(e.role || ""))) score += 0.2;
  }
  return Math.min(1, score);
}

// ============================================================
// University scanners (stub — wire up College Scorecard API here)
// ============================================================

async function scanUniversities(portals, profile, history) {
  // Full implementation would call College Scorecard API.
  // Placeholder: return empty and warn.
  console.warn("scan.mjs: university scanning requires COLLEGE_SCORECARD_API_KEY. Skipping.");
  return [];
}

// ============================================================
// Internship scanners (stub — wire up Handshake/Greenhouse/etc.)
// ============================================================

async function scanInternships(portals, profile, history) {
  console.warn("scan.mjs: internship scanning requires per-portal credentials. Skipping.");
  return [];
}

// ============================================================
// Main
// ============================================================

async function main() {
  const args = parseArgs(process.argv);
  const portals = loadYaml(PORTALS);
  if (!portals) {
    console.error(`portals.yml not found. Copy templates/portals.example.yml to portals.yml first.`);
    process.exit(1);
  }
  const profile = loadYaml(PROFILE);
  if (!profile) {
    console.error(`config/profile.yml not found. Run onboarding first.`);
    process.exit(1);
  }
  const history = loadHistory();

  const all = [];
  if (args.type === "scholarship" || args.type === "all") {
    all.push(...scanNamedScholarships(portals, profile, history));
  }
  if (args.type === "university" || args.type === "all") {
    all.push(...(await scanUniversities(portals, profile, history)));
  }
  if (args.type === "internship" || args.type === "all") {
    all.push(...(await scanInternships(portals, profile, history)));
  }

  // Sort by match confidence descending
  all.sort((a, b) => (b.match_confidence || 0) - (a.match_confidence || 0));

  console.log(JSON.stringify({ count: all.length, matches: all }, null, 2));

  // Only append to history if user wants to (pass --save)
  if (args.save === "true") appendHistory(all, args.type);
}

main().catch((e) => { console.error(e); process.exit(1); });
