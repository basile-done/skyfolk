// The CI shard plan (tests/tools/shards.mjs), the SF_SEASON list of the
// browser files split by show (tests/browser/lib/split.mjs,
// lib/conformance.mjs), and the local full run's tools (full-run.mjs,
// telemetry.mjs, timings.mjs, compare-runs.mjs, post-status.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { laneCount } from "../tools/shards.mjs";
import { plan, browserFiles, seasonIds, showIds, parseShard, laneTime, shardTime, shardsFor, withExtraShows, withShows, tableOnlyShows, shardEnv, CONFORMANCE, SPLIT, FILE_SECONDS, SEASON_SECONDS, ONE_ROW_SECONDS, SHOW_SECONDS, SHARED_SECONDS, CI_COUNT, LOCAL_COUNT as PLAN_LOCAL_COUNT, DEFAULT_FILE, SHARD_MINUTES as PLAN_SHARD_MINUTES, WARN_MINUTES, MARGIN, START, SHARD_START, ROOT } from "../tools/shards.mjs";
import { pickSeasons, ALL_IDS } from "../browser/lib/conformance.mjs";
import { splitByShow } from "../browser/lib/split.mjs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { summaryMd, totalsLine, progressLine, failureBlock, slowShard, shardTotals, FAILURE_LINES, PROGRESS_MINUTES, SLOW_FACTOR } from "../tools/full-run.mjs";
import { parseLog, defaultJobs, LOCAL_COUNT, UNIT_MINUTES, SHARD_MINUTES, WORKFLOW, SETUP, UNIT_STEPS, BUILD_STEP, STAGGER_SECONDS, LOCAL_JOBS, pool, shardCommand, unitSkip, readUnitMarker, UNIT_MARKER } from "../tools/full-run.mjs";
import { describe, privacyHits } from "../tools/post-status.mjs";
import { summarizeTelemetry, telemetryMd, parsePsLine, parseNvidiaLine, COLUMNS } from "../tools/telemetry.mjs";
import { readTimings, refreshTables, slowTests, tablesJs, SHOW_OF, SEASON_INDEX } from "../tools/timings.mjs";
import { compareRuns, totals } from "../tools/compare-runs.mjs";
import { CI, CI_CONFIG_FILE } from "../tools/ci-config.mjs";
import { planUnit, unitFiles, parseUnitShard, unitSeconds, UNIT_SECONDS, UNIT_COUNT } from "../tools/unit-shards.mjs";
import { testBuildPaths, writeTestBuilds as writeBuildsNow } from "../../dev/build.mjs";

const files = browserFiles(), seasons = seasonIds(), shows = showIds();
const count = (xs, x) => xs.filter((y) => y === x).length;
const split = Object.keys(SPLIT);
// [shard, show] for every show a split file checks in this plan
const runs = (p, f, lists = { seasons, shows }) => p.flatMap((s) => (s.files.includes(f) ? s.seasons.filter((id) => (SPLIT[f].shows === "fixtures" ? lists.seasons : lists.shows).includes(id)).map((id) => [s.shard, id]) : []));

test("the browser files and shows are found on disk", () => {
  for (const f of split) assert.ok(files.includes(f), f);
  assert.ok(files.includes("seasons/craciun-ro.test.mjs"));
  assert.ok(!files.some((f) => f.startsWith("lib/") || f.startsWith("mock/")), "no helpers");
  assert.deepEqual(seasons, ALL_IDS, "the same seasons the conformance suites loop over");
  assert.ok(shows.length > 40 && shows.every((id) => seasons.includes(id)), "the card's shows are seasons of the fixtures build");
  assert.ok(seasons.some((id) => !shows.includes(id)), "and the fixtures build has test seasons");
  for (const f of CONFORMANCE) assert.equal(SPLIT[f].shows, "fixtures", f);
});

// Every file once; every show of a split file in exactly one shard that runs
// that file; its shared tests in exactly one shard, one that also checks
// some of its shows (an empty SF_SEASON would mean every show).
function checkPlan(p, n, { files, seasons, shows }) {
  assert.equal(p.length, n);
  const whole = files.filter((f) => !split.includes(f));
  const all = p.flatMap((s) => s.files.filter((f) => !split.includes(f)));
  for (const f of whole) assert.equal(count(all, f), 1, f);
  assert.equal(all.length, whole.length, "nothing else");
  for (const f of split) {
    const list = SPLIT[f].shows === "fixtures" ? seasons : shows;
    const ran = p.flatMap((s) => (s.files.includes(f) ? s.seasons.filter((id) => list.includes(id)) : []));
    for (const id of list) assert.equal(count(ran, id), 1, `${f}: ${id}`);
    assert.equal(ran.length, list.length, `${f}: nothing else`);
    if (SHARED_SECONDS[f]) {
      const where = p.filter((s) => s.shared.includes(f));
      assert.equal(where.length, 1, `${f}'s shared tests in one shard`);
      assert.ok(where[0].files.includes(f) && where[0].seasons.some((id) => list.includes(id)), `${f}'s shared tests with some of its shows`);
    }
  }
  const ss = p.flatMap((s) => s.seasons);
  for (const id of seasons) assert.equal(count(ss, id), 1, id);
  for (const s of p) {
    // a split file runs exactly where it has shows to check or its shared tests
    for (const f of split) {
      const list = SPLIT[f].shows === "fixtures" ? seasons : shows;
      assert.equal(s.files.includes(f), s.seasons.some((id) => list.includes(id)) || s.shared.includes(f), `shard ${s.shard}: ${f}`);
    }
    assert.deepEqual(s.seasons, seasons.filter((id) => s.seasons.includes(id)), "shows in build order");
    // only the local plan has more shards than units, so empty ones
    if (n <= CI_COUNT) assert.ok(s.files.length, `shard ${s.shard} is not empty`);
    // what the shard's files are told
    const env = shardEnv(s, {});
    assert.equal(env.SF_SEASON, s.seasons.length ? s.seasons.join(",") : undefined);
    for (const f of split.filter((f) => s.files.includes(f) && f !== CONFORMANCE[0] && f !== CONFORMANCE[1])) {
      const name = f.replace(".test.mjs", ""), got = splitByShow(name, shows, env, () => seasons);
      assert.deepEqual(got, { shows: s.seasons.filter((id) => shows.includes(id)), shared: s.shared.includes(f) }, `shard ${s.shard}: what ${f} runs`);
    }
  }
}

