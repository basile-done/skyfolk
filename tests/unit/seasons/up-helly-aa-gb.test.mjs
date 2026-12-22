// Up Helly Aa: the last Tuesday of January (no lead-up, no day after), every
// scene by time of day and what the date has seen, the places round the
// burning ship, the weather's choices and the art (no lit pixel on an unlit
// ship, no horns or wings, a steady fire).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "up-helly-aa-gb";
const S = T.season(ID), I = S.internals;
const { UH_PAL, ART, FOLK, TORCHED, GALLEY, SHIP_EMPTY, BURN, BURN_FRAMES, BOARD, sceneOf, stageOf, sheetOf, ringSpots, ringPlan, clearOf, hallPlace, columnDelays, BLAZES, HALLS } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, wet: 0, part: "day", dayIndex: 0 };
const ctx = (phase, o = {}) => ({ ...base, phase, ...o });
const eve = { rising: false }, count = (rows, chars) => [...rows.join("")].filter((c) => chars.includes(c)).length;

describe("up-helly-aa-gb on the calendar", () => {
  test("the last Tuesday of January 2027–2031, one day, nothing the day before or after", () => {
    for (const [y, d] of [[2027, 26], [2028, 25], [2029, 30], [2030, 29], [2031, 28]]) {
      assert.deepEqual(beat(y, 1, d), [ID, "day", 0]);
      assert.equal(beat(y, 1, d - 1), null);
      assert.equal(beat(y, 1, d + 1), null);
    }
  });
  test("a regional British show, resolved through the card only when switched on", () => {
    assert.equal(S.name, "Up Helly Aa"); assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.cultures, ["uk"]); assert.deepEqual(S.region, ["Scotland"]);
    const resolve = (cfg) => { const b = T.seasonFor(card({ ...cfg, preview: { date: "2027-01-26" } })); return b && [b.id, b.part]; };
    assert.deepEqual(resolve(only(ID)), [ID, "day"]);
    assert.equal(resolve({ seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("up-helly-aa-gb: the day's story", () => {
  test("a scene for every time of day, the small hours apart from the evening", () => {
    assert.deepEqual(sceneOf(ctx("night", { rising: true })), ["board"]);
    assert.deepEqual(sceneOf(ctx("dawn", { rising: true })), ["march"]);
    assert.deepEqual(sceneOf(ctx("morning", { rising: true })), ["bill"]);
    assert.deepEqual(sceneOf(ctx("afternoon", eve)), ["visits"]);
    assert.deepEqual(sceneOf(ctx("dusk", eve)), ["junior"]);
    assert.deepEqual(sceneOf(ctx("night", eve)), ["procession", "ring", "burning", "halls"]);
  });
  test("the evening tells the procession, the ring, the blaze and then the lit halls, and then begins again", () => {
    const at = (st) => stageOf(ctx("night", eve), st);
    assert.deepEqual([at({}).scene, at({}).ship], ["procession", null]);
    assert.deepEqual([at({ marched: true }).scene, at({ marched: true }).ship], ["ring", "ready"]);
    for (let blazes = 0; blazes < BLAZES; blazes++) assert.deepEqual([at({ marched: true, lit: true, blazes }).scene, at({ marched: true, lit: true, blazes }).ship], ["burning", "flames"]);
    for (let halls = 0; halls < HALLS; halls++) assert.deepEqual([at({ marched: true, lit: true, blazes: BLAZES, halls }).scene, at({ marched: true, lit: true, blazes: BLAZES, halls }).ship], ["halls", "embers"]);
    assert.deepEqual([at({ marched: true, lit: true, blazes: BLAZES, halls: HALLS }).scene, at({ marched: true, lit: true, blazes: BLAZES, halls: HALLS }).ship], ["procession", null]);
  });
  test("with no card the ship can burn on, the evening goes on without it and still begins again", () => {
    const at = (st) => stageOf(ctx("night", eve), st, false).scene;
    assert.equal(at({}), "procession");
    assert.equal(at({ marched: true }), "halls");
    assert.equal(at({ marched: true, halls: HALLS }), "procession");
  });
  test("the weather changes what is seen", () => {
    const at = (o) => stageOf(ctx("night", { ...eve, ...o }));
    const calm = at({});
    assert.equal(at({ family: "rain", wet: 1 }).wet, true);
    assert.equal(at({ family: "storm" }).wet, true);
    assert.equal(at({ family: "snow" }).snow, true);
    assert.equal(at({ band: "freezing" }).frost, true);
    assert.equal(at({ condition: "windy" }).windy, true);
    assert.ok(at({ family: "fog" }).torchGlow > calm.torchGlow && at({ family: "fog" }).glow > calm.glow);
    assert.ok(at({ band: "hot" }).gap > calm.gap && at({ band: "hot" }).glow < calm.glow);
    assert.equal(sheetOf("g1", calm), "g1");
    assert.equal(sheetOf("g1", at({ family: "rain" })), "g1Wet");
    assert.equal(sheetOf("g1", at({ condition: "windy" })), "g1Wind");
  });
  test("the ring stands clear of the ship on both sides and stays on the card", () => {
    for (const gap of [30, 46]) {
      const spots = ringSpots(240, 60, gap, 10, 470);
      assert.ok(spots.some((p) => p.side < 0) && spots.some((p) => p.side > 0));
      for (const p of spots) {
        assert.ok(Math.abs(p.x - 240) - 16 >= 60, `clear of the hull: ${p.x}`);
        assert.ok(p.x >= 10 && p.x <= 470);
        assert.equal(Math.sign(p.x - 240), p.side);
      }
    }
    assert.ok(ringSpots(60, 60, 30, 10, 370).every((p) => p.side > 0), "no room on one side: nobody there");
  });
  test("the ring leaves out places with no card under the feet, and fills up farther out", () => {
    const spots = ringSpots(287, 60, 34, 28, 362, 4, 24, (x) => (x >= 26 && x <= 172) || (x >= 210 && x <= 364));
    assert.deepEqual(spots.map((p) => p.x), [169, 145, 121, 97]);
  });
  test("the chief stands nearest the ship at the stern, or at the prow; a single place is a torch-bearer's", () => {
    const both = ringPlan(ringSpots(240, 60, 34, 10, 470)), prow = ringPlan(ringSpots(60, 60, 34, 10, 370));
    assert.deepEqual(both.chief, { x: 146, side: -1 });
    assert.ok(both.guizers.length >= 6 && both.guizers.every((g) => g.x !== both.chief.x));
    assert.equal(prow.chief.side, 1);
    assert.equal(ringPlan([{ x: 10, side: 1 }]).chief, null);
    assert.equal(ringPlan([{ x: 10, side: 1 }]).guizers.length, 1);
    assert.deepEqual(ringPlan([]), { chief: null, guizers: [] });
  });
  test("the hall keeps well away from the ship, or is left out", () => {
    const ship = { l: 131, r: 259, t: 300, b: 356 }, card = (left, width, top) => ({ left, width, top });
    assert.equal(hallPlace(card(16, 358, 380), ship, 84, 60), null, "right under the ship on a phone");
    assert.deepEqual(hallPlace(card(16, 358, 460), ship, 84, 60), { at: 0.5, slide: true }, "two streets lower");
    assert.deepEqual(hallPlace(card(16, 760, 380), ship, 84, 60), { at: 1, slide: false }, "the far end of a wide card");
    assert.deepEqual(hallPlace(card(400, 358, 356), ship, 84, 60), { at: 0.5, slide: true }, "beside it");
    assert.equal(hallPlace(card(16, 90, 900), ship, 84, 60), null, "no room on the card");
    assert.ok(!clearOf(ship, { l: 131, r: 215, t: 190, b: 250 }), "not in its smoke");
    assert.ok(clearOf(null, { l: 0, r: 1, t: 0, b: 1 }), "no ship: anywhere");
  });
  test("a column keeps its spacing when its members come in at different points", () => {
    assert.deepEqual(columnDelays([{ entry: 62 }, { entry: 12, gap: 70 }, { entry: 12, gap: 18 }], 1, 40), [0, 500, 950]);
  });
});

describe("up-helly-aa-gb: the art", () => {
  test("every sprite is rectangular and uses the palette", () => {
    for (const [name, art] of Object.entries(ART)) for (const f of art.frames) {
      assert.equal(f.length, art.frames[0].length, name);
      for (const row of f) { assert.equal(row.length, art.frames[0][0].length, name); for (const ch of new Set(row)) assert.ok(ch === "." || UH_PAL[ch], `${name}: ${ch}`); }
    }
  });
  test("only torches and the burning ship are lit: the galley, the board and every unlit figure have no ember pixel", () => {
    for (const f of [...GALLEY, ...SHIP_EMPTY, ...BOARD, BURN[BURN_FRAMES.ready]]) assert.equal(count(f, "EF"), 0);
    for (const k of Object.keys(FOLK).filter((k) => !TORCHED.includes(k))) for (const f of ART[k].frames) assert.equal(count(f, "EF"), 0, k);
    for (const k of TORCHED) assert.ok(count(ART[k].frames[0], "EF") > 0, k);
  });
  test("the ship stays solid while it catches fire and burns down", () => {
    const full = (k) => BURN[BURN_FRAMES[k]] || BURN[BURN_FRAMES[k][0]], ready = full("ready"), flames = BURN[BURN_FRAMES.flames[0]], embers = full("embers");
    const bare = (over, below) => below.reduce((n, row, y) => n + [...row].filter((c, x) => c !== "." && over[y][x] === ".").length, 0);
    assert.equal(bare(full("catch"), ready), 0, "the wooden ship is whole under the first flames");
    assert.equal(bare(flames, ready), 0, "and under the blaze");
    assert.equal(bare(flames, embers), 0, "the burnt ship lies inside the blaze it is left from");
  });
  test("helmets: no shades drawn on them", () => {
    for (const k of Object.keys(FOLK)) assert.equal(`${k}Shades` in ART, FOLK[k].hat !== "helm", k);
  });
  test("the fire is steady: its two burning frames differ by little", () => {
    const [a, n] = BURN_FRAMES.flames, one = BURN[a], two = BURN[a + 1];
    assert.equal(n, 2);
    let differ = 0;
    one.forEach((row, y) => [...row].forEach((c, x) => { if (two[y][x] !== c) differ++; }));
    assert.ok(differ > 0 && differ < count(one, "EF") * 0.25, `${differ} pixels of ${count(one, "EF")}`);
  });
});
