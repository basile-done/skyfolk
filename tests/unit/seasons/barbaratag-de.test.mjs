// Barbaratag: the one day on the calendar (4 December, nothing on the 3rd or
// the 5th), the plan per time of day, what the date has seen, the weather
// behind the glass, and the art rules: no blossom, one swelling bud at most,
// tags with nothing on them.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("barbaratag-de");
const { BT_PAL, SCENES, TWIG_FRAMES, TREE_FRAMES, BUNCH, HELD, TWIGS, plan, skyOf, fallOf, twigFrame, treeFrame } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["small", "dawn", "morning", "afternoon", "dusk", "night"];
const ctx = (phase, o = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cold", dayIndex: 0, ...(phase === "small" ? { phase: "night", rising: true } : phase === "night" ? { phase, rising: false } : { phase }), ...o });
const letters = (frames) => new Set(frames.flat().join("").replaceAll(".", ""));
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

describe("Barbaratag on the calendar", () => {
  test("4 December only, in the sample years and beyond", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031, 2036, 2040]) {
      assert.equal(beat(y, 12, 3), null, `${y}-12-03`);
      assert.deepEqual(beat(y, 12, 4), ["barbaratag-de", "day", 0]);
      assert.equal(beat(y, 12, 5), null, `${y}-12-05`);
    }
  });
  test("through the card with the others switched off", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only("barbaratag-de"), preview: { date } })); return b && [b.id, b.part]; };
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(at(`${y}-12-04`), ["barbaratag-de", "day"]);
      assert.equal(at(`${y}-12-03`), null);
      assert.equal(at(`${y}-12-05`), null);
    }
  });
  test("snow caps in snow only", () => {
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "clear" }), false);
  });
});

describe("Barbaratag: the plan", () => {
  test("a scene for every time of day, the small hours included", () => {
    assert.deepEqual(PHASES.map((p) => plan(ctx(p)).scene), ["ready", "cut", "cut", "tag", "water", "sill"]);
    assert.deepEqual([...new Set(PHASES.map((p) => plan(ctx(p)).scene))], SCENES);
  });
  test("cut: what stands in the vase is what has been cut from the tree", () => {
    for (let placed = 0; placed <= 3; placed++) {
      const p = plan(ctx("morning"), { placed });
      assert.deepEqual([p.twigs, p.cutDone, p.tags, p.tree, p.indoors], [placed, placed, 0, true, placed === 3]);
    }
  });
  test("from the afternoon the vase holds three twigs, without any earlier phase", () => {
    for (const p of ["afternoon", "dusk", "night"]) assert.equal(plan(ctx(p)).twigs, 3, p);
    assert.equal(plan(ctx("afternoon")).tags, 0);
    assert.equal(plan(ctx("afternoon"), { hung: 3 }).tags, 3);
    assert.deepEqual([plan(ctx("dusk")).water, plan(ctx("dusk"), { watered: true }).water], [1, 2]);
    assert.deepEqual([plan(ctx("small")).water, plan(ctx("small")).twigs], [0, 0]);
  });
  test("only at the tree is anybody out of doors", () => {
    assert.deepEqual(PHASES.map((p) => plan(ctx(p)).indoors), [true, false, false, true, true, true]);
    assert.deepEqual(PHASES.map((p) => plan(ctx(p)).tree), [true, true, true, false, false, false]);
  });
  test("the glass shows the weather now; snow is only claimed when it snows", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "fog", "exceptional"]) {
      for (const p of PHASES) {
        const q = plan(ctx(p, { family }));
        assert.equal(q.snow, false, family);
        assert.notEqual(q.fall, "flakes", family);
      }
    }
    assert.equal(plan(ctx("morning", { family: "snow" })).snow, true);
    assert.equal(fallOf(ctx("morning", { family: "snow" })), "flakes");
    assert.equal(fallOf(ctx("morning", { family: "rain" })), "rain");
    assert.equal(fallOf(ctx("morning", { family: "rain", condition: "windy" })), "slant");
    assert.deepEqual([skyOf(ctx("morning")), skyOf(ctx("night")), skyOf(ctx("dusk")), skyOf(ctx("night", { family: "fog" }))], ["day", "stars", "dusk", "fogDark"]);
  });
  test("the warm glow is for lamp-lit times", () => {
    assert.equal(plan(ctx("night")).lamp, true);
    assert.equal(plan(ctx("morning")).lamp, false);
  });
});

describe("Barbaratag: the twigs", () => {
  const BARK = ["H", "h", "B", "I", "i", "J"], TREE = ["O", "X", "D", "i", "Y", "y"];
  test("no blossom anywhere: bark, buds and ground are browns and dry greens", () => {
    for (const k of letters(TWIG_FRAMES)) assert.ok(BARK.includes(k), `twig colour ${k}`);
    for (const k of letters(BUNCH)) assert.ok(BARK.includes(k), `bunch colour ${k}`);
    for (const k of letters(TREE_FRAMES.slice(0, 4))) assert.ok(TREE.includes(k), `tree colour ${k}`);
    for (const k of letters(TREE_FRAMES.slice(4))) assert.ok(TREE.includes(k) || k === "g", `snowy tree colour ${k}`);
    for (const k of letters(HELD)) assert.ok(["E", "T", "A", "H", "B"].includes(k), `carried vase colour ${k}`);
    for (const k of new Set([...BARK, ...TREE])) {
      const [r, g, b] = rgb(BT_PAL[k]);
      assert.ok(r >= g && g > b && g < 180, `${k} ${BT_PAL[k]} is neither white nor pink`);
    }
  });
  test("three twigs, and one bud at most swells, at night only", () => {
    assert.equal(TWIGS.length, 3);
    for (const lit of [0, 1]) {
      const a = TWIG_FRAMES[twigFrame(3, 0, lit)], b = TWIG_FRAMES[twigFrame(3, 1, lit)];
      const changed = a.flatMap((row, y) => [...row].flatMap((ch, x) => (ch !== b[y][x] ? [[x, y]] : [])));
      assert.ok(changed.length >= 2 && changed.length <= 3, `${changed.length} pixels`);
      for (const [x, y] of changed) assert.ok(Math.abs(x - changed[0][0]) <= 1 && Math.abs(y - changed[0][1]) <= 1, "one bud");
    }
    for (const p of PHASES) assert.equal(plan(ctx(p), { swelled: true }).bud, p === "night" ? 1 : 0, p);
    assert.equal(plan(ctx("night")).bud, 0);
  });
  test("the name tags have nothing written on them", () => {
    for (const k of letters(S.art.tags.frames)) assert.ok(["M", "P", "p"].includes(k), k);
  });
  test("cutting takes a twig off the tree, and snow lies only on the snowy frames", () => {
    for (let cut = 1; cut <= 3; cut++) assert.notDeepEqual(TREE_FRAMES[treeFrame(cut, false)], TREE_FRAMES[treeFrame(cut - 1, false)]);
    assert.notDeepEqual(TREE_FRAMES[treeFrame(0, true)], TREE_FRAMES[treeFrame(0, false)]);
  });
});
