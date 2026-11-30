// The CI shard plan (tests/tools/shards.mjs) and the SF_SEASON list of the
// browser conformance suites (tests/browser/lib/conformance.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { plan, browserFiles, seasonIds, parseShard, laneTime, CONFORMANCE, FILE_SECONDS, SEASON_SECONDS, DEFAULT_COUNT } from "../tools/shards.mjs";
import { pickSeasons, ALL_IDS } from "../browser/lib/conformance.mjs";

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
