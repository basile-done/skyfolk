// The full test run on your own machine: the same steps and the same plan
// (cut into more shards) as the GitHub Actions workflow (.github/workflows/tests.yml), run as a
// plain script. It is the run to do before a merge to main or a release;
// GitHub Actions then runs it once more on the pull request to main.
//
//   npm run test:full                     # everything: a shard for every file and show, 40 at a time (the first 40 20 s apart)
//   npm run test:full -- --count 40       # another count (40: the workflow's)
//   npm run test:full -- --jobs 8         # at most 8 shards at once (default: LOCAL_JOBS, 40)
//   npm run test:full -- --shards 3,7     # only these shards (after the unit step)
//   npm run test:full -- --skip-unit      # browser shards only
//   npm run test:full -- --unit           # the unit tests even when they passed on this commit
//   npm run test:full -- --no-post        # no commit status on GitHub
//   npm run test:full -- --compare test-results/full-run/<date>_<time>   # totals against that run
//   npm run test:full -- --compare <run> --per-shard   # and every shard side by side
//
// Steps: the workflow's own commands (WORKFLOW below), in its order:
//   1. npm run build:check ("dist/ is what src/ builds");
//   2. npm run test:unit (every unit file in one run, the files the
//      workflow's "unit" job runs in shards; the limit is unit.wholeMinutes
//      of tests/ci-config.json),
//      skipped when it passed before on this very commit with a clean tree
//      (UNIT_MARKER, unitSkip below; --unit runs it anyway);
//      when 1 or 2 fails, the browser shards do not run (the workflow's
//      "browser" job needs "unit");
//   3. the test builds (node dev/build.mjs --test), once for every shard:
//      the shards run with SF_PREBUILT=1 and build nothing themselves (on
//      GitHub Actions each shard builds its own);
//   4. npm run test:shard -- <n>/<count> for every shard of
//      tests/tools/shards.mjs, --jobs of them at a time, each with its two
//      browsers (--test-concurrency=2) and a 55-minute limit. Every shard
//      runs even when another fails (fail-fast off). The plan is the
//      workflow's, cut into LOCAL_COUNT shards (one for every file and show)
//      where the workflow has CI_COUNT (40) (tests/tools/shards.mjs); --count gives another. With
//      more shards than the plan has units (a file, a show), some shards are
//      empty: they are skipped, not started and not counted. Shards
//      of the first wave (the first --jobs) start STAGGER_SECONDS apart, so
//      their browsers do not all start in the same second; later ones start
//      as soon as a slot frees, since shards end at different times; each shard's limit counts from its own
//      start.
// The setup the workflow does on every runner (SETUP) is done once by hand.
//
// Output: test-results/full-run/<date>_<time>/ (git-ignored) holds
// summary.md and summary.json (every step: passed or failed, minutes, when
// each shard started, test counts, the failing tests; the telemetry's
// summary; the tests near or over their timeout), one log per step
// (build-check.log, unit.log, shard-001.log, ...), telemetry.csv (CPU, RAM,
// GPU and processes every ~2 s: tests/tools/telemetry.mjs), timings-NN.jsonl
// (every test's time, for node tests/tools/timings.mjs <folder>, which
// prints the shard plan's timing tables refreshed), with --compare
// compare.md, and artifacts/, the failure screenshots this run left in
// tests/artifacts/. The exit code is 0 only when every step passed.
//
// Flat reporting: with hundreds of shards, a line per shard is noise. The console
// shows a header, one line per step before the shards, a progress line every
// PROGRESS_MINUTES (5), a line only for a shard that failed or timed out, and
// one totals line. summary.md gives the totals and a row only for the steps
// before the shards and for shards that failed, timed out or were slow
// (slowShard below), each failure at most FAILURE_LINES (10) lines with its
// log; summary.json keeps every shard.
//
// GitHub: a whole run then sets the commit status "local-full-suite" on the
// tested commit (tests/tools/post-status.mjs, through the gh command line
// and its sign-in; no token is stored), with a failed run's summary in a
// secret gist once it passed the privacy check. Not for uncommitted changes
// or a commit GitHub does not have yet: push it, then
// node tests/tools/post-status.mjs test-results/full-run/<date>_<time>.
//
// Browser: Playwright's Chromium drawing with the GPU (SF_BROWSER=chromium-gpu,
// as real users' browsers draw), unless SF_BROWSER says otherwise;
// SF_BROWSER=chromium is GitHub's way (the headless shell, no GPU, CI=true).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { plan, ROOT, LOCAL_COUNT, SHARD_MINUTES, WARN_MINUTES } from "./shards.mjs";
import { postStatus } from "./post-status.mjs";
import { CI } from "./ci-config.mjs";
import { startTelemetry, summarizeTelemetry, telemetryMd } from "./telemetry.mjs";
import { readTimings, slowTests, slowTestsMd } from "./timings.mjs";
import { compareRuns, loadSummary } from "./compare-runs.mjs";

