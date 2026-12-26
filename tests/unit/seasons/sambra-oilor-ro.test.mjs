// Sâmbra oilor (the measuring of the milk): the five-day window around the
// first Sunday of May (the Sunday after when that is Orthodox Easter), the story's choices per part, phase and weather, and
// the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("sambra-oilor-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "morning", dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BEATS = [["lead", 0], ["lead", 1], ["day", 0], ["after", 0], ["after", 1]];
const wx = (family, extra = {}) => ({ family, condition: FAMILIES[family], ...extra });
const P = (part, i, extra, s) => I.plan(ctx(part, i, extra), s);

describe("Sâmbra oilor on the calendar: the first Sunday of May, the Sunday after when it is Orthodox Easter", () => {
  test("2028: lead 5–6 May, the day Sunday 7 May, afterglow 8–9 May", () => {
    assert.equal(beat(2028, 5, 4), null);
    assert.deepEqual(beat(2028, 5, 5), ["sambra-oilor-ro", "lead", 0]);
    assert.deepEqual(beat(2028, 5, 6), ["sambra-oilor-ro", "lead", 1]);
    assert.deepEqual(beat(2028, 5, 7), ["sambra-oilor-ro", "day", 0]);
    assert.deepEqual(beat(2028, 5, 8), ["sambra-oilor-ro", "after", 0]);
    assert.deepEqual(beat(2028, 5, 9), ["sambra-oilor-ro", "after", 1]);
    assert.equal(beat(2028, 5, 10), null);
  });
  test("2029 (6 May), 2030 (5 May), 2031 (4 May), 2033 (1 May); lead-ups may start in April", () => {
    assert.deepEqual(beat(2033, 5, 1), ["sambra-oilor-ro", "day", 0]);
    assert.deepEqual(beat(2033, 4, 29), ["sambra-oilor-ro", "lead", 0]);
    assert.deepEqual(beat(2029, 5, 6), ["sambra-oilor-ro", "day", 0]);
    assert.deepEqual(beat(2030, 5, 5), ["sambra-oilor-ro", "day", 0]);
    assert.deepEqual(beat(2031, 5, 4), ["sambra-oilor-ro", "day", 0]);
    assert.deepEqual(beat(2031, 5, 6), ["sambra-oilor-ro", "after", 1]);
  });
  test("Orthodox Easter years (2027, 2032, 2040, 2043): the Sunday after Easter, the window a week later", () => {
    assert.deepEqual(beat(2027, 5, 2), null, "Easter Sunday 2027 is not its day");
    assert.deepEqual(beat(2027, 5, 7), ["sambra-oilor-ro", "lead", 0]);
    assert.deepEqual(beat(2027, 5, 9), ["sambra-oilor-ro", "day", 0]);
    assert.deepEqual(beat(2027, 5, 11), ["sambra-oilor-ro", "after", 1]);
    for (const [y, d] of [[2032, 9], [2040, 13], [2043, 10]]) assert.deepEqual(beat(y, 5, d), ["sambra-oilor-ro", "day", 0], `${y}`);
  });
  test("the day is always a Sunday between 1 and 14 May, never Orthodox Easter Sunday, 1950–2100", () => {
    for (let y = 1950; y <= 2100; y++) {
      let n = null;
      for (let d = 1; d <= 14 && n == null; d++) { const b = T.resolveDate(T.DAY.num(y, 5, d), [S]); if (b && b.part === "day") n = d; }
      assert.ok(n != null, `${y}`);
      assert.equal(T.DAY.date(T.DAY.num(y, 5, n)).getDay(), 0, `${y}`);
      assert.notEqual(T.DAY.num(y, 5, n), T.CALENDAR.orthodoxEaster(y), `${y}`);
      if (n > 7) assert.equal(T.DAY.num(y, 5, n) - 7, T.CALENDAR.orthodoxEaster(y), `${y}: a week late only after Easter`);
    }
  });
  test("in an Easter year its lead-up meets Paște's afterglow and its day takes turns with Junii Brașovului's", () => {
    const easter = T.makeSeason({ id: "stand-in-easter", date: T.DATE.orthodoxEaster(0, 3), play: async () => {} });
    const junii = T.makeSeason({ id: "stand-in-junii", date: T.DATE.orthodoxEaster(7), play: async () => {} });
    const on = (m, d) => T.resolveAll(T.DAY.num(2027, m, d), [easter, junii, S]).map((b) => [b.id, b.part]);
    assert.deepEqual(on(5, 2), [["stand-in-easter", "day"]]);
    assert.deepEqual(on(5, 9), [["sambra-oilor-ro", "day"], ["stand-in-junii", "day"]], "the Sunday after Easter: they take turns");
  });
  test("seasonal_preview picks each beat; the facts", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("sambra-oilor-ro:lead"), ["lead", 0]);
    assert.deepEqual(pick("sambra-oilor-ro:lead:1"), ["lead", 1]);
    assert.deepEqual(pick("sambra-oilor-ro:day"), ["day", 0]);
    assert.deepEqual(pick("sambra-oilor-ro:after:1"), ["after", 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 2]);
    assert.equal(S.name, "Sâmbra oilor");
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.region, ["Maramureș", "Țara Oașului"]);
  });
});

