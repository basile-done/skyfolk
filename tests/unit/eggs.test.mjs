// The eggs helper family (src/helpers/eggs.js): the eggs' frames in the
// show's colours and patterns (whole, cracked, shells), where eggs go on
// the cards, how a seeker finds them by the light, the eggs on and half
// behind the cards with their glint (a soft fade, never a flash), an egg
// appearing, changing, going and falling (never from above the keep-clear
// line), the basket by its fill and the plain brown hare. The hare's pass
// and the hunt on a page: tests/browser/eggs.test.mjs. Runs on the fixtures
// build, whose test-only show names the family.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { writeTestBuilds, helperNames, HELPERS_SRC } from "../../dev/build.mjs";

process.env.SF_MODULE = writeTestBuilds().fixtures;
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
    for (const n of ["eggArt", "eggFrame", "eggSpots", "eggsOn", "eggSet", "eggHunt", "eggSense", "basketArt", "basketOn", "basketFill", "hareArt", "harePass"]) {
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
    assert.doesNotMatch(src, /\b(Saturday|Sunday|Romania|Paște|paste|Ostern|Pasen|Pâques|Vaskrs)\b/i, "no day rule or custom of one country");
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
  test("the glint: only on hidden eggs at dawn, dusk and night; a soft round (every ramp EGG_RAMP ms or more, 0.9 at most); a redraw cancels the last drawing's", () => {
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
      assert.ok(ramps(g[0].kf, g[0].o.duration).every((r) => r >= K.EGG_RAMP), `${p}: ${ramps(g[0].kf, g[0].o.duration)}`);
      assert.ok(g[0].kf.every((k) => k.opacity <= 0.9));
      assert.ok(b.el.children.some((c) => "eggGlint" in c.dataset));
    }
    assert.ok(run.fxs.slice(0, -1).every((a) => a.cancelled), "the earlier drawings' glints cancelled");
    const standing = K.eggsOn(fakeRun(CARDS), [{ el: "a", frac: 0.3, frame: 0 }], { id: "standing" });
    const r2 = fakeRun(CARDS), s2 = K.eggsOn(r2, [{ el: "a", frac: 0.3, frame: 0 }], { id: "standing" });
    s2.draw(boxOf(s2, CARDS[0], CTX("dusk")));
    assert.equal(r2.fxs.length, 0, "eggs standing on a card do not glint");
    assert.ok(standing);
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
