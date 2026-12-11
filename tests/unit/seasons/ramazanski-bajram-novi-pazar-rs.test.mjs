// Ramazanski bajram (Serbia): the show (Novi Pazar calendar) and its entry
// (Belgrade calendar) on the same published dates, 2 lead-up days and the
// three days of the feast; one scene per day and time of day (the rugs aired
// and the step scrubbed, the baklava cut and its syrup poured, the children's
// bajramluk, the men calling as guests at the full table, the women with a
// covered plate on the third day, each day's beat again in the evening, the
// quiet small hours; a day with no daylight), the plan in every weather, and the sprite rules (nothing
// to drink but coffee, coins only for the children, nothing written).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "ramazanski-bajram-novi-pazar-rs", ENTRY = "ramazanski-bajram-beograd-rs";
const S = T.season(ID), E = T.season(ENTRY);
const I = S.internals;
const beatOf = (s) => (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [s]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const DAYS = { clean: { part: "lead", dayIndex: 0, daysToDay: 2 }, bake: { part: "lead", dayIndex: 1, daysToDay: 1 }, first: { dayIndex: 0 }, second: { dayIndex: 1 }, third: { dayIndex: 2 } };
const chars = (rows) => rows.join("");
// the research's sample dates (the first day of Bajram), 2027 to 2031
const SAMPLE = { 2027: [3, 9], 2028: [2, 26], 2029: [2, 14], 2030: [2, 4], 2031: [1, 24] };
const TABLE = { 2027: "2027-03-09", 2028: "2028-02-26", 2029: "2029-02-14", 2030: "2030-02-04", 2031: "2031-01-24", 2032: "2032-01-14", 2033: ["2033-01-02", "2033-12-23"], 2034: "2034-12-12", 2035: "2035-12-01" };

describe("Ramazanski bajram on the calendar", () => {
  for (const [s, id] of [[S, ID], [E, ENTRY]]) test(`${id}: 2027 to 2031, two lead-up days and three main days from the research's dates, nothing after`, () => {
    const beat = beatOf(s);
    for (const [y, [m, d]] of Object.entries(SAMPLE)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveAll(n + k, [s])[0]; return b ? [b.part, b.dayIndex] : null; };
      assert.equal(at(-3), null, `${y}`);
      assert.deepEqual([-2, -1, 0, 1, 2].map(at), [["lead", 0], ["lead", 1], ["day", 0], ["day", 1], ["day", 2]], `${y}`);
      assert.equal(at(3), null, `${y}`);
      assert.deepEqual(beat(+y, m, d), [id, "day", 0]);
    }
  });
  test("2033 has two: 2 January and 23 December", () => {
    for (const s of [S, E]) assert.deepEqual(s.date.occ(2033).map((o) => [T.DAY.iso(o.start), o.end - o.start + 1]), [["2033-01-02", 3], ["2033-12-23", 3]]);
  });
  test("the facts: islamic(10, 1, 3) with the research's table, lead 2, after 0, Serbia, Muslim communities (regional), its names", () => {
    assert.deepEqual(S.date.how, ["islamic", 10, 1, 3, TABLE]);
    assert.deepEqual(I.TABLE_DATES, TABLE);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Muslim communities"]);
    assert.equal(T.holidayKind(S), "regional");
    assert.equal(S.name, "Ramazanski bajram (Novi Pazar calendar)");
    assert.equal(S.since, "0.3.0");
    assert.equal(S.snowCaps, true);
  });
  test("the entry: the Belgrade calendar plays this show, with its own name, the same date as data, the same parts and no variant", () => {
    assert.equal(E.show, ID);
    assert.equal(E.variant, undefined);
    assert.equal(E.name, "Ramazanski bajram (Belgrade calendar)");
    assert.deepEqual(E.date.how, S.date.how);
    assert.deepEqual([E.parts.lead.days, E.parts.after.days], [2, 0]);
    assert.deepEqual([E.cultures, E.region, E.since, T.holidayKind(E)], [["serbia"], ["Muslim communities"], "0.3.0", "regional"]);
  });
  test("seasonal_preview picks each part, for the show and the entry", () => {
    for (const id of [ID, ENTRY]) {
      const b = T.seasonFor(card({ ...only(id), seasonal_preview: `${id}:day:2`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part, b.dayIndex], [id, "day", 2]);
      const l = T.seasonFor(card({ ...only(id), seasonal_preview: `${id}:lead`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([l.id, l.part, l.dayIndex], [id, "lead", 0]);
    }
  });
});

describe("the story", () => {
  test("one scene per day of the feast and time of day; the evening plays the day's beat, the small hours are the quiet house", () => {
    const at = (day) => cells({ ...DAYS[day], part: DAYS[day].part || "day" }).map(I.sceneOf);
    assert.deepEqual(at("clean"), ["night", "airing", "airing", "airing", "airing", "airing"]);
    assert.deepEqual(at("bake"), ["night", "baklava", "baklava", "baklava", "baklava", "baklava"]);
    assert.deepEqual(at("first"), ["night", "bajramluk", "bajramluk", "guests", "guests", "guests"]);
    assert.deepEqual(at("second"), ["night", "guests", "guests", "guests", "guests", "guests"]);
    assert.deepEqual(at("third"), ["night", "women", "women", "women", "women", "women"]);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: null })), "guests", "a night of unknown direction counts as the evening");
    assert.deepEqual(Object.keys(I.SCENES).sort(), [...new Set(Object.values(I.SCENE_OF).flat())].sort(), "every scene played is written, and every scene written is played");
  });
  test("a day with no daylight (polar night, or the feast in midwinter far north): every day still plays its own beat, by the lit window, between the quiet small hours", () => {
    const OWN = { clean: "airing", bake: "baklava", first: "guests", second: "guests", third: "women" };
    for (const [day, own] of Object.entries(OWN)) {
      const night = [true, false, null].map((rising) => I.plan(ctx({ ...DAYS[day], part: DAYS[day].part || "day", phase: "night", rising })));
      assert.deepEqual(night.map((P) => P.scene), ["night", own, own], day);
      assert.ok(night.every((P) => P.lit), `${day}: the window lit`);
      if (own === "airing") assert.equal(night[1].rug, false, "after dark the rugs stay in: only the step");
      if (own === "guests") assert.equal(night[1].table, I.TF.full, "the full table by the lit window");
    }
  });
  test("the entry's beat plays the same scenes", () => {
    const n = T.DAY.num(2027, 3, 9), [b] = T.resolveAll(n, [E]);
    assert.equal(I.sceneOf(ctx({ part: b.part, dayIndex: b.dayIndex, daysToDay: b.daysToDay, entry: ENTRY, show: ID, phase: "morning", rising: true })), "bajramluk");
  });
  test("what stands beside the house: the fence for the airing, the table for the baklava and the guests (laid full for them)", () => {
    const P = (day, phase) => I.plan(ctx({ ...DAYS[day], part: DAYS[day].part || "day", phase, rising: phase === "morning" }));
    assert.deepEqual([P("clean", "morning").side, P("bake", "morning").side, P("first", "morning").side, P("first", "afternoon").side, P("third", "afternoon").side, P("first", "night").side], ["fence", "table", null, "table", null, "table"]);
    assert.equal(P("bake", "morning").table, I.TF.bare);
    assert.equal(P("second", "afternoon").table, I.TF.full);
    assert.deepEqual(P("first", "afternoon").guests, ["man", "man2"], "the men go visiting while the women receive");
    assert.deepEqual(P("second", "afternoon").guests, ["man2", "man"], "the second day: the guests come the other way round");
    for (const day of ["first", "second"]) for (const phase of ["morning", "afternoon", "night"]) assert.ok(P(day, phase).guests.every((k) => k.startsWith("man")), `${day} ${phase}: no woman guest before the third day`);
  });
  test("the weather: the rugs stay in in rain and storms; guests only call at the door in a storm or exceptional weather; the window lit from dusk and in fog", () => {
    const at = (family, phase = "afternoon") => I.plan(ctx({ ...DAYS.clean, part: "lead", family, condition: FAMILIES[family], phase }));
    assert.deepEqual(["clear", "rain", "storm", "snow", "fog"].map((f) => at(f).rug), [true, false, false, true, true]);
    assert.deepEqual(["clear", "storm", "exceptional", "snow"].map((f) => at(f).sit), [true, false, false, true]);
    assert.deepEqual([at("clear").lit, at("fog").lit, at("clear", "dusk").lit, at("clear", "night").lit], [false, true, true, true]);
    assert.equal(I.plan(ctx({ band: "freezing" })).slip, true);
    assert.equal(I.plan(ctx({ band: "freezing", family: "snow", condition: "snowy" })).slip, false);
  });
  test("every weather, band, day and time of day has a plan for a written scene", () => {
    for (const day of Object.keys(DAYS)) for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ ...DAYS[day], part: DAYS[day].part || "day", family: f, condition: cond, band })) {
      const P = I.plan(c);
      assert.ok(I.SCENES[P.scene], `${day} ${f} ${band} ${c.phase}`);
      assert.ok([0, 1, 2, 3].includes(I.houseFrame(true, P.lit)));
    }
  });
});