describe("the story, part by part", () => {
  test("what he carries: a rail, firewood, the pail, nothing (the horn slung) on the climb", () => {
    assert.deepEqual([P("lead", 0).carry, P("lead", 1).carry, P("day", 0).carry, P("after", 0).carry, P("after", 1).carry], ["rail", "faggot", "pail", null, null]);
  });
  test("the scenes: build, eve, measure or meal, climb, pasture", () => {
    assert.equal(P("lead", 0).scene, "build");
    assert.equal(P("lead", 1).scene, "eve");
    assert.equal(P("day", 0, {}, { r: 0.1 }).scene, "measure");
    assert.equal(P("day", 0, { phase: "afternoon" }, { r: 0.9 }).scene, "meal");
    assert.equal(P("after", 0).scene, "climb");
    assert.equal(P("after", 1).scene, "pasture");
  });
  test("the flock: two to four sheep and no ram on lead 0; the ram and exactly one black ewe on the day and the climb; the dog always last", () => {
    for (const r2 of [0, 0.4, 0.7, 0.99]) for (const r3 of [0.1, 0.9]) {
      const f = P("lead", 0, {}, { r2, r3 }).flock, sheep = f.filter((k) => k !== "dog");
      assert.ok(sheep.length >= 2 && sheep.length <= 4, `${r2}`);
      assert.ok(!f.includes("ram"));
      assert.equal(f[f.length - 1], "dog");
      assert.equal(f.filter((k) => k === "eweDark").length, sheep.length >= 3 ? 1 : 0);
      for (const [part, i] of [["day", 0], ["after", 0]]) {
        const g = P(part, i, {}, { r: 0.1, r2, r3 }).flock;
        assert.equal(g[0], "ram", part);
        assert.equal(g.filter((k) => k === "eweDark").length, 1, part);
        assert.equal(g[g.length - 1], "dog", part);
        assert.ok(g.includes("lamb"), part);
      }
    }
    assert.ok(P("after", 0, {}, { r2: 0.1 }).flock.length > P("day", 0, {}, { r: 0.1, r2: 0.1 }).flock.length, "the climb's flock is the biggest");
    assert.ok(P("lead", 0, {}, { r3: 0.1 }).flock.includes("lamb"));
    assert.ok(!P("lead", 0, {}, { r3: 0.9 }).flock.includes("lamb"));
  });
  test("the fence: 0 while it goes up, 2 (the gap and lean-to) on the eve and the day, 3 (open) on the climb, none on the mountain", () => {
    assert.deepEqual(BEATS.map(([p, i]) => P(p, i).fence), [0, 2, 2, 3, null]);
  });
  test("the fire: laid on the eve by day, lit at dusk, burning at night; burning all the day; embers on the climb; glow only at dusk, at night and in fog", () => {
    assert.equal(P("lead", 0).fire, null);
    assert.equal(P("lead", 1).fire, "laid");
    assert.equal(P("lead", 1, { phase: "dusk" }).fire, "lighting");
    assert.equal(P("lead", 1, { phase: "night" }).fire, "burning");
    for (const phase of PHASES) assert.equal(P("day", 0, { phase }).fire, "burning", phase);
    assert.equal(P("after", 0).fire, "embers");
    assert.equal(P("after", 1, { phase: "night" }).fire, "burning");
    assert.equal(P("after", 1).fire, null);
    for (const [part, i] of BEATS) for (const phase of PHASES) for (const family of Object.keys(FAMILIES)) {
      const p = P(part, i, { phase, family, condition: FAMILIES[family] });
      if (p.glow) assert.ok(phase === "dusk" || phase === "night" || family === "fog", `${part}:${i} ${phase} ${family}`);
      if (p.glow) assert.notEqual(p.fire, "laid");
    }
    assert.equal(P("day", 0, { phase: "dusk" }).glow, true);
    assert.equal(P("day", 0).glow, false, "a day fire has no glow");
    assert.equal(P("day", 0, wx("fog")).glow, true);
  });
  test("the day: only the measuring at dawn (opened by the horn); else the two take turns, whatever the chances; no meal in a storm", () => {
    const scenes = (phase, o = {}) => [0, 1, 2, 3].map((step) => P("day", 0, { phase, ...o }, { r: 0.5, step }).scene);
    for (const r of [0, 0.25, 0.5, 0.75, 0.99]) for (const step of [0, 1]) assert.equal(P("day", 0, { phase: "dawn" }, { r, step }).scene, "measure");
    assert.equal(P("day", 0, { phase: "dawn" }).horn, true);
    for (const phase of ["night", "morning"]) assert.deepEqual(scenes(phase), ["measure", "meal", "measure", "meal"], phase);
    for (const phase of ["afternoon", "dusk"]) assert.deepEqual(scenes(phase), ["meal", "measure", "meal", "measure"], phase);
    for (const r of [0, 0.5, 0.99]) for (const step of [0, 1]) assert.equal(P("day", 0, wx("storm", { phase: "afternoon" }), { r, step }).scene, "measure");
  });
  test("exceptional weather and no cards for the fold still measure; the fold needs a card 280 px wide", () => {
    for (const f of ["storm", "exceptional"]) assert.equal(P("day", 0, wx(f, { phase: "afternoon" })).scene, "measure", f);
    assert.equal(P("day", 0, { phase: "afternoon" }, { bare: true }).scene, "measure");
    assert.equal(I.FOLD_W, 280);
    assert.equal(I.bareOf([]), true);
    assert.equal(I.bareOf([{ width: 170 }, { width: 172 }]), true, "a phone of half-width tiles: no fold, the walk tells it");
    assert.equal(I.bareOf([{ width: 170 }, { width: 358 }]), false);
  });
  test("the fold's spots: nothing on the fire, the dog clear of it, the queue clear of both, the pen right of the fence, from 268 px on", () => {
    // painted widths (art px and the outline, at scale 2), as sprites() gives them
    const S = Object.fromEntries(Object.entries(I.ART).map(([k, v]) => [k, { w: (v.frames[0][0].length + (v.ring === false ? 0 : 2)) * (v.scale || 2) }]));
    const r = (x, sp) => [x, x + sp.w];
    const apart = (a, b) => a[1] <= b[0] || b[1] <= a[0];
    for (const W of [268, 330, 372, 520, 900]) {
      const L = I.layout(W, S), x = (at, k) => I.spotX(L, S, at, k);
      const fire = [L.fireC - S.fire.w / 2, L.fireC + S.fire.w / 2], dog = r(x("dog"), S.dog), fence = [L.fence, L.fenceR];
      assert.ok(apart(dog, fire), `${W}: the dog beside the fire`);
      for (const k of [0, 1, 2]) {
        const e = r(x("wait", k), S.ewe);
        assert.ok(apart(e, fire) && apart(e, dog) && e[1] <= L.fence, `${W}: waiting ewe ${k} ${e}`);
        assert.ok(x("pen", k) >= L.fenceR - 4 && x("pen", k) + S.ewe.w <= W, `${W}: pen ${k}`);
      }
      assert.ok(x("wait", 0) > x("wait", 1) && x("wait", 1) > x("wait", 2), `${W}: the queue in order`);
      for (const at of ["spread", "woman", "dance"]) assert.ok(apart(r(x(at), at === "spread" ? S.spread : S.baci), fire) && x(at) + S.baci.w <= L.fence + 20, `${W}: ${at} (before the gap)`);
      assert.ok(apart(r(x("spread"), S.spread), r(x("woman"), S.woman)) && apart(r(x("woman"), S.woman), [x("dance"), x("dance") + S.baci.w]), `${W}: the meal side by side`);
      assert.ok(x("lamb") >= L.fenceR && x("lamb") + S.lamb.w <= W, `${W}: the lamb inside`);
      assert.ok(Number.isFinite(x("pet", 0)) && x("pet", 0) > x("wait", 0), `${W}: he kneels beside the ewe`);
      assert.ok(apart(fence, fire) && fence[1] <= W, `${W}: the fence`);
    }
  });
  test("the fold's spots: a milked ewe stands clear of the shepherd kneeling at the gate, short of the lamb's far side", () => {
    const S = Object.fromEntries(Object.entries(I.ART).map(([k, v]) => [k, { w: (v.frames[0][0].length + (v.ring === false ? 0 : 2)) * (v.scale || 2) }]));
    for (const W of [372, 520, 900]) {
      const L = I.layout(W, S), milk = I.spotX(L, S, "milk");
      for (const k of [0, 1, 2]) {
        const x = I.spotX(L, S, "milked", k);
        assert.ok(x >= milk + S.baci.w, `${W}: milked ewe ${k} at ${x}, the shepherd to ${milk + S.baci.w}`);
        assert.ok(x + S.ewe.w <= L.lamb && x + S.ewe.w <= W, `${W}: milked ewe ${k} before the lamb`);
      }
      assert.ok(I.spotX(L, S, "milked", 1) - I.spotX(L, S, "milked", 0) >= 20, `${W}: each can be seen`);
    }
    const narrow = I.layout(268, S);
    for (const k of [0, 1, 2]) assert.ok(I.spotX(narrow, S, "milked", k) + S.ewe.w <= 268, "on the card");
  });
  test("the measuring: two or three ewes milked; one in a storm; a tally that starts at 0–4", () => {
    assert.equal(P("day", 0, {}, { r: 0.1, r2: 0.9 }).milk, 2);
    assert.equal(P("day", 0, {}, { r: 0.1, r2: 0.1 }).milk, 3);
    assert.equal(P("day", 0, wx("storm"), { r: 0.1 }).milk, 1);
    for (const r of [0, 0.3, 0.6, 0.99]) { const t = P("day", 0, {}, { r }).tally; assert.ok(t >= 0 && t <= 4, `${r}`); }
  });
  test("the meal: the woman, the fiddle and the dance by day; quiet at night (no woman, no dance, a slow fiddle one time in two)", () => {
    const m = P("day", 0, { phase: "afternoon" }, { r: 0.9, r3: 0.2 });
    assert.deepEqual([m.woman, m.dance, m.fiddle, m.small], [true, true, 320, "dog"]);
    assert.equal(P("day", 0, { phase: "afternoon" }, { r: 0.9, r3: 0.8 }).small, "lamb");
    const q = P("day", 0, { phase: "night" }, { r: 0.9, r3: 0.2, step: 1 });
    assert.deepEqual([q.quiet, q.woman, q.dance, q.fiddle], [true, false, false, 600]);
    assert.equal(P("day", 0, { phase: "night" }, { r: 0.9, r3: 0.8, step: 1 }).fiddle, 0);
  });
  test("the eve: the fire lit at dusk, fed at night, the gate tried by day; the dog's round; the firewood walk one time in three", () => {
    assert.equal(P("lead", 1, { phase: "dusk" }).eve, "light");
    assert.equal(P("lead", 1, { phase: "night" }).eve, "feed");
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(P("lead", 1, { phase }).eve, "gate");
    assert.equal(P("lead", 1).dogRound, true);
    assert.equal(P("lead", 1, {}, { r3: 0.1 }).pass.carry, "faggot");
    assert.equal(P("lead", 1, {}, { r3: 0.9 }).pass, null);
  });
  test("the climb: the lamb lags one time in three, the dog behind it; the woman waves in daylight only", () => {
    const lagging = P("after", 0, {}, { r3: 0.1 }).pass.flock;
    assert.equal(lagging.find((m) => m.k === "lamb").late, 1500);
    assert.equal(lagging[lagging.length - 1].k, "dog");
    assert.equal(P("after", 0, {}, { r3: 0.9 }).pass.flock.find((m) => m.k === "lamb").late, undefined);
    assert.equal(P("after", 0).wave, true);
    assert.equal(P("after", 0, { phase: "night" }).wave, false);
  });
  test("the mountain: the horn at dawn and dusk, the cheese by day, a camp at night; the dog makes its round (with the lamb, without cards)", () => {
    assert.deepEqual(PHASES.map((phase) => P("after", 1, { phase }).beat), ["camp", "horn", "cheese", "cheese", "horn"]);
    assert.deepEqual([P("after", 1).pass.who, P("after", 1).flock], ["dog", []]);
    assert.deepEqual(P("after", 1, {}, { bare: true }).flock, ["lamb"]);
  });
  test("without cards for the fold everything is told by the walk: the day always measures, the eve brings the firewood", () => {
    assert.equal(P("day", 0, { phase: "afternoon" }, { r: 0.99, bare: true }).scene, "measure");
    assert.equal(P("lead", 1, {}, { r3: 0.9, bare: true }).pass.carry, "faggot");
    assert.equal(P("lead", 1, {}, { bare: true }).dogRound, false);
  });
});

