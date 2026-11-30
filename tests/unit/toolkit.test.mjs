// The season toolkit's pure helpers (core/20-art.js, core/70-toolkit.js):
// building frames, snow on a sprite, card picking, wind, tiled strips, a
// directed puff. dev/SEASONS.md ("The toolkit") documents each contract.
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

describe("toolkit: wind, a shared look", () => {
  test("windOf: 0 wet in the rain family, 1 a breeze, 2 windy (in any family), 3 a storm; 1 without a context", () => {
    assert.equal(K.windOf({ family: "rain", condition: "rainy" }), 0);
    assert.equal(K.windOf({ family: "rain", condition: "pouring" }), 0);
    assert.equal(K.windOf({ family: "clear", condition: "sunny" }), 1);
    assert.equal(K.windOf({ family: "snow", condition: "snowy" }), 1);
    assert.equal(K.windOf({ family: "fog", condition: "fog" }), 1);
    assert.equal(K.windOf({ family: "partly", condition: "windy" }), 2);
    assert.equal(K.windOf({ family: "cloudy", condition: "windy-variant" }), 2);
    assert.equal(K.windOf({ family: "storm", condition: "lightning-rainy" }), 3);
    assert.equal(K.windOf({ family: "storm", condition: "windy" }), 3, "a storm stays a storm");
    assert.equal(K.windOf(undefined), 1);
    for (const c of Object.keys(T.SF.FAMILY)) assert.ok([0, 1, 2, 3].includes(K.windOf({ family: T.SF.FAMILY[c], condition: c })), c);
  });
  test("WIND_SWAY: wider and faster with each level", () => {
    assert.equal(K.WIND_SWAY.length, 4);
    for (let i = 1; i < 4; i++) assert.ok(K.WIND_SWAY[i].deg > K.WIND_SWAY[i - 1].deg && K.WIND_SWAY[i].ms < K.WIND_SWAY[i - 1].ms, `${i}`);
  });
  test("sway: an endless alternating turn at the level's angle and pace, out of step; k, origin and base", () => {
    const calls = [], el = { style: {}, animate: (kf, o) => { calls.push({ kf, o }); return "anim"; } };
    assert.equal(K.sway(el, 2), "anim");
    const { kf, o } = calls[0], { deg, ms } = K.WIND_SWAY[2];
    assert.deepEqual(kf, [{ transform: `rotate(${-deg}deg)` }, { transform: `rotate(${deg}deg)` }]);
    assert.equal(o.iterations, Infinity);
    assert.equal(o.direction, "alternate");
    assert.ok(o.duration >= ms * 0.85 && o.duration <= ms * 1.15 && o.delay <= 0 && o.delay >= -ms);
    assert.equal(el.style.transformOrigin, undefined, "the origin is left alone");
    K.sway(el, 9, { k: 0.5, origin: "50% 100%", base: "scaleX(-1)" });
    assert.deepEqual(calls[1].kf, [{ transform: `scaleX(-1) rotate(${-K.WIND_SWAY[3].deg / 2}deg)` }, { transform: `scaleX(-1) rotate(${K.WIND_SWAY[3].deg / 2}deg)` }], "clamped to a storm, half the angle, after the base");
    assert.equal(el.style.transformOrigin, "50% 100%");
    K.sway(el, -1);
    assert.match(calls[2].kf[1].transform, new RegExp(`rotate\\(${K.WIND_SWAY[0].deg}deg\\)`), "below 0: wet");
  });
});

