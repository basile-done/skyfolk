// The CI shard plan (tests/tools/shards.mjs) and the SF_SEASON list of the
// browser conformance suites (tests/browser/lib/conformance.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { plan, browserFiles, seasonIds, parseShard, laneTime, CONFORMANCE, FILE_SECONDS, SEASON_SECONDS, DEFAULT_COUNT, ROOT } from "../tools/shards.mjs";
import { pickSeasons, ALL_IDS } from "../browser/lib/conformance.mjs";
import fs from "node:fs";
import path from "node:path";
import { parseLog, defaultJobs, LOCAL_COUNT, UNIT_MINUTES, SHARD_MINUTES, WORKFLOW, SETUP, UNIT_STEPS, shardCommand } from "../tools/full-run.mjs";
import { describe, privacyHits } from "../tools/post-status.mjs";

const files = browserFiles(), seasons = seasonIds();
const count = (xs, x) => xs.filter((y) => y === x).length;

test("the browser files and seasons are found on disk", () => {
  for (const f of CONFORMANCE) assert.ok(files.includes(f), f);
  assert.ok(files.includes("seasons/christmas.test.mjs"));
  assert.ok(!files.some((f) => f.startsWith("lib/") || f.startsWith("mock/")), "no helpers");
  assert.deepEqual(seasons, ALL_IDS, "the same seasons the conformance suites loop over");
});

for (const n of [1, 6, DEFAULT_COUNT, 12]) test(`${n} shards: every browser file and every season in exactly one shard`, () => {
  const p = plan({ count: n });
  assert.equal(p.length, n);
  const all = p.flatMap((s) => s.files.filter((f) => !CONFORMANCE.includes(f)));
  for (const f of files.filter((f) => !CONFORMANCE.includes(f))) assert.equal(count(all, f), 1, f);
  assert.equal(all.length, files.length - CONFORMANCE.length, "nothing else");
  const ss = p.flatMap((s) => s.seasons);
  for (const id of seasons) assert.equal(count(ss, id), 1, id);
  assert.equal(ss.length, seasons.length);
  for (const s of p) {
    // the conformance files run exactly where there are seasons to check
    for (const f of CONFORMANCE) assert.equal(s.files.includes(f), s.seasons.length > 0, `shard ${s.shard}: ${f}`);
    assert.deepEqual(s.seasons, seasons.filter((id) => s.seasons.includes(id)), "seasons in build order");
    assert.ok(s.files.length, `shard ${s.shard} is not empty`);
  }
});

test("the plan is deterministic and balanced", () => {
  assert.deepEqual(plan(), plan());
  const est = plan().map((s) => s.est);
  assert.ok(Math.max(...est) <= Math.min(...est) * 1.3, `estimates ${est.map(Math.round)}`);
});

test("a file or season missing from the timing table still lands in one shard", () => {
  const p = plan({ files: [...files, "seasons/new-one.test.mjs"], seasons: [...seasons, "new-one"], count: 8 });
  assert.equal(p.filter((s) => s.files.includes("seasons/new-one.test.mjs")).length, 1);
  assert.equal(p.filter((s) => s.seasons.includes("new-one")).length, 1);
});

test("the timing table names only files and seasons that exist", () => {
  for (const f of Object.keys(FILE_SECONDS)) assert.ok(files.includes(f), f);
  for (const id of Object.keys(SEASON_SECONDS)) assert.ok(seasons.includes(id), id);
});

test("parseShard and laneTime", () => {
  assert.deepEqual(parseShard("3/8"), { index: 3, count: 8 });
  for (const bad of ["0/8", "9/8", "3", "a/b", ""]) assert.throws(() => parseShard(bad), bad);
  assert.equal(laneTime([]), 0);
  assert.equal(laneTime([5, 3, 3]), 6);
  assert.equal(laneTime([10, 1, 1]), 10);
});

test("SF_SEASON: empty means all, an id or a list selects in build order, an unknown id throws", () => {
  const all = ["a", "b", "c"];
  assert.deepEqual(pickSeasons(all, undefined), all);
  assert.deepEqual(pickSeasons(all, ""), all);
  assert.deepEqual(pickSeasons(all, "b"), ["b"]);
  assert.deepEqual(pickSeasons(all, "c, a"), ["a", "c"]);
  assert.throws(() => pickSeasons(all, "a,x"), /unknown season x/);
});

