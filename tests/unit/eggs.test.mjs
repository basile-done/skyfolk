// The eggs helper family (src/helpers/eggs.js): the eggs' frames in the
// show's colours and patterns (whole, cracked, shells), where eggs go on
// the cards (and stretches of a card kept free), the spots kept for the
// date, how a seeker finds them by the light, the eggs on and half behind
// the cards with their glint (a light that comes up and dies away over two
// seconds each way, never a flash), an egg appearing, changing, going and
// falling (never from above the keep-clear line) without disturbing the
// others, eggs let go by a flyer, the basket by its fill, the plain brown
// hare and its dressing; and on a recording run the passes: eggVisit,
// eggHunt (found marked before the flight, a halt, the fallbacks) and
// harePass (hidden at the moment, the pannier, stops). The same on a page:
// tests/browser/eggs.test.mjs. Runs on the fixtures build, whose test-only
// show names the family.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { testBuilds, helperNames, HELPERS_SRC } from "../../dev/build.mjs";

process.env.SF_MODULE = testBuilds().fixtures;
const { T } = await import("./env.mjs");
const K = T.TOOLKIT, { DECOR } = T;
const NAMES = helperNames().eggs;

const realCreate = document.createElement;
before(() => {
  let painted = 0;
  document.createElement = (t) => (t === "canvas"
    ? { width: 0, height: 0, getContext: () => ({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }), toDataURL: () => `data:image/png;base64,${++painted}` }
    : realCreate(t));
});
after(() => { document.createElement = realCreate; });

// A run that records its decorations and effects, on these cards.
function fakeRun(cards) {
  const run = { owner: {}, specs: [], fxs: [], dead: false };
  run.decorate = (spec) => { const d = Object.assign(spec, { dead: false, boxes: new Map(), data: spec.data || {} }); run.specs.push(d); return d; };
  run.fx = (el, kf, o) => { const a = { el, kf, o, cancelled: false, finished: new Promise(() => {}), cancel() { this.cancelled = true; } }; run.fxs.push(a); return a; };
  DECOR.forDecor = () => cards;
  DECOR.redraw = (d) => { for (const box of d.boxes.values()) d.draw(box); };
  return run;
}
const card = (el, top, left, width) => ({ el, top, left, width, l: left, r: left + width, room: 200 });
const CARDS = [card("a", 200, 0, 300), card("b", 200, 320, 300), card("c", 380, 0, 150), card("d", 380, 170, 450)];
// A box as DECOR gives one to draw.
const boxOf = (d, c, ctx) => {
  const box = { el: realCreate("div"), card: c, x: c.left + 6, y: c.top - d.h + (d.sink || 0), w: c.width - 12, h: d.h, i: 0, ctx, data: d.data };
  d.boxes.set(c.el, box);
  return box;
};
const realRedraw = DECOR.redraw, realForDecor = DECOR.forDecor;
after(() => { DECOR.redraw = realRedraw; DECOR.forDecor = realForDecor; });
const at = (g, x, y) => g[y][x];
// Every opacity change of these keyframes over duration, in ms.
const ramps = (kf, ms) => {
  const out = [];
  let last = null;
  kf.forEach((k, i) => {
    const off = k.offset != null ? k.offset : i / (kf.length - 1);
    if (last && k.opacity != null && last.opacity !== k.opacity) out.push((off - last.off) * ms);
    if (k.opacity != null) last = { off, opacity: k.opacity };
  });
  return out;
};

