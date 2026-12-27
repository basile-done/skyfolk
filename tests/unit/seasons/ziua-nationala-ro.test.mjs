// 1 Decembrie (Romania's National Day): the five-day window on the calendar,
// the story's choices per part and weather, and the sprite rules (the
// tricolour's bands, dancers joining hands).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("ziua-nationala-ro");
const I = S.internals;
// Resolved with this season alone: other holidays (Sf. Andrei on 28–30 Nov…) must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("1 Decembrie on the calendar: lead-up 29–30 Nov, the day 1 Dec, afterglow 2–3 Dec", () => {
  test("every date from 27 Nov to 5 Dec", () => {
    assert.equal(beat(2026, 11, 28), null);
    assert.deepEqual(beat(2026, 11, 29), ["ziua-nationala-ro", "lead", 0]);
    assert.deepEqual(beat(2026, 11, 30), ["ziua-nationala-ro", "lead", 1]);
    assert.deepEqual(beat(2026, 12, 1), ["ziua-nationala-ro", "day", 0]);
    assert.deepEqual(beat(2026, 12, 2), ["ziua-nationala-ro", "after", 0]);
    assert.deepEqual(beat(2026, 12, 3), ["ziua-nationala-ro", "after", 1]);
    assert.equal(beat(2026, 12, 4), null);
    assert.equal(beat(2026, 11, 27), null);
  });
  test("every year 2026–2040: the day is 1 Dec, the first and last day of the lead-up and the afterglow around it", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.deepEqual([beat(y, 11, 28), beat(y, 11, 29), beat(y, 11, 30), beat(y, 12, 2), beat(y, 12, 3)].map((b) => b && b.slice(1)), [null, ["lead", 0], ["lead", 1], ["after", 0], ["after", 1]], `${y}`);
      assert.deepEqual(beat(y, 12, 1), ["ziua-nationala-ro", "day", 0], `${y}`);
      assert.equal(beat(y, 12, 4), null);
    }
  });
  test("the countdown and the count from the day", () => {
    const l = T.resolveDate(T.DAY.num(2026, 11, 29), [S]), a = T.resolveDate(T.DAY.num(2026, 12, 3), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [2, 2]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("seasonal_preview picks each beat; snow caps in December snow", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-07-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("ziua-nationala-ro:lead:1"), ["lead", 1]);
    assert.deepEqual(pick("ziua-nationala-ro:after:1"), ["after", 1]);
    assert.deepEqual(pick("ziua-nationala-ro"), ["day", 0]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "1 Decembrie");
  });
});

