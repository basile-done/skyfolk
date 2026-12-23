// Calennig: 1 January alone (2027 to 2031 and the days around), dawn and
// morning only, the scene of every time of day, the morning's turns (two
// calls, then home), the gift, the weather's plan, and the art: the calennig
// (a red apple, hazelnuts, a green sprig, three splayed sticks), every face
// the project's one face, four walk frames, a door the figures fit through.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "calennig-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });

describe("Calennig on the calendar", () => {
  test("1 January 2027 to 2031, and nothing on 31 December or 2 January", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y - 1, 12, 31), null, `${y}`);
      assert.deepEqual(beat(y, 1, 1), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 1, 2), null, `${y}`);
    }
  });
  test("the facts: fixed 1 Jan, no lead-up or afterglow, dawn and morning only; Wales, the uk calendar", () => {
    assert.deepEqual(S.date.how, ["fixed", 1, 1, 1, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["dawn", "morning"]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Wales"]);
    assert.equal(S.name, "Calennig");
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("dawn sets out, the morning goes round, and no other time of day has a scene", () => {
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk", "night"].map((phase) => I.sceneOf(ctx({ phase }))), ["setout", "round", null, null, null]);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: true })), null, "not the small hours");
  });
  test("in the morning: two calls, then home, then calls again", () => {
    assert.equal(I.CALLS_A_ROUND, 2);
    assert.deepEqual([0, 1, 2].map((since) => I.stepOf({ since })), ["call", "call", "home"]);
    assert.equal(I.plan(ctx(), {}).step, "call");
    assert.equal(I.plan(ctx(), { since: 2 }).step, "home");
    assert.equal(I.plan(ctx({ phase: "dawn" }), { since: 2 }).step, "setout", "dawn is the setting out, whatever was seen");
  });
  test("the gift: bread and cheese, then a coin, and so on", () => {
    assert.deepEqual([0, 1, 2, 3].map((calls) => I.plan(ctx(), { calls }).gift), ["bread", "coin", "bread", "coin"]);
  });
  test("the weather: a shorter song in rain and wild weather, a quick step in wild weather, more room under umbrellas, a stirring sprig in wind", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) {
      const p = I.plan(ctx({ family, condition })), wild = family === "storm" || family === "exceptional", wet = family === "rain" || family === "storm";
      assert.equal(p.hurry, wild, family);
      assert.equal(p.song < I.plan(ctx()).song, wild || wet, family);
      assert.deepEqual(p.gaps, I.gapsOf(wet), family);
      assert.equal(p.snow, family === "snow", family);
      assert.equal(p.lit, family === "fog", family);
    }
    assert.equal(I.plan(ctx({ condition: "windy" })).sway, true);
    assert.equal(I.plan(ctx()).sway, false);
    assert.equal(I.plan(ctx({ phase: "dawn" })).lit, true);
  });
});

describe("the calennig", () => {
  test("a green sprig, a red apple with hazelnuts, on three sticks that stand apart", () => {
    for (const f of I.CALENNIG) {
      assert.match(f.slice(0, 4).join(""), /g/);
      const apple = f.slice(4, 12).join("");
      assert.ok(apple.split("r").length - 1 > 40, "red");
      assert.ok(apple.split("l").length - 1 >= 6 && apple.split("b").length - 1 >= 6, "hazelnuts");
      // the three sticks: three separate runs on the lowest rows, the outer two splaying outward
      for (const row of f.slice(-3)) assert.equal(row.match(/l+/g).length, 3, row);
      assert.ok(f.at(-1).indexOf("l") < f.at(-6).indexOf("l") && f.at(-1).lastIndexOf("l") > f.at(-6).lastIndexOf("l"), "splayed");
    }
  });
  test("the sprig is the only difference between its two frames", () => {
    assert.equal(I.CALENNIG.length, 2);
    assert.deepEqual(I.CALENNIG[0].slice(4), I.CALENNIG[1].slice(4));
    assert.notDeepEqual(I.CALENNIG[0].slice(0, 4), I.CALENNIG[1].slice(0, 4));
  });
});

describe("the figures and the house", () => {
  test("every child has four walk frames, a stand, a song, a reach and a jump", () => {
    assert.deepEqual(I.FR, { stand: 4, sing: 5, reach: 6, jump: 7 });
    for (const [n, frames] of Object.entries(I.BODY)) {
      assert.equal(frames.length, 8, n);
      assert.equal(new Set(frames.slice(0, 4).map((f) => f.join("|"))).size, 4, `${n}: four walk frames that differ`);
    }
    for (const frames of Object.values(I.ADULT)) assert.equal(frames.length, 3);
  });
  test("every face is the project's one face: skin and a dark eye", () => {
    for (const [n, frames] of Object.entries(I.BODY)) for (const f of frames) assert.equal(f[5].slice(5, 10), "sssks", n);
    for (const [n, frames] of Object.entries(I.ADULT)) for (const f of frames) assert.equal(f[5].slice(5, 9), "ssks", n);
    assert.equal(I.ART.taker.pal.s, T.PAL.s);
  });
  test("a child and a grown-up fit through the door", () => {
    const high = I.DOOR.y1 - I.DOOR.y0 + 1, wide = I.DOOR.x1 - I.DOOR.x0 + 1;
    for (const f of [...Object.values(I.BODY).flat(), ...Object.values(I.ADULT).flat()]) assert.ok(f.length <= high, `${f.length} in ${high}`);
    const body = (f) => { const xs = f.slice(0, 9).flatMap((r) => [...r].map((c, x) => (c === "." ? -1 : x)).filter((x) => x >= 0)); return Math.max(...xs) - Math.min(...xs) + 1; };
    assert.ok(Object.values(I.BODY).every((fr) => body(fr[4]) <= wide));
    assert.equal(I.HOUSE.length, 2);
    assert.notDeepEqual(I.HOUSE[0], I.HOUSE[1]);
  });
});
