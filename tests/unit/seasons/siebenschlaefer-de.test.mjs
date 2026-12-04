// Siebenschläfertag: its date (27 June, one day), the plan of a sequence
// (the scene by the phase of the day, the picture, the reaction and the end
// by the weather), the body's sheet, the special days and the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "siebenschlaefer-de";
const S = T.season(ID);
const { plan, sheetOf, DORMOUSE, DORMOUSE_WIND, ICONS, WEEK, BUBBLE, NEST, ART, F, NF, ICON } = S.internals;
// this show alone: other holidays must not change the test
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILY = T.SF.FAMILY, CONDITIONS = Object.keys(FAMILY), BANDS = T.SF.ORDER, PHASES = T.SF.PHASES;
const ctx = (o) => { const condition = o.condition || "sunny"; return { condition, family: FAMILY[condition], band: "mild", phase: "morning", rising: true, part: "day", ...o }; };
// every condition × band × phase (× rising at night)
function* every() {
  for (const condition of CONDITIONS) for (const band of BANDS) for (const phase of PHASES) for (const rising of phase === "night" ? [true, false, null] : [phase === "dawn" || phase === "morning"]) {
    yield ctx({ condition, band, phase, rising });
  }
}

describe("siebenschlaefer-de: the date", () => {
  test("27 June only, 2027–2031: no lead-up, no afterglow", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.equal(beat(y, 6, 26), null, `${y}-06-26`);
      assert.deepEqual(beat(y, 6, 27), [ID, "day", 0], `${y}-06-27`);
      assert.equal(beat(y, 6, 28), null, `${y}-06-28`);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
  test("the German calendar, nationwide; snow caps on", () => {
    const f = T.factsOf(S);
    assert.deepEqual(f.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
  });
});

describe("siebenschlaefer-de: the plan", () => {
  test("the scene follows the sun: woken in the morning, afternoon and at dusk; rounds at night and dawn", () => {
    for (const c of every()) assert.equal(plan(c).scene, ["night", "dawn"].includes(c.phase) ? "rounds" : "woken", `${c.condition} ${c.phase}`);
  });
  test("the picture is the weather now: the moon only on a clear night, the wind only for windy states", () => {
    const want = { clear: ICON.sun, partly: ICON.partly, cloudy: ICON.cloud, rain: ICON.rain, storm: ICON.storm, snow: ICON.snow, fog: ICON.fog, exceptional: ICON.odd };
    for (const c of every()) {
      const p = plan(c), windy = c.condition === "windy" || c.condition === "windy-variant";
      const icon = windy ? ICON.wind : c.family === "clear" && c.phase === "night" ? ICON.moon : want[c.family];
      assert.equal(p.icon, icon, `${c.condition} ${c.phase}`);
      assert.equal(p.icon === ICON.moon, c.family === "clear" && c.phase === "night");
      assert.equal(p.icon === ICON.wind, windy);
      assert.equal(p.reaction, windy ? "hold" : { clear: "bliss", partly: "shrug", cloudy: "yawn", rain: "wet", storm: "dash", snow: "sleep", fog: "peer", exceptional: "calm" }[c.family]);
    }
  });
  test("the end: home to the nest in a storm, in snow and in exceptional weather, always; a walk only at dusk and in the evening; cloud by day sends it back to bed", () => {
    for (const c of every()) {
      const p = plan(c), evening = c.phase === "night" && c.rising !== true, at = `${c.condition} ${c.phase} ${c.rising}`;
      if (["storm", "snow", "exceptional"].includes(c.family)) assert.equal(p.end, "nest", at);
      if (p.end === "walk") assert.ok(c.phase === "dusk" || evening, at);
      if (c.family === "cloudy" && c.phase !== "night") assert.equal(p.end, "nest", at);
      if (c.family === "clear") assert.equal(p.end, c.phase === "dusk" || evening ? "walk" : "nest", at);
      if (c.family === "rain") assert.equal(p.end, evening ? "walk" : "nest", at);
    }
    assert.equal(plan(ctx({ condition: "cloudy", phase: "night", rising: false })).end, "walk", "cloud at night: the phase's end");
    assert.equal(plan(ctx({ condition: "rainy", phase: "night", rising: false })).droop, true, "the evening in rain: it walks off drooping");
  });
  test("the nest at the end: a leaf roof in rain and storm, snowed over in snow; the sprawl flat on its belly in the heat", () => {
    for (const c of every()) {
      const p = plan(c);
      assert.equal(p.roof, c.family === "snow" ? NF.snowed : ["rain", "storm"].includes(c.family) ? NF.roof : NF.home);
      assert.equal(p.sprawl, c.band === "hot" ? F.flat : F.back);
    }
    assert.equal(plan(ctx({ band: "warm" })).sprawlMs, 3500);
    assert.equal(plan(ctx({ band: "mild" })).sprawlMs, 2500);
  });
  test("the phases: lively and an extra hop in the evening, slow with a yawn in the small hours, slow at dawn; a stretch at dusk", () => {
    const at = (phase, rising, o = {}) => plan(ctx({ phase, rising, ...o }));
    assert.deepEqual([at("night", false).speed, at("night", false).hop, at("night", false).sleepy], [80, true, false]);
    assert.deepEqual([at("night", null).speed, at("night", null).hop], [80, true], "rising unknown: the evening");
    assert.deepEqual([at("night", true).speed, at("night", true).hop, at("night", true).sleepy], [55, false, true]);
    assert.deepEqual([at("dawn", true).speed, at("dawn", true).sleepy], [55, false]);
    assert.equal(at("dusk", false).stretch, true);
    assert.equal(at("morning", true).stretch, false);
    assert.equal(at("afternoon", false, { band: "hot" }).yawnMs, 2 * at("morning", true).yawnMs, "the yawn held twice as long on a hot afternoon");
    assert.equal(at("night", false, { condition: "lightning" }).speed, 80 * 1.5, "a storm: hurry");
  });
  test("the bands: a frost wraps the tail and slips when dry, the cold shivers; the Zs slow in warmth and snow", () => {
    assert.deepEqual([plan(ctx({ band: "freezing" })).wrap, plan(ctx({ band: "freezing" })).slip], [true, true]);
    assert.equal(plan(ctx({ band: "freezing", condition: "snowy" })).slip, false);
    assert.equal(plan(ctx({ band: "cold" })).shiver, true);
    assert.equal(plan(ctx({})).zEvery, 1600);
    assert.equal(plan(ctx({ band: "warm" })).zEvery, 2000);
    assert.equal(plan(ctx({ condition: "snowy" })).zEvery, 2600);
  });
  test("later sequences: faster counting; in snow the short sequence; exceptional weather pops one week only", () => {
    assert.deepEqual([plan(ctx({})).pop, plan(ctx({}), 1).pop], [350, 200]);
    assert.equal(plan(ctx({ condition: "snowy" }), 1).short, true);
    assert.equal(plan(ctx({ condition: "snowy" })).short, false);
    assert.equal(plan(ctx({ condition: "rainy" }), 2).short, false);
    assert.equal(plan(ctx({ condition: "exceptional" })).weeks, 1);
    assert.equal(plan(ctx({ condition: "sunny" })).weeks, 7);
  });
  test("sheetOf: shining eyes only at night, the wind's sheet only when windOf is 2 or more", () => {
    const { windOf } = T.TOOLKIT;
    for (const c of every()) {
      const sh = sheetOf(c);
      assert.equal(/Night/.test(sh), c.phase === "night", `${c.condition} ${c.phase}`);
      assert.equal(/Wind/.test(sh), windOf(c) >= 2, `${c.condition}`);
      assert.ok(sh in ART, sh);
      assert.equal(plan(c).sheet, sh);
    }
  });
});

describe("siebenschlaefer-de: special days", () => {
  // (a) all night; (b) morning and afternoon only; (c) night, dawn, dusk, night; (d) dawn, morning, afternoon, dusk
  const N0 = ["night", true], N1 = ["night", false];
  const DAYS = {
    a: [N0, N0, N1, N1], b: [["morning", true], ["afternoon", false]],
    c: [N0, ["dawn", true], ["dusk", false], N1], d: [["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]],
  };
  // what play() reads from the plan to tell a whole sequence: a scene, a
  // picture for the bubble and the weeks, at least one week, a reaction and an end
  const REACTIONS = ["bliss", "shrug", "hold", "yawn", "wet", "dash", "sleep", "peer", "calm"];
  for (const [k, steps] of Object.entries(DAYS)) test(`(${k}) ${steps.map((s) => s[0]).join(", ")}: every step has a whole sequence that reads the sky`, () => {
    for (const condition of CONDITIONS) for (const [phase, rising] of steps) for (const later of [0, 1]) {
      const p = plan(ctx({ condition, phase, rising }), later), at = `${condition} ${phase} ${later}`;
      assert.equal(p.scene, ["night", "dawn"].includes(phase) ? "rounds" : "woken", at);
      assert.ok(Number.isInteger(p.icon) && p.icon >= 0 && p.icon < ICONS.length, at);
      assert.ok(p.weeks >= 1, at);
      assert.ok(REACTIONS.includes(p.reaction), at);
      assert.ok(["nest", "walk"].includes(p.end), at);
      assert.ok(p.sheet in ART, at);
    }
  });
});

describe("siebenschlaefer-de: art", () => {
  test("the dormouse: 15 frames of 18 × 14 in each sheet (walk, jump, slip first); the wind changes only the tail", () => {
    for (const k of ["dormouse", "dormouseWind", "dormouseNight", "dormouseNightWind"]) {
      const fr = ART[k].frames;
      assert.equal(fr.length, 15, k);
      for (const f of fr) { assert.equal(f.length, 14, k); for (const r of f) assert.equal(r.length, 18, k); }
    }
    assert.equal(ART.dormouseNight.frames, DORMOUSE);
    assert.equal(ART.dormouseWind.frames, DORMOUSE_WIND);
    for (let i = 0; i < 6; i++) assert.ok(DORMOUSE[i].some((r) => /[GH]/.test(r)), `frame ${i} drawn`);
    for (let i = 0; i < 4; i++) assert.deepEqual(DORMOUSE[i].slice(0, 12), DORMOUSE[0].slice(0, 12), "the walk changes only the legs");
    assert.notDeepEqual(DORMOUSE[F.jump].slice(12), DORMOUSE[0].slice(12));
    assert.ok(ART.dormouseNight.pal.k !== ART.dormouse.pal.k, "night: the eyes shine");
    for (let i = 0; i < 15; i++) assert.ok(DORMOUSE[i].join("") !== DORMOUSE_WIND[i].join("") || i === F.ball, `wind frame ${i}`);
  });
  test("the pictures: 10 of each, the bubble holding the same picture as the week; the nest's six frames", () => {
    assert.equal(ICONS.length, 10);
    assert.equal(ART.bubble.frames.length, 10);
    assert.equal(ART.weekIcon.frames.length, 10);
    for (let i = 0; i < 10; i++) {
      assert.deepEqual(WEEK[i].slice(1), ICONS[i]);
      assert.deepEqual(BUBBLE[i].slice(1, 7).map((r) => r.slice(3, 10)).join("").replace(/n/g, "."), ICONS[i].join(""), `bubble ${i}`);
    }
    for (const f of WEEK) assert.deepEqual([f.length, f[0].length], [7, 7]);
    for (const f of BUBBLE) assert.deepEqual([f.length, f[0].length], [11, 13]);
    assert.equal(NEST.length, 6);
    for (const f of NEST) assert.deepEqual([f.length, f[0].length], [8, 16]);
  });
  test("every sprite: frames of one size, only its palette's characters", () => {
    for (const [k, d] of Object.entries(ART)) {
      const pal = d.pal || T.TOOLKIT.PAL, w = d.frames[0][0].length, h = d.frames[0].length;
      for (const f of d.frames) {
        assert.equal(f.length, h, k);
        for (const r of f) { assert.equal(r.length, w, k); for (const ch of r) assert.ok(ch === "." || ch in pal, `${k}: ${ch}`); }
      }
    }
  });
  test("exactly one character: the only actor of the show is the dormouse", () => {
    const src = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
    const names = [...src.matchAll(/name: "([a-z0-9-]+)"/g)].map((m) => m[1]);
    assert.deepEqual([...new Set(names)], ["dormouse"]);
    assert.equal((src.match(/C\.actor\(/g) || []).length, (src.match(/C\.actor\([^)]*ACTOR\.name/g) || []).length, "every actor is the dormouse");
    assert.doesNotMatch(src, /run\.actor\(/);
  });
});
