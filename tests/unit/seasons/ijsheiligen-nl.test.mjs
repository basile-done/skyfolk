// IJsheiligen (11 to 14 May, the day after on the 15th): the dates 2027 to
// 2031; every main day the same, decided by the time of day and the real
// temperature only (never by which day of the part it is, nor by how many
// main days there are, so another entry can play it on other dates); the
// thermometer's answer (frost, cold, none); no planting on a freezing day
// after; no watering in rain; the bed's seedlings per time of day; and the
// sprite rules (one figure, the gardener; the thermometer's column).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const ID = "ijsheiligen-nl";
const S = T.season(ID);
const I = S.internals;
const resolve = (y, m, d) => T.resolveDate(T.DAY.num(y, m, d), [S]);
const beat = (y, m, d) => { const b = resolve(y, m, d); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, partDays: 4, family: "clear", condition: "sunny", band: "mild", phase: "dusk", rising: false, wet: 0, dark: false, season: ID, show: ID, entry: null, variant: null, ...extra });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");
// worked out by hand: the weekdays of 11 May
const WEEKDAY = { 2027: 2, 2028: 4, 2029: 5, 2030: 6, 2031: 0 };

describe("IJsheiligen on the calendar", () => {
  test("2027 to 2031: 11 to 14 May the four main days, 15 May the day after, nothing on 10 or 16 May", () => {
    for (const [ys, wd] of Object.entries(WEEKDAY)) {
      const y = +ys;
      assert.equal(new Date(Date.UTC(y, 4, 11)).getUTCDay(), wd, `${y}: the weekday of 11 May`);
      assert.equal(beat(y, 5, 10), null, `${y}-05-10: no lead-up`);
      for (let d = 11; d <= 14; d++) assert.deepEqual(beat(y, 5, d), [ID, "day", d - 11], `${y}-05-${d}`);
      const after = resolve(y, 5, 15);
      assert.deepEqual([after.id, after.part, after.daysFromDay], [ID, "after", 1], `${y}-05-15`);
      assert.equal(beat(y, 5, 16), null, `${y}-05-16`);
    }
  });
  test("the facts: 11 to 14 May, no lead-up, one day after, every phase, the Netherlands, nationwide, since 0.3.1", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixed", 5, 11, 5, 14]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 1]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, `${p}: every phase plays`);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "IJsheiligen");
    assert.equal(S.aka, undefined);
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview: the day, the day after; a forced lead-up plays the main day's plan", () => {
    const at = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-08-01" } })); return [b.id, b.part]; };
    assert.deepEqual(at(`${ID}:day`), [ID, "day"]);
    assert.deepEqual(at(`${ID}:after`), [ID, "after"]);
    for (const c of cells()) assert.deepEqual(I.plan({ ...c, part: "lead" }), I.plan(c));
  });
});

describe("the story does not depend on the main days", () => {
  test("the plan is the same whichever main day it is, however many there are, and for an entry with its own variant", () => {
    for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const part of ["day", "after"]) for (const c of cells({ family: f, condition, band, part })) {
      const base = JSON.stringify(I.plan(c));
      for (const dayIndex of [0, 1, 2, 3, 4]) for (const partDays of [3, 4, 5]) for (const [entry, variant, season] of [[null, null, ID], ["eisheiligen-de", "de", "eisheiligen-de"], ["saints-de-glace-fr", "fr", "saints-de-glace-fr"]]) {
        assert.equal(JSON.stringify(I.plan({ ...c, dayIndex, partDays, daysFromDay: part === "after" ? dayIndex + 1 : 0, entry, variant, season, date: new Date(2031, 4, 11 + dayIndex) })), base, `${part} ${f} ${band} ${c.phase} day ${dayIndex} of ${partDays} ${entry}`);
      }
    }
  });
  test("the show's code never reads which day of the part it is, how many there are, the date or the entry", () => {
    const src = readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
    for (const re of [/\bdayIndex\b/, /\bpartDays\b/, /\bdaysFromDay\b/, /\bdaysToDay\b/, /ctx\.season\b/, /ctx\.variant\b/, /ctx\.entry\b/, /ctx\.date\b/, /ctx\.which\b/]) assert.doesNotMatch(src, re);
  });
});

