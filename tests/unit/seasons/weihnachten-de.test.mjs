// Weihnachten, Christmas in Germany: the window on the calendar (lead-up
// 22–23 Dec, the days 24–26 Dec, no afterglow), the scene each day and phase
// plays (the door only from dusk on the Eve, the supper in the Eve's small
// hours), the calendar door of each day, the weather's touches, and the
// sprite and content rules (the glass spire tip, the bell, candles, 24 doors,
// no text).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "weihnachten-de";
const S = T.season(ID);
const I = S.internals;
const { ART, KID, ADULT, WREATH, CALENDAR, CAL_ORDER, BARBARA, BISCUITS, DOOR, OPEN, LIT, SHUT, STAND, REACH, CANDLE_X, WANT, plan, weatherOf } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
// st: what has been seen this window ({ wreathLit, opened }).
const c = (part, phase, o = {}, st = {}) => plan({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o }, st);
const lead = (date, phase, o = {}, st = {}) => c("lead", phase, { daysToDay: 24 - date, dayIndex: date - 22, ...o }, st);
const day = (date, phase, o = {}, st = {}) => c("day", phase, { dayIndex: date - 24, ...o }, st);

describe("weihnachten-de on the calendar", () => {
  test("lead-up 22–23 Dec, the days 24–26 Dec, nothing on 21 or 27 Dec, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 21), null, `${y} 21`);
      assert.deepEqual(beat(y, 12, 22), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 12, 23), [ID, "lead", 1]);
      for (const d of [24, 25, 26]) assert.deepEqual(beat(y, 12, d), [ID, "day", d - 24]);
      assert.equal(beat(y, 12, 27), null, `${y} 27`);
    }
  });
  test("the countdown and the three main days", () => {
    const a = T.resolveDate(T.DAY.num(2026, 12, 22), [S]), b = T.resolveDate(T.DAY.num(2026, 12, 23), [S]), d = T.resolveDate(T.DAY.num(2026, 12, 26), [S]);
    assert.deepEqual([a.partDays, a.daysToDay, b.daysToDay, d.partDays], [2, 2, 1, 3]);
  });
  test("a German show, nationwide, named Weihnachten, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Weihnachten");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2026-12-24"), [ID, "day"]);
    assert.deepEqual(at("2026-12-26"), [ID, "day"]);
    assert.deepEqual(at("2026-12-22"), [ID, "lead"]);
    assert.equal(at("2026-12-27"), null);
    assert.equal(at("2026-12-25", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("weihnachten-de: the scene per day and phase", () => {
  test("22–23 Dec: the day's calendar door early, the baking in the afternoon, the wreath lit from dusk, then a stroll past it", () => {
    for (const date of [22, 23]) {
      for (const phase of ["dawn", "morning"]) assert.deepEqual([lead(date, phase).scene, lead(date, phase).door, lead(date, phase).doors], ["calendar", date, date - 1]);
      assert.deepEqual([lead(date, "night", { rising: true }).scene, lead(date, "night", { rising: true }).doors], ["quiet", date - 1], "the small hours: a quiet walk, the day's door still shut");
      assert.equal(lead(date, "afternoon").scene, "baking");
      for (const o of [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }]) {
        assert.equal(lead(date, o.phase, o).scene, "wreath");
        assert.equal(lead(date, o.phase, o, { wreathLit: true }).scene, "candles", "once the lighting has begun");
        assert.equal(lead(date, o.phase, o, { opened: true }).scene, "wreath", "only the wreath's own beat counts");
      }
      for (const phase of PHASES) {
        const p = lead(date, phase);
        assert.deepEqual([p.tree, p.entry, p.bloom], [null, null, false], "no tree, no door, the branch in bud");
      }
    }
  });
  test("24 Dec: the last door early, the bare tree dressed in the afternoon behind the shut door, from dusk the door (lit, then open) and the supper", () => {
    for (const phase of ["dawn", "morning"]) assert.deepEqual([day(24, phase).scene, day(24, phase).door, day(24, phase).doors, day(24, phase).tree], ["calendar", 24, 23, 0]);
    assert.deepEqual([day(24, "night", { rising: true }).scene, day(24, "night", { rising: true }).doors, day(24, "night", { rising: true }).tree], ["quiet", 23, 0]);
    assert.deepEqual([day(24, "afternoon").scene, day(24, "afternoon").tree, day(24, "afternoon").entry], ["dressing", 0, SHUT]);
    for (const o of [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }]) {
      assert.deepEqual([day(24, o.phase, o).scene, day(24, o.phase, o).entry, day(24, o.phase, o).tree], ["door", LIT, 3]);
      assert.deepEqual([day(24, o.phase, o, { wreathLit: true }).scene], ["door"], "the door until it has opened");
      assert.deepEqual([day(24, o.phase, o, { opened: true }).scene, day(24, o.phase, o, { opened: true }).entry, day(24, o.phase, o, { opened: true }).under], ["supper", OPEN, "wraps"]);
    }
    for (const phase of PHASES) assert.equal(day(24, phase).bloom, true, "the Barbara branch in bloom on the Eve");
  });
  test("the calendar keeps the morning: the day's door open in the baking, the wreath's, the dressing's and the door's scenes", () => {
    for (const date of [22, 23]) for (const [phase, o] of [["afternoon", {}], ["dusk", {}], ["night", { rising: false }]]) assert.equal(lead(date, phase, o).doors, date, `${date} ${phase}`);
    for (const [phase, o] of [["afternoon", {}], ["dusk", {}], ["night", { rising: false }]]) assert.equal(day(24, phase, o).doors, 24);
    for (const date of [25, 26]) assert.equal(day(date, "morning").doors, null, "no calendar after the Eve");
  });
  test("nobody opens a calendar door in the small hours", () => {
    for (const p of [lead(22, "night", { rising: true }), lead(23, "night", { rising: true }), day(24, "night", { rising: true })]) assert.equal(p.scene, "quiet");
  });
  test("25 Dec: the supper in the small hours (still the Eve's night), the roast goose otherwise; 26 Dec: the walk", () => {
    assert.equal(day(25, "night", { rising: true }).scene, "supper");
    for (const o of [{ phase: "dawn" }, { phase: "morning" }, { phase: "afternoon" }, { phase: "dusk" }, { phase: "night", rising: false }]) {
      assert.deepEqual([day(25, o.phase, o).scene, day(25, o.phase, o).under, day(25, o.phase, o).tree], ["goose", "wraps", 3]);
    }
    for (const phase of PHASES) for (const rising of [null, true, false]) assert.deepEqual([day(26, phase, { rising }).scene, day(26, phase, { rising }).tree, day(26, phase, { rising }).entry], ["walk", 3, null]);
  });
  test("every day plays something in every phase, by the sun alone", () => {
    const scenes = ["calendar", "quiet", "baking", "wreath", "candles", "dressing", "door", "supper", "goose", "walk"];
    for (const p of [(ph, o) => lead(22, ph, o), (ph, o) => lead(23, ph, o), ...[24, 25, 26].map((d) => (ph, o) => day(d, ph, o))]) {
      for (const phase of PHASES) for (const rising of [null, true, false]) assert.ok(scenes.includes(p(phase, { rising }).scene));
    }
  });
  test("what stands in the corners each day: the wreath and the branch always, the calendar until the Eve, the dishes on their days", () => {
    assert.deepEqual(WANT["-1"], ["wreath", "calendar", "barbara", "biscuits"]);
    for (const k of Object.keys(WANT)) assert.ok(WANT[k][0] === "wreath" && WANT[k].includes("barbara"), k);
    assert.ok(WANT[0].includes("calendar") && !WANT[1].includes("calendar") && WANT[1].includes("goose"));
  });
  test("the weather: the biscuits under a cloth in rain, storm and snow; steam only below the warm band; a short wait at the door in a storm", () => {
    for (const family of ["rain", "storm", "snow"]) assert.equal(weatherOf({ family, band: "cool" }).covered, true);
    for (const family of ["clear", "partly", "cloudy", "fog", "exceptional"]) assert.equal(weatherOf({ family, band: "cool" }).covered, false);
    assert.equal(weatherOf({ family: "clear", band: "hot" }).steam, false);
    assert.equal(weatherOf({ family: "clear", band: "freezing" }).steam, true);
    assert.deepEqual(["storm", "exceptional", "rain"].map((family) => weatherOf({ family, band: "cool" }).rush), [true, true, false]);
  });
});

