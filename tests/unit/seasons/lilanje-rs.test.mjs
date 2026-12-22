// Lilanje: its dates, the scene of every part and phase, how weather changes
// the line, and the rules the pictures keep (the flame at the stick's end,
// forward of and above the head; steady flame frames).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "lilanje-rs";
const S = T.season(ID), I = S.internals;
const { ART, LL_PAL, LILA, LILA_FR, HEAD, GRIP, HUB, KIDS, SMALL, kidFrames, handOf, FIRE, FIRE_FRAMES, PEN, lineOf, sceneOf, plan } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const base = { family: "clear", band: "warm", condition: "sunny", rising: null, wet: 0, daysToDay: 0, daysFromDay: 0 };
const ctx = (part, phase, o = {}) => ({ ...base, part, phase, ...o });
const scene = (part, phase, o) => sceneOf(ctx(part, phase, o));
const count = (rows, chars) => [...rows.join("")].filter((c) => chars.includes(c)).length;

describe("lilanje-rs on the calendar", () => {
  test("9 and 10 July lead, 11 the day, 12 after in 2027–2031; nothing on 8 or 13", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 7, 8), null);
      assert.deepEqual(beat(y, 7, 9), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 7, 10), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 7, 11), [ID, "day", 0]);
      assert.deepEqual(beat(y, 7, 12), [ID, "after", 0]);
      assert.equal(beat(y, 7, 13), null);
    }
  });
  test("a regional Serbian show with its other names; the day keeps to dusk and night", () => {
    assert.equal(S.name, "Lilanje");
    assert.deepEqual(S.aka, ["Лилање", "Petrovdanske lile"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Western Serbia"]);
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
  });
  test("through the card: on its dates when switched on, never when switched off", () => {
    const resolve = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(resolve("2027-07-09"), [ID, "lead"]);
    assert.deepEqual(resolve("2027-07-11"), [ID, "day"]);
    assert.deepEqual(resolve("2027-07-12"), [ID, "after"]);
    assert.equal(resolve("2027-07-11", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("lilanje-rs: the story", () => {
  test("lead: the stall is set up, lilas are bought, carried home; a quiet night", () => {
    assert.deepEqual([["night", { rising: true }], ["dawn"], ["morning"], ["afternoon"], ["dusk"], ["night", { rising: false }]].map(([ph, o]) => scene("lead", ph, o)),
      ["rest", "setup", "buy", "buy", "buy", "home"]);
    assert.equal(plan(ctx("lead", "morning", { daysToDay: 2 })).bundles, 2);
    assert.equal(plan(ctx("lead", "morning", { daysToDay: 1 })).bundles, 1);
  });
  test("the day: the line at dusk, the fire in the evening, unlit lilas before the eve", () => {
    assert.equal(scene("day", "dusk"), "run");
    assert.equal(scene("day", "night", { rising: false }), "fire");
    assert.equal(scene("day", "night", { rising: null }), "fire");
    assert.equal(scene("day", "night", { rising: true }), "ready");
  });
  test("after: kept-back lilas at dusk only, burnt sticks at every other time", () => {
    assert.equal(scene("after", "dusk"), "again");
    for (const ph of ["night", "dawn", "morning", "afternoon"]) assert.equal(scene("after", ph), "sticks", ph);
    assert.ok([1, 2].includes(plan(ctx("after", "dusk")).kids));
  });
  test("a longer line on a wider screen, the youngest always last", () => {
    assert.deepEqual([390, 800, 1280].map((w) => plan(ctx("day", "dusk"), w).kids), [3, 4, 5]);
    for (const n of [2, 3, 4, 5]) { const l = lineOf(n); assert.equal(l.length, n); assert.ok(l[n - 1] in SMALL); assert.ok(l.slice(0, -1).every((w) => w in KIDS)); }
  });
  test("weather: rain and snow shorten the line and bring a porch; wind lifts the sticks; still heat lifts the smoke", () => {
    const at = (o) => plan(ctx("day", "dusk", o));
    for (const family of ["rain", "storm", "snow"]) { const p = at({ family }); assert.deepEqual([p.kids, p.porch, p.hiss, p.pen], [2, true, true, false], family); }
    assert.equal(at({ family: "exceptional" }).kids, 2);
    const windy = at({ condition: "windy", family: "partly" });
    assert.deepEqual([windy.arm, windy.flame], ["top", "wind"]);
    assert.deepEqual([at({ band: "hot" }).smoke, at({ band: "hot", condition: "windy" }).smoke, at({}).smoke], [true, false, false]);
  });
  test("every part, phase, family and band plans a scene", () => {
    for (const part of ["lead", "day", "after"]) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"])
      for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"])
        for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) assert.equal(typeof plan(ctx(part, phase, { family, band })).scene, "string");
  });
});

describe("lilanje-rs: the pictures", () => {
  test("every sprite is rectangular and uses the palette", () => {
    for (const [name, art] of Object.entries(ART)) for (const f of art.frames) {
      assert.equal(f.length, art.frames[0].length, name);
      for (const row of f) {
        assert.equal(row.length, art.frames[0][0].length, name);
        for (const ch of new Set(row)) assert.ok(ch === "." || ch === "o" || LL_PAL[ch], `${name}: ${ch}`);
      }
    }
  });
  test("the lila's head is four rings with open middles, the same after a quarter turn", () => {
    assert.equal(HEAD.length, 15);
    assert.deepEqual(HEAD.map((r, y) => [...r].map((_, x) => (HEAD[14 - x][y] === "." ? "." : "#")).join("")), HEAD.map((r) => r.replace(/[^.]/g, "#")));
    for (const [x, y] of [[8, 3], [11, 8], [6, 11], [3, 6]]) assert.equal(HEAD[y][x], ".", `open inside a ring at ${x},${y}`);
  });
  test("an unlit or burnt lila has no flame; burning frames come in pairs of the same size", () => {
    for (const i of [LILA_FR.off, LILA_FR.burnt]) assert.equal(count(LILA[i], "EF"), 0);
    for (const i of [LILA_FR.lit, LILA_FR.wind, LILA_FR.low]) assert.ok(Math.abs(count(LILA[i], "EFO") - count(LILA[i + 1], "EFO")) <= 4, `frames ${i}, ${i + 1}`);
    assert.ok(count(LILA[LILA_FR.low], "EFO") < count(LILA[LILA_FR.lit], "EFO"));
  });
  test("a raised lila keeps flame and head ahead of the child's face, for every child and arm", () => {
    const flameRows = [LILA_FR.lit, LILA_FR.wind, LILA_FR.low].flatMap((i) => [LILA[i], LILA[i + 1]]);
    for (const [who, small] of [...Object.keys(KIDS).map((k) => [k, false]), ...Object.keys(SMALL).map((k) => [k, true])]) for (const arm of ["high", "top"]) {
      const body = kidFrames(arm, small)[6], right = Math.max(...body.slice(0, 6).flatMap((r) => [...r].map((c, x) => (c === "." ? -1 : x))));
      const [hx] = handOf(arm, small), x0 = hx + 1 - GRIP[0];
      for (const f of flameRows) {
        const left = Math.min(...f.flatMap((r) => [...r].map((c, x) => ("EFO".includes(c) ? x : 99))));
        assert.ok(x0 + left > right + 1 + 2, `${who} ${arm}: the flame starts clear ahead of the head`);
      }
      assert.ok(HUB[1] < GRIP[1] - 10, "the head is well above the hand");
    }
  });
  test("the crossroads fire: two shapes of one blaze, then embers; the cows wear wreaths", () => {
    const [a, b] = FIRE;
    assert.equal(count(a, "EF"), count(b, "EF"));
    assert.ok(count(FIRE[FIRE_FRAMES.embers], "EF") > 0 && count(FIRE[FIRE_FRAMES.embers], "EF") < count(a, "EF") / 3);
    for (const c of ["r", "y", "G"]) assert.ok(count(PEN[0], c) > 0, `wreath colour ${c}`);
  });
});
