// Fête de la musique (21 June, one day): the date, the facts, the scene of
// each phase, the shelter and the drips in the wet, what the stage, the café
// and the lights show, the beat, who plays in each scene, the content rules
// (no drink, a canopy that is never blue-white-red) and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "fete-de-la-musique-fr";
const S = T.season(ID);
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "dusk", rising: false, ...extra });
const plan = (extra, o) => I.plan(ctx(extra), () => 0.3, o);

describe("Fête de la musique on the calendar", () => {
  test("21 June 2027–2031 is the day; 20 and 22 June are nothing (no lead-up, no afterglow)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 6, 21), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 6, 20), null, `${y}-06-20`);
      assert.equal(beat(y, 6, 22), null, `${y}-06-22`);
    }
    const [o] = S.date.occ(2027);
    assert.equal(o.end, o.start, "one day");
  });
  test("facts: France, nationwide, snow caps on, no lead-up or afterglow, no phases on the day; seasonal_preview plays the day", () => {
    assert.equal(S.name, "Fête de la musique");
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined);
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("a scene for every phase: the small hours before the fête, the street closing at dawn, carrying in, the soundcheck, the first notes, the concert", () => {
    const want = { dawn: "closing", morning: "setup", afternoon: "soundcheck", dusk: "first" };
    for (const phase of PHASES) for (const rising of [true, false, null]) {
      const s = plan({ phase, rising }).scene;
      if (phase === "night") assert.equal(s, rising === true ? "eve" : "concert", `night, rising ${rising}`);
      else assert.equal(s, want[phase], phase);
    }
  });
  test("shelter in rain, storm and exceptional weather; drops from the awning in rain and storm only", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) {
      const p = plan({ family, condition });
      assert.equal(p.shelter, ["rain", "storm", "exceptional"].includes(family), family);
      assert.equal(p.drips, ["rain", "storm"].includes(family), family);
      assert.equal(p.bandAt, p.shelter ? "cafe" : "stage", `${family}: the band under the awning in the wet`);
    }
    assert.equal(plan({ family: "rain", condition: "rainy" }, { cafe: false }).bandAt, "stage", "no café: under the tarp roof on the stage");
  });
  test("the stage: none before the morning; bare at the start of the setup, the music stands from the soundcheck on; the tarp in the wet (the roof without a café); snow on it in snow", () => {
    const at = (phase, rising, extra = {}, o) => plan({ phase, rising, ...extra }, o).stageFrame;
    assert.equal(at("night", true), null);
    assert.equal(at("dawn"), null);
    assert.equal(at("morning"), 0);
    for (const ph of ["afternoon", "dusk", "night"]) assert.equal(at(ph, false), 1, ph);
    for (const ph of ["morning", "afternoon", "dusk"]) {
      assert.equal(at(ph, false, { family: "rain", condition: "rainy" }), 2, ph);
      assert.equal(at(ph, false, { family: "storm", condition: "lightning-rainy" }, { cafe: false }), 3, ph);
    }
    for (const [family, condition] of Object.entries(FAMILIES)) for (const phase of PHASES) {
      const p = plan({ phase, family, condition });
      assert.equal(p.stageSnow, family === "snow" && p.stage, `${family} ${phase}`);
    }
  });
  test("the café: the canopy out in the wet, snow on it in snow, the carafe in the heat, rolled up at dawn and in the morning", () => {
    assert.equal(plan({ family: "rain", condition: "rainy", phase: "morning" }).cafeFrame, 1);
    assert.equal(plan({ family: "snow", condition: "snowy" }).cafeFrame, 2);
    assert.equal(plan({ band: "hot" }).cafeFrame, 3);
    for (const [family, condition] of [["clear", "sunny"], ["partly", "partlycloudy"]]) {
      assert.equal(plan({ family, condition, phase: "dawn" }).cafeFrame, 0);
      assert.equal(plan({ family, condition, phase: "morning" }).cafeFrame, 0);
      assert.equal(plan({ family, condition, phase: "afternoon" }).cafeFrame, 1);
    }
    assert.equal(plan({ family: "cloudy", condition: "cloudy", phase: "morning" }).cafeFrame, 1, "out from the morning, just in case");
  });
  test("lights: the bulbs from dusk and in fog, the lamp in the small hours, from dusk and in fog; they come up slowly at dusk", () => {
    for (const phase of PHASES) for (const rising of [true, false]) {
      const p = plan({ phase, rising }), f = plan({ phase, rising, family: "fog", condition: "fog" });
      const lit = p.scene === "first" || p.scene === "concert";
      assert.equal(p.bulbs, lit, `${phase} ${rising}`);
      assert.equal(p.lamp, lit || p.scene === "eve", `${phase} ${rising}`);
      assert.equal(f.bulbs, f.stage, `fog ${phase}`);
      assert.equal(f.lamp, true, `fog ${phase}`);
    }
    assert.equal(plan({ phase: "dusk" }).fadeIn, true);
  });
  test("the beat: 520 ms, 650 in the heat; half the notes in a storm and in exceptional weather", () => {
    assert.equal(plan({}).beat, 520);
    assert.equal(plan({ band: "hot" }).beat, 650);
    for (const [family, condition] of Object.entries(FAMILIES)) assert.equal(plan({ family, condition }).rate, family === "storm" || family === "exceptional" ? 0.5 : 1, family);
  });
  test("the wind: its level from the shared windOf (a windy storm blows as hard as a storm); the canopy moves only when it is out", () => {
    assert.equal(plan({ condition: "windy", family: "partly" }).wind, 2);
    assert.equal(plan({ condition: "windy", family: "storm" }).wind, 3);
    assert.equal(plan({ family: "storm", condition: "lightning-rainy" }).wind, 3);
    assert.equal(plan({}).wind, 1);
    assert.equal(plan({ family: "rain", condition: "rainy" }).windy, false);
  });
  test("weather touches: hurry without stops in a storm, the slip on ice, breath in the frost, shades in the heat, the sheet in the wind, more strollers at a wide concert", () => {
    assert.equal(plan({ family: "storm", condition: "lightning-rainy" }).stops, false);
    assert.equal(plan({ family: "rain", condition: "rainy" }).stops, true);
    assert.equal(plan({ band: "freezing" }).slip, true);
    assert.equal(plan({ band: "freezing", family: "snow", condition: "snowy" }).slip, false);
    assert.equal(plan({ band: "freezing" }).blow, 2);
    assert.equal(plan({ band: "cold" }).blow, 1);
    assert.equal(plan({ band: "hot" }).shades, true);
    assert.equal(plan({ condition: "windy", family: "partly" }).sheet, true);
    assert.equal(plan({ condition: "windy", family: "partly", phase: "dawn" }).sheet, false);
    assert.equal(plan({ phase: "night" }, { width: 1280 }).strollers, 3);
    assert.equal(plan({ phase: "night" }, { width: 390 }).strollers, 2);
    assert.equal(plan({ phase: "night" }).kid, true);
    assert.equal(plan({ phase: "afternoon" }).strollers, 2);
    assert.equal(plan({ phase: "afternoon", family: "cloudy", condition: "cloudy" }).glance, true);
  });
});

