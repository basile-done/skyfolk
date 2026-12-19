// The sleigh helper family (src/helpers/sleigh.js): the sleigh's frames (the
// show's rider in the seat, 0–2 reindeer, the show's colours; no figure of
// its own), its painted sprites, and where a gift-bringer stops on its route.
// The passes themselves (fixed to the screen, card-tied, keep-clear, scroll)
// are checked in the browser (tests/browser/sleigh.test.mjs). Runs on the
// fixtures build, whose test-only show names the family.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { testBuilds, helperNames, HELPERS_SRC } from "../../dev/build.mjs";

process.env.SF_MODULE = testBuilds().fixtures;
const { T } = await import("./env.mjs");
const K = T.TOOLKIT;
const NAMES = helperNames().sleigh;

const realCreate = document.createElement;
let painted = 0;
before(() => {
  document.createElement = (t) => (t === "canvas"
    ? { width: 0, height: 0, getContext: () => ({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }), toDataURL: () => `data:image/png;base64,${++painted}` }
    : realCreate(t));
});
after(() => { document.createElement = realCreate; });

describe("sleigh: the family", () => {
  test("loaded with the show that names it; its names in the toolkit; every name carries the family's prefix", () => {
    assert.ok(T.LOADER.helpers.get("sleigh"), "loaded");
    for (const n of ["bringerPass", "bringerStops", "sleighArt", "sleighPass", "sleighAway"]) {
      assert.ok(NAMES.includes(n), n);
      assert.equal(typeof K[n], "function", n);
    }
    for (const n of NAMES) assert.match(n, /^(sleigh|SLEIGH_|bringer)/, `${n}: prefixed, so a show does not shadow it by accident`);
  });
  test("source rules: no top-level let, no clock reads; the passes go through the core (flyby, dropOnCards via flyby, castPass), so the core's limits hold", () => {
    const src = fs.readFileSync(`${HELPERS_SRC}/sleigh.js`, "utf8");
    assert.doesNotMatch(src, /^let\s/m);
    assert.doesNotMatch(src, /\bgetHours\b|\bgetUTCHours\b|new Date\(/);
    assert.match(src, /return flyby\(run, \{/, "the sleigh is a flyby: data-sf-fixed, lowered under the strip");
    assert.match(src, /drop: gifts\.length \?/, "drops only what the show gives");
    assert.match(src, /await castPass\(run, \{/, "the bringer's walk is a cast pass: card-tied, hops out on a halt");
    assert.doesNotMatch(src, /\.animate\(/, "everything animates through the run (transform and opacity, kept clear)");
  });
});

describe("sleigh: its frames", () => {
  test("two gallop frames, 16 px of sleigh and 16 per reindeer (0, 1 or 2), 13 rows; the legs change between frames", () => {
    for (const deer of [0, 1, 2]) {
      const f = K.sleighFrames({ deer }).frames;
      assert.equal(f.length, 2);
      for (const g of f) { assert.equal(g.length, 13); assert.ok(g.every((r) => r.length === 16 + 16 * deer), `${deer} deer`); }
      if (deer) assert.notDeepEqual(f[0], f[1]);
    }
    assert.equal(K.sleighFrames().frames[0][0].length, 48, "two by default");
  });
  test("no figure of its own: without a rider the seat holds a sack, and nothing is skin", () => {
    const f = K.sleighFrames().frames;
    assert.ok(f.every((g) => g.every((r) => !r.includes("s"))), "no skin");
    assert.ok(f[0].slice(5, 7).some((r) => r.includes("l")), "the sack in the seat");
    assert.ok(f.every((g) => g.every((r) => !/[BTDK]/.test(r))), "every template letter coloured");
  });
  test("the show's rider sits in the seat, hidden from the waist down by the sleigh's body", () => {
    const rider = ["ss", "ss", "pp", "pp", "pp", "pp", "pp"];
    const g = K.sleighFrames({ rider, deer: 0, pal: { p: "#7a2a8a" } });
    const seat = g.frames[0].map((r) => r.slice(2, 4));
    const p = Object.keys(g.pal).find((k) => g.pal[k] === "#7a2a8a");
    assert.deepEqual(seat.slice(2, 7), ["ss", "ss", p + p, p + p, p + p], "its top in the seat, its own colour by a digit of its own");
    assert.equal(seat[7], "BB".replace(/B/g, "r"), "the body over its legs");
    assert.equal(g.pal.p, K.PAL.p, "the show's letter is not written over the family's palette");
  });
  test("the show's pal never recolours the family's letters: a letter it gives another colour gets a digit of its own; at most ten", () => {
    const rider = ["bb", "kk", "xx", "..", ".."], g = K.sleighFrames({ rider, deer: 2, pal: { ...K.PAL, b: "#010101", x: "#020202", k: K.PAL.k }, body: "x" });
    const dig = (v) => Object.keys(g.pal).find((k) => /^[0-9]$/.test(k) && g.pal[k] === v);
    const seat = g.frames[0].map((r) => r.slice(2, 4));
    assert.deepEqual(seat.slice(4, 7), [dig("#010101").repeat(2), "kk", dig("#020202").repeat(2)], "the rider's own colours");
    assert.equal(g.pal.b, K.PAL.b, "the reindeer's brown stays");
    assert.ok(g.frames[0].some((r) => r.slice(16).includes("b")), "the reindeer still drawn in it");
    assert.equal(g.frames[0][7].slice(2, 15), dig("#020202").repeat(13), "a body colour by the show's letter");
    const many = Object.fromEntries("ABCDEFGHIJK".split("").map((ch, i) => [ch.toLowerCase(), `#0000${String(i + 10)}`]));
    assert.throws(() => K.sleighFrames({ rider: ["abcdefghij", "k"], pal: { ...many, k: "#00ff99" } }), /at most 10 colours/);
  });
  test("the sleigh's colours: letters or #rrggbb", () => {
    const g = K.sleighFrames({ body: "#112233", trim: "n", wood: "a", deer: 0 });
    const dig = Object.keys(g.pal).find((k) => g.pal[k] === "#112233");
    assert.equal(g.frames[0][7].slice(2, 15), dig.repeat(13));
    assert.equal(g.frames[0][8].slice(1, 14), "n".repeat(13));
    assert.equal(g.frames[0][5].slice(0, 2), "aa");
  });
  test("sleighArt: painted once per set of options, near and far", () => {
    const a = K.sleighArt({ rider: ["kk"] });
    assert.equal(a, K.sleighArt({ rider: ["kk"] }));
    assert.deepEqual([a.sleigh.w, a.sleigh.h, a.sleigh.n, a.far.w, a.far.h], [100, 30, 2, 50, 15]);
    assert.notEqual(K.sleighArt({}), a);
  });
});

describe("sleigh: where the bringer stops", () => {
  const c = (el, left, width, top = 200) => ({ el, left, width, top, l: left, r: left + width });
  const leg = (card, x0, x1) => ({ c: card, x0, x1, y: card.top });
  const A = c("a", 0, 300), B = c("b", 320, 300), C = c("c", 640, 100);
  test("up to n new stops a pass, one per card, on the part of the leg it walks, in walking order; none on a short leg", () => {
    const d = { data: { spots: [] } };
    const legs = [leg(A, 30, 160), leg(B, 350, 480), leg(C, 660, 700)];
    const s = K.sleighStopsOn(d, legs, 2, 28);
    assert.deepEqual(s.map((x) => x.leg), [0, 1]);
    for (const x of s) {
      const g = legs[x.leg];
      assert.ok(x.x > Math.min(g.x0, g.x1) && x.x < Math.max(g.x0, g.x1), "on the walked part");
      assert.equal(x.spot.frame, 0, "waiting");
      assert.ok(Math.abs(x.spot.el === "a" ? x.spot.frac * 300 - x.x : x.spot.frac * 300 + 320 - x.x) < 1, "its place along the card");
    }
    assert.equal(K.sleighStopsOn(d, legs, 1, 28).length, 1, "n");
    assert.deepEqual(K.sleighStopsOn(d, [leg(C, 660, 700)], 2, 28), [], "a leg too short for a stop");
  });
  test("walking leftwards too; a waiting stop already on a card of the route is visited, a filled one is not", () => {
    const left = K.sleighStopsOn({ data: { spots: [] } }, [leg(B, 590, 400)], 2, 28);
    assert.ok(left[0].x < 590 && left[0].x > 400);
    const waiting = { el: "a", frac: 0.5, frame: 0 }, filled = { el: "b", frac: 0.5, frame: 1 };
    const d = { data: { spots: [waiting, filled] } };
    const s = K.sleighStopsOn(d, [leg(A, 30, 270), leg(B, 350, 590)], 2, 28);
    assert.deepEqual(s.map((x) => [x.leg, x.spot === waiting, !!x.fresh]), [[0, true, false]], "the waiting one, no new one on a card that has one");
    assert.deepEqual(K.sleighStopsOn(d, [leg(A, 200, 270)], 2, 28), [], "behind the bringer's start on that leg: not visited");
  });
  test("from: stops that wait in another frame (filled twice by two walkers: hung, then full); new ones start in it", () => {
    const hung = { el: "a", frac: 0.5, frame: 1 }, bare = { el: "b", frac: 0.5, frame: 0 };
    const d = { data: { spots: [hung, bare] } };
    const s = K.sleighStopsOn(d, [leg(A, 30, 270), leg(B, 350, 590), leg(c("c", 640, 300), 660, 900)], 2, 28, 1);
    assert.deepEqual(s.map((x) => [x.leg, x.spot === hung, !!x.fresh, x.spot.frame]), [[0, true, false, 1], [2, false, true, 1]], "the hung one, a new one at frame 1; the bare one is not this walker's");
    assert.deepEqual(K.sleighStopsOn(d, [leg(B, 350, 590)], 2, 28).map((x) => x.spot === bare), [true], "from 0 by default");
    assert.deepEqual(K.sleighStopsOn({ data: { spots: [] } }, [leg(A, 30, 270), leg(B, 350, 590)], 2, 28, 0, ["a"]).map((x) => x.leg), [1], "no new stop on a card to avoid");
  });
  test("bringerStops: the show's stops put up without a walk; every stop shows the frame asked for; n new cards, top rows first, room for the bringer", () => {
    const forPass = T.DECOR.forPass, redraw = T.DECOR.redraw, drawn = [];
    const card = (el, top, left, width, room = 200) => ({ el, top, left, width, l: left, r: left + width, room });
    T.DECOR.forPass = () => [card("low", 400, 0, 300), card("top", 120, 0, 300), card("tight", 120, 320, 300, 10), card("top2", 120, 640, 300)];
    T.DECOR.redraw = (x) => drawn.push(x);
    try {
      const run = { owner: {}, decorate: (spec) => Object.assign(spec, { dead: false, boxes: new Map(), data: spec.data }) };
      const sp = { w: 30, h: 22 }, st = { sprite: sp, id: "socks", from: 1 };
      const d = K.bringerStops(run, st, { frame: 1 });
      assert.equal(d.id, "socks");
      assert.deepEqual(d.data.spots.map((s) => [s.el, s.frame]), [["top", 1], ["top2", 1]], "top rows first, not a card without room");
      assert.equal(K.bringerStops(run, st, { frame: 2, n: 0 }), d, "the same decoration");
      assert.deepEqual(d.data.spots.map((s) => s.frame), [2, 2], "every stop at the frame asked for, no new card");
      assert.equal(d.data.from, 1);
      assert.equal(drawn.length, 2);
      const r2 = { owner: {}, decorate: run.decorate };
      assert.deepEqual(K.bringerStops(r2, { ...st, avoid: ["top"] }, { frame: 1 }).data.spots.map((s) => s.el), ["top2", "low"], "none on a card to avoid");
    } finally { T.DECOR.forPass = forPass; T.DECOR.redraw = redraw; }
  });
  test("bringerStops: the show places its own (o.at: a card and where along it, or one of its decorations: the stop at its middle); none of the family's then unless o.n asks", () => {
    const forPass = T.DECOR.forPass, redraw = T.DECOR.redraw;
    const card = (el, top, left, width) => ({ el, top, left, width, l: left, r: left + width, room: 200 });
    const A = card("a", 120, 0, 300), B = card("b", 120, 320, 300);
    T.DECOR.forPass = () => [A, B];
    T.DECOR.redraw = () => {};
    try {
      const run = { owner: {}, decorate: (spec) => Object.assign(spec, { dead: false, boxes: new Map(), data: spec.data }) };
      const st = { sprite: { w: 28, h: 22 }, id: "shoes" };
      const d = K.bringerStops(run, st, { at: [{ el: "a", frac: 0.25 }] });
      assert.deepEqual(d.data.spots.map((s) => [s.el, s.frac, s.frame]), [["a", 0.25, 0]], "only the show's");
      const under = { dead: false, data: { el: "b" }, boxes: new Map([["b", { card: B, x: 500, w: 60 }]]) };
      K.bringerStops(run, st, { at: [{ decor: under }] });
      const s = d.data.spots.find((x) => x.el === "b");
      assert.ok(Math.abs(s.frac - (530 - 320) / 300) < 1e-9, "at the decoration's middle");
      assert.equal(s.decor, under);
      under.boxes.set("b", { card: B, x: 400, w: 60 });
      assert.equal(K.sleighStopX(s, B), 430, "where the decoration is drawn now (it moved)");
      assert.equal(K.sleighStopX({ el: "a", frac: 0.5 }, A), 150, "frac along the card");
      K.bringerStops(run, st, { at: [{ el: "a", frac: 0.25 }], n: 2 });
      assert.equal(d.data.spots.length, 2, "o.n: new ones only on cards without a stop");
    } finally { T.DECOR.forPass = forPass; T.DECOR.redraw = redraw; }
  });
  test("stops without a picture of the family's: plain data (nothing drawn, no redraw), placed and walked to the same way", () => {
    const forPass = T.DECOR.forPass, redraw = T.DECOR.redraw, drawn = [];
    T.DECOR.forPass = () => [{ el: "a", top: 120, left: 0, width: 300, l: 0, r: 300, room: 200 }];
    T.DECOR.redraw = (x) => drawn.push(x);
    try {
      const run = { owner: {}, decorate: () => assert.fail("no decoration without a picture") };
      const d = K.bringerStops(run, { id: "hand-over" }, { at: [{ el: "a", frac: 0.6 }] });
      assert.deepEqual([d.plain, d.dead, d.data.spots.length, drawn.length], [true, false, 1, 0]);
      assert.equal(K.bringerStops(run, { id: "hand-over" }, { frame: 1 }), d, "the same record per id");
      assert.equal(d.data.spots[0].frame, 1);
      assert.equal(K.sleighStopsOf(run, { id: "hand-over" }), d);
    } finally { T.DECOR.forPass = forPass; T.DECOR.redraw = redraw; }
  });
  test("a change of frames on view comes with a soft dip of the stops (no pop); none when nothing changes", () => {
    const forPass = T.DECOR.forPass, redraw = T.DECOR.redraw, fx = [];
    T.DECOR.forPass = () => [{ el: "a", top: 120, left: 0, width: 300, l: 0, r: 300, room: 200 }];
    T.DECOR.redraw = () => {};
    try {
      const run = { owner: {}, fx: (el, kf, o) => fx.push([el, kf, o]), decorate: (spec) => Object.assign(spec, { dead: false, g: "group", boxes: new Map([["a", {}]]), data: spec.data }) };
      const st = { sprite: { w: 28, h: 22 }, id: "socks", from: 1 };
      K.bringerStops(run, st, { frame: 2 });
      assert.equal(fx.length, 0, "new stops: they grow in");
      K.bringerStops(run, st, { frame: 2 });
      assert.equal(fx.length, 0, "nothing changed");
      K.bringerStops(run, st, { frame: 1 });
      assert.deepEqual([fx.length, fx[0][0], fx[0][2].duration], [1, "group", 300]);
      assert.equal(fx[0][1][0].opacity < 1, true);
    } finally { T.DECOR.forPass = forPass; T.DECOR.redraw = redraw; }
  });
  test("sleighLegs: a waiting stop on any platform is on the route, on the walked part of its leg, whatever the route's luck", () => {
    const card = (el, top, left, width) => ({ el, top, left, width, l: left, r: left + width, room: 200 });
    const cards = [card("a", 100, 0, 300), card("b", 100, 320, 300), card("c", 100, 640, 300), card("d", 400, 0, 460), card("e", 400, 480, 460), card("f", 700, 0, 940)];
    let seed = 7;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    for (const c of cards) for (const frac of [0.1, 0.5, 0.9]) for (const side of [1, -1]) {
      const spot = { el: c.el, frac, frame: 1 }, d = { data: { spots: [spot, { el: "zz", frac: 0.5, frame: 2 }] } };
      const legs = K.sleighLegs(cards, d.data.spots, { from: 1, pad: 22, side, w: 32, vw: 960, vh: 900, rnd });
      assert.ok(legs && legs.length >= 2, "a route");
      assert.ok(legs.some((g) => g.c === c), `${c.el} ${frac} ${side}: its card on the route`);
      for (const g of legs) assert.ok(g.x0 >= g.c.l + 22 - 1e-9 && g.x0 <= g.c.r - 22 + 1e-9 && g.x1 >= g.c.l + 22 - 1e-9 && g.x1 <= g.c.r - 22 + 1e-9, "every leg on its card");
      const on = K.sleighStopsOn(d, legs, 0, 32, 1);
      assert.deepEqual(on.map((x) => x.spot), [spot], `${c.el} ${frac} ${side}: walked to`);
    }
    assert.equal(K.sleighLegs([cards[0]], [], { pad: 22 }), null, "fewer than two cards: none");
    const plain = K.sleighLegs(cards, [], { pad: 22, side: 1, vw: 960, vh: 900, rnd });
    assert.ok(plain.length >= 2, "no waiting stop: the core's route");
  });
  test("new stops a pass: st.n when given; else two when the family draws them, none for stops without a picture (the show's own places)", () => {
    assert.equal(K.sleighFresh({ id: "visit", ms: 500 }), 0, "no picture: no stop of the family's on other cards");
    assert.equal(K.sleighFresh({ id: "x", sprite: { w: 20, h: 12 } }), 2);
    assert.equal(K.sleighFresh({ id: "x", n: 1 }), 1);
    assert.equal(K.sleighFresh({ id: "x", sprite: { w: 20, h: 12 }, n: 0 }), 0);
    const src = fs.readFileSync(`${HELPERS_SRC}/sleigh.js`, "utf8");
    assert.match(src, /sleighStopsOn\(d, legs, sleighFresh\(st\)/, "the pass uses it");
  });
  test("source: the walk's legs come from sleighLegs, on cards with room for the bringer as dressed; onStop is awaited with the stop, the bringer and the cast; the pass tells how it ended", () => {
    const src = fs.readFileSync(`${HELPERS_SRC}/sleigh.js`, "utf8");
    assert.match(src, /const legsOn = \(cs\) => sleighLegs\(cs, /);
    assert.match(src, /legs: legsOn\(cards\)/);
    // what it wears above its head counts (a glow, an umbrella), as in cardPass:
    // else the safety net holds it down into the top of a card just under the line
    assert.match(src, /const need = a\.h - 2 \+ headroom\(a\.el\);/);
    assert.match(src, /legs = legsOn\(cards\.filter\(\(c\) => c\.room >= need\)\)/);
    assert.match(src, /await o\.onStop\(s\.spot, a, C\)/);
    assert.match(src, /const out = \{ dir: side, done: false, filled: \[\] \}/);
    assert.match(src, /out\.done = await castPass\(/);
  });
});

describe("sleigh: the bringer picks up gifts on its path (pickUp)", () => {
  const C0 = { el: "a", top: 200 }, leg = { c: C0, x0: 0, x1: 300, y: 200 };
  const fake = () => {
    const run = { gifts: new Set(), laters: [], fxs: [], gone: [], halted: false, dead: false };
    run.later = (ms, fn) => run.laters.push({ ms, fn });
    run.fx = (el, kf) => { run.fxs.push({ el, kf }); return { finished: Promise.resolve() }; };
    run.vanish = (g) => { run.gone.push(g); run.gifts.delete(g); };
    return run;
  };
  const gift = (x, card = "a", top = 200) => ({ el: { sq: {} }, card, x, top });
  test("the gifts on the walked part of this leg's card, each when the walker reaches it; none behind it, past where it stops, or on another card", () => {
    const run = fake(), C = { halted: false };
    const on = gift(150), behind = gift(40), past = gift(260), other = gift(150, "b"), lower = gift(150, "a", 260);
    for (const g of [on, behind, past, other, lower]) run.gifts.add(g);
    K.sleighPickUp(run, C, leg, 60, 240, 60);
    assert.deepEqual(run.laters.map((l) => Math.round(l.ms)), [1500], "one, reached after 90 px at 60 px/s");
    run.laters[0].fn();
    assert.deepEqual(run.gone, [on]);
    assert.equal(run.fxs.length, 1, "a little lift as it goes");
  });
  test("walking leftwards too; nothing once halted or already gone", () => {
    const run = fake(), C = { halted: false }, a = gift(100), b = gift(200);
    run.gifts.add(a); run.gifts.add(b);
    K.sleighPickUp(run, C, leg, 250, 50, 100);
    assert.deepEqual(run.laters.map((l) => Math.round(l.ms)), [1500, 500]);
    C.halted = true;
    run.laters.forEach((l) => l.fn());
    assert.deepEqual(run.gone, [], "halted: nothing picked up");
    const r2 = fake(), g = gift(100);
    r2.gifts.add(g);
    K.sleighPickUp(r2, { halted: false }, leg, 0, 200, 100);
    r2.gifts.delete(g);
    r2.laters[0].fn();
    assert.deepEqual(r2.gone, [], "faded already: left alone");
  });
  test("source: off by default; every walk of the bringer goes through it when o.pickUp is set", () => {
    const src = fs.readFileSync(`${HELPERS_SRC}/sleigh.js`, "utf8");
    assert.match(src, /const walk = \(a, g, x1\) => \{ if \(o\.pickUp\) sleighPickUp\(run, C, g, a\.x, x1, a\.speed\); return C\.walk\(a, g, x1\); \};/);
    const body = src.slice(src.indexOf("async function bringerPass"), src.indexOf("const sleighFresh"));
    assert.doesNotMatch(body.replace("return C.walk(a, g, x1)", ""), /C\.walk\(/, "no walk around it");
    assert.match(src, /sleighSlip\(run, C, a, F\.slip, out\.dir, g, o\.pickUp\)/, "the slip's slide picks up too");
  });
  test("Crăciun's Santa picks up; the other bringers do not (unchanged)", () => {
    const src = (id) => fs.readFileSync(new URL(`../../src/seasons/${id}.js`, import.meta.url), "utf8");
    assert.match(src("craciun-ro"), /name: "santa", side, look, speed: 70, frames: \{ walk: 4, jump: 4, slip: 5 \}, pickUp: true/);
    for (const id of ["christmas-us", "weihnachten-de", "noel-fr", "natal-pt", "nova-godina-rs", "jour-de-l-an-fr", "silvester-de"]) assert.doesNotMatch(src(id), /pickUp/, id);
  });
});