describe("the plan", () => {
  test("frostOf: frost in the freezing band or in snow, cold in the cold band, else none", () => {
    for (const band of BANDS) {
      assert.equal(I.frostOf(ctx({ band })), { freezing: 2, cold: 1 }[band] || 0, band);
      assert.equal(I.frostOf(ctx({ band, family: "snow", condition: "snowy" })), 2, `snow, ${band}`);
    }
  });
  test("one scene per time of day: main days watch, rime, tend, tend, watch, watch; the day after the small hours' watch, then planting", () => {
    for (const band of BANDS) {
      assert.deepEqual(cells({ band }).map((c) => I.plan(c).scene), ["watch", "rime", "tend", "tend", "watch", "watch"], band);
      assert.deepEqual(cells({ band, part: "after" }).map((c) => I.plan(c).scene), ["watch", "plant", "plant", "plant", "plant", "plant"], band);
    }
    assert.deepEqual(I.DAY_SCENES, ["watch", "rime", "tend", "tend", "watch", "watch"]);
    const used = new Set([...I.DAY_SCENES, ...I.AFTER_SCENES]);
    assert.deepEqual(Object.keys(I.SCENES).sort(), [...used].sort());
  });
  test("main days, by frost level: the cover spread at dusk and in the evening, laid ready when cold, the pots watered otherwise", () => {
    const P = I.PT;
    const at = (band, k, extra) => I.plan(cells({ band, ...extra })[k]);
    for (const k of [4, 5]) {
      assert.deepEqual([at("freezing", k).action, at("freezing", k).pots], ["spread", [P.BARE, P.COVER]]);
      assert.deepEqual([at("cold", k).action, at("cold", k).pots], ["ready", [P.BARE, P.READY]]);
      assert.deepEqual([at("mild", k).action, at("mild", k).pots[1]], ["nod", P.BARE]);
      assert.deepEqual(at("cold", k, { family: "snow", condition: "snowy" }).pots, [P.SNOWY, P.SNOW]);
    }
    assert.deepEqual([at("freezing", 0).action, at("freezing", 0).pots], ["tuck", [P.COVER, P.COVER]], "the small hours: covered as the night left them");
    assert.deepEqual(at("cold", 0).pots, [P.READY, P.READY]);
    assert.deepEqual([at("freezing", 1).action, at("freezing", 1).pots], ["peek", [P.RIME, P.RIME]], "dawn: rime on the cover");
    assert.deepEqual([at("cold", 1).action, at("cold", 1).pots], ["fetch", [P.READY, P.BARE]], "dawn: the unused cover carried in");
    assert.equal(at("mild", 1).action, "touch");
    assert.deepEqual([at("freezing", 2).pots, at("freezing", 3).pots], [[P.RIME, P.RIME], [P.COVER, P.COVER]], "rime in the morning only");
    assert.equal(at("freezing", 2).action, "shake");
    assert.equal(at("mild", 2).action, "water");
    for (const c of cells({ band: "mild" })) assert.deepEqual(I.plan(c).sill, [1, 1], "the tray waits on the sill all main day");
  });
  test("the heat: the leaves hang by day until watered, twice", () => {
    const hot = cells({ band: "hot" }).map(I.plan);
    assert.deepEqual(hot.map((p) => p.pots[0]), [0, 0, I.PT.HANG, I.PT.HANG, I.PT.HANG, 0]);
    assert.ok(hot.every((p) => p.pots[1] === 0 && p.rounds === 2));
    assert.ok(cells({ band: "mild" }).map(I.plan).every((p) => p.rounds === 1));
  });
  test("no watering in frost, rain, a storm, snow, the exceptional or while the cards are still wet; a palm out to the rain instead", () => {
    const tend = (extra) => I.plan(ctx({ phase: "morning", rising: true, ...extra }));
    assert.equal(tend({}).water, true);
    assert.equal(tend({}).carry, I.LS.CAN);
    assert.equal(tend({ wet: 2 }).water, false, "rain that has just stopped");
    assert.equal(tend({ wet: 2 }).palm, true);
    for (const [f, condition] of [["rain", "rainy"], ["storm", "lightning-rainy"], ["snow", "snowy"], ["exceptional", "exceptional"]]) assert.equal(tend({ family: f, condition }).water, false, f);
    assert.equal(tend({ band: "freezing" }).water, false);
    assert.equal(tend({ family: "rain", condition: "rainy" }).palm, true);
    assert.equal(I.plan(ctx({ phase: "dusk" })).water, true, "dusk: the pots watered");
    assert.equal(I.plan(ctx({ phase: "night", rising: false })).water, false, "not in the evening");
    assert.equal(tend({ family: "exceptional", condition: "exceptional" }).carry, -1, "nothing carried in the exceptional");
    assert.equal(tend({ family: "exceptional", condition: "exceptional" }).step, true);
  });
  test("the day after: the bed's seedlings per time of day; frost means no planting and the tray back in", () => {
    const after = (band, extra) => cells({ part: "after", band, ...extra }).map(I.plan);
    assert.deepEqual(after("mild").map((p) => p.bed), [null, [0, 2], [2, 4], [4, 6], [4, 6], [5, 6]]);
    assert.deepEqual(after("mild").slice(1).map((p) => [p.action, p.carry, p.sill[0]]), Array(5).fill(["plant", I.LS.TROWEL, 0]));
    assert.deepEqual(after("cold").slice(1).map((p) => p.action), Array(5).fill("plant"), "cold: planted, after a look at the sky");
    assert.ok(after("cold").slice(1).every((p) => p.sky));
    for (const p of after("freezing").slice(1)) {
      assert.deepEqual([p.action, p.bed, p.sill, p.carry], ["back", [I.BD.RIME, I.BD.RIME], [0, 1], I.LS.TRAY]);
      assert.ok(I.covered(p.pots[0]) && I.covered(p.pots[1]), "the pots stay covered");
    }
    for (const p of after("mild", { family: "snow", condition: "snowy" }).slice(1)) assert.deepEqual([p.action, p.bed], ["back", [I.BD.SNOW, I.BD.SNOW]]);
    assert.equal(after("mild", { family: "storm", condition: "lightning-rainy" })[2].seeds, 1, "a storm: one seedling a sequence");
    assert.equal(after("mild")[2].seeds, 2);
    assert.equal(after("mild", { family: "rain", condition: "rainy" })[2].action, "plant", "planting goes on in rain");
    assert.equal(after("freezing")[0].scene, "watch", "the small hours still belong to the saying");
  });
  test("the thermometer stands at the feel band; the window is lit from dusk and in fog", () => {
    assert.deepEqual(BANDS.map((band) => I.plan(ctx({ band })).meter), [0, 1, 2, 3, 4, 5]);
    assert.equal(I.plan(ctx({ band: undefined })).meter, 3);
    assert.deepEqual(cells().map((c) => I.plan(c).lit), [true, false, false, false, true, true]);
    assert.equal(I.plan(ctx({ phase: "morning", rising: true, family: "fog", condition: "fog" })).lit, true);
  });
  test("every weather, band, part and time of day plans a written scene with frames that exist", () => {
    for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const part of ["lead", "day", "after"]) for (const c of cells({ family: f, condition, band, part })) {
      const P = I.plan(c), at = `${part} ${f} ${band} ${c.phase}`;
      assert.ok(I.SCENES[P.scene], at);
      assert.ok(P.pots.every((k) => k >= 0 && k < I.POTS.length), at);
      if (P.bed) assert.ok(P.bed.every((k) => k >= 0 && k < I.BED.length), at);
      assert.ok(P.carry >= -1 && P.carry < I.LAST.length && P.stroll >= 0 && P.stroll < I.LAST.length, at);
      assert.ok(P.meter >= 0 && P.meter < I.METER.length, at);
      if (P.frost === 2) assert.notEqual(P.action, "plant", at);
    }
  });
});

