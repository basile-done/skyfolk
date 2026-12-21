// Funkenfeuer: dates and construction floors; final actor art and carried
// props; safe watching places; green timber, a branching fir and two flame
// shapes of equal brightness; the children's fire and its low state.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "funkenfeuer-de";
const S = T.season(ID);
const I = S.internals;
const { ART, BASE_TOWER, TOWER, STATES, CHILD_FIRE, CHILD_STATES, PEOPLE, plan, ringN, watchSpots, glowOf, withSnow, dryWet, GLOW_MAX } = I;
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
  test("Saturday daylight has a floor and a ceiling; remembered growth never retreats", () => {
    for (const [phase, o, floor] of [["dawn", { rising: true }, 0], ["morning", { rising: true }, 1], ["afternoon", {}, 2]]) {
      for (let built = 0; built <= 3; built++) {
        const p = lead(phase, o, { built }), stage = Math.max(floor, built), limit = floor + 1;
        assert.equal(p.scene, "stack");
        assert.equal(p.tower, ["materials", "build1", "build2", "unlit"][stage]);
        assert.equal(p.grow, stage < limit ? stage + 1 : null);
      }
    }
    assert.equal(lead("dawn", { rising: true }, { built: 2 }).tower, "build2");
    assert.equal(lead("morning", { rising: true }, { built: 3 }).tower, "unlit");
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
  test("snow changes only the unlit construction states; the green fir tip is not capped", () => {
    assert.equal(withSnow("materials", "snow"), "materialsSnow");
    assert.equal(withSnow("build1", "snow"), "build1Snow");
    assert.equal(withSnow("build2", "snow"), "build2Snow");
    assert.equal(withSnow("unlit", "snow"), "unlitSnow");
    assert.equal(withSnow("flames", "snow"), "flames");
    assert.equal(withSnow("unlit", "clear"), "unlit");
    for (const key of ["materialsSnow", "build1Snow", "build2Snow", "unlitSnow"]) for (let y = 0; y < 6; y++) assert.ok(!TOWER[STATES[key]][y].includes("n"));
  });
  test("strong wind prefers the upwind left, with a safe fallback when the fire is at the left edge", () => {
    const calm = day("night", EVE, { lit: true }), wind = day("night", { ...EVE, condition: "windy" }, { lit: true });
    assert.equal(calm.upwind, 0);
    assert.equal(wind.upwind, -1);
    assert.ok(wind.back >= calm.back + 14);
    const block = { l: 270, r: 382 }, spots = watchSpots(326, 40, 620, 5, wind.back, 1, wind.upwind, [block]);
    assert.ok(spots.length > 0);
    for (const x of spots) {
      assert.ok(x + 14 + 8 <= block.l, `${x} is not upwind and clear`);
      assert.ok(spots.every((y) => y === x || Math.abs(y - x) >= 32));
    }
    const edge = { l: 20, r: 132 }, fallback = watchSpots(76, 0, 360, 4, wind.back, 1, -1, [edge]);
    assert.ok(fallback.length > 0, "a fire at the left edge still has someone");
    for (const x of fallback) assert.ok(x + 14 + 8 <= edge.l || x - 14 - 8 >= edge.r);
    assert.equal(day("night", { ...EVE, band: "warm" }, { lit: true }).scale, 0.9);
    const hot = day("night", { ...EVE, band: "hot" }, { lit: true });
    assert.equal(hot.scale, 0.8);
    assert.ok(hot.back > calm.back);
    assert.equal(hot.glow, 70);
  });
  test("with both fires on one card, the tower at left, middle or right leaves clear places in either walking direction", () => {
    const cases = [
      [{ l: 40, r: 152 }, { l: 400, r: 464 }],
      [{ l: 250, r: 362 }, { l: 420, r: 484 }],
      [{ l: 460, r: 572 }, { l: 40, r: 104 }],
    ];
    for (const [tower, child] of cases) for (const first of [-1, 1]) {
      const cx = (child.l + child.r) / 2, spots = watchSpots(cx, 20, 620, 4, 24, first, 0, [tower, child]);
      assert.ok(spots.length > 0, JSON.stringify({ tower, child, first }));
      for (const [i, x] of spots.entries()) {
        for (const b of [tower, child]) assert.ok(x + 14 + 8 <= b.l || x - 14 - 8 >= b.r, `${x} overlaps ${JSON.stringify(b)}`);
        assert.ok(!(tower.l < Math.max(cx, x) && tower.r > Math.min(cx, x)), `${x} stands across the tower from the children's fire`);
        for (const y of spots.slice(i + 1)) assert.ok(Math.abs(x - y) >= 32);
      }
    }
  });
  test("ring size, cold hand-warming, wet light and fog's bounded glow", () => {
    assert.equal(ringN(500, { family: "clear", band: "mild" }), 4);
    assert.equal(ringN(500, { family: "clear", band: "freezing" }), 5);
    assert.equal(ringN(500, { family: "storm", band: "mild" }), 2);
    assert.equal(ringN(500, { family: "clear", band: "mild" }, true), 2);
    assert.equal(day("night", { ...EVE, band: "cold" }, { lit: true }).look, "warm");
    assert.equal(day("night", { ...EVE, band: "cool" }, { lit: true }).look, "nod");
    assert.equal(day("afternoon", { family: "rain" }).look, "palm");
    assert.equal(glowOf({ family: "fog", band: "mild", phase: "night", rising: false }), GLOW_MAX);
  });
});