describe("phases", () => {
  test("no part waits for a phase", () => {
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
  });
  const days = { "(a) night only": ["night"], "(b) morning and afternoon": ["morning", "afternoon"], "(c) night, dawn, dusk, night": ["night", "dawn", "dusk", "night"], "(d) dawn to dusk, no night": ["dawn", "morning", "afternoon", "dusk"] };
  for (const [name, list] of Object.entries(days)) {
    test(`${name}: every part's plan is complete (a scene, and a walk or the fold)`, () => {
      for (const [part, i] of BEATS) for (const phase of list) for (const r of [0.05, 0.5, 0.95]) for (const bare of [false, true]) {
        const p = I.plan(ctx(part, i, { phase }), { r, r2: r, r3: r, bare }), at = `${part}:${i} ${phase} ${r} ${bare}`;
        assert.ok(p.scene, at);
        assert.ok(p.pass || (!bare && (p.fence != null || p.scene === "pasture")), at);
      }
    });
  }
});

describe("weather and temperature", () => {
  test("the dress: the hood in rain and storms, never an umbrella; the cloak in the cold, a frost and snow; dark glasses in the heat; nothing extra when cool or mild", () => {
    for (const f of ["rain", "storm"]) for (const band of BANDS) assert.deepEqual(I.dressOf(ctx("day", 0, wx(f, { band }))), { hood: true, cloak: false, snow: false, shades: false }, `${f} ${band}`);
    for (const band of ["freezing", "cold"]) assert.equal(I.dressOf(ctx("day", 0, { band })).cloak, true, band);
    assert.deepEqual(I.dressOf(ctx("day", 0, wx("snow", { band: "mild" }))), { hood: false, cloak: true, snow: true, shades: false });
    assert.equal(I.dressOf(ctx("day", 0, { band: "hot" })).shades, true);
    for (const band of ["cool", "mild", "warm"]) assert.deepEqual(I.dressOf(ctx("day", 0, { band })), { hood: false, cloak: false, snow: false, shades: false }, band);
    const text = readFileSync(new URL("../../../src/seasons/sambra-oilor-ro.js", import.meta.url), "utf8");
    const dress = text.slice(text.indexOf("function dressBaci"), text.indexOf("// The baci's walk"));
    assert.ok(!/umbrella/.test(dress.replace(/\/\/.*$/gm, "")), "dressBaci passes no umbrella");
  });
  test("the umbrella is the woman's: the fold draws the shared one over her in rain and storms, and the header says so beside his \"never an umbrella\"", () => {
    const text = readFileSync(new URL("../../../src/seasons/sambra-oilor-ro.js", import.meta.url), "utf8");
    const stage = text.slice(text.indexOf("function drawStage"), text.indexOf("// The element of a figure in the fold"));
    assert.match(stage, /if \(D\.woman\) \{\n[^\n]*\n[^\n]*"wo"[^\n]*\n\s*if \(WET\(c\)\) h \+= imgHtml\(sharedArt\(\)\.umbrella/, "the umbrella drawn with the woman");
    const head = text.slice(0, text.indexOf("// ---- art")).replace(/\/\/ ?/g, "").replace(/\s+/g, " ");
    assert.match(head, /never takes an umbrella, while the woman \(at the meal, or waving them off\) holds the shared blue one/);
    assert.match(head, /never an umbrella for him, while the woman holds the shared blue umbrella/);
  });
  test("the gap between the animals: 18 px in a storm and in fog, else 26", () => {
    for (const f of Object.keys(FAMILIES)) assert.equal(I.gapOf(ctx("day", 0, wx(f))), f === "storm" || f === "fog" ? 18 : 26, f);
  });
  test("rain: the sheep shake, his hat over the pail, the meal under the lean-to without a dance", () => {
    const m = P("day", 0, wx("rain"), { r: 0.1 });
    assert.deepEqual([m.shake, m.hat], [true, true]);
    const meal = P("day", 0, wx("rain", { phase: "afternoon" }), { r: 0.9 });
    assert.deepEqual([meal.scene, meal.shelter, meal.dance], ["meal", true, false]);
  });
  test("storm: the dog barks; fog: the lantern by day, the ram's bell, one ewe trails late", () => {
    assert.equal(P("day", 0, wx("storm")).bark, true);
    const f = P("day", 0, wx("fog"), { r: 0.1 });
    assert.deepEqual([f.lantern, f.bell], [true, true]);
    assert.ok(f.pass.flock.some((m) => m.k.startsWith("ewe") && m.late === 1200));
    assert.equal(P("day", 0).lantern, false);
    assert.equal(P("day", 0, { phase: "night" }).lantern, true);
  });
  test("exceptional weather keeps the flock in: no walk across the cards in any part (unless there are no cards at all)", () => {
    for (const [part, i] of BEATS) for (const phase of PHASES) {
      const p = P(part, i, wx("exceptional", { phase }), { r3: 0.1 });
      assert.equal(p.pass, null, `${part}:${i} ${phase}`);
      assert.ok(p.kept);
    }
    assert.equal(P("day", 0, wx("exceptional"), { r: 0.9 }).scene, "measure");
    assert.equal(P("day", 0, wx("exceptional")).milk, 1);
    assert.ok(P("day", 0, wx("exceptional"), { bare: true }).pass);
  });
  test("the bands: breath for all in a frost, the baci's alone in the cold; the dog pants when warm; hot afternoons rest (one ewe, no dance, the branch)", () => {
    assert.equal(P("day", 0, { band: "freezing" }).breath, "all");
    assert.equal(P("day", 0, { band: "freezing" }).steam, true);
    assert.equal(P("day", 0, { band: "cold" }).breath, "baci");
    assert.equal(P("day", 0).breath, null);
    assert.equal(P("day", 0, { band: "warm" }).pant, true);
    const hot = P("day", 0, { band: "hot", phase: "afternoon" }, { r: 0.1, step: 1 });
    assert.deepEqual([hot.rest, hot.milk], [true, 1]);
    const meal = P("day", 0, { band: "hot", phase: "afternoon" }, { r: 0.9 });
    assert.deepEqual([meal.dance, meal.branch], [false, true]);
    assert.equal(P("day", 0, { band: "hot", phase: "morning" }, { r: 0.1 }).rest, false, "only the afternoon rests");
  });
  test("every family, band and phase gives a complete plan on every day", () => {
    for (const [part, i] of BEATS) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) {
      const p = I.plan(ctx(part, i, { family, condition, band, phase }), { r: Math.random(), r2: Math.random(), r3: Math.random() });
      assert.ok(p.scene, `${part}:${i} ${family} ${band} ${phase}`);
      if (p.pass && p.pass.who === "baci") assert.equal(p.flock[p.flock.length - 1], "dog");
    }
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("every frame of every sprite the same size; only palette colours", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = size(d.frames), pal = d.pal;
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const ch of r) assert.ok(ch === "." || ch in pal, `${name}: ${ch}`); }
      }
    }
  });
  test("the sizes the design gives", () => {
    const want = { baci: [16, 22, 15], ewe: [13, 10, 10], ram: [15, 11, 7], lamb: [8, 7, 7], dog: [14, 10, 10], woman: [13, 21, 4], ceteras: [13, 21, 3], strunga: [34, 12, 4], pail: [7, 8, 5], caramb: [3, 13, 4], raboj: [4, 12, 6], fire: [11, 10, 5], ceaun: [9, 9, 2], spread: [16, 6, 3], cas: [6, 9, 2], trambita: [22, 3, 1], lantern: [5, 6, 1], tuft: [7, 4, 3], rail: [12, 2, 1], faggot: [6, 4, 1] };
    for (const [name, [w, h, n]] of Object.entries(want)) assert.deepEqual([...size(I.ART[name].frames), I.ART[name].frames.length], [w, h, n], name);
    assert.deepEqual(size([I.CALL]), [5, 5]);
  });
  test("the black ewe is the ewe's own frames in another palette", () => {
    assert.equal(I.ART.eweDark.frames, I.ART.ewe.frames);
    assert.notEqual(I.ART.eweDark.pal.f, I.ART.ewe.pal.f);
  });
  test("the overlays sit on their body's outlined grid, a frame for every frame, something on each", () => {
    const pairs = { baciCloak: "baci", baciHood: "baci", baciSnow: "baci", baciShades: "baci", eweSnow: "ewe", eweWet: "ewe", ramSnow: "ram", ramWet: "ram", lambSnow: "lamb", dogSnow: "dog", womanSnow: "woman" };
    for (const [o, b] of Object.entries(pairs)) {
      const [w, h] = size(I.ART[b].frames);
      assert.equal(I.ART[o].ring, false, o);
      assert.equal(I.ART[o].frames.length, I.ART[b].frames.length, o);
      assert.deepEqual(size(I.ART[o].frames), [w + 2, h + 2], o);
      assert.ok(I.ART[o].frames.every((f) => f.some((r) => /[^.]/.test(r))), `${o}: something on every frame`);
    }
  });
  test("the cloak, hood and wet overlays are drawn on the core's grid: rows of text, clear but for their marks; no grid of the show's own", () => {
    const text = readFileSync(new URL("../../../src/seasons/sambra-oilor-ro.js", import.meta.url), "utf8");
    assert.ok(!/\b(?:const|let|function)\s+grid\b/.test(text), "the core's grid(w, h), not a local one");
    for (const o of ["baciCloak", "baciHood", "eweWet", "ramWet"]) for (const f of I.ART[o].frames) assert.ok(f.every((r) => typeof r === "string"), o);
    // the wet ewe, worked out by hand on a clear outlined grid: its lowest
    // fleece row darkened, a drop under each end of it
    I.EWE.forEach((f, k) => {
      let low = -1;
      f.forEach((r, y) => { if (/[fi]/.test(r)) low = y; });
      const xs = [...f[low]].map((c, x) => (c === "f" || c === "i" ? x : -1)).filter((x) => x >= 0);
      const want = Array.from({ length: f.length + 2 }, () => [...".".repeat(f[0].length + 2)]);
      xs.forEach((x) => { want[low + 1][x + 1] = "t"; });
      for (const x of [xs[0] + 1, xs[xs.length - 1] - 1]) if (want[low + 3]) want[low + 3][x + 1] = "v";
      assert.deepEqual(I.ART.eweWet.frames[k], want.map((r) => r.join("")), `ewe frame ${k}`);
    });
  });
  test("the walkers' frames: the baci and the dog walk on 0–3, jump on 4, slip on 5; the baci holds his staff in every frame", () => {
    for (const k of ["baci", "dog"]) assert.ok(I.ART[k].frames.length >= 6, k);
    for (const f of I.BACI) assert.ok(f.some((r) => r[14] === "b"), "the staff");
    assert.ok(I.BACI[4].slice(19).every((r) => !/k/.test(r)), "the jump: feet tucked");
    assert.ok(I.DOG[4].slice(8).join("").replace(/\./g, "").length < I.DOG[0].slice(7).join("").replace(/\./g, "").length);
  });
  test("the pail fills one step a frame; the tally gains a notch a frame; the stick gets wetter", () => {
    const white = (f) => f.join("").split("n").length - 1;
    for (let k = 1; k < 4; k++) assert.ok(white(I.PAIL[k]) > white(I.PAIL[k - 1]), `pail ${k}`);
    for (let k = 1; k < 6; k++) assert.equal(I.RABOJ[k].join("").split("k").length - I.RABOJ[k - 1].join("").split("k").length, 1, `tally ${k}`);
    for (let k = 1; k < 4; k++) assert.ok(white(I.CARAMB[k]) > white(I.CARAMB[k - 1]), `stick ${k}`);
  });
});

describe("content", () => {
  test("no art, actor or decoration named after what is left out; no clock read", () => {
    const banned = /priest|holy|cross|censer|incense|bottle|spit|meat/i;
    for (const k of Object.keys(I.ART)) assert.ok(!banned.test(k), k);
    const text = readFileSync(new URL("../../../src/seasons/sambra-oilor-ro.js", import.meta.url), "utf8");
    for (const m of text.matchAll(/(?:run\.actor|C\.actor|run\.decorate|edgeStrip)\([^,]*,\s*"([^"]+)"|id:\s*"([^"]+)"|name:\s*"([^"]+)"/g)) {
      const n = m[1] || m[2] || m[3];
      assert.ok(!banned.test(n), n);
    }
    assert.ok(!/getHours|getUTCHours|toLocaleTimeString/.test(text));
  });
});