for (const n of [1, 6, 12, CI_COUNT, PLAN_LOCAL_COUNT]) test(`${n} shards: every browser file once, every show of a split file in exactly one shard`, () => {
  checkPlan(plan({ count: n }), n, { files, seasons, shows });
});

test("16 more shows (a dry run): every one of them in exactly one shard of each split file", () => {
  const o = withExtraShows(16, 250);
  assert.equal(o.shows.length, shows.length + 16);
  for (const n of [CI_COUNT, PLAN_LOCAL_COUNT]) checkPlan(plan({ ...o, count: n }), n, o);
});

// The tables also time shows measured where they exist and this branch has
// not yet (the 16 Portuguese shows, December 2026): the plan once they come.
test("the shows the tables name and this branch has not: the plan with them, every show once at both counts", () => {
  const extra = tableOnlyShows();
  assert.ok(extra.every((id) => !seasons.includes(id) && SEASON_SECONDS[id].length === 3), `${extra}`);
  const o = withShows(extra);
  assert.equal(o.shows.length, shows.length + extra.length);
  for (const id of extra) assert.ok(o.files.includes(`seasons/${id}.test.mjs`), id);
  for (const n of [CI_COUNT, PLAN_LOCAL_COUNT]) checkPlan(plan({ ...o, count: n }), n, o);
  assert.deepEqual(withShows(["craciun-ro"]), { files, seasons, shows }, "a show already here is not added twice");
});

test("keep-clear-shows and phases are split by show, keep-clear's other tests run whole", () => {
  for (const f of ["keep-clear-shows.test.mjs", "phases.test.mjs"]) {
    assert.equal(SPLIT[f].shows, "shipped", f);
    assert.ok(!(f in FILE_SECONDS), `${f} has no whole-file time`);
    const p = plan();
    assert.ok(runs(p, f).length === shows.length && p.filter((s) => s.files.includes(f)).length > CI_COUNT / 2, `${f} spread over the shards`);
  }
  assert.ok(!SPLIT["keep-clear.test.mjs"] && FILE_SECONDS["keep-clear.test.mjs"] > 0, "keep-clear.test.mjs is an ordinary file");
  assert.equal(plan().filter((s) => s.files.includes("keep-clear.test.mjs")).length, 1);
  assert.deepEqual(Object.keys(SHARED_SECONDS), ["phases.test.mjs"], "only phases has tests not about one show (SF_SHARED)");
  // keep-clear-shows takes its seconds from SEASON_SECONDS' third entry, and its one-row case's
  const one = plan({ files: ["keep-clear-shows.test.mjs"], seasons: ["craciun-ro"], shows: ["craciun-ro"], count: 1 })[0];
  assert.equal(one.jobs["keep-clear-shows.test.mjs"], START + SEASON_SECONDS["craciun-ro"][2] + ONE_ROW_SECONDS);
});

test("the model: each file START seconds over its tests, each shard SHARD_START once", () => {
  assert.deepEqual([START, SHARD_START], [30, 60]);
  assert.equal(shardTime([]), 0, "an empty shard takes nothing");
  assert.equal(shardTime([100, 50, 40]), SHARD_START + 100);
  const p = plan({ files: ["caps.test.mjs", "demo.test.mjs", "no-such-time.test.mjs"], seasons: [], shows: [], count: 1 })[0];
  assert.deepEqual(p.jobs, { "caps.test.mjs": START + FILE_SECONDS["caps.test.mjs"], "demo.test.mjs": START + FILE_SECONDS["demo.test.mjs"], "no-such-time.test.mjs": START + DEFAULT_FILE });
  assert.equal(p.est, shardTime(Object.values(p.jobs)));
  for (const f of ["whats-on.test.mjs", "open-page.test.mjs"]) assert.ok(!(f in FILE_SECONDS), `${f}: the default (its measured 2 s is not its time)`);
});

test("the plan is deterministic and balanced", () => {
  assert.deepEqual(plan(), plan());
  assert.deepEqual(plan({ ...withExtraShows(16, 250), count: 20 }), plan({ ...withExtraShows(16, 250), count: 20 }));
  const est = plan().map((s) => s.est);
  assert.ok(Math.max(...est) <= Math.min(...est) * 1.3, `estimates ${est.map(Math.round)}`);
});

// The real limit: the CI plan's longest shard, its estimate raised by the
// model's worst error, within the shard's timeout, with the shows here and
// with the ones the tables name; past WARN_MINUTES it is reported, so growth
// shows before it fails. The local plan (more shards) is shorter still.
test(`the counts: ${CI_COUNT} shards on CI keep the longest shard within the ${PLAN_SHARD_MINUTES}-min timeout with the margin`, () => {
  assert.deepEqual([CI_COUNT, PLAN_LOCAL_COUNT, PLAN_SHARD_MINUTES, WARN_MINUTES], [20, 300, 55, 25]);
  const longest = (o, n) => Math.max(...plan({ ...o, count: n }).map((s) => s.est));
  for (const [what, o] of [["the shows here", {}], [`with the ${tableOnlyShows().length} shows the tables add`, withShows(tableOnlyShows())]]) {
    const ci = longest(o, CI_COUNT), local = longest(o, PLAN_LOCAL_COUNT);
    assert.ok(ci * MARGIN <= PLAN_SHARD_MINUTES * 60, `${what}: the CI plan's longest shard ~${(ci / 60).toFixed(1)} min, x${MARGIN} passes ${PLAN_SHARD_MINUTES} min: raise CI_COUNT and the workflow's matrix`);
    assert.ok(local <= ci, `${what}: the local plan is no longer than the CI plan`);
    if (ci > WARN_MINUTES * 60) console.log(`# shards: ${what}, the CI plan's longest shard is ~${(ci / 60).toFixed(1)} min, past ${WARN_MINUTES} (limit ${PLAN_SHARD_MINUTES} with the ${Math.round((MARGIN - 1) * 100)}% margin)`);
  }
  const need = shardsFor();
  assert.ok(need && need <= CI_COUNT, `${need} shards needed`);
  // shardsFor is the fewest: one fewer does not
  assert.ok(need === 1 || longest({}, need - 1) * MARGIN > PLAN_SHARD_MINUTES * 60);
});

