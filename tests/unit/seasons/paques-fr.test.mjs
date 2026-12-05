// Pâques, Easter in France: the window on the calendar (Good Friday and
// Holy Saturday the lead-up, Easter Sunday and Monday the days, nothing on
// Maundy Thursday or the Tuesday), the scene each day and phase plays (Good
// Friday calm, the bells leaving once at dusk; Saturday the empty belfry and
// the child looking at it; Sunday the bells' return before the afternoon
// while they are not back, then the hunt and the full basket; Monday the
// walk and the basket), decided by what the date has seen; polar day and
// night; the eggs kept for the date; and the sprite and content rules (no
// hare, no cross, chocolate eggs and a plain basket from the family, the
// bells plain bronze with white wings, nothing written).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "paques-fr";
const S = T.season(ID);
const I = S.internals;
const { ART, PQ_PAL, KID, ADULT, BELFRY, BELL, FLIGHT, BELLS, SWING, EMPTY, WINGED, PQ_CHOC, PQ_EGGS, PQ_BASKET, KID_FRAMES, EGGS_N, STAND, STOOP, plan, flightMs } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, daysFromDay: 0 };
const fri = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 0, daysToDay: 2, partDays: 2, ...o }, st);
const sat = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 1, daysToDay: 1, partDays: 2, ...o }, st);
const sun = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 0, daysToDay: 0, partDays: 2, ...o }, st);
const mon = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 1, daysToDay: 0, partDays: 2, ...o }, st);
const DAYS = { fri, sat, sun, mon };
const EVENING = [{ phase: "dusk" }, { phase: "night", rising: false }, { phase: "night" }];
const STATES = [{}, { gone: true }, { back: true }, { back: true, found: true }, { gone: true, back: true, found: true }];
const EASTER = { 2026: [4, 5], 2027: [3, 28], 2028: [4, 16], 2029: [4, 1], 2030: [4, 21], 2031: [4, 13], 2035: [3, 25], 2038: [4, 25], 2045: [4, 9] };
const shift = (y, m, d, k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };

