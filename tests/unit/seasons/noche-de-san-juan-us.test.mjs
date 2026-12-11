// Noche de San Juan (Puerto Rico, 23-24 June): two main days, no lead-up and
// no afterglow; one scene for each time of day on each date (the shore, the
// arrival, the fogata, the plunge, the late and last falls, the packing up),
// the sequences of the 23rd's evening and the 24th's morning, the falls (always
// odd), who bathes, the camp as each scene starts, the weather's answers, and
// the sprite rules (the fire's lit states, the poses, no lettering).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "noche-de-san-juan-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", phase: "afternoon", rising: false, dark: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));

describe("Noche de San Juan on the calendar", () => {
  // the design's table: 23 and 24 June, every year
  const WEEKDAYS = { 2027: [3, 4], 2028: [5, 6], 2029: [6, 0], 2030: [0, 1], 2031: [1, 2] };
  test("2027 to 2031: 23 and 24 June, nothing before or after", () => {
    for (const [y, [d0, d1]] of Object.entries(WEEKDAYS)) {
      assert.equal(beat(+y, 6, 22), null, `${y}: 22 June`);
      assert.deepEqual(beat(+y, 6, 23), [ID, "day", 0], `${y}: 23 June`);
      assert.deepEqual(beat(+y, 6, 24), [ID, "day", 1], `${y}: 24 June`);
      assert.equal(beat(+y, 6, 25), null, `${y}: 25 June`);
      assert.deepEqual([new Date(+y, 5, 23).getDay(), new Date(+y, 5, 24).getDay()], [d0, d1], `${y}: the weekdays of the design's table`);
    }
  });
  test("the facts: fixed(6, 23, 6, 24), every phase, the United States, Puerto Rico, its other name", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixed", 6, 23, 6, 24]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Puerto Rico"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Noche de San Juan");
    assert.deepEqual(S.aka, ["Víspera de San Juan"]);
  });
  test("seasonal_preview picks the 23rd, and :day:1 the 24th", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-03-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
    const s = T.seasonFor(card({ seasonal_preview: `${ID}:day:1`, preview: { date: "2026-03-01" } }));
    assert.deepEqual([s.id, s.part, s.dayIndex], [ID, "day", 1]);
  });
});

