// festzug-muenchen-de: the two days on the calendar; a scene for every time
// of day on each; what the date has seen; who walks and in what order; the
// standing groups apart from each other and facing the free side.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "festzug-muenchen-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (c, extra, st) => I.plan(ctx({ phase: CELLS[c][0], rising: CELLS[c][1], ...extra }), st);

describe("Münchner Festzug on the calendar", () => {
  test("2027 to 2031: the Saturday after 15 September and the Sunday, nothing around them", () => {
    for (const [y, d] of [[2027, 18], [2028, 16], [2029, 22], [2030, 21], [2031, 20]]) {
      assert.deepEqual(beat(y, 9, d), [ID, "day", 0], `${y} Saturday`);
      assert.deepEqual(beat(y, 9, d + 1), [ID, "day", 1], `${y} Sunday`);
      assert.equal(beat(y, 9, d - 1), null, `${y} Friday`);
      assert.equal(beat(y, 9, d + 2), null, `${y} Monday`);
    }
  });
  test("the facts: Germany, Bavaria, 0.3.3, no lead-up or afterglow, no other names", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.equal(S.since, "0.3.3");
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.ok(!S.aka || !S.aka.length);
  });
});

describe("the story", () => {
  test("a scene of its own for every time of day, on both days", () => {
    assert.deepEqual(CELLS.map((_, c) => at(c).scene), ["asleep", "dress", "einzug", "homeward", "unharness", "stable"]);
    assert.deepEqual(CELLS.map((_, c) => at(c, { dayIndex: 1 }).scene), ["brushing", "gather", "column", "flags", "goinghome", "lights"]);
  });
  test("the garland is on from the morning, and at dawn once it has been hung", () => {
    assert.equal(at(1).decked, false);
    assert.equal(at(1, {}, { decked: true }).decked, true);
    for (let c = 2; c < 6; c++) assert.equal(at(c).decked, true, `cell ${c}`);
  });
  test("hay and the collar at the stable stay out once the date has seen them", () => {
    assert.equal(at(5).hay, false);
    assert.equal(at(5).collar, false);
    assert.equal(at(5, {}, { hay: true }).hay, true);
    assert.equal(at(5, {}, { collar: true }).collar, true);
  });
  test("who has left the dusk group stays away in the next window, on each day", () => {
    assert.deepEqual(at(4).gone, []);
    const st = { gone: { unharness: ["man", "horse"], goinghome: ["horn"] } };
    assert.deepEqual(at(4, {}, st).gone, ["man", "horse"]);
    assert.deepEqual(at(4, { dayIndex: 1 }, st).gone, ["horn"]);
    assert.deepEqual(at(5, {}, st).gone, [], "the evening's group is whole");
  });
  test("the wheel is lit in the dark hours and never turns faster than in fair weather", () => {
    assert.deepEqual(CELLS.map((_, c) => at(c).lit), [true, true, false, false, true, true]);
    for (const family of ["rain", "storm", "snow", "fog", "exceptional"]) assert.ok(at(2, { family }).turn >= at(2).turn, family);
  });
  test("the Kindl leads Saturday's parade; two teams on a desktop, one on a phone; in turn the carriage", () => {
    assert.deepEqual(I.walkers("einzug", false, 0), ["kindl", "pair", "pair", "wagon"]);
    assert.deepEqual(I.walkers("einzug", true, 0), ["kindl", "pair", "wagon"]);
    for (const phone of [false, true]) assert.deepEqual(I.walkers("einzug", phone, 1).slice(0, 2), ["horse", "carriage"], "a horse pulls the flower carriage");
    assert.ok(!I.walkers("homeward", false, 0).includes("kindl"));
    assert.equal(I.walkers("column", false, 0).at(-1), "thrower", "the flag thrower last: nobody behind the flag");
  });
  test("the horse lines roll along one card whole: on a 384 px desktop card and a 374 px phone card", () => {
    const sp = Object.fromEntries(Object.entries(I.ART).map(([k, a]) => [k, { w: (a.frames[0][0].length + 2) * 2 }]));
    for (const [phone, card] of [[false, 384], [true, 374]]) {
      for (const scene of ["einzug", "homeward"]) for (const n of [0, 1]) {
        const kinds = I.walkers(scene, phone, n);
        if (!I.rolls(kinds)) continue;
        const L = I.lineOf(sp, kinds);
        assert.ok(card - 12 - L.span >= I.ROLL_ROOM, `${scene} ${n} phone ${phone}: ${L.span} px`);
        L.backs.forEach((b, i) => { if (i) assert.ok(b > L.backs[i - 1], "one behind another"); });
      }
    }
    assert.ok(I.rolls(["kindl", "pair", "wagon"]) && I.rolls(["horse", "carriage"]) && !I.rolls(["man", "woman"]));
  });
  test("the raised flag's pole is in the raised hand, the held one's in the other hand", () => {
    const pole = (at) => at[0] + (13 + 1) * 2; // the pole: the flag's column 13, painted at scale 2 inside its outline
    const up = I.ART.thrower.frames[6], stand = I.ART.thrower.frames[3];
    const col = (x) => x / 2 - 1;
    assert.ok(/[sS]/.test(up[0][col(pole(I.RAISED_AT))]), "the raised hand");
    assert.ok(/[sS]/.test(stand[9][col(pole(I.FLAG_AT))]), "the back hand");
  });
  test("the big wheel is scenery: smaller than a pair of horses", () => {
    const tall = (k) => I.ART[k].frames[0].length, wide = (k) => I.ART[k].frames[0][0].length;
    assert.ok(tall("wheel") < tall("pair") && wide("wheel") < wide("pair"), `${wide("wheel")} × ${tall("wheel")}`);
    assert.ok((tall("wheel") + 2) * 2 <= 48, "at most 48 px tall");
  });
  test("in the warmth every standing group with a horse has a bucket, away from the horse's head", () => {
    for (const [scene, items] of Object.entries(I.GROUPS)) {
      const keys = items.map((g) => g[1]), h = keys.findIndex((k) => k === "horse" || k === "pair");
      if (h < 0) continue;
      const b = keys.indexOf("bucket");
      assert.ok(b >= 0 && b < h, `${scene}: the bucket behind the horse, not at its mouth`);
    }
  });
  test("every hour has someone to walk along the bottom, and everybody is grown up", () => {
    for (const scene of I.SCENES.flat()) assert.ok(I.walkers(scene, true, 0).length, scene);
    assert.ok(!Object.keys(I.ART).some((k) => /child|kid/.test(k)));
    for (const k of Object.keys(I.WHO)) assert.equal(I.ART[k].frames[0].length, 18, `${k} is a grown figure`);
  });
  test("the pieces of a standing group do not overlap, and it faces the side with room", () => {
    // each sprite at its painted size: scale 2, one art pixel of outline round it
    const sp = Object.fromEntries(Object.entries(I.ART).map(([k, a]) => [k, { w: (a.frames[0][0].length + 2) * 2, h: (a.frames[0].length + 2) * 2 }]));
    for (const scene of I.SCENES.flat()) {
      const L = I.layout(sp, scene);
      L.items.forEach((it, i) => { if (i) assert.ok(it.x >= L.items[i - 1].x + L.items[i - 1].w - 4, `${scene}: ${it.k}`); });
      assert.ok(L.w <= 260, `${scene}: ${L.w} px fits a phone's card`);
    }
    assert.equal(I.facesRight(10, 100, 0, 400, -1), true, "at the left end");
    assert.equal(I.facesRight(290, 100, 0, 400, 1), false, "at the right end");
    assert.equal(I.facesRight(150, 100, 0, 400, 1), true, "in the middle: the way of the next walk");
    assert.equal(I.facesRight(150, 100, 0, 400, -1), false);
  });
});