describe("toolkit: a strip of tiles along a card edge", () => {
  const sp = { url: "data:t", w: 16, h: 5, n: 2 };
  test("tilesHtml: whole tiles of one frame from the left, the last cut by the strip, pixelated", () => {
    const h = K.tilesHtml(sp, 1, 40, 2.4, 3.6, { cls: "water", attrs: 'data-k="2"' });
    assert.match(h, /^<div class="water" data-k="2" style="position:absolute;left:2px;top:4px;width:40px;height:5px;overflow:hidden;">/);
    assert.equal((h.match(/<img /g) || []).length, 3, "40 px: 3 tiles of 16, the last cut");
    assert.deepEqual([...h.matchAll(/left:(\d+)px;top:0;width:16px/g)].map((m) => +m[1]), [0, 16, 32]);
    assert.equal((h.match(/width="32" height="5"/g) || []).length, 3, "each tile a window on the whole sheet");
    assert.equal((h.match(/image-rendering:pixelated;transform:translateX\(-16px\)/g) || []).length, 3, "frame 1 on every tile");
    assert.equal((K.tilesHtml(sp, 0, 4).match(/<img /g) || []).length, 1, "narrower than a tile: one, cut");
  });
  const fakeStrip = (n) => {
    const imgs = Array.from({ length: n }, () => ({ style: {}, anims: [], animate(kf, o) { this.anims.push({ kf, o }); return this.anims.length; } }));
    return { imgs, querySelectorAll: (q) => (q === "img" ? imgs : []) };
  };
  test("setTiles and cycleTiles: every tile shows the frame, or steps through the frames together", () => {
    const el = fakeStrip(3);
    K.setTiles(el, sp, 1);
    assert.deepEqual(el.imgs.map((i) => i.style.transform), ["translateX(-16px)", "translateX(-16px)", "translateX(-16px)"]);
    assert.deepEqual(K.cycleTiles(el, sp, 0, 1, 900), [], "one frame: nothing to step");
    assert.equal(K.cycleTiles(el, sp, 2, 2, 800).length, 3);
    for (const img of el.imgs) {
      assert.deepEqual(img.anims[0].kf, [{ transform: "translateX(-32px)" }, { transform: "translateX(-64px)" }]);
      assert.deepEqual(img.anims[0].o, { duration: 800, easing: "steps(2)", iterations: Infinity }, "the same timing on every tile: in step");
    }
    K.setTiles(null, sp, 0); // nothing there: no error
  });
  test("edgeStrip: one decoration along the top (or bottom) edge, the card's width less the inset; a look and frames per box", () => {
    let spec = null;
    const run = { decorate: (s) => { spec = s; return "d"; } };
    const looks = { calm: sp, full: { ...sp, h: 7 } };
    assert.equal(K.edgeStrip(run, "stream", { h: 7, sprite: (box) => (box.ctx.family === "rain" ? looks.full : looks.calm), frames: () => [0, 2], ms: 700 }), "d");
    assert.deepEqual([spec.id, spec.zone, spec.h, spec.inset, spec.sink], ["stream", "top", 7, 0, 3]);
    const card = (el, top, width) => ({ el, top, left: 0, width, l: 0, r: width });
    assert.deepEqual(spec.pick([card("b", 300, 200), card("a", 100, 300)]).map((c) => c.el), ["a"], "default: the top card");
    assert.deepEqual(spec.pick([card("c", 50, 300), card("a", 100, 300)]).map((c) => c.el), ["a"], "kept across redraws");
    const strip = fakeStrip(0), box = { w: 40, h: 7, i: 0, ctx: { family: "rain" }, el: { set innerHTML(v) { this.html = v; }, get firstChild() { return strip; } } };
    spec.draw(box);
    assert.match(box.el.html, /^<div style="position:absolute;left:0px;top:0px;width:40px;height:7px;/, "the full look fills the box");
    box.ctx = { family: "clear" };
    spec.draw(box);
    assert.match(box.el.html, /top:2px;width:40px;height:5px;/, "a lower look sits on the box's floor");
    K.edgeStrip(run, "furrow", { h: 5, edge: "bottom", inset: 6, sink: 1, max: 2, minW: 250, sprite: () => sp });
    assert.deepEqual([spec.zone, spec.inset, spec.sink], ["bottom", 6, 1]);
    assert.deepEqual(spec.pick([card("a", 100, 200), card("b", 200, 300), card("c", 300, 260)]).map((c) => c.el), ["b", "c"], "max 2, at least minW wide");
  });
});

describe("toolkit: puff", () => {
  const fakeRun = () => {
    const made = [], stage = { appendChild: (p) => made.push(p) };
    return { made, stage, fx: (el, kf) => { el.kf = kf; return { finished: new Promise(() => {}) }; } };
  };
  const ends = (p) => /translate\(([-\d.]+)px,([-\d.]+)px\) scale\(\.5\)/.exec(p.kf[1].transform).slice(1).map(Number);
  test("a directed puff: dx, dy drift every particle; the start is held away from the zone by the drift up", () => {
    const run = fakeRun(), y0 = T.KEEP.y + 200;
    K.puff(run, 300, y0, { n: 20, spread: 4, dx: 30, dy: -12 });
    assert.equal(run.made.length, 20);
    for (const p of run.made) {
      const [dx, dy] = ends(p);
      assert.ok(dx >= 28 && dx <= 32, `dx ${dx}`);
      assert.ok(dy >= -25 && dy <= -15, `dy ${dy}`);
    }
    const high = fakeRun();
    K.puff(high, 300, T.KEEP.y, { n: 1, dy: -12 });
    const base = /translate\(([-\d.]+)px,([-\d.]+)px\)/.exec(high.made[0].kf[0].transform).slice(1).map(Number);
    assert.ok(base[1] >= T.KEEP.y + 16 + 12 - 2, `held ${base[1] - T.KEEP.y} px under the line`);
  });
});
