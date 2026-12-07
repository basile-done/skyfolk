// Páscoa, Easter in Portugal: the window on the calendar (Good Friday and
// Holy Saturday the lead-up, Easter Sunday the day, Easter Monday the
// afterglow, on the Western date; nothing on Maundy Thursday or the
// Tuesday), the scene each day and phase plays (Good Friday the salt cod,
// Saturday the whitewash and the table dressed, Sunday the doorstep, the
// visit once, the folar, the walk home; Monday the visit going on, and home in the evening),
// decided by what the date has seen; the house, the doorstep and the
// table each day shows; polar day and night; and the sprite and content
// rules (the eggs family's brown-red eggs and plain basket, nothing
// written, only the cast the show names).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "pascoa-pt";
const S = T.season(ID);
const I = S.internals;
const { ART, PT_PAL, SHEETS, CASA, MESA, STREW, STREW_N, PT_RUSSET, PT_EGGS, PT_BASKET, T_BARE, T_COD, T_POT, T_CLOTH, T_VASE, T_EASTER, SCENE_NAMES, plan, sheetFrames, JUMP, SLIP, STAND, ACT_A, ACT_B } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.part === "after" ? b.daysFromDay : b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, daysFromDay: 0, daysToDay: 0, dayIndex: 0 };
const fri = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, daysToDay: 2, partDays: 2, ...o }, st);
const sat = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 1, daysToDay: 1, partDays: 2, ...o }, st);
const sun = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, partDays: 1, ...o }, st);
const mon = (phase, o = {}, st = {}) => plan({ ...base, part: "after", phase, daysFromDay: 1, partDays: 1, ...o }, st);
const SMALL = { rising: true }, EVE = { rising: false };
// The Western Easter Sundays, the entry's sample dates among them (2027, 2028, 2029).
const EASTER = { 2026: [4, 5], 2027: [3, 28], 2028: [4, 16], 2029: [4, 1], 2030: [4, 21], 2031: [4, 13], 2035: [3, 25], 2038: [4, 25], 2045: [4, 9] };
const shift = (y, m, d, k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };

