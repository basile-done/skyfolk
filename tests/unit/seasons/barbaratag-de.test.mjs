// Barbaratag: the one day on the calendar (4 December, nothing on the 3rd or
// the 5th), the plan per time of day, what the date has seen, the weather
// behind the glass, and the art rules: no blossom, twigs that stand out and
// apart, one swelling bud at most, snow off the tips, clouds off the twigs, brown tags with nothing on them.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("barbaratag-de");
const { BT_PAL, SKY_PAL, SCENES, SHOOTS, SNOW_ON, TWIG_FRAMES, TREE_FRAMES, BUNCH, HELD, TWIGS, TAG, TAGS, FULL, STEPS, PANE, SKY, ART, F, FOLK, plan, skyOf, fallOf, twigFrame, treeFrame } = S.internals;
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
  test("one step a sequence: every scene has its steps, and is done only after the last", () => {
    const phase = { ready: "small", cut: "morning", tag: "afternoon", water: "dusk", sill: "night" };
    assert.deepEqual(Object.keys(STEPS), SCENES);
    for (const [scene, [mark, n]] of Object.entries(STEPS)) {
      for (let k = 0; k <= n; k++) assert.equal(plan(ctx(phase[scene]), { [mark]: k }).done, k === n, `${scene} ${k}`);
      assert.equal(plan(ctx(phase[scene])).done, false, scene);
    }
    assert.deepEqual([STEPS.cut[1], STEPS.tag[1]], [3, 2], "a twig, a tag at a time; two tags for three twigs");
  });
  test("from the afternoon the vase holds three twigs, without any earlier phase", () => {
    for (const p of ["afternoon", "dusk", "night"]) assert.equal(plan(ctx(p)).twigs, 3, p);
    assert.equal(plan(ctx("afternoon")).tags, 0);
    assert.equal(plan(ctx("afternoon"), { hung: 2 }).tags, 2);
    for (const p of ["dusk", "night"]) assert.equal(plan(ctx(p)).tags, 2, p);
    assert.deepEqual([plan(ctx("dusk")).water, plan(ctx("dusk"), { watered: 1 }).water], [FULL - 1, FULL]);
    assert.deepEqual([0, 1, 2].map((filled) => plan(ctx("small"), { filled }).water), [0, 1, FULL]);
    assert.equal(plan(ctx("small")).twigs, 0);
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
  const BARK = ["H", "I", "i"], BUD = ["J", "j"], TREE = ["O", "X", "D", "i", "Y", "y"], RIM = 13;
  const near = (cs, x, y, d = 1) => cs.some(([a, b]) => Math.max(Math.abs(a - x), Math.abs(b - y)) <= d);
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
      for (const [x, y, ch] of cells(TWIG_FRAMES[twigFrame(n, 0, lit)])) if (y < 19) assert.equal(ch, bark, `${x},${y}`);
    }
  });
  test("the bark stands out from every sky behind it", () => {
    const pane = { dawn: "a", day: "b", dusk: "c", grey: "e", fog: "g", stars: "d", greyDark: "f", fogDark: "h" };
    for (const phase of PHASES) for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog"]) {
      const p = plan(ctx(phase, { family })), c = contrast(BT_PAL[p.lit ? "I" : "H"], SKY_PAL[pane[p.sky] || "b"]);
      assert.ok(c >= 2, `${phase} ${family}: ${c.toFixed(2)}`);
      if (phase === "dusk" || phase === "night") assert.ok(p.lit, `${phase} ${family}: a dark window`);
    }
  });
  test("nothing white behind or beside a twig: the clouds stand clear of the wood", () => {
    const sky = ART.sky.frames[SKY.indexOf("partly")], wood = TWIG_FRAMES[twigFrame(3, 0, 0)];
    let n = 0;
    for (const [x, y, ch] of cells(sky)) if (ch === "j") {
      n++;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) assert.equal((wood[y + PANE.y + dy] || "")[x + PANE.x + dx] || ".", ".", `cloud at ${x},${y}`);
    }
    assert.ok(n > 5, "there are clouds");
  });
  test("no star beside a twig, a tag or a string: a pale point on the wood would look like a bud", () => {
    const flipped = (rows) => rows.map((r) => [...r].reverse().join(""));
    const sky = ART.sky.frames[SKY.indexOf("stars")], tags = ART.tags.frames[TAGS], winW = tags[0].length;
    const wood = [0, 1, 2].flatMap((bud) => [0, 1].map((lit) => TWIG_FRAMES[twigFrame(3, bud, lit)]));
    for (const mirror of [false, true]) {
      // the sky flips with the window, so a flipped window is the plain one mirrored
      const sk = mirror ? flipped(sky) : sky, layers = [...wood, tags].map((f) => (mirror ? flipped(f) : f)), x0 = mirror ? winW - PANE.x - PANE.w : PANE.x;
      let n = 0;
      for (const [x, y, ch] of cells(sk)) if (ch === "m") {
        n++;
        for (const f of layers) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) assert.equal((f[y + PANE.y + dy] || "")[x + x0 + dx] || ".", ".", `star at ${x},${y}${mirror ? " (flipped)" : ""}`);
      }
      assert.ok(n >= 3, "there are stars");
    }
  });
  test("the carried vase keeps the whole of its twigs, both fork tips too", () => {
    const wood = TWIG_FRAMES[twigFrame(3, 0, 1)], xs = [], ys = [];
    for (const [x, y] of cells(wood)) { xs.push(x); ys.push(y); }
    const held = HELD[1], cols = (x) => held.some((r) => r[x] !== ".");
    assert.ok(held[0].length >= Math.max(...xs) - Math.min(...xs) + 1, `${held[0].length} px wide for twigs ${Math.min(...xs)}..${Math.max(...xs)}`);
    assert.ok(held.length >= Math.max(...ys) - Math.min(...ys) + 1, "tall enough for the twigs");
    assert.ok(cols(0) && cols(held[0].length - 1), "a fork tip at each edge, none cut off");
  });
  test("each twig branches: a fork that leaves its stem and parts from it", () => {
    for (const t of TWIGS) {
      const [j, , tip] = [t.fork[0], t.fork[1], t.fork.at(-1)], top = t.stem.at(-1);
      const on = t.stem.slice(1).some(([x1, y1], k) => {
        const [x0, y0] = t.stem[k];
        return (x1 - x0) * (j[1] - y0) === (y1 - y0) * (j[0] - x0) && j[0] >= Math.min(x0, x1) && j[0] <= Math.max(x0, x1) && j[1] >= Math.min(y0, y1) && j[1] <= Math.max(y0, y1);
      });
      assert.ok(t.fork.length >= 3 && on, "the fork starts on the stem");
      assert.ok(Math.abs(tip[0] - top[0]) >= 2, "its tip stands apart from the stem's");
      assert.ok(j[1] - tip[1] >= 4, "a long arm");
    }
  });
  test("the three stems stand apart from the rim to the foot", () => {
    for (const lit of [0, 1]) for (let y = RIM + 1; y <= 18; y++) assert.match(TWIG_FRAMES[twigFrame(3, 0, lit)][y], /^\.+[HI]\.+[HI]\.+[HI]\.+$/, `row ${y}`);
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
      let size = 0;
      for (const bud of [1, 2]) {
        const a = TWIG_FRAMES[twigFrame(3, 0, lit)], b = TWIG_FRAMES[twigFrame(3, bud, lit)];
        const changed = cells(b).filter(([x, y, ch]) => a[y][x] !== ch), xs = changed.map((c) => c[0]), ys = changed.map((c) => c[1]);
        assert.ok(changed.length > size && changed.length <= 5, `${changed.length} pixels`);
        size = changed.length;
        assert.ok(Math.max(...xs) - Math.min(...xs) <= 1 && Math.max(...ys) - Math.min(...ys) <= 2, "one bud");
        for (const [, , ch] of changed) assert.ok(BUD.includes(ch));
      }
    }
    for (const p of PHASES) assert.equal(plan(ctx(p), { swelled: 2 }).bud, p === "night" ? 2 : 0, p);
    assert.equal(plan(ctx("night")).bud, 0);
  });
  test("the name tags: two larger brown upright labels with a hole, nothing written, on a string, clear of the wood, the vase and each other", () => {
    assert.equal(TAGS, 2, "fewer tags than twigs");
    assert.ok(TAG.length >= 7 && TAG[0].length >= 5, "larger than the first 4 x 5 label");
    assert.ok(TAG.length > TAG[0].length, "upright");
    assert.equal(TAG.join("").split("h").length, 2, "one hole");
    for (const k of letters(S.art.tags.frames)) assert.ok(["m", "P", "p", "h"].includes(k), k);
    for (const k of ["P", "p", "h"]) {
      const [r, g, b] = rgb(BT_PAL[k]);
      assert.ok(r > g && g > b && b < 110 && lum(BT_PAL[k]) < 0.45, `${k} ${BT_PAL[k]}: kraft paper, never white, pale or pink`);
    }
    const wood = TWIG_FRAMES[twigFrame(3, 0, 0)], tips = TWIGS.flatMap((t) => [t.stem.at(-1), t.fork.at(-1)]);
    for (const [x, y, ch] of cells(S.art.tags.frames[TAGS])) if (ch !== "m") {
      assert.equal(wood[y][x], ".", `a tag over a twig at ${x},${y}`);
      for (const [a, b] of tips) assert.ok(Math.max(Math.abs(a - x), Math.abs(b - y)) > 1, `a tag at the tip ${a},${b}`);
    }
    const tagged = TWIGS.filter((t) => t.tag), wood3 = cells(wood), vase = cells(S.art.vase.frames[FULL]);
    assert.equal(tagged.length, TAGS);
    assert.equal(new Set(tagged.map((t) => t.tag[1])).size, TAGS, "each at its own height");
    for (const t of tagged) {
      assert.ok(t.tag[1] - t.tie[0][1] >= 3, "on a string of three pixels or more");
      assert.equal(t.tie[0][0], t.tie.at(-1)[0], "the string hangs straight down");
      assert.ok(near(wood3, t.tie[0][0], t.tie[0][1] - 1, 0), "from a pixel of its twig");
    }
    // a pixel of clear pane all round each label: none touches the wood, the vase or the other label
    const labels = tagged.map((t) => cells(TAG).map(([x, y]) => [x + t.tag[0], y + t.tag[1]]));
    labels.forEach((own, i) => {
      for (const [x, y] of own) {
        assert.ok(!near(wood3, x, y), `label ${i} touches a twig at ${x},${y}`);
        assert.ok(!near(vase, x, y), `label ${i} touches the vase at ${x},${y}`);
        for (const other of labels.filter((_, j) => j !== i)) assert.ok(!near(other, x, y, 2), `labels too close at ${x},${y}`);
      }
    });
  });
  test("cutting takes a twig off the tree", () => {
    for (let cut = 1; cut <= 3; cut++) assert.notDeepEqual(TREE_FRAMES[treeFrame(cut, false)], TREE_FRAMES[treeFrame(cut - 1, false)]);
  });
});