export const UNIT_MINUTES = CI.unit.wholeMinutes;
// the local count and a shard's limit (the workflow's timeout-minutes) are shards.mjs'
export { LOCAL_COUNT, SHARD_MINUTES };
// What the workflow's jobs run, word for word; the full run runs the same
// commands (the shard expression filled in), and tests/unit/shards.test.mjs
// fails when the workflow's "run:" lines differ from these. SETUP is the
// runner's own setup, done once by hand on a machine (npm ci, a browser).
export const WORKFLOW_SHARD = "${{ matrix.shard }}/${{ strategy.job-total }}";
export const WORKFLOW = {
  unit: ["npm ci", "npm run build:check", `npm run test:unit-shard -- ${WORKFLOW_SHARD}`],
  browser: ["npm ci", "npx playwright install --with-deps chromium", `npm run test:shard -- ${WORKFLOW_SHARD}`],
};
export const SETUP = ["npm ci", "npx playwright install --with-deps chromium"];
// The test builds, once before the shards (each shard then skips its own:
// SF_PREBUILT=1, tests/tools/shards.mjs). When every shard built its own,
// 16 shards started together held the CPU for over two minutes before any
// browser opened (December 2026).
export const BUILD_STEP = ["test builds", "npm run build:test", "test-build.log"];
// The full run's steps: [name, command, log, minutes].
export const UNIT_STEPS = [
  ["dist is what src builds", WORKFLOW.unit[1], "build-check.log"],
  // the whole unit suite: the workflow's unit shards together (unit-shards.mjs)
  ["unit tests", "npm run test:unit", "unit.log", UNIT_MINUTES],
];
// A passed unit step leaves UNIT_MARKER (git-ignored, under test-results/):
// the commit it passed on. The next full run skips the unit tests only when
// HEAD is that commit and the tree is clean, both when the unit tests passed
// and now (no change, staged, unstaged or untracked, that the commit does not
// hold). --unit runs them anyway; --skip-unit skips them whatever the marker.
export const UNIT_MARKER = path.join(ROOT, "test-results", "unit-passed.json");
export function unitSkip({ head, clean, marker, force = false, skipUnit = false }) {
  if (skipUnit) return { skip: true, why: "--skip-unit" };
  if (force) return { skip: false, why: "--unit: run anyway" };
  if (!marker?.sha) return { skip: false, why: "no earlier pass recorded" };
  if (marker.sha !== head) return { skip: false, why: `the last pass was on ${marker.sha.slice(0, 7)}, not this commit` };
  if (!clean) return { skip: false, why: "the tree has changes the commit does not hold" };
  return { skip: true, why: `passed on this commit (${head.slice(0, 7)}) with a clean tree, ${marker.at}${marker.tests ? `, ${marker.tests} tests` : ""}` };
}
export function readUnitMarker(file = UNIT_MARKER) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return null; }
}
export const shardCommand = (n, count) => WORKFLOW.browser[2].replace(WORKFLOW_SHARD, `${n}/${count}`);
// LOCAL_COUNT shards (one file or show each, none empty), by default LOCAL_JOBS (40) at a
// time with the GPU, one per three CPU threads without it; the first wave
// starts STAGGER_SECONDS apart, and after it a shard that ends makes room
// for the next at once. A shard of one file uses one browser (its second
// lane idle), so 40 such shards are about the 40 browsers of 20 shards of
// several files, which held ~39% CPU and passed; 20 of them held ~9-13%
// (6 December 2026, chosen by the maintainer). The timing checks (frame times, fades after a scroll, page
// loads) need spare CPU. On 24 threads: without the GPU, 16 at once (about
// 70% CPU) failed many of them; with the GPU, all 32 at once held the CPU at
// ~100% and failed 7 timing checks, while 6 at once used ~17% and passed
// (6 December 2026). A shard's time is mostly the shows' own playing time,
// so fewer at once barely slows each shard (about 13 minutes either way).
export const STAGGER_SECONDS = 20;
export const LOCAL_JOBS = 40;
export const defaultJobs = (count = LOCAL_COUNT, cpus = os.availableParallelism?.() ?? os.cpus().length, gpu = true) => Math.max(1, Math.min(count, gpu ? LOCAL_JOBS : Math.floor(cpus / 3)));
// Run every item with at most jobs at once, longest-first as given: each
// start waits staggerMs after the start before it; an item that ends makes
// room for the next. run(item) → a promise. o.sleep(ms), o.now() for tests.
export async function pool(items, jobs, run, { staggerMs = STAGGER_SECONDS * 1000, now = Date.now, sleep = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  const queue = [...items];
  let nextStart = 0;
  // only the first wave (the first `jobs` starts) is staggered
  let started = 0;
  const wave = Math.min(jobs, queue.length);
  const turn = () => {
    if (started++ >= wave) return Promise.resolve();
    const t = now(), wait = Math.max(0, nextStart - t); nextStart = Math.max(nextStart, t) + staggerMs; return sleep(wait);
  };
  const worker = async () => { for (let p; (p = queue.shift()) !== undefined;) { await turn(); await run(p); } };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(jobs, queue.length)) }, worker));
}