describe("the tower and fire sprites", () => {
  test("every final actor sprite has a visible body and every pose and laden frame exists", () => {
    for (const [name, a] of Object.entries(ART)) for (const f of a.frames) {
      assert.ok(f.length > 0, name);
      assert.ok(f.every((r) => r.length === f[0].length), `${name}: ${f.map((r) => r.length)}`);
    }
    for (const who of Object.keys(PEOPLE)) {
      const a = ART[who];
      assert.ok(a, `${who} survived the ART spreads`);
      assert.equal(a.frames.length, 13, who);
      assert.equal(a.frames[0].length, who === "child" ? 15 : 18, who);
      for (const [i, f] of a.frames.entries()) {
        const body = f.join("").replace(/\./g, "").length, legs = f.slice(-5).join("").replace(/\./g, "").length;
        assert.ok(body > 25, `${who} frame ${i} has a body`);
        assert.ok(legs > 3, `${who} frame ${i} has a lower body`);
      }
      for (const f of [I.STAND, I.REACH, I.CARRY, I.CARRY + 1, I.WARM, I.SIT, I.LOOK]) assert.ok(a.frames[f], `${who}: missing pose ${f}`);
    }
    assert.equal(ART.handTorch.frames.length, 1);
    assert.notDeepEqual(ART.torch.frames, ART.handTorch.frames, "the carried torch cannot replace the bearer");
    for (const [rows, height] of [[I.ADULT, 18], [I.CHILD, 15]]) {
      assert.equal(rows.length, 13);
      for (const f of rows) assert.equal(f.length, height);
    }
  });
  test("the fir has a green tuft, a narrowing trunk and alternating stubs at different heights", () => {
    const f = TOWER[STATES.unlit];
    assert.ok(/[Vv]/.test(f.slice(0, 5).join("")));
    assert.equal((f[6].match(/a/g) || []).length, 1);
    assert.equal((f[15].match(/a/g) || []).length, 2);
    assert.equal((f[40].match(/a/g) || []).length, 3);
    const stubs = [];
    let previousSide = 0;
    for (let y = 6; y < 41; y++) {
      const row = [...f[y]];
      for (const x of [16, 17, 18]) row[x] = ".";
      const left = /a/.test(row.slice(10, 16).join("")), right = /a/.test(row.slice(19, 26).join(""));
      const side = left ? -1 : right ? 1 : 0;
      if (side && side !== previousSide) stubs.push({ y, side });
      previousSide = side;
      assert.ok(!(left && right), `level pair of stubs at ${y}`);
    }
    assert.ok(stubs.length >= 4, JSON.stringify(stubs));
    for (let i = 1; i < stubs.length; i++) {
      assert.ok(stubs[i].y > stubs[i - 1].y);
      assert.equal(stubs[i].side, -stubs[i - 1].side);
    }
  });
  test("three green old Christmas trees and the loose lying trees are recognisable in the timber", () => {
    const f = TOWER[STATES.unlit];
    for (const [cx, y] of [[11, 17], [24, 26], [10, 35]]) {
      let green = 0;
      for (let yy = y; yy < y + 5; yy++) for (let x = cx - 3; x <= cx + 3; x++) if (/[Vv]/.test(f[yy][x])) green++;
      assert.ok(green >= 8, `missing green tree at ${cx},${y}`);
      assert.equal(f[y + 5][cx], "c", `missing trunk at ${cx},${y + 5}`);
    }
    const lying = BASE_TOWER[STATES.materials].slice(27).join("");
    assert.ok((lying.match(/[Vv]/g) || []).length >= 30, "the waiting materials need two green-brown lying trees");
    assert.ok((lying.match(/[lq]/g) || []).length >= 20, "the waiting beams and pallet need visible slats");
  });
  test("two flame shapes keep exactly the same colour counts, with dark crossed beams in front", () => {
    const [from, n] = STATES.flames, lit = TOWER.slice(from, from + n);
    assert.equal(n, 2);
    const counts = lit.map((f) => {
      const s = f.join("");
      return { E: (s.match(/E/g) || []).length, F: (s.match(/F/g) || []).length, R: (s.match(/R/g) || []).length, timber: (s.match(/[Cc]/g) || []).length };
    });
    assert.ok(counts.every((c) => c.timber > 40 && c.F > 20 && c.E > 30 && c.R > 20), JSON.stringify(counts));
    assert.deepEqual(counts[0], counts[1], "shape changes without a brightness change");
    assert.notDeepEqual(lit[0], lit[1]);
    for (const f of lit) {
      assert.ok(f.slice(0, 9).some((r) => [...r].some((ch, x) => /[EFR]/.test(ch) && (x < 16 || x > 18))), "tongues rise above the timber");
      assert.ok(f.some((r) => /C.*C/.test(r)), "crossed dark beams stay in front");
    }
    // The second shape varies the tongues in place: every flame pixel of
    // frame 1 has a flame pixel of frame 0 within 2 px on its row, and
    // touches timber or another flame pixel.
    for (let y = 0; y < lit[1].length; y++) for (let x = 0; x < lit[1][y].length; x++) {
      if (!/[EFR]/.test(lit[1][y][x])) continue;
      assert.ok([-2, -1, 0, 1, 2].some((d) => /[EFR]/.test(lit[0][y][x + d] || "")), `flame at ${x},${y} moved more than 2 px`);
      const touch = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => {
        const ch = (lit[1][y + dy] || "")[x + dx] || "";
        return /[EFR]/.test(ch) || (ch !== "." && ch !== "");
      });
      assert.ok(touch, `flame at ${x},${y} touches neither timber nor flame`);
    }
  });
  test("unlit states have no ember colours; the larger children's fire has two flame shapes and a distinct low state", () => {
    for (const key of ["materials", "build1", "build2", "unlit", "materialsSnow", "build1Snow", "build2Snow", "unlitSnow"]) assert.ok(!/[EFR]/.test(TOWER[STATES[key]].join("")), key);
    assert.ok(/[EF]/.test(TOWER[STATES.catch].join("")));
    for (const f of CHILD_FIRE) {
      assert.equal(f.length, 12);
      assert.ok(f.every((r) => r.length === 24));
    }
    assert.ok(!/[EFR]/.test(CHILD_FIRE[CHILD_STATES.unlit].join("")));
    const [from, n] = CHILD_STATES.flames, burn = CHILD_FIRE.slice(from, from + n), low = CHILD_FIRE[CHILD_STATES.smoulder].join("");
    assert.equal(n, 2);
    assert.notDeepEqual(burn[0], burn[1]);
    assert.ok(/[EF]/.test(low));
    assert.ok(!/F/.test(low));
    const litCount = (s) => (s.match(/[EFR]/g) || []).length;
    assert.ok(litCount(low) > 0 && litCount(low) < Math.min(...burn.map((f) => litCount(f.join("")))), "the low state is asserted and visibly lower");
  });
});
