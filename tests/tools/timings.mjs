// The timing tables of tests/tools/shards.mjs, refreshed from a local full
// run, and the tests that came near their timeout.
//
//   node tests/tools/timings.mjs test-results/full-run/<date>_<time>
//
// The full run gives each shard SF_TIMINGS=<its folder>/timings-<n>.jsonl;
// the browser harness (tests/browser/lib/browser.mjs) writes there one line
// per test ({ file, test, ms, timeout, ok }), one per test that passed its
// timeout ({ file, test, timeout, over: true }) and one per file ({ file, ms }).
// This prints FILE_SECONDS, SEASON_SECONDS, SHOW_SECONDS and SHARED_SECONDS
// as they would be with this run's times (a file or show the run did not
// measure keeps its value), to paste over the tables in shards.mjs. Rounded
// to 5 s; seconds per file are the file's own time less the START seconds
// the plan adds for each file.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SPLIT, FILE_SECONDS, SEASON_SECONDS, SHOW_SECONDS, SHARED_SECONDS, DEFAULT_SEASON, START } from "./shards.mjs";

// Which show a test of a split file is about, from its name; null: one of
// the file's shared tests.
export const SHOW_OF = {
  "conformance-parts.test.mjs": (name) => /^([a-z0-9-]+):/.exec(name)?.[1] ?? null,
  "conformance-rules.test.mjs": (name) => /^([a-z0-9-]+):/.exec(name)?.[1] ?? null,
  "keep-clear-shows.test.mjs": (name) => /^a weather card lower on the dashboard: ([a-z0-9-]+)'s main part plays to the end/.exec(name)?.[1] ?? null,
  "phases.test.mjs": (name) => /^([a-z0-9-]+)$/.exec(name)?.[1] ?? null,
  "decor-reach.test.mjs": (name) => /^([a-z0-9-]+): where a blank spot of its size/.exec(name)?.[1] ?? null,
};

// The split files whose seconds a show are SEASON_SECONDS' entries, by place.
export const SEASON_INDEX = { "conformance-parts.test.mjs": 0, "conformance-rules.test.mjs": 1, "keep-clear-shows.test.mjs": 2 };

// Every record of a run's folder (timings-*.jsonl), each with its shard.
export function readTimings(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir).filter((f) => /^timings-\d+\.jsonl$/.test(f)).sort()) {
    const shard = +/\d+/.exec(f)[0];
    for (const line of fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/)) {
      if (!line.trim()) continue;
      try { out.push({ shard, ...JSON.parse(line) }); } catch { /* a line cut short by a stopped shard */ }
    }
  }
  return out;
}

const r5 = (sec) => Math.max(5, Math.round(sec / 5) * 5);
// The tables with this run's measures: { fileSec, seasonSec, showSec, sharedSec, measured }.
// SEASON_SECONDS holds three files' seconds a show: conformance-parts,
// conformance-rules, keep-clear-shows (SEASON_INDEX).
export function refreshTables(records, { fileSec = FILE_SECONDS, seasonSec = SEASON_SECONDS, showSec = SHOW_SECONDS, sharedSec = SHARED_SECONDS } = {}) {
  const out = { fileSec: { ...fileSec }, seasonSec: Object.fromEntries(Object.entries(seasonSec).map(([k, v]) => [k, [...v]])), showSec: Object.fromEntries(Object.entries(showSec).map(([k, v]) => [k, { ...v }])), sharedSec: { ...sharedSec }, measured: { files: 0, shows: 0 } };
  // per file: the longest of its runs (a file split by show runs in several shards: not a whole file)
  const files = {};
  for (const r of records) if (r.test === undefined && r.ms != null && !SPLIT[r.file]) files[r.file] = Math.max(files[r.file] ?? 0, r.ms);
  for (const [f, ms] of Object.entries(files)) { out.fileSec[f] = r5(ms / 1000 - START); out.measured.files++; }
  // split files: per show and shared, the sum of their tests
  const per = {}, shared = {};
  for (const r of records) {
    if (r.over || r.ms == null || r.test === undefined || !SPLIT[r.file]) continue;
    const id = SHOW_OF[r.file](r.test);
    if (id) ((per[r.file] ??= {})[id] = (per[r.file][id] ?? 0) + r.ms);
    else shared[r.file] = (shared[r.file] ?? 0) + r.ms;
  }
  const shows = new Set();
  for (const [f, byId] of Object.entries(per)) for (const [id, ms] of Object.entries(byId)) {
    const sec = Math.max(1, Math.round(ms / 1000));
    shows.add(id);
    const i = SEASON_INDEX[f];
    if (i !== undefined) {
      out.seasonSec[id] ??= [...(seasonSec[id] ?? DEFAULT_SEASON.slice(0, 2))];
      out.seasonSec[id][i] = i === 0 ? r5(sec) : sec;
      // a test season has no keep-clear-shows time: no hole before one measured
      for (let k = 0; k < i; k++) out.seasonSec[id][k] ??= DEFAULT_SEASON[k];
    } else (out.showSec[f] ??= {})[id] = sec;
  }
  for (const [f, ms] of Object.entries(shared)) out.sharedSec[f] = r5(ms / 1000);
  out.measured.shows = shows.size;
  return out;
}