describe("the story", () => {
  test("one scene for each time of day on each date; the evening of the 23rd and the morning of the 24th open with their own", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["shore", "shore", "shore", "arrive", "fogata", "plunge"]);
    assert.deepEqual(cells().map((c) => I.plan(c).opener || null), [null, null, null, null, null, "fogata"]);
    assert.deepEqual(cells({ dayIndex: 1 }).map((c) => I.plan(c).scene), ["late", "last", "shore", "shore", "shore", "shore"]);
    assert.deepEqual(cells({ dayIndex: 1 }).map((c) => I.plan(c).opener || null), [null, null, "home", null, null, null]);
    assert.equal(I.plan(ctx({ dayIndex: 1, phase: "morning", rising: true }), { packed: true }).opener, undefined, "once packed, the morning is the shore");
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "plunge", "an unknown rising at night is the evening");
    const all = [...new Set([...I.SCENE_OF.flat(), "fogata", "home"])].sort();
    assert.deepEqual(Object.keys(I.SCENES).sort(), all, "every scene played is written, and every scene written is played");
    assert.deepEqual([...I.SCENES_PLAYED].sort(), all);
  });
  test("the sequences: the fire opens each evening window, then the sea twice for each time at the fire; the morning packs up", () => {
    const run = (c, n = 7) => Array.from({ length: n }, (_, i) => I.sequenceOf(I.plan(c), i));
    assert.deepEqual(run(ctx({ phase: "night" })), ["fogata", "plunge", "plunge", "fogata", "plunge", "plunge", "fogata"]);
    assert.deepEqual(run(ctx({ dayIndex: 1, phase: "morning", rising: true }), 3), ["home", "home", "home"]);
    assert.deepEqual(run(ctx({ phase: "afternoon" }), 3), ["arrive", "arrive", "arrive"]);
  });
  test("the falls are always odd: 7 and 3 in turn, 7 in the heat, 3 in the cold, in snow, on a phone, in the small hours and at first light", () => {
    const P = I.plan(ctx({ phase: "night" }));
    for (let seq = 0; seq < 8; seq++) {
      for (const [scene, narrow] of [["plunge", false], ["plunge", true], ["late", false], ["last", false]]) {
        const n = I.fallsOf(P, scene, seq, narrow);
        assert.equal(n % 2, 1);
        assert.ok(n === 3 || n === 7);
      }
    }
    assert.deepEqual([1, 2].map((q) => I.fallsOf(P, "plunge", q, false)), [7, 3]);
    assert.deepEqual([1, 2].map((q) => I.fallsOf(I.plan(ctx({ phase: "night", band: "hot" })), "plunge", q, false)), [7, 7]);
    for (const extra of [{ band: "cold" }, { band: "freezing" }, { family: "snow", condition: "snowy" }]) assert.deepEqual([1, 2].map((q) => I.fallsOf(I.plan(ctx({ phase: "night", ...extra })), "plunge", q, false)), [3, 3], JSON.stringify(extra));
    assert.equal(I.fallsOf(P, "plunge", 1, true), 3, "a phone");
    assert.equal(I.fallsOf(I.plan(ctx({ band: "hot" })), "late", 1, false), 3);
    assert.equal(I.fallsOf(I.plan(ctx({ band: "hot" })), "last", 1, false), 3);
  });
  test("who bathes: the child always with its mother; on a phone the two of them", () => {
    assert.deepEqual(I.bathersOf("plunge", false), ["dad", "mom", "kid", "friend", "friend2"]);
    assert.deepEqual(I.bathersOf("late", false), ["dad", "mom"]);
    assert.deepEqual(I.bathersOf("last", false), ["mom", "kid", "friend"]);
    for (const s of ["plunge", "late", "last"]) assert.deepEqual(I.bathersOf(s, true), ["mom", "kid"]);
    for (const fog of [false, true]) {
      const pl = I.bathPlaces(I.bathersOf("plunge", false), fog), kid = pl.find((p) => p.who === "kid"), mom = pl.find((p) => p.who === "mom");
      assert.equal(kid.u, mom.u);
      assert.equal(kid.side, mom.side);
      assert.equal(kid.px, mom.side * 18, "on the shore's side of its mother");
      const [lo, hi] = fog ? [0.4, 0.6] : [1 / 3, 2 / 3];
      for (const p of pl) assert.ok(p.u > lo && p.u < hi, `${p.who} in the middle ${fog ? "fifth" : "third"}`);
      assert.ok(pl.some((p) => p.side < 0) && pl.some((p) => p.side > 0), "from both sides");
    }
  });
  test("the camp as each scene starts", () => {
    const P = (extra, st) => I.plan(ctx(extra), st);
    assert.equal(I.campStart(P({ phase: "morning", rising: true }), "shore", 0), null, "no camp on the 23rd's quiet hours");
    assert.deepEqual(I.campStart(P({ dayIndex: 1, phase: "afternoon" }), "shore", 0), { chairs: -1, cooler: false, radio: false, fire: "ash" }, "the ash on the 24th");
    assert.deepEqual(I.campStart(P({}), "arrive", 0), { chairs: -1, cooler: false, radio: false, fire: "none" }, "nothing before they come");
    assert.deepEqual(I.campStart(P({}, { camped: true }), "arrive", 1), { chairs: 1, cooler: true, radio: true, fire: "none" });
    assert.deepEqual(I.campStart(P({}, { camped: true, laid: true }), "arrive", 1).fire, "laid");
    assert.equal(I.campStart(P({ family: "rain" }, { camped: true, laid: true }), "arrive", 1).fire, "wet", "rain: the laid wood is wet, as at dusk");
    assert.deepEqual(I.campStart(P({ phase: "dusk" }), "fogata", 0).fire, "laid", "dusk: the wood waits to be lit");
    assert.deepEqual(I.campStart(P({ phase: "dusk" }, { lit: true }), "fogata", 0).fire, "flames");
    assert.deepEqual(I.campStart(P({ phase: "night" }), "fogata", 0).fire, "flames", "the evening opens with the fire burning");
    assert.deepEqual(I.campStart(P({ phase: "night" }), "plunge", 1).fire, "flames");
    assert.deepEqual(I.campStart(P({ dayIndex: 1, phase: "night", rising: true }), "late", 0).fire, "embers");
    assert.deepEqual(I.campStart(P({ dayIndex: 1, phase: "night", rising: true }), "late", 1).fire, "dying");
    assert.deepEqual(I.campStart(P({ dayIndex: 1, phase: "dawn", rising: true }), "last", 0).fire, "ash");
    assert.deepEqual(I.campStart(P({ dayIndex: 1, phase: "morning", rising: true }), "home", 0), { chairs: 1, cooler: true, radio: true, fire: "ash" });
    assert.equal(I.campStart(P({ family: "snow", condition: "snowy" }, { camped: true }), "arrive", 1).chairs, 2, "snow on the open chairs");
  });
  test("the weather: rain (no fire, no radio, the plunge goes on), wild weather (nobody in the sea, folded chairs), snow, fog, wind, heat, puddles", () => {
    const rain = I.plan(ctx({ phase: "night", family: "rain", condition: "rainy" }));
    assert.deepEqual([rain.swim, rain.fire, rain.radio, rain.wetSand], [true, "wet", false, true]);
    assert.deepEqual(I.campStart(rain, "fogata", 0), { chairs: 1, cooler: true, radio: false, fire: "wet" });
    for (const f of ["storm", "exceptional"]) {
      const p = I.plan(ctx({ phase: "night", family: f, condition: FAMILIES[f] }));
      assert.deepEqual([p.swim, p.fire, p.radio, p.seaMs], [false, "none", false, 700], f);
      for (const s of ["fogata", "plunge"]) assert.deepEqual(I.campStart(p, s, 0), { chairs: 0, cooler: true, radio: false, fire: "none" }, `${f}: ${s}`);
    }
    const snow = I.plan(ctx({ family: "snow", condition: "snowy" }));
    assert.deepEqual([snow.sand, snow.warm, snow.fire, snow.swim], [false, "each", "lit", true]);
    const fog = I.plan(ctx({ family: "fog", condition: "fog" }));
    assert.deepEqual([fog.fog, fog.glow], [true, 70]);
    assert.equal(I.plan(ctx({ family: "partly", condition: "windy" })).seaMs, 1000);
    assert.ok(I.plan(ctx({ family: "partly", condition: "windy" })).drift > 0, "the notes drift downwind");
    const hot = I.plan(ctx({ band: "hot" }));
    assert.deepEqual([hot.scale, hot.hot], [0.7, true]);
    assert.equal(I.layout(I.CAMP_W, 14).chairs[0].x, I.layout(I.CAMP_W, 0).chairs[0].x - 14, "the chairs further from the fire in the heat");
    assert.equal(I.plan(ctx({ band: "freezing" })).warm, "each");
    assert.equal(I.plan(ctx({ band: "cold" })).warm, "last");
    const damp = I.plan(ctx({ phase: "dusk", family: "cloudy", condition: "cloudy", wet: 3 }));
    assert.deepEqual([damp.damp, damp.wetSand, damp.light], [true, true, true]);
    assert.equal(I.plan(ctx({ phase: "dusk", wet: 1 })).damp, false);
    for (const f of Object.keys(FAMILIES)) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) for (const c of cells({ family: f, condition: FAMILIES[f], band })) {
      const p = I.plan(c);
      assert.ok(SCENES_OK.has(p.scene));
      if (f === "storm" || f === "exceptional") assert.equal(p.swim, false);
    }
  });
  test("the camp's layout fits its box: three chairs, the cooler and the radio; two chairs and the cooler on a phone", () => {
    for (const spread of [-6, 0, 14]) {
      const wide = I.layout(I.CAMP_W, spread), narrow = I.layout(I.CAMP_N, spread);
      assert.equal(wide.chairs.length, 3);
      assert.equal(narrow.chairs.length, 2);
      assert.equal(narrow.radio, null);
      for (const [L, w] of [[wide, I.CAMP_W], [narrow, I.CAMP_N]]) for (const x of [...L.chairs.map((c) => c.x), L.cooler, ...(L.radio != null ? [L.radio] : [])]) assert.ok(x - 11 >= 0 && x + 11 <= w, `${x} in ${w}`);
    }
  });
});
const SCENES_OK = new Set(["shore", "arrive", "fogata", "plunge", "late", "last"]);

