// The sleigh helper family (src/helpers/sleigh.js): the sleigh's frames (the
// show's rider in the seat, 0–2 reindeer, the show's colours; no figure of
// its own), its painted sprites, and where a gift-bringer stops on its route.
// The passes themselves (fixed to the screen, card-tied, keep-clear, scroll)
// are checked in the browser (tests/browser/sleigh.test.mjs). Runs on the
// fixtures build, whose test-only show names the family.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { writeTestBuilds, helperNames, HELPERS_SRC } from "../../dev/build.mjs";

process.env.SF_MODULE = writeTestBuilds().fixtures;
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
    assert.deepEqual(seat.slice(2, 7), ["ss", "ss", "pp", "pp", "pp"], "its top in the seat");
    assert.equal(seat[7], "BB".replace(/B/g, "r"), "the body over its legs");
    assert.equal(g.pal.p, "#7a2a8a");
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
});
