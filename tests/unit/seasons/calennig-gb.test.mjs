// Calennig: 1 January alone (2027 to 2031 and the days around), dawn and
// morning only, the scene of every time of day, the morning's turns (two
// calls, then home), the gift, the weather's plan, and the art: the calennig
// (a round red apple about the size of a child's head, hazelnuts proud of it, an upright green sprig, three
// splayed sticks), the bread and cheese the same way round in every hand, every face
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
  test("the food goes on to the second door and home, never to the first; it and the look back at dawn get room", () => {
    assert.deepEqual([0, 1, 2].map((since) => I.plan(ctx(), { since }).laden), [false, true, true]);
    assert.equal(I.plan(ctx({ phase: "dawn" }), { since: 1 }).laden, false);
    for (const p of [I.plan(ctx(), { since: 1 }), I.plan(ctx({ phase: "dawn" }))]) assert.equal(p.gaps[1], p.gaps[0]);
    assert.ok(I.plan(ctx()).gaps[1] < I.plan(ctx()).gaps[0]);
  });
  test("the weather: a shorter song in rain and wild weather, a quick step in wild weather, more room under umbrellas, a stirring sprig in wind", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) {
      const p = I.plan(ctx({ family, condition })), wild = family === "storm" || family === "exceptional", wet = family === "rain" || family === "storm";
      assert.equal(p.hurry, wild, family);
      assert.equal(p.song < I.plan(ctx()).song, wild || wet, family);
      assert.deepEqual(p.gaps, I.gapsOf(wet, false), family);
      assert.equal(p.snow, family === "snow", family);
      assert.equal(p.lit, family === "fog", family);
    }
    assert.equal(I.plan(ctx({ condition: "windy" })).sway, true);
    assert.equal(I.plan(ctx()).sway, false);
    assert.equal(I.plan(ctx({ phase: "dawn" })).lit, true);
  });
});

describe("the calennig", () => {
  const SPRIG = 5, BODY = 8, STICKS = 3;
  const xs = (row, set) => [...row].map((c, x) => (set.includes(c) ? x : -1)).filter((x) => x >= 0);
  test("a round red apple with a dip at its stalk, on three sticks that stand apart", () => {
    for (const f of I.CALENNIG) {
      assert.equal(f.length, SPRIG + BODY + STICKS);
      const apple = f.slice(SPRIG, SPRIG + BODY), wide = apple.map((r) => { const x = xs(r, "rdp"); return x.at(-1) - x[0] + 1; });
      assert.ok(Math.max(...wide) >= BODY && Math.max(...wide) <= BODY + 3, `about as wide as high: ${wide}`);
      const head = I.BODY.bearer[I.FR.stand].slice(0, 8);
      assert.ok(BODY <= head.length && Math.max(...wide) <= 10, "about the size of a child's head");
      assert.ok(wide[0] < Math.max(...wide) && wide.at(-1) < Math.max(...wide), `narrower at both ends: ${wide}`);
      assert.match(apple[0], /r\.*a\.*r/, "the stalk stands in a dip");
      assert.ok(apple.join("").includes("pp"), "a shine");
      // three separate runs on every row under the apple, the outer two splaying outward
      const sticks = f.slice(-STICKS);
      for (const row of sticks) assert.equal(row.match(/l+/g).length, 3, row);
      assert.ok(xs(sticks.at(-1), "l")[0] < xs(sticks[0], "l")[0] && xs(sticks.at(-1), "l").at(-1) > xs(sticks[0], "l").at(-1), "splayed");
    }
  });
  test("a few round hazelnuts, two of them past the apple's outline", () => {
    const apple = I.CALENNIG[0].slice(SPRIG, SPRIG + BODY);
    // count the nuts by their pale tops
    assert.equal(apple.join("|").match(/fj/g).length, 3);
    const past = (row, side) => { const nut = xs(row, "fjN"), red = xs(row, "rdp"); return nut.length && red.length && (side < 0 ? nut[0] < red[0] - 1 : nut.at(-1) > red.at(-1)); };
    assert.ok(apple.some((r) => past(r, -1)) && apple.some((r) => past(r, 1)), "they stand out on both sides");
  });
  test("the sprig is thin and upright, clear of the apple on a stalk", () => {
    for (const f of I.CALENNIG) {
      const green = f.map((r) => xs(r, "eg")), rows = green.filter((x) => x.length), all = green.flat();
      assert.ok(rows.length >= 4, "tall");
      assert.ok(Math.max(...all) - Math.min(...all) + 1 <= rows.length, "no wider than it is high");
      assert.equal(green.slice(SPRIG - 1).flat().length, 0, "no leaves on the fruit");
    }
  });
  test("the sprig is the only difference between its two frames", () => {
    assert.equal(I.CALENNIG.length, 2);
    assert.deepEqual(I.CALENNIG[0].slice(SPRIG), I.CALENNIG[1].slice(SPRIG));
    assert.notDeepEqual(I.CALENNIG[0].slice(0, SPRIG), I.CALENNIG[1].slice(0, SPRIG));
  });
});

describe("the figures and the house", () => {
  test("every child has four walk frames, a stand, a song, a reach, a jump, two steps and a song with the hands full", () => {
    assert.deepEqual(I.FR, { stand: 4, sing: 5, reach: 6, jump: 7, carry: 8, singLaden: 10 });
    for (const [n, frames] of Object.entries(I.BODY)) {
      assert.equal(frames.length, 11, n);
      assert.equal(new Set(frames.slice(0, 4).map((f) => f.join("|"))).size, 4, `${n}: four walk frames that differ`);
    }
    for (const frames of Object.values(I.ADULT)) { assert.equal(frames.length, 4); assert.notDeepEqual(frames[2], frames[3], "the waving hand moves"); }
  });
  test("every face is the project's one face: skin and a dark eye", () => {
    for (const [n, frames] of Object.entries(I.BODY)) for (const f of frames) assert.equal(f[5].slice(5, 10), "sssks", n);
    for (const [n, frames] of Object.entries(I.ADULT)) for (const f of frames) assert.equal(f[5].slice(5, 9), "ssks", n);
    assert.equal(I.ART.taker.pal.s, T.PAL.s);
  });
  test("a singing mouth is inside the face", () => {
    for (const [n, frames] of Object.entries(I.BODY)) {
      for (const f of [I.FR.sing, I.FR.singLaden]) assert.equal(frames[f][6].slice(5, 10), "ssMMs", n);
      assert.equal(frames[I.FR.stand][6].slice(5, 10), "sssss", n);
    }
  });
  test("the bread and cheese has a mirrored frame, for whoever faces left", () => {
    assert.equal(I.BREAD.length, 2);
    assert.deepEqual(I.BREAD[1], I.BREAD[0].map((r) => [...r].reverse().join("")));
  });
  test("a lamp hangs on the wall, over the window and beside the door", () => {
    assert.ok(I.LAMP.x - 1 > I.DOOR.x1 + 1 && I.LAMP.y + 2 < I.WINDOW.y);
    for (const f of I.HOUSE) assert.equal(f[I.LAMP.y - 1].slice(I.LAMP.x - 1, I.LAMP.x + 2), "OOO");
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