test("a file or show missing from the timing tables still lands in one shard", () => {
  const lists = { files: [...files, "seasons/new-one.test.mjs"], seasons: [...seasons, "new-one"], shows: [...shows, "new-one"] };
  const p = plan({ ...lists, count: 8 });
  assert.equal(p.filter((s) => s.files.includes("seasons/new-one.test.mjs")).length, 1);
  assert.equal(p.filter((s) => s.seasons.includes("new-one")).length, 1);
  for (const f of split) assert.equal(runs(p, f, lists).filter(([, id]) => id === "new-one").length, 1, f);
});

// Entries for files and shows this branch has not are allowed (measured on
// a branch with more shows; they apply once it is merged) and change nothing.
test("the timing tables: their shape; entries for files and shows not here are ignored", () => {
  for (const [f, sec] of Object.entries(FILE_SECONDS)) assert.ok(!SPLIT[f] && sec > 0 && f.endsWith(".test.mjs"), f);
  for (const [id, v] of Object.entries(SEASON_SECONDS)) {
    const shipped = shows.includes(id) || !seasons.includes(id);
    assert.ok(v.length === (shipped ? 3 : 2) && v.every((x) => x > 0), `${id}: [parts, rules${shipped ? ", keep-clear" : ""}]`);
  }
  for (const id of shows) assert.equal(SEASON_SECONDS[id]?.length, 3, `${id} measured`);
  for (const [f, t] of Object.entries(SHOW_SECONDS)) { assert.ok(SPLIT[f], f); for (const id of Object.keys(t)) assert.ok(/^[a-z0-9-]+$/.test(id), `${f}: ${id}`); }
  for (const f of Object.keys(SHARED_SECONDS)) assert.ok(SPLIT[f], f);
  const more = { "no-such.test.mjs": 999, "seasons/no-such.test.mjs": 999 }, moreSeasons = { "no-such": [999, 9, 9] };
  assert.deepEqual(plan({ fileSec: { ...FILE_SECONDS, ...more }, seasonSec: { ...SEASON_SECONDS, ...moreSeasons } }), plan(), "extra entries change nothing");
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

test("a file split by show: SF_SEASON picks its shows, SF_SHARED its other tests", () => {
  assert.deepEqual(splitByShow("keep-clear-shows", ["craciun-ro", "paste-ro"], { SF_SEASON: "paste-ro" }), { shows: ["paste-ro"], shared: false }, "keep-clear-shows: as the conformance files");
  const list = ["craciun-ro", "paste-ro", "snowman"];
  assert.deepEqual(splitByShow("keep-clear", list, {}), { shows: list, shared: true }, "no SF_SEASON: everything");
  assert.deepEqual(splitByShow("keep-clear", list, { SF_SEASON: "snowman,craciun-ro" }), { shows: ["craciun-ro", "snowman"], shared: false });
  assert.deepEqual(splitByShow("keep-clear", list, { SF_SEASON: "test-hello", SF_SHARED: "phases,keep-clear" }), { shows: [], shared: true }, "a test season is known, and not one of these shows");
  assert.deepEqual(splitByShow("phases", list, { SF_SEASON: "paste-ro", SF_SHARED: "keep-clear" }), { shows: ["paste-ro"], shared: false });
  assert.throws(() => splitByShow("keep-clear", list, { SF_SEASON: "no-such-show" }), /unknown season no-such-show/);
});

// The local full run (tests/tools/full-run.mjs) mirrors the workflow: the
// same plan (cut into more shards) and the same time limits. The workflow runs only for pull
// requests to main and by hand; full runs on test/<name> branches are local.
test("the local full run and the workflow: the workflow's matrix is CI_COUNT, same limits, the workflow only for main", () => {
  const wf = fs.readFileSync(path.join(ROOT, ".github/workflows/tests.yml"), "utf8");
  // the matrices and limits themselves: the next test, against tests/ci-config.json
  assert.equal(CI_COUNT, CI.browser.shards);
  assert.equal(LOCAL_COUNT, PLAN_LOCAL_COUNT, "the local run's count is shards.mjs' LOCAL_COUNT");
  assert.equal(SHARD_MINUTES, PLAN_SHARD_MINUTES);
  assert.equal(SHARD_MINUTES, CI.browser.shardMinutes);
  assert.equal(UNIT_MINUTES, CI.unit.wholeMinutes, "the local full run's unit limit is unit.wholeMinutes");
  const on = /^on:\n((?:  .*\n|\n)*?)(?=^\S)/m.exec(wf)?.[1] || "";
  assert.match(on, /^  pull_request:\n    branches:\n      - main\n/m);
  assert.doesNotMatch(on, /^  push:/m, "no run on pushes to test/<name> branches");
});

// One source for the counts and limits: tests/ci-config.json. GitHub
// Actions cannot read it for a job's matrix or timeout-minutes without an
// extra job, so the workflows write the values out; this test names the
// file to change when one differs.
test("every workflow limit and shard count is the one in tests/ci-config.json", () => {
  const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
  const limit = (wf, job) => +new RegExp(String.raw`^  ${job}:\n(?:    .*\n)*?    timeout-minutes: (\d+)`, "m").exec(wf)?.[1];
  const matrix = (wf, job) => {
    const m = new RegExp(String.raw`^  ${job}:\n(?:    .*\n|\n)*?\s+shard: \[([\d, ]+)\]`, "m").exec(wf);
    return m ? m[1].split(",").map((x) => +x) : null;
  };
  const cfg = path.relative(ROOT, CI_CONFIG_FILE).split(path.sep).join("/");
  const same = (f, what, got, key, want) => assert.deepEqual(got, want, `${f}: ${what} is ${JSON.stringify(got)}, but ${cfg} says ${JSON.stringify(want)} (${key}); change ${f} to match`);
  const tests = read(".github/workflows/tests.yml"), unit = read(".github/workflows/unit.yml");
  const upTo = (n) => Array.from({ length: n }, (_, i) => i + 1);
  same(".github/workflows/unit.yml", "the unit job's timeout-minutes", limit(unit, "unit"), "unit.shardMinutes", CI.unit.shardMinutes);
  same(".github/workflows/unit.yml", "the unit job's shard matrix", matrix(unit, "unit"), "unit.shards", upTo(CI.unit.shards));
  same(".github/workflows/tests.yml", "the browser job's timeout-minutes", limit(tests, "browser"), "browser.shardMinutes", CI.browser.shardMinutes);
  same(".github/workflows/tests.yml", "the browser job's shard matrix", matrix(tests, "browser"), "browser.shards", upTo(CI.browser.shards));
  assert.equal(UNIT_COUNT, CI.unit.shards);
  assert.ok(CI.unit.shardMinutes < CI.unit.wholeMinutes);
});

// The unit shards are defined once, in .github/workflows/unit.yml: the
// pull requests' run (tests.yml) and the release (release.yml) both call
// it, so a release runs exactly the unit shards a pull request runs.
test("one unit job for pull requests and releases: both workflows call unit.yml, neither runs unit tests of its own", () => {
  const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
  const tests = read(".github/workflows/tests.yml"), release = read(".github/workflows/release.yml"), unit = read(".github/workflows/unit.yml");
  const calls = (wf) => /^  unit:\n(?:    #.*\n)*    uses: \.\/\.github\/workflows\/unit\.yml$/m.test(wf);
  assert.ok(calls(tests), '.github/workflows/tests.yml: job "unit" is uses: ./.github/workflows/unit.yml');
  assert.ok(calls(release), '.github/workflows/release.yml: job "unit" is uses: ./.github/workflows/unit.yml');
  assert.match(unit, /^on:\n  workflow_call:\n\npermissions:\n/m, "unit.yml runs only when called");
  // release.yml grants nothing by default (permissions: {}); a called job
  // may not ask for more than its caller grants, so the call grants this
  assert.match(release, /^  unit:\n(?:    #.*\n)*    uses: \.\/\.github\/workflows\/unit\.yml\n    permissions:\n      contents: read\n/m, "release.yml's unit job grants contents: read to the called shards");
  // publish runs only when both passed: no if: (always() would publish after a failed shard)
  const publish = /^  publish:\n((?:    .*\n|\n)*?)(?=^  \S|(?![\s\S]))/m.exec(release)?.[1] || "";
  assert.match(publish, /^    needs: \[unit, check\]$/m, "the release publishes only once the unit shards and the checks passed");
  assert.doesNotMatch(publish, /^    if:/m, "publish has no if: of its own");
  assert.match(tests, /^    needs: \[unit, browser\]$/m, "the gate needs the unit shards");
  // no unit tests of their own, in a run: line or a run: | block (comments aside)
  const code = (wf) => wf.split("\n").filter((l) => !/^\s*#/.test(l)).join("\n");
  for (const [f, wf] of [["tests.yml", tests], ["release.yml", release]]) assert.doesNotMatch(code(wf), /npm run test:unit/, `${f} runs no unit tests of its own (unit.yml does)`);
});

test("unit shards: every unit file in exactly one shard, the longest first on the emptiest", () => {
  const files = unitFiles();
  assert.ok(files.length > 50 && files.every((f) => /^tests\/unit\/.+\.test\.mjs$/.test(f)), "paths from the root with /");
  assert.ok(files.includes("tests/unit/seasons/snowman.test.mjs"), "the files under tests/unit/seasons/ too");
  for (const n of [1, 3, CI.unit.shards]) {
    const p = planUnit({ count: n });
    assert.equal(p.length, n);
    assert.deepEqual(p.flatMap((s) => s.files).sort(), [...files].sort(), `${n} shards hold every file once`);
  }
  for (const k of Object.keys(UNIT_SECONDS)) assert.ok(files.includes(`tests/unit/${k}`), `UNIT_SECONDS names a file that exists: ${k}`);
  // the heavy files (a minute or more) each get a shard of their own at the workflow's count
  const p = planUnit();
  for (const k of Object.keys(UNIT_SECONDS).filter((k) => UNIT_SECONDS[k] >= 60)) assert.equal(p.find((s) => s.files.includes(`tests/unit/${k}`)).files.length, 1, k);
  const t = { "a.test.mjs": 10, "b.test.mjs": 6, "c.test.mjs": 3 };
  const q = planUnit({ files: ["tests/unit/a.test.mjs", "tests/unit/b.test.mjs", "tests/unit/c.test.mjs", "tests/unit/d.test.mjs"], count: 2, table: t });
  assert.deepEqual(q.map((s) => s.files), [["tests/unit/a.test.mjs"], ["tests/unit/b.test.mjs", "tests/unit/c.test.mjs", "tests/unit/d.test.mjs"]]);
  assert.equal(unitSeconds("tests/unit/zz-new.test.mjs"), 1, "a file not in the table counts the default");
  assert.deepEqual(parseUnitShard("3/20"), { index: 3, count: 20 });
  assert.throws(() => parseUnitShard("21/20"));
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).scripts;
  assert.equal(pkg["test:unit"], "node tests/tools/unit-shards.mjs --all");
  assert.equal(pkg["test:unit-shard"], "node tests/tools/unit-shards.mjs --run");
});

test("the test builds are written once a run: testBuildPaths() is where the build writes them, and no unit file writes them itself", () => {
  assert.deepEqual(testBuildPaths(), writeBuildsNow());
  for (const f of [...unitFiles(), "tests/unit/env.mjs"]) {
    assert.doesNotMatch(fs.readFileSync(path.join(ROOT, f), "utf8"), /\bwriteTestBuilds\(/, `${f}: use testBuilds() (once a process, none under SF_PREBUILT=1)`);
  }
});

test("full-run: test counts and failing tests from the node:test output", () => {
  const spec = ["✔ good one (0.4ms)", "✖ bad one (0.1ms)", "ℹ tests 2", "ℹ suites 0", "ℹ pass 1", "ℹ fail 1", "ℹ cancelled 0", "", "✖ failing tests:", "",
    "test at tests\\browser\\seasons\\x.test.mjs:3:1", "✖ bad one (0.1302ms)", "  Error: x", "      at TestContext.<anonymous> (file:///x.test.mjs:3:31)"].join("\n");
  assert.deepEqual(parseLog(spec), { counts: { tests: 2, suites: 0, pass: 1, fail: 1, cancelled: 0 }, failing: ["bad one (seasons/x.test.mjs)"] });
  assert.deepEqual(parseLog("not ok 3 - it broke\n# tests 4\n# pass 3\n# fail 1\n").failing, ["it broke"]);
  assert.equal(LOCAL_COUNT, 300);
  assert.equal(STAGGER_SECONDS, 20);
  assert.equal(LOCAL_JOBS, 40);
  assert.equal(defaultJobs(LOCAL_COUNT, 24), 40, "with the GPU at most 40 at once (the first wave 20 s apart)");
  assert.equal(defaultJobs(LOCAL_COUNT, 4), 40, "whatever the threads");
  assert.equal(defaultJobs(6, 24), 6, "fewer shards than that: all at once");
  assert.equal(defaultJobs(LOCAL_COUNT, 24, false), 8, "one per three threads without it");
  assert.equal(defaultJobs(16, 96, false), 16);
  assert.equal(defaultJobs(32, 0, false), 1);
});

test("full-run: the pool runs every shard, at most jobs at once, the first wave a stagger apart, later ones as slots free", async () => {
  // a virtual clock: sleep(ms) moves time on once everything else has run
  let t = 0;
  const timers = [], sleep = (ms) => new Promise((r) => timers.push({ at: t + ms, r }));
  const tick = async () => { for (let i = 0; i < 20; i++) await Promise.resolve(); };
  const starts = [], ends = [];
  let running = 0, most = 0;
  const run = async (n) => { starts.push([n, t]); most = Math.max(most, ++running); await sleep(n === 1 ? 50 : 25); running--; ends.push([n, t]); };
  const done = pool([1, 2, 3, 4, 5, 6, 7], 3, run, { staggerMs: 10, now: () => t, sleep });
  let finished = false;
  done.then(() => { finished = true; });
  for (let guard = 0; !finished && guard < 1000; guard++) {
    await tick();
    if (finished) break;
    timers.sort((a, b) => a.at - b.at);
    const next = timers.shift();
    if (!next) break;
    t = Math.max(t, next.at);
    next.r();
  }
  assert.ok(finished, "every shard ran");
  assert.deepEqual(starts.map((s) => s[0]), [1, 2, 3, 4, 5, 6, 7], "in the order given (longest first)");
  assert.equal(most, 3, "never more than jobs at once");
  const at = starts.map((s) => s[1]);
  assert.deepEqual(at.slice(0, 3), [0, 10, 20], "the first ones 10 apart");
  assert.equal(at[3], 35, "the 4th starts when the 2nd ends (10 + 25), with no stagger after the first wave");
  assert.equal(at[4], 45, "the 5th when the 3rd ends (20 + 25)");
  assert.equal(at[5], 50, "the 6th when the 1st ends (0 + 50)");
  assert.equal(at[6], 60, "the 7th when the 4th ends (35 + 25), 10 after the 6th only by chance");
  assert.equal(ends.length, 7);
  let n = 0;
  await pool([], 5, async () => { n++; });
  assert.equal(n, 0, "nothing to run");
});

test("the local full run runs exactly the workflow's commands", () => {
  const read = (f) => fs.readFileSync(path.join(ROOT, ".github/workflows", f), "utf8");
  // the unit job is unit.yml's (tests.yml calls it), the browser job tests.yml's
  const files = { unit: read("unit.yml"), browser: read("tests.yml") };
  // a job's lines: from "  <name>:" to the next line indented by two spaces or less
  const job = (name) => {
    const lines = files[name].split("\n"), i = lines.indexOf(`  ${name}:`);
    assert.ok(i >= 0, `the workflow's job ${name}`);
    const end = lines.findIndex((l, j) => j > i && /^ {0,2}\S/.test(l));
    return lines.slice(i + 1, end < 0 ? undefined : end).join("\n");
  };
  const runs = (name) => [...job(name).matchAll(/^\s+(?:- )?run: (.+)$/gm)].map((m) => m[1].trim());
  assert.deepEqual(runs("unit"), WORKFLOW.unit, "the unit job's commands");
  assert.deepEqual(runs("browser"), WORKFLOW.browser, "the browser job's commands");
  // the full run: the workflow's commands but its setup, in the same order;
  // where the workflow runs the unit files in shards, the full run runs them
  // all at once (npm run test:unit: the same files, the shards together)
  assert.deepEqual(UNIT_STEPS.map((s) => s[1]), WORKFLOW.unit.filter((c) => !SETUP.includes(c)).map((c) => c.startsWith("npm run test:unit-shard -- ") ? "npm run test:unit" : c));
  assert.deepEqual(WORKFLOW.browser.filter((c) => !SETUP.includes(c)).map((c) => c.replace("${{ matrix.shard }}/${{ strategy.job-total }}", "3/32")), [shardCommand(3, 32)]);
  // locally the test builds are written once, before the shards, which then build nothing
  assert.equal(BUILD_STEP[1], "npm run build:test");
  const pkg0 = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).scripts;
  assert.equal(pkg0["build:test"], "node dev/build.mjs --test");
  assert.equal(pkg0["test:shard"], "node tests/tools/shards.mjs --run", "the shard writes its builds itself, unless SF_PREBUILT=1");
  const src = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
  assert.match(src("tests/tools/full-run.mjs"), /SF_PREBUILT: "1"/);
  assert.match(src("tests/tools/shards.mjs"), /process\.env\.SF_PREBUILT === "1"/);
  assert.match(src("tests/browser/lib/browser.mjs"), /if \(process\.env\.SF_PREBUILT !== "1"\) writeTestBuilds\(\)/);
  assert.equal(shardCommand(3, 32), "npm run test:shard -- 3/32");
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  for (const c of [...UNIT_STEPS.map((s) => s[1]), shardCommand(1, 2)]) assert.ok(pkg.scripts[c.split(" ")[2]], `package.json has ${c}`);
});

// The unit step is skipped only when it passed on this commit with a clean
// tree; --unit runs it anyway.
test("full-run: the unit tests are skipped only after a pass on this very commit, with a clean tree", () => {
  const head = "a".repeat(40), marker = { sha: head, at: "2026-12-06T03:24:21.000Z", tests: 3199 };
  assert.deepEqual(unitSkip({ head, clean: true, marker }), { skip: true, why: `passed on this commit (aaaaaaa) with a clean tree, ${marker.at}, 3199 tests` });
  assert.equal(unitSkip({ head, clean: false, marker }).skip, false, "uncommitted changes");
  assert.match(unitSkip({ head, clean: false, marker }).why, /changes/);
  assert.equal(unitSkip({ head: "b".repeat(40), clean: true, marker }).skip, false, "another commit");
  assert.match(unitSkip({ head: "b".repeat(40), clean: true, marker }).why, /aaaaaaa, not this commit/);
  for (const m of [null, undefined, {}]) assert.deepEqual(unitSkip({ head, clean: true, marker: m }), { skip: false, why: "no earlier pass recorded" });
  assert.deepEqual(unitSkip({ head, clean: true, marker, force: true }), { skip: false, why: "--unit: run anyway" });
  assert.equal(unitSkip({ head, clean: false, marker: null, skipUnit: true }).skip, true, "--skip-unit skips whatever the marker");
  // the marker lives in a git-ignored place; a missing or broken one reads as none
  assert.match(path.relative(ROOT, UNIT_MARKER).replace(/\\/g, "/"), /^test-results\//);
  assert.match(fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8"), /^test-results\/$/m);
  assert.equal(readUnitMarker(path.join(ROOT, "no-such-folder", "unit-passed.json")), null);
});

test("post-status: the one-line description and the privacy check's hits", () => {
  const shard = (n, ok, failing = []) => ({ name: `shard ${n}/32`, ok, failing, counts: { tests: 10 } });
  assert.equal(describe({ ok: true, minutes: 24.5, steps: [{ name: "unit tests", ok: true, counts: { tests: 1933 } }, shard(1, true), shard(2, true)] }), "passed: 1953 tests, 2 shards, 24.5 min");
  assert.equal(describe({ ok: true, minutes: 20, steps: [{ name: "unit tests", ok: true, skipped: true }, shard(1, true)] }), "passed: 10 tests, 1 shards, 20 min, unit tests from an earlier run");
  assert.equal(describe({ ok: false, steps: [shard(1, true), shard(7, false, ["a (x.test.mjs)", "b"]), shard(9, false, ["c"])] }), "failed: 2 steps (7, 9), 3 failing tests");
  assert.ok(describe({ ok: false, steps: Array.from({ length: 32 }, (_, i) => shard(i + 1, false, ["x"])) }).length <= 140);
  assert.deepEqual(privacyHits(["== MUST BE EMPTY ==", "(no .privacy-local file: only the generic rules were checked)", "== last commit ==", "x"].join("\n")), []);
  assert.deepEqual(privacyHits(["== MUST BE EMPTY ==", "./a.md:1:secret", "== last commit ==", ""].join("\n")), ["./a.md:1:secret"]);
  assert.deepEqual(privacyHits(""), ["the privacy check did not run"]);
});

test("telemetry: the PowerShell and nvidia-smi lines, and the summary of a CSV", () => {
  assert.deepEqual(parsePsLine('{"engines":{"3D":12.5,"Copy":3,"VideoDecode":1,"VideoProcessing":0.5,"Compute_0":0},"mem":3900000000,"chrome":40,"node":9}'),
    { chrome: 40, node: 9, error: null, gpu: { "3d": 12.5, copy: 3, video: 1.5, compute: 0, mem_gb: 3.9 } });
  assert.deepEqual(parsePsLine('{"error":"no GPU counters","chrome":2,"node":1}'), { chrome: 2, node: 1, error: "no GPU counters", gpu: null });
  assert.equal(parsePsLine("Get-Counter : not json"), null);
  assert.equal(parsePsLine('{"engines":{"3D":180}}').gpu["3d"], 100, "held at 100%");
  assert.deepEqual(parseNvidiaLine("37, 2048"), { gpu: { "3d": 37, copy: null, video: null, compute: null, mem_gb: 2 } });
  assert.equal(parseNvidiaLine(""), null);
  const row = (t, run, cpu, ram, gpu) => [`2026-12-05T19:4${t}:00.000Z`, t * 2, run, cpu, ram, 128, gpu, "", "", "", "", 10, 4].join(",");
  const csv = [COLUMNS.join(","), row(0, 0, 80, 10, ""), row(1, 16, 20, 20, 5), row(2, 16, 40, 30, 15), row(3, 8, 100, 25, 10)].join("\n") + "\n";
  const t = summarizeTelemetry(csv);
  assert.equal(t.samples, 4);
  assert.deepEqual([t.all.cpu_pct.avg, t.all.cpu_pct.peak, t.all.cpu_pct.peakAt], [60, 100, "2026-12-05T19:43:00.000Z"]);
  assert.equal(t.all.cpu_pct.median, 80);
  assert.equal(t.all.ram_used_gb.peak, 30);
  assert.deepEqual([t.all.gpu_3d_pct.avg, t.all.gpu_3d_pct.peak], [10, 15], "empty cells are no samples");
  assert.ok(!("gpu_copy_pct" in t.all), "a column never measured is left out");
  assert.deepEqual([t.busy.shards, t.busy.samples, t.busy.cpu_pct.avg], [16, 2, 30], "while the most shards ran");
  const md = telemetryMd(t, { gpuSource: "nvidia-smi" }).join("\n");
  assert.match(md, /^4 samples/);
  assert.match(md, /\| CPU \| 60% \| 80% \| 100% \| 100% \| .+ \| 30% \|/);
  assert.match(md, /RAM used of 128 GB/);
  assert.match(telemetryMd(summarizeTelemetry(COLUMNS.join(",") + "\n" + row(0, 0, 50, 1, "")), { gpuSource: "none", gpuNote: "no GPU counters" })[0], /GPU: not measured \(no GPU counters\)/);
});

test("timings: the tables refreshed from a run's records, and the tests near their timeout", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sf-timings-"));
  try {
    const rec = (o) => JSON.stringify(o) + "\n";
    fs.writeFileSync(path.join(dir, "timings-01.jsonl"), [
      rec({ file: "caps.test.mjs", test: "caps fade", ms: 4000, timeout: 120000, ok: true }), rec({ file: "caps.test.mjs", ms: 51900 }),
      rec({ file: "conformance-parts.test.mjs", test: "snowman:day: plays to completion ...", ms: 80000, timeout: 600000, ok: true }),
      rec({ file: "conformance-parts.test.mjs", test: "snowman: reduced motion: nothing plays", ms: 3000, timeout: 120000, ok: true }),
      rec({ file: "conformance-rules.test.mjs", test: "snowman: card-tied things hide on scroll", ms: 6400, timeout: 120000, ok: true }),
      rec({ file: "conformance-parts.test.mjs", ms: 99000 }),
      rec({ file: "keep-clear-shows.test.mjs", test: "a weather card lower on the dashboard: snowman's main part plays to the end, nothing in the zone", ms: 140000, timeout: 150000, ok: true }),
      rec({ file: "keep-clear-shows.test.mjs", test: "a weather card lower on the dashboard: test-hello's main part plays to the end, nothing in the zone", ms: 9000, timeout: 150000, ok: true }),
      rec({ file: "keep-clear.test.mjs", test: "a turning rig: the core declares its reach", ms: 30000, timeout: 120000, ok: true }),
      rec({ file: "keep-clear.test.mjs", ms: 118000 }),
      rec({ file: "phases.test.mjs", test: "snowman", ms: 9200, timeout: 300000, ok: true }),
      rec({ file: "phases.test.mjs", test: "day a (night -> night)", ms: 20000, timeout: 180000, ok: true }),
    ].join("") + '{"file":"cut sh');
    fs.writeFileSync(path.join(dir, "timings-02.jsonl"), rec({ file: "seasons/craciun-ro.test.mjs", test: "Santa walks", timeout: 90000, over: true }) + rec({ file: "seasons/craciun-ro.test.mjs", ms: 150000 }));
    const r = readTimings(dir);
    assert.equal(r.length, 14, "the line cut short is skipped");
    assert.deepEqual([r[0].shard, r.at(-1).shard], [1, 2]);
    const t = refreshTables(r);
    assert.equal(t.fileSec["caps.test.mjs"], 20, "the file's time less START, to 5 s");
    assert.equal(t.fileSec["keep-clear.test.mjs"], 90, "keep-clear.test.mjs is an ordinary file");
    assert.equal(t.fileSec["seasons/craciun-ro.test.mjs"], 120);
    assert.ok(!("conformance-parts.test.mjs" in t.fileSec), "a split file has no whole-file time");
    assert.deepEqual(t.seasonSec.snowman, [85, 6, 140], "[parts, rules, keep-clear-shows]");
    assert.deepEqual(t.seasonSec["test-hello"], [SEASON_SECONDS["test-hello"][0], SEASON_SECONDS["test-hello"][1], 9]);
    assert.deepEqual(t.seasonSec["craciun-ro"], SEASON_SECONDS["craciun-ro"], "a show not measured keeps its value");
    assert.equal(t.showSec["phases.test.mjs"].snowman, 9);
    assert.ok(!("keep-clear-shows.test.mjs" in t.showSec) && !("keep-clear.test.mjs" in t.sharedSec));
    assert.deepEqual(t.sharedSec, { "phases.test.mjs": 20 });
    assert.deepEqual(t.measured, { files: 3, shows: 2 });
    assert.deepEqual(SEASON_INDEX, { "conformance-parts.test.mjs": 0, "conformance-rules.test.mjs": 1, "keep-clear-shows.test.mjs": 2 });
    const js = tablesJs(t);
    for (const name of ["FILE_SECONDS", "SEASON_SECONDS", "SHOW_SECONDS", "SHARED_SECONDS"]) assert.match(js, new RegExp(`export const ${name} = \\{`));
    // the printed tables are JavaScript that gives the same values
    const back = new Function(js.replaceAll("export const", "var") + "; return { FILE_SECONDS, SEASON_SECONDS, SHOW_SECONDS, SHARED_SECONDS };")();
    assert.deepEqual(back, { FILE_SECONDS: t.fileSec, SEASON_SECONDS: t.seasonSec, SHOW_SECONDS: t.showSec, SHARED_SECONDS: t.sharedSec });
    const slow = slowTests(r);
    assert.deepEqual(slow.map((x) => [x.shard, x.test.slice(0, 20), x.over, Math.round(x.share * 100)]), [[2, "Santa walks", true, 100], [1, "a weather card lower", false, 93]]);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  assert.equal(SHOW_OF["phases.test.mjs"]("day b (morning -> afternoon)"), null);
  assert.equal(SHOW_OF["keep-clear-shows.test.mjs"]("a weather card lower on the dashboard: paste-ro's main part plays to the end, nothing in the zone"), "paste-ro");
  assert.equal(SHOW_OF["conformance-parts.test.mjs"]("sf-ilie-ro:after: plays"), "sf-ilie-ro");
});

test("compare-runs: per shard and in total against an earlier run", () => {
  const shard = (n, of, minutes, ok = true) => ({ name: `shard ${n}/${of}`, ok, minutes, timedOut: !ok && minutes >= 35 });
  const a = { started: "2026-12-05T19:34:46Z", commit: "aaa", shardCount: 2, jobs: 2, minutes: 42.3, steps: [{ name: "unit tests", ok: true, minutes: 7 }, shard(1, 2, 35, false), shard(2, 2, 23.7)], telemetry: { all: { cpu_pct: { avg: 30 } } } };
  const b = { started: "2026-12-06T10:00:00Z", commit: "bbb", shardCount: 2, jobs: 2, minutes: 30, steps: [{ name: "unit tests", ok: true, minutes: 7.5 }, shard(1, 2, 20), shard(2, 2, 19)] };
  assert.deepEqual(totals(a), { run: 42.3, unit: 7, shardSum: 58.7, longest: 35, shards: 2, jobs: 2, passed: 2, failed: 1, timedOut: 1, cpuAvg: 30, ramPeak: null, gpuAvg: null, gpuMemPeak: null });
  const md = compareRuns(a, b, { perShard: true }).join("\n");
  assert.match(md, /\| Whole run \| 42\.3 min \| 30 min \| -12\.3 \(-29%\) \|/);
  assert.match(md, /\| Longest shard \| 35 min \| 20 min \| -15 \(-43%\) \|/);
  assert.match(md, /\| shard 1\/2 \| 35 \| 20 \| -15 \(-43%\) \| timed out → passed \|/);
  assert.match(md, /\| CPU, average \| 30% \|  \|  \|/);
  assert.ok(md.indexOf("unit tests") < md.indexOf("shard 1/2") && md.indexOf("shard 1/2") < md.indexOf("shard 2/2"), "unit first, shards in order");
  const c = compareRuns(a, { ...b, shardCount: 32, steps: [shard(1, 32, 12)] }, { perShard: true }).join("\n");
  assert.match(c, /shard counts differ/);
  assert.match(c, /\| shard 1\/32 \|  \| 12 \|  \| passed \|/);
});

// 300 shards locally: more shards than units, so the plan leaves some empty;
// the full run skips them and counts them apart.
test(`the local plan: ${PLAN_LOCAL_COUNT} shards, one unit each, the rest empty`, () => {
  const p = plan({ count: PLAN_LOCAL_COUNT }), full = p.filter((s) => s.files.length), empty = p.filter((s) => !s.files.length);
  assert.ok(full.length > 100 && empty.length > 0, `${full.length} with tests, ${empty.length} empty`);
  for (const s of empty) assert.deepEqual([s.seasons, s.shared, s.est], [[], [], 0], `shard ${s.shard} is wholly empty`);
  // a shard of one file runs one lane, so no idle worker; two files or more, two
  for (const s of full) assert.equal(laneCount(s), Math.min(2, s.files.length), `shard ${s.shard}`);
  assert.ok(full.some((s) => laneCount(s) === 1) && full.some((s) => laneCount(s) === 2));
  for (const s of plan({ count: CI_COUNT })) assert.equal(laneCount(s), 2, `the CI plan's shard ${s.shard} keeps two lanes`);
  // so the longest shard is the floor: its longest file alone (a second unit only fills its other lane)
  const floor = Math.max(...full.map((s) => shardTime([Math.max(...Object.values(s.jobs))])));
  assert.equal(Math.max(...full.map((s) => s.est)), floor, "the longest local shard is its longest file alone");
  const ci = Math.max(...plan({ count: CI_COUNT }).map((s) => s.est));
  assert.ok(Math.max(...full.map((s) => s.est)) < ci, "the longest local shard is shorter than the CI plan's");
});

test("full-run: flat reporting, totals and only the shards that need reading", () => {
  const sh = (n, o = {}) => ({ name: `shard ${n}/200`, ok: true, minutes: 2, est: 3, counts: { tests: 4, pass: 4 }, log: `shard-${String(n).padStart(3, "0")}.log`, failing: [], ...o });
  const steps = [{ name: "dist is what src builds", ok: true, minutes: 0.3 }, { name: "unit tests", ok: true, skipped: true },
    sh(1), sh(2, { minutes: 4 }), sh(3, { minutes: 26, est: 30 }), sh(4, { ok: false, counts: { tests: 4, pass: 3, fail: 1 }, failing: Array.from({ length: 14 }, (_, i) => `t${i}`) }),
    sh(5, { ok: false, timedOut: true, minutes: 35, counts: {} }), sh(6)];
  assert.deepEqual([slowShard(steps[2]), slowShard(steps[3]), slowShard(steps[4]), slowShard(steps[5])], [false, true, true, false], `${SLOW_FACTOR}x the estimate, or 25 min`);
  const t = shardTotals(steps, 30);
  assert.deepEqual(t, { ran: 6, empty: 30, notRun: 0, passed: 4, failed: 1, timedOut: 1, slow: 2, tests: 20, pass: 19, longest: 35, summed: 71 });
  const s = { started: "2026-12-06T10:00:00Z", commit: "abc1234", shardCount: 200, jobs: 20, minutes: 25, ok: false, browser: "x", steps, emptyShards: 30, artifacts: [] };
  assert.equal(totalsLine(s, "summary.md"), "full run FAILED in 25 min; 6 shards run (30 empty, skipped): 4 passed, 1 failed, 1 timed out, 2 slow; 19/20 tests passed: summary.md");
  const md = summaryMd(s);
  for (const n of [2, 3, 4, 5]) assert.ok(md.includes(`| shard ${n}/200 |`), `shard ${n} has a row`);
  for (const n of [1, 6]) assert.ok(!md.includes(`| shard ${n}/200 |`), `shard ${n} passed: no row`);
  assert.match(md, /^\| unit tests \| skipped/m);
  const block = failureBlock(steps[5]);
  assert.equal(block.length, FAILURE_LINES, "at most FAILURE_LINES lines");
  assert.equal(block[0], "### shard 4/200 (shard-004.log)");
  assert.equal(block.at(-1), "- and 6 more: read the log");
  assert.deepEqual(failureBlock(steps[6]), ["### shard 5/200 (shard-005.log)", "- stopped at its time limit"]);
  assert.ok(md.split("\n").filter((l) => l.startsWith("- t")).length === 8, "the capped block in summary.md");
  // the steps before the shards failed: every shard stays in summary.json, one row says why
  const notRun = { ...s, steps: [{ name: "unit tests", ok: false, failing: ["x"], log: "unit.log", minutes: 9 }, ...Array.from({ length: 170 }, (_, i) => ({ name: `shard ${i + 1}/200`, ok: false, skipped: true }))] };
  const nm = summaryMd(notRun);
  assert.match(nm, /\| browser shards \(170\) \| not run: a step before them failed \|/);
  assert.doesNotMatch(nm, /\| shard 1\/200 \|/);
  assert.equal(PROGRESS_MINUTES, 5);
  assert.equal(progressLine({ done: 40, total: 170, running: 20, failed: 1, minutes: "12.0" }), "progress at 12.0 min: 40/170 shards done, 20 running, 1 failed or timed out");
});

test("compare-runs: totals only, unless per shard", () => {
  const shard = (n, minutes, ok = true) => ({ name: `shard ${n}/200`, ok, minutes });
  const a = { started: "a", commit: "aaa", shardCount: 200, jobs: 20, minutes: 30, steps: [shard(1, 5), shard(2, 6)] };
  const b = { started: "b", commit: "bbb", shardCount: 200, jobs: 20, minutes: 28, steps: [shard(1, 5), shard(2, 7, false)] };
  const md = compareRuns(a, b).join("\n");
  assert.match(md, /\| Whole run \| 30 min \| 28 min \|/);
  assert.match(md, /Failed or timed out in the later run: shard 2\/200\./);
  assert.doesNotMatch(md, /\| shard 1\/200 \|/, "no row per shard by default");
  assert.match(compareRuns(a, b, { perShard: true }).join("\n"), /\| shard 1\/200 \| 5 \| 5 \|/);
});
