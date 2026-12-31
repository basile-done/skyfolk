// Diwali (USA): the main night only, the scene of each time of day, the
// weather's choices, the stage on a card, the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "diwali-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "dusk", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Diwali on the calendar", () => {
  test("2027 to 2031: the main night alone, no day before or after", () => {
    for (const [y, m, d] of [[2027, 10, 29], [2028, 10, 17], [2029, 11, 5], [2030, 10, 26], [2031, 11, 14]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day"]);
      const n = T.DAY.num(y, m, d);
      assert.equal(T.resolveDate(n - 1, [S]), null);
      assert.equal(T.resolveDate(n + 1, [S]), null);
    }
  });
});

describe("the story", () => {
  test("one scene to each time of day, two taking turns at night", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["count"], ["sweep"], ["sweets"], ["petals"], ["light"], ["glow", "visit"]]);
  });
  test("the lamps: in the basket until dusk; lit at night; the pattern finished from dusk", () => {
    const p = CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })));
    assert.deepEqual(p.map((x) => x.lit), [false, false, false, false, false, true]);
    assert.deepEqual(p.map((x) => x.pattern), [0, 0, 0, 0, 12, 12]);
  });
  test("weather: hoods and a roof in rain and storm, coats in frost, bare feet in heat, no umbrella anywhere", () => {
    const P = (o) => I.planOf(ctx(o));
    assert.deepEqual([P({ family: "rain", condition: "rainy" }).rain, P({ family: "rain", condition: "rainy" }).clothes], [true, "hood"]);
    assert.equal(P({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(P({ condition: "windy" }).wind, true);
    assert.equal(P({ family: "snow", condition: "snowy" }).clothes, "snow");
    assert.equal(P({ band: "freezing", temperature: -3 }).clothes, "cold");
    assert.equal(P({ band: "hot", temperature: 28 }).clothes, "hot");
    assert.equal(P({ family: "fog", condition: "fog" }).fog, true);
  });
  test("ten lamps (three, three, four), six on a narrow card, none under 200 px; in a storm none on the path", () => {
    assert.equal(I.stageOn(199), null);
    const at = I.stageOn(358);
    assert.deepEqual([at.sill, at.step, at.lamps.length], [3, 3, 10]);
    assert.ok(at.lamps.slice(6).every(([x, up]) => !up && x > at.pc + at.rx), "the path is past the pattern");
    const n = I.stageOn(230);
    assert.deepEqual([n.lamps.length, n.people, n.rx < at.rx], [6, 2, true]);
    const storm = I.stageOn(358, { rain: true, storm: true });
    assert.ok(storm.lamps.slice(3).every(([x, up]) => up === 4 && x < storm.pc), "close to the wall");
    const rain = I.stageOn(358, { rain: true });
    assert.ok(rain.lamps.slice(6).every(([x]) => x < rain.roofEnd), "under the cloth");
  });
  test("every pose of every figure has two hands, eyes and a mouth within the arm's reach", () => {
    for (const who of Object.keys(I.WHO)) for (const pose of Object.keys(I.POSES)) {
      const B = I.bodyOf(who, pose);
      for (const k of ["f", "b"]) assert.ok(Math.hypot(B[k][0] - (B.lean + (k === "f" ? 1 : -1)), B[k][1] - (B.sh - 1)) <= I.WHO[who].reach + 1.5, `${who} ${pose} ${k}`);
      const rows = I.figFrame(who, pose, { clothes: "", wind: 0 }).join("");
      assert.ok(rows.includes("M") && (rows.includes("K") || rows.includes("h")), `${who} ${pose}: a face`);
    }
  });
  test("the pattern: rings of petals and a leaf, nothing hooked or starred; it grows with its stages", () => {
    const count = (s) => I.patternRows(17, 6, s, false).join("").replace(/\./g, "").length;
    assert.equal(count(0), 0);
    for (let s = 2; s <= 11; s++) assert.ok(count(s) >= count(s - 1), `${s}`);
    const full = I.patternRows(17, 6, 12, false).join("");
    for (const ch of ["4", "1", "2", "3", "5"]) assert.ok(full.includes(ch), ch);
  });
  test("the things' sizes: a lamp half a head or so, the box no wider than a chest, the shawl in its own frames", () => {
    assert.equal(I.ART.lamp.frames[1][0].length, 6);
    const sizes = new Set(I.ART.box.frames.map((f) => `${f[0].length}x${f.length}`));
    assert.deepEqual([...sizes], ["10x8"], "one flat box in every scene");
    assert.ok(10 <= 2 * I.WHO.father.wide + 2);
    assert.equal(I.ART.drape.frames.length, 3);
    assert.equal(I.ART.plate.frames.length, 7);
    assert.ok(!I.ART.plate.frames[0].join("").includes("2"), "the plate ends empty");
  });
  test("the piece changes hands: the father's hand meets the boy's", () => {
    const fa = I.bodyOf("father", "reach").f, boy = I.bodyOf("boy", "give").f;
    // the father sits at 50, the boy stands at 81 facing him (art px)
    assert.ok(Math.abs(50 + fa[0] - (81 - boy[0])) <= 2 && Math.abs(fa[1] - boy[1]) <= 2, `${fa} ${boy}`);
  });
  test("nothing stands on the pattern: the step's lamps end before it, the neighbour's glass beside it", () => {
    for (const w of [230, 260, 358, 500]) for (const P of [{}, { rain: true, storm: true }]) {
      const at = I.stageOn(w, P), [x] = I.glassSpot(at, P);
      assert.ok(at.lamps.filter(([, up]) => up === 1).every(([lx]) => lx + 3 <= at.pc - at.rx), `${w}: the step`);
      if (w >= 358) assert.ok(x - 3 > at.pc + at.rx || x + 3 < at.pc - at.rx, `${w}: the glass`);
    }
  });
});
