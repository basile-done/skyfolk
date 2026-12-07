// Đurđevdan: the window on the calendar (the eve 5 May, the day 6 May, no
// afterglow), the scene of each part and time of day (plan), one short turn
// on the swing in wet or wild weather, what the weather changes (the
// swing's arc, the splashes, the decorations' states), and the sprite rules
// (the willow twig is the day palette's waist only; no red beside a blue
// and a white, by colour value; no yellow in the wreath or the herbs, so
// they are not Sânziene's).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "djurdjevdan-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
// The six cells: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (o = {}) => ({ family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, part: "day", dayIndex: 0, dark: false, ...o });
const every = function* () {
  for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) for (const part of ["lead", "day"]) yield ctx({ family, condition, band, phase, rising, part });
};

describe("Đurđevdan on the calendar", () => {
  test("5 May is the eve, 6 May the day; nothing on 4 or 7 May (2027–2031)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 5, 4), null, `${y}-05-04`);
      assert.deepEqual(beat(y, 5, 5), [ID, "lead", 0], `${y}-05-05`);
      assert.deepEqual(beat(y, 5, 6), [ID, "day", 0], `${y}-05-06`);
      assert.equal(beat(y, 5, 7), null, `${y}-05-07`);
    }
  });
  test("the facts: a fixed rule 6 May, one lead-up day, no afterglow, no phase limits, Serbia, nationwide, snow caps, its other names", () => {
    assert.deepEqual([...S.date.how], ["fixed", 5, 6, 5, 6]);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Đurđevdan");
    assert.deepEqual(S.aka, ["Ђурђевдан", "Djurdjevdan"]);
  });
  test("on with the Serbian calendar, off on a card that keeps the Romanian set; seasonal_preview picks each part", () => {
    const on = (cfg) => { const b = T.seasonFor(card({ ...cfg, preview: { date: "2028-05-06" } })); return b ? b.id : null; };
    assert.equal(on({ shows: { cultures: ["serbia"] } }), ID);
    assert.notEqual(on({}), ID);
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead`), [ID, "lead", 0]);
    assert.deepEqual(pick(`${ID}:day`), [ID, "day", 0]);
  });
  test("through the card on its real dates (this show alone)", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2027-05-05"), [ID, "lead", 0]);
    assert.deepEqual(at("2027-05-06"), [ID, "day", 0]);
    assert.equal(at("2027-05-04"), null);
    assert.equal(at("2027-05-07"), null);
  });
  test("the self-test looks for the young woman on a sunny afternoon and for the swing tree", () => {
    assert.equal(S.selftest.part, "day");
    assert.deepEqual(S.selftest.weather, { condition: "sunny", phase: "afternoon" });
    assert.equal(S.selftest.actor.select, '[data-sf-actor="girl"]');
    assert.deepEqual([S.selftest.decor.id, S.selftest.decor.min], ["djurdjevdan-swing", 1]);
  });
});

describe("the scene comes from the part and the time of day", () => {
  //                small     dawn      morning   afternoon dusk     evening
  const EVE = ["watch", "gather", "gather", "gather", "weave", "weave"];
  const DAY = ["hang", "mill", "swing", "swing", "down", "down"];
  test("a literal table of part × cell, in every family and band (the weather never changes the scene)", () => {
    for (const c of every()) {
      const k = CELLS.findIndex(([ph, r]) => ph === c.phase && r === c.rising), want = (c.part === "day" ? DAY : EVE)[k];
      assert.equal(I.plan(c).scene, want, JSON.stringify(c));
    }
  });
  test("a storm or hail by day: still the swing, one short turn", () => {
    for (const o of [{ family: "storm", condition: "lightning-rainy" }, { family: "rain", condition: "hail" }, { family: "exceptional", condition: "exceptional" }]) {
      const P = I.plan(ctx({ phase: "afternoon", rising: false, ...o }));
      assert.deepEqual([P.scene, P.rounds, P.swings], ["swing", 1, 1], JSON.stringify(o));
    }
    assert.deepEqual(["rounds", "swings"].map((k) => I.plan(ctx())[k]), [2, 3]);
  });
  test("an unknown phase or rising still gives a scene; every scene can come", () => {
    assert.equal(I.plan(ctx({ phase: undefined, rising: null })).scene, "swing");
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "down", "unknown rising: the evening");
    assert.equal(I.plan({}).scene, "gather", "no context: the eve, an unknown phase (as the morning)");
    const seen = new Set([...every()].map((c) => I.plan(c).scene));
    assert.deepEqual([...seen].sort(), [...I.SCENES].sort());
  });
});

describe("what the weather and the day change", () => {
  test("the cow: lying at night, wreathed on the day (not yet as the hanging starts), on another card behind the mill and the tree", () => {
    for (const c of every()) {
      const P = I.plan(c), night = c.phase === "night";
      assert.equal(P.cow === I.CW.LIE, night, JSON.stringify(c));
      assert.equal(P.cowWreath, c.part === "day" && P.scene !== "hang");
      assert.equal(P.cowAway, ["mill", "swing"].includes(P.scene));
    }
  });
  test("the gate stands only for the hanging (bare) and the evening (wreathed); the herbs only for the gathering and the eve's small hours", () => {
    for (const c of every()) {
      const P = I.plan(c);
      assert.equal(P.gate, P.scene === "hang" ? 0 : P.scene === "down" ? 1 : null);
      assert.equal(P.herbs, P.scene === "gather" || P.scene === "watch");
    }
  });
  test("the swing flies wider in the wind and barely in the rain; one short turn in rain, a storm, hail and exceptional weather", () => {
    const amp = (o) => I.plan(ctx({ phase: "afternoon", rising: false, ...o })).amp;
    assert.ok(amp({ family: "rain", condition: "rainy" }) < amp({}));
    assert.ok(amp({}) < amp({ family: "partly", condition: "windy" }));
    assert.ok(amp({ family: "partly", condition: "windy" }) <= amp({ family: "storm", condition: "lightning" }));
    for (const c of every()) {
      const short = ["rain", "storm", "exceptional"].includes(c.family) || c.condition === "hail", P = I.plan(c);
      assert.deepEqual([P.rounds, P.swings], short ? [1, 1] : [2, 3], JSON.stringify(c));
    }
  });
  test("three splashes in the heat, two otherwise; pale drops in a frost; the slip only on the eve, freezing and dry", () => {
    for (const c of every()) {
      const P = I.plan(c);
      assert.equal(P.splashes, c.band === "hot" ? 3 : 2);
      assert.equal(P.drip === "#eef6ff", c.band === "freezing");
      assert.equal(P.slip, c.part !== "day" && c.band === "freezing" && c.family !== "snow");
      assert.equal(P.snow, c.family === "snow");
    }
  });
});

describe("the sprites", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const sameSize = (frames, name) => frames.forEach((f, i) => { assert.equal(f.length, frames[0].length, `${name} ${i}`); f.forEach((r) => assert.equal(r.length, frames[0][0].length, `${name} ${i}: ${r}`)); });
  test("sizes and frame counts", () => {
    const want = { GIRL: [14, 20, 12], LAD: [14, 20, 9], KID: [10, 14, 8], COW: [22, 14, 6], HERBS: [8, 8, 2], BASKET: [8, 6, 4], WREATH: [9, 7, 4], MILL: [30, 26, 4], TREE: [32, 28, 1], RIG: [12, 17, 3] };
    for (const [k, [w, h, n]] of Object.entries(want)) {
      sameSize(I[k], k);
      assert.deepEqual([...size(I[k]), I[k].length], [w, h, n], k);
    }
    assert.deepEqual([I.GATE[0].length, I.GATE.length], [18, 22]);
  });
  test("the willow twig: the day palettes differ from the eve's in the waist (K) only", () => {
    for (const [eve, day] of [[I.DJ_PAL, I.DAY_PAL], [I.LAD_PAL, I.LAD_DAY], [I.KID_PAL, I.KID_DAY]]) {
      assert.deepEqual(Object.keys(eve).filter((k) => eve[k] !== day[k]), ["K"]);
      assert.equal(day.K, I.DJ_PAL.G);
    }
    for (const f of [...I.GIRL, ...I.LAD, ...I.KID]) assert.ok(f.some((r) => r.includes("K")), "every frame has its waist");
  });
  // By colour value, through each picture's own palette: a red (or a red
  // under any letter), a blue and a white never stand in one frame.
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const red = ([r, g, b]) => r > 150 && g < 90 && b < 90, blue = ([r, g, b]) => b > 150 && r < 110 && b - r > 80, white = (c) => c.every((v) => v > 225);
  test("the colour test can fail: the base red, blue and white are caught", () => {
    assert.ok(red(rgb("#d63a33")) && blue(rgb("#2d5ea8")) && white(rgb("#f6f6f2")));
  });
  test("no picture holds a red beside a blue and a white (by colour value); no yellow in the wreath or the herbs (not Sânziene's)", () => {
    for (const [k, a] of Object.entries(I.ART)) {
      const pal = a.pal || I.PAL;
      a.frames.forEach((f, i) => {
        const cs = [...new Set(f.join(""))].filter((ch) => ch !== "." && pal[ch]).map((ch) => rgb(pal[ch]));
        assert.ok(!(cs.some(red) && cs.some(blue) && cs.some(white)), `${k} ${i}`);
      });
    }
    for (const f of [...I.WREATH, ...I.HERBS]) assert.doesNotMatch(f.join(""), /y/);
  });
});