describe("paques-fr on the calendar", () => {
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
  test("a French show, nationwide, named Pâques, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Pâques");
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

describe("paques-fr: the scene per day and phase", () => {
  test("Good Friday: calm with the bells by day; at dusk and in the evening the bells leave, once; then calm with the belfry empty", () => {
    for (const phase of ["dawn", "morning", "afternoon"]) assert.deepEqual([fri(phase).scene, fri(phase).belfry], ["calm", BELLS], phase);
    assert.deepEqual([fri("night", { rising: true }).scene, fri("night", { rising: true }).belfry], ["calm", BELLS], "the small hours");
    for (const o of EVENING) {
      assert.deepEqual([fri(o.phase, o).scene, fri(o.phase, o).belfry], ["leave", BELLS], `${o.phase} ${o.rising}`);
      assert.deepEqual([fri(o.phase, o, { gone: true }).scene, fri(o.phase, o, { gone: true }).belfry], ["calm", EMPTY]);
    }
    for (const phase of PHASES) for (const st of STATES) assert.deepEqual([fri(phase, {}, st).eggs, fri(phase, {}, st).basket], [false, false]);
  });
  test("Holy Saturday: the belfry empty in every phase, whatever was seen; the child's look by day, calm at night", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of STATES) {
      const p = sat(phase, { rising }, st);
      assert.deepEqual([p.scene, p.belfry, p.eggs, p.basket], [phase === "night" ? "calm" : "look", EMPTY, false, false], `${phase} ${rising}`);
    }
  });
  test("Easter Sunday: the return in the small hours, at dawn and in the morning until the bells are back; the hunt once back and from the afternoon; the full basket once all are found; still at night", () => {
    for (const o of [{ phase: "night", rising: true }, { phase: "dawn" }, { phase: "morning" }]) {
      assert.deepEqual([sun(o.phase, o).scene, sun(o.phase, o).belfry, sun(o.phase, o).eggs, sun(o.phase, o).there], ["return", EMPTY, true, false], o.phase);
      assert.equal(sun(o.phase, o, { back: true }).belfry, BELLS);
      assert.equal(sun(o.phase, o, { back: true }).there, true, "every egg there once the bells are home");
    }
    assert.equal(sun("night", { rising: true }, { back: true }).scene, "still");
    for (const phase of ["dawn", "morning"]) assert.equal(sun(phase, {}, { back: true }).scene, "hunt");
    for (const phase of ["afternoon", "dusk"]) for (const st of [{}, { back: true }]) {
      assert.deepEqual([sun(phase, {}, st).scene, sun(phase, {}, st).belfry, sun(phase, {}, st).there], ["hunt", BELLS, true], `${phase}: the bells home by now`);
      assert.equal(sun(phase, {}, { ...st, found: true }).scene, "basket");
    }
    for (const rising of [false, null]) assert.deepEqual([sun("night", { rising }).scene, sun("night", { rising }).belfry, sun("night", { rising }).eggs], ["still", BELLS, true]);
  });
  test("Easter Monday: the bells, the full basket on a card and no eggs out; the walk by day, still at night", () => {
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.deepEqual([mon(phase).scene, mon(phase).belfry, mon(phase).basket, mon(phase).eggs], ["monday", BELLS, true, false]);
    for (const rising of [true, false, null]) assert.deepEqual([mon("night", { rising }).scene, mon("night", { rising }).basket], ["still", true]);
  });
  test("decided by what the date has seen, not by a count: the same marks give the same scene every time; nothing goes back", () => {
    for (let k = 0; k < 3; k++) {
      assert.equal(fri("dusk").scene, "leave");
      assert.equal(sun("morning").scene, "return");
      assert.equal(sun("morning", {}, { back: true }).scene, "hunt");
    }
    for (const phase of PHASES) {
      assert.notEqual(fri(phase, {}, { gone: true }).scene, "leave", "the bells leave once");
      assert.notEqual(sun(phase, {}, { back: true }).scene, "return", "they come back once");
      assert.notEqual(sun(phase, {}, { back: true }).belfry, EMPTY, "and stay home");
    }
  });
  test("every day plays something in every phase, by the sun alone (polar day and night included)", () => {
    const scenes = ["calm", "still", "leave", "look", "return", "hunt", "basket", "monday"];
    for (const [name, f] of Object.entries(DAYS)) for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of STATES) {
      const p = f(phase, { rising }, st);
      assert.ok(scenes.includes(p.scene), `${name} ${phase} ${rising}`);
      assert.equal(p.day, name);
      assert.ok([BELLS, EMPTY].includes(p.belfry));
    }
  });
  test("polar day (no night, no dusk): the bells never leave on Friday, the look, the return then the hunt, the walk; polar night: the leaving, the return, no hunt", () => {
    const day = (f, st) => [...new Set(["dawn", "morning", "afternoon"].map((phase) => f(phase, {}, st).scene))].sort();
    assert.deepEqual([day(fri), day(sat), day(sun), day(sun, { back: true }), day(mon)], [["calm"], ["look"], ["hunt", "return"], ["hunt"], ["monday"]]);
    const night = (f, rising, st) => f("night", { rising }, st).scene;
    assert.deepEqual([night(fri, true), night(fri, false), night(fri, false, { gone: true })], ["calm", "leave", "calm"]);
    assert.deepEqual([night(sun, true), night(sun, true, { back: true }), night(sun, false), night(sun, null)], ["return", "still", "still", "still"]);
    for (const f of [sun, mon]) for (const rising of [true, false, null]) assert.ok(!["hunt", "basket", "monday"].includes(night(f, rising)));
  });
  test("the weather changes no scene (the bells fly in every weather; the families and LOOKS carry the rest); the flight hurries in a storm and in the wind", () => {
    for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "hot"]) for (const phase of PHASES) for (const rising of [null, true, false]) for (const [name, f] of Object.entries(DAYS)) {
      assert.deepEqual(f(phase, { rising, family, band }), f(phase, { rising }), `${name} ${phase} ${family}`);
    }
    const ms = (family, condition) => flightMs({ family, condition });
    assert.ok(ms("storm", "lightning-rainy") < ms("clear", "windy") && ms("clear", "windy") < ms("clear", "sunny"));
    assert.equal(ms("exceptional", "exceptional"), ms("storm", "lightning"));
    assert.ok(ms("storm", "lightning") >= 3000, "never a dart");
  });
});

describe("paques-fr: the eggs kept for the date", () => {
  test("none beside the belfry; none there before the bells; there once they are home; found ones stay found and keep their egg in the next window", () => {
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
      run.pq = { belfry: { dead: false, data: { el: "a" } } };
      const d = I.eggsFor(run, D, false);
      assert.equal(D.spots.length, EGGS_N);
      assert.ok(D.spots.every((s) => s.frame === -1), "before the bells: none there");
      assert.ok(D.spots.filter((s) => s.el === "a").every((s) => s.frac < 0.58), "not beside the belfry");
      assert.ok(D.spots.every((s) => s.egg >= 0 && s.egg < PQ_CHOC.length));
      D.spots[0].frame = D.spots[0].egg;
      D.spots[1].frame = D.spots[1].egg;
      D.spots[1].found = true;
      assert.deepEqual(I.eggState(D), { found: false });
      assert.equal(I.eggsFor(run, D, true), d, "the same window's eggs");
      assert.ok(D.spots.every((s) => s.frame >= 0), "the bells home: every egg there");
      const next = mk();
      next.pq = { belfry: run.pq.belfry };
      const D2 = { st: {}, spots: D.spots.map((s) => ({ ...s })) };
      I.eggsFor(next, D2, true);
      assert.deepEqual(D2.spots.map((s) => [s.egg, s.frame, s.found]), D.spots.map((s) => [s.egg, s.frame, s.found]), "the next window keeps them");
      D2.spots.forEach((s) => { s.found = true; });
      assert.deepEqual(I.eggState(D2), { found: true });
      assert.deepEqual(I.eggState({ spots: null }), { found: false }, "no spots: not found");
    } finally { T.DECOR.forDecor = forDecor; T.DECOR.redraw = redraw; document.createElement = create; }
  });
  test("the date's state: kept for the same day, fresh on a new one", () => {
    const owner = {};
    const a = I.dateState({ owner, day: 1 });
    a.st = { gone: true };
    assert.equal(I.dateState({ owner, day: 1 }), a);
    assert.deepEqual(I.dateState({ owner, day: 2 }).st, {});
  });
});

