// Noël in France: the window on the calendar (lead-up 22–23 Dec, the days
// 24–25 Dec, afterglow 26 Dec), the scene each part, phase and sequence
// plays (Père Noël only from dusk on the 24th and in the small hours of the
// 25th), what the calendar, the table and the foot of the tree show, the
// weather's touches, and the sprite and content rules (no text, no sleigh;
// the hotte, the star on the tree, the crib with its manger empty until the
// night of the 24th).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const S = T.season("noel-fr");
const I = S.internals;
const { ART, KID, ADULT, PERE_NOEL, PN_FRAMES, HOTTE, CRIB, CRIB_EMPTY, CRIB_FILLED, CALENDAR, TABLE, BUCHE_CARRY, SHOES, LAID, BUCHE, NOT_YET, EMPTY, FILLED, plan, weatherOf } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const c = (part, phase, o = {}, n = 0) => plan({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o }, n);
const D22 = { daysToDay: 2 }, D23 = { daysToDay: 1, dayIndex: 1 }, D24 = { dayIndex: 0 }, D25 = { dayIndex: 1 }, D26 = { daysFromDay: 1 };

describe("noel-fr on the calendar", () => {
  test("lead-up 22–23 Dec, the days 24–25 Dec, afterglow 26 Dec, nothing on 21 or 27 Dec, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 21), null, `${y} 21`);
      assert.deepEqual(beat(y, 12, 22), ["noel-fr", "lead", 0]);
      assert.deepEqual(beat(y, 12, 23), ["noel-fr", "lead", 1]);
      assert.deepEqual(beat(y, 12, 24), ["noel-fr", "day", 0]);
      assert.deepEqual(beat(y, 12, 25), ["noel-fr", "day", 1]);
      assert.deepEqual(beat(y, 12, 26), ["noel-fr", "after", 0]);
      assert.equal(beat(y, 12, 27), null, `${y} 27`);
    }
  });
  test("the counters", () => {
    const at = (d) => T.resolveDate(T.DAY.num(2026, 12, d), [S]);
    assert.deepEqual([at(22).partDays, at(22).daysToDay, at(23).daysToDay], [2, 2, 1]);
    assert.deepEqual([at(24).partDays, at(25).dayIndex, at(26).daysFromDay], [2, 1, 1]);
  });
  test("a French show, nationwide, with snow caps, named Noël; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Noël");
    for (const id of ["craciun-ro", "christmas-us"]) assert.notEqual(T.season(id).name, S.name);
    const at = (date, cfg = only("noel-fr")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2026-12-24"), ["noel-fr", "day"]);
    assert.deepEqual(at("2026-12-23"), ["noel-fr", "lead"]);
    assert.deepEqual(at("2026-12-26"), ["noel-fr", "after"]);
    assert.equal(at("2026-12-27"), null);
    assert.equal(at("2026-12-25", { seasons: { ...only("noel-fr").seasons, "noel-fr": false } }), null);
  });
});

