// Pasen, Easter in the Netherlands: the window on the calendar (Good Friday
// and Holy Saturday the lead-up, Easter Sunday and Monday the days, nothing
// on Maundy Thursday or the Tuesday), the scene each day and phase plays
// (Good Friday calm, the eggs painted at the table on Saturday, the hare
// leaving eggs before it is light on Sunday, the loaf sliced once in the
// morning, the hunt, Monday's basket and sliced loaf), decided by what the
// date has seen; polar day and night; the layout and the eggs kept for the
// date; and the sprite and content rules (the hare, the eggs and the basket
// are the family's; no pannier, no ribbon; four painted eggs and two in
// foil; the loaf whole, then sliced; nothing written).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "pasen-nl";
const S = T.season(ID);
const I = S.internals;
const { ART, PS_PAL, KID, ADULT, BRUSH, KNIFE, BRANCH, TABLE, CUPS_X, CUPS, LOAF_WHOLE, LOAF_SLICED, EGG_CUPS, PS_COLOURS, PS_EGGS, PS_SMALL, PS_WHITE, PS_BASKET, KID_FRAMES, EGGS_N, STAND, STOOP, K_SIT_F, A_REACH, A_SIT_F, plan, layout } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, daysFromDay: 0 };
const fri = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 0, daysToDay: 2, partDays: 2, ...o }, st);
const sat = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 1, daysToDay: 1, partDays: 2, ...o }, st);
const sun = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 0, daysToDay: 0, partDays: 2, ...o }, st);
const mon = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 1, daysToDay: 0, partDays: 2, ...o }, st);
const DAYS = { fri, sat, sun, mon };
const EVENING = [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }];
const STATES = [{}, { painted: 1 }, { painted: 4 }, { painted: 9 }, { sliced: true }, { hidden: true }, { hidden: true, found: true }, { hidden: true, found: true, sliced: true }];
const EASTER = { 2026: [4, 5], 2027: [3, 28], 2028: [4, 16], 2029: [4, 1], 2030: [4, 21], 2031: [4, 13], 2035: [3, 25], 2038: [4, 25], 2045: [4, 9] };
const shift = (y, m, d, k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };

describe("pasen-nl on the calendar", () => {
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
  test("a Dutch show, nationwide, named Pasen, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Pasen");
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

describe("pasen-nl: the scene per day and phase", () => {
  test("Good Friday: calm in every phase and every weather, whatever the date has seen: no table, no eggs", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) for (const family of ["clear", "storm", "snow"]) for (const st of STATES) {
      const p = fri(phase, { rising, family }, st);
      assert.deepEqual([p.scene, p.table, p.eggs, p.basket], ["calm", null, false, false], `${phase} ${rising} ${family}`);
    }
  });
  test("Holy Saturday: calm in the small hours; from dawn to the evening the painting at the table until all four are painted, then the look at them drying; the count never goes back", () => {
    assert.deepEqual([sat("night", { rising: true }).scene, sat("night", { rising: true }).table], ["calm", null]);
    for (const o of [{ phase: "dawn" }, { phase: "morning" }, { phase: "afternoon" }, ...EVENING]) {
      const at = (n) => { const p = sat(o.phase, o, { painted: n }); return [p.scene, p.table, p.painted]; };
      assert.deepEqual([0, 1, 3, 4, 7].map(at), [["paint", CUPS, 0], ["paint", CUPS, 1], ["paint", CUPS, 3], ["dry", CUPS, 4], ["dry", CUPS, 4]], `${o.phase} ${o.rising}`);
      assert.deepEqual([sat(o.phase, o).eggs, sat(o.phase, o).basket], [false, false]);
    }
    assert.equal(EGG_CUPS, 4);
  });
  test("Easter Sunday: the hare hides in the small hours and at dawn, watches once all are hidden; the loaf sliced once in the morning; the hunt to dusk, the full basket once all are found; the hare in the evening", () => {
    for (const o of [{ phase: "night", rising: true }, { phase: "dawn" }]) {
      assert.deepEqual([sun(o.phase, o).scene, sun(o.phase, o).eggs, sun(o.phase, o).there, sun(o.phase, o).table], ["hide", true, false, null]);
      assert.equal(sun(o.phase, o, { hidden: true }).scene, "watch");
    }
    for (const st of [{}, { hidden: true }, { hidden: true, found: true }]) assert.deepEqual([sun("morning", {}, st).scene, sun("morning", {}, st).table, sun("morning", {}, st).there], ["breakfast", LOAF_WHOLE, true]);
    for (const phase of ["morning", "afternoon", "dusk"]) {
      for (const st of [{ sliced: true }, { sliced: true, hidden: true }]) assert.deepEqual([sun(phase, {}, st).scene, sun(phase, {}, st).table, sun(phase, {}, st).there], ["hunt", LOAF_SLICED, true], phase);
      assert.equal(sun(phase, {}, { sliced: true, hidden: true, found: true }).scene, "basket");
    }
    assert.deepEqual([sun("afternoon").scene, sun("afternoon").table], ["hunt", LOAF_SLICED], "a window opening after breakfast: the loaf sliced already");
    for (const rising of [false, null]) assert.deepEqual([sun("night", { rising }).scene, sun("night", { rising }).there, sun("night", { rising }).table], ["evening", true, LOAF_SLICED]);
  });
  test("Easter Monday: the sliced loaf and the full basket in every phase; a child with the basket and the hare by day, the hare at night", () => {
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.deepEqual([mon(phase).scene, mon(phase).table, mon(phase).basket, mon(phase).eggs], ["monday", LOAF_SLICED, true, false]);
    for (const rising of [true, false, null]) assert.deepEqual([mon("night", { rising }).scene, mon("night", { rising }).table, mon("night", { rising }).basket], ["night", LOAF_SLICED, true]);
  });
  test("decided by what the date has seen, not by a count of sequences: the same marks give the same scene every time; nothing goes back", () => {
    for (let k = 0; k < 3; k++) {
      assert.equal(sat("morning", {}, { painted: 2 }).scene, "paint");
      assert.equal(sun("dawn", {}, { hidden: false }).scene, "hide");
      assert.equal(sun("morning", {}, { sliced: true, hidden: true, found: false }).scene, "hunt");
    }
    for (let n = 0; n < 6; n++) assert.ok(sat("afternoon", {}, { painted: n + 1 }).painted >= sat("afternoon", {}, { painted: n }).painted, "the painted count never shrinks");
    for (const phase of ["morning", "afternoon", "dusk"]) assert.equal(sun(phase, {}, { sliced: true }).table, LOAF_SLICED, "a sliced loaf stays sliced");
  });
  test("every day plays something in every phase, by the sun alone (polar day and night included)", () => {
    const scenes = ["calm", "paint", "dry", "hide", "watch", "breakfast", "hunt", "basket", "evening", "monday", "night"];
    for (const [name, f] of Object.entries(DAYS)) for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of STATES) {
      const p = f(phase, { rising }, st);
      assert.ok(scenes.includes(p.scene), `${name} ${phase} ${rising}: ${p.scene}`);
      assert.equal(p.day, name);
    }
  });
  test("polar day (no night, no dusk): the painting, the hare and the hunt by daylight, Monday; polar night: the painting in the evening, the hare, no hunt", () => {
    const day = (f) => [...new Set(["dawn", "morning", "afternoon"].map((phase) => f(phase).scene))].sort();
    assert.deepEqual([day(fri), day(sat), day(sun), day(mon)], [["calm"], ["paint"], ["breakfast", "hide", "hunt"], ["monday"]]);
    const night = (f, rising, st) => f("night", { rising }, st).scene;
    assert.deepEqual([night(sat, true), night(sat, false), night(sat, false, { painted: 4 }), night(sat, null)], ["calm", "paint", "dry", "paint"]);
    assert.deepEqual([night(sun, true), night(sun, true, { hidden: true }), night(sun, false), night(sun, null)], ["hide", "watch", "evening", "evening"]);
    for (const f of [sun, mon]) for (const rising of [true, false, null]) assert.ok(!["hunt", "basket", "breakfast", "monday"].includes(night(f, rising)));
  });
  test("the weather never changes the plan (the families and LOOKS carry it)", () => {
    for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "hot"]) for (const phase of PHASES) for (const rising of [null, true, false]) for (const [name, f] of Object.entries(DAYS)) for (const st of [{}, { painted: 2, sliced: true }]) {
      assert.deepEqual(f(phase, { rising, family, band }, st), f(phase, { rising }, st), `${name} ${phase} ${family} ${band}`);
    }
  });
});