// Test counts and failing tests from node:test output (spec or TAP reporter).
export function parseLog(text) {
  const counts = {};
  for (const m of text.matchAll(/^[#ℹ]\s+(tests|suites|pass|fail|cancelled|skipped|todo)\s+(\d+)\s*$/gmu)) counts[m[1]] = (counts[m[1]] || 0) + +m[2];
  const failing = new Set();
  // spec: the "✖ failing tests:" block at the end lists each failing test
  const block = text.split(/^✖ failing tests:\s*$/mu)[1];
  // ("test at <file>:<line>:<col>" before each)
  let file = "";
  if (block) for (const line of block.split(/\r?\n/)) {
    const at = /^test at (.+?):\d+:\d+\s*$/.exec(line);
    // the harness (tests/browser/lib/) names no test file
    if (at) { file = /[\\/]lib[\\/]/.test(at[1]) ? "" : at[1].replace(/\\/g, "/").replace(/^.*?tests\/browser\//, "").replace(/^.*?tests\//, ""); continue; }
    const m = /^\s*✖ (.+?)(?: \([\d.]+m?s\))?\s*$/u.exec(line);
    if (m) failing.add(file ? `${m[1]} (${file})` : m[1]);
  }
  // TAP
  for (const m of text.matchAll(/^\s*not ok \d+ - (.+?)(?: # .*)?$/gm)) failing.add(m[1]);
  return { counts, failing: [...failing] };
}

function parseArgs(argv) {
  const at = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
  const count = at("--count") ? +at("--count") : LOCAL_COUNT;
  if (!Number.isInteger(count) || count < 1) throw new Error(`--count needs a positive integer, not ${at("--count")}`);
  const o = { post: !argv.includes("--no-post"), compare: at("--compare"), perShard: argv.includes("--per-shard"), count, jobs: at("--jobs") ? +at("--jobs") : defaultJobs(count, undefined, [undefined, "", "auto", "chromium-gpu"].includes(process.env.SF_BROWSER)), skipUnit: argv.includes("--skip-unit"), unit: argv.includes("--unit"), shards: null };
  if (o.skipUnit && o.unit) throw new Error("--unit and --skip-unit: one or the other");
  if (!Number.isInteger(o.jobs) || o.jobs < 1) throw new Error(`--jobs needs a positive integer, not ${at("--jobs")}`);
  if (o.compare && !fs.existsSync(o.compare)) throw new Error(`--compare: no run at ${o.compare} (a run's folder or its summary.json)`);
  if (at("--shards")) {
    o.shards = at("--shards").split(",").map((x) => +x);
    if (o.shards.some((n) => !Number.isInteger(n) || n < 1 || n > count)) throw new Error(`--shards takes numbers from 1 to ${count}`);
  }
  return o;
}

const stamp = (d = new Date()) => {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
};
const clock = () => new Date().toTimeString().slice(0, 8);
const mins = (ms) => (ms / 60000).toFixed(1);

// Kill a process and everything it started (node --test starts one process
// per file, each with its browser).
function killTree(child) {
  if (child.exitCode !== null) return;
  if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  else try { process.kill(-child.pid, "SIGKILL"); } catch { child.kill("SIGKILL"); }
}

async function browserVersion() {
  try { const b = await chromium.launch(); const v = b.version(); await b.close(); return v; } catch { return "(did not launch)"; }
}

const running = new Set();
// "npm run x -- y" → [command, args, spawn options]: npm's own script when
// the run was started with npm run (no shell), else npm through the shell.
function npm(cmd) {
  const words = cmd.split(" ");
  if (words[0] !== "npm") throw new Error(`not an npm command: ${cmd}`);
  if (process.env.npm_execpath) return [process.execPath, [process.env.npm_execpath, ...words.slice(1)], {}];
  return ["npm", words.slice(1), { shell: process.platform === "win32" }];
}
function step(name, cmd, { log, env = process.env, minutes }) {
  return new Promise((resolve) => {
    const out = fs.createWriteStream(log);
    const t0 = Date.now();
    out.write(`[full-run] ${cmd}\n`);
    const [bin, args, extra] = npm(cmd);
    const child = spawn(bin, args, { cwd: ROOT, env, stdio: ["ignore", "pipe", "pipe"], detached: process.platform !== "win32", ...extra });
    running.add(child);
    child.stdout.pipe(out, { end: false });
    child.stderr.pipe(out, { end: false });
    let timedOut = false;
    const timer = minutes ? setTimeout(() => { timedOut = true; out.write(`\n[full-run] ${name}: over its ${minutes}-minute limit, stopped\n`); killTree(child); }, minutes * 60000) : null;
    child.on("close", (code) => {
      clearTimeout(timer);
      running.delete(child);
      out.end(() => {
        const ms = Date.now() - t0;
        const { counts, failing } = parseLog(fs.readFileSync(log, "utf8"));
        resolve({ name, ok: code === 0 && !timedOut, code, timedOut, minutes: +mins(ms), counts, failing, log: path.basename(log), t0 });
      });
    });
  });
}

function report(r) {
  if (isShard(r) && r.ok) return;
  const c = r.counts.tests != null ? `, ${r.counts.pass ?? 0}/${r.counts.tests} tests passed` : "";
  console.log(`[${clock()}] ${r.name}: ${r.ok ? "passed" : r.timedOut ? "TIMED OUT" : "FAILED"} (${r.minutes} min${c})${r.ok ? "" : `, see ${r.log}`}`);
}

export const PROGRESS_MINUTES = 5, FAILURE_LINES = 10, SLOW_FACTOR = 1.25;
export const isShard = (r) => /^shard \d+\/\d+$/.test(r.name);
// Slow: a shard that passed but took SLOW_FACTOR times its estimate or more,
// or WARN_MINUTES (25), the plan's warning, whatever its estimate.
export const slowShard = (r) => isShard(r) && r.ok && r.minutes != null && ((r.est && r.minutes >= SLOW_FACTOR * r.est) || r.minutes >= WARN_MINUTES);
// The shards' totals from a run's steps (and its count of empty shards).
export function shardTotals(steps, empty = 0) {
  const sh = steps.filter(isShard), ran = sh.filter((r) => !r.skipped);
  const tests = ran.reduce((t, r) => t + (r.counts?.tests ?? 0), 0), pass = ran.reduce((t, r) => t + (r.counts?.pass ?? 0), 0);
  return {
    ran: ran.length, empty, notRun: sh.length - ran.length, passed: ran.filter((r) => r.ok).length, failed: ran.filter((r) => !r.ok && !r.timedOut).length,
    timedOut: ran.filter((r) => r.timedOut).length, slow: ran.filter(slowShard).length, tests, pass,
    longest: ran.length ? Math.max(...ran.map((r) => r.minutes ?? 0)) : null, summed: +ran.reduce((t, r) => t + (r.minutes ?? 0), 0).toFixed(1),
  };
}
const shardWords = (t) => `${t.ran} shards run${t.empty ? ` (${t.empty} empty, skipped)` : ""}${t.notRun ? `, ${t.notRun} not run` : ""}: ${t.passed} passed, ${t.failed} failed, ${t.timedOut} timed out${t.slow ? `, ${t.slow} slow` : ""}; ${t.pass}/${t.tests} tests passed`;
// The console's one line while the shards run.
export const progressLine = ({ done, total, failed, running, minutes }) => `progress at ${minutes} min: ${done}/${total} shards done, ${running} running, ${failed} failed or timed out`;
// The console's last line.
export const totalsLine = (s, file = "summary.md") => `full run ${s.ok ? "PASSED" : "FAILED"} in ${s.minutes} min; ${shardWords(shardTotals(s.steps, s.emptyShards))}: ${file}`;
// A failing step's block, at most FAILURE_LINES lines, its log named first.
export function failureBlock(r, max = FAILURE_LINES) {
  const items = [];
  if (r.timedOut) items.push("- stopped at its time limit");
  for (const f of r.failing || []) items.push(`- ${f}`);
  if (!r.failing?.length && !r.timedOut) items.push(`- exit code ${r.code}, no failing test named: read the log`);
  const room = max - 1, shown = items.length > room ? items.slice(0, room - 1) : items;
  return [`### ${r.name} (${r.log})`, ...shown, ...(items.length > shown.length ? [`- and ${items.length - shown.length} more: read the log`] : [])];
}

export function summaryMd(s) {
  const t = shardTotals(s.steps, s.emptyShards);
  const lines = [`# Full test run, ${s.started}`, "", `Result: **${s.ok ? "passed" : "FAILED"}** in ${s.minutes} min. Commit ${s.commit}${s.dirty ? " (with uncommitted changes)" : ""}, ${s.shardCount} shards, ${s.jobs} at a time, Node ${process.versions.node}, ${os.availableParallelism?.() ?? os.cpus().length} CPU threads. Browser: ${s.browser}.`, "",
    `Shards: ${shardWords(t)}. Longest shard ${t.longest ?? "-"} min, all shards summed ${t.summed} min. Every shard is in summary.json.`, ""];
  const rows = s.steps.filter((r) => !isShard(r) || (!r.skipped && (!r.ok || slowShard(r))));
  lines.push("| Step | Result | Started | Minutes | Estimate | Tests | Failed | Log |", "|---|---|---|---|---|---|---|---|");
  for (const r of rows) lines.push(`| ${r.name} | ${r.ok && r.skipped ? "skipped (passed on this commit before)" : slowShard(r) ? "passed, slow" : r.ok ? "passed" : r.timedOut ? "timed out" : r.skipped ? "not run" : "FAILED"} | ${r.startMin != null ? `+${r.startMin}` : ""} | ${r.minutes ?? ""} | ${r.est ?? ""} | ${r.counts?.tests ?? ""} | ${(r.counts?.fail ?? 0) + (r.counts?.cancelled ?? 0) || ""} | ${r.log ?? ""} |`);
  if (t.notRun) lines.push(`| browser shards (${t.notRun}) | not run: a step before them failed | | | | | | |`);
  lines.push("", `Started: minutes after the run began. Rows: the steps before the shards, and the shards that failed, timed out or were slow (${SLOW_FACTOR}× their estimate or ${WARN_MINUTES} min).`);
  const bad = s.steps.filter((r) => !r.skipped && (r.failing?.length || !r.ok));
  if (bad.length) {
    lines.push("", "## Failing");
    for (const r of bad) lines.push("", ...failureBlock(r));
  }
  if (s.artifacts.length) lines.push("", `Screenshots of failing tests: artifacts/ (${s.artifacts.length} files).`);
  if (s.slowTests) lines.push("", "## Tests near or over their timeout", "", ...slowTestsMd(s.slowTests));
  if (s.telemetry) lines.push("", "## Resources (telemetry.csv)", "", ...telemetryMd(s.telemetry, s.telemetry));
  return lines.join("\n") + "\n";
}

async function main(argv) {
  const o = parseArgs(argv);
  const t0 = Date.now(), started = new Date();
  const dir = path.join(ROOT, "test-results", "full-run", stamp(started));
  fs.mkdirSync(dir, { recursive: true });
  const git = (...a) => spawnSync("git", a, { cwd: ROOT, encoding: "utf8" }).stdout?.trim() || "";
  // Every step's log keeps the whole test output (the console is short
  // already), even when the caller asked for quiet test runs.
  delete process.env.SF_QUIET;
  // Playwright's Chromium (npm run test:setup, once), with the GPU by default:
  // the frame-time checks then measure real drawing (tests/README.md, "Decisions
  // on the runs", "The full run is local"). The run stops when it is missing, rather than test
  // in another browser. SF_BROWSER=chromium runs it as GitHub Actions does:
  // the headless shell, no GPU, and CI=true, so the frame-time checks of
  // screens.test.mjs only report (a 4K page takes ~100 ms a frame there).
  if (!process.env.SF_BROWSER || process.env.SF_BROWSER === "auto") process.env.SF_BROWSER = "chromium-gpu";
  if (process.env.SF_BROWSER === "chromium") process.env.CI ??= "true";
  if (process.env.SF_BROWSER.startsWith("chromium") && !fs.existsSync(chromium.executablePath())) {
    console.error(`Playwright's Chromium is not installed (${chromium.executablePath()}).\nRun once: npm run test:setup   (or set SF_BROWSER=chrome to use the system Chrome)`);
    return 2;
  }
  const browser = process.env.SF_BROWSER === "chromium" ? `Playwright's Chromium ${await browserVersion()}, no GPU (as on GitHub Actions), CI=true`
    : process.env.SF_BROWSER === "chromium-gpu" ? `Playwright's Chromium ${await browserVersion()} with the GPU` : `SF_BROWSER=${process.env.SF_BROWSER}`;
  const treeClean = () => !git("status", "--porcelain");
  const s = { browser, started: started.toISOString(), sha: git("rev-parse", "HEAD"), commit: git("rev-parse", "--short", "HEAD"), dirty: !!git("status", "--porcelain", "--untracked-files=no"), shardCount: o.count, jobs: o.jobs, steps: [], artifacts: [] };
  console.log(`[${clock()}] full run: ${o.count} shards, ${o.jobs} at a time, ${browser}; logs in ${path.relative(ROOT, dir)}`);

  // CPU, RAM and GPU every ~2 s, with the shards running at that moment
  let shardsRunning = 0;
  const telemetry = startTelemetry(path.join(dir, "telemetry.csv"), { running: () => shardsRunning });
  const stopAll = () => { for (const c of running) killTree(c); process.exit(130); };
  process.on("SIGINT", stopAll);
  process.on("SIGTERM", stopAll);

  // Each step runs only when the ones before it passed. The test builds
  // (tests/.build/) are written once, last, and no shard writes them again.
  // The unit tests are skipped when they passed on this commit already.
  const cleanAtStart = treeClean();
  const unit = unitSkip({ head: s.sha, clean: cleanAtStart, marker: readUnitMarker(), force: o.unit, skipUnit: o.skipUnit });
  s.unit = unit;
  const [checkStep, unitStep] = UNIT_STEPS;
  const steps = o.skipUnit ? [BUILD_STEP] : unit.skip ? [checkStep, BUILD_STEP] : [checkStep, unitStep, BUILD_STEP];
  if (!o.skipUnit) console.log(`[${clock()}] unit tests: ${unit.skip ? "skipped" : "will run"}: ${unit.why}`);
  let ok = true;
  for (const [name, cmd, log, minutes] of steps) {
    if (!ok) { s.steps.push({ name, ok: false, skipped: true }); continue; }
    const r = await step(name, cmd, { log: path.join(dir, log), minutes });
    report(r); s.steps.push(r); ok = r.ok;
    if (name === checkStep[0] && unit.skip) s.steps.push({ name: unitStep[0], ok: true, skipped: true, why: unit.why });
    // a pass on a clean tree, before and after, of the commit the run began on
    if (name === unitStep[0] && r.ok && cleanAtStart && treeClean() && git("rev-parse", "HEAD") === s.sha) {
      fs.mkdirSync(path.dirname(UNIT_MARKER), { recursive: true });
      fs.writeFileSync(UNIT_MARKER, JSON.stringify({ sha: s.sha, at: new Date().toISOString(), tests: r.counts.tests ?? null }, null, 2) + "\n");
    }
  }

  // empty shards (more shards than units) are skipped and not counted
  const all = plan({ count: o.count }), empty = all.filter((p) => !p.files.length);
  s.emptyShards = empty.length;
  const shards = all.filter((p) => p.files.length && (!o.shards || o.shards.includes(p.shard)));
  const asked = o.shards ? empty.filter((p) => o.shards.includes(p.shard)).map((p) => p.shard) : [];
  if (asked.length) console.log(`[${clock()}] empty, nothing to run: shard ${asked.join(", ")}`);
  const width = Math.max(2, String(o.count).length);
  if (!ok) {
    for (const p of shards) s.steps.push({ name: `shard ${p.shard}/${o.count}`, ok: false, skipped: true });
    console.log(`[${clock()}] browser shards not run: a step before them failed`);
  } else {
    // longest first, so the pool ends together
    const queue = [...shards].sort((a, b) => b.est - a.est || a.shard - b.shard);
    const results = [];
    // a progress line every PROGRESS_MINUTES, the only line while shards pass
    const progress = setInterval(() => console.log(`[${clock()}] ${progressLine({ done: results.length, total: queue.length, running: shardsRunning, failed: results.filter((r) => !r.ok).length, minutes: mins(Date.now() - t0) })}`), PROGRESS_MINUTES * 60000);
    progress.unref?.();
    // o.jobs at a time, the first wave STAGGER_SECONDS apart
    await pool(queue, o.jobs, async (p) => {
      const name = `shard ${p.shard}/${o.count}`, nn = String(p.shard).padStart(width, "0");
      const env = { ...process.env, SF_TIMINGS: path.join(dir, `timings-${nn}.jsonl`), SF_PREBUILT: "1" };
      shardsRunning++;
      const r = await step(name, shardCommand(p.shard, o.count), { log: path.join(dir, `shard-${nn}.log`), env, minutes: SHARD_MINUTES });
      shardsRunning--;
      r.shard = p.shard; r.est = +mins(p.est * 1000); r.startMin = +mins(r.t0 - t0);
      report(r); results.push(r);
    });
    clearInterval(progress);
    results.sort((a, b) => a.shard - b.shard);
    s.steps.push(...results);
    ok = results.every((r) => r.ok);
  }

  // the failure screenshots this run wrote
  const art = path.join(ROOT, "tests", "artifacts");
  if (fs.existsSync(art)) for (const f of fs.readdirSync(art)) {
    const src = path.join(art, f);
    if (fs.statSync(src).isFile() && fs.statSync(src).mtimeMs >= t0) {
      fs.mkdirSync(path.join(dir, "artifacts"), { recursive: true });
      fs.copyFileSync(src, path.join(dir, "artifacts", f));
      s.artifacts.push(f);
    }
  }

  s.ok = ok; s.minutes = +mins(Date.now() - t0);
  const tm = await telemetry.stop();
  try {
    s.telemetry = { ...summarizeTelemetry(fs.readFileSync(path.join(dir, "telemetry.csv"), "utf8")), gpuSource: tm.gpuSource, gpuNote: tm.gpuNote };
  } catch (e) { s.telemetry = { samples: 0, note: String(e.message || e) }; }
  s.slowTests = slowTests(readTimings(dir));
  for (const r of s.steps) delete r.t0;
  fs.writeFileSync(path.join(dir, "summary.json"), JSON.stringify(s, null, 2) + "\n");
  fs.writeFileSync(path.join(dir, "summary.md"), summaryMd(s));
  console.log(`[${clock()}] ${totalsLine(s, path.relative(ROOT, path.join(dir, "summary.md")))}`);
  if (o.compare) {
    try {
      const md = compareRuns(loadSummary(path.resolve(o.compare)), s, { perShard: o.perShard }).join("\n") + "\n";
      fs.writeFileSync(path.join(dir, "compare.md"), md);
      console.log(md);
    } catch (e) { console.log(`[${clock()}] no comparison: ${e.message}`); }
  }
  if (o.post && !o.shards && !o.skipUnit) postStatus(dir);
  else if (o.post) console.log(`[${clock()}] no commit status: only a whole run (no --shards, no --skip-unit) reports one`);
  return ok ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
