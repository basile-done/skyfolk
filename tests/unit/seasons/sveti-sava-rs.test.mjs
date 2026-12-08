// Sveti Sava: the window on the calendar (one main day, 27 January, no
// lead-up or afterglow), which scene plays in which phase of the day (the
// school feast or the village's wolf day), that each of the four special
// days sees both, what the weather changes, and the sprite rules (no red
// anywhere in the show, so never red, blue and white together).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("sveti-sava-rs");
const I = S.internals;
// Its own beat on a local date, this season alone (other holidays must not change this test).
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
// The card's six cells of the day: [phase, rising].
const CELLS = { small: ["night", true], dawn: ["dawn", true], morning: ["morning", true], afternoon: ["afternoon", false], dusk: ["dusk", false], night: ["night", false] };
const ctx = (o = {}) => ({ family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, part: "day", dayIndex: 0, dark: false, ...o });
const at = (cellName, o = {}) => ctx({ phase: CELLS[cellName][0], rising: CELLS[cellName][1], ...o });

describe("Sveti Sava on the calendar", () => {
  test("27 January is its one main day; nothing on 26 or 28 January (2027–2031)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 26), null, `${y}-01-26`);
      assert.deepEqual(beat(y, 1, 27), ["sveti-sava-rs", "day", 0], `${y}-01-27`);
      assert.equal(beat(y, 1, 28), null, `${y}-01-28`);
    }
  });
  test("the facts: a fixed rule 27 Jan, no lead-up or afterglow, no phase limits, Serbia, nationwide, snow caps, since 0.3.0", () => {
    assert.deepEqual([...S.date.how], ["fixed", 1, 27, 1, 27]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.since, "0.3.0");
    assert.equal(S.name, "Sveti Sava");
  });
  test("on with the Serbian calendar, off on a card that keeps the Romanian set; seasonal_preview picks the day", () => {
    const on = (cfg) => { const b = T.seasonFor(card({ ...cfg, preview: { date: "2027-01-27" } })); return b ? b.id : null; };
    assert.equal(on({ shows: { cultures: ["serbia"] } }), "sveti-sava-rs");
    assert.notEqual(on({}), "sveti-sava-rs");
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick("sveti-sava-rs"), ["sveti-sava-rs", "day", 0]);
  });
  test("through the card on its real dates (this show alone)", () => {
    const on = (date) => { const b = T.seasonFor(card({ ...only("sveti-sava-rs"), preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(on("2027-01-27"), ["sveti-sava-rs", "day", 0]);
    assert.equal(on("2027-01-26"), null);
    assert.equal(on("2027-01-28"), null);
  });
  test("the self-test looks for a pupil on a sunny morning and for the slava table", () => {
    assert.equal(S.selftest.part, "day");
    assert.deepEqual(S.selftest.weather, { condition: "sunny", phase: "morning" });
    assert.equal(S.selftest.actor.select, '[data-sf-actor="pupil"]');
    assert.deepEqual([S.selftest.decor.id, S.selftest.decor.min], ["slava", 1]);
  });
});

describe("the scene comes from the sun's phase only", () => {
  const WANT = { small: "village", dawn: "village", morning: "school", afternoon: "village", dusk: "school", night: "school" };
  test("small hours, dawn and afternoon: the village; morning, dusk and the evening: the school; in every weather and band", () => {
    for (const [c, want] of Object.entries(WANT)) {
      for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) {
        assert.equal(I.plan(at(c, { family, condition, band })).scene, want, `${c} ${family} ${band}`);
      }
    }
  });
  test("each of the four special days sees both scenes", () => {
    const days = {
      "night only": ["small", "night"],
      "morning and afternoon only": ["morning", "afternoon"],
      "night, dawn, dusk, night": ["small", "dawn", "dusk", "night"],
      "dawn to dusk": ["dawn", "morning", "afternoon", "dusk"],
    };
    for (const [name, cells] of Object.entries(days)) {
      assert.deepEqual([...new Set(cells.map((c) => I.plan(at(c)).scene))].sort(), ["school", "village"], name);
    }
  });
  test("a phase unknown or a night of unknown sun still gives a scene", () => {
    assert.equal(I.plan(ctx({ phase: undefined, rising: null })).scene, "village");
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "school");
    assert.ok(["school", "village"].includes(I.plan(undefined).scene));
  });
});

