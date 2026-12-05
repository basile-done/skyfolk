// Easter in the United States: the window on the calendar (Holy Saturday
// the lead-up, Easter Sunday and Monday the days, nothing on Good Friday or
// the Tuesday), the scene each day and phase plays (Saturday's hats made
// into nests, the hare leaving eggs, nests and its basket before it is
// light on Sunday, the hunt from the morning, Monday's egg roll), decided
// by what the date has seen; polar day and night; the layout and the eggs
// kept for the date; and the sprite and content rules (the hare, the eggs
// and the baskets are the family's; pastel eggs; the hat turned over with
// grass; the long-handled spoon; nothing written).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "easter-us";
const S = T.season(ID);
const I = S.internals;
const { ART, EU_PAL, KID, PUSH, HATS, SPOON, ROLLS, TUFT, STAKE, EU_EGGS, EU_NEST_EGGS, EU_BASKET, EU_KID_BASKET, KID_FRAMES, EGGS_N, NEST_IDS, STAND, STOOP, PUSH_STAND, plan, layout } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, daysFromDay: 0 };
const sat = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 0, daysToDay: 1, partDays: 1, ...o }, st);
const sun = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 0, daysToDay: 0, partDays: 2, ...o }, st);
const mon = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 1, daysToDay: 0, partDays: 2, ...o }, st);
const DAYS = { sat, sun, mon };
const SMALL = { phase: "night", rising: true };
const ALL = { made: true, filled: true, basket: true, hidden: true };
const STATES = [{}, { made: true }, { made: true, filled: true }, { made: true, hidden: true }, ALL, { ...ALL, found: true }];
const EASTER = { 2026: [4, 5], 2027: [3, 28], 2028: [4, 16], 2029: [4, 1], 2030: [4, 21], 2031: [4, 13], 2035: [3, 25], 2038: [4, 25], 2045: [4, 9] };
const shift = (y, m, d, k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };

