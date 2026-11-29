// The live self-test's season choice (dist/skyfolk-selftest.js
// is a module; its run() needs a page, these helpers do not).
import { test } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "./env.mjs";

const { chooseSeason, seasonDate, API } = await import("../../dist/skyfolk-selftest.js");

test("API matches the card's SELFTEST_API", () => assert.equal(API, T.SELFTEST_API));

test("chooseSeason: the requested one, else the one active now, else christmas", () => {
  const X = only("christmas", "snowman"); // independent of other holidays
  const el = card({ ...X, preview: { date: "2026-07-01" } });
  assert.equal(chooseSeason(T, el, "snowman").season.id, "snowman");
  assert.equal(chooseSeason(T, el, "christmas:lead").how, "requested");
  assert.match(chooseSeason(T, el, "no-such-season").error, new RegExp(`no season "no-such-season" in this file \\(${T.SEASONS.map((s) => s.id).join(", ")}\\)`));
  assert.deepEqual([chooseSeason(T, el).season.id, chooseSeason(T, el).how], ["christmas", "default"]);
  const dec = card({ ...X, preview: { date: "2026-12-27" } });
  assert.deepEqual([chooseSeason(T, dec).season.id, chooseSeason(T, dec).how], ["christmas", "active now"]);
  const snow = card({ ...X, preview: { date: "2026-07-01" } });
  snow._sc = { condition: "snowy" };
  assert.deepEqual([chooseSeason(T, snow).season.id, chooseSeason(T, snow).how], ["snowman", "active now"]);
});

test("seasonDate: a dated season's day this year; for a weather moment a date without a dated season", () => {
  const X = only("christmas", "snowman");
  assert.equal(seasonDate(T, T.season("christmas"), X, new Date(2026, 10, 29)), "2026-12-25");
  assert.equal(seasonDate(T, T.season("snowman"), X, new Date(2026, 10, 29)), "2026-11-29");
  assert.equal(seasonDate(T, T.season("snowman"), X, new Date(2026, 11, 22)), "2026-12-29", "after Christmas's window");
  assert.equal(seasonDate(T, T.season("snowman"), only("snowman"), new Date(2026, 11, 22)), "2026-12-22");
});
