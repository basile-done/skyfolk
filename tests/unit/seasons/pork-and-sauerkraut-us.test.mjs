// New Year's pork and sauerkraut: 1 January alone; which sequence plays when
// and where; the weather's choices; sprite rules; the kitchen's places.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "pork-and-sauerkraut-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cold", temperature: 3, phase: "dawn", ...o });

describe("on the calendar", () => {
  test("2027 to 2031: 1 January alone, no lead-up and no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y - 1, 12, 31), null);
      assert.deepEqual(beat(y, 1, 1), [ID, "day", 0]);
      assert.equal(beat(y, 1, 2), null);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Pennsylvania"]);
    assert.deepEqual(S.cultures, ["usa"]);
  });
});

describe("the story", () => {
  test("the sequences of each part of the day, in turn", () => {
    const of = (phase) => [0, 1].map((t) => I.pkPlan(ctx({ phase }), t).scene);
    assert.deepEqual(of("night"), ["asleep", "asleep"]);
    assert.deepEqual(of("dawn"), ["forward", "forward"]);
    assert.deepEqual(of("morning"), ["barrel", "forward"]);
    assert.deepEqual(of("afternoon"), ["dinner", "shred"]);
    assert.deepEqual(of("dusk"), ["shred", "shred"]);
  });
  test("where: the kitchen from 260 px, two people from 200 to 260, the yard, the bottom without a card", () => {
    const at = (phase, w) => { const p = I.pkPlan(ctx({ phase }), 0, w); return [p.scene, p.where]; };
    assert.deepEqual(at("morning", 260), ["barrel", "kitchen"]);
    assert.deepEqual(at("morning", 259), ["barrel", "small"]);
    assert.deepEqual(at("dawn", 200), ["forward", "yard"]);
    for (const phase of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.deepEqual(at(phase, 0), ["forward", "bottom"]);
    assert.deepEqual([I.PLACE.small.boy, I.PLACE.small.mum], [null, null]);
    for (const [size, w] of Object.entries(I.KW)) assert.ok(I.PLACE[size].table[1] <= w - 2 && 2 * w <= (size === "small" ? 200 : 260), size);
  });
  test("the weather's choices", () => {
    const w = (o) => I.pkWeather(ctx(o));
    assert.ok(w({ family: "rain", condition: "rainy" }).rain);
    assert.ok(w({ family: "storm", condition: "lightning-rainy" }).storm && w({ family: "storm" }).rain);
    assert.ok(w({ condition: "windy" }).wind);
    assert.ok(w({ family: "snow", condition: "snowy" }).snow);
    assert.ok(w({ band: "freezing", temperature: -3 }).freezing);
    assert.ok(w({ family: "fog", condition: "fog" }).fog);
    assert.ok(w({ temperature: 25 }).hot && !w({ temperature: 24, band: "warm" }).hot);
  });
  test("the pig goes in front and leaves at the card's end, both on the card", () => {
    const L = I.pkLeg(10, 370, 100);
    assert.ok(L.x0 >= 10 + 18 && L.x1 <= 370 - 28 && L.x1 > L.x0);
  });
  test("sprites: frames of one size, every letter in the palette, painted lazily", () => {
    for (const [name, a] of Object.entries(I.PK_ART)) {
      const [f0] = a.frames;
      for (const f of a.frames) {
        assert.equal(f.length, f0.length, name);
        for (const r of f) { assert.equal(r.length, f0[0].length, name); for (const c of r) assert.ok(c === "." || a.pal[c], `${name}: ${c}`); }
      }
    }
    assert.equal(I.PIG.length, 15);
    assert.equal(I.HEN.length, 10);
  });
  test("the hen keeps her red comb in every pose, the stretched neck too, and under the snow", () => {
    for (const [i, f] of I.HEN.entries()) assert.ok(f.join("").split("R").length > 5, `frame ${i}`);
    for (const [i, f] of I.HEN_SNOW.entries()) { // the snow (one pixel out on each side) lies on no red pixel
      f.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") assert.notEqual((I.HEN[i][y - 1] || "")[x - 1], "R", `frame ${i}`); }));
      assert.ok(f.join("").includes("J") && !f.join("").includes("g"));
    }
  });
  test("the mother serves from between the children; at the shreds the boy sits beside the grandfather", () => {
    const d = I.placeOf("kitchen", "dinner"), s = I.placeOf("kitchen", "shred");
    assert.ok(d.mum - d.girl >= 15 && d.boy - d.mum >= 15 && d.pot === d.mum);
    for (const x of d.plates) assert.ok(Math.abs(x - d.mum) <= 30, `plate at ${x} within her spoon's reach`);
    assert.ok(s.gp < s.boy && s.boy < s.girl);
  });
  test("the bowls stand on free table: clear of the pot, of each other and of the sitters' hands", () => {
    for (const size of ["kitchen", "small"]) for (const scene of ["dinner", "shred"]) {
      const M = I.placeOf(size, scene), at = `${size} ${scene}`;
      assert.ok(M.sauce - M.mash >= 9 && M.sauce + 4 <= M.table[1], at);
      for (const b of [M.mash, M.sauce]) {
        assert.ok(Math.abs(M.pot - b) >= 12, at);
        for (const s of [M.gp, M.girl, M.boy].filter(Boolean)) assert.ok(Math.abs(s - b) >= 12, at);
      }
    }
  });
});
