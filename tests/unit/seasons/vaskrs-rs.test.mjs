// Vaskrs, Easter in Serbia: the window on the calendar (Good Friday and Holy
// Saturday the lead-up, Easter Sunday, Monday and Tuesday the days, nothing
// on Maundy Thursday or the Wednesday), the scene each day and phase plays
// (the first red egg set on its shelf on Good Friday, then nobody; the eggs
// dyed and the dish set down on Saturday; the washing at dawn and the
// tapping on Sunday; the visit and the hunt on Monday; the greeting on
// Tuesday), decided by what the date has seen; polar day and night; the
// layout; and the sprite and content rules (natural dyes, the eggs and
// basket the family's, no hare, the bread round with red eggs, nothing
// written).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "vaskrs-rs";
const S = T.season(ID);
const I = S.internals;
const { ART, VK_PAL, DYE, ADULT, KID, SHELF, POT, BASIN, BREAD, DISH, VK_BASKET, KID_FRAMES, A_FRAMES, EGGS_N, STAND, STOOP, A_REACH, K_REACH, plan, layout } = I;
const FULL = 5;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, daysFromDay: 0 };
const fri = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 0, daysToDay: 2, partDays: 2, ...o }, st);
const sat = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 1, daysToDay: 1, partDays: 2, ...o }, st);
const day = (i) => (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: i, daysToDay: 0, partDays: 3, ...o }, st);
const [sun, mon, tue] = [day(0), day(1), day(2)];
const DAYS = { fri, sat, sun, mon, tue };
const EVENING = [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }];
const SMALL = { phase: "night", rising: true };
const STATES = [{}, { guard: true }, { guard: true, dyed: 3 }, { guard: true, dyed: 5, food: true }, { laid: true }, { laid: true, washed: true }, { visit: true }, { visit: true, found: true }];
// Orthodox Easter Sundays (the core's rule, checked against known years).
const EASTER = { 2026: [4, 12], 2027: [5, 2], 2028: [4, 16], 2029: [4, 8], 2030: [4, 28], 2031: [4, 13], 2035: [4, 29], 2040: [5, 6] };
const shift = (y, m, d, k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };

