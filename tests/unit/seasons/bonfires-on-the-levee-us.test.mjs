// Bonfires on the Levee (Louisiana, 24 December, one lead-up day): the
// dates; one scene for each time of day, the openers by day until the cones
// are topped off and the chairs set out, the lighting until the row is lit;
// what the weather changes (the lighting held in heavy rain and in a hot,
// dry evening, lit a day early in rain on the 23rd, low embers in rain, a
// slower catch just after rain); the cones' states; and the sprite rules
// (one size per sprite, the fire's frames, the flames differing by a few
// pixels only, no lit pixel off the fire).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "bonfires-on-the-levee-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}, st) => CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising, ...extra }), st));
const lead = { part: "lead", daysToDay: 1 };
const eve = { phase: "night", rising: false };

describe("Bonfires on the Levee on the calendar", () => {
  // the design's table: Christmas Eve every year, the 23rd its lead-up
  const WEEKDAY = { 2027: 5, 2028: 0, 2029: 1, 2030: 2, 2031: 3 };
  test("2027 to 2031: the lead-up on 23 December, the day on the 24th, nothing on the 22nd or the 25th", () => {
    for (const [y, wd] of Object.entries(WEEKDAY)) {
      assert.equal(beat(+y, 12, 22), null, `${y}: 22 Dec`);
      assert.deepEqual(beat(+y, 12, 23), [ID, "lead", 0], `${y}: 23 Dec`);
      assert.deepEqual(beat(+y, 12, 24), [ID, "day", 0], `${y}: 24 Dec`);
      assert.equal(beat(+y, 12, 25), null, `${y}: 25 Dec`);
      assert.equal(new Date(+y, 11, 24).getDay(), wd, `${y}: the weekday`);
    }
  });
  test("the facts: fixed 24 December, one lead-up day, no afterglow, every phase, the United States, Louisiana, its other name", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 24]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.equal(S.parts.lead.phases, undefined);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Louisiana"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Bonfires on the Levee");
    assert.deepEqual(S.aka, ["Christmas Eve Bonfires"]);
  });
  test("seasonal_preview picks the lead-up and the day", () => {
    const l = T.seasonFor(card({ seasonal_preview: `${ID}:lead`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([l.id, l.part], [ID, "lead"]);
    const d = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([d.id, d.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("one scene for each time of day; by day the openers until their work is done", () => {
    assert.deepEqual(cells(lead).map((p) => p.scene), ["dark", "ready", "ready", "ready", "ready", "ready"]);
    assert.deepEqual(cells(lead).map((p) => p.opener || null), [null, "stack", "stack", "stack", null, null]);
    assert.deepEqual(cells(lead, { topped: true }).map((p) => p.opener || null), [null, null, null, null, null, null]);
    assert.deepEqual(cells().map((p) => p.scene), ["dark", "ready", "ready", "ready", "gather", "burning"]);
    assert.deepEqual(cells().map((p) => p.opener || null), [null, "chairs", "chairs", "chairs", null, "lighting"]);
    assert.deepEqual(cells({}, { chairs: 3, lit: true }).map((p) => p.opener || null), [null, null, null, null, null, null]);
    assert.equal(I.plan(ctx({ phase: "morning", rising: true }), { chairs: 2 }, 2).opener, undefined, "two chairs fill a smaller watching place");
    assert.equal(I.plan(ctx({ phase: "morning", rising: true }), { chairs: 1 }, 2).opener, "chairs");
    const played = new Set();
    for (const part of [lead, {}]) for (const st of [{}, { topped: true, chairs: 3, lit: true }]) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const p of cells({ ...part, family: f, condition: FAMILIES[f], band }, st)) played.add(I.sequenceOf(p));
    played.add(I.sequenceOf(I.plan(ctx({ ...eve, condition: "pouring", family: "rain" }))));
    assert.deepEqual([...played].sort(), Object.keys(I.SCENES).sort(), "every scene written is played, and every scene played is written");
  });
  test("the cones: built up on the 23rd until topped off, one by one on the levee, the others with the last; finished from dusk", () => {
    const at = (st, k, lev, extra = { phase: "morning", rising: true }) => I.stackState(I.plan(ctx({ ...lead, ...extra }), st), k, lev);
    assert.deepEqual([0, 1, 2].map((k) => at({}, k, true)), ["build2", "build2", "build2"]);
    assert.deepEqual([0, 1, 2].map((k) => at({ done: 2 }, k, true)), ["laid", "laid", "build2"]);
    assert.equal(at({ done: 2 }, -1, false), "build2", "a cone on another card waits for the row");
    assert.equal(at({ done: 3, topped: true }, -1, false), "laid");
    assert.equal(at({}, 0, true, { phase: "night", rising: true }), "build2", "the small hours of the 23rd: not finished yet");
    assert.equal(at({}, 0, true, { phase: "dusk" }), "laid", "from dusk the plan has them finished, whatever the day showed");
    assert.equal(I.plan(ctx({ ...lead, phase: "afternoon" })).rush, true, "the afternoon tops every cone still unfinished");
    assert.equal(I.plan(ctx({ ...lead, phase: "morning", rising: true })).rush, false);
    assert.equal(I.stackState(I.plan(ctx({ phase: "morning", rising: true })), 0, true), "laid", "the 24th starts with the row finished");
    assert.equal(I.stackState(I.plan(ctx({ phase: "morning", rising: true, family: "snow", condition: "snowy" })), 0, true), "snowy");
    assert.equal(I.stackState(I.plan(ctx(eve), { lit: true }), 0, true), "flames");
    assert.equal(I.stackState(I.plan(ctx({ ...eve, family: "snow", condition: "snowy" }), { lit: true }), 0, true), "flames", "lit cones are bare in snow");
  });
  test("the chairs: set out one a sequence by day, all standing from dusk, none on the 23rd or before dawn", () => {
    assert.deepEqual(cells({}, { chairs: 1 }).map((p) => p.chairs), [0, 1, 1, 1, 3, 3]);
    assert.deepEqual(cells(lead, { chairs: 2 }).map((p) => p.chairs), [0, 0, 0, 0, 0, 0]);
  });
  test("the 24th's evening: lit in clear, cloudy, fog and snow; held in heavy rain, a storm, wild weather and a hot, dry evening", () => {
    const fire = (extra, st) => I.plan(ctx({ ...eve, ...extra }), st).fire;
    for (const f of ["clear", "partly", "cloudy", "fog", "snow"]) assert.equal(fire({ family: f, condition: FAMILIES[f] }), "yes", f);
    assert.equal(fire({ family: "rain", condition: "rainy" }), "yes", "rain: lit all the same");
    assert.equal(fire({ family: "rain", condition: "pouring" }), "held-rain");
    assert.equal(fire({ family: "storm", condition: "lightning-rainy" }), "held-rain");
    assert.equal(fire({ family: "exceptional", condition: "exceptional" }), "held-rain");
    assert.equal(fire({ band: "hot" }), "held-ban", "a hot, dry evening stands for a burn ban");
    assert.equal(fire({ band: "hot", wet: 2 }), "yes", "not dry: no ban");
    assert.equal(fire({ band: "hot", family: "rain", condition: "rainy" }), "yes", "hot with rain: lit as in rain");
    assert.equal(I.plan(ctx({ ...eve, condition: "pouring", family: "rain" })).scene, "held");
    assert.equal(fire({ family: "rain", condition: "pouring" }, { lit: true }), "yes", "once lit, a downpour does not put the row out");
    assert.equal(I.plan(ctx({ ...eve, condition: "pouring", family: "rain" }), { lit: true }).burn, "low");
  });
  test("the 23rd's evening: dark in dry weather, lit a day early in rain or just after it, never in heavy rain", () => {
    const p = (extra, st) => I.plan(ctx({ ...lead, ...eve, ...extra }), st);
    assert.deepEqual([p({}).scene, p({}).fire], ["ready", "no"]);
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).opener, p({ family: "rain", condition: "rainy" }).scene, p({ family: "rain", condition: "rainy" }).fire], ["lighting", "burning", "early"]);
    assert.equal(p({ wet: 2 }).fire, "early", "just after rain");
    assert.equal(p({ family: "rain", condition: "pouring" }).fire, "no");
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).scene, "ready");
    assert.equal(p({}, { lit: true }).scene, "burning", "lit earlier that evening: it goes on burning");
    assert.equal(p({ band: "hot" }).fire, "no");
  });
  test("how the fires burn: flames, low embers in rain, a slower catch just after rain, the glow by the weather", () => {
    assert.equal(I.plan(ctx(eve)).burn, "flames");
    assert.equal(I.plan(ctx({ ...eve, family: "rain", condition: "rainy" })).burn, "low");
    assert.equal(I.plan(ctx({ ...eve, wet: 3 })).slowCatch, true);
    assert.equal(I.plan(ctx(eve)).slowCatch, false);
    assert.deepEqual([I.glowOf(false, 1), I.glowOf(true, 1)], [76, 52]);
    assert.equal(I.glowOf(false, I.plan(ctx({ family: "fog", condition: "fog" })).glow), 96, "fog: wider, 96 at most");
    assert.equal(I.glowOf(false, I.plan(ctx({ family: "rain", condition: "rainy" })).glow), 61);
  });
  test("the four day shapes each play a complete story", () => {
    const run = (part, list, st) => list.map(([phase, rising]) => I.sequenceOf(I.plan(ctx({ ...part, phase, rising }), st)));
    assert.deepEqual(run({}, [["night", true], ["night", false]]), ["dark", "lighting"], "a night-only Christmas Eve still lights the row");
    assert.deepEqual(run({}, [["night", false]], { lit: true }), ["burning"]);
    assert.deepEqual(run(lead, [["morning", true], ["afternoon", false]]), ["stack", "stack"]);
    assert.deepEqual(run(lead, [["afternoon", false]], { topped: true }), ["ready"]);
    assert.deepEqual(run({}, [["night", true], ["dawn", true], ["dusk", false], ["night", false]]), ["dark", "chairs", "gather", "lighting"]);
    assert.deepEqual(run({}, [["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]]), ["chairs", "chairs", "chairs", "gather"]);
  });
  test("the layout: three cones on a wide card, two from 300 px, one below; chairs to match; a phone keeps two and one chair", () => {
    assert.deepEqual(I.rowOf(600, false), [0.42, 0.66, 0.9]);
    assert.deepEqual(I.rowOf(400, false), [0.6, 0.86]);
    assert.deepEqual(I.rowOf(560, true), [0.6, 0.86]);
    assert.deepEqual(I.rowOf(250, true), [0.75]);
    assert.deepEqual([I.roomOf(600, false), I.roomOf(400, false), I.roomOf(250, false), I.roomOf(500, true)], [3, 2, 1, 1]);
  });
  test("the burning beats take turns; without another card the passers-by give way to the look along the row", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.beatOf(n, true)), ["child", "passers", "row", "child"]);
    assert.deepEqual([0, 1, 2].map((n) => I.beatOf(n, false)), ["child", "row", "row"]);
  });
  test("every weather, band and time of day has a plan for a written scene and a cone state", () => {
    for (const part of [lead, {}]) for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const st of [{}, { done: 1, topped: true, chairs: 3, lit: true }]) for (const p of cells({ ...part, family: f, condition: cond, band }, st)) {
      assert.ok(I.SCENES[I.sequenceOf(p)], `${f} ${band}`);
      for (const k of [0, 2, -1]) assert.ok(I.STACK_STATES[I.stackState(p, k, k >= 0)] != null, `${f} ${band}`);
    }
  });
});

