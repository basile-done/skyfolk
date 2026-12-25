// Dan primirja: the two days on the calendar (the badge on the 10th, the
// plant on the 11th), how far the plant has come by phase and weather (plan,
// a literal table), the badge that stays on the coat, and the art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("dan-primirja-rs");
const I = S.internals;
// Its own beat on a local date, this season alone (other holidays must not change this test).
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
// [phase, rising]: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (o = {}) => ({ family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, part: "day", dayIndex: 0, ...o });
const at = (cellNo, o = {}) => ctx({ phase: CELLS[cellNo][0], rising: CELLS[cellNo][1], ...o });
const course = (o) => CELLS.map((_, i) => I.plan(at(i, o)).stage);

describe("Dan primirja on the calendar", () => {
  test("10 November the lead-up, 11 November the day; nothing on 9 or 12 November (2027–2031)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 9), null, `${y}-11-09`);
      assert.deepEqual(beat(y, 11, 10), ["dan-primirja-rs", "lead", 0], `${y}-11-10`);
      assert.deepEqual(beat(y, 11, 11), ["dan-primirja-rs", "day", 0], `${y}-11-11`);
      assert.equal(beat(y, 11, 12), null, `${y}-11-12`);
    }
  });
  test("the facts: a fixed 11 November, one day before, none after, Serbia, nationwide, snow caps on", () => {
    assert.deepEqual([...S.date.how], ["fixed", 11, 11, 11, 11]);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Dan primirja");
    assert.equal(S.snowCaps, true);
  });
  test("on with the Serbian calendar, through the card on its real dates", () => {
    const on = (cfg, date = "2027-11-11") => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(on({ shows: { cultures: ["serbia"] } }), ["dan-primirja-rs", "day", 0]);
    assert.deepEqual(on(only("dan-primirja-rs"), "2027-11-10"), ["dan-primirja-rs", "lead", 0]);
    assert.deepEqual(on(only("dan-primirja-rs")), ["dan-primirja-rs", "day", 0]);
    assert.equal(on(only("dan-primirja-rs"), "2027-11-12"), null);
  });
});

describe("how far the plant has come", () => {
  // 0 dried, 1 stirring, 2 half open, 3 green, 4 green with the flower
  test("by phase and weather, a literal table (small hours, dawn, morning, afternoon, dusk, evening)", () => {
    const WANT = {
      rainy: [1, 2, 3, 4, 4, 4], "lightning-rainy": [1, 2, 3, 4, 4, 4],
      fog: [0, 1, 2, 4, 4, 4], cloudy: [0, 1, 2, 4, 4, 4], partlycloudy: [0, 1, 2, 4, 4, 4], exceptional: [0, 1, 2, 4, 4, 4],
      snowy: [0, 0, 1, 3, 4, 4], sunny: [0, 0, 0, 3, 4, 4],
    };
    for (const [family, condition] of Object.entries(FAMILIES)) assert.deepEqual(course({ family, condition }), WANT[condition], condition);
    assert.deepEqual(course({ family: "clear", condition: "clear-night" }), WANT.sunny);
    assert.deepEqual(course({ family: "partly", condition: "windy" }), WANT.sunny, "dry wind holds it as sun does");
    assert.deepEqual(course({ family: "partly", condition: "windy-variant" }), WANT.sunny);
    assert.deepEqual(course({ family: "clear", condition: "sunny", band: "freezing" }), WANT.snowy, "a dry frost holds it as snow does");
    assert.deepEqual(course({ family: "rain", condition: "rainy", band: "freezing" }), WANT.rainy);
    assert.deepEqual(course({ family: "storm", condition: "lightning" }), WANT.rainy, "the card's sky rains in every storm");
  });
  test("it never goes back within a day of one weather, and every weather ends green, also where no dusk or night comes (a polar day) or no day (a polar night)", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) {
      const c = course({ family, condition, band });
      for (let i = 1; i < c.length; i++) assert.ok(c[i] >= c[i - 1], `${condition} ${band} ${c}`);
      assert.ok(c[3] >= 3, `${condition} ${band}: green by the afternoon, a polar day's last phase`);
      assert.equal(c[4], 4, `${condition} ${band}: dusk`);
      assert.equal(c[5], 4, `${condition} ${band}: evening`);
    }
  });
  test("the water: rain, fog, melting, a passing cloud or dew, by the weather and the time", () => {
    const w = (o) => CELLS.map((_, i) => I.plan(at(i, o)).water);
    assert.deepEqual(w({ family: "rain", condition: "rainy" }), Array(6).fill("rain"));
    assert.deepEqual(w({ family: "fog", condition: "fog" }), Array(6).fill("mist"));
    assert.deepEqual(w({ family: "snow", condition: "snowy" }), ["none", "none", "melt", "melt", "melt", "melt"]);
    assert.deepEqual(w({ family: "cloudy", condition: "cloudy" }), ["none", "dew", "cloud", "cloud", "dew", "dew"]);
    assert.deepEqual(w({}), ["none", "dew", "none", "cloud", "dew", "dew"]);
  });
  test("rain and mist are seen all the while, also in a freezing fog; the water that stays beads the leaves", () => {
    const p = (o) => I.plan(at(2, o));
    assert.deepEqual([p({ family: "rain" }).falling, p({ family: "storm" }).falling, p({ family: "fog" }).falling, p({ family: "fog", band: "freezing" }).falling], ["rain", "rain", "mist", "mist"]);
    for (const family of ["clear", "partly", "cloudy", "snow", "exceptional"]) assert.equal(p({ family }).falling, null, family);
    assert.deepEqual([p({ family: "rain" }).beads, p({ family: "fog" }).beads, I.plan(at(4)).beads, I.plan(at(4, { band: "freezing" })).beads, p({}).beads], [true, true, true, false, false]);
  });
  test("snow and frost lie on it: snow under any snow sky, frost in a dry freeze", () => {
    assert.equal(I.plan(ctx({ family: "snow" })).cover, "snow");
    assert.equal(I.plan(ctx({ band: "freezing" })).cover, "frost");
    assert.equal(I.plan(ctx({ family: "rain", band: "freezing" })).cover, null);
    assert.equal(I.plan(ctx()).cover, null);
  });
  test("the 10th: always dried, unwatered; the badge from dawn to the evening, the plant alone in the small hours", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (let i = 0; i < 6; i++) {
      const p = I.plan(at(i, { family, condition, part: "lead" }));
      assert.equal(p.stage, 0);
      assert.equal(p.water, "none");
      assert.equal(p.falling, null);
      assert.equal(p.pin, i > 0, `${condition} ${i}`);
      assert.equal(p.scene, i > 0 ? "pin" : "ledge");
      assert.equal(p.pass, false);
    }
  });
  test("the 10th: once the badge was seen pinned on, the evening shows the plant alone; by day the door still opens", () => {
    const pins = CELLS.map((_, i) => I.plan(at(i, { part: "lead" }), { pinned: true }).pin);
    assert.deepEqual(pins, [false, true, true, true, true, false]);
    assert.equal(I.plan(at(5, { part: "lead" }), { pinned: true }).scene, "ledge");
  });
  test("the 11th: a scene for every phase; the person passes at dusk or in the evening, and only until the date has seen it", () => {
    const scenes = CELLS.map((_, i) => I.plan(at(i)).scene);
    assert.deepEqual(scenes, ["before", "dew", "water", "water", "green", "night"]);
    assert.deepEqual(CELLS.map((_, i) => I.plan(at(i)).pass), [false, false, false, false, true, true]);
    assert.ok(CELLS.every((_, i) => !I.plan(at(i), { passed: true }).pass), "once a date");
    assert.equal(I.plan(at(0, { rising: null, phase: "night" })).scene, "night", "an unknown sun at night: the evening");
  });
});

