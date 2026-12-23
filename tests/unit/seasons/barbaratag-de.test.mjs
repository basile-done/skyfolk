// Barbaratag: the one day on the calendar (4 December, nothing on the 3rd or
// the 5th), the plan per time of day, what the date has seen, the weather
// behind the glass, and the art rules: no blossom, twigs that stand out and
// apart, one swelling bud at most, snow off the tips, tags with nothing on them.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("barbaratag-de");
const { BT_PAL, SKY_PAL, SCENES, SHOOTS, SNOW_ON, TWIG_FRAMES, TREE_FRAMES, BUNCH, HELD, TWIGS, TAG, F, FOLK, plan, skyOf, fallOf, twigFrame, treeFrame } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["small", "dawn", "morning", "afternoon", "dusk", "night"];
const ctx = (phase, o = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cold", dayIndex: 0, ...(phase === "small" ? { phase: "night", rising: true } : phase === "night" ? { phase, rising: false } : { phase }), ...o });
const letters = (frames) => new Set(frames.flat().join("").replaceAll(".", ""));
// WCAG relative luminance, and the contrast of two colours.
const lum = (hex) => rgb(hex).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((n, v, i) => n + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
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
  test("twigs cut but not placed yet stay off the tree and are in the hands", () => {
    for (const [cut, placed] of [[1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3]]) {
      const p = plan(ctx("morning"), { cut, placed });
      assert.deepEqual([p.cutDone, p.twigs, p.hand], [cut, placed, cut - placed]);
    }
  });
  test("the jug is by the window only once it has been used, in its own scene", () => {
    const jug = (phase, seen) => plan(ctx(phase), seen).jug;
    assert.deepEqual([jug("small"), jug("small", { filled: true }), jug("dusk"), jug("dusk", { watered: true })], [0, 1, 0, 1]);
    for (const p of ["morning", "afternoon", "night"]) assert.equal(jug(p, { filled: true, watered: true }), 0, p);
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
    assert.equal(fallOf(ctx("morning", { family: "storm", condition: "lightning-rainy" })), "slant");
    assert.deepEqual([skyOf(ctx("morning")), skyOf(ctx("night")), skyOf(ctx("dusk")), skyOf(ctx("night", { family: "fog" }))], ["day", "stars", "dusk", "fogDark"]);
  });
});