describe("easter-us on the calendar", () => {
  test("Holy Saturday the lead-up, Easter Sunday and Monday the days; nothing on Good Friday or the Tuesday, 2026–2045", () => {
    for (const [y, [m, d]] of Object.entries(EASTER)) {
      const at = (k) => beat(...shift(+y, m, d, k));
      assert.equal(at(-2), null, `${y} Good Friday`);
      assert.deepEqual(at(-1), [ID, "lead", 1], `${y} Holy Saturday`);
      assert.deepEqual(at(0), [ID, "day", 0], `${y} Sunday`);
      assert.deepEqual(at(1), [ID, "day", 1], `${y} Monday`);
      assert.equal(at(2), null, `${y} Tuesday`);
    }
    for (let y = 2026; y <= 2045; y++) {
      const days = [];
      for (let k = 0; k < 70; k++) { const [yy, m, d] = shift(y, 3, 15, k); const b = beat(yy, m, d); if (b) days.push(b.join()); }
      assert.deepEqual(days, [`${ID},lead,1`, `${ID},day,0`, `${ID},day,1`], `${y}: three days, in order`);
    }
  });
  test("an American show, nationwide, named Easter, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Easter");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-27"), [ID, "lead"]);
    assert.deepEqual(at("2027-03-29"), [ID, "day"]);
    assert.equal(at("2027-03-26"), null);
    assert.equal(at("2027-03-30"), null);
    assert.equal(at("2027-03-28", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("easter-us: the scene per day and phase", () => {
  test("Holy Saturday: the hats only in the small hours; from dawn to the evening the nests are made, then looked at", () => {
    assert.deepEqual([sat("night", { rising: true }).scene, sat("night", { rising: true }).hats], ["calm", true]);
    assert.equal(sat("night", { rising: true }, { made: true }).scene, "calm");
    for (const o of [{ phase: "dawn" }, { phase: "morning" }, { phase: "afternoon" }, { phase: "dusk" }, { phase: "night", rising: false }, { phase: "night" }]) {
      assert.deepEqual([sat(o.phase, o).scene, sat(o.phase, o).hats, sat(o.phase, o).made], ["nests", true, false], `${o.phase} ${o.rising}`);
      assert.equal(sat(o.phase, o, { made: true }).scene, "look");
      const p = sat(o.phase, o, ALL);
      assert.deepEqual([p.eggs, p.basket, p.lawn], [false, false, false], "nothing of Sunday's on Saturday");
    }
  });
  test("Easter Sunday: the hare leaves in the small hours and at dawn until eggs, nests and basket are all left, then watches; the hunt from the morning to dusk, the full basket once all are found; the hare in the evening", () => {
    for (const o of [SMALL, { phase: "dawn" }]) {
      for (const st of [{}, { hidden: true }, { hidden: true, filled: true }, { filled: true, basket: true }]) {
        const p = sun(o.phase, o, st);
        assert.deepEqual([p.scene, p.eggs, p.there, p.made], ["leave", true, false, true], JSON.stringify(st));
        assert.equal(p.basket, !!st.basket, "the basket only once set down");
      }
      assert.equal(sun(o.phase, o, ALL).scene, "watch");
    }
    for (const phase of ["morning", "afternoon", "dusk"]) {
      for (const st of [{}, ALL]) assert.deepEqual([sun(phase, {}, st).scene, sun(phase, {}, st).there, sun(phase, {}, st).basket], ["hunt", true, true], phase);
      assert.equal(sun(phase, {}, { ...ALL, found: true }).scene, "basket");
    }
    for (const rising of [false, null]) assert.deepEqual([sun("night", { rising }).scene, sun("night", { rising }).there], ["evening", true]);
    for (const phase of PHASES) assert.equal(sun(phase).lawn, false, "no lawn on Sunday");
  });
  test("Easter Monday: the lawn and the basket in every phase; the egg roll by day, the hare at night; no nests or eggs", () => {
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.deepEqual([mon(phase).scene, mon(phase).lawn, mon(phase).basket, mon(phase).eggs, mon(phase).hats], ["roll", true, true, false, false]);
    for (const rising of [true, false, null]) assert.deepEqual([mon("night", { rising }).scene, mon("night", { rising }).lawn], ["night", true]);
  });
  test("decided by what the date has seen, not by a count: the same marks give the same scene every time; nothing goes back", () => {
    for (let k = 0; k < 3; k++) {
      assert.equal(sat("morning", {}, {}).scene, "nests");
      assert.equal(sun("dawn", {}, { hidden: true }).scene, "leave");
      assert.equal(sun("morning", {}, ALL).scene, "hunt");
    }
    for (const phase of PHASES) for (const rising of [true, false, null]) assert.equal(sun(phase, { rising }).made, true, "the nests made on Saturday stand on Sunday");
    for (const o of [SMALL, { phase: "dawn" }]) assert.equal(sun(o.phase, o, { basket: true }).basket, true, "a basket set down stays");
  });
  test("every day plays something in every phase, by the sun alone (polar day and night included)", () => {
    const scenes = ["calm", "nests", "look", "leave", "watch", "hunt", "basket", "evening", "roll", "night"];
    for (const [name, f] of Object.entries(DAYS)) for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of STATES) {
      const p = f(phase, { rising }, st);
      assert.ok(scenes.includes(p.scene), `${name} ${phase} ${rising}`);
      assert.equal(p.day, name);
    }
  });
  test("polar day (no night, no dusk): the nests, the hare at dawn or the hunt, the race; polar night: the nests in the evening, the hare, no hunt and no race", () => {
    const day = (f) => [...new Set(["dawn", "morning", "afternoon"].map((phase) => f(phase).scene))].sort();
    assert.deepEqual([day(sat), day(sun), day(mon)], [["nests"], ["hunt", "leave"], ["roll"]]);
    const night = (f, rising, st) => f("night", { rising }, st).scene;
    assert.deepEqual([night(sat, true), night(sat, false), night(sat, false, { made: true }), night(sat, null)], ["calm", "nests", "look", "nests"]);
    assert.deepEqual([night(sun, true), night(sun, true, ALL), night(sun, false), night(sun, null)], ["leave", "watch", "evening", "evening"]);
    for (const f of [sun, mon]) for (const rising of [true, false, null]) assert.ok(!["hunt", "basket", "roll"].includes(night(f, rising)));
  });
  test("the weather changes no scene (LOOKS and the family carry it)", () => {
    for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "hot"]) for (const phase of PHASES) for (const rising of [null, true, false]) for (const [name, f] of Object.entries(DAYS)) {
      assert.deepEqual(f(phase, { rising, family, band }), f(phase, { rising }), `${name} ${phase} ${family}`);
    }
  });
});

describe("easter-us: the layout and the eggs kept", () => {
  const c = (el, width) => ({ el, width });
  test("the nests in the first two top-right corners (else both corners of a wide card), the basket on another card 160 px or more, the lawn on the widest 220 px or more, another than the basket's if it can", () => {
    assert.deepEqual(layout([c("a", 180), c("b", 380), c("d", 240)]), {
      nests: [{ el: "a", zone: "top-right" }, { el: "b", zone: "top-right" }], basket: { el: "b", at: 0.42 }, lawn: { el: "d" },
    });
    assert.deepEqual(layout([c("a", 400)]), { nests: [{ el: "a", zone: "top-right" }, { el: "a", zone: "top-left" }], basket: { el: "a", at: 0.42 }, lawn: { el: "a" } });
    assert.deepEqual(layout([c("a", 150), c("b", 150)]), { nests: [{ el: "a", zone: "top-right" }, { el: "b", zone: "top-right" }], basket: null, lawn: null });
    assert.deepEqual(layout([]), { nests: [null, null], basket: null, lawn: null });
  });
  test("the eggs kept for the date: none beside the nests or the basket; a window that passes from dawn into the morning has the rest there then; found ones stay found and keep their egg", () => {
    const cards = [{ el: "a", width: 400, top: 200, l: 0, r: 400 }, { el: "b", width: 400, top: 200, l: 420, r: 820 }, { el: "c", width: 400, top: 420, l: 0, r: 400 }];
    const forDecor = T.DECOR.forDecor, redraw = T.DECOR.redraw, create = document.createElement;
    document.createElement = (t) => (t === "canvas"
      ? { width: 0, height: 0, getContext: () => ({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }), toDataURL: () => "data:image/png;base64,x" }
      : create(t));
    T.DECOR.forDecor = () => cards;
    T.DECOR.redraw = () => {};
    try {
      const mk = () => ({ owner: {}, fx: () => ({ finished: new Promise(() => {}), cancel() {} }), decorate: (spec) => Object.assign(spec, { dead: false, boxes: new Map(), data: spec.data }) });
      const run = mk(), D = { st: {}, spots: null };
      run.eu = { at: { nests: [{ el: "a", zone: "top-right" }, { el: "b", zone: "top-left" }], basket: { el: "c", at: 0.42 } } };
      const d = I.eggsFor(run, D, false);
      assert.equal(D.spots.length, EGGS_N);
      assert.ok(D.spots.every((s) => s.frame === -1), "before the hare: none there");
      assert.ok(D.spots.filter((s) => s.el === "a").every((s) => s.frac < 0.58), "not beside the straw hat");
      assert.ok(D.spots.filter((s) => s.el === "b").every((s) => s.frac > 0.42), "not beside the bonnet top-left");
      assert.ok(D.spots.filter((s) => s.el === "c").every((s) => s.frac < 0.26 || s.frac > 0.58), "not at the basket");
      D.spots[0].frame = D.spots[0].egg;
      D.spots[1].frame = D.spots[1].egg;
      D.spots[1].found = true;
      assert.equal(I.eggsFor(run, D, true), d, "the same window's eggs");
      assert.ok(D.spots.every((s) => s.frame >= 0), "the morning: every egg there");
      const st = { made: [true, true], filled: [true, false], basket: false };
      assert.deepEqual(I.stateOf({ st, spots: D.spots }), { made: true, filled: false, basket: false, hidden: true, found: false });
      const next = mk();
      next.eu = { at: run.eu.at };
      const D2 = { st: {}, spots: D.spots.map((s) => ({ ...s })) };
      I.eggsFor(next, D2, true);
      assert.deepEqual(D2.spots.map((s) => [s.egg, s.frame, s.found]), D.spots.map((s) => [s.egg, s.frame, s.found]), "the next window keeps them");
    } finally { T.DECOR.forDecor = forDecor; T.DECOR.redraw = redraw; document.createElement = create; }
  });
  test("a new date starts afresh; the same date keeps its marks", () => {
    const owner = {}, run = (day) => ({ owner, day });
    const D = I.dateState(run(100));
    assert.deepEqual(D.st, { made: [false, false], filled: [false, false], basket: false });
    D.st = { ...D.st, made: [true, false] };
    assert.equal(I.dateState(run(100)), D);
    assert.deepEqual(I.dateState(run(101)).st.made, [false, false]);
  });
});

describe("easter-us: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const count = (g, re) => (g.join("").match(re) || []).length;
  test("sizes and frame counts: every frame of a sprite the same size; palette letters all known", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || EU_PAL[ch], `${k}: ${ch}`);
    }
    assert.deepEqual([size(KID), KID.length, size(PUSH), PUSH.length], [[10, 13], 8, [10, 13], 7]);
    assert.deepEqual([size(HATS), HATS.length, size([SPOON]), size(ROLLS), ROLLS.length, size(TUFT), TUFT.length, size([STAKE])], [[13, 8], 4, [12, 5], [6, 6], 8, [8, 3], 2, [5, 12]]);
    assert.deepEqual(KID_FRAMES, { walk: 4, jump: 4, slip: 5, stand: 6, stoop: 7 });
    assert.deepEqual([STAND, STOOP, PUSH_STAND], [6, 7, 6]);
    for (const who of ["kidPink", "kidBlue"]) assert.deepEqual([ART[who].frames.length, ART[`${who}Push`].frames.length], [8, 7], who);
    assert.deepEqual(NEST_IDS, ["nest-hat", "nest-bonnet"]);
  });
  test("the hare, the eggs on the cards and in the nests and the baskets are the eggs family's: pastel eggs, two ribbons; no hare or rabbit drawn by the show", () => {
    assert.ok(!Object.keys(ART).some((k) => /hare|rabbit|bunny|basket/i.test(k)));
    assert.deepEqual([EU_EGGS, EU_NEST_EGGS], [{ style: "pastel" }, { style: "pastel", size: "small" }]);
    assert.notEqual(EU_BASKET.ribbon, EU_KID_BASKET.ribbon);
    assert.equal(EGGS_N, 5);
  });
  test("the hats: as they sit, then turned over (brim up) and full of grass; the two kinds in their own colours", () => {
    for (const k of [0, 2]) {
      const [hat, nest] = [HATS[k], HATS[k + 1]];
      assert.equal(count(hat, /[em]/g), 0, "no grass in a hat as it sits");
      assert.ok(count(nest, /[em]/g) >= 15, "grass in the nest");
      const brim = (g) => g.findIndex((r) => !r.includes("."));
      assert.ok(brim(nest) < brim(hat), "the brim is on top once turned over");
    }
    assert.notEqual(HATS[0][7], HATS[2][7], "a straw hat and a bonnet");
  });
  test("the egg roll: the children bend over with a hand low; a long-handled spoon whose bowl lies on the grass; a rolling egg in four turns", () => {
    for (const g of PUSH.filter((_, i) => i !== 4 && i !== 5)) assert.equal(g[8][9], "s", "a hand low");
    assert.ok(count([SPOON[0], SPOON[1], SPOON[2]], /[ix]/g) >= 7, "a long handle");
    assert.ok(count([SPOON[4]], /i/g) >= 4, "the bowl at the foot");
    for (let k = 0; k < 2; k++) assert.equal(new Set(ROLLS.slice(4 * k, 4 * k + 4).map((g) => g.join())).size, 4, "four turns");
  });
  test("nothing written, nothing religious, no building, no brand: no letters, no greeting", () => {
    const src = String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join("");
    assert.doesNotMatch(src, /Happy Easter|fillText|cross|church|White House/i);
  });
});
