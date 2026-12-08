// Hanukkah (United States): 25 Kislev for eight days with the eve before
// it; the lamp's form (eight lights in one row, the helper candle raised and
// set apart), how many lights each night (one on the eve, k + 2 on main day
// k, none new on the eighth day), lit only at nightfall and set from the
// right, newest first; one scene per part, day and time of day; the date's
// memory (set, lit) and the customs of the evenings; every weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "hanukkah-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const count = (cand, s) => cand.filter((c) => c === s).length;
// the research's sample dates (the first day; the eve is the day before)
const SAMPLES = { 2027: [12, 25], 2028: [12, 13], 2029: [12, 2], 2030: [12, 21], 2031: [12, 10] };
// every part and day: [label, extra]
const DAYS = [["eve", { part: "lead", dayIndex: 0 }], ...Array.from({ length: 8 }, (_, k) => [`day ${k}`, { part: "day", dayIndex: k }])];

describe("Hanukkah on the calendar", () => {
  test("2027 to 2031: the eve, then eight days from 25 Kislev, as the research's sample dates; no afterglow", () => {
    for (const [y, [m, d]] of Object.entries(SAMPLES)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.equal(at(-2), null, `${y}`);
      assert.deepEqual(at(-1), [ID, "lead", 0], `${y}: the eve`);
      for (let k = 0; k < 8; k++) assert.deepEqual(at(k), [ID, "day", k], `${y}: day ${k}`);
      assert.equal(at(8), null, `${y}: nothing after`);
    }
    assert.deepEqual(beat(2027, 12, 24), [ID, "lead", 0]);
    assert.deepEqual(beat(2028, 1, 1), [ID, "day", 7], "2027 runs into the new year");
  });
  test("the facts: the Hebrew rule, lead 1 and after 0, the United States, Jewish communities (a regional holiday), 0.3.0", () => {
    assert.deepEqual(S.date.how, ["hebrew", 9, 25, 8]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Jewish communities"]);
    assert.equal(S.since, "0.3.0");
    assert.equal(S.name, "Hanukkah");
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the eve and a day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:lead`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "lead"]);
    const d = T.seasonFor(card({ seasonal_preview: `${ID}:day:3`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([d.id, d.part, d.dayIndex], [ID, "day", 3]);
  });
});

describe("the lamp", () => {
  const L = I.lamp(), cups = L[I.CUPS];
  test("eight cups in one row at one height, the helper's cup raised in the middle and set apart", () => {
    assert.equal(I.LIGHTS.length, 8);
    for (const x of I.LIGHTS) assert.equal(cups[x], "3", `a cup at ${x}`);
    const gaps = I.LIGHTS.slice(1).map((x, i) => x - I.LIGHTS[i]);
    assert.deepEqual(gaps, [3, 3, 3, 8, 3, 3, 3], "evenly spaced, with a wider gap round the helper");
    assert.ok(I.HELPER > I.LIGHTS[3] + 3 && I.HELPER < I.LIGHTS[4] - 3, "the helper set apart from its neighbours");
    assert.equal(L[0][I.HELPER], "3", "the helper's cup on the top row");
    assert.ok(I.CUPS >= 3, "raised above the eight");
    assert.equal(L[0].replace(/\./g, "").length, 3, "nothing else up there");
  });
  test("each cup on a post of its own over the bar, apart from the next (an empty lamp reads as a lamp, not a beam on a stand)", () => {
    const posts = [...L[I.CUPS + 1]].map((ch, x) => (ch !== "." ? x : -1)).filter((x) => x >= 0);
    assert.deepEqual(posts, [...I.LIGHTS, I.HELPER].sort((a, b) => a - b), "a post under each cup, and the stem");
    for (const x of I.LIGHTS) assert.equal(cups[x - 1] + cups[x + 1], "..", `the cup at ${x} stands apart`);
  });
  test("candles: new, lit (a flame over the wick) and burned down; the flame is one still picture", () => {
    assert.deepEqual(I.CANDLE.map((f) => f.map((r) => r[0]).join("")), ["..kccc", "qfkccc", "....kc"]);
    assert.ok(I.CANDLE.every((f) => f.every((r) => r[1] === ".")), "one pixel wide");
  });
  test("the dreidel shows no letters: four colours of wood only", () => {
    for (const f of I.DREIDEL) assert.match(f.join(""), /^[.MNO]+$/);
  });
});

describe("the lights by night", () => {
  test("tonight's lights: the eve 1, main day k (0-6) k + 2, the eighth day none; last night's the one before", () => {
    assert.deepEqual(DAYS.map(([, e]) => I.nights(ctx(e))), [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 0]]);
  });
  test("set from the right, each new one to the left of the last; lit newest first", () => {
    assert.equal(I.FIRST_RIGHT, true);
    assert.deepEqual(I.row(1, I.NEW), [0, 0, 0, 0, 0, 0, 0, 1]);
    assert.deepEqual(I.row(3, I.LIT), [0, 0, 0, 0, 0, 2, 2, 2]);
    assert.deepEqual(I.litOrder(3), [5, 6, 7]);
    assert.deepEqual(I.litOrder(8), [0, 1, 2, 3, 4, 5, 6, 7]);
  });
  test("one scene for each part, day and time of day", () => {
    const want = { eve: ["quiet", "ready", "ready", "ready", "first", "first"], "day 7": ["quiet", "last", "last", "last", "over", "over"] };
    for (const [label, e] of DAYS) assert.deepEqual(cells(e).map((c) => I.plan(c).scene), want[label] || ["quiet", "set", "set", "set", "light", "light"], label);
    assert.deepEqual(Object.keys(I.SCENES).sort(), ["first", "last", "light", "over", "quiet", "ready", "set"]);
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "light", "an unknown rising at night is the evening");
  });
  test("lit only in the evening, and only as many as the night says; by day and in the small hours nothing burns", () => {
    for (const [label, e] of DAYS) {
      const [last, tonight] = I.nights(ctx(e));
      for (const c of cells(e)) {
        const p = I.plan(c), eve = c.phase === "dusk" || (c.phase === "night" && !c.rising);
        const q = I.plan(c, { set: true, lit: true });
        if (!eve) {
          assert.equal(count(p.cand, I.LIT) + count(q.cand, I.LIT), 0, `${label} ${c.phase}: nothing lit`);
          assert.notEqual(q.helper, I.LIT);
          assert.equal(p.light, false);
        } else if (tonight) {
          assert.equal(p.light, true, `${label} ${c.phase}: the lighting`);
          assert.equal(count(p.cand, I.NEW), tonight, `${label}: ${tonight} candles waiting`);
          assert.equal(count(q.cand, I.LIT), tonight, `${label}: ${tonight} lit`);
          assert.equal(q.helper, I.LIT, "the helper burns with them");
          assert.equal(q.light, false, "lit once a date");
        } else {
          assert.equal(p.light, false, "the eighth day: nothing new at nightfall");
          assert.equal(count(q.cand, I.LIT) + count(q.cand, I.NEW), 0);
          assert.equal(q.helper, I.NONE);
        }
        if (c.phase === "night" && c.rising) {
          assert.equal(count(p.cand, I.STUB), last, `${label}: last night's ${last} burned down`);
          assert.equal(p.lamp, label !== "eve", "before the eve the sill is bare");
        }
      }
    }
  });
  test("by day tonight's candles are set (the count grows even where no night comes), and stay set", () => {
    for (const [label, e] of DAYS) {
      const [, tonight] = I.nights(ctx(e)), c = ctx({ ...e, phase: "afternoon" }), p = I.plan(c), q = I.plan(c, { set: true });
      if (!tonight) { assert.equal(p.place, false, label); continue; }
      assert.equal(p.place, true);
      assert.equal(count(p.cand, I.NEW), 0, "the holders empty before");
      assert.deepEqual([q.place, count(q.cand, I.NEW), q.helper], [false, tonight, I.NEW], `${label}: ${tonight} set`);
    }
    assert.equal(I.plan(ctx({ part: "lead", phase: "morning", rising: true })).lamp, false, "the eve: the lamp comes to the sill");
  });
  test("the four kinds of day all tell the night's lights", () => {
    const e = { part: "day", dayIndex: 2 }, at = (phase, rising, st) => I.plan(ctx({ ...e, phase, rising }), st);
    // a night only, morning and afternoon only, night-dawn-dusk-night, dawn to dusk
    assert.equal(at("night", false).light, true, "night only: lit in the evening");
    assert.equal(at("morning", true).place, true, "no night: tonight's candles are set by day");
    assert.equal(count(at("afternoon", false, { set: true }).cand, I.NEW), 4, "and four stand there, unlit");
    assert.equal(at("dusk", false).light, true, "a dusk: lit at dusk");
  });
  test("the customs of the evening once lit, in turn; the eve has the passer-by only", () => {
    const e = ctx({ phase: "night", rising: false, dayIndex: 1 });
    assert.deepEqual([0, 1, 2, 3].map((n) => I.plan(e, { lit: true, n }).custom), ["dreidel", "latkes", "gift", "dreidel"]);
    assert.equal(I.plan(ctx({ part: "lead", phase: "dusk" }), { lit: true }).custom, null);
    assert.equal(I.plan(e).custom, null, "the lighting first");
  });
  test("the panes follow the light outside; the latkes steam below the warm band", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).panes), [2, 1, 0, 0, 1, 2]);
    assert.deepEqual(BANDS.map((band) => I.steams({ band })), [true, true, true, true, false, false]);
  });
  test("every weather, band, part, day and time of day has a plan for a written scene", () => {
    for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [, e] of DAYS) for (const c of cells({ ...e, family: f, condition, band })) {
      for (const st of [{}, { set: true }, { lit: true, n: 2 }]) {
        const p = I.plan(c, st);
        assert.ok(I.SCENES[p.scene]);
        assert.equal(p.cand.length, 8);
      }
    }
  });
});

describe("the art", () => {
  test("people: every frame of a sheet the same size; the parent and the passer-by 12 × 18, the child 10 × 14", () => {
    for (const [k, w, h] of [["parent", 12, 18], ["passer", 12, 18], ["kid", 10, 14]]) {
      for (const f of I.PEOPLE[k]) { assert.equal(f.length, h, k); for (const r of f) assert.equal(r.length, w, k); }
    }
    assert.equal(I.PEOPLE.kid.length, 10);
    assert.equal(I.PEOPLE.parent.length, 9);
  });
  test("the house front: three lights outside, the lamp inside the panes", () => {
    const f = I.house(0);
    assert.equal(f.length, 29);
    assert.ok(f.every((r) => r.length === 45));
    assert.ok(I.LAMP_AT[0] >= 5 && I.LAMP_AT[0] + 28 <= 39, "within the panes");
    assert.ok(I.LAMP_AT[1] - 6 >= 3, "the helper's flame under the top of the window");
  });
  test("every colour of the art is in its palette", () => {
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(a.pal[ch], `${k}: ${ch}`);
  });
});