describe("the pictures", () => {
  const FR = (name) => I.ART[name].frames;
  const pal = I.BL_PAL;
  test("every sprite keeps one size across its frames, and only palette colours", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const [w, h] = [a.frames[0][0].length, a.frames[0].length];
      for (const f of a.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const c of r) assert.ok(c === "." || c in pal, `${name}: ${c}`); }
      }
    }
  });
  test("the sizes: adults 12 × 18, the child 10 × 14, the tall cone 15 × 32, the small one 11 × 22", () => {
    const size = (n) => [FR(n)[0][0].length, FR(n)[0].length];
    for (const n of ["adultA", "adultB", "visitor", "passer"]) assert.deepEqual(size(n), [12, 18], n);
    assert.deepEqual(size("child"), [10, 14]);
    assert.deepEqual(size("stack"), [15, 32]);
    assert.deepEqual(size("stackSmall"), [11, 22]);
    assert.equal(FR("adultA").length, 17);
    assert.equal(FR("child").length, 13);
  });
  test("the fire: only the catching, burning and low frames are lit; the flames differ by three pixels at most", () => {
    const lit = (f) => /[EF]/.test(f.join(""));
    for (const n of ["stack", "stackSmall"]) {
      const fs = FR(n);
      assert.deepEqual(fs.map(lit), [false, false, false, false, false, true, true, true, true, true], n);
      for (const k of [7, 8]) {
        let diff = 0;
        fs[6].forEach((r, y) => [...r].forEach((c, x) => { if (fs[k][y][x] !== c) diff++; }));
        assert.ok(diff > 0 && diff <= 3, `${n} ${k}: ${diff}`);
      }
      assert.deepEqual(I.STACK_STATES, { build0: 0, build1: 1, build2: 2, laid: 3, snowy: 4, catch: 5, flames: [6, 3], low: 9 });
    }
    for (const n of ["adultA", "child", "log", "chair", "grass"]) assert.ok(!FR(n).some(lit), `${n}: no fire colours`);
  });
  test("the cone grows as it is built: more log pixels at each step, the finished cone with its pole tip", () => {
    const count = (f) => f.join("").replace(/\./g, "").length;
    const fs = FR("stack");
    assert.ok(count(fs[0]) < count(fs[1]) && count(fs[1]) < count(fs[2]) && count(fs[2]) < count(fs[3]));
    assert.equal(fs[3][0][7], "a", "the pole over the tip");
    assert.ok(fs[4].join("").includes("n"), "snow on the snowy cone");
  });
  test("the people: the jackets and caps tinted, no fire colour, a snow strip for each", () => {
    assert.notDeepEqual(FR("adultA")[6], FR("adultB")[6]);
    for (const who of Object.keys(I.PEOPLE)) { assert.ok(I.ART[`${who}Snow`], who); assert.equal(I.ART[`${who}Snow`].ring, false); }
    for (const who of Object.keys(I.PEOPLE)) assert.ok(!FR(who).some((f) => /[JC]/.test(f.join(""))), `${who}: every placeholder tinted`);
  });
});