// The tables as JavaScript, to paste into shards.mjs (several entries a line).
const key = (k) => (/^[a-z_$][\w$]*$/i.test(k) ? k : JSON.stringify(k));
function objectJs(name, obj, value = (v) => JSON.stringify(v), indent = "  ") {
  const entries = Object.keys(obj).sort().map((k) => `${key(k)}: ${value(obj[k])}`), lines = [];
  let line = "";
  for (const e of entries) { if (line && line.length + e.length > 110) { lines.push(line + ","); line = ""; } line += (line ? ", " : "") + e; }
  if (line) lines.push(line + ",");
  return `${name}{\n${lines.map((l) => indent + l).join("\n")}\n${indent.slice(2)}}`;
}
export function tablesJs(t) {
  return [
    objectJs("export const FILE_SECONDS = ", t.fileSec) + ";",
    objectJs("export const SEASON_SECONDS = ", t.seasonSec, (v) => `[${v.join(", ")}]`) + ";",
    `export const SHOW_SECONDS = {\n${Object.keys(t.showSec).sort().map((f) => objectJs(`  ${JSON.stringify(f)}: `, t.showSec[f], undefined, "    ")).join(",\n")},\n};`,
    objectJs("export const SHARED_SECONDS = ", t.sharedSec) + ";",
  ].join("\n");
}

// The tests that took over `share` of their timeout, or passed it: [{ shard,
// file, test, ms, timeout, share, over }], the slowest share first.
export function slowTests(records, share = 0.8) {
  const out = new Map();
  for (const r of records) {
    if (r.test === undefined || !r.timeout) continue;
    const k = `${r.shard}|${r.file}|${r.test}`, prev = out.get(k) || { shard: r.shard, file: r.file, test: r.test, timeout: r.timeout, ms: null, over: false };
    if (r.over) prev.over = true; else prev.ms = r.ms;
    out.set(k, prev);
  }
  return [...out.values()].map((t) => ({ ...t, share: t.ms != null ? t.ms / t.timeout : 1 })).filter((t) => t.over || t.share >= share).sort((a, b) => b.share - a.share || (a.test < b.test ? -1 : 1));
}

export function slowTestsMd(list) {
  if (!list.length) return ["None over 80% of its timeout."];
  return ["| Shard | Test | File | Took | Timeout | Share |", "|---|---|---|---|---|---|",
    ...list.map((t) => `| ${t.shard} | ${t.test.length > 90 ? t.test.slice(0, 87) + "..." : t.test} | ${t.file} | ${t.ms != null ? (t.ms / 1000).toFixed(1) + " s" : "did not end"} | ${t.timeout / 1000} s | ${t.over ? "over" : Math.round(t.share * 100) + "%"} |`)];
}

function main(argv) {
  const dir = argv[0];
  if (!dir) { console.error("usage: node tests/tools/timings.mjs test-results/full-run/<date>_<time>"); return 2; }
  const records = readTimings(dir);
  if (!records.length) { console.error(`no timings-*.jsonl in ${dir} (a run of tests/tools/full-run.mjs writes them)`); return 1; }
  const t = refreshTables(records);
  console.log(`// from ${path.basename(path.resolve(dir))}: ${t.measured.files} files and ${t.measured.shows} shows measured`);
  console.log(tablesJs(t));
  const slow = slowTests(records);
  if (slow.length) console.log(`\n// near or over their timeout:\n${slowTestsMd(slow).map((l) => "// " + l).join("\n")}`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