describe("pasen-nl: the layout", () => {
  const c = (el, width) => ({ el, width });
  test("the branch in the first card's top-right corner, the table in the middle of the widest card 180 px or more, another than the branch's if it can", () => {
    assert.deepEqual(layout([c("a", 180), c("b", 380), c("d", 180)]), { branch: { el: "a", zone: "top-right" }, table: { el: "b", zone: "centre-top" } });
    assert.deepEqual(layout([c("a", 400)]), { branch: { el: "a", zone: "top-right" }, table: { el: "a", zone: "centre-top" } });
    assert.deepEqual(layout([c("a", 150), c("b", 150)]).table, null);
  });
  test("the eggs kept for the date: none beside the branch or at the table; a window that opens after they were hidden has every one there; found ones stay found and keep their egg", () => {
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
      run.ps = { at: { branch: { el: "a", zone: "top-right" }, table: { el: "b", zone: "centre-top" } } };
      const d = I.eggsFor(run, D, false);
      assert.equal(D.spots.length, EGGS_N);
      assert.ok(D.spots.every((s) => s.frame === -1), "before the hare: none there");
      assert.ok(D.spots.filter((s) => s.el === "a").every((s) => s.frac < 0.58), "not beside the branch");
      assert.ok(D.spots.filter((s) => s.el === "b").every((s) => s.frac <= 0.28 || s.frac >= 0.72), "not at the table");
      assert.deepEqual(D.spots.map((s) => s.egg), [0, 1, 2, 3, 4, 5], "each spot its own egg: the four painted, then the two in foil");
      D.spots[0].frame = D.spots[0].egg;
      D.spots[1].frame = D.spots[1].egg;
      D.spots[1].found = true;
      assert.equal(I.eggsFor(run, D, true), d, "the same window's eggs");
      assert.ok(D.spots.every((s) => s.frame >= 0), "the morning: every egg there");
      assert.deepEqual(I.eggState(D), { hidden: true, found: false });
      const next = mk();
      next.ps = { at: run.ps.at };
      const D2 = { st: {}, spots: D.spots.map((s) => ({ ...s })) };
      I.eggsFor(next, D2, true);
      assert.deepEqual(D2.spots.map((s) => [s.egg, s.frame, s.found]), D.spots.map((s) => [s.egg, s.frame, s.found]), "the next window keeps them");
    } finally { T.DECOR.forDecor = forDecor; T.DECOR.redraw = redraw; document.createElement = create; }
  });
  test("the date's marks: a new date starts afresh, the same date keeps them", () => {
    const owner = {}, a = I.dateState({ owner, day: 100 });
    a.st.painted = 3;
    assert.equal(I.dateState({ owner, day: 100 }).st.painted, 3);
    assert.deepEqual(I.dateState({ owner, day: 101 }).st, {});
  });
});