describe("noel-fr: the scene per part, phase and sequence", () => {
  test("22–23 Dec: the Advent calendar in every phase but the small hours, one more window each day; nothing at the tree's foot yet", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) {
      const scene = phase === "night" && rising === true ? "quiet" : "calendar";
      assert.deepEqual([c("lead", phase, { ...D22, rising }).scene, c("lead", phase, { ...D22, rising }).cal], [scene, 0]);
      assert.deepEqual([c("lead", phase, { ...D23, rising }).scene, c("lead", phase, { ...D23, rising }).cal], [scene, 1]);
      assert.equal(c("lead", phase, D22).shoes, NOT_YET);
      assert.equal(c("lead", phase, D22).table, null);
    }
  });
  test("24 Dec by day: the last window, the table laid; in the small hours a quiet walk, the window shut, no table yet", () => {
    for (const phase of ["dawn", "morning", "afternoon"]) for (const family of ["clear", "fog"]) assert.deepEqual(c("day", phase, { ...D24, family }), { scene: "calendar", cal: 2, table: LAID, crib: 0, shoes: NOT_YET, gifts: 0, wraps: false });
    assert.deepEqual(c("day", "night", { ...D24, rising: true }), { scene: "quiet", cal: 2, table: null, crib: 0, shoes: NOT_YET, gifts: 0, wraps: false });
  });
  test("nobody opens a window in the small hours", () => {
    for (const [part, o] of [["lead", D22], ["lead", D23], ["day", D24]]) assert.equal(c(part, "night", { ...o, rising: true }).scene, "quiet");
  });
  test("24 Dec from dusk: the supper and Père Noël take turns, the supper first", () => {
    for (const o of [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }]) {
      assert.deepEqual(c("day", o.phase, { ...D24, ...o }, 0), { scene: "supper", cal: null, table: LAID, crib: 0, shoes: NOT_YET, gifts: 0, wraps: false });
      assert.deepEqual(c("day", o.phase, { ...D24, ...o }, 1), { scene: "pereNoel", cal: null, table: BUCHE, crib: 0, shoes: EMPTY, gifts: 0, wraps: false });
      assert.deepEqual([2, 3, 4].map((n) => c("day", o.phase, { ...D24, ...o }, n).scene), ["supper", "pereNoel", "supper"]);
    }
  });
  test("25 Dec: Père Noël in the small hours (still the night of the 24th); the presents in every other phase", () => {
    assert.deepEqual(c("day", "night", { ...D25, rising: true }), { scene: "pereNoel", cal: null, table: BUCHE, crib: 1, shoes: EMPTY, gifts: 0, wraps: false });
    for (const phase of PHASES) for (const rising of phase === "night" ? [null, false] : [null, true, false]) {
      assert.deepEqual(c("day", phase, { ...D25, rising }, 1), { scene: "presents", cal: null, table: null, crib: 1, shoes: FILLED, gifts: 2, wraps: true });
    }
  });
  test("26 Dec: the visit in every phase; the shoes put away, two presents and the wrappings left", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) assert.deepEqual(c("after", phase, { ...D26, rising }), { scene: "visit", cal: null, table: null, crib: 1, shoes: null, gifts: 2, wraps: true });
  });
  test("the crib at the foot of the tree every day; the manger empty until the night of the 24th, filled from the small hours of the 25th", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) {
      for (const [part, o] of [["lead", D22], ["lead", D23], ["day", D24]]) for (const n of [0, 1]) assert.equal(c(part, phase, { ...o, rising }, n).crib, CRIB_EMPTY, `${part} ${phase} ${rising}`);
      for (const [part, o] of [["day", D25], ["after", D26]]) assert.equal(c(part, phase, { ...o, rising }).crib, CRIB_FILLED, `${part} ${phase} ${rising}`);
    }
  });
  test("Père Noël only on the evening of the 24th and in the small hours after it", () => {
    for (const [part, o] of [["lead", D22], ["lead", D23], ["day", D24], ["day", D25], ["after", D26]]) {
      for (const phase of PHASES) for (const rising of [null, true, false]) for (const n of [0, 1]) {
        const ctx = { ...o, rising }, p = c(part, phase, ctx, n);
        const evening24 = part === "day" && !o.dayIndex && (phase === "dusk" || (phase === "night" && rising !== true));
        const small25 = part === "day" && o.dayIndex === 1 && phase === "night" && rising === true;
        assert.equal(p.scene === "pereNoel", (evening24 && n % 2 === 1) || small25, `${part} ${JSON.stringify(ctx)} ${phase} ${n}`);
      }
    }
  });
  test("the weather: the bûche under a glass cover in rain, storm and snow", () => {
    for (const family of ["rain", "storm", "snow"]) assert.equal(weatherOf({ family, band: "cool" }).covered, true);
    for (const family of ["clear", "partly", "cloudy", "fog", "exceptional"]) assert.equal(weatherOf({ family, band: "cool" }).covered, false);
  });
});

