// Flama del Canigó: its dates (two days before 23 June, 23 and 24 June), a
// scene for every part and phase, the weather's choices, and the art: the
// ring never over the fire, no red, the path on the mountain.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "flamme-du-canigou-fr";
const S = T.season(ID), I = S.internals;
const { ART, FC_PAL, PATH, FIRE_Y, FIRES, topAt, plan } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const base = { family: "clear", band: "mild", condition: "sunny", rising: null, temperature: 20 };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk", "night"];
const day = (part, o) => PHASES.map((phase, i) => plan({ ...base, part, phase, rising: i === 0, dayIndex: 0, daysToDay: 0, ...o }).scene);

describe(`${ID} on the calendar`, () => {
  test("21 and 22 June lead, 23 and 24 June are the day, 2027-2031; nothing on 20 or 25", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 20), null);
      assert.deepEqual(beat(y, 6, 21), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 6, 22), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 6, 23), [ID, "day", 0]);
      assert.deepEqual(beat(y, 6, 24), [ID, "day", 1]);
      assert.equal(beat(y, 6, 25), null);
    }
  });
  test("a regional French show under its Catalan name, switched by its id", () => {
    assert.equal(S.name, "Flama del Canigó");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Occitanie"]);
    assert.ok(S.aka.includes("Flamme du Canigou"));
    const b = T.seasonFor(card({ ...only(ID), preview: { date: "2028-06-23" } }));
    assert.deepEqual(b && [b.id, b.part], [ID, "day"]);
    assert.equal(T.seasonFor(card({ seasons: { ...only(ID).seasons, [ID]: false }, preview: { date: "2028-06-23" } })), null);
  });
});

describe(`${ID}: the story`, () => {
  test("every part and phase has its scene, the small hours included", () => {
    assert.deepEqual(day("lead", { daysToDay: 2 }), ["heap", "climb", "climb", "climb", "heap", "heap"]);
    assert.deepEqual(day("lead", { daysToDay: 1 }), ["window", "send", "send", "send", "summit", "summit"]);
    assert.deepEqual(day("day", { dayIndex: 0 }), ["summit", "light", "relay", "relay", "tower", "bonfire"]);
    assert.deepEqual(day("day", { dayIndex: 1 }), ["embers", "herbs", "herbs", "home", "home", "window"]);
  });
  test("the flame comes through every weather: a cape, a cupped hand, a small late fire", () => {
    const p = (o) => plan({ ...base, part: "day", phase: "night", dayIndex: 0, ...o });
    const dry = p({}), rain = p({ family: "rain", condition: "rainy" }), windy = p({ condition: "windy" });
    assert.deepEqual([dry.cape, dry.shield, dry.small, dry.late], [false, false, false, 0]);
    assert.deepEqual([rain.cape, rain.shield, rain.small], [true, true, true]);
    assert.ok(rain.late > 0);
    assert.deepEqual([windy.cape, windy.shield], [false, true]);
    assert.equal(p({ family: "fog" }).mist, true);
    assert.equal(p({ family: "snow" }).snow, true);
    assert.equal(p({ band: "hot" }).shimmer, true);
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) assert.equal(p({ family }).scene, "bonfire");
  });
});

describe(`${ID}: the art`, () => {
  const rows = (name) => ART[name].frames;
  test("every frame is rectangular and every colour is in the palette", () => {
    for (const [name, a] of Object.entries(ART)) {
      const pal = a.pal || {};
      for (const f of a.frames) for (const r of f) {
        assert.equal(r.length, a.frames[0][0].length, name);
        for (const ch of r) assert.ok(ch === "." || pal[ch] || FC_PAL[ch], `${name}: ${ch}`);
      }
    }
  });
  test("no red anywhere, so no red and yellow stripes", () => {
    for (const [name, a] of Object.entries(ART)) assert.ok(!a.frames.some((f) => f.some((r) => /[rd]/.test(r))), name);
  });
  test("no dancer and no hand is ever over the fire", () => {
    for (const key of ["ring", "ringSnow"]) {
      const top = FIRE_Y - 14, left = (rows(key)[0][0].length - rows("fire")[0][0].length) / 2;
      for (const dancers of rows(key)) for (const fire of FIRES) fire.forEach((r, y) => [...r].forEach((ch, x) => {
        if (ch !== ".") assert.equal(dancers[y + top][x + left], ".", `${key} at ${x},${y}`);
      }));
    }
  });
  test("the fire's states: laid without flame, flames, a smaller wet fire, embers", () => {
    const lit = (f) => f.join("").replace(/[^EF]/g, "").length;
    assert.equal(lit(FIRES[0]), 0);
    assert.ok(lit(FIRES[1]) > lit(FIRES[3]) && lit(FIRES[3]) > 0);
    assert.ok(lit(FIRES[5]) > 0);
  });
  test("the path climbs from the foot to the summit, on the mountain", () => {
    assert.equal(PATH[0][1], 45);
    assert.ok(PATH.every(([x, y]) => y >= topAt(x)), "every point on the mountain");
    assert.ok(PATH.every((p, i) => !i || p[1] < PATH[i - 1][1]), "always up");
  });
  test("the lantern holds a flame, and the bundles carry ribbons of mixed plain colours", () => {
    assert.ok(rows("lantern")[0].join("").includes("F"));
    const ribbons = rows("bundle").map((f) => [...new Set(f.join(""))].find((c) => "unteqp".includes(c)));
    assert.ok(new Set(ribbons).size >= 4);
  });
});
