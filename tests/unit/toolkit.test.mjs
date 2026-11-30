// The season toolkit's pure helpers (core/20-art.js, core/70-toolkit.js):
// building frames, snow on a sprite, card picking. dev/SEASONS.md ("The
// toolkit") documents each contract.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "./env.mjs";

const K = T.TOOLKIT;

describe("toolkit: building frames", () => {
  test("blank, stamp and dots keep the grid's size", () => {
    assert.deepEqual(K.blank(3, 2), ["...", "..."]);
    assert.deepEqual(K.stamp(["....", "...."], ["ab", ".c"], 1, 0), [".ab.", "..c."]);
    assert.deepEqual(K.stamp(["..", ".."], ["ab"], 1, 1), ["..", ".a"], "what falls outside is cut");
    assert.deepEqual(K.dots(["...", "..."], [[0, 0, "x"], [5, 0, "y"], [1, 1, "z"]]), ["x..", ".z."]);
    assert.deepEqual(K.dots(["...", "..."], [[0, 0, "x"]], 1, 1), ["...", ".x."], "at an offset");
  });
  test("mirror and padTo", () => {
    assert.deepEqual(K.mirror(["ab.", ".cd"]), [".ba", "dc."]);
    assert.deepEqual(K.padTo(["a", "abc"], 3), ["a..", "abc"]);
  });
});

describe("toolkit: snowTop", () => {
  const F = ["..a", ".aa", "aaa"];
  test("on the outlined grid: the top pixel of each column within maxRow", () => {
    assert.deepEqual(K.snowTop([F], { maxRow: 1 })[0], [".....", "...n.", "..n..", ".....", "....."]);
    assert.deepEqual(K.snowTop([F])[0], [".....", "...n.", "..n..", ".n...", "....."], "maxRow 3 by default");
    assert.equal(K.snowTop([F, F]).length, 2, "one overlay per frame");
  });
  test("thick: the outline pixel above is white too", () => {
    assert.deepEqual(K.snowTop([F], { maxRow: 1, thick: 2 })[0], ["...n.", "..nn.", "..n..", ".....", "....."]);
  });
  test("rel: rows counted from the figure's top; skip: bare columns", () => {
    const G = ["...", "..a", ".ba"];
    assert.deepEqual(K.snowTop([G], { maxRow: 0 })[0], [".....", ".....", ".....", ".....", "....."], "row 1 is below row 0");
    assert.deepEqual(K.snowTop([G], { maxRow: 0, rel: true })[0], [".....", ".....", "...n.", ".....", "....."]);
    assert.deepEqual(K.snowTop([G], { maxRow: 1, rel: true, skip: "b" })[0], [".....", ".....", "...n.", ".....", "....."], "not on the stick");
  });
  test("on: the top two rows of the parts in those colours (a hat)", () => {
    const snow = K.snowTop([["..ff..", ".ffff.", "..ss.."]], { on: "f" })[0];
    assert.deepEqual([snow.length, snow[0].length], [5, 8], "the outlined grid");
    assert.deepEqual(snow, ["........", "...nn...", "..n..n..", "........", "........"]);
    assert.deepEqual(K.snowTop([["..ss.."]], { on: "f" })[0], ["........", "........", "........"], "no such colour: bare");
  });
});

