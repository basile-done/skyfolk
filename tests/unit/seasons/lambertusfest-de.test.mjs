// Lambertusfest: 17 September at dusk and after; which sequence plays when (the caller and the farmer once for
// each date's record); the weather; the layouts and the ring; and the sprite rules (six lanterns, no saint).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "lambertusfest-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", temperature: 14, phase: "dusk", rising: false, dark: false, ...extra });
const night = (o) => ctx({ phase: "night", condition: "clear-night", ...o });

describe("Lambertusfest on the calendar", () => {
  test("2027 to 2031: 17 September alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 9, 16), null);
      assert.deepEqual(beat(y, 9, 17), [ID, "day", 0]);
      assert.equal(beat(y, 9, 18), null);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 9, 17]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.deepEqual(S.aka, ["Lambertussingen", "Käskenspiel"]);
  });
});

describe("which sequence plays", () => {
  test("the small hours stand ready; dusk and night alone otherwise", () => {
    const cells = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
    assert.deepEqual(cells.map(([phase, rising]) => I.plan(ctx({ phase, rising })).play), ["ready", "none", "none", "none", "call", "farmer"]);
  });
  test("the caller and the farmer come once for each record", () => {
    assert.equal(I.plan(ctx(), {}).play, "call");
    assert.equal(I.plan(ctx(), { called: true }).play, "ring");
    assert.equal(I.plan(night(), { called: true }).play, "farmer");
    assert.equal(I.plan(night(), { farmer: true }).play, "ring");
    assert.equal(I.plan(night(), { farmer: true }).buerStands, true);
    assert.equal(I.plan(ctx(), {}).buerStands, false);
  });
  test("lanterns: four at dusk until they were seen hung, six after and at night, none in the small hours", () => {
    assert.equal(I.plan(ctx(), {}).lanterns, 4);
    assert.equal(I.plan(ctx(), { hung: true }).lanterns, 6);
    assert.equal(I.plan(night(), {}).lanterns, 6);
    assert.equal(I.plan(night({ rising: true }), {}).lanterns, 0);
  });
  test("weather and temperature, and no umbrella anywhere", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) assert.equal(I.plan(ctx({ family })).umbrella, null);
    const rain = I.plan(ctx({ family: "rain", condition: "rainy" }));
    assert.ok(rain.hoods && rain.lanternCaps && !rain.lean);
    const storm = I.plan(ctx({ family: "storm", condition: "lightning-rainy" }));
    assert.ok(storm.hoods && storm.lean && storm.tight && storm.quick && storm.sway);
    const wind = I.plan(ctx({ family: "cloudy", condition: "windy" }));
    assert.ok(wind.lean && wind.sway && !wind.quick);
    assert.ok(I.plan(ctx({ family: "snow", condition: "snowy" })).snow);
    assert.ok(I.plan(ctx({ band: "freezing", temperature: -8 })).cold);
    assert.ok(I.plan(ctx({ family: "fog", condition: "fog" })).fog);
    assert.ok(I.plan(ctx({ temperature: 22 })).warm && !I.plan(ctx({ temperature: 21 })).warm);
  });
});

describe("the ring and the pictures", () => {
  test("six children on a wide card, four on a narrow one, none on another's spot", () => {
    assert.equal(I.layout(false).n, 6);
    assert.equal(I.layout(true).n, 4);
    for (const narrow of [false, true]) {
      const L = I.layout(narrow, 400);
      for (let turn = 0; turn <= 60; turn += 5) {
        const at = L.base.map((a) => I.ringAt(L, a + turn));
        at.forEach((p, i) => at.slice(i + 1).forEach((q) => assert.ok(Math.hypot(p.x - q.x, p.y - q.y) >= 15, `${narrow} ${turn}`)));
      }
    }
  });
  test("the bow: half on each side of the pyramid, and the ground in front free for the farmer", () => {
    for (const narrow of [false, true]) {
      const L = I.layout(narrow);
      assert.equal(L.W, narrow ? 170 : 230);
      assert.equal(L.bow.length, L.n);
      assert.deepEqual(L.halves.map((h) => h.length), [L.n / 2, L.n / 2]);
      assert.deepEqual(L.give.slice().sort(), L.bow.map((p, i) => i));
      for (const [k, half] of L.halves.entries()) {
        const x = half.map((i) => L.bow[i][0]);
        x.forEach((v) => assert.ok(Math.sign(v) === (k ? 1 : -1) && Math.abs(v) + 12 <= L.W / 2));
        x.slice(1).forEach((v, i) => assert.ok(v - x[i] >= 20, `${x}`));
      }
      // the farmer (16 from his middle) with the basket on his back (26) stays clear of the nearest child
      const nearest = Math.min(...L.bow.map(([x]) => Math.abs(x)));
      assert.ok(L.pace + 26 <= nearest - 10, `${L.pace} ${nearest}`);
    }
  });
  test("six lantern places, the two carried ones lowest and outermost", () => {
    assert.equal(I.HOOKS.length, 6);
    assert.deepEqual(I.HOOKS.slice(4).map(([x, y]) => [Math.abs(x), y]), [[16, -41], [16, -41]]);
  });
  test("no two lanterns touch, and a rain cap is no wider than its lantern", () => {
    const rows = I.ART.lantern0.frames[0], w = 2 * (rows[0].length + 2), h = 2 * (rows.length + 2);
    I.HOOKS.forEach(([x, y], i) => I.HOOKS.slice(i + 1).forEach(([u, v]) => assert.ok(Math.abs(x - u) >= w + 2 || Math.abs(y - v) >= h + 2, `${x},${y} ${u},${v}`)));
    assert.ok(I.ART.lanternCap.frames[0][0].length <= rows[0].length + 2);
  });
  test("the pyramid is taller than a child, one and a half times or more", () => {
    assert.ok(I.ART.pyramid.frames[0].length >= 1.5 * I.ART.kid0.frames[0].length);
  });
  test("six lanterns of six colours, and no saint", () => {
    const colours = new Set([0, 1, 2, 3, 4, 5].map((i) => I.ART[`lantern${i}`].frames[0].join("")));
    assert.equal(colours.size, 6);
    assert.ok(!Object.keys(I.ART).some((n) => /bishop|mitre|staff|saint|umbrella/i.test(n)));
  });
});
