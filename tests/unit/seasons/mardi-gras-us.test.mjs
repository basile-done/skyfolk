// Mardi Gras (United States, Gulf Coast): Shrove Tuesday (Western Easter − 47)
// with the Sunday and Monday before and nothing after; the scene per part
// and time of day (Tuesday's dusk and evening in turn); the throws (never a
// cup), the torch by the wind and none in a storm; the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "mardi-gras-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const SUN = { part: "lead", dayIndex: 0, daysToDay: 2 }, MON = { part: "lead", dayIndex: 1, daysToDay: 1 }, TUE = { part: "day", dayIndex: 0 };

describe("Mardi Gras on the calendar", () => {
  // the design's table: the lead-up (Sunday, Monday) and the day (Tuesday)
  const DATES = { 2027: [[2, 7], [2, 8], [2, 9]], 2028: [[2, 27], [2, 28], [2, 29]], 2029: [[2, 11], [2, 12], [2, 13]], 2030: [[3, 3], [3, 4], [3, 5]], 2031: [[2, 23], [2, 24], [2, 25]] };
  test("2027 to 2031: Sunday and Monday the lead-up, Shrove Tuesday the day, nothing before or after", () => {
    for (const [y, [[m0, d0], [m1, d1], [m2, d2]]] of Object.entries(DATES)) {
      assert.deepEqual(beat(+y, m0, d0), [ID, "lead", 0], `${y} Sunday`);
      assert.deepEqual(beat(+y, m1, d1), [ID, "lead", 1], `${y} Monday`);
      assert.deepEqual(beat(+y, m2, d2), [ID, "day", 0], `${y} Tuesday`);
      const n = T.DAY.num(+y, m2, d2);
      assert.equal(T.DAY.weekday(n), 2, `${y}: a Tuesday`);
      assert.equal(T.resolveDate(n - 3, [S]), null, `${y}: nothing on the Saturday`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y}: nothing on Ash Wednesday`);
    }
  });
  test("every year 2000–2100: a Tuesday 47 days before Western Easter, 3 February to 9 March", () => {
    for (let y = 2000; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end, o.start, `${y}: one day`);
      assert.equal(T.DAY.weekday(o.start), 2, `${y}`);
      const [, m, d] = T.DAY.ymd(o.start), md = m * 100 + d;
      assert.ok(md >= 203 && md <= 309, `${y}: ${T.DAY.iso(o.start)}`);
    }
  });
  test("the facts: the United States, the Gulf Coast (regional), 0.3.1, lead 2 and after 0; aka Fat Tuesday; seasonal_preview picks each day", () => {
    assert.deepEqual(S.date.how, ["westernEaster", -47, 1]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Gulf Coast"]);
    assert.equal(S.since, "0.3.1");
    assert.deepEqual(S.aka, ["Fat Tuesday"]);
    assert.equal(S.parts.lead.days, 2);
    assert.equal(S.parts.after.days, 0);
    const pick = (pv) => { const b = T.seasonFor(card({ shows: { cultures: ["usa"] }, seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead`), [ID, "lead", 0]);
    assert.deepEqual(pick(`${ID}:lead:1`), [ID, "lead", 1]);
    assert.deepEqual(pick(`${ID}:day`), [ID, "day", 0]);
  });
});

