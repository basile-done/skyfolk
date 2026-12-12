// Greek Easter in the United States: the window on the calendar (Holy
// Thursday to Easter Sunday, 2027–2031, as the research's dates give them),
// the scene each day and phase plays (the kitchen on Thursday, the quiet
// Friday (its evening bier only with BIER), Saturday's candles and the lit church in
// the evening with no flame passed, the light and the walk home in
// Sunday's small hours only, the table, the knocking and the meal),
// decided by what the date has seen; the four day shapes; the table, the
// church and the candle in the weather; the layout; and the art rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "pascha-us";
const S = T.season(ID);
const I = S.internals;
const { plan, needs, tableOf, churchOf, candleLook, layout, litWindows, ART, PA_PAL, ADULT, ADULT_C, GIRL, GIRL_C, BIER_ROWS, CHURCH, CANDLE, BREAD, HAND, BIER, DYE_N, STAND, REACH, CARRY } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.dayIndex]; };
const base = { family: "clear", band: "mild", condition: "sunny", wet: 0 };
const thu = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", dayIndex: 0, daysToDay: 3, phase, rising: null, ...o }, st);
const fri = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", dayIndex: 1, daysToDay: 2, phase, rising: null, ...o }, st);
const sat = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", dayIndex: 2, daysToDay: 1, phase, rising: null, ...o }, st);
const sun = (phase, o = {}, st = {}) => plan({ ...base, part: "day", dayIndex: 0, daysToDay: 0, phase, rising: null, ...o }, st);
const SMALL = { rising: true }, EVE = { rising: false };
const DAYTIME = ["dawn", "morning", "afternoon"];