describe("pascoa-pt on the calendar", () => {
  test("Good Friday and Holy Saturday the lead-up, Easter Sunday the day, Easter Monday the afterglow; nothing on Thursday or Tuesday", () => {
    for (const [y, [m, d]] of Object.entries(EASTER)) {
      const at = (k) => beat(...shift(+y, m, d, k));
      assert.equal(at(-3), null, `${y} Thursday`);
      assert.deepEqual(at(-2), [ID, "lead", 2], `${y} Good Friday`);
      assert.deepEqual(at(-1), [ID, "lead", 1], `${y} Holy Saturday`);
      assert.deepEqual(at(0), [ID, "day", 0], `${y} Sunday`);
      assert.deepEqual(at(1), [ID, "after", 1], `${y} Monday`);
      assert.equal(at(2), null, `${y} Tuesday`);
    }
    for (let y = 2026; y <= 2045; y++) {
      const days = [];
      for (let k = 0; k < 70; k++) { const [yy, m, d] = shift(y, 3, 15, k); const b = beat(yy, m, d); if (b) days.push(b.join()); }
      assert.deepEqual(days, [`${ID},lead,2`, `${ID},lead,1`, `${ID},day,0`, `${ID},after,1`], `${y}: four days, in order`);
    }
  });
  test("the research's sample dates are Easter Sunday", () => {
    for (const date of ["2027-03-28", "2028-04-16", "2029-04-01"]) assert.deepEqual(beat(...date.split("-").map(Number)), [ID, "day", 0], date);
  });
  test("a Portuguese show, nationwide, named Páscoa, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Páscoa");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-26"), [ID, "lead"]);
    assert.deepEqual(at("2027-03-28"), [ID, "day"]);
    assert.deepEqual(at("2027-03-29"), [ID, "after"]);
    assert.equal(at("2027-03-25"), null);
    assert.equal(at("2027-03-30"), null);
    assert.equal(at("2027-03-28", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("pascoa-pt: the scene per day and phase", () => {
  test("Good Friday: calm in the small hours, the salt cod in every other phase; the cod on the table once laid; the house dull, the doorstep bare", () => {
    assert.equal(fri("night", SMALL).scene, "calm");
    for (const o of [{ phase: "dawn" }, { phase: "morning" }, { phase: "afternoon" }, { phase: "dusk" }, { phase: "night", ...EVE }]) {
      const p = fri(o.phase, o);
      assert.deepEqual([p.day, p.scene, p.white, p.strew, p.table], ["fri", "cod", 0, 0, T_BARE], o.phase);
      assert.equal(fri(o.phase, o, { cod: true }).table, T_COD);
    }
  });
  test("Holy Saturday: calm before dawn; the whitewash at dawn and in the morning; the table dressed from the afternoon, a step at a time", () => {
    assert.deepEqual([sat("night", SMALL).scene, sat("night", SMALL).white], ["calm", 0]);
    for (const ph of ["dawn", "morning"]) {
      assert.deepEqual([sat(ph).scene, sat(ph).white, sat(ph).table], ["whitewash", 0, T_BARE], ph);
      assert.equal(sat(ph, {}, { white: true }).white, 1, "white once seen");
    }
    for (const o of [{ phase: "afternoon" }, { phase: "dusk" }, { phase: "night", ...EVE }]) {
      const p = sat(o.phase, o);
      assert.deepEqual([p.scene, p.white, p.table], ["dress", 1, T_BARE], o.phase);
      assert.equal(sat(o.phase, o, { table: T_CLOTH }).table, T_CLOTH);
      assert.equal(sat(o.phase, o, { table: T_VASE }).table, T_VASE);
    }
  });
  test("Easter Sunday: calm before dawn; the doorstep strewn at dawn; the folar in the morning, then the visit once; the folar in the afternoon; the walk home at dusk and in the evening", () => {
    assert.deepEqual([sun("night", SMALL).scene, sun("night", SMALL).strew], ["calm", 0]);
    assert.deepEqual([sun("dawn").scene, sun("dawn").strew, sun("dawn", {}, { strew: 2 }).strew], ["strew", 0, 2]);
    assert.deepEqual([sun("morning").opener, sun("morning").scene, sun("morning").strew], ["folar", "visit", 3]);
    assert.deepEqual([sun("morning", {}, { visited: true }).opener, sun("morning", {}, { visited: true }).scene], [undefined, "folar"], "the visit comes once a date");
    assert.deepEqual([sun("afternoon").opener, sun("afternoon").scene], [undefined, "folar"]);
    for (const o of [{ phase: "dusk" }, { phase: "night", ...EVE }]) assert.equal(sun(o.phase, o).scene, "home", o.phase);
    for (const ph of PHASES) for (const rising of [null, true, false]) {
      const p = sun(ph, { rising });
      assert.deepEqual([p.white, p.table], [1, T_EASTER], `${ph} ${rising}`);
    }
  });
  test("Easter Monday: the visit goes on by day and walks home in the evening; calm in the small hours; the doorstep thinner", () => {
    for (const ph of ["dawn", "morning", "afternoon", "dusk"]) assert.deepEqual([mon(ph).scene, mon(ph).strew, mon(ph).table], ["onward", 2, T_EASTER], ph);
    assert.equal(mon("night", SMALL).scene, "calm");
    assert.equal(mon("night", EVE).scene, "homeward");
    assert.equal(mon("night").scene, "homeward", "a night with no sunrise to come");
  });
  test("every day type plays something with a figure: polar night (the evening), a day of morning and afternoon only, polar day", () => {
    const figure = (p) => p.scene !== "calm" || !!p.opener;
    for (const day of [fri, sat, sun, mon]) for (const rising of [false, null]) assert.ok(figure(day("night", { rising })), "an all-night day: the evening has the cod, the table, the walk home, the visit going home");
    for (const day of [fri, sat, sun, mon]) assert.ok(["morning", "afternoon"].every((ph) => figure(day(ph))), "morning and afternoon only");
  });
  test("every scene is named, and the plan never throws in any weather, phase or memory", () => {
    const STATES = [{}, { cod: true }, { white: true }, { table: T_POT }, { table: T_VASE }, { strew: 1 }, { strew: 3 }, { visited: true }];
    for (const day of [fri, sat, sun, mon]) for (const ph of [...PHASES, undefined]) for (const rising of [null, true, false]) for (const st of STATES) for (const family of ["clear", "rain", "snow", "storm", "fog"]) {
      const p = day(ph, { rising, family }, st);
      assert.ok(SCENE_NAMES.includes(p.scene), p.scene);
      if (p.opener) assert.ok(SCENE_NAMES.includes(p.opener));
      assert.ok(p.strew >= 0 && p.strew <= 3 && (p.white === 0 || p.white === 1) && p.table >= T_BARE && p.table <= T_EASTER);
    }
  });
});

describe("pascoa-pt: the art", () => {
  const size = (frames) => frames.map((f) => [f[0].length, f.length]);
  test("every sheet has nine frames of one size; the people at the card's scale", () => {
    for (const [n, a] of Object.entries(ART)) {
      const [w, h] = [a.frames[0][0].length, a.frames[0].length];
      for (const f of a.frames) { assert.equal(f.length, h, n); for (const r of f) assert.equal(r.length, w, n); }
    }
    for (const n of Object.keys(SHEETS)) {
      assert.equal(ART[n].frames.length, 9, n);
      const [w, h] = size(ART[n].frames)[0];
      assert.ok(w >= 14 && w <= 18 && h >= 18 && h <= 20, `${n}: ${w} × ${h}`);
      assert.deepEqual(size(ART[`${n}Snow`].frames)[0], [w + 2, h + 2], `${n}: the snow strip on the outlined grid`);
    }
    assert.equal(STAND, 6); assert.deepEqual([JUMP, SLIP, ACT_A, ACT_B], [4, 5, 7, 8]);
  });
  test("every letter drawn is in its palette", () => {
    for (const [n, a] of Object.entries(ART)) {
      const pal = a.pal || PT_PAL;
      for (const f of a.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in pal, `${n}: "${ch}"`);
    }
  });
  test("the things in the hand show only on the sheets that carry them", () => {
    const has = (n, ch) => ART[n].frames.some((f) => f.some((r) => r.includes(ch)));
    assert.ok(has("madrinhaFolar", "Z") && has("afilhadaFolar", "Z"), "the folar's dough strips");
    assert.ok(!has("madrinha", "Z") && !has("afilhada", "Z"), "no folar on the plain sheets");
    assert.ok(has("donaCod", "C") && !has("dona", "C"), "the salt cod");
    assert.ok(has("sineta", "x"), "the hand bell");
    assert.ok(!sheetFrames(SHEETS.madrinhaFolar, false).some((f) => f.some((r) => r.includes("Z"))), "withProp false: the figure alone (for its snow strip)");
  });
  test("the house front in five frames and three mirrored; the doorstep from bare to full; the table in its six steps", () => {
    assert.equal(CASA.length, 8);
    assert.deepEqual(size(CASA)[0], [18, 20]);
    assert.deepEqual(STREW_N, [0, 16, 32, 50]);
    const count = (f) => f.join("").replace(/\./g, "").length;
    assert.deepEqual(STREW.map(count).map((n, i) => n > 0 === i > 0), [true, true, true, true]);
    assert.ok(count(STREW[1]) < count(STREW[2]) && count(STREW[2]) < count(STREW[3]));
    assert.equal(MESA.length, 6);
    assert.deepEqual([T_BARE, T_COD, T_POT, T_CLOTH, T_VASE, T_EASTER], [0, 1, 2, 3, 4, 5]);
    const has = (f, ch) => MESA[f].some((r) => r.includes(ch));
    assert.ok(has(T_COD, "C") && !has(T_BARE, "C"), "the salt cod on its plate");
    assert.ok(has(T_POT, "O"), "onion skins in the pot");
    assert.ok(has(T_EASTER, "R") && has(T_EASTER, "i") && !has(T_VASE, "R"), "the orange and its coin on Sunday only");
  });
  test("the eggs are the eggs family's: brown-red from onion skins, plain; the basket plain wicker", () => {
    for (const c of PT_RUSSET) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
      assert.ok(r > g && g > b && r < 0xb0, `${c}: brown-red`);
    }
    assert.deepEqual(PT_EGGS, { colours: PT_RUSSET, pattern: "plain", size: "small" });
    assert.deepEqual(PT_BASKET, { ribbon: null, eggs: PT_RUSSET });
  });
  test("only the show's own cast; nothing written", () => {
    assert.deepEqual(Object.keys(SHEETS).sort(), ["afilhada", "afilhadaFolar", "cesteiro", "dona", "donaBrush", "donaCod", "donaFlores", "madrinha", "madrinhaFolar", "sineta"]);
    const src = String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join("\n");
    assert.doesNotMatch(src, /hare|fillText|textContent|innerText/i);
  });
});
