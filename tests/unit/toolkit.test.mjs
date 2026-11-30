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