describe("the story", () => {
  const plan = (part, dayIndex) => I.buntingPlan({ part, dayIndex });
  test("bunting: the child strings 3 cards, then 6 (2 already up); the day fills the top cards; it sags and thins afterwards", () => {
    assert.deepEqual([plan("lead", 0).auto, plan("lead", 0).max, plan("lead", 0).pre], [false, 3, 0]);
    assert.deepEqual([plan("lead", 1).auto, plan("lead", 1).max, plan("lead", 1).pre], [false, 6, 2]);
    assert.deepEqual([plan("day", 0).auto, plan("day", 0).max], [true, 8]);
    assert.ok(plan("after", 0).sag > plan("day", 0).sag && plan("after", 0).holes > 0, "after: sagging, with gaps");
    assert.ok(plan("after", 1).sag >= plan("after", 0).sag && plan("after", 1).max === 1 && plan("after", 1).lone === "mid", "the last pennant");
  });
  test("pennants in flag order from the left; gaps; one left on the last day", () => {
    const all = I.pennants(300, plan("day", 0));
    assert.equal(all.length, Math.floor(288 / 16));
    assert.deepEqual(all.slice(0, 6).map((p) => p.c), ["B", "Y", "R", "B", "Y", "R"]);
    for (let i = 1; i < all.length; i++) assert.ok(all[i].x > all[i - 1].x && all[i].x - all[i - 1].x >= 14, "spaced, no overlap");
    assert.ok(all[0].x > 2 && all[all.length - 1].x < 298, "within the string");
    const gaps = I.pennants(300, plan("after", 0));
    assert.ok(gaps.length < all.length && gaps.every((p) => p.i % 4 !== 3));
    assert.equal(I.pennants(300, plan("after", 1)).length, 1);
    assert.equal(I.pennants(300, { ...plan("after", 1), lone: -1 }).length, 0, "then a bare string");
    assert.ok(I.pennants(40, plan("day", 0)).length >= 2, "a narrow card still gets two");
  });
  test("the sky: fly-past by day, only smoke in fog, fireworks in the evening's dark, nothing in the small hours", () => {
    assert.equal(I.skyShow({ phase: "afternoon", family: "clear" }), "flypast");
    assert.equal(I.skyShow({ phase: "morning", family: "fog" }), "smoke");
    assert.equal(I.skyShow({ phase: "night", family: "fog" }), "fireworks");
    assert.equal(I.skyShow({ phase: "night", family: "snow", rising: false }), "fireworks");
    for (const family of ["clear", "fog", "rain", "snow", "storm"]) assert.equal(I.skyShow({ phase: "night", family, rising: true }), "quiet", `small hours, ${family}`);
    assert.equal(I.skyShow({ phase: "dusk", family: "rain" }), "flypast");
  });
  test("the fireworks: every burst in two of the flag's colours, all three seen over any three bursts in a row", () => {
    const flag = Object.values(I.SPARK);
    assert.equal(flag.length, 3);
    for (const c of flag) assert.match(c, /^#[0-9a-f]{6}$/i, "the family's colour form");
    for (const pair of I.ZN_SKY) {
      assert.equal(pair.length, 2);
      assert.notEqual(pair[0], pair[1], "two colours, not one");
      for (const c of pair) assert.ok(flag.includes(c), c);
      assert.ok(Math.min(...[1, 3, 5].map((k) => parseInt(pair[0].slice(k, k + 2), 16))) < 0xc0, "the first (the bloom's) not near white");
    }
    for (let i = 0; i < 5; i++) {
      const seen = new Set([0, 1, 2].flatMap((k) => I.ZN_SKY[(i + k) % I.ZN_SKY.length]));
      assert.equal(seen.size, 3, `bursts ${i}–${i + 2}`);
    }
    assert.deepEqual(new Set(I.ZN_SKY.map((p) => p[0])), new Set(flag), "each colour leads a burst");
    assert.ok(I.ZN_SHAPES.every((s) => ["ring", "double"].includes(s)));
  });
  test("the fly-past: planes at 3 px per art pixel, a 6 s pass, thick smoke in the three colours", () => {
    for (const c of I.COLOURS) {
      const a = I.ART[`plane${c}`], w = (a.frames[0][0].length + 2) * a.scale, hh = (a.frames[0].length + 2) * a.scale; // painted, with the outline
      assert.equal(a.scale, 3);
      assert.ok(w >= 48 && hh >= 21, `plane${c}: ${w} × ${hh}`);
      assert.match(I.SMOKE[c], /^#[0-9a-f]{6}$/i);
    }
    assert.equal(new Set(Object.values(I.SMOKE)).size, 3);
    assert.ok(I.FLY_MS >= 5000 && I.PUFF >= 10);
  });
  test("wind: still in rain, a breeze, windy, storm; the flapping grows with it", () => {
    assert.equal(T.TOOLKIT.windOf({ family: "rain", condition: "rainy" }), 0);
    assert.equal(T.TOOLKIT.windOf({ family: "clear", condition: "sunny" }), 1);
    assert.equal(T.TOOLKIT.windOf({ family: "partly", condition: "windy" }), 2);
    assert.equal(T.TOOLKIT.windOf({ family: "partly", condition: "windy-variant" }), 2);
    assert.equal(T.TOOLKIT.windOf({ family: "storm", condition: "lightning-rainy" }), 3);
    for (let i = 1; i < I.FLAP.length; i++) assert.ok(I.FLAP[i].deg > I.FLAP[i - 1].deg && I.FLAP[i].ms < I.FLAP[i - 1].ms);
  });
  test("cold: the pot steams when it is cool or colder; breath only when freezing", () => {
    for (const band of ["freezing", "cold", "cool"]) assert.equal(I.steams({ band }), true, band);
    for (const band of ["mild", "warm", "hot"]) assert.equal(I.steams({ band }), false, band);
    assert.equal(I.frosty({ band: "freezing" }), true);
    assert.equal(I.frosty({ band: "cold" }), false);
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("dancers: 10 columns each, 18 rows, six frames; the hora holds hands", () => {
    assert.deepEqual(size(I.HORA3), [30, 18]);
    assert.deepEqual(size(I.HORA4), [40, 18]);
    assert.deepEqual(size(I.WALK_M), [10, 18]);
    for (const f of [...I.HORA3, ...I.HORA4]) assert.equal(f.length, 18);
    assert.equal(I.HORA3.length, 6);
    // hands meet at the cell edges in every frame: a hand (s) on both sides of each join
    for (const [k, f] of I.HORA3.entries()) {
      const joined = [9, 19].every((x) => f.some((r) => r[x] === "s" && r[x + 1] === "s"));
      assert.ok(joined, `frame ${k}: neighbours hold hands`);
    }
    // the hop frames sit one pixel higher
    assert.equal(I.HORA3[0][0], ".".repeat(30));
    assert.notEqual(I.HORA3[2][0], ".".repeat(30));
  });
  test("the flag: blue at the hoist (next to the pole), then yellow, then red; three clean vertical bands in both frames", () => {
    assert.equal(I.FLAG, "kBBYYRR");
    for (const f of I.FLAG_KID) {
      const rows = f.filter((r) => r.includes("B"));
      assert.equal(rows.length, 4, "4 rows tall");
      const x0 = rows[0].indexOf("kBBYYRR");
      assert.ok(x0 >= 0);
      for (const r of rows) assert.equal(r.indexOf("kBBYYRR"), x0, "the bands line up: vertical");
    }
    assert.notDeepEqual(I.FLAG_KID[0], I.FLAG_KID[1], "it waves");
  });
  test("tricolour colours: only blue, yellow and red as flag colours; no other flag colours in the palette", () => {
    assert.deepEqual([I.ZN_PAL.B, I.ZN_PAL.Y, I.ZN_PAL.R].map((c) => c.toLowerCase()), ["#0f43a6", "#fcd116", "#ce1126"]);
    for (const c of ["B", "Y", "R"]) assert.ok(I.pennant(c)[0].join("").includes(c));
    assert.ok(I.pennant("R", true)[0][0].startsWith("n"), "snow on top");
  });
  test("snow overlays: on the outlined grid of their character, only white, only near the top", () => {
    for (const [base, snow] of [["hora3", "hora3Snow"], ["walkM", "walkMSnow"], ["kid", "kidSnow"], ["flagKid", "flagKidSnow"]]) {
      const b = I.ART[base].frames, s = I.ART[snow].frames;
      assert.equal(s.length, b.length);
      assert.deepEqual(size(s), [b[0][0].length + 2, b[0].length + 2], snow);
      for (const f of s) for (const [y, r] of f.entries()) { assert.match(r, /^[.n]*$/); if (r.includes("n")) assert.ok(y <= 8, `${snow}: row ${y}`); }
    }
    // not on the flag
    for (const f of I.ART.flagKidSnow.frames) for (const r of f) assert.equal(r.slice(9), ".".repeat(9));
  });
});
