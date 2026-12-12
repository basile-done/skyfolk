// St. Patrick's Day (United States): 17 March, the day only; its dates
// 2027 to 2031; the scenes of each time of day taking turns, the morning's
// dyeing turning into the green river once the date has seen it; what the
// weather changes in the story; the cast and its pictures (green on every
// figure, no red hair, nothing orange, no words on the banner, nothing to
// drink on the table).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "st-patricks-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, wet: 0, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
// the design's date table: 17 March and its weekday (0 Sunday)
const DATES = { 2027: 3, 2028: 5, 2029: 6, 2030: 0, 2031: 1 };

describe("St. Patrick's Day on the calendar", () => {
  test("2027 to 2031: 17 March alone, on the weekdays of the design's table; nothing before or after", () => {
    for (const [y, wd] of Object.entries(DATES)) {
      assert.equal(beat(+y, 3, 16), null, `${y}: nothing on the 16th`);
      assert.deepEqual(beat(+y, 3, 17), [ID, "day", 0], `${y}: the day`);
      assert.equal(beat(+y, 3, 18), null, `${y}: nothing on the 18th`);
      assert.equal(new Date(Date.UTC(+y, 2, 17)).getUTCDay(), wd, `${y}: the weekday`);
    }
  });
  test("the facts: fixed 17 March, no lead-up or afterglow, nationwide in the United States, 0.3.1, no other names", () => {
    assert.deepEqual(S.date.how, ["fixed", 3, 17, 3, 17]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "St. Patrick's Day");
    assert.equal(S.aka, undefined);
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview plays the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  const first = (c, st) => I.choose(c, st, 0).scene;
  const round = (c, st = {}) => Array.from({ length: 6 }, (_, k) => I.choose(c, st, k).scene);
  test("each time of day opens on its first scene, then the scenes take turns", () => {
    assert.equal(I.WEE, true);
    assert.deepEqual(cells().map((c) => first(c)), ["wee", "hang", "dye", "parade", "supper", "parade"]);
    const [small, dawn, morning, afternoon, dusk, night] = cells();
    assert.deepEqual(round(small), Array(6).fill("wee"));
    assert.deepEqual(round(dawn), ["hang", "pinch", "hang", "pinch", "hang", "pinch"]);
    assert.deepEqual(round(morning), ["dye", "parade", "pinch", "dye", "parade", "pinch"]);
    assert.deepEqual(round(afternoon), ["parade", "pinch", "green", "parade", "pinch", "green"]);
    assert.deepEqual(round(dusk), ["supper", "parade", "green", "supper", "parade", "green"]);
    assert.deepEqual(round(night), ["parade", "green", "supper", "parade", "green", "supper"]);
    assert.equal(first(ctx({ phase: "night", rising: null })), "parade", "an unknown rising at night is the evening");
  });
  test("once the date has seen the river dyed, the morning's turn plays the green river; nothing waits for the dyeing", () => {
    const morning = ctx({ phase: "morning", rising: true });
    assert.deepEqual(round(morning, { dyed: true }), ["green", "parade", "pinch", "green", "parade", "pinch"]);
    assert.equal(I.choose(morning).green, false);
    assert.equal(I.choose(morning, { dyed: true }).green, true);
    for (const c of cells().slice(3)) assert.equal(I.choose(c).green, true, `${c.phase}: green from the afternoon on`);
  });
  test("sceneOf lists every scene a time of day can play, in the order they first come, and only those", () => {
    for (const c of cells()) {
      const seen = [];
      for (const st of [{}, { dyed: true }]) for (let k = 0; k < 6; k++) { const s = I.choose(c, st, k).scene; if (!seen.includes(s)) seen.push(s); }
      assert.deepEqual(I.sceneOf(c), seen, c.phase);
    }
  });
  test("the shamrocks: as many as the date has seen in the small hours and at dawn, all of them from the morning on", () => {
    assert.deepEqual(cells().map((c) => I.choose(c).allUp), [false, false, true, true, true, true]);
    assert.deepEqual([I.shamFrame(ctx(), false), I.shamFrame(ctx(), true), I.shamFrame(ctx({ family: "snow", condition: "snowy" }), true)], [0, 1, 2]);
  });
  test("the weather: no dancing stop in a storm or the exceptional, no hops in rain, the boat moored in wild weather; green puddles only after rain on green water", () => {
    const aft = (extra) => I.choose(ctx(extra));
    assert.deepEqual([aft({}).dance, aft({}).hops, aft({}).moored], [true, true, false]);
    assert.deepEqual([aft({ family: "rain", condition: "rainy" }).dance, aft({ family: "rain", condition: "rainy" }).hops], [true, false]);
    for (const f of [["storm", "lightning-rainy"], ["exceptional", "exceptional"]]) {
      const p = aft({ family: f[0], condition: f[1] });
      assert.deepEqual([p.dance, p.hops, p.moored], [false, false, true], f[0]);
    }
    assert.equal(aft({ wet: 3 }).puddles, true);
    assert.equal(aft({ wet: 0 }).puddles, false);
    assert.equal(I.choose(ctx({ phase: "dawn", rising: true, wet: 4 })).puddles, false, "the water is not green yet at dawn");
    assert.equal(I.choose(ctx({ phase: "morning", rising: true, wet: 4 }), { dyed: true }).puddles, true);
  });
  test("the parade's stop: far along the leg, room for the members behind it on the leg when it is long enough", () => {
    const L = { x0: 100, x1: 500, y: 300 };
    const x = I.stopAt(L, 6, 24);
    assert.ok(x > 100 + 5 * 24 && x <= 492, `${x}`);
    const back = { x0: 500, x1: 100, y: 300 };
    assert.equal(I.stopAt(back, 6, 24), 500 - (x - 100));
  });
});

describe("the cast and its pictures", () => {
  const colours = (frames) => new Set(frames.flat().join("").replace(/\./g, ""));
  test("every figure wears green; the hair is brown, black, grey or blond, never red", () => {
    const pal = I.SP_PAL;
    for (const [k, [map]] of Object.entries(I.CAST_PAL)) {
      if (k === "plain") continue; // the friend without green, until the pinch
      const art = I.ART[k].frames, c = colours(art);
      assert.ok([...c].some((ch) => ["G", "D", "T"].includes(ch)), `${k}: some green`);
      if (map.A) assert.ok(["H", "k", "Q", "B", "a"].includes(map.A), `${k}: hair ${map.A}`);
    }
    assert.ok(colours(I.ART.wee.frames).has("G") && colours(I.ART.boat.frames).has("G"));
    for (const k of Object.keys(pal)) assert.doesNotMatch(k, /[^A-Za-z]/);
  });
  test("nothing orange, and green, white and orange never stand together: no colour of the palette has an orange hue", () => {
    for (const [k, hex] of Object.entries(I.SP_PAL)) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
      const orange = r > 180 && g > 70 && g < 170 && b < 90 && r - g > 50;
      assert.ok(!orange, `${k} ${hex}`);
    }
  });
  test("the banner is one plain green cloth with a white shamrock on a pole: no letters, no other colour, four wind frames", () => {
    assert.equal(I.BANNER.length, 4);
    for (const f of I.BANNER) assert.match(f.join(""), /^[.GnbC]+$/);
  });
  test("the table holds a plate and a loaf only, and the carried things are a plate, a loaf and a scarf", () => {
    assert.deepEqual(I.TABLE.map((f) => [...colours(f)].sort().join("")), ["Mbn", "MQXZbn", "MQXZbln"]);
    assert.match(I.PLATE.join(""), /^[.XZQ]+$/);
    assert.match(I.LOAF.join(""), /^[.lb]+$/);
    assert.match(I.SCARF.join(""), /^[.GM]+$/);
  });
  test("the small figure: a green cap and coat, a grey-brown beard, brown shoes; nothing gold, no red hair", () => {
    const c = colours(I.WEE_F);
    assert.deepEqual([...c].sort().join(""), "GWbks");
    assert.equal(I.WEE_F.length, 9);
  });
  test("sizes: grown-ups 12 × 18, children 10 × 15, the band 13 × 19, the small figure 8 × 11; the band plays on frames 6 and 7", () => {
    const size = (fs) => [fs[0][0].length, fs[0].length];
    assert.deepEqual(size(I.ADULT), [12, 18]);
    assert.deepEqual(size(I.KID), [10, 15]);
    assert.deepEqual(size(I.PIPER_T), [13, 19]);
    assert.deepEqual(size(I.DRUMMER_T), [13, 19]);
    assert.deepEqual(size(I.WEE_F), [8, 11]);
    assert.equal(I.PIPER_T.length, 8);
    assert.notDeepEqual(I.PIPER_T[6], I.PIPER_T[7]);
    assert.notDeepEqual(I.DRUMMER_T[6], I.DRUMMER_T[7]);
  });
  test("the green hat and scarf cover the friend's hat and scarf places only, on the outlined grid", () => {
    assert.equal(I.GREENS.length, I.ADULT.length);
    assert.deepEqual([I.GREENS[0][0].length, I.GREENS[0].length], [14, 20]);
    assert.match(I.GREENS[0].join(""), /^[.G]+$/);
  });
  test("the river's six colourings, the green ones green", () => {
    assert.deepEqual(Object.keys(I.RIVERS), ["river", "riverNight", "riverFog", "riverGreen", "riverGreenNight", "riverGreenFog"]);
    for (const k of Object.keys(I.RIVERS)) assert.ok(I.ART[k], k);
    assert.equal(I.ART.riverGreen.pal.U, I.SP_PAL.G);
  });
});
