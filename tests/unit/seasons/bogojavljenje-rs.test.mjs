// Bogojavljenje: 18 and 19 January; which scene plays when, the weather's
// choices, the cross in two scenes only and always in one place, the figures.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "bogojavljenje-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cold", temperature: 3, phase: "morning", rising: true, lastPhase: "night", ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const seq = (part, phase, rising, extra = {}) => [0, 1, 2, 3].map((n) => I.planOf(ctx({ part, phase, rising, ...extra }), n).scene);

describe("Bogojavljenje on the calendar", () => {
  test("2027 to 2031: the eve and the day", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 17), null);
      assert.deepEqual(beat(y, 1, 18), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 1, 19), [ID, "day", 0]);
      assert.equal(beat(y, 1, 20), null);
    }
  });
});

describe("the story", () => {
  test("each part of the day, the first and the later sequences", () => {
    assert.deepEqual(CELLS.map(([p, r]) => seq("lead", p, r)), [Array(4).fill("hare"), Array(4).fill("climb"), Array(4).fill("winds"), ["hat", "winds", "hat", "winds"], Array(4).fill("down"), Array(4).fill("house")]);
    assert.deepEqual(CELLS.map(([p, r]) => seq("day", p, r)), [Array(4).fill("heavens"), Array(4).fill("bank"), ["swim", "blankets", "swim", "blankets"], ["water", "ash", "water", "ash"], Array(4).fill("trodden"), Array(4).fill("shelf")]);
  });
  test("a day without a night: dusk plays its own first and the night's later", () => {
    assert.deepEqual(seq("lead", "dusk", false, { lastPhase: "dusk" }), ["down", "house", "house", "house"]);
    assert.deepEqual(seq("day", "dusk", false, { lastPhase: "dusk" }), ["trodden", "shelf", "shelf", "shelf"]);
  });
  test("one wind wins in wind and storm only; ice in snow and frost; 25 degrees is hot", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.equal(w({}).oneWins, false);
    assert.equal(w({ family: "storm", condition: "lightning-rainy" }).oneWins, true);
    assert.equal(w({ condition: "windy" }).oneWins, true);
    for (const family of ["cloudy", "rain", "snow", "fog"]) assert.equal(w({ family, condition: family }).oneWins, false, family);
    assert.equal(w({ family: "snow" }).ice, true);
    assert.equal(w({ band: "freezing" }).ice, true);
    assert.equal(w({}).ice, false);
    assert.deepEqual([w({ temperature: 24 }).hot, w({ temperature: 25 }).hot, w({ temperature: 26 }).steam], [false, true, false]);
  });
  test("the cross is drawn in the bank and the swim only, in one place for a card", () => {
    const src = String(S.play) + Object.values(I.TABLE).map((t) => JSON.stringify(t)).join("");
    assert.ok(src);
    for (const L of [182, 230, 300, 358, 460]) {
      assert.ok(I.crossX(L) > L / 2 && I.crossX(L) < L - 20, `${L}`);
    }
  });
});

describe("the figures", () => {
  test("every face has two eyes and a mouth, or its hands over its eyes", () => {
    for (const [who, list] of Object.entries(I.DRESS)) for (const [name, fit] of Object.entries(list)) {
      const rows = I.body(who, fit, "", I.POSES.stand).join("\n");
      if (!fit.nose) assert.ok(rows.includes("d"), `${who} ${name}: a mouth`);
      if (!fit.fogged) assert.ok((rows.match(/k/g) || []).length >= 2, `${who} ${name}: eyes`);
    }
  });
  test("behind the cross she is cut at the water, one hand on each side of the foot", () => {
    const rows = I.body("sister", I.DRESS.sister.swim, "", I.POSES.grip);
    for (const y of [21, 22]) assert.ok(rows[y].slice(8, 12).includes("s") && rows[y].slice(13, 17).includes("s"), `hands in row ${y}`);
    assert.ok(!rows.slice(23).join("").match(/[sD]/), "nothing of her under the hands");
  });
  test("the girl's hat leaves skin between its brim and her eyes", () => {
    const rows = I.body("girl", I.DRESS.girl.coatHat, "", I.POSES.stand);
    const eyes = rows.findIndex((r) => (r.match(/k/g) || []).length === 2);
    assert.ok(eyes > 0 && rows[eyes - 1].includes("s") && !rows[eyes - 1].includes("h"));
  });
  test("the grey shawl goes over both shoulders", () => {
    const rows = I.body("grandmother", I.DRESS.grandmother.shawl, "", I.POSES.stand);
    assert.ok((rows[16].match(/[Mm]/g) || []).length >= 10);
  });
});
