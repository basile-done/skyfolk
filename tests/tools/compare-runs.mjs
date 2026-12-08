// Two local full runs side by side: the totals of a run against an earlier
// one (a benchmark), from their summary.json; with --per-shard every step's
// minutes too (300 rows with 300 shards, so not by default).
//
//   node tests/tools/compare-runs.mjs <earlier run> [<later run>] [--per-shard]
//
// A run is its folder (test-results/full-run/<date>_<time>) or its
// summary.json; without a later run, the latest folder in
// test-results/full-run/. npm run test:full -- --compare <earlier run> writes
// the same comparison into the new run's folder (compare.md).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT } from "./shards.mjs";

export const RUNS = path.join(ROOT, "test-results", "full-run");

export function loadSummary(p) {
  const file = fs.existsSync(p) && fs.statSync(p).isDirectory() ? path.join(p, "summary.json") : p;
  return { ...JSON.parse(fs.readFileSync(file, "utf8")), dir: path.dirname(file) };
}
export function latestRun(dir = RUNS) {
  const runs = fs.existsSync(dir) ? fs.readdirSync(dir).filter((d) => fs.existsSync(path.join(dir, d, "summary.json"))).sort() : [];
  return runs.length ? path.join(dir, runs.at(-1)) : null;
}

const isShard = (r) => /^shard \d+\/\d+$/.test(r.name);
// A run's totals: whole run, unit tests, the shards' sum, the longest shard,
// shard count and how many at a time, the telemetry's averages and peaks.
export function totals(s) {
  const shards = s.steps.filter((r) => isShard(r) && r.minutes != null);
  const unit = s.steps.find((r) => r.name === "unit tests");
  const t = s.telemetry?.all || {};
  return {
    run: s.minutes, unit: unit?.minutes ?? null, shardSum: +shards.reduce((a, r) => a + r.minutes, 0).toFixed(1),
    longest: shards.length ? Math.max(...shards.map((r) => r.minutes)) : null, shards: s.shardCount, jobs: s.jobs,
    passed: s.steps.filter((r) => r.ok).length, failed: s.steps.filter((r) => !r.ok && !r.skipped).length, timedOut: s.steps.filter((r) => r.timedOut).length,
    cpuAvg: t.cpu_pct?.avg ?? null, ramPeak: t.ram_used_gb?.peak ?? null, gpuAvg: t.gpu_3d_pct?.avg ?? null, gpuMemPeak: t.gpu_mem_gb?.peak ?? null,
  };
}

const f1 = (x) => (x == null ? "" : (Math.round(x * 10) / 10).toString());
const diff = (a, b) => (a == null || b == null ? "" : `${b - a >= 0 ? "+" : ""}${f1(b - a)}${a ? ` (${b - a >= 0 ? "+" : ""}${Math.round(((b - a) / a) * 100)}%)` : ""}`);
const result = (r) => (!r ? "" : r.ok && r.skipped ? "skipped" : r.ok ? "passed" : r.timedOut ? "timed out" : r.skipped ? "not run" : "failed");

// The comparison as Markdown lines: totals, the steps that did not pass in
// the later run, and with o.perShard every step by name.
export function compareRuns(a, b, { perShard = false } = {}) {
  const ta = totals(a), tb = totals(b);
  const lines = [`# ${b.started} against ${a.started}`, "",
    `Earlier: commit ${a.commit}, ${a.shardCount} shards, ${a.jobs} at a time. Later: commit ${b.commit}, ${b.shardCount} shards, ${b.jobs} at a time.` + (a.shardCount !== b.shardCount ? " The shard counts differ, so shard numbers do not match: compare the totals." : ""), "",
    "| Total | Earlier | Later | Change |", "|---|---|---|---|"];
  const row = (name, k, unit = "") => { if (ta[k] != null || tb[k] != null) lines.push(`| ${name} | ${f1(ta[k])}${ta[k] != null ? unit : ""} | ${f1(tb[k])}${tb[k] != null ? unit : ""} | ${diff(ta[k], tb[k])} |`); };
  row("Whole run", "run", " min"); row("Unit tests", "unit", " min"); row("All shards, summed", "shardSum", " min"); row("Longest shard", "longest", " min");
  row("Steps failed", "failed"); row("Shards timed out", "timedOut");
  row("CPU, average", "cpuAvg", "%"); row("RAM used, peak", "ramPeak", " GB"); row("GPU 3D, average", "gpuAvg", "%"); row("GPU memory, peak", "gpuMemPeak", " GB");
  const bad = b.steps.filter((r) => !r.ok && !r.skipped).map((r) => r.name);
  lines.push("", bad.length ? `Failed or timed out in the later run: ${bad.join(", ")}.` : "Nothing failed in the later run.");
  if (!perShard) return lines;
  lines.push("", "| Step | Earlier | Later | Change | Result |", "|---|---|---|---|---|");
  const names = [...new Set([...a.steps, ...b.steps].map((r) => r.name))];
  const order = (n) => (isShard({ name: n }) ? [1, +/\d+/.exec(n)[0], +n.split("/")[1]] : [0, 0, 0]);
  names.sort((x, y) => { const [p, q] = [order(x), order(y)]; return p[0] - q[0] || p[2] - q[2] || p[1] - q[1]; });
  for (const n of names) {
    const ra = a.steps.find((r) => r.name === n), rb = b.steps.find((r) => r.name === n);
    lines.push(`| ${n} | ${f1(ra?.minutes)} | ${f1(rb?.minutes)} | ${diff(ra?.minutes, rb?.minutes)} | ${[result(ra), result(rb)].filter(Boolean).join(" → ")} |`);
  }
  return lines;
}

function main(argv) {
  const perShard = argv.includes("--per-shard"), [earlier, later = latestRun()] = argv.filter((x) => x !== "--per-shard");
  if (!earlier || !later) { console.error("usage: node tests/tools/compare-runs.mjs <earlier run folder or summary.json> [<later run>]"); return 2; }
  console.log(compareRuns(loadSummary(earlier), loadSummary(later), { perShard }).join("\n"));
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
