// Ostern, Easter in Germany: the window on the calendar (Good Friday and
// Holy Saturday the lead-up, Easter Sunday and Monday the days, nothing on
// Maundy Thursday or the Tuesday), the scene each day and phase plays (Good
// Friday calm, the pile by day and the fire at dusk on Saturday, a storm
// that keeps it unlit, the hare hiding eggs before it is light on Sunday,
// the hunt from the morning, Monday's basket and cut cake), decided by what
// the date has seen; polar day and night; and the sprite and content rules
// (the hare, the eggs and the basket are the family's; dyed eggs; the
// fire's two shapes never brighter than each other; the cake whole, then
// cut; nothing written).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "ostern-de";
const S = T.season(ID);
const I = S.internals;
const { ART, OS_PAL, KID, ADULT, BUNDLE, STICK, TWIGS, PILE, PILE_FULL, FLAMES, FLAME_PAIR, LAMBS, WHOLE, CUT, OS_EGGS, OS_BASKET, KID_FRAMES, EGGS_N, STAND, STOOP, K_REACH, A_REACH, plan, layout, flamePair } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, daysFromDay: 0 };
// The four days: Good Friday, Holy Saturday (the lead-up), Easter Sunday, Monday.
const fri = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 0, daysToDay: 2, partDays: 2, ...o }, st);
const sat = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 1, daysToDay: 1, partDays: 2, ...o }, st);
const sun = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 0, daysToDay: 0, partDays: 2, ...o }, st);
const mon = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 1, daysToDay: 0, partDays: 2, ...o }, st);
const DAYS = { fri, sat, sun, mon };
const EVENING = [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }];
const SMALL = { phase: "night", rising: true };
const STATES = [{}, { pile: 1 }, { pile: 2 }, { pile: 3, lit: true }, { hidden: true }, { hidden: true, found: true }];
// Western Easter Sundays (the core's rule, checked against known years).
const EASTER = { 2026: [4, 5], 2027: [3, 28], 2028: [4, 16], 2029: [4, 1], 2030: [4, 21], 2031: [4, 13], 2035: [3, 25], 2038: [4, 25], 2045: [4, 9] };
const shift = (y, m, d, k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };

describe("ostern-de on the calendar", () => {
  test("Good Friday and Holy Saturday the lead-up, Easter Sunday and Monday the days; nothing on Maundy Thursday or the Tuesday, 2026–2045", () => {
    for (const [y, [m, d]] of Object.entries(EASTER)) {
      const at = (k) => beat(...shift(+y, m, d, k));
      assert.equal(at(-3), null, `${y} Thursday`);
      assert.deepEqual(at(-2), [ID, "lead", 2], `${y} Good Friday`);
      assert.deepEqual(at(-1), [ID, "lead", 1], `${y} Holy Saturday`);
      assert.deepEqual(at(0), [ID, "day", 0], `${y} Sunday`);
      assert.deepEqual(at(1), [ID, "day", 1], `${y} Monday`);
      assert.equal(at(2), null, `${y} Tuesday`);
    }
    for (let y = 2026; y <= 2045; y++) {
      const days = [];
      for (let k = 0; k < 70; k++) { const [yy, m, d] = shift(y, 3, 15, k); const b = beat(yy, m, d); if (b) days.push(b.join()); }
      assert.deepEqual(days, [`${ID},lead,2`, `${ID},lead,1`, `${ID},day,0`, `${ID},day,1`], `${y}: four days, in order`);
    }
  });
  test("a German show, nationwide, named Ostern, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Ostern");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-26"), [ID, "lead"]);
    assert.deepEqual(at("2027-03-29"), [ID, "day"]);
    assert.equal(at("2027-03-25"), null);
    assert.equal(at("2027-03-30"), null);
    assert.equal(at("2027-03-28", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("ostern-de: the scene per day and phase", () => {
  test("Good Friday: calm in every phase and every weather, whatever the date has seen: only the twigs", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) for (const family of ["clear", "storm", "snow"]) for (const st of STATES) {
      const p = fri(phase, { rising, family }, st);
      assert.deepEqual([p.scene, p.pile, p.cake, p.eggs, p.basket], ["calm", null, null, false, false], `${phase} ${rising} ${family}`);
    }
  });
  test("Holy Saturday: calm in the small hours; by day the bundles to the pile, which grows to full and stays; from dusk the fire lit, then the bread", () => {
    assert.equal(sat("night", { rising: true }).scene, "calm");
    for (const phase of ["dawn", "morning", "afternoon"]) {
      assert.deepEqual([0, 1, 2, 3, 5].map((n) => [sat(phase, {}, { pile: n }).scene, sat(phase, {}, { pile: n }).pile]), [["pile", 0], ["pile", 1], ["pile", 2], ["pile", 2], ["pile", 2]], phase);
      assert.equal(sat(phase).lit, false);
    }
    for (const o of EVENING) {
      assert.deepEqual([sat(o.phase, o).scene, sat(o.phase, o).pile, sat(o.phase, o).lit], ["light", PILE_FULL, false], `${o.phase} ${o.rising}`);
      assert.deepEqual([sat(o.phase, o, { lit: true }).scene, sat(o.phase, o, { lit: true }).lit], ["bread", true]);
      assert.equal(sat(o.phase, o, { pile: 0 }).pile, PILE_FULL, "a window opening at dusk: the pile built already");
    }
  });
  test("the lighting waits on the weather: never lit in a storm or exceptional weather (a fire lit before stays lit); lit in rain, snow, fog and wind", () => {
    for (const o of EVENING) {
      for (const family of ["storm", "exceptional"]) {
        assert.deepEqual([sat(o.phase, { ...o, family }).scene, sat(o.phase, { ...o, family }).lit], ["wait", false]);
        assert.deepEqual([sat(o.phase, { ...o, family }, { lit: true }).scene, sat(o.phase, { ...o, family }, { lit: true }).lit], ["wait", true]);
      }
      for (const family of ["rain", "snow", "fog", "cloudy"]) assert.equal(sat(o.phase, { ...o, family }).scene, "light", family);
    }
  });
  test("Easter Sunday: the hare hides eggs in the small hours and at dawn, watches once all are hidden; the hunt from the morning to dusk, the full basket once all are found; the hare in the evening", () => {
    for (const o of [SMALL, { phase: "dawn" }]) {
      assert.deepEqual([sun(o.phase, o).scene, sun(o.phase, o).eggs, sun(o.phase, o).there, sun(o.phase, o).cake], ["hide", true, false, null]);
      assert.equal(sun(o.phase, o, { hidden: true }).scene, "watch");
    }
    for (const phase of ["morning", "afternoon", "dusk"]) {
      for (const st of [{}, { hidden: true }]) assert.deepEqual([sun(phase, {}, st).scene, sun(phase, {}, st).there, sun(phase, {}, st).cake], ["hunt", true, WHOLE], phase);
      assert.equal(sun(phase, {}, { hidden: true, found: true }).scene, "basket");
    }
    for (const rising of [false, null]) assert.deepEqual([sun("night", { rising }).scene, sun("night", { rising }).there, sun("night", { rising }).cake], ["evening", true, WHOLE]);
    for (const phase of PHASES) assert.equal(sun(phase).pile, null, "no pile on Sunday");
  });
  test("Easter Monday: the cut cake and the full basket in every phase; a child with the basket and the hare by day, the hare at night", () => {
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.deepEqual([mon(phase).scene, mon(phase).cake, mon(phase).basket, mon(phase).eggs], ["monday", CUT, true, false]);
    for (const rising of [true, false, null]) assert.deepEqual([mon("night", { rising }).scene, mon("night", { rising }).cake], ["night", CUT]);
  });
  test("decided by what the date has seen, not by a count: the same marks give the same scene every time; nothing goes back", () => {
    for (let k = 0; k < 3; k++) {
      assert.equal(sat("dusk", {}, {}).scene, "light");
      assert.equal(sun("dawn", {}, { hidden: false }).scene, "hide");
      assert.equal(sun("morning", {}, { hidden: true, found: false }).scene, "hunt");
    }
    for (let n = 0; n < 6; n++) assert.ok(sat("afternoon", {}, { pile: n + 1 }).pile >= sat("afternoon", {}, { pile: n }).pile, "the pile never shrinks");
    for (const o of EVENING) assert.equal(sat(o.phase, o, { lit: true }).lit, true, "a fire lit stays lit");
  });
  test("every day plays something in every phase, by the sun alone (polar day and night included); the twigs stand on every day", () => {
    const scenes = ["calm", "pile", "light", "bread", "wait", "hide", "watch", "hunt", "basket", "evening", "monday", "night"];
    for (const [name, f] of Object.entries(DAYS)) for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of STATES) {
      const p = f(phase, { rising }, st);
      assert.ok(scenes.includes(p.scene), `${name} ${phase} ${rising}`);
      assert.equal(p.day, name);
    }
  });
  test("polar day (no night, no dusk): the pile but no fire, the hunt by daylight, Monday; polar night: the fire, the hare, no hunt", () => {
    const day = (f) => [...new Set(["dawn", "morning", "afternoon"].map((phase) => f(phase).scene))].sort();
    assert.deepEqual([day(fri), day(sat), day(sun), day(mon)], [["calm"], ["pile"], ["hide", "hunt"], ["monday"]]);
    const night = (f, rising, st) => f("night", { rising }, st).scene;
    assert.deepEqual([night(sat, true), night(sat, false), night(sat, false, { lit: true }), night(sat, null)], ["calm", "light", "bread", "light"]);
    assert.deepEqual([night(sun, true), night(sun, true, { hidden: true }), night(sun, false), night(sun, null)], ["hide", "watch", "evening", "evening"]);
    for (const f of [sun, mon]) for (const rising of [true, false, null]) assert.ok(!["hunt", "basket", "monday"].includes(night(f, rising)));
  });
  test("the weather changes only the Saturday evening's lighting (the families and LOOKS carry the rest)", () => {
    for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "hot"]) for (const phase of PHASES) for (const rising of [null, true, false]) for (const [name, f] of Object.entries(DAYS)) {
      if (name === "sat" && f(phase, { rising }).scene === "light") continue;
      assert.deepEqual(f(phase, { rising, family, band }), f(phase, { rising }), `${name} ${phase} ${family}`);
    }
  });
});