describe("the art", () => {
  const colours = (rows) => new Set(rows.join(""));
  const cells = (rows) => rows.flatMap((r, y) => [...r].map((c, x) => (c === "." ? null : [x, y, c])).filter(Boolean));
  const size = (rows) => { const at = cells(rows), xs = at.map((c) => c[0]), ys = at.map((c) => c[1]); return [Math.max(...xs) - Math.min(...xs) + 1, Math.max(...ys) - Math.min(...ys) + 1]; };
  test("the plant: a low, flat rosette at every stage, wider and wider; brown when dried, green when open; the flower last", () => {
    assert.equal(I.PLANT.length, 5);
    const W = I.PLANT.slice(0, 4).map(size);
    for (const [i, [w, t]] of W.entries()) assert.ok(w >= 2 * t, `stage ${i}: ${w} wide, ${t} tall`);
    for (let i = 1; i < 4; i++) assert.ok(W[i][0] > W[i - 1][0], `stage ${i} is wider: ${W.map((x) => x[0])}`);
    for (const ch of "GHD") assert.ok(!colours(I.PLANT[0]).has(ch), `no green on the dried plant (${ch})`);
    for (const ch of "BTM") assert.ok(!colours(I.PLANT[3]).has(ch), `no brown on the green one (${ch})`);
    for (let f = 0; f < 4; f++) assert.ok(!colours(I.PLANT[f]).has("p"), `no flower at stage ${f}`);
    assert.ok(colours(I.PLANT[4]).has("p"));
  });
  test("the rock: a broken ledge, wide and low, its top not level: it climbs at one end and falls away at the other, no even mound", () => {
    const [w, t] = size(I.ROCK), top = [...I.ROCK[0]].map((_, x) => I.ROCK.findIndex((r) => r[x] !== "."));
    assert.ok(w >= 4 * t, `${w} wide, ${t} tall`);
    assert.ok(new Set(top).size >= 5, `the heights along its top: ${top}`);
    assert.ok(Math.min(...top.slice(0, 10)) + 5 <= Math.min(...top.slice(-6)), `one end higher: ${top}`);
  });
  test("the person: the whole badge on every frame, in the hand, raised, at the lapel, and pinned where the hand put it", () => {
    assert.equal(I.PERSON.length, 9);
    for (const [i, f] of I.PERSON.entries()) assert.equal(cells(f).filter((c) => "pP".includes(c[2])).length, 5, `frame ${i}`);
    const top = (i) => I.PERSON[i].findIndex((r) => r.includes("p"));
    assert.ok(top(I.F.hold) > top(I.F.raise), "lifted out of the hand's rest");
    for (const i of [0, 1, 2, 3, I.F.stand, I.F.look]) assert.equal(top(i), top(I.F.pin), `frame ${i}: on the lapel`);
  });
  test("the doorway: the front door of a house (tiles, plaster, a wooden frame, a lit hall), wider than the person by half, nothing black in it", () => {
    const c = colours(I.HOUSE);
    for (const ch of "EWLIA") assert.ok(c.has(ch), ch);
    assert.ok(!c.has("k"));
    assert.ok(size(I.HOUSE)[0] >= 1.5 * size(I.PERSON[I.F.stand])[0]);
  });
});
