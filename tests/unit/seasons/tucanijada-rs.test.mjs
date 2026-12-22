// Tucanijada: the window on the calendar (Orthodox Easter Sunday and the day
// before), the scene each part and phase plays, what the weather changes, and
// the sprite and content rules (two eggs meet end to end under the judge's
// face; mixed plain dyes; nothing written).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "tucanijada-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0 };
const lead = (phase, o = {}) => I.plan({ ...base, part: "lead", phase, daysToDay: 1, ...o });
const day = (phase, o = {}) => I.plan({ ...base, part: "day", phase, daysToDay: 0, ...o });
const SMALL = { rising: true };
// The research's checked Sundays.
const DATES = [[2027, 5, 2], [2028, 4, 16], [2029, 4, 8], [2030, 4, 28], [2031, 4, 13]];
const shift = (y, m, d, k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };

describe("tucanijada-rs on the calendar", () => {
  test("Orthodox Easter Sunday is the day, the Saturday before it the lead-up, nothing around them", () => {
    for (const [y, m, d] of DATES) {
      const at = (k) => beat(...shift(y, m, d, k));
      assert.equal(at(-2), null, `${y}`);
      assert.deepEqual(at(-1), [ID, "lead", 0], `${y} Saturday`);
      assert.deepEqual(at(0), [ID, "day", 0], `${y} Sunday`);
      assert.equal(at(1), null, `${y} Monday`);
    }
  });
  test("a regional Serbian show of Banat, with its local name for the search", () => {
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Banat"]);
    assert.equal(S.name, "Tucanijada");
    assert.equal(S.since, "0.3.4");
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-05-01"), [ID, "lead"]);
    assert.deepEqual(at("2027-05-02"), [ID, "day"]);
    assert.equal(at("2027-05-03"), null);
  });
});

describe("tucanijada-rs: the story", () => {
  test("the day before: asleep in the small hours, choosing by day, the one egg in the evening", () => {
    assert.equal(lead("night", SMALL).scene, "roost");
    for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(lead(p).scene, "choose", p);
    assert.equal(lead("night").scene, "chosen");
  });
  test("the day: a scene for every phase and the small hours", () => {
    assert.equal(day("night", SMALL).scene, "roost");
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk", "night"].map((p) => day(p).scene), ["hen", "arrive", "contest", "cup", "shells"]);
  });
  test("weather: a porch in rain and storm, the judge's hat in wind, warm hands in the cold, a dust bath in the sun, the lamp", () => {
    assert.ok(day("afternoon", { family: "rain", condition: "rainy" }).porch);
    assert.ok(day("afternoon", { family: "storm", condition: "lightning-rainy" }).porch);
    assert.ok(!day("afternoon").porch);
    assert.ok(day("afternoon", { condition: "windy" }).gale);
    assert.ok(!day("afternoon").gale);
    for (const band of ["cold", "freezing"]) assert.ok(day("afternoon", { band }).cold, band);
    assert.ok(day("afternoon").dust);
    for (const o of [{ family: "rain" }, { family: "snow" }, { family: "cloudy" }]) assert.ok(!day("afternoon", o).dust, o.family);
    assert.ok(day("night").lamp);
    assert.ok(day("morning", { family: "fog" }).lamp);
    assert.ok(!day("morning").lamp);
  });
});

describe("tucanijada-rs: pictures and content", () => {
  test("the two eggs held out meet end to end, under the judge's face", () => {
    const l = I.held("man", 0, 0), r = I.held("woman", 1, 1);
    assert.equal(l.y, r.y, "level");
    assert.ok(r.flip && !l.flip, "pointed ends towards each other");
    // on screen: 2 px an art pixel, 2 px of outline at each edge; the pointed end is the art's right end
    const rows = I.EGG_FRAMES[0], w = (rows[0].length + 2) * 2;
    const tip = (Math.max(...rows.map((row) => row.replace(/\.+$/, "").length)) + 1) * 2;
    assert.equal(l.x + tip, r.x + w - tip, "tip to tip");
    assert.ok(Math.abs(l.x + tip - I.C) <= 2, "in the middle");
    assert.ok(Math.abs(I.PL.judge + (I.JUDGE[0][0].length + 2) - I.C) <= 2, "the judge's face over them");
  });
  test("mixed plain dyes; the cracked egg differs from the whole one", () => {
    assert.ok(I.TC_DYE.length >= 4 && new Set(I.TC_DYE).size === I.TC_DYE.length);
    assert.notDeepEqual(I.EGG_FRAMES[I.E_BROKE], I.EGG_FRAMES[0]);
    for (const f of I.EGG_FRAMES) assert.ok(f.every((r) => /^[.Enkblp]+$/.test(r)), "one shell colour, no pattern");
  });
  test("players and children have the same frames for every pose", () => {
    assert.ok(I.ADULT.length > I.KID.length && I.KID.length > I.MOUTH);
    assert.equal(I.JUDGE.length, I.J_TASTE + 1);
  });
});
