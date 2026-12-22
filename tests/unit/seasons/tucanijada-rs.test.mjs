// Tucanijada: the window on the calendar (Orthodox Easter Sunday and the day
// before), the scene each part and phase plays, what the weather changes, and
// the sprite and content rules (two eggs meet end to end under the judge's
// eyes; mixed plain dyes; nothing written), and the one egg that lasts the story.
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
    for (const condition of ["windy", "windy-variant"]) for (const phase of ["morning", "afternoon"]) {
      const p = day(phase, { family: "partly", condition });
      assert.ok(p.gale && !p.dust, `${condition}, ${phase}: ruffled, no dust bath`);
    }
    for (const o of [{ family: "rain" }, { family: "snow" }, { family: "cloudy" }]) assert.ok(!day("afternoon", o).dust, o.family);
    assert.ok(day("night").lamp);
    assert.ok(day("morning", { family: "fog" }).lamp);
    assert.ok(!day("morning").lamp);
  });
});

describe("tucanijada-rs: pictures and content", () => {
  test("the two eggs held out meet end to end, under the judge's face", () => {
    const rows = I.EGG_FRAMES[I.E_HELD], w = (rows[0].length + 2) * 2;
    // on screen: 2 px an art pixel, 2 px of outline at each edge; the narrow end is the art's right end
    const tip = (Math.max(...rows.map((row) => row.replace(/\.+$/, "").length)) + 1) * 2;
    for (const [a, b] of [["man", "woman"], ["uncle", "man"], ["girl", "boy"]]) {
      const l = I.held(a, 0), r = I.held(b, 1);
      assert.equal(l.y, r.y, "level");
      assert.ok(r.flip && !l.flip, "narrow ends towards each other");
      assert.equal(l.x + tip, r.x + w - tip, "tip to tip");
      assert.ok(Math.abs(l.x + tip - I.C) <= 2, "in the middle");
    }
    assert.ok(Math.abs(I.PL.judge + (I.JUDGE[0][0].length + 2) - I.C) <= 2, "the judge's face over them");
  });
  test("a held egg has a blunt narrow end, and fingers under it", () => {
    for (const f of [I.E_LIE, I.E_HELD]) {
      const rows = I.EGG_FRAMES[f], end = Math.max(...rows.map((r) => r.replace(/\.+$/, "").length)) - 1;
      assert.ok(rows.filter((r) => r[end] !== ".").length >= 3, "no single pixel for a tip");
      assert.ok(rows.filter((r) => r[0] !== ".").length >= 3, "a round big end");
    }
    for (const f of [I.E_HELD, I.E_SPLIT, I.E_UPRIGHT]) assert.ok(I.EGG_FRAMES[f].some((r) => r.includes("s")), "fingers");
    for (const f of [I.E_LIE, I.E_BROKE, I.E_BOXED, I.E_STAND]) assert.ok(!I.EGG_FRAMES[f].some((r) => r.includes("s")), "no hand on an egg nobody holds");
  });
  test("the judge stoops and looks down at the eggs, lower still in the wind", () => {
    const top = (f) => I.JUDGE[f].findIndex((r) => /[^.]/.test(r));
    assert.ok(top(I.J_LOOK) - top(I.J_STAND) >= 4, "well down");
    assert.ok(top(I.J_GALE) > top(I.J_LOOK), "lower in the wind");
    for (const f of [I.J_LOOK, I.J_GALE]) {
      // the whites under the lids, the pupils on the row below them
      const y = I.JUDGE[f].findIndex((r) => r.includes("snnssnns"));
      assert.ok(y > 0 && I.JUDGE[f][y + 1].includes("snksskns"), "eyes down");
    }
  });
  test("mixed plain dyes; the cracked egg differs from the whole one", () => {
    assert.ok(I.TC_DYE.length >= 4 && new Set(I.TC_DYE).size === I.TC_DYE.length);
    assert.notDeepEqual(I.EGG_FRAMES[I.E_BROKE], I.EGG_FRAMES[I.E_LIE]);
    assert.notDeepEqual(I.EGG_FRAMES[I.E_SPLIT], I.EGG_FRAMES[I.E_HELD]);
    // E the shell and S its shade; the rest is the shine, a crack, the box and its straw, the fingers
    for (const f of I.EGG_FRAMES) assert.ok(f.every((r) => /^[.ESnklzhbs]+$/.test(r)), "one shell colour, no pattern");
    for (const f of [I.E_LIE, I.E_STAND]) assert.ok(I.EGG_FRAMES[f].every((r) => !/E.*S.*E/.test(r)), "the shade only at the edge");
  });
  test("players and children have the same frames for every pose; the four look different", () => {
    assert.equal(I.WOMAN.length, I.ADULT.length);
    assert.equal(I.GIRL.length, I.BOY.length);
    assert.ok(I.ADULT.length > I.BOY.length && I.BOY.length > I.MOUTH);
    assert.equal(I.JUDGE.length, I.J_TASTE + 1);
    const shape = (f) => f.map((r) => r.replace(/[^.]/g, "#")).join("\n");
    assert.notEqual(shape(I.WOMAN[I.HOLD]), shape(I.ADULT[I.HOLD]), "the woman is no man in a cap");
    assert.notEqual(shape(I.GIRL[I.HOLD]), shape(I.BOY[I.HOLD]), "the girl is not the boy");
  });
});

describe("tucanijada-rs: one trusted egg", () => {
  test("the egg kept the day before is the last he tries, once, and is his alone", () => {
    for (const turn of [1, -1]) {
      const eggs = I.tried(turn);
      assert.equal(eggs.at(-1), I.TRUSTED);
      assert.equal(eggs.indexOf(I.TRUSTED), eggs.length - 1);
      assert.equal(new Set(eggs).size, eggs.length);
    }
    assert.equal(I.EGG_OF[I.HERO], I.TRUSTED);
    assert.equal(new Set(Object.values(I.EGG_OF)).size, Object.keys(I.WHO).length, "a dye for each player");
  });
  test("the trusted egg wins every grown-ups' bout, whichever side he stands on; then a child's bout, always won by the same egg", () => {
    const sides = new Set();
    for (const turn of [1, -1]) {
      const list = I.bouts(turn), last = list.pop();
      assert.ok(list.length >= 2);
      for (const b of list) assert.equal(b.win, I.HERO);
      assert.equal(new Set(list.map((b) => b.side)).size, 1, "the winner stays where he is");
      assert.equal(new Set(list.map((b) => b.lose)).size, list.length, "a new challenger each time");
      assert.deepEqual([last.win, last.lose], [I.CHILD, "boy"]);
      assert.equal(I.held(I.HERO, list[0].side).c, I.TRUSTED);
      sides.add(list[0].side);
    }
    assert.equal(sides.size, 2, "the sides take turns");
  });
  test("the shells in the bowl are of the eggs that lost", () => {
    const lost = [...new Set(I.bouts(1).map((b) => I.TC_DYE[I.EGG_OF[b.lose]]))].sort(), pal = I.ART.bowl.pal;
    const used = new Set(I.BOWL[0].join(""));
    assert.deepEqual(["E", "F", "G"].filter((c) => used.has(c)).map((c) => pal[c]).sort(), lost);
  });
});
