// Eid al-Fitr (USA): 1 Shawwal, the day only; one scene per time of day,
// going on from what the date has seen; the house, the table and the figures.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "eid-al-fitr-us";
const S = T.season(ID), I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = () => CELLS.map(([phase, rising]) => ctx({ phase, rising }));
const has = (rows, ch) => rows.join("").includes(ch);

describe("Eid al-Fitr on the calendar", () => {
  test("2027 to 2031: the day only, on the research's dates", () => {
    const SAMPLE = { 2027: [3, 9], 2028: [2, 26], 2029: [2, 14], 2030: [2, 4], 2031: [1, 24] };
    for (const [y, [m, d]] of Object.entries(SAMPLE)) {
      const n = T.DAY.num(+y, m, d), at = (k) => T.resolveAll(n + k, [S]).map((b) => b.part);
      assert.deepEqual([at(-1), at(0), at(1)], [[], ["day"], []], y);
    }
  });
  test("the written dates (2026 to 2046) are the Umm al-Qura calendar's, and the show keeps them in a browser without that calendar", () => {
    const { INTL_CAL } = T.CALENDAR, own = T.DATE.islamic(10, 1), days = (r, y) => r.occ(y).map((o) => T.DAY.iso(o.start));
    assert.ok(INTL_CAL.of("islamic-umalqura"), "this Node carries the calendar");
    for (let y = 2026; y <= 2050; y++) assert.deepEqual(days(S.date, y), days(own, y), `${y}`);
    const was = INTL_CAL.made.get("islamic-umalqura");
    INTL_CAL.made.set("islamic-umalqura", null);
    try {
      const bare = T.DATE.islamic(...S.date.how.slice(1));
      for (let y = 2026; y <= 2046; y++) assert.ok(bare.occ(y).length >= 1, `${y}: a date`);
      assert.deepEqual(days(bare, 2027), ["2027-03-09"]);
    } finally { INTL_CAL.made.set("islamic-umalqura", was); }
  });
  test("the facts", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["islamic", 10, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.cultures, S.region, S.since, T.holidayKind(S)], [["usa"], ["Muslim communities nationwide"], "0.3.4", "regional"]);
    assert.equal(S.name, "Eid al-Fitr");
  });
});

describe("the story", () => {
  test("nothing seen: a scene for each time of day", () => {
    assert.deepEqual(cells().map((c) => I.sceneOf(c)), ["ready", "dress", "breakfast", "visit", "visit", "visit"]);
  });
  test("what was seen is not done again", () => {
    const at = (i, st) => I.sceneOf(cells()[i], st);
    assert.equal(at(1, { dressed: true }), "lay");
    assert.equal(at(1, { dressed: true, laid: true }), "ready");
    assert.equal(at(2, { breakfast: true }), "visit");
    assert.deepEqual([at(3, { turn: "visit" }), at(3, { turn: "fair" })], ["fair", "visit"]);
    assert.deepEqual([at(5, { turn: "visit" }), at(5, { turn: "home" })], ["home", "visit"]);
    assert.deepEqual([at(4, { turn: "visit" }), at(4, { turn: "home" })], ["home", "visit"]);
  });
  test("the plan names the scene to play now and the one that follows it", () => {
    assert.deepEqual(cells().map((c) => { const p = I.plan(c); return [p.now, p.opener, p.scene]; })[2], ["breakfast", "breakfast", "visit"]);
    assert.deepEqual([I.plan(cells()[4]).opener, I.plan(cells()[4]).scene], ["visit", "home"]);
  });
  test("the outfit hangs only before it is put on; the table is bare only before it is laid", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).outfit), [true, true, false, false, false, false]);
    assert.equal(I.plan(cells()[1], { dressed: true }).outfit, false);
    assert.deepEqual(cells().map((c) => I.plan(c).table), [0, 0, 2, 2, 2, 2]);
    assert.equal(I.plan(cells()[1], { laid: true }).table, 2);
  });
  test("without a house each scene at home has a walk past of its own; the visit and the fair have none", () => {
    for (const s of Object.keys(I.SCENES)) assert.equal(!!I.WALKS[s], !I.AWAY.has(s), s);
    assert.deepEqual([...I.AWAY].sort(), ["fair", "visit"]);
  });
  test("the window is lit in rain, storm, snow and fog, by lamplight and before the day; dark on a clear day", () => {
    const day = ctx({ phase: "afternoon" });
    for (const [family, condition] of Object.entries(FAMILIES)) {
      assert.equal(I.plan({ ...day, family, condition }).lit, ["rain", "storm", "snow", "fog"].includes(family), family);
    }
    assert.deepEqual(cells().map((c) => I.plan(c).lit), [true, true, false, false, true, true]);
  });
  test("a visit goes to the aunt's house, then the uncle's; every other scene to the family's own", () => {
    assert.deepEqual([0, 1, 2].map((n) => I.whoFor({ now: "visit" }, n)), [1, 2, 1]);
    for (const now of Object.keys(I.SCENES).filter((s) => s !== "visit")) assert.equal(I.whoFor({ now }, 1), 0, now);
  });
});