describe("pascha-us on the calendar", () => {
  test("Holy Thursday to Easter Sunday, 2027–2031, as the design's table gives them", () => {
    const DATES = { 2027: [[4, 29], [4, 30], [5, 1], [5, 2]], 2028: [[4, 13], [4, 14], [4, 15], [4, 16]], 2029: [[4, 5], [4, 6], [4, 7], [4, 8]], 2030: [[4, 25], [4, 26], [4, 27], [4, 28]], 2031: [[4, 10], [4, 11], [4, 12], [4, 13]] };
    for (const [y, [th, fr, sa, su]] of Object.entries(DATES)) {
      assert.deepEqual(beat(+y, ...th), [ID, "lead", 3], `${y} Holy Thursday`);
      assert.deepEqual(beat(+y, ...fr), [ID, "lead", 2], `${y} Good Friday`);
      assert.deepEqual(beat(+y, ...sa), [ID, "lead", 1], `${y} Holy Saturday`);
      assert.deepEqual(beat(+y, ...su), [ID, "day", 0], `${y} Easter Sunday`);
      const before = new Date(Date.UTC(+y, th[0] - 1, th[1] - 1)), after = new Date(Date.UTC(+y, su[0] - 1, su[1] + 1));
      assert.equal(beat(before.getUTCFullYear(), before.getUTCMonth() + 1, before.getUTCDate()), null, `${y} the Wednesday`);
      assert.equal(beat(after.getUTCFullYear(), after.getUTCMonth() + 1, after.getUTCDate()), null, `${y} the Monday`);
    }
  });
  test("a United States show for the Greek American communities, named Greek Easter, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Greek American communities"]);
    assert.equal(S.name, "Greek Easter");
    assert.deepEqual(S.aka, ["Pascha", "Greek Orthodox Easter"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2029-04-05"), [ID, "lead"]);
    assert.deepEqual(at("2029-04-08"), [ID, "day"]);
    assert.equal(at("2029-04-04"), null);
    assert.equal(at("2029-04-09"), null);
    assert.equal(at("2029-04-08", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("pascha-us: the scene per day and phase", () => {
  test("Holy Thursday: the dough looked at in the small hours; else the kitchen, by what the date has seen: dye, braid, ready", () => {
    assert.equal(thu("night", SMALL).scene, "dough");
    for (const ph of [...DAYTIME, "dusk", "night"]) {
      const o = ph === "night" ? EVE : {};
      assert.deepEqual([thu(ph, o).scene, thu(ph, o).step], ["kitchen", "dye"], ph);
      assert.equal(thu(ph, o, { dyed: 5 }).step, "dye");
      assert.equal(thu(ph, o, { dyed: DYE_N }).step, "braid");
      assert.equal(thu(ph, o, { dyed: DYE_N, plait: true, baked: true }).step, "braid");
      assert.equal(thu(ph, o, { dyed: DYE_N, plait: true, baked: true, egged: true }).step, "ready");
    }
  });
  test("Good Friday: quiet all day while BIER is off; with it, the bier from dusk (also when the card cannot tell the evening), never in a storm or exceptional weather", () => {
    assert.equal(BIER, false, "no reader has answered: Good Friday stays quiet");
    const friB = (ph, o = {}) => plan({ ...base, part: "lead", dayIndex: 1, daysToDay: 2, phase: ph, rising: null, ...o }, {}, true);
    for (const ph of ["night", ...DAYTIME]) assert.equal(fri(ph, ph === "night" ? SMALL : {}).scene, "quiet", ph);
    for (const [ph, o] of [["dusk", {}], ["night", EVE], ["night", { rising: null }]]) {
      assert.equal(fri(ph, o).scene, "quiet", `${ph} ${o.rising}`);
      assert.equal(friB(ph, o).scene, "bier", `with BIER: ${ph} ${o.rising}`);
      for (const family of ["clear", "rain", "snow", "fog"]) assert.equal(friB(ph, { ...o, family }).scene, "bier", family);
      for (const family of ["storm", "exceptional"]) assert.equal(friB(ph, { ...o, family }).scene, "quiet", family);
    }
  });
  test("Holy Saturday: quiet in the small hours, candles taken by day, and the evening the lit church with people gathering: no flame passed, no walk home", () => {
    assert.equal(sat("night", SMALL).scene, "quiet");
    for (const ph of DAYTIME) assert.equal(sat(ph).scene, "candles");
    for (const [ph, o] of [["dusk", {}], ["night", EVE], ["night", { rising: null }]]) {
      assert.equal(sat(ph, o).scene, "gather");
      const c = churchOf({ ...base, part: "lead", daysToDay: 1, phase: ph, ...o }, {});
      assert.deepEqual([c.f, c.door], [0, 0], "the windows lit, no candle at the door");
    }
    for (const ph of DAYTIME) assert.equal(churchOf({ ...base, part: "lead", daysToDay: 1, phase: ph }, {}).f, 3, "unlit by day");
  });
  test("Easter Sunday's small hours: the light passed, then the walk home, then the knocking; the evening and an unknown night: no light carried", () => {
    assert.deepEqual([sun("night", SMALL).opener, sun("night", SMALL).scene, sun("night", SMALL).now, sun("night", SMALL).step], ["light", "tap", "light", "pass"]);
    assert.deepEqual([sun("night", SMALL, { lit: true }).now, sun("night", SMALL, { lit: true }).step], ["light", "home"]);
    assert.equal(sun("night", SMALL, { lit: true, home: true }).now, "tap");
    for (const o of [EVE, { rising: null }]) assert.deepEqual([sun("night", o).scene, sun("night", o).now, sun("night", o).opener], ["tidy", "tidy", undefined]);
  });
  test("Easter Sunday by day: the table laid then the knocking in the morning, the knocking then the meal in the afternoon and at dusk", () => {
    for (const ph of ["dawn", "morning"]) {
      assert.deepEqual([sun(ph).opener, sun(ph).scene, sun(ph).now], ["lay", "tap", "lay"]);
      assert.equal(sun(ph, {}, { laid: 2 }).now, "lay");
      assert.equal(sun(ph, {}, { laid: 3 }).now, "tap");
    }
    for (const ph of ["afternoon", "dusk"]) {
      assert.deepEqual([sun(ph).opener, sun(ph).scene, sun(ph).now], ["tap", "meal", "tap"]);
      assert.equal(sun(ph, {}, { won: true }).now, "meal");
    }
  });
  test("the four day shapes: every phase plays a scene, nothing waits for a phase", () => {
    const days = [thu, fri, sat, sun];
    const shapes = { night: [["night", SMALL], ["night", EVE]], day: [["morning", {}], ["afternoon", {}]], full: [["night", SMALL], ["dawn", {}], ["dusk", {}], ["night", EVE]], polar: [["dawn", {}], ["morning", {}], ["afternoon", {}], ["dusk", {}]] };
    for (const [k, list] of Object.entries(shapes)) for (const d of days) for (const [ph, o] of list) assert.ok(d(ph, o).now, `${k} ${ph}`);
    // the morning-and-afternoon day lays the table and knocks the eggs; the bier and the light do not play
    assert.deepEqual([sun("morning").now, sun("afternoon").now, fri("afternoon").now, sat("afternoon").now], ["lay", "tap", "quiet", "candles"]);
  });
});

describe("pascha-us: the things on the cards", () => {
  const ctx = (part, daysToDay, phase, o = {}) => ({ ...base, part, daysToDay, dayIndex: 0, phase, rising: null, ...o });
  test("the table: the kitchen fills the bowl as the tray empties; Friday and Saturday covered, the candles taken; the night's soup; Sunday's table laid, then the whole egg in the evening", () => {
    assert.deepEqual(tableOf(ctx("lead", 3, "morning"), {}), { set: "thu", tray: 6, bowl: 0, bread: 0, cover: true });
    assert.deepEqual(tableOf(ctx("lead", 3, "morning"), { dyed: 6, plait: true, baked: true, egged: true }), { set: "thu", tray: 0, bowl: 5, bread: 4, cover: false });
    assert.equal(tableOf(ctx("lead", 2, "morning")).bundle, -1);
    assert.equal(tableOf(ctx("lead", 1, "morning"), { taken: 2 }).bundle, 1);
    assert.deepEqual(tableOf(ctx("day", 0, "night", SMALL), {}), { set: "small", bowl: 6, cracked: 0, candle: 0 });
    assert.equal(tableOf(ctx("day", 0, "night", SMALL), { home: true }).candle, 1);
    const m = tableOf(ctx("day", 0, "morning"), {});
    assert.deepEqual([m.cover, m.plates, m.pan, m.egg], [true, 0, -1, false]);
    const a = tableOf(ctx("day", 0, "afternoon"), {});
    assert.deepEqual([a.cover, a.plates, a.pan, a.egg], [false, 3, 0, false], "nothing waits: laid in the afternoon");
    const e = tableOf(ctx("day", 0, "night", EVE), { served: true });
    assert.deepEqual([e.pan, e.plates, e.egg, e.candle], [1, 2, true, 1]);
    assert.equal(tableOf(ctx("day", 0, "night", EVE), { served: true, cleared: 1 }).plates, 1, "the evening's cleared plates stay off");
    assert.equal(tableOf(ctx("day", 0, "night", EVE), { served: true, cleared: 5 }).plates, 0);
    assert.equal(tableOf(ctx("day", 0, "afternoon"), { cleared: 2 }).plates, 3, "cleared counts only in the evening");
  });
  test("the church: Friday dark with flowers at the door; Sunday's small hours dark by the windows that went dark, the door candle once shown; it stands Friday, Saturday and in Sunday's small hours only", () => {
    assert.deepEqual(churchOf(ctx("lead", 2, "afternoon"), {}), { f: 3, flowers: true, door: 0, snow: false });
    assert.deepEqual([churchOf(ctx("day", 0, "night", SMALL), { dark: 2 }).f, churchOf(ctx("day", 0, "night", SMALL), { dark: 3, door: true }).door], [2, 1]);
    assert.equal(churchOf(ctx("lead", 2, "afternoon", { family: "snow" })).snow, true);
    assert.deepEqual([3, 2, 1].map((k) => needs(ctx("lead", k, "afternoon")).church), [false, true, true]);
    assert.deepEqual([needs(ctx("day", 0, "night", SMALL)).church, needs(ctx("day", 0, "morning")).church, needs(ctx("day", 0, "night", EVE)).church], [true, false, false]);
  });
  test("the candle: a paper cup in rain, a storm and on wet cards after rain; leaning in the wind and the storm", () => {
    assert.deepEqual(candleLook({ ...base }), { cup: false, lean: false });
    assert.deepEqual(candleLook({ ...base, family: "rain", condition: "rainy" }), { cup: true, lean: false });
    assert.deepEqual(candleLook({ ...base, wet: 2 }), { cup: true, lean: false });
    assert.deepEqual(candleLook({ ...base, family: "partly", condition: "windy" }), { cup: false, lean: true });
    assert.deepEqual(candleLook({ ...base, family: "storm", condition: "lightning-rainy" }), { cup: true, lean: true });
  });
  test("layout: the table on the widest card, the church on another; one card shares when wide, else keeps the one it prefers", () => {
    const k = (id, width, top, room = 80) => ({ el: id, width, top, left: 0, room });
    assert.deepEqual(layout([k("a", 300, 100), k("b", 500, 300)], { table: true, church: true }), { table: { el: "b", zone: "centre-top" }, church: { el: "a", zone: "top-right" } });
    assert.deepEqual(layout([k("a", 300, 100)], { table: true, church: false }), { table: { el: "a", zone: "centre-top" }, church: null });
    assert.deepEqual(layout([k("a", 300, 100)], { table: true, church: true, prefer: "church" }), { table: { el: "a", zone: "top-left" }, church: { el: "a", zone: "top-right" } });
    assert.deepEqual(layout([k("a", 200, 100)], { table: true, church: true, prefer: "church" }), { table: null, church: { el: "a", zone: "top-right" } });
    assert.deepEqual(layout([], { table: true }), { table: null, church: null });
  });
});

describe("pascha-us: the art", () => {
  test("every sheet's frames have one size and only palette colours", () => {
    for (const [k, d] of Object.entries(ART)) {
      const pal = d.pal || PA_PAL, w = d.frames[0][0].length, h = d.frames[0].length;
      for (const f of d.frames) {
        assert.equal(f.length, h, k);
        for (const r of f) { assert.equal(r.length, w, k); for (const ch of r) assert.ok(ch === "." || ch in pal, `${k}: ${ch}`); }
      }
    }
  });
  test("the cast: grown-ups 12 × 18 and the girl 10 × 14, the candle sheets holding the hand up when standing; the hands where the frames draw them", () => {
    assert.deepEqual([ADULT[0][0].length, ADULT[0].length, ADULT.length, GIRL[0][0].length, GIRL[0].length, GIRL.length], [12, 18, 14, 10, 14, 12]);
    assert.notDeepEqual(ADULT_C[STAND], ADULT[STAND]);
    assert.deepEqual(ADULT_C[STAND].slice(0, 12), ADULT[CARRY].slice(0, 12));
    assert.deepEqual(GIRL_C[STAND].slice(0, 11), GIRL[CARRY].slice(0, 11));
    const at = (f, [x, y]) => f[y][x];
    assert.equal(at(ADULT[REACH], HAND.adult.reach), "s");
    assert.equal(at(ADULT[CARRY], HAND.adult.carry), "s");
    assert.equal(at(ADULT[11], HAND.adult.lift), "s");
    assert.equal(at(GIRL[REACH], HAND.girl.reach), "s");
    assert.equal(at(GIRL[CARRY], HAND.girl.carry), "s");
    assert.equal(at(GIRL[10], HAND.girl.lift), "s");
  });
  test("nobody in black or in a long robe: no grown-up's jacket or skirt is the dark colour, and the skirts end at the knee", () => {
    for (const who of ["elder", "man", "c1", "c2", "c3"]) for (const f of ART[who].frames) assert.ok(f.slice(6, 14).every((r) => !r.includes("k")), who);
  });
  test("the bier: one sprite 34 × 27 that only walks and stands (no jump, no slip), with flowers on it and nothing else", () => {
    assert.deepEqual([BIER_ROWS[0][0].length, BIER_ROWS[0].length, BIER_ROWS.length], [34, 27, 7]);
    assert.deepEqual(BIER_ROWS[4], BIER_ROWS[6]);
    const heap = BIER_ROWS[0].slice(10, 13).map((r) => r.slice(11, 23)).join("");
    assert.match(heap, /^[nrPe.l]+$/);
    for (const c of ["n", "r", "P"]) assert.ok(heap.includes(c), c);
  });
  test("the church: its windows go dark three, two, one, none; the bread is three ropes, a braid, risen, golden, then with a red egg", () => {
    const lit = (f) => f.join("").split("L").length - 1;
    assert.deepEqual(CHURCH.map(lit), [6, 4, 2, 0]);
    assert.deepEqual(litWindows(CHURCH[3], 1).join("").split("L").length - 1, 2);
    assert.ok(!BREAD[3].join("").includes("R") && BREAD[4].join("").includes("R"));
    assert.ok(BREAD[3].join("").includes("G") && !BREAD[2].join("").includes("G"));
  });
  test("the candle: unlit, lit, leaning, and the same in a paper cup; a flame never drawn on the unlit frames", () => {
    assert.equal(CANDLE.length, 6);
    for (const i of [0, 3]) assert.ok(!CANDLE[i].join("").includes("f"));
    for (const i of [1, 2, 4, 5]) assert.ok(CANDLE[i].join("").includes("f"));
  });
});