describe("toolkit: drawing pictures", () => {
  const sp = { url: "data:x", w: 6, h: 4, n: 3 };
  test("frameHtml: whole pixels, a clipped window on the frame, pixelated", () => {
    const h = K.frameHtml(sp, 2, 3.6, 1.2, { cls: "kid", attrs: 'data-k="1"' });
    assert.match(h, /^<div class="kid" data-k="1" style="position:absolute;left:4px;top:1px;width:6px;height:4px;">/);
    assert.match(h, /overflow:hidden/);
    assert.match(h, /width="18" height="4"/, "the whole strip in the window");
    assert.match(h, /image-rendering:pixelated;transform:translateX\(-12px\)/);
    assert.doesNotMatch(h, /scaleX/);
  });
  test("frameHtml: flip mirrors the window, foot puts the box's origin at its feet", () => {
    const h = K.frameHtml(sp, 0, 0, 0, { flip: true, foot: true });
    assert.match(h, /^<div style="[^"]*transform-origin:50% 100%;">/);
    assert.match(h, /overflow:hidden;transform-origin:50% 100%;transform:scaleX\(-1\)"/);
  });
  test("imgHtml: the whole image, placed at whole pixels", () => {
    const h = K.imgHtml(sp, 2.5, 7, { cls: "a", style: "transform:rotate(3deg)" });
    assert.match(h, /^<img alt="" class="a" src="data:x" width="18" height="4" style="position:absolute;[^"]*image-rendering:pixelated;left:3px;top:7px;transform:rotate\(3deg\)">$/);
  });
});

describe("toolkit: picking cards", () => {
  const card = (name, left, top, width = 200) => ({ el: name, left, top, width, height: 100, l: left, r: left + width });
  const A = card("a", 300, 104), B = card("b", 10, 100), C = card("c", 10, 400), D = card("d", 10, 700), N = card("n", 600, 120, 60);
  test("byTop: rows (tops within 8 px) top first, then left to right", () => {
    assert.deepEqual(K.byTop([C, A, B]).map((c) => c.el), ["b", "a", "c"]);
    assert.deepEqual(K.byTop([C, A, B], (c) => c !== A).map((c) => c.el), ["b", "c"]);
  });
  test("upperCards: wide enough, top in the upper part of the screen", () => {
    assert.deepEqual(K.upperCards([D, C, N, A, B]).map((c) => c.el), ["b", "a", "c"]);
    assert.deepEqual(K.upperCards([C, A, B], 90, 0.4).map((c) => c.el), ["b", "a"]);
    assert.deepEqual(K.upperCards([N, A], 50).map((c) => c.el), ["a", "n"]);
  });
  test("keepChoice: the chosen ones first, topped up once, kept across calls", () => {
    const chosen = new Set(["c"]);
    assert.deepEqual(K.keepChoice([A, B, C], chosen, 2).map((c) => c.el), ["c", "b"]);
    assert.deepEqual([...chosen].sort(), ["b", "c"]);
    assert.deepEqual(K.keepChoice([A, C], chosen, 2).map((c) => c.el), ["c", "a"], "b gone: topped up with a");
    assert.deepEqual(K.keepChoice([A, B], new Set(), 2, () => false), [], "ok false: never topped up");
  });
  test("pickCard: never its own card or one in avoid; room and tall preferred", () => {
    const one = () => 0;
    assert.equal(K.pickCard([A, B, C], 100, { rnd: one }).el, "b");
    assert.equal(K.pickCard([A, B, C], 100, { rnd: one, own: "b", avoid: ["a"] }).el, "c");
    assert.equal(K.pickCard([A, B, C], 300, { rnd: one }), null, "none wide enough");
    assert.equal(K.pickCard([D], 100), null, "too low on the screen");
    assert.equal(K.pickCard([A, B, C], 100, { rnd: one, room: 200 }).el, "c", "room above preferred");
    assert.equal(K.pickCard([A, B], 100, { rnd: one, room: 200 }).el, "b", "else any");
    assert.equal(K.pickCard([{ ...A, room: 250 }, { ...C, room: 120 }], 100, { rnd: one, room: 200 }).el, "a", "room as measured under the keep-clear line (card.room), not from the top bar");
    const own = card("own", 0, 40, 600), under = card("u", 10, 160);
    assert.equal(K.pickCard([own, under, C], 100, { rnd: one, own: "own", tall: 50 }).el, "c", "not right under the weather card");
    assert.equal(K.pickCard([own, under], 100, { rnd: one, own: "own", tall: 50 }).el, "u", "unless nothing else fits");
  });
  test("boxesOf, firstBox: none once the decoration is gone", () => {
    const d = { dead: false, boxes: new Map([[1, "x"], [2, "y"]]) };
    assert.deepEqual(K.boxesOf(d), ["x", "y"]);
    assert.equal(K.firstBox(d), "x");
    assert.deepEqual(K.boxesOf({ ...d, dead: true }), []);
    assert.equal(K.firstBox(null), null);
  });
});