describe("eggs: the family", () => {
  test("loaded with the show that names it; its names in the toolkit; every name carries one of the family's prefixes", () => {
    assert.ok(T.LOADER.helpers.get("eggs"), "loaded");
    for (const n of ["eggArt", "eggFrame", "eggSpots", "eggSpotsKept", "eggsOn", "eggSet", "eggsFall", "eggFallPlan", "eggVisit", "eggHunt", "eggSense", "basketArt", "basketOn", "basketFill", "hareArt", "hareDress", "harePass"]) {
      assert.ok(NAMES.includes(n), n);
      assert.equal(typeof K[n], "function", n);
    }
    for (const n of NAMES) assert.match(n, /^(EGG_|eggs?[A-Z]|HARE_|hare[A-Z]|BASKET_|basket[A-Z])/, `${n}: prefixed, so a show does not shadow it by accident`);
  });
  test("source rules: no top-level let, no clock reads (the light comes from the phase), everything through the run; nothing of one country's", () => {
    const src = fs.readFileSync(`${HELPERS_SRC}/eggs.js`, "utf8");
    assert.doesNotMatch(src, /^let\s/m);
    assert.doesNotMatch(src, /\bgetHours\b|\bgetUTCHours\b|new Date\(|Date\.now/);
    assert.doesNotMatch(src, /\.animate\(|setTimeout|setInterval|addEventListener/);
    assert.doesNotMatch(src, /\b(Saturday|Sunday|Romania|Paște|paste(-ro)?|Ostern|Pasen|Pâques|Vaskrs)\b/i, "no day rule or custom of one country");
    assert.match(src, /p === "dawn" \|\| p === "dusk"/);
  });
});

describe("eggs: the eggs' frames", () => {
  test("6 × 7 art; k whole eggs, the same k cracked, k heaps of shells; eggFrame finds each (taken round)", () => {
    const f = K.eggFrames();
    assert.equal(f.k, K.EGG_STYLES.dyed.colours.length);
    assert.equal(f.frames.length, 3 * f.k);
    for (const g of f.frames) { assert.equal(g.length, 7); assert.ok(g.every((r) => r.length === 6)); }
    const sp = { k: 4 };
    assert.deepEqual([K.eggFrame(sp, 0), K.eggFrame(sp, 5), K.eggFrame(sp, 1, "cracked"), K.eggFrame(sp, 3, "shells"), K.eggFrame(sp, -1)], [0, 1, 5, 11, 3]);
  });
  test("each style's colours and pattern; a cracked egg shows the inside and the crack; shells are bits low down", () => {
    for (const [style, s] of Object.entries(K.EGG_STYLES)) {
      const f = K.eggFrames({ style }), cols = s.colours.map((c) => (Array.isArray(c) ? c[0] : c));
      assert.equal(f.k, cols.length, style);
      cols.forEach((c, i) => assert.equal(f.pal[K.EGG_LETTERS[4 * i]], c, `${style} ${i}: the base colour`));
    }
    const plain = K.eggFrames({ style: "red" }), band = K.eggFrames({ style: "pastel" });
    assert.ok(!plain.frames[0].join("").includes(K.EGG_LETTERS[2]), "plain red: no pattern colour");
    assert.ok(band.frames[0][3].includes(K.EGG_LETTERS[2]), "pastel: a band");
    const cracked = plain.frames[1].join("");
    assert.ok(cracked.includes("k") && cracked.includes("w"));
    assert.deepEqual(plain.frames[2].slice(0, 4), ["......", "......", "......", "......"]);
  });
  test("the show's colours and patterns; a pair is [base, pattern]; at most EGG_MAX colourways; a bad colour or pattern throws", () => {
    const f = K.eggFrames({ colours: ["#112233", ["#445566", "#778899"]], pattern: ["plain", "dots"] });
    assert.equal(f.k, 2);
    assert.equal(f.pal[K.EGG_LETTERS[4]], "#445566");
    assert.equal(f.pal[K.EGG_LETTERS[6]], "#778899");
    assert.ok(f.frames[1].join("").includes(K.EGG_LETTERS[6]), "dots in the second colourway");
    assert.equal(K.eggFrames({ colours: Array.from({ length: 12 }, (_, i) => `#0000${String(i).padStart(2, "0")}`) }).k, K.EGG_MAX);
    for (const colours of [["red"], ["#12345"], [["#123456", "y"]]]) assert.throws(() => K.eggFrames({ colours }), /"#rrggbb"/, JSON.stringify(colours));
    assert.throws(() => K.eggFrames({ pattern: "plaid" }), /no pattern/);
    assert.throws(() => K.eggFrames({ colours: [] }), /at least one/);
  });
  test("painted once and cached by what it is made of; the sprite knows its colourways", () => {
    const a = K.eggArt({ style: "pastel" }), b = K.eggArt({ style: "pastel" }), c = K.eggArt({ style: "red" });
    assert.equal(a, b);
    assert.notEqual(a, c);
    assert.deepEqual([a.k, a.n, a.w, a.h], [5, 15, 16, 18]);
  });
});

describe("eggs: where and how they are found", () => {
  test("eggSpots: deterministic, one per card first (every other card first), a second only on cards 200 px wide, none in avoid while others are free", () => {
    const s = K.eggSpots(CARDS, 6);
    assert.deepEqual(s, K.eggSpots(CARDS, 6));
    assert.deepEqual(s.slice(0, 4).map((x) => x.el), ["a", "c", "b", "d"]);
    assert.ok(s.slice(4).every((x) => x.el !== "c"), "the 150 px card gets one");
    assert.deepEqual(s.map((x) => x.i), [0, 1, 2, 3, 4, 5]);
    assert.ok(s.every((x) => x.frac > 0 && x.frac < 1));
    assert.ok(K.eggSpots(CARDS, 6, ["a", "b"]).every((x) => x.el === "c" || x.el === "d"));
    assert.equal(K.eggSpots(CARDS, 2).length, 2);
    assert.deepEqual(K.eggSpots([], 3), []);
  });
  test("eggSense: by sight by daylight, by the glint at dawn, dusk and night, coming upon them in fog by day", () => {
    const s = (phase, family = "clear") => K.eggSense({ phase, family });
    assert.deepEqual(["morning", "afternoon", "dawn", "dusk", "night"].map((p) => s(p)), ["sight", "sight", "glint", "glint", "glint"]);
    assert.equal(s("morning", "fog"), "near");
    assert.equal(s("dusk", "fog"), "glint");
  });
  test("eggOrder: nearest to the side it comes from, then the nearest left, at most n", () => {
    const e = [{ cx: 500, top: 100 }, { cx: 100, top: 100 }, { cx: 300, top: 100 }, { cx: 120, top: 400 }];
    assert.deepEqual(K.eggOrder(e, 1, 3).map((x) => x.cx), [100, 300, 500]);
    assert.deepEqual(K.eggOrder(e, -1, 2).map((x) => x.cx), [500, 300]);
  });
});

const CTX = (phase, family = "clear") => ({ phase, family, condition: "sunny", band: "mild" });
describe("eggs: on the cards", () => {
  test("once per window and id; hidden eggs show only a sliver over the card's edge (more in snow); none drawn before they are there or once found", () => {
    const run = fakeRun(CARDS), spots = K.eggSpots(CARDS, 4).map((s, i) => ({ ...s, frame: i === 3 ? -1 : i, found: i === 2 }));
    const d = K.eggsOn(run, spots, { hidden: true });
    assert.equal(K.eggsOn(run, [], { hidden: true }), d, "the same decoration");
    assert.notEqual(K.eggsOn(run, [], { id: "other" }), d, "another id, another");
    const box = boxOf(d, CARDS[0], CTX("morning"));
    d.draw(box);
    const eggs = box.el.children.filter((c) => c.className === "egg");
    assert.equal(eggs.length, 1, "card a: one egg");
    assert.match(eggs[0].style.cssText, new RegExp(`height:${K.EGG_SHOW}px;overflow:hidden`));
    assert.ok(spots[0].cx > CARDS[0].left && spots[0].node === eggs[0]);
    const snow = boxOf(d, CARDS[0], CTX("morning", "snow"));
    d.draw(snow);
    assert.match(snow.el.children.find((c) => c.className === "egg").style.cssText, new RegExp(`height:${K.EGG_SHOW_SNOW}px`));
    for (const [c, n] of [[CARDS[1], 0], [CARDS[2], 1], [CARDS[3], 0]]) { const b = boxOf(d, c, CTX("morning")); d.draw(b); assert.equal(b.el.children.filter((x) => x.className === "egg").length, n, c.el); }
    assert.ok(spots[3].cx != null, "a spot not filled yet still knows where it is (the hare goes there)");
  });
  test("the glint: only on hidden eggs at dawn, dusk and night; a light that comes up and dies away over EGG_LAMP ms each way (docs/DECISIONS.md), 0.9 at most; a redraw cancels the last drawing's and resumes on one clock", () => {
    const run = fakeRun(CARDS), spots = [{ el: "a", frac: 0.3, frame: 0 }];
    const d = K.eggsOn(run, spots, { hidden: true });
    d.draw(boxOf(d, CARDS[0], CTX("afternoon")));
    assert.equal(run.fxs.length, 0, "by day none");
    for (const p of ["dawn", "dusk", "night"]) {
      const before = run.fxs.length, b = boxOf(d, CARDS[0], CTX(p));
      d.draw(b);
      const g = run.fxs.slice(before);
      assert.equal(g.length, 1, p);
      assert.equal(g[0].o.iterations, Infinity);
      assert.equal(K.EGG_LAMP, 2000);
      assert.ok(ramps(g[0].kf, g[0].o.duration).every((r) => r >= K.EGG_LAMP - 1e-6), `${p}: ${ramps(g[0].kf, g[0].o.duration)}`);
      assert.ok(g[0].o.delay <= 0 && g[0].o.delay > -K.EGG_GLINT_MS, "a negative delay: on the family's clock, not started dark");
      assert.ok(g[0].kf.every((k) => k.opacity <= 0.9));
      assert.ok(b.el.children.some((c) => "eggGlint" in c.dataset));
    }
    assert.ok(run.fxs.slice(0, -1).every((a) => a.cancelled), "the earlier drawings' glints cancelled");
    assert.equal(spots[0].glint.a, run.fxs.at(-1), "kept on the spot");
    const standing = K.eggsOn(fakeRun(CARDS), [{ el: "a", frac: 0.3, frame: 0 }], { id: "standing" });
    const r2 = fakeRun(CARDS), s2 = K.eggsOn(r2, [{ el: "a", frac: 0.3, frame: 0 }], { id: "standing" });
    s2.draw(boxOf(s2, CARDS[0], CTX("dusk")));
    assert.equal(r2.fxs.length, 0, "eggs standing on a card do not glint");
    assert.ok(standing);
  });
  test("below: hidden eggs tucked under the card's bottom edge (a bottom box; the sliver at its top shows the egg's lower part, the glint under it); by default over the top edge, and standing eggs ignore it", () => {
    const run = fakeRun(CARDS), spots = [{ el: "a", frac: 0.3, frame: 0 }];
    const d = K.eggsOn(run, spots, { hidden: true, below: true }), box = boxOf(d, CARDS[0], CTX("dusk"));
    assert.deepEqual([d.zone, d.sink, d.data.below], ["bottom", 0, true]);
    d.draw(box);
    const egg = box.el.children.find((c) => c.className === "egg"), glint = box.el.children.find((c) => "eggGlint" in c.dataset);
    assert.match(egg.style.cssText, new RegExp(`top:0px;width:${d.data.sprite.w}px;height:${K.EGG_SHOW}px;overflow:hidden`), "the sliver at the top of a box under the card");
    assert.match(egg.innerHTML, new RegExp(`top:${K.EGG_SHOW - d.h}px`), "the egg's lower part in it");
    assert.match(glint.style.cssText, new RegExp(`top:${K.EGG_SHOW - 2}px`), "the glint just under the sliver");
    assert.ok(Math.abs(spots[0].cy - (box.y + K.EGG_SHOW / 2)) < 1e-6);
    const top = K.eggsOn(fakeRun(CARDS), [{ el: "a", frac: 0.3, frame: 0 }], { hidden: true }), tb = boxOf(top, CARDS[0], CTX("dusk"));
    top.draw(tb);
    assert.deepEqual([top.zone, top.data.below], ["top", false]);
    assert.match(tb.el.children.find((c) => c.className === "egg").innerHTML, /top:0px/, "the default: over the top edge, the egg's upper part");
    const standing = K.eggsOn(fakeRun(CARDS), [{ el: "a", frac: 0.3, frame: 0 }], { below: true });
    assert.deepEqual([standing.zone, standing.sink, standing.data.below], ["top", 3, false], "standing eggs stand on the top");
  });
  test("one spots array, two ids (over the top, under the bottom): the one going away draws nothing more and, once gone, leaves the other's eggs and glints alone", () => {
    const run = fakeRun(CARDS), spots = [{ el: "a", frac: 0.3, frame: 0 }, { el: "a", frac: 0.7, frame: 1 }];
    const top = K.eggsOn(run, spots, { id: "hidden", hidden: true });
    top.draw(boxOf(top, CARDS[0], CTX("dusk")));
    const oldGlint = spots[0].glint;
    top.leaving = Promise.resolve(); // retired (DECOR.retire marks it so at once)
    const below = K.eggsOn(run, spots, { id: "hidden-below", hidden: true, below: true }), bb = boxOf(below, CARDS[0], CTX("dusk"));
    below.draw(bb);
    assert.ok(oldGlint.a.cancelled, "the old one's glints stop as the new one draws");
    const nodes = spots.map((s) => s.node), glints = spots.map((s) => s.glint);
    assert.ok(nodes.every((n) => n && bb.el.children.includes(n)) && glints.every(Boolean), "the new one's eggs and glints");
    const tb = boxOf(top, CARDS[0], CTX("dusk"));
    top.draw(tb); // a rebuild while it fades
    assert.equal(tb.el.children.length, 0, "the one going away draws nothing more");
    assert.deepEqual(spots.map((s) => s.node), nodes, "nor takes the spots back");
    top.dead = true;
    top.gone(top); // its fade done ~400 ms later
    assert.deepEqual(spots.map((s) => s.node), nodes, "the new one's eggs kept");
    assert.deepEqual(spots.map((s) => s.glint), glints, "its glints still glinting");
    assert.ok(glints.every((g) => !g.a.cancelled));
    below.dead = true;
    below.gone(below);
    assert.ok(spots.every((s) => s.node === null && s.glint === null), "its own gone clears them");
  });
  test("wet → dry → wet: an id retired and gone is drawn again by the next eggsOn of that id (not null for the rest of the window); one not gone is the same", () => {
    const run = fakeRun(CARDS), spots = [{ el: "a", frac: 0.3, frame: 0 }];
    const ids = ["hidden-eggs-below", "hidden-eggs", "hidden-eggs-below"], seen = [];
    let last = null;
    for (const id of ids) {
      if (last) { last.dead = true; last.gone(last); }
      const d = K.eggsOn(run, spots, { id, hidden: true, below: id.endsWith("below") });
      assert.ok(d && !d.dead, id);
      assert.equal(K.eggsOn(run, spots, { id, hidden: true }), d, `${id}: once while it lasts`);
      seen.push(d);
      last = d;
    }
    assert.notEqual(seen[2], seen[0], "a new one, the first long gone");
    assert.equal(run.specs.length, 3);
  });
  test("eggSet: appears with a soft pop (its fade EGG_RAMP ms or more), changes with a squash, goes with a fade of EGG_RAMP ms", () => {
    const run = fakeRun(CARDS), spots = [{ el: "a", frac: 0.3, frame: -1 }];
    const d = K.eggsOn(run, spots, { hidden: true }), box = boxOf(d, CARDS[0], CTX("morning"));
    d.draw(box);
    K.eggSet(run, d, spots[0], 2);
    const pop = run.fxs.at(-1);
    assert.equal(spots[0].frame, 2);
    assert.ok(spots[0].node && pop.el === spots[0].node);
    Object.assign(spots[0].node, { isConnected: true, querySelector: () => null }); // on the page
    assert.ok(ramps(pop.kf, pop.o.duration).every((r) => r >= K.EGG_RAMP), String(ramps(pop.kf, pop.o.duration)));
    K.eggSet(run, d, spots[0], 3);
    assert.match(run.fxs.at(-1).kf[1].transform, /scale\(1\.12,\.9\)/);
    K.eggSet(run, d, spots[0], -1);
    const go = run.fxs.at(-1);
    assert.deepEqual([go.kf[0].opacity, go.kf[1].opacity, go.o.duration], [1, 0, K.EGG_RAMP]);
    assert.equal(spots[0].node, null);
  });
  test("eggSet with fall: from that high at most, never from above the keep-clear line; the fade in EGG_RAMP ms or more", () => {
    const run = fakeRun(CARDS), spots = [{ el: "a", frac: 0.3, frame: -1 }, { el: "c", frac: 0.5, frame: -1 }];
    const d = K.eggsOn(run, spots, { hidden: true });
    d.draw(boxOf(d, CARDS[0], CTX("morning")));
    d.draw(boxOf(d, CARDS[2], CTX("morning")));
    const up = (s, fall) => { K.eggSet(run, d, s, 0, { fall }); const f = run.fxs.at(-1); return { px: -parseFloat(/translateY\((-?[\d.]+)px\)/.exec(f.kf[0].transform)[1]), f }; };
    const a = up(spots[1], 60);
    assert.equal(a.px, 60, "room enough: as asked");
    assert.ok(ramps(a.f.kf, a.f.o.duration).every((r) => r >= K.EGG_RAMP));
    const was = T.KEEP.y;
    T.KEEP.y = 120;
    try {
      const b = up(spots[0], 1000), top = spots[0].cy - K.EGG_SHOW / 2;
      assert.ok(top - b.px >= T.KEEP.y, `starts under the line (${top - b.px} ≥ ${T.KEEP.y})`);
    } finally { T.KEEP.y = was; }
  });
});

describe("eggs: the basket", () => {
  test("11 × 8 art, empty to BASKET_FULL; each fill shows more egg pixels; no ribbon when ribbon is null; it streams in the wind", () => {
    const f = K.basketFrames(), eggPx = (g) => g.join("").replace(/[^A-J]/g, "").length;
    assert.equal(f.frames.length, K.BASKET_FULL + 1);
    for (const g of [...f.frames, ...f.wind]) { assert.equal(g.length, 8); assert.ok(g.every((r) => r.length === 11)); }
    for (let i = 1; i < f.frames.length; i++) assert.ok(eggPx(f.frames[i]) > eggPx(f.frames[i - 1]), `fill ${i}`);
    assert.equal(eggPx(f.frames[0]), 0);
    assert.notDeepEqual(f.wind[0], f.frames[0]);
    const bare = K.basketFrames({ ribbon: null });
    assert.ok(!bare.frames.join("").includes("R"));
    assert.deepEqual(bare.wind, bare.frames);
    assert.throws(() => K.basketFrames({ ribbon: "red" }), /"#rrggbb"/);
  });
  test("basketOn: once per window, on the card asked for or the first upper card not avoided; basketFill clamps and squashes", () => {
    const run = fakeRun(CARDS), d = K.basketOn(run, { avoid: ["a"] });
    assert.equal(d.data.el, "b");
    assert.equal(K.basketOn(run, {}), d);
    assert.equal(K.basketOn(fakeRun(CARDS), { card: "d", fill: 9 }).data.fill, K.BASKET_FULL);
    assert.equal(K.basketOn(fakeRun(CARDS), { card: "zz" }), null);
    const box = boxOf(d, CARDS[1], CTX("morning"));
    d.draw(box);
    K.basketFill(run, d, 3);
    assert.equal(d.data.fill, 3);
    K.basketFill(run, d, -2);
    assert.equal(d.data.fill, 0);
  });
});

describe("eggs: the hare", () => {
  test("nine frames of 16 × 16 (hop 0–3, jump, slip, sniff, rest, asleep) and the same with the ears in the wind; a plain brown hare: fur, shade, belly, ear and eye, nothing else", () => {
    const f = K.hareFrames();
    assert.equal(f.frames.length, 9);
    assert.equal(f.wind.length, 9);
    for (const g of [...f.frames, ...f.wind]) { assert.equal(g.length, 16); assert.ok(g.every((r) => r.length === 16)); }
    assert.deepEqual(Object.keys(K.HARE_F), ["hop", "jump", "slip", "sniff", "rest", "asleep"]);
    const used = new Set([...f.frames, ...f.wind].flat().join(""));
    assert.deepEqual([...used].filter((c) => c !== ".").sort(), ["C", "F", "J", "M", "k"]);
    assert.equal(f.pal.F, "#b98d62");
    assert.notDeepEqual(f.wind[0].slice(0, 4), f.frames[0].slice(0, 4), "the ears stream");
    assert.ok(!f.frames[K.HARE_F.rest].join("").includes("k"), "resting: eyes half shut");
    assert.ok(!f.frames[K.HARE_F.asleep].slice(0, 7).join("").replace(/\./g, ""), "asleep: curled up low");
    assert.equal(K.hareFrames({ fur: "#998877" }).pal.F, "#998877");
    assert.throws(() => K.hareFrames({ fur: "brown" }), /"#rrggbb"/);
  });
  test("hareArt: painted once per colouring, with the snow strips", () => {
    const a = K.hareArt(), b = K.hareArt();
    assert.equal(a, b);
    assert.deepEqual(Object.keys(a).sort(), ["hare", "hareSnow", "hareWind", "hareWindSnow"]);
    assert.equal(a.hare.n, 9);
  });
});

describe("eggs: the test-only show", () => {
  test("its plan: the lead-up hides until six are hidden, then sniffs; the day hunts by the family's sense, then eggs fall once all are found; the afterglow's shells", () => {
    const P = T.season("test-eggs").internals.tePlan;
    assert.equal(P({ part: "lead" }, {}).scene, "hide");
    assert.equal(P({ part: "lead" }, { hidden: 6 }).scene, "sniff");
    assert.deepEqual(P({ part: "day", phase: "dusk", family: "clear" }, {}), { scene: "hunt", sense: "glint" });
    assert.equal(P({ part: "day", phase: "morning" }, { found: true }).scene, "fall");
    assert.equal(P({ part: "after" }, {}).scene, "shells");
  });
});

describe("eggs: sizes, kept spots and stretches kept free", () => {
  test("a small egg (4 × 5 art, 12 × 14 px) in the same colourways and states, for a hand, a bowl, a nest or a table; an unknown size throws", () => {
    const f = K.eggFrames({ style: "red", size: "small" });
    assert.equal(f.frames.length, 3);
    for (const g of f.frames) { assert.equal(g.length, 5); assert.ok(g.every((r) => r.length === 4)); }
    assert.ok(f.frames[1].join("").includes("k") && f.frames[1].join("").includes("w"), "cracked");
    assert.deepEqual(f.frames[2].slice(0, 3), ["....", "....", "...."], "shells low down");
    for (const style of Object.keys(K.EGG_STYLES)) assert.equal(K.eggFrames({ style, size: "small" }).k, K.eggFrames({ style }).k, style);
    const sp = K.eggArt({ style: "red", size: "small" });
    assert.deepEqual([sp.w, sp.h, sp.n, sp.k], [12, 14, 3, 1]);
    assert.notEqual(sp, K.eggArt({ style: "red" }), "cached apart");
    assert.equal(K.eggFrame(sp, 0, "cracked"), 1);
    assert.throws(() => K.eggFrames({ size: "huge" }), /no size/);
  });
  test("eggSpots: a stretch of a card to avoid ({ el, from, to }) moves a spot just past it; the card itself still has eggs", () => {
    const plain = K.eggSpots(CARDS, 6), kept = K.eggSpots(CARDS, 6, [{ el: "b", from: 0.6, to: 1 }, { el: "a", from: 0, to: 0.4 }]);
    assert.deepEqual(kept.map((s) => s.el), plain.map((s) => s.el), "the same cards");
    for (const s of kept) {
      if (s.el === "b") assert.ok(s.frac < 0.6, `b: ${s.frac}`);
      if (s.el === "a") assert.ok(s.frac > 0.4, `a: ${s.frac}`);
    }
    assert.ok(K.eggSpots(CARDS, 6, ["a", { el: "b", from: 0.6, to: 1 }]).every((s) => s.el !== "a"), "whole cards and stretches together");
  });
  test("eggSpotsKept: each spot keeps what happened to its number (egg, frame, found) on this window's cards; there: the eggs not there yet are; pure", () => {
    const first = K.eggSpotsKept(null, CARDS, 4, { egg: (i) => i % 3 });
    assert.deepEqual(first.map((s) => [s.egg, s.frame, s.found]), [[0, -1, false], [1, -1, false], [2, -1, false], [0, -1, false]]);
    first[0].frame = 0; first[1].frame = 1; first[1].found = true;
    const other = [card("x", 300, 0, 400), card("y", 300, 420, 400)], next = K.eggSpotsKept(first, other, 4);
    assert.deepEqual(next.map((s) => [s.el, s.egg, s.frame, s.found]), [["x", 0, 0, false], ["y", 1, 1, true], ["x", 2, -1, false], ["y", 0, -1, false]], "by number, on the new cards");
    assert.deepEqual(K.eggSpotsKept(first, CARDS, 4, { there: true }).map((s) => s.frame), [0, 1, 2, 0], "there: every egg at its own frame");
    assert.equal(first[2].frame, -1, "old spots untouched");
    assert.ok(K.eggSpotsKept(first, CARDS, 4, { avoid: [{ el: "a", from: 0, to: 0.5 }] }).filter((s) => s.el === "a").every((s) => s.frac > 0.5));
  });
});

describe("eggs: one egg at a time (no redraw), its glint and its frame", () => {
  test("an egg appearing is drawn alone: the other eggs keep their nodes (one still falling falls on) and their glints run on", () => {
    const run = fakeRun(CARDS), spots = [{ el: "a", frac: 0.2, frame: 0 }, { el: "a", frac: 0.8, frame: -1 }];
    const d = K.eggsOn(run, spots, { hidden: true }), box = boxOf(d, CARDS[0], CTX("dawn"));
    let redrawn = 0;
    DECOR.redraw = () => { redrawn++; };
    d.draw(box);
    const node = spots[0].node, glint = spots[0].glint;
    K.eggSet(run, d, spots[1], 1, { fall: 40 });
    assert.equal(redrawn, 0, "no redraw");
    assert.equal(spots[0].node, node, "the other egg untouched");
    assert.equal(spots[0].glint, glint);
    assert.equal(glint.a.cancelled, false, "its glint runs on");
    assert.ok(spots[1].node && spots[1].glint, "the new one with its own glint");
  });
  test("a taken egg: its glint fades with it over EGG_RAMP ms and its loop stops; the spot keeps its frame (found, not gone)", async () => {
    const run = fakeRun(CARDS), spots = [{ el: "a", frac: 0.3, frame: 2 }];
    const d = K.eggsOn(run, spots, { hidden: true }), box = boxOf(d, CARDS[0], CTX("dusk"));
    d.draw(box);
    const s = spots[0], g = s.glint, node = s.node;
    Object.assign(node, { isConnected: true });
    Object.assign(g.el, { isConnected: true });
    const done = [];
    run.fx = (el, kf, o) => { const a = { el, kf, o, cancelled: false, finished: new Promise((r) => { done.push(r); }), cancel() { this.cancelled = true; } }; run.fxs.push(a); return a; };
    s.found = true;
    K.eggSet(run, d, s, s.frame);
    const fades = run.fxs.filter((a) => a.el === node || a.el === g.el);
    assert.equal(fades.length, 2, "the egg and its glint fade");
    for (const f of fades) assert.deepEqual([f.kf[0].opacity, f.kf[1].opacity, f.o.duration], [1, 0, K.EGG_RAMP]);
    assert.equal(s.glint, null);
    assert.equal(g.a.cancelled, false, "it glints on while it fades");
    done.forEach((r) => r());
    await new Promise((r) => setImmediate(r));
    assert.equal(g.a.cancelled, true, "its loop stopped once faded");
    assert.equal(s.frame, 2, "the frame stays: the show can tell which egg was found");
    d.draw(box);
    assert.equal(box.el.children.filter((c) => c.className === "egg" && c !== node).length, 0, "not drawn again");
    assert.equal(s.glint, null, "no glint over nothing");
  });
  test("a decoration gone stops every glint", () => {
    const run = fakeRun(CARDS), spots = [{ el: "a", frac: 0.3, frame: 0 }, { el: "b", frac: 0.3, frame: 1 }];
    const d = K.eggsOn(run, spots, { hidden: true });
    d.draw(boxOf(d, CARDS[0], CTX("night")));
    d.draw(boxOf(d, CARDS[1], CTX("night")));
    const a = spots.map((s) => s.glint.a);
    d.gone(d);
    assert.ok(a.every((x) => x.cancelled));
    assert.ok(spots.every((s) => !s.glint && !s.node));
  });
});

// ---- the passes on a recording run: a virtual clock (run.sleep moves it
// on), animations that finish at once, actors that record their poses.
const realNow = performance.now.bind(performance), clock = { now: 1000 };
function passRun(cards, o = {}) {
  Object.defineProperty(performance, "now", { value: () => clock.now, configurable: true, writable: true });
  const run = { owner: {}, dead: false, halted: false, tied: false, fxs: [], actors: [], moves: [], giftGen: 0, gifts: new Set(), onHalt: new Set(), calm: () => !o.busy };
  // a scroll: as ShowRun.halt(), the flag and what a halt stops at once (a cast's scene)
  run.halt = () => { if (run.halted || run.dead) return; run.halted = true; for (const f of [...run.onHalt]) f(); };
  run.stage = { appendChild: (el) => el };
  run.sleep = (ms) => new Promise((res) => { clock.now += ms; setImmediate(() => res(!run.dead)); });
  run.fx = (el, kf, opt) => {
    const a = { el, kf, o: opt, cancelled: false, cancel() { this.cancelled = true; }, commitStyles() {}, effect: { getKeyframes: () => kf.map((k) => ({ ...k })) } };
    a.finished = new Promise((res) => setImmediate(res));
    run.fxs.push(a);
    if (o.onFx) o.onFx(el, kf, opt, a);
    return a;
  };
  run.move = (el, kf) => { run.moves.push([el, kf]); return Promise.resolve(!run.dead); };
  run.loop = () => ({ cancel() {} });
  run.laters = [];
  run.later = (ms, fn) => run.laters.push([ms, fn]);
  run.decorate = (spec) => Object.assign(spec, { dead: false, boxes: new Map(), data: spec.data || {} });
  run.wear = (el, sp, x, y, look) => { el.worn.push(look); return { style: {}, dataset: { look } }; };
  run.actor = (sp, name) => {
    const img = { style: {} };
    const el = {
      name, sp, dataset: { sfActor: name }, style: {}, children: [], worn: [], gone: false, isConnected: true,
      sq: { style: {}, children: [] },
      fl: { style: {}, children: [], kids: [], insertAdjacentHTML(_, html) { const k = { html, style: {}, img: { style: {} } }; k.querySelector = () => k.img; this.kids.push(k); }, get lastElementChild() { return this.kids.at(-1); } },
      querySelectorAll: () => [], querySelector: () => img, getAnimations: () => [],
      remove() { el.gone = true; el.isConnected = false; },
    };
    run.actors.push(el);
    return el;
  };
  DECOR.forPass = () => cards;
  DECOR.forDecor = () => cards;
  DECOR.redraw = (d) => { for (const box of d.boxes.values()) d.draw(box); };
  return run;
}
const realForPass = DECOR.forPass, realGCS = globalThis.getComputedStyle;
before(() => { globalThis.getComputedStyle = () => ({ opacity: "1" }); });
after(() => { DECOR.forPass = realForPass; globalThis.getComputedStyle = realGCS; Object.defineProperty(performance, "now", { value: realNow, configurable: true, writable: true }); });
const PCARDS = [card("a", 300, 0, 400), card("b", 300, 420, 400), card("c", 520, 0, 400)];
const SEEKER = { url: "x", w: 20, h: 30, n: 8 };
// Hidden eggs on the cards, drawn (cx, cy set), all there.
function hiddenOn(run, n = 3, ctx = CTX("morning")) {
  const spots = K.eggSpots(PCARDS, n).map((s) => ({ ...s, egg: s.i % 3, frame: s.i % 3, found: false }));
  const d = K.eggsOn(run, spots, { hidden: true });
  for (const c of PCARDS) d.draw(boxOf(d, c, ctx));
  return { d, spots };
}

describe("eggs: eggVisit (public)", () => {
  test("visits the targets in turn, awaiting at() at each; frames by name; a card without room for the walker is skipped; null when none is left", async () => {
    const cards = [card("a", 300, 0, 400), { ...card("low", 300, 420, 400), room: 10 }];
    const run = passRun(cards), seen = [];
    const r = await K.eggVisit(run, { sprite: SEEKER, name: "walker", frames: { walk: 4, jump: 4, stand: 6 } }, [{ el: "a", x: 100 }, { el: "low", x: 600 }, { el: "a", x: 300 }], async (t, a) => { seen.push([t.x, Math.round(a.x)]); return true; });
    assert.deepEqual(seen.map((x) => x[0]), [100, 300], "the low card skipped");
    assert.ok(seen.every(([x, ax]) => Math.abs(x - ax) <= SEEKER.w / 2 + 4 + 1), "it stands by each");
    assert.deepEqual([r.done, r.visited], [true, 2]);
    assert.equal(run.actors[0].dataset.sfActor, "walker");
    assert.ok("sfTied" in run.actors[0].dataset, "card-tied");
    assert.equal(await K.eggVisit(passRun(cards), { sprite: SEEKER }, [{ el: "low", x: 500 }], async () => true), null);
    assert.equal(await K.eggVisit(passRun([cards[0]]), { sprite: SEEKER }, [{ el: "a", x: 100 }], async () => true), null, "fewer than two cards");
  });
  test("null when the card has room for the bare walker but not for it dressed (an umbrella, a glow): nothing visited, nothing played", async () => {
    const cards = [{ ...card("a", 300, 0, 400), room: 40 }, { ...card("b", 300, 420, 400), room: 40 }];
    const umbrella = (el) => el.fl.children.push({ localName: "img", style: { top: "-24px" }, children: [] });
    let n = 0;
    const run = passRun(cards);
    assert.equal(await K.eggVisit(run, { sprite: SEEKER, dress: umbrella }, [{ el: "a", x: 100 }, { el: "b", x: 600 }], async () => { n++; return true; }), null);
    assert.equal(n, 0);
    assert.ok(run.actors.every((a) => a.gone), "the walker taken away");
    const r = await K.eggVisit(passRun(cards), { sprite: SEEKER }, [{ el: "a", x: 100 }], async () => true);
    assert.deepEqual([r.done, r.visited], [true, 1], "undressed it fits");
  });
  test("at() false stops the visit; a halt hops it out (done false) and calls o.halt", async () => {
    const run = passRun(PCARDS);
    let n = 0;
    const r = await K.eggVisit(run, { sprite: SEEKER }, [{ el: "a", x: 100 }, { el: "b", x: 600 }], async () => { n++; return false; });
    assert.deepEqual([n, r.done, r.visited], [1, false, 0]);
    const run2 = passRun(PCARDS);
    let halted = 0;
    const r2 = await K.eggVisit(run2, { sprite: SEEKER, halt: () => halted++ }, [{ el: "a", x: 100 }, { el: "b", x: 600 }], async (t, a, C) => { run2.halt(); return C.wait(500); });
    assert.deepEqual([r2.done, halted], [false, 1]);
  });
  test("inside: it stands with all of its width on the card by a target near an end; by default its middle keeps 4 px in", async () => {
    const at = async (o) => { const seen = []; await K.eggVisit(passRun(PCARDS), { sprite: SEEKER, side: -1, ...o }, [{ el: "a", x: 380 }], async (t, a) => { seen.push(a.x); return true; }); return seen[0]; };
    assert.equal(await at({}), 380 + SEEKER.w / 2 + 4, "the default: past the target, up to 4 px from the end");
    assert.equal(await at({ inside: true }), 400 - SEEKER.w / 2, "inside: its whole width on the card");
    const hunt = async (inside) => {
      const run = passRun(PCARDS), spots = [{ el: "a", frac: 0.99, i: 0, egg: 0, frame: 0, found: false }, { el: "b", frac: 0.5, i: 1, egg: 1, frame: 1, found: false }], xs = [];
      const d = K.eggsOn(run, spots, { hidden: true });
      for (const c of PCARDS) d.draw(boxOf(d, c, CTX("morning")));
      await K.eggHunt(run, CTX("morning"), { eggs: d, sprite: SEEKER, side: -1, dress: () => {}, inside, after: async (s, a) => { xs.push([s.el, a.x]); return true; } });
      return xs.find(([el]) => el === "a")[1];
    };
    assert.equal(await hunt(true), 400 - SEEKER.w / 2, "eggHunt passes it on");
    assert.ok((await hunt()) > 400 - SEEKER.w / 2, "and without it, past the end as before");
  });
  test("on ice it slips once a pass, on a walk of 120 px or more, if it has a slip frame; never without one; long leaps are capped", async () => {
    const wobbles = (run) => run.fxs.filter((a) => a.kf.some((k) => /rotate\(/.test(k.transform || ""))).length;
    const go = async (look, frames) => {
      const run = passRun(PCARDS);
      await K.eggVisit(run, { sprite: SEEKER, look, frames }, [{ el: "a", x: 60 }, { el: "a", x: 360 }, { el: "c", x: 50 }, { el: "c", x: 380 }], async () => true);
      return run;
    };
    assert.equal(wobbles(await go({ slip: true }, { slip: 5 })), 1, "once");
    assert.equal(wobbles(await go({ slip: false }, { slip: 5 })), 0, "not off the ice");
    assert.equal(wobbles(await go({ slip: true }, {})), 0, "no slip frame, no slip");
    const run = passRun([card("a", 300, 0, 100), card("far", 300, 1200, 100)]);
    await K.eggVisit(run, { sprite: SEEKER }, [{ el: "a", x: 50 }, { el: "far", x: 1250 }], async () => true);
    const leaps = run.fxs.filter((a) => a.kf.length > 3).map((a) => a.kf.map((k) => +/,(-?[\d.]+)px\)/.exec(k.transform)[1])).filter((ys) => ys[0] === ys.at(-1));
    assert.ok(leaps.length, "a leap between the cards");
    const lift = Math.max(...leaps.map((ys) => ys[0] - Math.min(...ys)));
    assert.ok(lift <= 72, `a leap of 1200 px lifts ${lift} px at most 70`);
  });
});

describe("eggs: eggHunt on a recording run", () => {
  test("each egg reached is marked found and onFind called before it flies; its frame stays; the basket fills; finds and n", async () => {
    const run = passRun(PCARDS), { d, spots } = hiddenOn(run, 4), log = [];
    const r = await K.eggHunt(run, CTX("morning"), {
      eggs: d, sprite: SEEKER, name: "child", dress: () => {}, frames: { walk: 4, jump: 4, stand: 6, stoop: 7 }, basket: K.basketArt().basket, basketAt: [12, 10], fill: 1, finds: 2,
      onFind: (s, n) => log.push({ n, found: s.found, frame: s.frame, flying: run.actors.filter((a) => a.name === "egg").length }),
    });
    assert.deepEqual(log.map((x) => [x.n, x.found, x.flying]), [[1, true, 0], [2, true, 1]], "found and told before its flight");
    assert.equal(r.found, 2, "finds: 2");
    assert.equal(r.done, true);
    const found = spots.filter((s) => s.found);
    assert.equal(found.length, 2);
    assert.ok(found.every((s) => s.frame >= 0 && !s.node), "the frame stays, the egg is off the card");
    const basket = run.actors.find((a) => a.name === "child").fl.kids[0];
    assert.equal(basket.img.style.transform, `translateX(${-3 * K.basketArt().basket.w}px)`, "the basket from 1 to 3");
    assert.equal((await K.eggHunt(passRun(PCARDS), CTX("morning"), { eggs: hiddenOn(passRun(PCARDS), 6).d, sprite: SEEKER, dress: () => {} })).found, 3, "by sight: 3 a pass");
    const dusk = passRun(PCARDS);
    assert.equal((await K.eggHunt(dusk, CTX("dusk"), { eggs: hiddenOn(dusk, 6, CTX("dusk")).d, sprite: SEEKER, dress: () => {} })).found, 2, "by the glint: 2 a pass");
  });
  test("after: awaited at each find once the egg is in the basket, before the seeker stands again; false stops the hunt", async () => {
    const run = passRun(PCARDS), { d } = hiddenOn(run, 4), log = [];
    const r = await K.eggHunt(run, CTX("morning"), {
      eggs: d, sprite: SEEKER, dress: () => {}, frames: { walk: 4, jump: 4, stand: 6, stoop: 7 }, basket: K.basketArt().basket, basketAt: [12, 10],
      after: async (s, a, C) => { log.push([s.found, a.el.name, run.actors.find((x) => x.name === "seeker").fl.kids[0].img.style.transform]); return C.wait(1500); },
    });
    const w = K.basketArt().basket.w;
    assert.deepEqual(log, [1, 2, 3].map((n) => [true, "seeker", `translateX(${-n * w}px)`]), "after each find, the basket already fuller");
    assert.deepEqual([r.found, r.done], [3, true]);
    const run2 = passRun(PCARDS), h2 = hiddenOn(run2, 4);
    let n = 0;
    const r2 = await K.eggHunt(run2, CTX("morning"), { eggs: h2.d, sprite: SEEKER, dress: () => {}, after: async () => { n++; return false; } });
    assert.deepEqual([n, r2.found, r2.done], [1, 1, false], "false: it stops after the first");
  });
  test("a halt while an egg is in the air removes it; the egg stays found", async () => {
    const run = passRun(PCARDS), { d, spots } = hiddenOn(run, 3);
    const r = await K.eggHunt(run, CTX("morning"), { eggs: d, sprite: SEEKER, dress: () => {}, onFind: () => setImmediate(() => run.halt()) });
    const eggs = run.actors.filter((a) => a.name === "egg");
    assert.equal(r.done, false);
    assert.equal(eggs.length, 1);
    assert.ok(eggs[0].gone, "the egg in the air removed");
    assert.equal(spots.filter((s) => s.found).length, 1);
  });
  test("the three fallbacks walk past with the basket (no cards, no egg to find, a dead decoration), with the seeker's frames", async () => {
    const cases = [["no cards", [], (run) => hiddenOn(run).d], ["no target", PCARDS, () => null], ["dead", PCARDS, (run) => Object.assign(hiddenOn(run).d, { dead: true })]];
    for (const [why, cards, eggs] of cases) {
      const run = passRun(cards), e = eggs(run);
      DECOR.forPass = () => cards;
      const r = await K.eggHunt(run, CTX("morning"), { eggs: e, sprite: SEEKER, name: "child", dress: () => {}, frames: { walk: 6, jump: 4 } });
      assert.equal(r.found, 0, why);
      assert.equal(run.actors.filter((a) => a.name === "child").length, 1, `${why}: walks past`);
      assert.ok(run.moves.length >= 1, why);
    }
  });
});

describe("eggs: harePass on a recording run", () => {
  test("hides each egg at the moment it is there (frame set, onHide), at most n a pass; the pannier one fewer each; then the stops", async () => {
    const run = passRun(PCARDS), spots = K.eggSpots(PCARDS, 5).map((s) => ({ ...s, egg: s.i % 3, frame: -1, found: false }));
    const d = K.eggsOn(run, spots, { hidden: true });
    for (const c of PCARDS) d.draw(boxOf(d, c, CTX("dawn")));
    const log = [], stops = [];
    const r = await K.harePass(run, CTX("dawn"), {
      hide: d, n: 3, pannier: K.basketArt().basket, fill: 5, stops: [{ el: "b", x: 700 }],
      onHide: (s, n) => log.push([n, s.frame]), onStop: async (st, a) => { stops.push([st, Math.round(a.x)]); return true; },
    });
    assert.deepEqual(log.map((x) => x[0]), [1, 2, 3], "three this pass");
    assert.ok(log.every(([, f]) => f >= 0), "marked when it is there");
    assert.equal(r.hidden, 3);
    assert.equal(spots.filter((s) => s.frame >= 0).length, 3);
    const pan = run.actors.find((a) => a.name === "hare").fl.kids[0], w = K.basketArt().basket.w;
    assert.equal(pan.img.style.transform, `translateX(${-2 * w}px)`, "5 → 2");
    assert.equal(stops.length, 1, "then the stop");
    assert.equal(stops[0][0].x, 700);
    assert.ok(Math.abs(stops[0][1] - 700) <= 16 / 2 * 2 + 6, `by x (${stops[0][1]})`);
  });
  test("stops with and without onStop (a rest then); with neither eggs nor stops it sniffs and rests; without cards a walk along the bottom", async () => {
    const run = passRun(PCARDS);
    const r = await K.harePass(run, CTX("afternoon"), { stops: [{ el: "a", frac: 0.5 }] });
    assert.equal(r.done, true);
    assert.equal(r.hidden, 0);
    const sniff = passRun(PCARDS);
    assert.equal((await K.harePass(sniff, CTX("afternoon"), {})).done, true);
    assert.equal(sniff.actors.filter((a) => a.name === "hare").length, 1);
    const none = passRun([]);
    const n = await K.harePass(none, CTX("afternoon"), {});
    assert.deepEqual([n.hidden, none.actors.length, "sfFixed" in none.actors[0].dataset], [0, 1, true]);
  });
  test("hareDress: the hare in the weather (ears in the wind, snow on its back, a pannier that empties) for a show's own hare", () => {
    const run = passRun(PCARDS), A = K.hareArt();
    assert.equal(K.hareDress(run, { ...CTX("morning"), condition: "windy" }).sprite, A.hareWind);
    const H = K.hareDress(run, CTX("morning", "snow"), { pannier: K.basketArt().basket, fill: 4 }), el = run.actor(H.sprite, "hare");
    H.dress(el);
    assert.deepEqual(el.worn, ["snow"]);
    assert.equal(el.fl.kids[0].img.style.transform, `translateX(${-4 * K.basketArt().basket.w}px)`);
    H.fill(9);
    assert.equal(el.fl.kids[0].img.style.transform, `translateX(${-5 * K.basketArt().basket.w}px)`, "clamped");
    assert.deepEqual(K.HARE_WALK, { walk: 4, jump: K.HARE_F.jump, stand: K.HARE_F.hop, stoop: K.HARE_F.sniff, slip: K.HARE_F.slip });
  });
});

describe("eggs: from a flyby", () => {
  const flat = (yv) => (t) => ({ u: t, yv });
  test("eggFallPlan: when the flyer is over each spot still to fill, from how high, in the order it passes; only well inside the screen, 30 px under it at least; n", () => {
    const sp = (cx, cy, o = {}) => ({ cx, cy, frame: -1, found: false, ...o });
    const spots = [sp(900, 400), sp(100, 400), sp(500, 400), sp(500, 120), sp(20, 400), sp(700, 400, { frame: 1 }), sp(300, 400, { found: true })];
    const P = K.eggFallPlan(spots, { dir: 1, w: 40, h: 30, path: flat(10), vw: 1000, vh: 1000, n: 9 });
    assert.deepEqual(P.map((p) => p.s.cx), [100, 500, 900], "in passing order; not too near the edge, too close under it, there or found");
    const y = 100 + 15 - 6;
    assert.ok(P.every((p) => Math.abs(p.from - (400 - y)) < 1e-9));
    assert.ok(P.every((p, i) => i === 0 || p.t > P[i - 1].t));
    assert.deepEqual(K.eggFallPlan(spots, { dir: -1, w: 40, h: 30, path: flat(10), vw: 1000, vh: 1000, n: 2 }).map((p) => p.s.cx), [900, 500], "flying left: right first; n");
  });
  test("eggsFall: each egg falls in (eggSet with fall) at its moment of the flight, from under the flyer; nothing while not calm, nor after a scroll", () => {
    const run = passRun(PCARDS), spots = K.eggSpots(PCARDS, 3).map((s) => ({ ...s, egg: s.i, frame: -1 }));
    const d = K.eggsOn(run, spots, { hidden: true });
    for (const c of PCARDS) d.draw(boxOf(d, c, CTX("morning")));
    const fell = [];
    const plan = K.eggsFall(run, d, { dir: 1, w: 30, h: 24, ms: 3000, path: flat(5), high: true, frame: (s) => s.egg + 1, onFall: (s) => fell.push(s) });
    assert.ok(plan.length >= 2, `planned ${plan.length}`);
    assert.deepEqual(run.laters.map(([ms]) => ms), plan.map((p) => p.t * 3000));
    run.laters[0][1]();
    assert.equal(fell.length, 1);
    assert.equal(plan[0].s.frame, plan[0].s.egg + 1);
    const drop = run.fxs.find((a) => a.el === plan[0].s.node && /translateY\(-/.test(a.kf[0].transform || ""));
    assert.ok(drop, "it falls in");
    run.giftGen++;
    run.laters[1][1]();
    assert.equal(plan[1].s.frame, -1, "a scroll came first: left for the next flyby");
    assert.deepEqual(K.eggsFall(passRun(PCARDS, { busy: true }), d, { dir: 1, w: 30, h: 24, ms: 3000 }), [], "not calm: nothing");
  });
});