describe("the pictures", () => {
  test("every frame of a sprite is one size", () => {
    for (const [name, def] of Object.entries(I.ART)) {
      const f0 = def.frames[0];
      for (const f of def.frames) { assert.equal(f.length, f0.length, name); assert.ok(f.every((r) => r.length === f0[0].length), name); }
    }
    assert.deepEqual([I.TUINIER[0][0].length, I.TUINIER[0].length], [14, 21]);
    assert.equal(I.TUINIER.length, 14);
  });
  test("one figure only, the gardener: the art is exactly the house, the pots, the bed, the thermometer, what is carried and the gardener", () => {
    assert.deepEqual(Object.keys(I.ART).sort(), ["bed", "gevel", "last", "meter", "potten", "tuinier", "tuinierShades", "tuinierSnow"]);
    for (const f of I.TUINIER) assert.doesNotMatch(chars(f), /[yLm]/, "the gardener's own colours");
    assert.equal(I.IJ_PAL.s, T.PAL.s, "the shared skin colour");
    assert.ok(I.TUINIER.every((f) => /s/.test(chars(f))));
  });
  test("the heat: dark glasses that read at card size (the eye row dark across the face, a lens row under it), none when stooped or kneeling; wilted leaves hang over the rims", () => {
    const dark = (f) => (chars(f).match(/k/g) || []).length;
    I.ART.tuinierShades.frames.forEach((f, i) => assert.ok([I.F.STOOP, I.F.KNEEL].includes(i) ? dark(f) === 0 : dark(f) >= 7, `frame ${i}`));
    assert.match(chars(I.POTS[I.PT.HANG]), /Y/);
    assert.doesNotMatch(chars(I.POTS[I.PT.BARE]), /Y/);
  });
  test("the thermometer: a strictly rising red column across the bands, frame 0 ending under the blue freezing tick, plain ticks", () => {
    const top = (f) => f.findIndex((r) => r[1] === "m");
    const tops = I.METER.map(top);
    for (let i = 1; i < tops.length; i++) assert.ok(tops[i] < tops[i - 1], `frame ${i} higher than frame ${i - 1}`);
    const ice = I.METER[0].findIndex((r) => /I/.test(r));
    assert.equal(ice, I.ICE_ROW);
    assert.ok(tops[0] > ice, "freezing: under the blue tick");
    assert.ok(tops[1] < ice, "cold: above it");
  });
  test("the house: the door shut, ajar, open; the tray on the sill or not; lit panes; snow on the gutter", () => {
    const G = I.GEVEL, f = (door, sill, lit, snow) => G[I.gevelFrame({ door, sill, lit, snow })];
    assert.equal(G.length, 24);
    assert.ok(/K/.test(chars(f(0, 1, 0, 0))) && !/K/.test(chars(f(0, 0, 0, 0))), "the tray");
    assert.ok(/L/.test(chars(f(0, 1, 1, 0))) && !/L/.test(chars(f(0, 1, 0, 0))), "lit");
    assert.ok(/n/.test(chars(f(0, 0, 0, 1))) && !/n/.test(chars(f(2, 1, 1, 0))));
    assert.ok(/y/.test(chars(f(0, 0, 0, 0))) && !/y/.test(chars(f(2, 0, 0, 0))), "the shut door's knob");
  });
  test("the pots: bare, the cover beside them, covered (rime, snow), a corner lifted, hanging leaves, snow on the rims", () => {
    const P = I.POTS, PT = I.PT, has = (f, re) => re.test(chars(P[f]));
    assert.ok(!has(PT.BARE, /[Zz]/) && has(PT.READY, /Z/) && has(PT.COVER, /Z/));
    assert.ok(has(PT.RIME, /R/) && !has(PT.COVER, /R/));
    assert.ok(has(PT.SNOW, /n/) && has(PT.SNOWY, /n/) && !has(PT.BARE, /n/));
    assert.ok(has(PT.PEEK, /G/) && !has(PT.COVER, /G/), "a leaf shows under the lifted corner");
  });
  test("the bed: six seedlings at most, the tray emptying as they go in; bare soil with rime or snow and no tray", () => {
    const seedlings = (f) => I.SEED_X.filter((x) => I.BED[f][2][x] === "E").length;
    assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(seedlings), [0, 1, 2, 3, 4, 5, 6]);
    assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(I.traySeeds), [4, 4, 3, 2, 2, 1, 0]);
    for (const f of [I.BD.RIME, I.BD.SNOW]) { assert.equal(seedlings(f), 0); assert.doesNotMatch(chars(I.BED[f]), /K/); }
  });
});