describe("the sprites", () => {
  const chars = (rows) => rows.join("");
  test("the fire: only its lit frames (flames, embers, dying) hold E or F; laid, ash, wet and nothing are dark", () => {
    const lit = I.FIRE.map((f) => /[EF]/.test(chars(f)));
    assert.deepEqual(lit, [false, true, true, true, true, true, false, false, false]);
    assert.deepEqual(I.FIRE_STATES, { laid: 0, flames: [1, 3], embers: 4, dying: 5, ash: 6, wet: 7, none: 8 });
    assert.equal(chars(I.FIRE[8]).replace(/\./g, ""), "");
  });
  test("the people: 16 adult poses 14 × 19, 13 child poses 10 × 14, every frame the same size", () => {
    for (const sheet of [I.BASE, I.BUN, I.SKIRT]) { assert.equal(sheet.length, 16); for (const f of sheet) { assert.equal(f.length, 19); for (const r of f) assert.equal(r.length, 14); } }
    assert.equal(I.KID.length, 13);
    for (const f of I.KID) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 10); }
    assert.deepEqual([I.AF.stand, I.AF.sit, I.AF.carry, I.AF.crouch, I.AF.look, I.AF.lean, I.AF.back, I.AF.up, I.AF.warm], [6, 7, 8, 10, 11, 12, 13, 14, 15]);
    assert.deepEqual([I.KF.stand, I.KF.sit, I.KF.hand, I.KF.lean, I.KF.back, I.KF.up, I.KF.point], [6, 7, 8, 9, 10, 11, 12]);
    // gone over: low in the frame, the head below the arms
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(I.BASE[I.AF.back]) >= 6 && top(I.KID[I.KF.back]) >= 4);
  });
  test("each person's colours; nothing but the palette, no lettering; the cooler is a plain box", () => {
    const pal = new Set(Object.keys(I.NSJ));
    for (const who of Object.keys(I.PEOPLE)) for (const f of I.peopleFrames(who)) for (const ch of chars(f)) if (ch !== ".") assert.ok(pal.has(ch), `${who}: ${ch}`);
    assert.ok(chars(I.peopleFrames("dad")[6]).includes("1"), "the father's lighter skin");
    assert.ok(chars(I.peopleFrames("friend2")[6]).includes("2"), "the second friend's darker skin");
    assert.ok(chars(I.peopleFrames("abuela")[6]).includes("h"), "the grandmother's grey hair");
    assert.equal(I.COOLER.length, 1, "one frame: the cooler stays shut");
    for (const [name, sp] of Object.entries(I.ART)) for (const f of sp.frames) for (const ch of chars(f)) if (ch !== ".") assert.ok((sp.pal || I.NSJ)[ch], `${name}: ${ch}`);
  });
});