describe("vaskrs-rs on the calendar", () => {
  test("Good Friday and Holy Saturday the lead-up, Sunday to Tuesday the days; nothing on Maundy Thursday or the Wednesday, 2026–2045", () => {
    for (const [y, [m, d]] of Object.entries(EASTER)) {
      const at = (k) => beat(...shift(+y, m, d, k));
      assert.equal(at(-3), null, `${y} Thursday`);
      assert.deepEqual(at(-2), [ID, "lead", 2], `${y} Good Friday`);
      assert.deepEqual(at(-1), [ID, "lead", 1], `${y} Holy Saturday`);
      for (const k of [0, 1, 2]) assert.deepEqual(at(k), [ID, "day", k], `${y} day ${k}`);
      assert.equal(at(3), null, `${y} Wednesday`);
    }
    for (let y = 2026; y <= 2045; y++) {
      const days = [];
      for (let k = 0; k < 75; k++) { const [yy, m, d] = shift(y, 3, 25, k); const b = beat(yy, m, d); if (b) days.push(b.join()); }
      assert.deepEqual(days, [`${ID},lead,2`, `${ID},lead,1`, `${ID},day,0`, `${ID},day,1`, `${ID},day,2`], `${y}: five days, in order`);
    }
  });
  test("a Serbian show, nationwide, named Vaskrs, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Vaskrs");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2028-04-14"), [ID, "lead"]);
    assert.deepEqual(at("2028-04-18"), [ID, "day"]);
    assert.equal(at("2028-04-13"), null);
    assert.equal(at("2028-04-19"), null);
    assert.equal(at("2028-04-16", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("vaskrs-rs: the scene per day and phase", () => {
  test("Good Friday: the first red egg set on its shelf until it is, in every phase and weather; then quiet; the pot stands, the egg on the shelf only once set", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) for (const family of ["clear", "storm", "snow"]) {
      const a = fri(phase, { rising, family }), b = fri(phase, { rising, family }, { guard: true });
      assert.deepEqual([a.scene, a.guard, a.pot, a.basket, a.basin, a.bread, a.eggs], ["first", false, true, null, null, false, false], `${phase} ${rising} ${family}`);
      assert.deepEqual([b.scene, b.guard], ["quiet", true]);
    }
  });
  test("Holy Saturday: calm in the small hours; the eggs dyed into the basket until it is full, then the dish, then calm; the basket shows what was put in", () => {
    assert.deepEqual([sat("night", SMALL).scene, sat("night", SMALL, { dyed: 2 }).basket], ["calm", 2]);
    for (const o of [{ phase: "dawn" }, { phase: "morning" }, { phase: "afternoon" }, ...EVENING]) {
      for (const n of [0, 1, 4]) assert.deepEqual([sat(o.phase, o, { dyed: n }).scene, sat(o.phase, o, { dyed: n }).basket, sat(o.phase, o, { dyed: n }).dish], ["dye", n, false], `${o.phase} ${n}`);
      assert.deepEqual([sat(o.phase, o, { dyed: 5 }).scene, sat(o.phase, o, { dyed: 9 }).basket], ["food", FULL]);
      assert.deepEqual([sat(o.phase, o, { dyed: 5, food: true }).scene, sat(o.phase, o, { dyed: 5, food: true }).dish], ["calm", true]);
      assert.equal(sat(o.phase, o).guard, true, "the guardian egg on its shelf");
    }
  });
  test("Easter Sunday: the washing in the small hours, at dawn and in the morning until the child has washed; the tapping by day; the walk with the egg from dusk", () => {
    for (const o of [SMALL, { phase: "dawn" }, { phase: "morning" }]) {
      assert.deepEqual([sun(o.phase, o).scene, sun(o.phase, o).basin], ["wash", false], o.phase);
      assert.deepEqual([sun(o.phase, o, { laid: true }).scene, sun(o.phase, o, { laid: true }).basin], ["wash", true]);
      assert.equal(sun(o.phase, o, { laid: true, washed: true }).scene, "tap");
    }
    assert.deepEqual([sun("afternoon").scene, sun("afternoon").basin], ["tap", true], "a window after the morning: the egg in the water already");
    for (const o of EVENING) assert.deepEqual([sun(o.phase, o).scene, sun(o.phase, o).basin], ["evening", true]);
    for (const phase of PHASES) assert.deepEqual([sun(phase).basket, sun(phase).pot, sun(phase).bread, sun(phase).eggs], [FULL, false, false, false]);
  });
  test("Easter Monday: by day a visit first, then the hunt until every egg is found, then visits; at night the walk home; the bread and the hidden eggs every phase", () => {
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) {
      assert.equal(mon(phase).scene, "visit");
      assert.equal(mon(phase, {}, { visit: true }).scene, "hunt");
      assert.equal(mon(phase, {}, { visit: true, found: true }).scene, "visit");
    }
    for (const rising of [true, false, null]) assert.equal(mon("night", { rising }, { visit: true }).scene, "home");
    for (const phase of PHASES) assert.deepEqual([mon(phase).bread, mon(phase).eggs, mon(phase).basket, mon(phase).basin], [true, true, FULL, null]);
  });
  test("Easter Tuesday: the greeting by day, the walk home at night; the bread, no hidden eggs", () => {
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.deepEqual([tue(phase).scene, tue(phase).bread, tue(phase).eggs], ["greet", true, false]);
    assert.equal(tue("night").scene, "home");
  });
  test("decided by what the date has seen, not by a count: the same marks give the same scene every time; nothing goes back", () => {
    for (let k = 0; k < 3; k++) {
      assert.equal(fri("afternoon").scene, "first");
      assert.equal(sat("morning", {}, { dyed: 2 }).scene, "dye");
      assert.equal(sun("dawn", {}, { laid: true }).scene, "wash");
      assert.equal(mon("morning", {}, { visit: true }).scene, "hunt");
    }
    for (let n = 0; n < 7; n++) assert.ok(sat("morning", {}, { dyed: n + 1 }).basket >= sat("morning", {}, { dyed: n }).basket, "the basket never empties");
    for (const phase of PHASES) assert.equal(fri(phase, {}, { guard: true }).guard, true, "the egg stays on its shelf");
  });
  test("every day plays something in every phase, by the sun alone (polar day and night included); the shelf with its egg from Saturday on", () => {
    const scenes = ["first", "quiet", "calm", "dye", "food", "wash", "tap", "evening", "visit", "hunt", "greet", "home"];
    for (const [name, f] of Object.entries(DAYS)) for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of STATES) {
      const p = f(phase, { rising }, st);
      assert.ok(scenes.includes(p.scene), `${name} ${phase} ${rising}`);
      assert.equal(p.day, name);
      if (name !== "fri") assert.equal(p.guard, true);
    }
  });
  test("polar day (no night, no dusk): Friday's egg, the dyeing, the washing and the tapping, the visit and the hunt, the greeting; polar night: the egg, the dyeing, the washing and the walks, no hunt", () => {
    const days = (f, st = {}) => [...new Set(["dawn", "morning", "afternoon"].map((phase) => f(phase, {}, st).scene))].sort();
    assert.deepEqual([days(fri), days(sat), days(sun), days(sun, { laid: true, washed: true }), days(mon), days(mon, { visit: true }), days(tue)],
      [["first"], ["dye"], ["tap", "wash"], ["tap"], ["visit"], ["hunt"], ["greet"]]);
    const night = (f, rising, st) => f("night", { rising }, st).scene;
    assert.deepEqual([night(fri, true), night(sat, true), night(sat, false), night(sun, true), night(sun, false), night(mon, true), night(tue, false)], ["first", "calm", "dye", "wash", "evening", "home", "home"]);
    for (const f of [mon, tue]) for (const rising of [true, false, null]) assert.ok(!["hunt", "visit", "greet"].includes(night(f, rising, { visit: true })));
  });
  test("the weather never changes the plan (the families and LOOKS carry it)", () => {
    for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "hot"]) for (const phase of PHASES) for (const rising of [null, true, false]) for (const [name, f] of Object.entries(DAYS)) {
      assert.deepEqual(f(phase, { rising, family, band }), f(phase, { rising }), `${name} ${phase} ${family}`);
    }
  });
});