describe("the pictures", () => {
  test("every sheet's frames are one size", () => {
    for (const [k, v] of Object.entries(I.ART)) assert.ok(v.frames.every((f) => f.length === v.frames[0].length && f.every((r) => r.length === v.frames[0][0].length)), k);
  });
  test("the frames posed exist", () => {
    for (const k of ["mum", "dad", "aunt", "uncle"]) assert.ok(I.ART[k].frames.length > I.GF.outfit + 1, k);
    for (const k of ["child", "childpj"]) assert.ok(I.ART[k].frames.length > I.KF.twirl, k);
  });
  test("new clothes carry a gold band, morning clothes none", () => {
    for (const k of ["mum", "dad", "aunt", "child"]) assert.ok(has(I.ART[k].frames[I.GF.stand], "G"), k);
    assert.ok(!has(I.ART.childpj.frames[I.KF.stand], "G"));
  });
  test("the house: the outfit and the lit window are frames of their own", () => {
    assert.ok(has(I.HOUSE[I.houseFrame(false, false, false, true)], "O"));
    assert.ok(!has(I.HOUSE[I.houseFrame(false, false, false, false)], "O"));
    assert.ok(has(I.HOUSE[I.houseFrame(false, true, false, false)], "L"));
    assert.ok(!has(I.HOUSE[0], "L"));
  });
  test("the relatives' houses share no roof, wall or door colour with the family's, and have no outfit by the door", () => {
    const home = I.HOUSE[I.houseFrame(false, false, 0, false)];
    for (const who of [1, 2]) {
      const theirs = I.HOUSE[I.houseFrame(false, false, who, true)];
      for (const ch of ["R", "Q", "W", "H", "D"]) assert.ok(has(home, ch) && !has(theirs, ch), `${who} ${ch}`);
      assert.ok(!has(theirs, "O"), `${who}: no outfit`);
    }
    assert.ok(has(I.HOUSE[I.houseFrame(false, false, 1, false)], "M") && has(I.HOUSE[I.houseFrame(false, false, 2, false)], "X"));
  });
  test("every hug wears two pairs of sunglasses in the heat", () => {
    for (const k of Object.keys(I.HUG)) {
      const g = I.ART[k + "Shades"];
      assert.ok(g, k);
      assert.equal(g.frames[0].join("").split("k").length - 1, 8, k);
      assert.equal(g.frames[0].filter((r) => r.includes("k")).length, k === "hugKid" ? 2 : 1, k);
    }
  });
  test("the table: cloth and covered plate, then cookies with sugar, then the child behind, then the gift", () => {
    assert.ok(!has(I.TABLE[0], "p") && has(I.TABLE[2], "p") && has(I.TABLE[2], "q"));
    assert.ok(!has(I.TABLE[2], "s") && has(I.TABLE[3], "s"));
    assert.ok(has(I.TABLE[4], "r"));
  });
});
