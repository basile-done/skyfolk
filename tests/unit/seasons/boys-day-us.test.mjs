// Boys' Day: 5 May only; which scene plays in which part of the day, the
// weather's choices, what a card of a given size takes, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "boys-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 23, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Boys' Day on the calendar", () => {
  test("2027 to 2031: 5 May alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 5, 4), null);
      assert.deepEqual(beat(y, 5, 5), [ID, "day", 0]);
      assert.equal(beat(y, 5, 6), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version, S.region], ["Boys' Day", "0.3.4", 2, ["Hawaii"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("measure, basket, raise, swim and leaf in turn, swim, lantern", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["measure"], ["basket"], ["raise"], ["swim", "leaf"], ["swim"], ["lantern"]]);
  });
  test("the weather: the carp and what everybody wears", () => {
    const l = (o) => { const x = I.looks(ctx(o)); return [x.carp, x.variant]; };
    assert.deepEqual(l({}), ["swim", "plain"]);
    assert.deepEqual(l({ family: "rain", condition: "rainy" }), ["rain", "rain"]);
    assert.deepEqual(l({ family: "storm", condition: "lightning-rainy" }), ["jerk", "wind"]);
    assert.deepEqual(l({ condition: "windy" }), ["straight", "wind"]);
    assert.deepEqual(l({ family: "snow", condition: "snowy" }), ["swim", "snow"]);
    assert.deepEqual(l({ family: "snow", condition: "snowy", band: "freezing", temperature: -2 }), ["swim", "frost"]);
    assert.deepEqual(l({ family: "fog", condition: "fog" }), ["stir", "plain"]);
    assert.deepEqual(l({ band: "hot", temperature: 30 }), ["swim", "hot"]);
    for (const v of ["rain", "wind", "snow", "frost", "hot"]) assert.ok(I.VARIANTS[v], v);
  });
  test("the stage: four persons on a wide card with room, three on a narrower one with two carp and a boy, else none", () => {
    assert.deepEqual([I.layout(374, 300).persons, I.layout(374, 300).carp, I.layout(374, 300).boys], [4, 3, 2]);
    assert.equal(I.layout(374, 170).persons, 3);
    assert.deepEqual([I.layout(230, 300).persons, I.layout(230, 300).carp, I.layout(230, 300).boys], [3, 2, 1]);
    assert.equal(I.layout(190, 300), null);
    assert.equal(I.layout(374, 120), null);
    assert.equal(I.layout(360, 300).foot, 120);
  });
});

describe("the pictures", () => {
  test("the largest carp is the black one; the smallest is as long as the small boy is tall", () => {
    const [black, red, blue] = I.CARP;
    assert.ok(black.L > red.L && red.L > blue.L);
    const b = I.bones("kid", "stand"), height = 26 - b.head[1] + 1;
    assert.ok(Math.abs(height - blue.L) <= 2, `${height} ${blue.L}`);
    assert.ok(black.L === 2 * 23, "two persons");
  });
  test("every frame of a carp has the same whole eye", () => {
    const eyes = [[".nnn.", "nkknn", "nkknn", "nnnnn", ".nnn."], [".nn.", "nkkn", "nkkn", ".nn."], ["nnn", "nkn", "nnn"]];
    ["carpBlack", "carpRed", "carpBlue"].forEach((name, i) => S.art[name].frames.forEach((rows, f) => {
      const eye = eyes[i], at = (x, y) => eye.every((r, j) => [...r].every((ch, k) => ch === "." || rows[y + j]?.[x + k] === ch));
      assert.ok(rows.some((r, y) => [...r].some((_, x) => at(x, y))), `${name} ${f}`);
    }));
  });
  test("hanging carp keep apart: the black one's tail ends above the blue one's mouth", () => {
    for (const len of [92, 69]) assert.ok(I.MOUTHS[len][0] - I.CARP[0].L >= I.MOUTHS[len][2] - 3);
  });
  test("on the slanting pole a carp hangs where there is room, else lies along the ground", () => {
    assert.equal(I.hangPose(0, 80), "hang");
    assert.match(I.hangPose(0, 20), /^b\d$/);
  });
  test("every pose of everybody has eyes and a mouth, seen from the front", () => {
    for (const [who, frames] of Object.entries(I.PEOPLE.plain)) frames.forEach((rows, i) => {
      const all = rows.join("");
      assert.ok(/[kA]/.test(all), `${who} ${i} eyes`);
      assert.ok(all.includes("q"), `${who} ${i} mouth`);
    });
  });
  test("hot: bare feet; cold: nobody in shorts", () => {
    const stand = I.IDX.stand;
    assert.ok(I.PEOPLE.plain.kid[stand].join("").includes("J"));
    assert.ok(!I.PEOPLE.hot.kid[stand].join("").includes("J"));
    assert.ok(I.PEOPLE.snow.kid[stand].join("").includes("Q"));
  });
  test("the rice cake: wrapped, half open with a flap to one side, open on a leaf three times its width; the cake keeps its place", () => {
    const [closed, half, open] = I.CAKES, cols = (f, re) => f.flatMap((r) => [...r].map((c, x) => (re.test(c) ? x : -1)).filter((x) => x >= 0));
    const width = (f, re) => Math.max(...cols(f, re)) - Math.min(...cols(f, re)) + 1;
    for (const f of [closed, half, open]) assert.deepEqual([Math.min(...cols(f, /n/)), Math.max(...cols(f, /n/))], [7, 10]);
    assert.equal(width(closed, /[^.]/), 4);
    assert.ok(Math.max(...cols(half, /G/)) > 10 && Math.min(...cols(half, /[^.]/)) === 7, "a flap on one side only");
    assert.ok(width(open, /[GFE]/) >= 8 && width(open, /[GFE]/) >= 2 * width(open, /n/));
  });
  test("no weapon, doll or flag among the things, no umbrella place", () => {
    for (const n of Object.keys(S.art)) assert.doesNotMatch(n, /sword|bow|doll|flag|helmet|umbrella/i);
  });
});
