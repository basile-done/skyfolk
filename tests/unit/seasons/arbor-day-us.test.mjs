// Arbor Day: the last Friday in April alone; which sequences play in which
// part of the day; what the weather changes; the places; the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "arbor-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 14, phase: "morning", rising: true, ...extra });

describe("Arbor Day on the calendar", () => {
  test("2027 to 2031: the last Friday in April alone", () => {
    for (const [y, d] of [[2027, 30], [2028, 28], [2029, 27], [2030, 26], [2031, 25]]) {
      assert.equal(beat(y, 4, d - 1), null);
      assert.deepEqual(beat(y, 4, d), [ID, "day", 0]);
      assert.equal(beat(y, 4, d + 1), null);
    }
  });
  test("one day, nationwide, no lead-up and no afterglow", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["nationwide"]);
  });
});

describe("the story", () => {
  test("the sequences of each part of the day", () => {
    const cells = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
    assert.deepEqual(cells.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["wait"], ["wait"], ["carry", "plant"], ["read", "seedlings"], ["home"], ["nest"]]);
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(ctx(), n).scene), ["carry", "plant", "carry"]);
  });
  test("the tree is planted from the afternoon on; the seedlings given are remembered", () => {
    assert.equal(I.planOf(ctx(), 1).planted, false);
    assert.equal(I.planOf(ctx({ phase: "dawn" })).planted, false);
    assert.equal(I.planOf(ctx({ phase: "afternoon", rising: false })).planted, true);
    assert.equal(I.planOf(ctx({ phase: "afternoon", rising: false }), 1).again, false);
    assert.equal(I.planOf(ctx({ phase: "afternoon", rising: false }), 1, { given: true }).again, true);
  });
  test("weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).rain, p({ family: "storm", condition: "lightning-rainy" }).storm], [true, true]);
    assert.equal(p({ condition: "windy" }).wind, 1);
    assert.equal(p({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(p({ band: "freezing", temperature: -3 }).freeze, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(p({ temperature: 24, band: "warm" }).hot, false);
    assert.equal(p({ temperature: 25, band: "warm" }).hot, true);
    assert.equal(p({ temperature: 27, family: "rain", condition: "rainy" }).hot, false);
  });
  test("narrow cards: the teacher and two children", () => {
    assert.equal(I.stageOf(358).all, true);
    assert.equal(I.stageOf(260).all, true);
    assert.equal(I.stageOf(230).all, false);
    assert.ok(I.stageOf(230).s < 1 && I.stageOf(400).s === 1);
  });
});

describe("the pictures", () => {
  const height = (rows) => rows.length - rows.findIndex((r) => /[^.]/.test(r));
  test("the spade is taller than the smallest child and the girl with the bow", () => {
    const spade = I.ART.spade.frames[0].length;
    for (const who of ["small", "bow"]) assert.ok(spade > height(I.figure(who, "stand").rows) - 1, who);
  });
  test("the sapling is about as tall as the smallest child", () => {
    const tree = height(I.ART.tree.frames[I.FACES.indexOf("idle")]), kid = height(I.figure("small", "stand").rows);
    assert.ok(Math.abs(tree - kid) <= 3, `${tree} ${kid}`);
  });
  test("the sapling keeps a ball of earth when the cloth is off", () => {
    const rows = I.ART.ballBare.frames[0].slice(-6).join("");
    assert.match(rows, /E/);
    assert.doesNotMatch(rows, /C/);
  });
  test("the eyes shut in steps: half shut shows the lower half of the eye", () => {
    const eyes = (face) => { const rows = I.ART.tree.frames[I.FACES.indexOf(face)]; return [/n/, /k/].map((ch) => rows.filter((r) => ch.test(r)).length); };
    const [open, half, shut] = ["idle", "half", "shut"].map(eyes);
    assert.ok(half[0] > 0 && half[0] < open[0] && half[1] > 0, `${open} ${half}`);
    assert.deepEqual(shut, [0, 0]);
  });
  test("every place the bird stands is on its twig; in a storm close at the stem", () => {
    for (const [set, art] of [["calm", "twig"], ["storm", "twigShort"]]) {
      const w = I.ART[art].frames[0][0].length * 2;
      for (const t of Object.values(I.TWIGS[set])) assert.ok(t.feet > t.l && t.feet < t.l + w, `${set} ${t.feet}`);
    }
    for (const t of Object.values(I.TWIGS.storm)) assert.ok(Math.abs(t.feet) <= 14);
  });
  test("in wind the crown leans well over, to one side", () => {
    const first = (rows) => { const y = rows.findIndex((r) => /[^.]/.test(r)); return rows[y].search(/[^.]/); };
    assert.ok(first(I.ART.treeWind.frames[0]) - first(I.ART.tree.frames[0]) >= 5);
  });
  test("every figure in every pose has its hands, eyes and feet on the bottom row", () => {
    for (const who of Object.keys(I.PEOPLE)) {
      for (const name of Object.keys(I.FRAMES)) {
        const f = I.figure(who, name);
        assert.match(f.rows[f.rows.length - 1], /a/, `${who} ${name}: a boot on the ground`);
        assert.equal(f.hands.length, 2);
      }
    }
  });
});