describe("Barbaratag: the twigs", () => {
  const BARK = ["H", "I", "i"], BUD = ["J", "j"], TREE = ["O", "X", "D", "i", "Y", "y"], RIM = 14;
  const cells = (rows) => rows.flatMap((row, y) => [...row].flatMap((ch, x) => (ch === "." ? [] : [[x, y, ch]])));
  test("no blossom anywhere: bark, buds and ground are browns and dry greens", () => {
    for (const k of letters(TWIG_FRAMES)) assert.ok([...BARK, ...BUD].includes(k), `twig colour ${k}`);
    for (const k of letters(BUNCH)) assert.equal(k, "D", `bunch colour ${k}`);
    for (const k of letters(TREE_FRAMES.slice(0, 4))) assert.ok(TREE.includes(k), `tree colour ${k}`);
    for (const k of letters(HELD)) assert.ok(["E", "T", "A", "I", "i"].includes(k), `carried vase colour ${k}`);
    for (const k of new Set([...BARK, ...BUD, ...TREE].filter((k) => k !== "i"))) {
      const [r, g, b] = rgb(BT_PAL[k]);
      assert.ok(r >= g && g > b && r < 180 && g < 145, `${k} ${BT_PAL[k]} is neither white, pink nor bright`);
    }
  });
  test("above the water a twig is one bark colour, buds included, by day and at night", () => {
    for (const [lit, bark] of [[0, "H"], [1, "I"]]) for (let n = 1; n <= 3; n++) {
      for (const [x, y, ch] of cells(TWIG_FRAMES[twigFrame(n, 0, lit)])) if (y < 20) assert.equal(ch, bark, `${x},${y}`);
    }
  });
  test("the bark stands out from every sky behind it", () => {
    const pane = { dawn: "a", day: "b", dusk: "c", grey: "e", fog: "g", stars: "d", greyDark: "f", fogDark: "h" };
    for (const phase of PHASES) for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog"]) {
      const p = plan(ctx(phase, { family })), c = contrast(BT_PAL[p.lit ? "I" : "H"], SKY_PAL[pane[p.sky] || "b"]);
      assert.ok(c >= 2, `${phase} ${family}: ${c.toFixed(2)}`);
    }
  });
  test("the three stems stand apart from the rim to the foot", () => {
    for (const lit of [0, 1]) for (let y = RIM + 1; y <= 19; y++) assert.match(TWIG_FRAMES[twigFrame(3, 0, lit)][y], /^\.+[HI]\.+[HI]\.+[HI]\.+$/, `row ${y}`);
  });
  test("snow on the tree is white, lies on the thick boughs and the ground, never at a shoot's tip", () => {
    assert.ok(Math.min(...rgb(BT_PAL.f)) > 225, BT_PAL.f);
    const tips = SHOOTS.map((s) => s[s.length - 1]);
    for (let cut = 0; cut <= 3; cut++) {
      const bare = TREE_FRAMES[treeFrame(cut, false)], snowy = TREE_FRAMES[treeFrame(cut, true)];
      const added = cells(snowy).filter(([x, y, ch]) => bare[y][x] !== ch);
      assert.ok(added.length > SNOW_ON.length);
      for (const [x, y, ch] of added) {
        assert.equal(ch, "f");
        for (const [a, b] of tips) assert.ok(Math.max(Math.abs(a - x), Math.abs(b - y)) > 1, `snow at the tip ${a},${b}`);
      }
    }
  });
  test("three twigs, and one small bud at most swells, at one tip, at night only", () => {
    assert.equal(TWIGS.length, 3);
    for (const lit of [0, 1]) {
      const a = TWIG_FRAMES[twigFrame(3, 0, lit)], b = TWIG_FRAMES[twigFrame(3, 1, lit)];
      const changed = cells(b).filter(([x, y, ch]) => a[y][x] !== ch), xs = changed.map((c) => c[0]), ys = changed.map((c) => c[1]);
      assert.ok(changed.length >= 3 && changed.length <= 5, `${changed.length} pixels`);
      assert.ok(Math.max(...xs) - Math.min(...xs) <= 1 && Math.max(...ys) - Math.min(...ys) <= 2, "one bud");
      for (const [, , ch] of changed) assert.ok(BUD.includes(ch));
    }
    for (const p of PHASES) assert.equal(plan(ctx(p), { swelled: true }).bud, p === "night" ? 1 : 0, p);
    assert.equal(plan(ctx("night")).bud, 0);
  });
  test("the name tags: upright pale labels with a hole, nothing written, hanging clear of the twigs", () => {
    assert.ok(TAG.length > TAG[0].length, "upright");
    assert.equal(TAG.join("").split("h").length, 2, "one hole");
    for (const k of letters(S.art.tags.frames)) assert.ok(["m", "P", "p", "h"].includes(k), k);
    assert.ok(Math.min(...rgb(BT_PAL.P)) > 180, "paper, not gold");
    const paper = cells(S.art.tags.frames[3]).filter(([, , ch]) => ch !== "m"), wood = TWIG_FRAMES[twigFrame(3, 0, 0)];
    for (const [x, y] of paper) assert.equal(wood[y][x], ".", `a tag over a twig at ${x},${y}`);
  });
  test("a hand is drawn free behind in the poses that hold the bunch there", () => {
    for (const f of [F.reach, F.snip, F.up]) assert.equal(FOLK[f][12][2], "s");
  });
  test("cutting takes a twig off the tree", () => {
    for (let cut = 1; cut <= 3; cut++) assert.notDeepEqual(TREE_FRAMES[treeFrame(cut, false)], TREE_FRAMES[treeFrame(cut - 1, false)]);
  });
});