describe("vaskrs-rs: the layout", () => {
  const c = (el, width) => ({ el, width });
  test("the table on the widest card 180 px or more, the shelf top-right on the first other card; one card alone carries both, the shelf top-left", () => {
    assert.deepEqual(layout([c("a", 150), c("b", 380), c("d", 200)]), { shelf: { el: "a", zone: "top-right" }, table: { el: "b", main: 0.25, basket: 0.55, side: 0.85 } });
    assert.deepEqual(layout([c("a", 150), c("b", 150)]).table.el, "a");
    assert.deepEqual(layout([c("a", 400)]), { shelf: { el: "a", zone: "top-left" }, table: { el: "a", main: 0.45, basket: 0.68, side: 0.92 } });
    assert.deepEqual(layout([]), {});
  });
  test("the hidden eggs on Monday: none on the table, none beside the shelf; found ones stay found in the next window", () => {
    const cards = [{ el: "a", width: 400, top: 200 }, { el: "b", width: 400, top: 200 }, { el: "c", width: 300, top: 420 }, { el: "e", width: 300, top: 420 }];
    const forDecor = T.DECOR.forDecor, create = document.createElement;
    document.createElement = (t) => (t === "canvas"
      ? { width: 0, height: 0, getContext: () => ({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }), toDataURL: () => "data:image/png;base64,x" }
      : create(t));
    T.DECOR.forDecor = () => cards;
    try {
      const mk = () => ({ owner: {}, vk: { at: { shelf: { el: "a", zone: "top-right" }, table: { el: "b", main: 0.25, basket: 0.55, side: 0.85 } } }, decorate: (spec) => Object.assign(spec, { dead: false, boxes: new Map(), data: spec.data }) });
      const D = { st: {}, spots: null };
      I.eggsFor(mk(), D);
      assert.equal(D.spots.length, EGGS_N);
      assert.ok(D.spots.every((s) => s.frame >= 0 && !s.found), "hidden already");
      assert.ok(D.spots.every((s) => s.el !== "b"), "none on the table");
      assert.ok(D.spots.filter((s) => s.el === "a").every((s) => s.frac < 0.6), "not by the shelf");
      D.spots[0].found = true;
      const D2 = { st: {}, spots: D.spots.map((s) => ({ ...s })) };
      I.eggsFor(mk(), D2);
      assert.deepEqual(D2.spots.map((s) => [s.egg, s.frame, s.found]), D.spots.map((s) => [s.egg, s.frame, s.found]));
      assert.deepEqual(I.eggState(D2), { found: false });
      D2.spots.forEach((s) => { s.found = true; });
      assert.deepEqual(I.eggState(D2), { found: true });
    } finally { T.DECOR.forDecor = forDecor; document.createElement = create; }
  });
});