describe("ostern-de: the layout", () => {
  const c = (el, width) => ({ el, width });
  test("the twigs in the first card's top-right corner, the cake in the next corner, the pile on the widest card 180 px or more, another than the twigs' if it can", () => {
    assert.deepEqual(layout([c("a", 180), c("b", 380), c("d", 180)]), { twigs: { el: "a", zone: "top-right" }, cake: { el: "b", zone: "top-right" }, pile: { el: "b", zone: "centre-top" } });
    assert.deepEqual(layout([c("a", 400)]), { twigs: { el: "a", zone: "top-right" }, cake: { el: "a", zone: "top-left" }, pile: { el: "a", zone: "centre-top" } });
    assert.deepEqual(layout([c("a", 150), c("b", 150)]).pile, null);
    assert.deepEqual(layout([]), { twigs: null, cake: null, pile: null });
  });
  test("the eggs kept for the date: none beside the twigs or a cake in a top-left corner; a window that passes from dawn into the morning has the rest there then; found ones stay found and keep their egg", () => {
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
      run.os = { at: { twigs: { el: "a", zone: "top-right" }, cake: { el: "b", zone: "top-left" } } };
      const d = I.eggsFor(run, D, false);
      assert.equal(D.spots.length, EGGS_N);
      assert.ok(D.spots.every((s) => s.frame === -1), "before the hare: none there");
      assert.ok(D.spots.filter((s) => s.el === "a").every((s) => s.frac < 0.58), "not beside the twigs");
      assert.ok(D.spots.filter((s) => s.el === "b").every((s) => s.frac > 0.42), "not beside a cake top-left");
      D.spots[0].frame = D.spots[0].egg;
      D.spots[1].frame = D.spots[1].egg;
      D.spots[1].found = true;
      assert.equal(I.eggsFor(run, D, true), d, "the same window's eggs");
      assert.ok(D.spots.every((s) => s.frame >= 0), "the morning: every egg there");
      assert.deepEqual(I.eggState(D), { hidden: true, found: false });
      const next = mk();
      next.os = { at: run.os.at };
      const D2 = { st: {}, spots: D.spots.map((s) => ({ ...s })) };
      I.eggsFor(next, D2, true);
      assert.deepEqual(D2.spots.map((s) => [s.egg, s.frame, s.found]), D.spots.map((s) => [s.egg, s.frame, s.found]), "the next window keeps them");
    } finally { T.DECOR.forDecor = forDecor; T.DECOR.redraw = redraw; document.createElement = create; }
  });
});