describe("noel-fr: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("sizes and frame counts: every frame of a sprite the same size", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
    }
    assert.deepEqual([size(KID), KID.length], [[10, 14], 9]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 17], 8]);
    assert.deepEqual([size(PERE_NOEL), PERE_NOEL.length], [[16, 22], 7]);
    assert.deepEqual([size(CALENDAR), CALENDAR.length, size(TABLE), TABLE.length, size(SHOES), SHOES.length], [[19, 17], 4, [26, 10], 2, [9, 6], 3]);
    assert.equal(PN_FRAMES.give, 6);
  });
  test("the Advent calendar: 24 doors, 21 to 24 of them open", () => {
    const open = (g) => g.join("").split("r").length - 1, shut = (g) => (g.join("").split("q").length - 1) / 2;
    assert.deepEqual(CALENDAR.map(open), [21, 22, 23, 24]);
    assert.deepEqual(CALENDAR.map((g) => open(g) + shut(g)), [24, 24, 24, 24]);
  });
  test("the table: laid, and the bûche on it; no candles or flames (none is recorded for France)", () => {
    assert.ok(!TABLE[LAID].join("").includes("b") && TABLE[BUCHE].join("").includes("b"));
    for (const g of TABLE) assert.ok(!g.join("").includes("t"), "no flame");
  });
  test("no wine on the table: plain glasses and a plain jug only (no red or dark red liquid)", () => {
    for (const g of TABLE) assert.ok(!g.slice(1, 4).some((r) => /[d]/.test(r)));
  });
  test("the shoes: not there yet (clear), empty, a present in each", () => {
    assert.ok(SHOES[NOT_YET].every((r) => /^\.+$/.test(r)));
    assert.ok(SHOES[EMPTY].slice(0, 3).every((r) => /^\.+$/.test(r)) && SHOES[EMPTY].slice(3).join("").includes("S"));
    assert.deepEqual(SHOES[FILLED].slice(3), SHOES[EMPTY].slice(3), "the same shoes");
    assert.ok(/[ye]/.test(SHOES[FILLED].slice(1, 3).join("")), "presents at their tops");
  });
  test("the bûche is carried plain or under a glass cover", () => {
    assert.equal(BUCHE_CARRY.length, 2);
    assert.ok(BUCHE_CARRY[1].join("").includes("v") && !BUCHE_CARRY[0].join("").includes("v"));
  });
  test("Père Noël: a hooded robe to the ankles, white only round the hood and in the beard, a basket on his back; no black boots or belt", () => {
    for (const f of PERE_NOEL) {
      assert.ok(!f.slice(6).join("").includes("k"), "no black boots or belt (only the eye)");
      assert.ok(f.slice(0, 11).some((r) => r.startsWith("q")), "the basket");
      assert.ok(f.slice(12, 20).every((r) => !r.includes("n")), "no white hem");
    }
  });
  test("the tree's lights are never the fir's own green; the gold star on top, already in place", () => {
    assert.ok(!I.NF_TREE.lightColours.some((col) => col === "e" || col === "j"));
    assert.deepEqual([I.NF_TREE.topper, I.NF_TREE.stage], ["star", 3]);
  });
  test("the hotte: a tall basket on his back, wider at the top than at the base, toys over the rim, two straps across the robe", () => {
    const w = (r) => r.replace(/\./g, "").length, rim = HOTTE.findIndex((r) => r === "hhhh");
    assert.ok(rim > 0 && /[ruy]/.test(HOTTE.slice(0, rim).join("")), "toys over the rim");
    assert.ok(w(HOTTE[rim]) > w(HOTTE[HOTTE.length - 1]), "wider at the top");
    assert.ok(HOTTE.length - rim >= 7, "tall");
    for (const f of PERE_NOEL) {
      assert.deepEqual(f.slice(0, HOTTE.length).map((r) => r.slice(0, 4)), HOTTE, "on his back in every frame");
      assert.equal(f.slice(6, 11).join("").split("a").length - 1, 5, "two straps");
    }
  });
  test("the crib: a stable with the shepherd, the miller and the manger, no animals (none sourced); the manger empty, then the infant in it; nothing else changes", () => {
    assert.deepEqual([CRIB.length, CRIB[0].length, CRIB[0][0].length], [2, 12, 20]);
    const diff = CRIB[0].flatMap((r, y) => [...r].map((ch, x) => (ch !== CRIB[1][y][x] ? [x, y] : null)).filter(Boolean));
    assert.deepEqual(diff, [[9, 8], [10, 8]], "only the manger's top");
    assert.equal(CRIB[0][8].slice(9, 11), "oo", "empty");
    assert.ok(!CRIB[0].join("").includes("G"), "no donkey");
    assert.equal((CRIB[0].join("").match(/l/g) || []).length, 4, "the miller's sack only: no ox");
    assert.ok(CRIB[0].slice(4, 11).every((r) => /^[oby]+$/.test(r.slice(5, 15))), "the stable's inside holds the manger alone");
  });
  test("every palette letter used is defined", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in I.NF_PAL, `${k}: ${ch}`);
  });
  test("no sleigh: the show uses the sleigh family for the walk only", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/noel-fr.js", import.meta.url), "utf8").replace(/\/\/.*$/gm, "");
    assert.ok(!/sleigh(Pass|Art|Away)/.test(src) && /bringerPass/.test(src));
  });
});