describe("the pictures", () => {
  const same = (frames) => frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length));
  test("every sheet's frames are one size; the house, the fence and the table too", () => {
    for (const [k, v] of Object.entries(I.ART)) assert.ok(same(v.frames), k);
    assert.equal(I.HOUSE.length, 4); assert.equal(I.FENCE.length, 2); assert.equal(I.TABLE.length, 6);
  });
  test("the house: the door shut or open, the window plain or lit; nothing written, no emblem, only its own colours", () => {
    assert.doesNotMatch(chars(I.HOUSE[0]), /L/); assert.match(chars(I.HOUSE[2]), /L/);
    assert.match(chars(I.HOUSE[0]), /y/, "the knob on the shut door");
    assert.doesNotMatch(chars(I.HOUSE[1]), /y/);
    for (const f of I.HOUSE) assert.match(chars(f), /^[.RQWHDFVLTkay]+$/);
  });
  test("the fence: bare, then the rug over its rail", () => {
    assert.doesNotMatch(chars(I.FENCE[0]), /[Ccm]/); assert.match(chars(I.FENCE[1]), /C/);
  });
  test("the table: the tray whole, cut, with syrup; then the full table and the coffee; never a bottle or a glass", () => {
    const T_ = I.TABLE, n = (f, c) => (chars(f).match(new RegExp(c, "g")) || []).length;
    assert.equal(n(T_[0], "B"), 0);
    assert.ok(n(T_[1], "B") > 0 && n(T_[1], "p") === 0, "the tray whole");
    assert.ok(n(T_[2], "p") > 0 && n(T_[2], "q") === 0, "cut into diamonds");
    assert.ok(n(T_[3], "q") > 0 && n(T_[3], "z") > n(T_[2], "z"), "the syrup and the jug");
    for (const c of ["X", "E", "S", "B"]) assert.ok(n(T_[4], c) > 0, `the full table: ${c}`);
    assert.ok(n(T_[5], "K") > 0 && n(T_[4], "K") === 0, "the coffee comes last");
    for (const f of T_) assert.doesNotMatch(chars(f), /[gv]/, "no glass anywhere");
  });
  test("the people carry what the custom has: the rug, the beater, the brush and bucket, the tray, the jug, the coffee, the covered plate; the children hold out a purse", () => {
    const H = I.HOSTESS.frames, has = (f, c) => chars(f).includes(c);
    assert.ok(has(H[I.HF.rug], "C") && has(H[I.HF.rug + 1], "C"));
    assert.ok(has(H[I.HF.scrub[0]], "M"), "the bucket");
    assert.ok(has(H[I.HF.tray], "B") && has(H[I.HF.pour], "q") && has(H[I.HF.coffee], "G") && has(H[I.HF.plate], "c"));
    for (const sh of [I.MAN, I.WOMAN]) { assert.ok(has(sh.frames[I.VF.plate], "c") && has(sh.frames[I.VF.offer], "c")); assert.ok(!has(sh.frames[I.VF.sit], "c")); }
    assert.ok(chars(I.KID.frames[I.KF.out]).includes("b"), "the purse");
    for (const [k, sh] of Object.entries({ hostess: I.HOSTESS, man: I.MAN, woman: I.WOMAN, kid: I.KID })) assert.equal(sh.frames.length, sh.eyes.length, k);
  });
  test("the things that fly: a coin, a bite of pie, the covered plate", () => {
    assert.deepEqual(Object.keys(I.PROPS).sort(), ["bite", "coin", "plate"]);
  });
});