// The local full run (tests/tools/full-run.mjs) mirrors the workflow: the
// same plan (cut into more shards) and the same time limits. The workflow runs only for pull
// requests to main and by hand; full runs on test/<name> branches are local.
test("the local full run and the workflow: same shards, same limits, the workflow only for main", () => {
  const wf = fs.readFileSync(path.join(ROOT, ".github/workflows/tests.yml"), "utf8");
  const m = /^\s*shard: \[([\d, ]+)\]\s*$/m.exec(wf);
  assert.ok(m, "the workflow's shard matrix");
  assert.deepEqual(m[1].split(",").map((x) => +x), Array.from({ length: DEFAULT_COUNT }, (_, i) => i + 1), "shards 1..DEFAULT_COUNT");
  const limit = (job) => +new RegExp(String.raw`^  ${job}:\n(?:    .*\n)*?    timeout-minutes: (\d+)`, "m").exec(wf)?.[1];
  assert.equal(limit("unit"), UNIT_MINUTES);
  assert.equal(limit("browser"), SHARD_MINUTES);
  const on = /^on:\n((?:  .*\n|\n)*?)(?=^\S)/m.exec(wf)?.[1] || "";
  assert.match(on, /^  pull_request:\n    branches:\n      - main\n/m);
  assert.doesNotMatch(on, /^  push:/m, "no run on pushes to test/<name> branches");
});

test("full-run: test counts and failing tests from the node:test output", () => {
  const spec = ["✔ good one (0.4ms)", "✖ bad one (0.1ms)", "ℹ tests 2", "ℹ suites 0", "ℹ pass 1", "ℹ fail 1", "ℹ cancelled 0", "", "✖ failing tests:", "",
    "test at tests\\browser\\seasons\\x.test.mjs:3:1", "✖ bad one (0.1302ms)", "  Error: x", "      at TestContext.<anonymous> (file:///x.test.mjs:3:31)"].join("\n");
  assert.deepEqual(parseLog(spec), { counts: { tests: 2, suites: 0, pass: 1, fail: 1, cancelled: 0 }, failing: ["bad one (seasons/x.test.mjs)"] });
  assert.deepEqual(parseLog("not ok 3 - it broke\n# tests 4\n# pass 3\n# fail 1\n").failing, ["it broke"]);
  assert.equal(defaultJobs(LOCAL_COUNT, 24), 16, "16 shards at once on 24 threads with the GPU");
  assert.equal(defaultJobs(LOCAL_COUNT, 24, false), 8, "8 without it");
  assert.equal(defaultJobs(16, 96), 16);
  assert.equal(defaultJobs(32, 0), 1);
});

test("the local full run runs exactly the workflow's commands", () => {
  const wf = fs.readFileSync(path.join(ROOT, ".github/workflows/tests.yml"), "utf8");
  // a job's lines: from "  <name>:" to the next line indented by two spaces or less
  const job = (name) => {
    const lines = wf.split("\n"), i = lines.indexOf(`  ${name}:`);
    assert.ok(i >= 0, `the workflow's job ${name}`);
    const end = lines.findIndex((l, j) => j > i && /^ {0,2}\S/.test(l));
    return lines.slice(i + 1, end < 0 ? undefined : end).join("\n");
  };
  const runs = (name) => [...job(name).matchAll(/^\s+(?:- )?run: (.+)$/gm)].map((m) => m[1].trim());
  assert.deepEqual(runs("unit"), WORKFLOW.unit, "the unit job's commands");
  assert.deepEqual(runs("browser"), WORKFLOW.browser, "the browser job's commands");
  // the full run: the workflow's commands but its setup, in the same order
  assert.deepEqual(UNIT_STEPS.map((s) => s[1]), WORKFLOW.unit.filter((c) => !SETUP.includes(c)));
  assert.deepEqual(WORKFLOW.browser.filter((c) => !SETUP.includes(c)).map((c) => c.replace("${{ matrix.shard }}/${{ strategy.job-total }}", "3/32")), [shardCommand(3, 32)]);
  assert.equal(shardCommand(3, 32), "npm run test:shard -- 3/32");
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  for (const c of [...UNIT_STEPS.map((s) => s[1]), shardCommand(1, 2)]) assert.ok(pkg.scripts[c.split(" ")[2]], `package.json has ${c}`);
});

test("post-status: the one-line description and the privacy check's hits", () => {
  const shard = (n, ok, failing = []) => ({ name: `shard ${n}/32`, ok, failing, counts: { tests: 10 } });
  assert.equal(describe({ ok: true, minutes: 24.5, steps: [{ name: "unit tests", ok: true, counts: { tests: 1933 } }, shard(1, true), shard(2, true)] }), "passed: 1953 tests, 2 shards, 24.5 min");
  assert.equal(describe({ ok: false, steps: [shard(1, true), shard(7, false, ["a (x.test.mjs)", "b"]), shard(9, false, ["c"])] }), "failed: 2 steps (7, 9), 3 failing tests");
  assert.ok(describe({ ok: false, steps: Array.from({ length: 32 }, (_, i) => shard(i + 1, false, ["x"])) }).length <= 140);
  assert.deepEqual(privacyHits(["== MUST BE EMPTY ==", "(no .privacy-local file: only the generic rules were checked)", "== last commit ==", "x"].join("\n")), []);
  assert.deepEqual(privacyHits(["== MUST BE EMPTY ==", "./a.md:1:secret", "== last commit ==", ""].join("\n")), ["./a.md:1:secret"]);
  assert.deepEqual(privacyHits(""), ["the privacy check did not run"]);
});
