// Udatul: Orthodox Easter Monday only; which sequence plays at which time of
// day and in which turn; the weather's part in the plan; the stage on a card;
// the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "udatul-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 16, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const run = (o, st, n) => { const out = []; let turn = 0; for (let i = 0; i < n; i++) { const p = I.planOf(ctx(o), st, turn); out.push(p); turn = p.next; } return out; };

describe("Udatul on the calendar", () => {
  test("2027 to 2031: Orthodox Easter Monday alone", () => {
    for (const [y, m, d] of [[2027, 5, 3], [2028, 4, 17], [2029, 4, 9], [2030, 4, 29], [2031, 4, 14]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures], ["Udatul", "0.3.7", ["Transilvania"], ["romania"]]);
    assert.deepEqual(S.aka, ["Stropitul", "Strochitul"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.version, undefined);
  });
});

describe("the story", () => {
  test("the table of the day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising })).join(" ")), ["sill", "ready", "gardener", "gardener lad well", "bag", "sill"]);
  });
  test("the afternoon goes round: the boy at the second house, the lad, the well", () => {
    const p = run({ phase: "afternoon", rising: false }, {}, 4);
    assert.deepEqual(p.map((x) => x.scene), ["gardener", "lad", "well", "gardener"]);
    assert.equal(p[0].house, "B");
    assert.equal(run({}, {}, 2)[1].house, "A");
  });
  test("the bag is flat until he has had an egg, and the flower lies on the sill after the lad or at night", () => {
    assert.equal(I.planOf(ctx(), {}).full, false);
    assert.equal(I.planOf(ctx(), { bagged: true }).full, true);
    assert.equal(I.planOf(ctx({ phase: "dusk", rising: false })).full, true);
    assert.equal(I.planOf(ctx({ phase: "dawn" })).full, false);
    assert.equal(I.planOf(ctx({ phase: "afternoon", rising: false }), {}).bloom, false);
    assert.equal(I.planOf(ctx({ phase: "afternoon", rising: false }), { bloom: true }).bloom, true);
    assert.equal(I.planOf(ctx({ phase: "night", rising: false }), {}).bloom, true);
  });
  test("the walk along the bottom: by day he meets the girl, at dawn and dusk he counts, in the dark a cat", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).walk), ["cat", "count", "meet", "meet", "count", "cat"]);
  });
  test("weather and temperature", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ family: "rain", condition: "rainy" }).rain, true);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(p({ family: "snow", condition: "snowy", band: "freezing", temperature: -3 }).inside, true);
    assert.equal(p({ band: "freezing", temperature: -9 }).inside, true);
    assert.equal(p({}).inside, false);
    assert.equal(p({ temperature: 27 }).hot, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({ condition: "windy" }).windy, true);
  });
});

describe("the stage", () => {
  test("two forms of a house, and none on a narrow card", () => {
    assert.deepEqual([159, 160, 219, 220].map(I.stageOn), [null, "small", "small", "full"]);
  });
});

describe("the sprites", () => {
  const filled = (f) => f.join("").replace(/\./g, "").length;
  test("every sheet's frames are one size and none is empty", () => {
    for (const [name, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.deepEqual([f.length, f[0].length], [a.frames[0].length, a.frames[0][0].length], name);
      assert.ok(filled(f) > 0, name);
    }
  });
  test("the boy's rain coat covers more of him than his waistcoat, and no sheet is an umbrella", () => {
    assert.ok(filled(I.ART.boyWet.frames[I.BI.stand]) > filled(I.ART.boy.frames[I.BI.stand]));
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k)));
  });
  test("no snow is drawn on anybody", () => {
    assert.ok(!Object.keys(I.ART).some((k) => /snow/i.test(k)));
  });
  test("her egg is in her hand until she passes it over", () => {
    for (const k of ["hold", "laugh", "dip", "bow", "bowWet", "palmEgg"]) assert.ok(I.WIN_POSE[k].back, k);
    for (const k of ["pass", "egg", "egdown"]) assert.ok(I.WIN_POSE[k].egg, k);
  });
  test("five eggs and three coins on the doorstep, apart from each other", () => {
    assert.deepEqual([I.EGG_AT.length, I.COIN_AT.length], [5, 3]);
    assert.ok(I.EGG_AT.every((x, i) => !i || x - I.EGG_AT[i - 1] >= 5));
    assert.ok(I.COIN_AT.every((x, i) => !i || x - I.COIN_AT[i - 1] >= 6));
  });
});
