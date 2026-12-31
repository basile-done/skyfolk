// Eid al-Fitr: 1 Shawwal by the calculated calendar, one day; which scene
// plays in which part of the day; the storm; the record; the figures' faces
// and sizes; no umbrella.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "eid-al-fitr-us";
const S = T.season(ID);
const I = S.internals;
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (k, more) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", phase: CELLS[k][0], rising: CELLS[k][1], ...more });
const days = (y) => {
  const out = [];
  for (let n = T.DAY.num(y, 1, 1); n < T.DAY.num(y + 1, 1, 1); n++) {
    const [b] = T.resolveAll(n, [S]);
    if (b) out.push([T.DAY.ymd(n)[1], T.DAY.ymd(n)[2], b.part]);
  }
  return out;
};

describe("Eid al-Fitr on the calendar", () => {
  test("the day of the calculated calendar, with no lead-up and no afterglow", () => {
    const want = { 2026: [[3, 20]], 2027: [[3, 9]], 2028: [[2, 26]], 2029: [[2, 14]], 2030: [[2, 4]], 2031: [[1, 24]], 2033: [[1, 3], [12, 23]], 2046: [[8, 4]] };
    for (const [y, list] of Object.entries(want)) assert.deepEqual(days(+y), list.map(([m, d]) => [m, d, "day"]), y);
  });
  test("the facts", () => {
    assert.deepEqual([S.name, S.since, S.version, S.parts.lead.days, S.parts.after.days], ["Eid al-Fitr", "0.3.4", 4, 0, 0]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Muslim communities nationwide"]);
  });
});

describe("which scene plays when", () => {
  test("by the part of the day", () => {
    const want = [["hangers"], ["dress"], ["breakfast", "visit"], ["visit", "fair"], ["visit"], ["cookies"]];
    want.forEach((list, k) => assert.deepEqual(I.plan(ctx(k)).list, list, `cell ${k}`));
  });
  test("two scenes take turns; the record counts the visits", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.plan(ctx(2), { n2: n }).now), ["breakfast", "visit", "breakfast", "visit"]);
    assert.deepEqual([0, 1].map((n) => I.plan(ctx(3), { n3: n }).now), ["visit", "fair"]);
    assert.equal(I.plan(ctx(3), { visits: 1 }).visits, 1);
  });
  test("no fair in a storm: the visit plays in its place", () => {
    assert.deepEqual(I.plan(ctx(3, { family: "storm" })).list, ["visit"]);
  });
  test("the cookies: a heap in the morning, half later, three at night", () => {
    assert.deepEqual([1, 2, 3, 4, 5].map((k) => I.plan(ctx(k)).cookies), ["heap", "heap", "half", "half", "three"]);
  });
  test("the weather", () => {
    const w = (family, band) => I.weatherOf({ family, condition: "x", band, phase: "morning" });
    assert.deepEqual([w("rain", "mild").cape, w("rain", "mild").coat], [true, false]);
    assert.deepEqual([w("snow", "cold").coat, w("snow", "cold").mitt], [true, false]);
    assert.deepEqual([w("snow", "freezing").mitt, w("snow", "freezing").breath], [true, true]);
    assert.equal(w("fog", "mild").lamp, true);
    assert.equal(w("clear", "mild").lamp, false);
    assert.equal(w("clear", "hot").hot, true);
  });
});

describe("the figures", () => {
  test("every body frame of every person has eyes and a mouth", () => {
    for (const who of ["mother", "grandma", "father", "fatherHot", "uncle", "uncleHot", "girl", "boy", "boyLong", "boyHalf", "boyPj", "man", "motherHot", "grandmaHot", "girlHot", "boyHot"]) {
      I.ART[who].frames.forEach((f, i) => {
        const all = f.join("");
        assert.ok(all.includes("k") && all.includes("m"), `${who} frame ${i}`);
      });
    }
  });
  test("in heat the children's sleeves are short and the women's cloth is lighter", () => {
    for (const who of ["mother", "grandma", "girl", "boy"]) assert.notDeepEqual(I.ART[`${who}Hot`].frames[I.F.stand], I.ART[who].frames[I.F.stand], who);
  });
  test("the lamp burns low with a warm glass; a bite makes the cookie smaller", () => {
    const [off, lit, low] = I.ART.lamp.frames.map((f) => f.join(""));
    assert.ok(low !== off && low !== lit && low.includes("H"));
    const [whole, half, bitten] = I.ART.cookie.frames.map((f) => f.join("").replaceAll(".", "").length);
    assert.ok(bitten < half && half < whole, `${whole} ${half} ${bitten}`);
  });
  test("children are smaller than the adults", () => {
    const h = (w) => I.CAST[w].H;
    assert.ok(h("boy") < h("girl") && h("girl") < h("mother") && h("mother") <= h("father"));
  });
  test("the stage: cards of 200 px and more", () => {
    assert.deepEqual([I.NEED.edge, I.NEED.room], [200, 260]);
  });
});
