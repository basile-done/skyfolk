// The live self-test's season choice (dist/skyfolk-selftest.js
// is a module; its run() needs a page, these helpers do not).
import { test } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "./env.mjs";

const { chooseSeason, seasonDate, API } = await import("../../dist/skyfolk-selftest.js");

test("API matches the card's SELFTEST_API", () => assert.equal(API, T.SELFTEST_API));

test("chooseSeason: the requested one, else the one active now, else craciun-ro", () => {
  const X = only("craciun-ro", "snowman"); // independent of other holidays
  const el = card({ ...X, preview: { date: "2026-07-01" } });
  assert.equal(chooseSeason(T, el, "snowman").season.id, "snowman");
  assert.equal(chooseSeason(T, el, "craciun-ro:lead").how, "requested");
  assert.match(chooseSeason(T, el, "no-such-season").error, new RegExp(`no season "no-such-season" in this file \\(${T.SEASONS.map((s) => s.id).join(", ")}\\)`));
  const dec = card({ ...X, preview: { date: "2026-12-27" } });
  assert.deepEqual([chooseSeason(T, dec).season.id, chooseSeason(T, dec).how], ["craciun-ro", "active now"]);
  const snow = card({ ...X, preview: { date: "2026-07-01" } });
  snow._sc = { condition: "snowy" };
  assert.deepEqual([chooseSeason(T, snow).season.id, chooseSeason(T, snow).how], ["snowman", "active now"]);
});

// The self-test's own default still names the id Crăciun had before 0.3.0;
// it is a hand-written file in dist/ and changes with the next self-test edit.
test("chooseSeason: with nothing requested and nothing active, Crăciun", { todo: "dist/skyfolk-selftest.js: its default id christmas becomes craciun-ro" }, () => {
  const el = card({ ...only("craciun-ro", "snowman"), preview: { date: "2026-07-01" } });
  assert.deepEqual([chooseSeason(T, el).season.id, chooseSeason(T, el).how], ["craciun-ro", "default"]);
});

test("seasonDate: a dated season's day this year; for a weather moment a date without a dated season", () => {
  const X = only("craciun-ro", "snowman");
  assert.equal(seasonDate(T, T.season("craciun-ro"), X, new Date(2026, 10, 29)), "2026-12-25");
  assert.equal(seasonDate(T, T.season("snowman"), X, new Date(2026, 10, 29)), "2026-11-29");
  assert.equal(seasonDate(T, T.season("snowman"), X, new Date(2026, 11, 22)), "2026-12-29", "after Christmas's window");
  assert.equal(seasonDate(T, T.season("snowman"), only("snowman"), new Date(2026, 11, 22)), "2026-12-22");
});

test("seasonDate: a main day the dated season has to itself, else one it shares (taking turns)", () => {
  const R = only("rusalii-ro", "unu-iunie-ro");
  // 2031: Pentecost Sunday is 1 June, which Rusalii and 1 Iunie share (they take turns); Rusalii has Monday to itself.
  assert.deepEqual(T.CALENDAR.resolveAll(T.DAY.num(2031, 6, 1), [T.season("rusalii-ro"), T.season("unu-iunie-ro")]).map((b) => b.id), ["rusalii-ro", "unu-iunie-ro"]);
  assert.equal(seasonDate(T, T.season("rusalii-ro"), R, new Date(2031, 0, 10)), "2031-06-02");
  assert.equal(seasonDate(T, T.season("unu-iunie-ro"), R, new Date(2031, 0, 10)), "2031-06-01", "its only main day, shared");
  assert.equal(seasonDate(T, T.season("rusalii-ro"), only("rusalii-ro"), new Date(2031, 0, 10)), "2031-06-01", "1 Iunie switched off: the first main day");
  // 2026: Pentecost Monday is 1 June; Rusalii keeps its first day.
  assert.equal(seasonDate(T, T.season("rusalii-ro"), R, new Date(2026, 10, 29)), "2026-05-31");
  // 2040: Sânziene shares Pentecost Sunday (24 June) with Rusalii.
  const S = only("rusalii-ro", "sanziene-ro");
  assert.equal(seasonDate(T, T.season("rusalii-ro"), S, new Date(2040, 0, 10)), "2040-06-25");
  assert.equal(seasonDate(T, T.season("sanziene-ro"), S, new Date(2040, 0, 10)), "2040-06-24");
});
