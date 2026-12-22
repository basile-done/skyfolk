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
      snowy: [0, 0, 1, 3, 4, 4], sunny: [0, 0, 0, 2, 4, 4],
    };
    for (const [family, condition] of Object.entries(FAMILIES)) assert.deepEqual(course({ family, condition }), WANT[condition], condition);
    assert.deepEqual(course({ family: "clear", condition: "clear-night" }), WANT.sunny);
    assert.deepEqual(course({ family: "cloudy", condition: "windy-variant" }), WANT.sunny, "dry wind holds it as sun does");
    assert.deepEqual(course({ family: "clear", condition: "sunny", band: "freezing" }), WANT.snowy, "a dry frost holds it as snow does");
    assert.deepEqual(course({ family: "rain", condition: "rainy", band: "freezing" }), WANT.rainy);
  });
  test("it never goes back within a day of one weather, and every weather ends green, also where no dusk or night comes", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) {
      const c = course({ family, condition, band });
      for (let i = 1; i < c.length; i++) assert.ok(c[i] >= c[i - 1], `${condition} ${band} ${c}`);
      assert.ok(c[3] >= 2, `${condition} ${band}: greening by the afternoon (a polar day)`);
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
  test("snow and frost lie on it: snow under any snow sky, frost in a dry freeze", () => {
    assert.equal(I.plan(ctx({ family: "snow" })).cover, "snow");
    assert.equal(I.plan(ctx({ band: "freezing" })).cover, "frost");
    assert.equal(I.plan(ctx({ family: "rain", band: "freezing" })).cover, null);
    assert.equal(I.plan(ctx()).cover, null);
  });
  test("the 10th: always dried, unwatered; the badge pinned by day, the plant alone at night", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (let i = 0; i < 6; i++) {
      const p = I.plan(at(i, { family, condition, part: "lead" }));
      assert.equal(p.stage, 0);
      assert.equal(p.water, "none");
      const night = CELLS[i][0] === "night";
      assert.equal(p.pin, !night, `${condition} ${i}`);
      assert.equal(p.scene, night ? "ledge" : "pin");
      assert.equal(p.pass, false);
    }
  });
  test("the 11th: a scene for every phase; the person passes at dusk only", () => {
    const scenes = CELLS.map((_, i) => I.plan(at(i)).scene);
    assert.deepEqual(scenes, ["before", "dew", "water", "water", "green", "night"]);
    assert.deepEqual(CELLS.map((_, i) => I.plan(at(i)).pass), [false, false, false, false, true, false]);
    assert.equal(I.plan(at(0, { rising: null, phase: "night" })).scene, "night", "an unknown sun at night: the evening");
  });
});

describe("the art", () => {
  const colours = (rows) => new Set(rows.join(""));
  test("the plant: five stages of one size; brown and narrow when dried, wide and green when open; the flower last", () => {
    assert.equal(I.PLANT.length, 5);
    for (const f of I.PLANT) { assert.equal(f.length, 24); for (const r of f) assert.equal(r.length, 36); }
    const width = (f) => { const xs = f.slice(0, 16).flatMap((r) => [...r].map((c, x) => (c === "." ? null : x)).filter((x) => x != null)); return Math.max(...xs) - Math.min(...xs) + 1; };
    assert.ok(width(I.PLANT[0]) * 1.7 < width(I.PLANT[3]), "the dried tuft is far narrower than the open rosette");
    for (const ch of "GHD") assert.ok(!colours(I.PLANT[0]).has(ch), `no green on the dried plant (${ch})`);
    for (const ch of "BTM") assert.ok(!colours(I.PLANT[3]).has(ch), `no brown on the green one (${ch})`);
    for (let f = 0; f < 4; f++) assert.ok(!colours(I.PLANT[f]).has("p"), `no flower at stage ${f}`);
    assert.ok(colours(I.PLANT[4]).has("p"));
  });
  test("the person: the badge is on every frame, in the hand before it is on the lapel, and never dropped", () => {
    assert.equal(I.PERSON.length, 10);
    for (const [i, f] of I.PERSON.entries()) {
      const at = f.flatMap((r, y) => [...r].map((c, x) => (c === "p" || c === "P" ? [x, y] : null)).filter(Boolean));
      assert.equal(at.length, 5, `frame ${i}: the whole flower`);
      assert.ok(Math.max(...at.map((p) => p[1])) < 16, `frame ${i}: no lower than the hand`);
    }
    const top = (i) => I.PERSON[i].findIndex((r) => r.includes("p"));
    assert.ok(top(I.F.hold) > top(I.F.raise) && top(I.F.raise) > top(I.F.pin));
    assert.equal(top(I.F.pin), top(I.F.stand));
  });
  test("no cross on the doorway and no letters: stone, a door, a dark inside", () => {
    for (const ch of colours(I.DOORWAY)) assert.ok(".WwIEey".includes(ch), ch);
  });
});