describe("pasen-nl: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const count = (g, re) => (g.join("").match(re) || []).length;
  test("sizes and frame counts: every frame of a sprite the same size; palette letters all known", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || PS_PAL[ch], `${k}: ${ch}`);
    }
    assert.deepEqual([size(KID), KID.length], [[10, 13], 9]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 16], 9]);
    assert.deepEqual([size([BRUSH]), size([KNIFE]), size([BRANCH]), size(TABLE), TABLE.length], [[6, 2], [9, 2], [14, 24], [36, 16], 3]);
    assert.deepEqual(KID_FRAMES, { walk: 4, jump: 4, slip: 5, stand: 6, stoop: 7 });
    assert.deepEqual([STAND, STOOP, K_SIT_F, A_REACH, A_SIT_F], [6, 7, 8, 7, 8]);
    for (const who of ["kidYellow", "kidBlue", "parent"]) assert.equal(ART[who].frames.length, 9, who);
  });
  test("the hare, the eggs and the basket are the family's: none drawn by the show; no pannier, no ribbon; four painted eggs and two chocolate eggs in foil; white eggs before painting", () => {
    assert.ok(!Object.keys(ART).some((k) => /hare|rabbit|egg|basket/i.test(k)));
    assert.equal(PS_EGGS.style, "painted");
    assert.deepEqual(PS_EGGS.pattern, ["zigzag", "dots", "band", "zigzag", "foil", "foil"]);
    assert.equal(PS_COLOURS.length, EGGS_N);
    assert.ok(PS_COLOURS.slice(0, 4).every((c) => Array.isArray(c) && c.length === 2), "a base and a pattern colour each");
    assert.ok(PS_COLOURS.slice(4).every((c) => typeof c === "string"), "foil");
    assert.deepEqual([PS_SMALL.size, PS_SMALL.colours, PS_SMALL.pattern], ["small", PS_COLOURS, PS_EGGS.pattern], "the painted ones on the table are the ones hidden");
    assert.deepEqual([PS_WHITE.size, PS_WHITE.pattern, PS_WHITE.colours.length], ["small", "plain", 1]);
    assert.equal(PS_BASKET.ribbon, null);
    assert.doesNotMatch(String(I.plan) + String(S.play), /pannier/);
  });
  test("the child stoops to an egg and sits with an arm out; the parent reaches and sits with an arm out; seated, the thighs are three rows above the floor, as the stools' seats are", () => {
    assert.equal(KID[STOOP][8][9], "s", "a hand low");
    assert.equal(KID[K_SIT_F][7][9], "s", "an arm out to the table");
    assert.equal(ADULT[A_REACH][6][11], "s", "an arm out");
    assert.equal(ADULT[A_SIT_F][9][11], "s", "an arm out to the table");
    assert.match(KID[K_SIT_F][13 - 3], /LLLLLLL/);
    assert.match(ADULT[A_SIT_F][16 - 3], /LLLLLLLL/);
    for (const g of TABLE) assert.match(g[16 - 3], /^aaaaa.*aaaaa$/, "the two seats");
    for (const F of [KID, ADULT]) for (const g of F) assert.equal(count(g, /[cqitlhjm]/g), 0, "nobody holds a thing in their own frames");
  });
  test("the branch: a jug with a handle, branches with buds, four small eggs on threads", () => {
    assert.ok(count(BRANCH, /h/g) >= 40 && count(BRANCH, /m/g) >= 8 && count(BRANCH, /b/g) >= 25);
    for (const c of ["r", "u", "y", "e"]) assert.ok(count(BRANCH, new RegExp(c, "g")) >= 4, c);
  });
  test("the table: four egg cups on Saturday; the loaf whole on its board, then sliced with the knife beside it", () => {
    assert.equal(count(TABLE[CUPS], /y/g), CUPS_X.length * 10);
    assert.equal(count(TABLE[CUPS], /[cq]/g), 0, "no loaf on Saturday");
    assert.ok(count(TABLE[LOAF_WHOLE], /c/g) >= 40 && count(TABLE[LOAF_WHOLE], /y/g) === 0, "the loaf, no cups");
    assert.ok(count(TABLE[LOAF_SLICED], /q/g) > count(TABLE[LOAF_WHOLE], /q/g), "the crumb shows");
    assert.ok(count(TABLE[LOAF_SLICED], /i/g) >= 6 && count(TABLE[LOAF_WHOLE], /i/g) === 0, "the knife beside it once sliced");
  });
  test("nothing written, nothing religious, no fire: no letters, no greeting, no cross, no flame", () => {
    const src = String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join("");
    assert.doesNotMatch(src, /Vrolijk|Pasen!|fillText|cross|flame|glowHtml/i);
  });
});
