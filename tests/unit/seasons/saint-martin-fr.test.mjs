// La Saint-Martin: the day before (9 November) and the day (10 November), no
// afterglow and nothing on the 11th; the scene of every part and time of day,
// the plan in every weather, and the sprite rules (the beet lantern, the
// donkey, the bun; no saint, no paper lantern, no horse or goose).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "saint-martin-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "cool", phase: "dusk", rising: false, dark: false, ...extra });
// the six cells: small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("La Saint-Martin on the calendar", () => {
  test("2027 to 2031: 9 Nov the day before, 10 Nov the day; nothing on 8 or 11 Nov", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 8), null, `${y}`);
      assert.deepEqual(beat(y, 11, 9), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 11, 10), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 11, 11), null, `${y}`);
    }
  });
  test("the facts: fixed 10 Nov, one day before, none after; France, Hauts-de-France, snow caps", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 11, 10]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Hauts-de-France"]);
    assert.equal(S.name, "La Saint-Martin");
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks both parts", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part]; };
    for (const p of ["lead", "day"]) assert.deepEqual(pick(`${ID}:${p}`), [ID, p]);
  });
});

describe("the scenes", () => {
  test("the day before: beets, carving by day, the windowsill after dark", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx("lead", { phase, rising }))), ["beets", "carving", "carving", "carving", "windowsill", "windowsill"]);
  });
  test("the day: doorsteps, the row by daylight, the walk at dusk and at night", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx("day", { phase, rising }))), ["doorsteps", "row", "row", "row", "walk", "walk"]);
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: null })), "walk", "an unknown rising is the evening");
  });
  test("the beet is a stage further each phase of the day before", () => {
    assert.deepEqual(["dawn", "morning", "afternoon"].map((phase) => I.plan(ctx("lead", { phase })).carve), [[0, 1], [1, 2], [2, 3]]);
    assert.equal(I.plan(ctx("lead", { phase: "morning" })).indoor, true);
    assert.equal(I.plan(ctx("day")).indoor, false);
  });
});

describe("weather", () => {
  test("every part, weather, band and time of day has a scene and a plan", () => {
    for (const part of ["lead", "day", "after"]) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) {
      const p = I.plan(ctx(part, { family, condition, band, phase, rising }));
      assert.equal(typeof p.scene, "string");
      assert.equal(p.hood, ["rain", "storm", "exceptional"].includes(family));
      assert.equal(p.snow, family === "snow");
    }
  });
  test("wind: hands round the lanterns and the grass leans; storm and exceptional: hurry, no search; fog: soft discs and a longer search", () => {
    const windy = I.plan(ctx("day", { condition: "windy", family: "cloudy" }));
    assert.deepEqual([windy.shield, windy.lean], [true, true]);
    assert.deepEqual([I.plan(ctx("day")).shield, I.plan(ctx("day")).lean], [false, false]);
    for (const family of ["storm", "exceptional"]) assert.deepEqual([I.plan(ctx("day", { family })).hurry, I.plan(ctx("day", { family })).search], [true, 0]);
    const fog = I.plan(ctx("day", { family: "fog" })), clear = I.plan(ctx("day"));
    assert.equal(fog.search, clear.search + 1);
    assert.ok(fog.glow.size > clear.glow.size && fog.glow.op < clear.glow.op);
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes; strips on the ringed grid of their figure", () => {
    assert.deepEqual(size("lantern"), [14, 14, 8]);
    assert.deepEqual(size("donkey"), [30, 22, 7]);
    assert.deepEqual(size("bun"), [7, 5, 1]);
    assert.deepEqual(size("dune"), [48, 22, 6]);
    for (const n of [0, 1, 2]) {
      for (const [body, strip] of [[`kid${n}`, `hood${n}`], [`free${n}`, `freeHood${n}`], [`kid${n}`, "kidSnow"], [`free${n}`, "freeSnow"]]) {
        const [w, h, f] = size(body);
        assert.deepEqual(size(strip), [w + 2, h + 2, f], strip);
        assert.equal(A[strip].ring, false);
      }
    }
  });
  test("every frame of a sprite has one size, and every colour is in its palette", () => {
    for (const [n, a] of Object.entries(A)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, n);
      for (const r of f) { assert.equal(r.length, a.frames[0][0].length, n); for (const c of r) if (c !== ".") assert.ok(c === "o" || a.pal[c], `${n}: ${c}`); }
    }
  });
  test("the lantern is a beet: leaves on top, a root below, lit cuts, a different cut each", () => {
    for (const f of A.lantern.frames) {
      assert.match(f[0], /e/);
      assert.match(f[13], /l/);
      assert.ok(f.join("").includes("F"));
      assert.ok(f.join("").includes("M") && f.join("").includes("H"));
    }
    assert.equal(new Set(A.lantern.frames.map((f) => f.join(""))).size, 8);
  });
  test("the donkey is grey with two long ears and nothing on its back", () => {
    for (const f of A.donkey.frames) assert.doesNotMatch(f.join(""), /[rubyv]/);
    const top = A.donkey.frames[0][0].replace(/\./g, "");
    assert.equal(top, "kk", "the two ear tips are its highest point");
  });
  test("no saint, rider, paper lantern, horse, goose or flame among the sprites", () => {
    for (const n of Object.keys(A)) assert.doesNotMatch(n, /saint|martin|bishop|soldier|cloak|rider|horse|goose|paper|fire|candle|flag/i);
  });
});
