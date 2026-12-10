// The tree helper family (src/helpers/tree.js): the fir's frames by stage
// (topper, coloured lights or candles, baubles, snow), gifts and wrappings
// in the show's colours, and the decorations (the tree on one card, what
// stands under it, the wrappings) with their limits: made once per window,
// the lights glow only when lamps are lit, a twinkle never turns a light
// dark. Runs on the fixtures build, whose test-only show
// (tests/fixtures/seasons/test-tree-sleigh.js) names the family.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { testBuilds, helperNames, HELPERS_SRC } from "../../dev/build.mjs";

process.env.SF_MODULE = testBuilds().fixtures;
const { T } = await import("./env.mjs");
const K = T.TOOLKIT, { DECOR } = T;
const NAMES = helperNames().tree;

// paint() needs a canvas: a stand-in that records nothing and gives a data URL.
const realCreate = document.createElement;
let painted = 0;
before(() => {
  document.createElement = (t) => (t === "canvas"
    ? { width: 0, height: 0, getContext: () => ({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }), toDataURL: () => `data:image/png;base64,${++painted}` }
    : realCreate(t));
});
after(() => { document.createElement = realCreate; });

// A run that records its decorations and effects, on these cards.
function fakeRun(cards) {
  const run = { owner: {}, specs: [], fxs: [], laters: [] };
  run.decorate = (spec) => { const d = Object.assign(spec, { dead: false, boxes: new Map(), data: spec.data || {} }); run.specs.push(d); return d; };
  run.fx = (el, kf, o) => { run.fxs.push({ el, kf, o }); return { finished: Promise.resolve() }; };
  run.later = (ms, fn) => run.laters.push(ms);
  DECOR.forDecor = () => cards;
  return run;
}
const card = (el, top, left, width) => ({ el, top, left, width, l: left, r: left + width, room: 200 });
const CARDS = [card("a", 120, 0, 300), card("b", 120, 320, 300), card("c", 300, 0, 300)];
// A box as DECOR gives one to draw (its element records the HTML).
const boxOf = (d, c, ctx) => {
  const img = {};
  const box = { el: { style: {}, set innerHTML(v) { this.html = v; }, get innerHTML() { return this.html; }, querySelector: () => img }, card: c, x: 100, y: 80, w: d.w || 200, h: d.h, i: 0, ctx, data: d.data };
  d.boxes.set(c.el, box);
  return box;
};
const realRedraw = DECOR.redraw, realForDecor = DECOR.forDecor;
after(() => { DECOR.redraw = realRedraw; DECOR.forDecor = realForDecor; });