describe("ostern-de: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const count = (g, re) => (g.join("").match(re) || []).length;
  test("sizes and frame counts: every frame of a sprite the same size; palette letters all known", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || OS_PAL[ch], `${k}: ${ch}`);
    }
    assert.deepEqual([size(KID), KID.length], [[10, 13], 9]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 16], 8]);
    assert.deepEqual([size([BUNDLE]), size([STICK]), size([TWIGS]), size(PILE), PILE.length, size(FLAMES), FLAMES.length, size(LAMBS), LAMBS.length], [[12, 4], [13, 3], [15, 24], [26, 16], 3, [26, 16], 6, [16, 9], 2]);
    assert.deepEqual(KID_FRAMES, { walk: 4, jump: 4, slip: 5, stand: 6, stoop: 7 });
    assert.deepEqual([STAND, STOOP, K_REACH, A_REACH], [6, 7, 8, 7]);
    for (const who of ["kidRed", "kidGreen"]) assert.equal(ART[who].frames.length, 9, who);
    assert.equal(ART.neighbour.frames.length, 8);
  });
  test("the hare, the eggs and the basket are the eggs family's: no hare, no egg and no rabbit in clothes drawn by the show; dyed eggs, a red ribbon", () => {
    assert.ok(!Object.keys(ART).some((k) => /hare|rabbit|egg|basket/i.test(k)));
    assert.deepEqual(OS_EGGS, { style: "dyed" });
    assert.equal(OS_BASKET.ribbon, "#d63a33");
    assert.equal(EGGS_N, 6);
    assert.ok(!/\b(dress|wear|clothes|hat)\b/.test(String(I.plan)), "the plan gives the hare nothing to wear");
  });
  test("the child stoops to an egg and reaches out; the neighbour reaches out; nobody carries a thing in their own frames", () => {
    assert.equal(KID[STOOP][8][9], "s", "a hand low");
    assert.equal(KID[K_REACH][6][9], "s", "an arm out");
    assert.equal(ADULT[A_REACH][6][11], "s", "an arm out");
    for (const F of [KID, ADULT]) for (const g of F) assert.equal(count(g, /[qlmpxzf]/g), 0);
  });
  test("the twigs: a glazed vase, budding twigs and five blown eggs in painted colours", () => {
    assert.ok(count(TWIGS, /h/g) >= 50 && count(TWIGS, /m/g) >= 8 && count(TWIGS, /b/g) >= 30);
    for (const c of ["r", "u", "y", "p", "v"]) assert.ok(count(TWIGS, new RegExp(c, "g")) >= 4, c);
  });
  test("the pile grows from a few sticks to full; the fire: three pairs (upright, in the wind, low in the rain), the two of a pair never brighter than each other, the pile's foot left showing", () => {
    const n = PILE.map((g) => count(g, /[abl]/g));
    assert.ok(n[0] < n[1] && n[1] < n[2], `${n}`);
    assert.equal(PILE_FULL, 2);
    for (const g of FLAMES) assert.ok(g.slice(12).every((r) => /^\.+$/.test(r)), "rows 12–15 clear");
    for (const k of Object.values(FLAME_PAIR)) {
      const [a, b] = [FLAMES[k], FLAMES[k + 1]];
      assert.notDeepEqual(a, b, "two shapes");
      for (const re of [/z/g, /[xz]/g, /[fxz]/g]) {
        const [na, nb] = [count(a, re), count(b, re)];
        assert.ok(Math.abs(na - nb) <= Math.max(2, 0.1 * na), `pair ${k}, ${re}: ${na} vs ${nb}`);
      }
    }
    assert.ok(count(FLAMES[FLAME_PAIR.low], /[fxz]/g) < count(FLAMES[FLAME_PAIR.up], /[fxz]/g), "lower in the rain");
    assert.deepEqual(["sunny", "windy", "rainy", "lightning-rainy"].map((condition) => flamePair({ condition, family: { sunny: "clear", windy: "clear", rainy: "rain", "lightning-rainy": "storm" }[condition] })), [0, 2, 4, 4]);
  });
  test("the lamb cake whole on Sunday, cut on Monday; sugar on its back, a plate", () => {
    assert.ok(count(LAMBS[WHOLE], /w/g) >= 12 && count(LAMBS[WHOLE], /i/g) >= 30);
    assert.ok(count(LAMBS[CUT], /[cw]/g) < count(LAMBS[WHOLE], /[cw]/g) && count(LAMBS[CUT], /q/g) >= 4);
  });
  test("nothing written, nothing religious: no letters, no greeting, no cross in the show's things", () => {
    const src = String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join("");
    assert.doesNotMatch(src, /Frohe|Ostern!|fillText|cross/i);
  });
});