describe("weihnachten-de: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("sizes and frame counts: every frame of a sprite the same size", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
    }
    assert.deepEqual([size(KID), KID.length], [[10, 14], 8]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 17], 8]);
    assert.deepEqual([STAND, REACH], [6, 7]);
    assert.deepEqual([size(WREATH), WREATH.length, size(CALENDAR), CALENDAR.length, size(BARBARA), BARBARA.length, BISCUITS.length, size(DOOR), DOOR.length], [[18, 9], 5, [21, 16], 25, [11, 17], 2, 2, [15, 24], 3]);
  });
  test("the wreath: four candles, frame n with n flames, steady (no frame with a flame where frame n + 1 has none)", () => {
    const flames = (g) => CANDLE_X.filter((x) => g[0][x] === "y").length;
    assert.deepEqual(WREATH.map(flames), [0, 1, 2, 3, 4]);
    for (let n = 0; n < 4; n++) assert.ok(CANDLE_X.every((x) => WREATH[n][0][x] !== "y" || WREATH[n + 1][0][x] === "y"));
    assert.ok(CANDLE_X.every((x) => WREATH[0][3][x] === "t"), "four red candles");
  });
  test("the calendar: 24 doors, one more open in each frame, each door once", () => {
    assert.deepEqual([...CAL_ORDER].sort((a, b) => a - b), Array.from({ length: 24 }, (_, i) => i));
    const dark = (g) => (g.join("").match(/k/g) || []).length;
    assert.deepEqual(CALENDAR.map(dark), Array.from({ length: 25 }, (_, n) => 3 * n));
  });
  test("the door: shut, the light under it (and at the keyhole) when the room is lit, open on the warm light", () => {
    const light = (g) => (g.join("").match(/f/g) || []).length;
    assert.equal(light(DOOR[SHUT]), 0);
    assert.equal(light(DOOR[LIT]), 14, "a line of 13 under the door and the keyhole");
    assert.ok(light(DOOR[OPEN]) > 100);
  });
  test("the Barbara branch: buds, then white and pink blossom on the same twigs", () => {
    assert.ok(!BARBARA[0].join("").includes("n") && BARBARA[1].join("").includes("n") && BARBARA[1].join("").includes("p"));
    assert.deepEqual(BARBARA[0].slice(11), BARBARA[1].slice(11), "the same vase");
  });
  test("the tree: candles and baubles, the glass spire tip on top (a thin point over a bulb, silvered), and no light in the fir's own green", () => {
    assert.equal(I.WD_TREE.lights, "candles");
    assert.equal(I.WD_TREE.topper, I.WD_SPIRE);
    assert.deepEqual(I.WD_SPIRE.map((r) => r.replace(/\./g, "").length), [1, 1, 3], "a point, its neck, the bulb");
    for (const ch of I.WD_SPIRE.join("").replace(/\./g, "")) assert.match(I.WD_TREE.pal[ch], /^#[c-f]/i, "silvered: pale");
    const { frames } = T.TOOLKIT.treeFrames(I.WD_TREE);
    assert.ok(frames[4].slice(0, 3).every((r) => /^\.+$/.test(r)), "not yet while the tree is being dressed");
    assert.equal(frames[6].slice(0, 3).join("").replace(/\./g, "").length, 5, "on the tree at its last stage");
    assert.ok(!(I.WD_TREE.lightColours || []).some((k) => k === "e" || k === "j"));
  });
  test("the little bell: a small gold bell with its clapper, nobody's hand on it", () => {
    assert.deepEqual([I.BELL[0].length, I.BELL.length], [5, 6]);
    assert.ok(I.BELL.join("").includes("y") && !/[sk]/.test(I.BELL.join("")));
  });
  test("every palette letter used is defined", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in I.WD_PAL, `${k}: ${ch}`);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("weihnachten-de: the corner things stay clear of the line", () => {
  test("they settle in place from their foot (a scale, origin at the bottom), never above their box: no lift, never taller than the box", async () => {
    const fs = await import("node:fs");
    const src = fs.readFileSync(new URL("../../../src/seasons/weihnachten-de.js", import.meta.url), "utf8");
    assert.match(src, /grow: \(box\) => \{ box\.el\.style\.transformOrigin = "50% 100%"; return run\.fx\(box\.el, SETTLE,/);
    assert.doesNotMatch(src, /grow:[^\n]*translateY\(-/, "no grow comes in from above");
    const scaleY = (t) => { const m = t.match(/scale\(([\d.]+)(?:,\s*([\d.]+))?\)/); return !m ? 1 : +(m[2] || m[1]); };
    assert.ok(I.SETTLE.every((k) => !/translate/.test(k.transform) && scaleY(k.transform) <= 1), JSON.stringify(I.SETTLE));
    assert.deepEqual([I.SETTLE[0].opacity, I.SETTLE.at(-1).transform], [0, "scale(1,1)"], "fades in, ends at its size");
  });
});