describe("the story", () => {
  const row = (part) => CELLS.map(([phase, rising]) => { const p = I.plan(ctx({ ...part, phase, rising })); return p.opener ? [p.opener, p.scene] : p.scene; });
  test("the scene table: Sunday, Monday, Tuesday by time of day", () => {
    assert.deepEqual(row(SUN), ["cake", "cake", "parade", "parade", "night-parade", "night-parade"]);
    assert.deepEqual(row(MON), ["home", "cake", "cake", "costume", "night-parade", "night-parade"]);
    assert.deepEqual(row(TUE), ["home", "maskers", "parade", "trucks", ["maskers", "close"], ["maskers", "close"]]);
    assert.equal(I.rowOf(ctx({ part: "lead", dayIndex: 1 })), "mon", "without daysToDay, the day index");
  });
  test("Tuesday from dusk: the maskers and the ending take turns by the sequences the date has seen", () => {
    for (const [phase, rising] of [["dusk", false], ["night", false]]) {
      const c = ctx({ ...TUE, phase, rising });
      assert.deepEqual([0, 1, 2, 3].map((n) => I.sceneOf(c, { n })), ["maskers", "close", "maskers", "close"]);
      assert.equal(I.sceneOf(c), "maskers", "a fresh date opens with the maskers");
    }
    assert.equal(I.sceneOf(ctx({ ...TUE, phase: "morning", rising: true }), { n: 3 }), "parade");
  });
  test("the great parade on Tuesday, the small one on Sunday; the vehicles; nothing rolls in exceptional weather", () => {
    assert.equal(I.plan(ctx({ ...TUE, phase: "morning", rising: true })).vehicle, "float");
    assert.equal(I.plan(ctx({ ...TUE, phase: "morning", rising: true })).great, true);
    assert.equal(I.plan(ctx({ ...SUN, phase: "afternoon" })).vehicle, "floatSmall");
    assert.equal(I.plan(ctx({ ...SUN, phase: "afternoon" })).great, false);
    assert.equal(I.plan(ctx({ ...TUE, phase: "afternoon" })).vehicle, "truck");
    assert.equal(I.plan(ctx({ ...MON, phase: "dusk" })).vehicle, "floatSmall");
    assert.equal(I.plan(ctx({ ...TUE, phase: "morning", family: "exceptional", condition: "exceptional" })).vehicle, null);
    assert.equal(I.plan(ctx({ ...TUE, phase: "dawn", rising: true })).maskers, 2, "two at dawn");
    assert.equal(I.plan(ctx({ ...TUE, phase: "dusk" }), { n: 0 }).drum, true, "the drum from dusk");
    assert.equal(I.plan(ctx({ ...TUE, phase: "night", rising: true })).kid, true, "the child walks home on Tuesday");
    assert.equal(I.plan(ctx({ ...MON, phase: "night", rising: true })).kid, false);
  });
  test("the worn beads: at least one string, at most three, from the date's catches", () => {
    assert.equal(I.plan(ctx(TUE)).caught, 1);
    assert.equal(I.plan(ctx(TUE), { caught: 2 }).caught, 2);
    assert.equal(I.plan(ctx(TUE), { caught: 7 }).caught, 3);
  });
  test("the torches: two carriers, none in a storm; the flame by the wind, low in the wet; the swags too", () => {
    const night = { ...SUN, phase: "night", rising: false };
    assert.equal(I.plan(ctx(night)).carriers, 2);
    assert.equal(I.plan(ctx({ ...night, family: "storm", condition: "lightning-rainy" })).carriers, 0);
    assert.equal(I.torchFrame(ctx({ family: "rain", condition: "rainy" })), 0);
    assert.equal(I.torchFrame(ctx()), 1);
    assert.equal(I.torchFrame(ctx({ family: "partly", condition: "windy" })), 2);
    assert.equal(I.swagFrame(ctx({ family: "storm", condition: "lightning-rainy" })), 3);
    assert.equal(I.plan(ctx({ ...night, family: "rain", condition: "rainy" })).steam, true);
    assert.equal(I.plan(ctx(night)).steam, false);
  });
  test("the throws: never a cup; Sunday 3 strings, Tuesday 6–8 with coins and one ball, the truck 5–6, the night 3–4; rain 4 at most, a storm 3 and no ball", () => {
    for (const [fam, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const part of [SUN, MON, TUE]) for (const [phase, rising] of CELLS) for (const r of [0, 0.5, 0.99]) {
      const c = ctx({ ...part, phase, rising, family: fam, condition: cond, band });
      for (const scene of ["parade", "trucks", "night-parade", "maskers", "cake"]) {
        const t = I.throwsOf(c, scene, () => r);
        assert.equal(t.items.length, t.n);
        for (const k of t.items) assert.ok(["beads", "coin", "ball"].includes(k), k);
      }
    }
    assert.deepEqual(I.throwsOf(ctx({ ...SUN, phase: "morning" }), "parade"), { n: 3, items: ["beads", "beads", "beads"] });
    for (const r of [0, 0.5, 0.99]) {
      const t = I.throwsOf(ctx({ ...TUE, phase: "morning" }), "parade", () => r);
      assert.ok(t.n >= 6 && t.n <= 8);
      assert.equal(t.items.filter((k) => k === "ball").length, 1);
      assert.ok(t.items.includes("coin"));
      const k = I.throwsOf(ctx({ ...TUE }), "trucks", () => r).n;
      assert.ok(k >= 5 && k <= 6, `${k}`);
      const nn = I.throwsOf(ctx({ ...SUN, phase: "night" }), "night-parade", () => r).n;
      assert.ok(nn >= 3 && nn <= 4, `${nn}`);
    }
    assert.ok(I.throwsOf(ctx({ ...TUE, family: "rain", condition: "rainy" }), "parade", () => 0.99).n <= 4);
    const storm = I.throwsOf(ctx({ ...TUE, family: "storm", condition: "lightning-rainy" }), "parade", () => 0.99);
    assert.equal(storm.n, 3);
    assert.ok(!storm.items.includes("ball"));
    assert.equal(I.throwsOf(ctx({ ...TUE, family: "exceptional", condition: "exceptional" }), "parade").n, 0);
  });
  test("every part, cell, family and band plans a scene the show plays", () => {
    for (const [fam, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const part of [SUN, MON, TUE]) for (const [phase, rising] of CELLS) for (const n of [0, 1]) {
      const p = I.plan(ctx({ ...part, phase, rising, family: fam, condition: cond, band }), { n });
      assert.ok(["cake", "costume", "close", "parade", "trucks", "night-parade", "maskers", "home"].includes(p.now), p.now);
    }
  });
});

describe("the sprites", () => {
  test("every frame of a sprite has its size; the people 12 × 18 with 12 frames, the child 10 × 14, the float and truck 46 × 26", () => {
    for (const [k, d] of Object.entries(I.ART)) {
      const h = d.frames[0].length, w = d.frames[0][0].length;
      for (const f of d.frames) { assert.equal(f.length, h, k); for (const r of f) assert.equal(r.length, w, k); }
    }
    for (const k of Object.keys(I.PEOPLE)) for (const s of [0, 1, 2]) { const f = I.ART[k + s].frames; assert.equal(f.length, 12, k); assert.equal(f[0].length, 18); assert.equal(f[0][0].length, 12); }
    assert.equal(I.KID[0].length, 14);
    for (const v of [I.FLOAT, I.FLOAT_SMALL, I.TRUCK]) { assert.equal(v.length, 4); assert.equal(v[0].length, 26); assert.equal(v[0][0].length, 46); }
    assert.equal(I.TORCH.length, 5);
    assert.equal(I.TABLE.length, 3);
  });
  test("only the palette's colours", () => {
    for (const [k, d] of Object.entries(I.ART)) for (const f of d.frames) for (const r of f) for (const ch of r) assert.ok(ch === "." || ch in d.pal, `${k}: ${ch}`);
  });
  test("one skin set for every role: each person in each of the three skins", () => {
    for (const k of Object.keys(I.PEOPLE)) {
      const skins = [0, 1, 2].map((s) => new Set(I.ART[k + s].frames[6].join("").replace(/[^sxz]/g, "")));
      assert.deepEqual(skins.map((x) => [...x].join("")), ["s", "x", "z"], k);
    }
  });
  test("the riders and maskers wear a plain half-mask in one colour; the goers none", () => {
    const eyes = (k) => I.ART[k + "0"].frames[6][3];
    assert.equal(eyes("maskP"), "...GGkGkGG..");
    assert.match(I.ART.maskP0.frames[6][2], /sssss/, "the forehead bare");
    assert.match(eyes("goerA"), /sksks/);
    assert.match(eyes("maskPbare"), /sksks/);
  });
  test("no sprite for a carnival king, a crown, a throne or a cup", () => {
    for (const k of Object.keys(I.ART)) assert.doesNotMatch(k, /king|queen|rex|comus|crown|throne|court|cup|glass|bottle/i, k);
  });
});