describe("what the weather changes", () => {
  test("the dance is left out under umbrellas and in wild weather, and the song lasts longer then", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) {
      const p = I.plan(at("morning", { family, condition })), wet = ["rain", "storm", "exceptional"].includes(family);
      assert.equal(p.dance, !wet, family);
      assert.equal(p.song, wet ? 6000 : 4000, family);
    }
    assert.equal(I.plan(at("afternoon")).dance, false, "no dance in the village");
  });
  test("the lamp over the table at dusk, in the evening and in fog; never in the village", () => {
    assert.equal(I.plan(at("morning")).lamp, false);
    assert.equal(I.plan(at("morning", { family: "fog", condition: "fog" })).lamp, true);
    assert.equal(I.plan(at("dusk")).lamp, true);
    assert.equal(I.plan(at("night")).lamp, true);
    assert.equal(I.plan(at("small")).lamp, false);
  });
  test("the herder looks up at the sky only in a storm, in the village", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) {
      assert.equal(I.plan(at("afternoon", { family, condition })).sky, family === "storm", family);
      assert.equal(I.plan(at("morning", { family, condition })).sky, false, family);
    }
  });
  test("the flock lies in the small hours, stands at dawn, eats in the afternoon", () => {
    assert.equal(I.plan(at("small")).fold, "lie");
    assert.equal(I.plan(at("dawn")).fold, "stand");
    assert.equal(I.plan(at("afternoon")).fold, "graze");
  });
  test("the wolf: lies in the heat, else sits; pale eyes at night and in fog, dimmer in fog", () => {
    for (const band of BANDS) assert.equal(I.plan(at("afternoon", { band })).wolfPose, band === "hot" ? I.WF.LIE : I.WF.SIT, band);
    assert.equal(I.plan(at("small")).wolfNight, true);
    assert.equal(I.plan(at("afternoon")).wolfNight, false);
    assert.equal(I.plan(at("afternoon", { family: "fog", condition: "fog" })).wolfNight, true);
    assert.equal(I.plan(at("afternoon", { family: "fog", condition: "fog" })).wolfDim, 0.65);
    for (const family of ["rain", "storm"]) assert.equal(I.plan(at("afternoon", { family })).shake, true, family);
    assert.equal(I.plan(at("afternoon")).shake, false);
    assert.equal(I.plan(at("afternoon")).wolfDim, 1);
  });
});

describe("the sprites", () => {
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const red = ([r, g, b]) => r > 140 && r > g * 1.6 && r > b * 1.6;
  test("no red anywhere: no PAL red or dark red, and no colour of the show's palettes is red", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const used = new Set(a.frames.flat().join("").replace(/\./g, ""));
      assert.ok(!used.has("r") && !used.has("d"), `${name} uses PAL red`);
      for (const ch of used) {
        const c = (a.pal || {})[ch] || T.PAL?.[ch] || I.SV_PAL[ch];
        assert.ok(c, `${name}: ${ch} has a colour`);
        assert.ok(!red(hex(c)), `${name}: ${ch} ${c} is red`);
      }
    }
    for (const c of Object.values({ ...I.SV_PAL, ...I.NIGHT_PAL })) if (c !== I.SV_PAL.r && c !== I.SV_PAL.d) assert.ok(!red(hex(c)), c);
  });
  test("sizes and frame counts", () => {
    const size = (frames) => { const h = frames[0].length, w = frames[0][0].length; for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); } return [w, h, frames.length]; };
    for (const k of ["girl", "boy", "girl2"]) assert.deepEqual(size(I.PUPILS[k]), [10, 15, 11], k);
    assert.deepEqual(size(I.TEACHER), [12, 19, 9]);
    assert.deepEqual(size(I.HOST), [12, 19, 3]);
    assert.deepEqual(size(I.HERDER), [12, 19, 9]);
    assert.deepEqual(size(I.WOLF), [20, 13, 9]);
    assert.deepEqual(size(I.FOLD), [44, 16, 5]);
    assert.deepEqual(size(I.FOREST), [26, 24, 1]);
    assert.deepEqual(size([I.TABLE]), [28, 12, 1]);
    assert.deepEqual(size([I.RAZOR]), [9, 3, 1]);
  });
  test("the closed razor: a hand, a dark handle longer than the steel past its end", () => {
    const count = (ch) => Math.max(...I.RAZOR.map((r) => [...r].filter((c) => ch.includes(c)).length));
    assert.ok(I.RAZOR.every((r) => !r.includes("k")));
    assert.ok(I.RAZOR.some((r) => r[0] === "s"), "the hand");
    assert.ok(count("oa") > count("p") + 1, "handle longer than the steel");
    // held out at chest height: the herder's razor frame has the arm out at the front, the face rows untouched
    const f = I.HERDER[I.AD.RAZOR], stand = I.HERDER[I.AD.STAND];
    for (let y = 0; y < 6; y++) assert.equal(f[y], stand[y], `face row ${y}`);
    assert.equal(f[8].replace(/\.+$/, "").length, 11, "the arm reaches the front of the frame");
  });
  test("shades in the heat for the pupils, the teacher and the herder: one dark line on every frame with a face", () => {
    for (const k of ["girlShades", "boyShades", "teacherShades", "herderShades"]) {
      const a = I.ART[k];
      assert.equal(a.ring, false, k);
      const lines = a.frames.map((f) => f.filter((r) => r.includes("k")).length);
      assert.ok(lines.every((n) => n <= 1), k);
      assert.ok(lines.filter((n) => n === 1).length >= a.frames.length - 1, `${k}: ${lines}`);
    }
    assert.equal(I.ART.girlShades.frames[I.PU.BOW].some((r) => r.includes("k")), false, "none on the bow");
  });
  test("the host stands indoors: no snow strip, a light jacket and a green tie (not all dark)", () => {
    assert.equal(I.ART.hostSnow, undefined);
    const used = new Set(I.HOST[0].join(""));
    assert.ok(used.has("B") && used.has("e"));
  });
  test("the table holds the bread and the wheat only: no candle, no cross (no yellow flame, no dark pixels on it)", () => {
    const used = new Set(I.TABLE.join("").replace(/\./g, ""));
    assert.deepEqual([...used].sort(), ["a", "b", "c", "h", "l", "q", "z"]);
  });
});