describe("vaskrs-rs: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const count = (g, re) => (g.join("").match(re) || []).length;
  test("sizes and frame counts: every frame of a sprite the same size; palette letters all known", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || VK_PAL[ch], `${k}: ${ch}`);
    }
    assert.deepEqual([size(KID), KID.length, size(ADULT), ADULT.length], [[10, 13], 9, [12, 16], 8]);
    assert.deepEqual([size([SHELF]), size([POT]), size(BASIN), BASIN.length, size([BREAD]), size([DISH])], [[14, 5], [14, 10], [18, 8], 2, [16, 8], [12, 7]]);
    assert.deepEqual([KID_FRAMES, A_FRAMES], [{ walk: 4, jump: 4, slip: 5, stand: 6, stoop: 7 }, { walk: 4, jump: 4, slip: 5, stand: 6 }]);
    assert.deepEqual([STAND, STOOP, K_REACH, A_REACH], [6, 7, 8, 7]);
    for (const who of ["mother", "guest"]) assert.equal(ART[who].frames.length, 8, who);
    for (const who of ["kidRed", "kidBlue"]) assert.equal(ART[who].frames.length, 9, who);
  });
  test("no hare: no hare, rabbit, egg or basket drawn by the show; the eggs and the basket are the family's, in natural dyes, the basket with no ribbon", () => {
    assert.ok(!Object.keys(ART).some((k) => /hare|rabbit|bunny|egg|basket/i.test(k)));
    assert.doesNotMatch(String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join(""), /hare|rabbit/i);
    assert.deepEqual(DYE, ["#b3261e", "#8c3a1c", "#6b4423", "#5d7a2e", "#c4302b"], "madder, onion skin, walnut, nettle, red");
    assert.deepEqual(VK_BASKET, { ribbon: null, eggs: DYE });
    assert.equal(EGGS_N, 5);
  });
  test("the figures reach out and the child stoops; nobody carries a thing in their own frames", () => {
    assert.equal(ADULT[A_REACH][6][11], "s", "an arm out");
    assert.equal(KID[K_REACH][6][9], "s", "an arm out");
    assert.equal(KID[STOOP][8][9], "s", "a hand low");
    for (const F of [KID, ADULT]) for (const g of F) assert.equal(count(g, /[xzhcpfi]/g), 0);
  });
  test("the things: a shelf on brackets, the pot with its dye and onion skins, the bowl of water with sprigs only once laid, the round bread with red eggs set in, the covered dish", () => {
    assert.ok(count([SHELF[0], SHELF[1]], /[al]/g) === 28 && count(SHELF.slice(2), /a/g) >= 4);
    assert.ok(count(POT, /x/g) >= 6 && count(POT, /z/g) >= 3 && count(POT, /[ij]/g) >= 60);
    assert.ok(count(BASIN[0], /[ef]/g) === 0 && count(BASIN[1], /[ef]/g) >= 8 && count(BASIN[0], /p/g) >= 14);
    assert.ok(count(BREAD, /[rd]/g) >= 8 && count(BREAD, /h/g) >= 20, "red eggs in a crust");
    assert.ok(BREAD[0].startsWith(".....") && BREAD[5].startsWith("h"), "round: narrow at the top");
    assert.ok(count(DISH, /w/g) >= 20 && count(DISH, /r/g) >= 12);
  });
  test("nothing written, nothing religious drawn: no letters, no greeting, no cross", () => {
    const src = String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join("");
    assert.doesNotMatch(src, /Hristos|vaskrse|fillText|cross|icon/i);
  });
});