describe("paques-fr: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const count = (g, re) => (g.join("").match(re) || []).length;
  test("sizes and frame counts: every frame of a sprite the same size; palette letters all known", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || PQ_PAL[ch], `${k}: ${ch}`);
    }
    assert.deepEqual([size(KID), KID.length], [[10, 13], 8]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 16], 7]);
    assert.deepEqual([size(BELFRY), BELFRY.length, size(FLIGHT), FLIGHT.length], [[20, 26], 5, [32, 12], 2]);
    assert.deepEqual(KID_FRAMES, { walk: 4, jump: 4, slip: 5, stand: 6, stoop: 7 });
    assert.deepEqual([STAND, STOOP, BELLS, SWING, EMPTY, WINGED], [6, 7, 0, 1, 3, 4]);
    for (const who of ["kidBlue", "kidRed"]) assert.equal(ART[who].frames.length, 8, who);
    assert.equal(ART.parent.frames.length, 7);
  });
  test("no hare and no rabbit, no lamb: the eggs and the basket are the family's; chocolate eggs, a plain basket with no ribbon", () => {
    assert.ok(!Object.keys(ART).some((k) => /hare|rabbit|lamb|egg|basket/i.test(k)));
    const src = String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join("");
    assert.doesNotMatch(src, /harePass|hareArt|hareDress/);
    assert.deepEqual(PQ_EGGS, { colours: PQ_CHOC, pattern: "plain" });
    assert.ok(PQ_CHOC.slice(0, 3).every((c) => parseInt(c.slice(1, 3), 16) > parseInt(c.slice(5, 7), 16)), "browns");
    assert.equal(PQ_BASKET.ribbon, null);
    assert.equal(EGGS_N, 6);
  });
  test("the belfry: two bronze bells in their openings, swinging in two shapes never brighter than each other, empty once they leave, small white wings before they go; no cross", () => {
    const bronze = (g) => count(g, /[xzf]/g);
    assert.equal(bronze(BELFRY[EMPTY]), 0, "empty");
    assert.equal(bronze(BELFRY[BELLS]), 2 * count(BELL, /[xzf]/g), "two bells");
    for (const f of [SWING, SWING + 1]) assert.equal(bronze(BELFRY[f]), bronze(BELFRY[BELLS]), "a swing changes no brightness");
    assert.notDeepEqual(BELFRY[SWING], BELFRY[SWING + 1], "two shapes");
    assert.equal(count(BELFRY[BELLS], /[wi]/g), 0, "no wings while they hang");
    assert.ok(count(BELFRY[WINGED], /w/g) >= 6, "wings before they go");
    assert.ok(count(BELFRY[BELLS], /[th]/g) >= 40 && count(BELFRY[BELLS], /c/g) >= 100, "a slate roof and stone");
    // no cross: no upright bar crossed by a short one above the roof's apex, nothing over the roof at all
    for (const g of BELFRY) assert.ok(g[0].replace(/\./g, "").length <= 2, "the apex alone on the top row");
  });
  test("the flight: two plain bronze bells with white wings, beating up and down, the same bronze in both frames", () => {
    const [up, down] = FLIGHT;
    assert.equal(count(up, /[xzf]/g), count(down, /[xzf]/g));
    assert.ok(count(up, /w/g) >= 8 && count(down, /w/g) >= 8);
    assert.notDeepEqual(up, down);
    assert.ok(count(up, /[rdyue]/g) === 0, "plain: no colours on the bells");
  });
  test("the child stoops to an egg; nobody carries a thing in their own frames", () => {
    assert.equal(KID[STOOP][8][9], "s", "a hand low");
    for (const F of [KID, ADULT]) for (const g of F) assert.equal(count(g, /[xzfctqjih]/g), 0);
  });
  test("nothing written, nothing of the Passion: no letters, no greeting, no cross, no Rome", () => {
    const src = String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join("");
    assert.doesNotMatch(src, /Joyeuses|fillText|\bcross\b|\bRome\b|Vatican/i);
  });
});