describe("the art", () => {
  test("no drink and no flag: no art name of a beer, wine, bottle, glass or flag", () => {
    for (const name of Object.keys(I.ART)) assert.doesNotMatch(name, /beer|wine|bottle|glass|flag/i, name);
  });
  test("the café's canopy is red and white: the café and canopy sheets use only r, n, k, E, l, b, g (never the blue of a tricolour)", () => {
    const used = new Set([...I.ART.cafe.frames, ...I.ART.canopy.frames].flat().join("").replace(/\./g, ""));
    for (const ch of used) assert.ok("rnkElbg".includes(ch), ch);
    assert.ok(used.has("r") && used.has("n") && !used.has("u"));
  });
  test("sprites: every frame of a sheet the same size; the characters walk (0–3), jump (4) and slip (5)", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const h = d.frames[0].length, w = d.frames[0][0].length;
      d.frames.forEach((f, i) => { assert.equal(f.length, h, `${name}[${i}]`); f.forEach((r) => assert.equal(r.length, w, `${name}[${i}]`)); });
    }
    const n = { guitarist: 11, accordionist: 10, drummer: 10, violinist: 4, stroller: 10, strollerB: 10, kid: 9 };
    for (const [k, c] of Object.entries(n)) {
      assert.equal(I.ART[k].frames.length, c, k);
      assert.equal(I.ART[`${k}Snow`].frames.length, c, `${k}Snow`);
      assert.equal(I.ART[`${k}Shades`].frames.length, c, `${k}Shades`);
    }
    assert.deepEqual([I.ART.guitarist.frames[0].length, I.ART.guitarist.frames[0][0].length], [20, 14]);
    assert.deepEqual([I.ART.kid.frames[0].length, I.ART.kid.frames[0][0].length], [14, 10]);
    // the jump lifts the feet: no shoe on the bottom row
    for (const k of ["guitarist", "accordionist", "drummer", "stroller", "kid"]) assert.match(I.ART[k].frames[4].at(-1), /^\.+$/, `${k} jumps`);
  });
  test("the figures fit their boxes: the band on the stage's planks, four under the awning before the table", () => {
    // painted size: the frame and its outline, 2 px a pixel
    const px = (k) => ({ w: (I.ART[k].frames[0][0].length + 2) * 2, h: (I.ART[k].frames[0].length + 2) * 2 }), F = I.FIG_ON, BAND = [...I.BAND, "violinist"];
    const sp = Object.fromEntries([...BAND, "stage", "cafe"].map((k) => [k, px(k)]));
    // the table's left edge: the first column of its green top, outline included
    const table = (Math.min(...I.ART.cafe.frames[0].map((r) => r.indexOf("E")).filter((x) => x >= 0)) + 1) * 2;
    for (const k of I.BAND) {
      assert.ok(F.stage[k] >= 0 && F.stage[k] + sp[k].w <= sp.stage.w, `${k} on the stage`);
      assert.ok(F.stage.y + sp[k].h <= sp.stage.h, `${k} on the planks`);
    }
    for (const k of BAND) {
      assert.ok(F.cafe[k] + sp[k].w <= table && 70 + sp.violinist.w <= table, `${k} ends before the table (the violinist alone at 70)`);
      assert.ok(F.cafe.y + sp[k].h <= sp.cafe.h, `${k} in the café box`);
    }
  });
});
