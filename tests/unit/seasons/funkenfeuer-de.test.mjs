// Funkenfeuer: the five sample years; the calendar's tower state with no
// memory; growth and lighting that cannot go back; the children's afternoon
// fire; upwind watching places; and the lattice and flame sprite checks.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "funkenfeuer-de";
const S = T.season(ID);
const I = S.internals;
const { ART, BASE_TOWER, TOWER, STATES, CHILD_FIRE, plan, ringN, watchSpots, glowOf, withSnow, dryWet, GLOW_MAX } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.daysToDay]; };
const base = { family: "clear", band: "mild", condition: "sunny", wet: 0, daysFromDay: 0, daysToDay: 0, dayIndex: 0, partDays: 1 };
const at = (part, phase, o = {}, st = {}) => plan({ ...base, part, phase, ...o }, st);
const lead = (phase, o = {}, st = {}) => at("lead", phase, { daysToDay: 1, ...o }, st);
const day = (phase, o = {}, st = {}) => at("day", phase, o, st);
const SMALL = { rising: true };
const EVE = { rising: false };
const CELLS = [
  ["night", SMALL], ["dawn", { rising: true }], ["morning", { rising: true }], ["afternoon", { rising: false }], ["dusk", EVE], ["night", EVE],
];
const TABLE = { 2027: [[2, 13], [2, 14]], 2028: [[3, 4], [3, 5]], 2029: [[2, 17], [2, 18]], 2030: [[3, 9], [3, 10]], 2031: [[3, 1], [3, 2]] };
const shift = (y, m, d, n) => { const x = new Date(Date.UTC(y, m - 1, d + n)); return [x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()]; };

 describe("funkenfeuer-de on the calendar", () => {
  test("2027–2031: Saturday is the one-day lead and Funkensonntag the main day; Friday and Monday are outside", () => {
    for (const [y, [sat, sun]] of Object.entries(TABLE)) {
      assert.deepEqual(beat(+y, ...sat), [ID, "lead", 1]);
      assert.deepEqual(beat(+y, ...sun), [ID, "day", 0]);
      assert.equal(beat(+y, ...shift(+y, ...sat, -1)), null);
      assert.equal(beat(+y, ...shift(+y, ...sun, 1)), null);
    }
  });
  test("regional German metadata and the real-date card resolver", () => {
    assert.equal(S.name, "Funkenfeuer");
    assert.equal(S.since, "0.3.3");
    assert.deepEqual(S.aka, ["Funkensonntag", "Funken"]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Baden-Württemberg", "Bavaria"]);
    assert.equal(S.snowCaps, true);
    const found = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(found("2027-02-13"), [ID, "lead"]);
    assert.deepEqual(found("2027-02-14"), [ID, "day"]);
    assert.equal(found("2027-02-15"), null);
    assert.equal(found("2027-02-14", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("the tower follows the calendar before any memory", () => {
  test("Saturday small hours: waiting materials and a builder, no guard and no tower", () => {
    const p = lead("night", SMALL);
    assert.equal(p.scene, "waiting");
    assert.equal(p.tower, "materials");
    assert.equal(p.grow, null);
    assert.equal(p.child, null);
    for (let built = 1; built <= 3; built++) {
      const kept = lead("night", SMALL, { built });
      assert.equal(kept.scene, "waiting");
      assert.equal(kept.tower, ["materials", "build1", "build2", "unlit"][built], "a later visit to this phase cannot undo completed work");
    }
  });
  test("Saturday daylight grows at most one stage a sequence, with a phase ceiling; remembered growth never retreats", () => {
    for (const [phase, o, limit] of [["dawn", { rising: true }, 1], ["morning", { rising: true }, 2], ["afternoon", {}, 3]]) {
      for (let built = 0; built <= 3; built++) {
        const p = lead(phase, o, { built });
        assert.equal(p.scene, "stack");
        assert.equal(p.tower, ["materials", "build1", "build2", "unlit"][built]);
        assert.equal(p.grow, built < limit ? built + 1 : null);
      }
    }
    assert.equal(lead("dawn", { rising: true }, { built: 2 }).tower, "build2");
    assert.equal(lead("morning", { rising: true }, { built: 3 }).grow, null);
  });
  test("from Saturday dusk the tower is finished and unlit from a fresh window, with a seated guard", () => {
    for (const [phase, o] of [["dusk", EVE], ["night", EVE]]) for (const st of [{}, { built: 0 }, { built: 1 }, { built: 2 }, { built: 3 }]) {
      const p = lead(phase, o, st);
      assert.deepEqual([p.scene, p.tower, p.grow], ["guard", "unlit", null]);
    }
  });
  test("Sunday before evening is always the finished unlit tower: guard, dawn, bread, children's fire and torch walk", () => {
    const want = [["guard", SMALL], ["dawn", { rising: true }], ["bread", { rising: true }], ["children", {}], ["torches", EVE]];
    for (let i = 0; i < want.length; i++) {
      const [scene, o] = want[i], p = day(i === 0 ? "night" : ["dawn", "morning", "afternoon", "dusk"][i - 1], o);
      assert.equal(p.scene, scene);
      assert.equal(p.tower, "unlit");
      assert.equal(p.opener, null);
      assert.ok(!/[EF]/.test(TOWER[STATES.unlit].join("")));
    }
    assert.equal(day("night", SMALL).child, null);
    assert.equal(day("dawn", { rising: true }).child, null);
    assert.equal(day("dusk", EVE).child, null, "the children's fire is gone by dusk");
  });
  test("only Sunday evening has the lighting opener; a lit diary state never goes back in any cell or weather", () => {
    const fresh = day("night", EVE);
    assert.deepEqual([fresh.opener, fresh.scene, fresh.tower], ["lighting", "burning", "unlit"]);
    assert.equal(day("dusk", EVE).opener, null);
    for (const [phase, o] of CELLS) for (const family of ["clear", "rain", "snow", "storm", "exceptional"]) {
      const p = day(phase, { ...o, family }, { lit: true });
      assert.equal(p.scene, "burning");
      assert.equal(p.opener, null);
      assert.equal(p.tower, family === "rain" || family === "storm" || family === "exceptional" ? "smoulder" : "flames");
      assert.equal(p.child, null);
    }
  });
  test("null marks are safe and every cell has a plan in every family and band", () => {
    for (const part of ["lead", "day"]) for (const [phase, o] of CELLS) for (const family of ["clear", "partly", "cloudy", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      const p = at(part, phase, { ...o, family, band }, null);
      assert.ok(p.scene && p.tower, `${part} ${phase} ${family} ${band}`);
      assert.ok(p.glow > 0 && p.glow <= GLOW_MAX);
    }
  });
});

describe("weather, temperature and safe watching places", () => {
  test("rain, storms and exceptional weather smoulder; recent wet cards slow catching", () => {
    for (const family of ["rain", "storm", "exceptional"]) {
      const p = day("night", { ...EVE, family }, { lit: true });
      assert.equal(p.end, "smoulder");
      assert.equal(p.tower, "smoulder");
      assert.equal(day("afternoon", { family }, { childLit: true }).child, "smoulder");
    }
    assert.ok(day("night", { ...EVE, family: "rain" }).catchMs > day("night", EVE).catchMs);
    assert.ok(day("night", { ...EVE, wet: 2 }).catchMs > day("night", EVE).catchMs);
    assert.equal(dryWet({ family: "clear", wet: 1 }), true);
    assert.equal(dryWet({ family: "snow", wet: 1 }), false);
  });
  test("the children's afternoon fire begins unlit, stays lit in later sequences, and disappears at dusk", () => {
    assert.equal(day("afternoon").child, "unlit");
    assert.equal(day("afternoon", {}, { childLit: true }).child, "flames");
    assert.equal(day("dusk", EVE, { childLit: true }).child, null);
    assert.equal(day("night", EVE, { childLit: true }).child, null);
  });
  test("snow changes only the unlit construction states; the bare fir is not capped", () => {
    assert.equal(withSnow("materials", "snow"), "materialsSnow");
    assert.equal(withSnow("build1", "snow"), "build1Snow");
    assert.equal(withSnow("build2", "snow"), "build2Snow");
    assert.equal(withSnow("unlit", "snow"), "unlitSnow");
    assert.equal(withSnow("flames", "snow"), "flames");
    assert.equal(withSnow("unlit", "clear"), "unlit");
    for (const f of [9, 10, 11, 12]) for (let y = 0; y < 6; y++) assert.ok(!TOWER[f][y].includes("n"));
  });
  test("strong wind puts everyone on the left, farther back; hot weather makes a smaller fire and a wider ring", () => {
    const calm = day("night", EVE, { lit: true }), wind = day("night", { ...EVE, condition: "windy" }, { lit: true });
    assert.equal(calm.upwind, 0);
    assert.equal(wind.upwind, -1);
    assert.ok(wind.back >= calm.back + 14);
    const spots = watchSpots(300, 40, 560, 5, wind.back, 1, wind.upwind);
    assert.ok(spots.length > 0);
    for (const x of spots) { assert.ok(x < 300); assert.ok(300 - x >= 58 + wind.back); }
    assert.equal(day("night", { ...EVE, band: "warm" }, { lit: true }).scale, 0.9);
    const hot = day("night", { ...EVE, band: "hot" }, { lit: true });
    assert.equal(hot.scale, 0.8);
    assert.ok(hot.back > calm.back);
    assert.equal(hot.glow, 70);
  });
  test("ring size, cold hand-warming, wet light and fog's bounded glow", () => {
    assert.equal(ringN(500, { family: "clear", band: "mild" }), 4);
    assert.equal(ringN(500, { family: "clear", band: "freezing" }), 5);
    assert.equal(ringN(500, { family: "storm", band: "mild" }), 2);
    assert.equal(ringN(500, { family: "clear", band: "mild" }, true), 2);
    assert.equal(day("night", { ...EVE, band: "cold" }, { lit: true }).look, "warm");
    assert.equal(day("afternoon", { family: "rain" }).look, "palm");
    assert.equal(glowOf({ family: "fog", band: "mild", phase: "night", rising: false }), GLOW_MAX);
  });
});

describe("the tower and fire sprites", () => {
  test("every frame is rectangular and every sprite has the standard walk, jump, slip and stand frames", () => {
    for (const [name, a] of Object.entries(ART)) for (const f of a.frames) {
      assert.ok(f.length > 0, name);
      assert.ok(f.every((r) => r.length === f[0].length), `${name}: ${f.map((r) => r.length)}`);
    }
    for (const [rows, height] of [[I.ADULT, 18], [I.CHILD, 15]]) {
      assert.equal(rows.length, 13);
      for (const f of rows) assert.equal(f.length, height);
    }
  });
  test("the flat fir tip is the only thing in the top seven rows of every base state", () => {
    for (const f of BASE_TOWER) for (let y = 0; y < 7; y++) for (let x = 0; x < f[y].length; x++) {
      const ch = f[y][x];
      if (ch === ".") continue;
      assert.ok(x === 14 || x === 15, `unexpected top pixel at ${x},${y}: ${ch}`);
      assert.equal(ch, "a");
    }
  });
  test("all three flame frames retain dark crossed beams and stable ember and flame counts", () => {
    const lit = TOWER.slice(5, 8), counts = lit.map((f) => {
      const s = f.join("");
      return { E: (s.match(/E/g) || []).length, F: (s.match(/F/g) || []).length, timber: (s.match(/[Cc]/g) || []).length };
    });
    assert.ok(counts.every((c) => c.timber > 40), JSON.stringify(counts));
    assert.equal(new Set(counts.map((c) => c.E)).size, 1, JSON.stringify(counts));
    assert.equal(new Set(counts.map((c) => c.F)).size, 1, JSON.stringify(counts));
    assert.notDeepEqual(lit[0], lit[1]);
    assert.notDeepEqual(lit[1], lit[2]);
    for (const f of lit) assert.ok(/C.*C/.test(f[20]) || f.join("").includes("C"), "dark timber inside the blaze");
  });
  test("unlit states have no ember colours; the children's fire has three moving flame frames and a low state", () => {
    for (const f of [0, 1, 2, 3, 9, 10, 11, 12]) assert.ok(!/[EF]/.test(TOWER[f].join("")), `tower frame ${f}`);
    assert.ok(/[EF]/.test(TOWER[4].join("")));
    assert.ok(/[EF]/.test(CHILD_FIRE[1].join("")));
    assert.ok(!/[EF]/.test(CHILD_FIRE[0].join("")));
    assert.notDeepEqual(CHILD_FIRE[1], CHILD_FIRE[2]);
    assert.notDeepEqual(CHILD_FIRE[2], CHILD_FIRE[3]);
  });
});