describe("tree: the family", () => {
  test("loaded with the show that names it; its names in the toolkit; every name carries the family's prefix", () => {
    assert.ok(T.LOADER.helpers.get("tree"), "loaded");
    for (const n of ["treeArt", "treeOn", "treeDress", "giftArt", "giftsUnder", "wrapsOn"]) {
      assert.ok(NAMES.includes(n), n);
      assert.equal(typeof K[n], "function", n);
    }
    for (const n of NAMES) assert.match(n, /^(tree|TREE_|gift|wraps)/, `${n}: prefixed, so a show does not shadow it by accident`);
  });
  test("source rules: no top-level let, no figure of any country (no skin in its pictures), no clock reads", () => {
    const src = fs.readFileSync(`${HELPERS_SRC}/tree.js`, "utf8");
    assert.doesNotMatch(src, /^let\s/m);
    assert.doesNotMatch(src, /\bgetHours\b|\bgetUTCHours\b|new Date\(/);
    for (const rows of [K.TREE_FIR, K.TREE_STAR, K.TREE_GIFT, K.TREE_WRAPS]) assert.ok(rows.every((r) => !r.includes("s")), "no skin");
  });
});

describe("tree: the fir's frames", () => {
  const LIGHT = new Set(["y", "r", "v", "i"]);
  const at = (g, x, y) => g[y][x];
  test("8 frames of 15 × 21 (2 × stage + twinkle), the same with snow; snow only adds white on the branches", () => {
    const f = K.treeFrames();
    assert.equal(f.frames.length, 8);
    assert.equal(f.snow.length, 8);
    for (const g of [...f.frames, ...f.snow]) { assert.equal(g.length, 21); assert.ok(g.every((r) => r.length === 15)); }
    for (let i = 0; i < 8; i++) for (let y = 0; y < 21; y++) for (let x = 0; x < 15; x++) {
      if (at(f.frames[i], x, y) !== at(f.snow[i], x, y)) assert.ok(at(f.snow[i], x, y) === "n" || K.TREE_SNOW_AT.some(([a, b]) => a === x && b === y), `${i} ${x},${y}`);
    }
  });
  test("by stage: bare, then lights, then baubles, then the topper; a stage keeps what the last one had", () => {
    const f = K.treeFrames().frames;
    assert.deepEqual(f[0], K.TREE_FIR, "bare");
    assert.ok(K.TREE_LIGHT_AT.every(([x, y]) => LIGHT.has(at(f[2], x, y))), "stage 1: every light lit");
    assert.ok(K.TREE_BAUBLE_AT.every(([x, y]) => at(f[2], x, y) !== at(f[4], x, y) || ["d", "u", "c"].includes(at(f[4], x, y))), "stage 2: baubles");
    assert.deepEqual(f[4].slice(0, 3), [".".repeat(15), ".".repeat(15), ".".repeat(15)], "no topper before stage 3");
    assert.deepEqual(f[6].slice(0, 3), K.TREE_STAR, "stage 3: the star");
  });
  test("a twinkle never turns a light dark: both frames of a stage have every light lit, in another colour (a chase, not a blink)", () => {
    const f = K.treeFrames().frames;
    for (const st of [1, 2, 3]) for (const [x, y] of K.TREE_LIGHT_AT) {
      const a = at(f[2 * st], x, y), b = at(f[2 * st + 1], x, y);
      assert.ok(LIGHT.has(a) && LIGHT.has(b) && a !== b, `stage ${st} ${x},${y}: ${a} ${b}`);
    }
  });
  test("warm candles: wax with a flame above it, always lit (only its warm tone changes); no coloured lights", () => {
    const f = K.treeFrames({ lights: "candles" }).frames;
    for (const st of [1, 2, 3]) for (const k of [0, 1]) for (const [x, y] of K.TREE_CANDLE_AT) {
      assert.equal(at(f[2 * st + k], x, y), "h", "wax");
      assert.ok(["f", "y"].includes(at(f[2 * st + k], x, y - 1)), "a flame");
    }
    assert.ok(!K.TREE_LIGHT_AT.filter(([x, y]) => !K.TREE_CANDLE_AT.some(([a, b]) => (a === x && b === y) || (a === x && b - 1 === y))).some(([x, y]) => ["r", "v", "i"].includes(at(f[2], x, y))), "no coloured bulbs");
  });
  test("the show's colours: lights and baubles as letters or #rrggbb (a digit of its own in the palette, shared by equal colours)", () => {
    const f = K.treeFrames({ baubles: ["#123456", "u", "#123456"], lightColours: ["#ff0000", "y"] });
    const ink = Object.entries(f.pal).filter(([k]) => /^[0-9]$/.test(k));
    assert.deepEqual(ink.map(([, v]) => v).sort(), ["#123456", "#ff0000"]);
    const b = ink.find(([, v]) => v === "#123456")[0];
    assert.equal(at(f.frames[4], ...K.TREE_BAUBLE_AT[0]), b);
    assert.equal(at(f.frames[4], ...K.TREE_BAUBLE_AT[1]), "u");
    assert.equal(at(f.frames[4], ...K.TREE_BAUBLE_AT[2]), b);
    assert.throws(() => K.treeFrames({ baubles: Array.from({ length: 11 }, (_, i) => `#0000${String(i).padStart(2, "0")}`) }), /at most 10 colours/);
  });
  test("the topper: none, or the show's own pixels centred in the top rows (no star twinkle then)", () => {
    const none = K.treeFrames({ topper: "none" }).frames;
    assert.deepEqual(none[6].slice(0, 3), none[4].slice(0, 3), "none: stage 3 adds no topper");
    const own = K.treeFrames({ topper: ["ccc", ".c."], pal: { c: "#ff8800" } }), dig = Object.keys(own.pal).find((k) => own.pal[k] === "#ff8800");
    assert.ok(/^[0-9]$/.test(dig), "the show's c, another colour than the family's, gets a digit of its own");
    assert.deepEqual(own.frames[6].slice(0, 3), [".".repeat(15), `......${dig.repeat(3)}......`, `.......${dig}.......`]);
    assert.deepEqual(own.frames[7].slice(0, 3), own.frames[6].slice(0, 3), "no twinkle on a show's own topper");
    assert.equal(own.pal.c, K.TREE_PAL.c, "the family's c (the default bauble orange) is not recoloured");
  });
  test("the show's pal never recolours the fir: its letters that differ from the family's get digits of their own", () => {
    const f = K.treeFrames({ pal: { e: "#0000ff", j: "#0000aa", y: "#ff00ff", u: K.TREE_PAL.u }, baubles: ["y", "u"], topper: ["y"] });
    assert.equal(f.pal.e, K.TREE_PAL.e);
    assert.equal(f.pal.j, K.TREE_PAL.j);
    assert.deepEqual(f.frames[0], K.TREE_FIR, "the fir in its own greens");
    const y = Object.keys(f.pal).find((k) => f.pal[k] === "#ff00ff");
    assert.equal(at(f.frames[4], ...K.TREE_BAUBLE_AT[0]), y, "the show's y for its baubles");
    assert.equal(at(f.frames[4], ...K.TREE_BAUBLE_AT[1]), "u", "a letter in the family's own colour stays");
    assert.equal(f.pal.y, K.TREE_PAL.y, "the default lights' yellow is the family's");
  });
  test("a light never in the fir's own green (it would vanish in turn as the lights chase); the shows' options pass", () => {
    for (const lightColours of [["y", "e"], ["j", "r"], [K.TREE_PAL.e.toUpperCase(), "r"]]) assert.throws(() => K.treeFrames({ lightColours }), /fir's own green/, String(lightColours));
    assert.throws(() => K.treeFrames({ lightColours: ["x", "r"], pal: { x: K.TREE_PAL.j } }), /fir's own green/, "by the show's pal too");
    assert.doesNotThrow(() => K.treeFrames({ lights: "candles", lightColours: ["e"] }), "candles take no light colours");
    const fir = new Set([K.TREE_PAL.e, K.TREE_PAL.j]);
    const opts = [T.season("christmas-us").internals.XU_TREE, ...Object.values(T.season("test-tree-sleigh").internals.TTS_TREE)];
    for (const o of opts) {
      const f = K.treeFrames(o);
      if (o.lights === "candles") continue;
      for (const st of [1, 2, 3]) for (const [x, y] of K.TREE_LIGHT_AT) for (const k of [0, 1]) {
        const ch = at(f.frames[2 * st + k], x, y);
        assert.ok(!fir.has(f.pal[ch]), `${JSON.stringify(o.lightColours)}: stage ${st} ${x},${y}`);
      }
    }
  });
  test("treeArt: painted once per set of options (34 × 46 px, 8 frames), the snow too", () => {
    const a = K.treeArt({ lights: "candles" }), b = K.treeArt({ lights: "candles" });
    assert.equal(a, b, "cached");
    assert.deepEqual([a.tree.w, a.tree.h, a.tree.n, a.treeSnow.n], [34, 46, 8, 8]);
    assert.notEqual(K.treeArt({ lights: "candles" }), K.treeArt({}), "other options, another picture");
  });
});

describe("tree: gifts and wrappings", () => {
  test("treeGiftFrames / giftArt: the box and ribbon in the show's colours (18 × 18 px, cached)", () => {
    const g = K.treeGiftFrames("u", "#abcdef");
    const dig = Object.keys(g.pal).find((k) => g.pal[k] === "#abcdef");
    assert.deepEqual(g.frames[0], K.TREE_GIFT.map((r) => r.replace(/x/g, "u").replace(/z/g, dig)));
    const a = K.giftArt("r", "y");
    assert.equal(a, K.giftArt("r", "y"));
    assert.deepEqual([a.w, a.h, a.n], [18, 18, 1]);
  });
  test("treeWrapFrames: up to three colourways, the papers and ribbons in the show's colours", () => {
    const w = K.treeWrapFrames([["u", "n"], ["#010203", "y", "e", "r", "n"]]);
    assert.equal(w.frames.length, 2);
    assert.ok(w.frames.every((f) => f.length === 5 && f.every((r) => r.length === 16 && !/[ABCab]/.test(r))));
    assert.ok(w.frames[1].join("").includes(Object.keys(w.pal).find((k) => w.pal[k] === "#010203")));
    assert.equal(K.treeWrapFrames().frames.length, 3, "three by default");
  });
});

describe("tree: on the cards", () => {
  test("treeOn: once per window (per id), on the second upper wide card's top-right corner, from the stage asked for; none without two cards", () => {
    const run = fakeRun(CARDS);
    const d = K.treeOn(run, { stage: 1 });
    assert.equal(K.treeOn(run, { stage: 3 }), d, "made once per window");
    assert.deepEqual([d.id, d.zone, d.w, d.h, d.inset, d.sink, d.data.el, d.data.stage], ["tree", "top-right", 34, 46, 10, 3, "b", 1]);
    assert.deepEqual(d.pick(CARDS, d).map((c) => c.el), ["b"], "kept on its card across redraws");
    assert.notEqual(K.treeOn(run, { id: "tree2", card: "c", stage: 9 }), d, "another id: another tree");
    assert.equal(run.specs[1].data.el, "c", "o.card: on that card, the lower one too");
    assert.equal(run.specs[1].data.stage, 3, "the stage is clamped");
    assert.equal(K.treeOn(fakeRun([CARDS[0]]), {}), null, "fewer than two cards: no tree");
  });
  test("treeOn: o.card is any measured card wide enough, else no tree (asked again, it tries again); o.zone puts it in the top-left corner", () => {
    const cards = [...CARDS, card("thin", 120, 640, 80)], run = fakeRun(cards);
    assert.equal(K.treeOn(run, { card: "thin" }), null, "too narrow: no tree, not another card");
    assert.equal(K.treeOn(run, { card: "nowhere" }), null, "not a card");
    const d = K.treeOn(run, { card: "c", zone: "top-left" });
    assert.deepEqual([d.data.el, d.zone], ["c", "top-left"]);
    assert.equal(K.treeOn(fakeRun(CARDS), { zone: "middle" }).zone, "top-right", "the default corner");
  });
  test("a redraw stops the last drawing's twinkle (no endless animation left behind)", () => {
    const run = fakeRun(CARDS), d = K.treeOn(run, { stage: 3 }), cancelled = [];
    run.fx = (el, kf, o) => { const a = { o, cancel: () => cancelled.push(a) }; run.fxs.push(a); return a; };
    d.draw(boxOf(d, CARDS[1], { phase: "dusk", family: "clear" }));
    d.draw(boxOf(d, CARDS[1], { phase: "dusk", family: "clear" }));
    assert.deepEqual(cancelled, [run.fxs[0]]);
  });
  test("the lights glow at dusk, at night and in fog (lampsLit), never by day; they twinkle faster when lit; a bare tree neither glows nor twinkles", () => {
    for (const [ctx, lit] of [[{ phase: "afternoon", family: "clear" }, false], [{ phase: "dusk", family: "clear" }, true], [{ phase: "night", family: "rain" }, true], [{ phase: "morning", family: "fog" }, true], [{ phase: "dawn", family: "snow" }, false]]) {
      const run = fakeRun(CARDS), d = K.treeOn(run, { stage: 2 }), box = boxOf(d, CARDS[1], ctx);
      d.draw(box);
      assert.equal(/class="glow"/.test(box.el.html), lit, `${ctx.phase} ${ctx.family}`);
      assert.match(box.el.html, /translateX\(-136px\)/, "frame 2 × stage (34 px a frame)");
      assert.equal(run.fxs.at(-1).o.duration, lit ? 900 : 1400);
      assert.equal(run.fxs.at(-1).o.iterations, Infinity);
      const bare = fakeRun(CARDS), b = K.treeOn(bare, { stage: 0 }), bb = boxOf(b, CARDS[1], ctx);
      b.draw(bb);
      assert.doesNotMatch(bb.el.html, /glow/);
      assert.equal(bare.fxs.length, 0, "no twinkle");
    }
  });
  test("keep-clear (issue #108): the glow, seen at its fullest, and every drop-in stay inside their boxes, so a box lowered to the line never reaches over it", () => {
    // the core's lantern glow: a round element, its gradient (a bare `circle`, to the
    // farthest corner) fading out at 0.495 of its size, so seen to its edge
    // (0.5 of its size from its middle), pulsing up to 1.06 times
    const seenTop = (html) => {
      const m = html.match(/class="glow" style="width:(\d+)px;height:(\d+)px;left:(-?\d+)px;top:(-?\d+)px/);
      return m && +m[4] + +m[2] / 2 - +m[2] * 0.5 * 1.06;
    };
    for (const opts of [{}, { lights: "candles" }, T.season("christmas-us").internals.XU_TREE]) {
      const run = fakeRun(CARDS), d = K.treeOn(run, { ...opts, stage: 3 }), box = boxOf(d, CARDS[1], { phase: "night", family: "clear" });
      d.draw(box);
      const top = seenTop(box.el.html);
      assert.ok(top != null && top >= 0, `the glow seen from ${top} px of the box's top`);
      const g = box.el.html.match(/height:(\d+)px;left:(-?\d+)px;top:(-?\d+)px/);
      assert.ok(+g[3] + +g[1] / 2 <= d.h, "its middle within the tree");
    }
    // a scale from the foot (transform-origin at the bottom) never rises above the box; no upward offset
    const scaleY = (t) => { const m = t.match(/scaleY\(([\d.]+)\)|scale\(([\d.]+)(?:,\s*([\d.]+))?\)/); return !m ? 1 : +(m[1] || m[3] || m[2]); };
    const rises = (kf) => kf.some((k) => /translateY\(-/.test(k.transform || "") || scaleY(k.transform || "") > 1);
    const run = fakeRun(CARDS), d = K.treeOn(run, { stage: 2 }), g = K.giftArt("r", "y");
    const u = K.giftsUnder(run, d, [g]), w = K.wrapsOn(run, { tree: d });
    for (const [name, deco] of [["the tree", d], ["what stands under it", u], ["the wrappings", w]]) {
      const box = boxOf(deco, CARDS[1], {});
      const n = run.fxs.length;
      deco.grow(box);
      const { el, kf } = run.fxs[n];
      assert.equal(el.style.transformOrigin, "50% 100%", `${name}: grows from its foot`);
      assert.ok(!rises(kf), `${name}: never taller than its box, never lifted (${JSON.stringify(kf)})`);
    }
    boxOf(d, CARDS[1], {});
    const n = run.fxs.length;
    DECOR.redraw = () => {};
    K.treeDress(run, d, 3);
    assert.equal(run.fxs[n].el.style.transformOrigin, "50% 100%", "the dressing bounce from the foot");
    assert.ok(!rises(run.fxs[n].kf), "and never taller than the box");
  });
  test("in snow the tree is drawn with snow on its branches", () => {
    const run = fakeRun(CARDS), d = K.treeOn(run, { stage: 3 }), box = boxOf(d, CARDS[1], { phase: "afternoon", family: "snow" });
    d.draw(box);
    assert.ok(box.el.html.includes(K.treeArt({}).treeSnow.url));
  });
  test("treeDress: one step further with a bounce and a sparkle; nothing when it is already there", () => {
    const run = fakeRun(CARDS), d = K.treeOn(run, { stage: 1 }), redraws = [];
    DECOR.redraw = (x) => redraws.push(x);
    boxOf(d, CARDS[1], { phase: "afternoon", family: "clear" });
    K.treeDress(run, d, 2);
    assert.equal(d.data.stage, 2);
    assert.deepEqual(redraws, [d]);
    assert.equal(run.laters.length, 3, "three sparkles");
    K.treeDress(run, d, 2);
    K.treeDress(run, d, 1);
    assert.equal(redraws.length, 1, "no step back, no repeat");
    K.treeDress(run, null, 3);
    K.treeDress(run, { ...d, dead: true }, 3);
  });
  test("giftsUnder: the show's pictures side by side at the tree's foot, left of it on its card; on a card of their own when it has no room; a new list redraws", () => {
    const run = fakeRun(CARDS), d = K.treeOn(run, { stage: 3 }), g = K.giftArt("r", "y"), redraws = [];
    DECOR.redraw = (x) => redraws.push(x);
    const u = K.giftsUnder(run, d, [g, g, { sprite: g, frame: 0 }]);
    assert.deepEqual([u.id, u.zone, u.w, u.h, u.inset, u.data.el], ["tree-under", "top-right", 3 * 18 + 4, 18, 10 + 34 + 2, "b"]);
    assert.equal(u.follow, d, "on the tree's card it follows the tree (placed beside the tree's box, wherever the tree slid)");
    const box = boxOf(u, CARDS[1], {});
    u.draw(box);
    assert.equal((box.el.html.match(/data-under=/g) || []).length, 3);
    assert.match(box.el.html, /left:20px;/, "the second one after the first and a 2 px gap");
    assert.equal(K.giftsUnder(run, d, [g]), u, "the same decoration");
    assert.equal(u.data.items.length, 1);
    assert.deepEqual(redraws, [u]);
    const narrow = [card("a", 120, 0, 300), card("b", 120, 320, 150)], r2 = fakeRun(narrow), d2 = K.treeOn(r2, {});
    const u2 = K.giftsUnder(r2, d2, Array(5).fill(g));
    assert.deepEqual([u2.zone, u2.inset, u2.data.el], ["top-left", 14, "a"], "no room by the tree: another card");
    assert.equal(u2.follow, null, "on a card of its own: no leader");
    const tight = [card("a", 120, 0, 110), card("b", 120, 320, 150), card("w", 120, 640, 300)], r5 = fakeRun(tight), d5 = K.treeOn(r5, { card: "b" });
    assert.equal(K.giftsUnder(r5, d5, Array(5).fill(g)).data.el, "w", "only a card the list fits on (5 × 18 + 8 + 2 × 14)");
    const r6 = fakeRun(tight.slice(0, 2));
    assert.equal(K.giftsUnder(r6, K.treeOn(r6, { card: "b" }), Array(5).fill(g)), null, "no card it fits on: nothing");
    assert.equal(K.giftsUnder(fakeRun(CARDS), null, [g]), null, "no tree");
    // a longer list: the box grows where it fits, or moves to a card where it does
    const r3 = fakeRun(CARDS), d3 = K.treeOn(r3, {}), retired = [], realRetire = DECOR.retire;
    DECOR.retire = (x) => retired.push(x);
    try {
      const u3 = K.giftsUnder(r3, d3, [g]);
      assert.equal(K.giftsUnder(r3, d3, [g, g, g]), u3, "grows in place");
      assert.equal(u3.w, 3 * 18 + 4);
      const u4 = K.giftsUnder(r3, d3, Array(12).fill(g));
      assert.notEqual(u4, u3);
      assert.deepEqual([retired.length, u4.zone, u4.data.el, u4.w], [1, "top-left", "a", 12 * 18 + 22], "the old box leaves, a new one where it fits");
    } finally { DECOR.retire = realRetire; }
  });
  test("giftsUnder o.room: the place is chosen for the longest list to come, so nothing moves later; a shorter list dips softly", () => {
    const run = fakeRun(CARDS), d = K.treeOn(run, {}), g = K.giftArt("r", "y"), retired = [], realRetire = DECOR.retire;
    DECOR.redraw = () => {};
    DECOR.retire = (x) => retired.push(x);
    try {
      const u = K.giftsUnder(run, d, [g], { room: Array(12).fill(g) });
      assert.deepEqual([u.data.el, u.zone, u.w], ["a", "top-left", 18], "on the card the twelve fit on, sized to the one");
      assert.equal(K.giftsUnder(run, d, Array(12).fill(g), { room: Array(12).fill(g) }), u, "the long list: the same place");
      assert.equal(retired.length, 0);
      Object.assign(u, { g: "group", boxes: new Map([["a", {}]]) });
      const n = run.fxs.length;
      K.giftsUnder(run, d, [g], { room: Array(12).fill(g) });
      assert.deepEqual([run.fxs.length - n, run.fxs.at(-1).el, run.fxs.at(-1).o.duration], [1, "group", 300], "back to one: a soft dip");
    } finally { DECOR.retire = realRetire; }
  });
  test("a tree in the top-left corner: what stands under it to its right, on its card; the wrappings in the other corner", () => {
    const run = fakeRun(CARDS), d = K.treeOn(run, { zone: "top-left" }), g = K.giftArt("r", "y");
    const u = K.giftsUnder(run, d, [g, g]);
    assert.deepEqual([u.zone, u.inset, u.data.el], ["top-left", 10 + 34 + 2, "b"]);
    assert.equal(K.wrapsOn(run, { tree: d }).zone, "top-right");
  });
  test("wrapsOn: once per window, on the tree's card first, then the next cards (o.cards of them)", () => {
    const run = fakeRun(CARDS), d = K.treeOn(run, {}), w = K.wrapsOn(run, { tree: d, cards: 2 });
    assert.equal(K.wrapsOn(run, { tree: d }), w);
    assert.deepEqual([w.id, w.zone, w.data.els], ["gift-wraps", "top-left", ["b", "a"]]);
    const box = boxOf(w, CARDS[0], {});
    w.draw(box);
    assert.match(box.el.html, /data-wraps/);
    assert.match(box.el.html, /scaleX\(-1\)/, "the second card's wrappings mirrored");
    assert.deepEqual(K.wrapsOn(fakeRun(CARDS), { cards: 3 }).data.els, ["a", "b", "c"], "without a tree: the upper cards");
  });
});
