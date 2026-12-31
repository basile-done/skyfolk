// The season toolkit's pure helpers (core/20-art.js, core/70-toolkit.js, the helper families of src/helpers/):
// building frames, snow on a sprite, dark glasses, card picking, wind, tiled strips, routes, arcs, a
// directed puff, a scene's stop, the shared firefly, an ember fire, doors, a steady glow, the church outline and its cross.
// dev/SEASONS.md ("The toolkit") documents each contract.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, seeded } from "./env.mjs";

const K = T.TOOLKIT;
const { looks, SF } = T;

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

describe("toolkit: the hand on the umbrella", () => {
  // 12 wide, 20 tall: a head (rows 0-7), a red coat (8-14), legs; hand: where its own hand is
  const body = (hand, ch = "s") => { const f = Array.from({ length: 20 }, (_, y) => (y < 8 ? "..kkkkkkkk.." : y < 15 ? "..rrrrrrrr.." : "..kk....kk..")); f[3] = `..kk${ch.repeat(6)}..`; f[4] = f[3]; return hand ? K.dots(f, [[...hand, ch]]) : f; };
  const fist = (g) => g.cells.filter(([, , c]) => c === "H").map(([c, r]) => [c, r]), sleeve = (g) => g.cells.filter(([, , c]) => c === "J");
  test("beside the body: the fist on the shaft (column 8) in the holder's skin, no sleeve where the coat is next to it", () => {
    const g = K.umbrellaGrip({ frames: [body()] }, 2, -3); // the shaft at column 10, the coat's edge at 9
    assert.deepEqual(fist(g), [[8, 13], [8, 14], [9, 13], [9, 14]]);
    assert.equal(sleeve(g).length, 0);
    assert.deepEqual([g.skin, g.sleeve, g.rows], [K.PAL.s, K.PAL.r, 17]);
  });
  test("clear of the body: a sleeve of its coat reaches the fist, on the body's side", () => {
    const g = K.umbrellaGrip({ frames: [body()] }, 5, -3), left = K.umbrellaGrip({ frames: [body()] }, -10, -3);
    assert.deepEqual([...new Set(sleeve(g).map(([c]) => c))], [7, 6, 5]);
    assert.deepEqual([...new Set(sleeve(left).map(([c]) => c))], [9, 10, 11]);
    assert.deepEqual(fist(left).map(([c]) => c), [8, 8, 7, 7]);
  });
  test("its own hand at the shaft in every step holds it there, the shaft drawn down to a lower one; a swinging hand does not", () => {
    const low = body([10, 14]), g = K.umbrellaGrip({ frames: [low, low, low, low] }, 2, -3);
    assert.deepEqual([fist(g)[0], g.rows], [[8, 17], 20]);
    assert.equal(fist(K.umbrellaGrip({ frames: [low, body(), low, body()] }, 2, -3))[0][1], 13);
    assert.equal(fist(K.umbrellaGrip({ frames: [low, low, low, low] }, 2, -3, 11))[0][1], 11, "a row asked for");
  });
  test("another letter for the skin, and a palette of the show's own", () => {
    assert.equal(K.umbrellaGrip({ frames: [body(null, "S")], pal: { S: "#8a5a3c" } }, 2, -3).skin, "#8a5a3c");
    assert.equal(K.umbrellaGrip({ frames: [body()], pal: { s: "#c68a5e" } }, 2, -3).skin, "#c68a5e");
  });
  test("an umbrella placed high: the fist is level with the shoulder, not beside the head, with a sleeve to it", () => {
    const g = K.umbrellaGrip({ frames: [body()] }, 4, -10); // row 13 would be the face
    assert.deepEqual([fist(g)[0], g.rows], [[8, 19], 22]);
    assert.ok(sleeve(g).length > 0);
  });
  test("a hand at the shaft's end in a later frame only (a pose for the umbrella) is where the fist goes", () => {
    const f = body();
    assert.equal(fist(K.umbrellaGrip({ frames: [f, f, f, f, body([10, 13])] }, 2, -3))[0][1], 16);
  });
  test("a mask: the skin of the hands, not of the mask; an animal: its own colour", () => {
    const mask = K.dots(body(null, "M"), [[9, 13, "s"]]), fur = body(null, "k");
    assert.equal(K.umbrellaGrip({ frames: [mask], pal: { M: "#cf9455" } }, 2, -3).skin, K.PAL.s);
    assert.equal(K.umbrellaGrip({ frames: [fur.map((r) => r.replace(/[^.]/g, "e"))], pal: { e: "#8c8c90" } }, 2, -3).skin, "#8c8c90");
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
  test("frameHtml: filter on the box, after the window's cut (a halo round the figure, past the frame's edges)", () => {
    const h = K.frameHtml(sp, 1, 0, 0, { filter: "drop-shadow(0 0 3px red)", style: "opacity:.5" });
    assert.match(h, /^<div style="[^"]*;filter:drop-shadow\(0 0 3px red\);opacity:.5">/, "on the outer box");
    assert.equal((h.match(/filter:/g) || []).length, 1, "and nowhere else (not on the cut picture)");
    assert.doesNotMatch(K.frameHtml(sp, 1), /filter/);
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
  test("pickCard: the free space up to the card right above, not only up to the line (a card close above)", () => {
    const one = () => 0;
    // both have 200 px under the keep-clear line; X has a tile 8 px above it, Y open sky
    const X = { ...card("x", 10, 300), room: 200, free: 8 }, Y = { ...card("y", 300, 310), room: 210, free: 120 };
    assert.equal(K.pickCard([X, Y], 100, { rnd: one, room: 72 }).el, "y", "the cascata's 72 px: not under a card 8 px above");
    assert.equal(K.pickCard([X], 100, { rnd: one, room: 72 }).el, "x", "none free: still a card (the show plays)");
    assert.equal(K.pickCard([X, Y], 100, { rnd: one }).el, "x", "no room asked: as before");
  });
  test("pickCard and keepChoice: cards with a blank spot above them first (#81)", () => {
    const one = () => 0, txt = (l, r) => ({ l, r, t: 270, b: 292, k: 1 });
    // P: text right across the band above it; Q: text only at its left end
    const P = { ...card("p", 10, 300, 300), room: 200, free: 8, ink: [txt(10, 310)] }, Q = { ...card("q", 330, 300, 300), room: 200, free: 8, ink: [txt(330, 400)] };
    assert.equal(K.pickCard([P, Q], 120, { rnd: one, room: 50 }).el, "q");
    assert.equal(K.pickCard([P, Q], 120, { rnd: one, room: 50, spot: { w: 260, up: 50 } }).el, "p", "a spot wider than Q's blank part: neither, byTop");
    assert.equal(K.pickCard([P, Q], 120, { rnd: one, room: 50, spot: null }).el, "p", "spot null: no preference");
    const spot = { zone: "centre-top", w: 80, h: 52, sink: 2 };
    assert.deepEqual(K.keepChoice([P, Q], new Set(), 1, undefined, spot).map((c) => c.el), ["q"]);
    assert.deepEqual(K.keepChoice([P, Q], new Set(), 1, undefined, { ...spot, zone: "top" }).map((c) => c.el), ["p"], "a strip: byTop");
    assert.deepEqual(K.keepChoice([P, Q], new Set(["p"]), 1, undefined, spot).map((c) => c.el), ["p"], "a choice already made is kept");
    T.DECOR.picking = spot;
    try { assert.deepEqual(K.keepChoice([P, Q], new Set(), 1).map((c) => c.el), ["q"], "inside a decoration's pick: its own spot"); } finally { T.DECOR.picking = null; }
    assert.deepEqual(K.blankFirst([P, Q], spot).map((c) => c.el), ["q", "p"]);
    assert.deepEqual(K.blankFirst([P, Q], null).map((c) => c.el), ["p", "q"]);
    let asked = 0;
    assert.deepEqual(K.blankFirst([P, Q], () => (asked++, spot)).map((c) => c.el), ["q", "p"], "a spot given by a function (#119)");
    assert.deepEqual(K.blankFirst([card("a", 0, 300, 300), card("b", 330, 300, 300)], () => (asked++, spot)).map((c) => c.el), ["a", "b"], "no card measured: the list as given");
    assert.equal(asked, 1, "the function is called only when a card is measured (a pure layout's painted sizes)");
  });
  test("turnReach: how far a turned picture reaches past its box", () => {
    assert.deepEqual(K.turnReach(20, 100, [0]), { t: 0, l: 0, r: 0 });
    // lying: turned -90° about its foot (bottom centre), then 9 px up
    assert.deepEqual(K.turnReach(20, 100, [-90], { dy: -9 }), { t: 0, l: 90, r: 0 });
    const sw = K.turnReach(20, 100, [-12, 12]);
    assert.ok(sw.l === sw.r && sw.l > 10 && sw.l < 25 && sw.t >= 0 && sw.t <= 3, JSON.stringify(sw));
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

describe("toolkit: a steady glow, and the church family (churchRows, plainCross, roofSnow)", () => {
  test("steadyGlowHtml: glowHtml's glow held still (no pulse), with a fixed opacity, another gradient and more attributes", () => {
    const h = K.steadyGlowHtml(26, 20, 10.4, { opacity: 0.6, bg: "radial-gradient(red,blue)", attrs: 'data-look="x"' });
    assert.match(h, /^<div class="glow" data-look="x" style="width:26px;height:26px;left:7px;top:-3px;animation:none;opacity:0.6;background:radial-gradient\(red,blue\)"><\/div>$/);
    assert.equal(K.steadyGlowHtml(10, 5, 5), '<div class="glow" style="width:10px;height:10px;left:0px;top:0px;animation:none"></div>');
  });
  test("plainCross: a stem of three, the bar across the middle one, nothing else", () => {
    const g = K.grid(5, 4);
    K.plainCross(g, 2, 0, "k");
    assert.deepEqual(K.out(g), ["..k..", ".kkk.", "..k..", "....."]);
  });
  test("churchRows: an outline (walls, roof, openings) with the plain cross on the tower and nothing else above the roof", () => {
    const c = K.churchRows(19, 23, { nave: 5, lit: 1 });
    assert.deepEqual([c[0].length, c.length], [19, 23]);
    assert.ok(/^[.UVKLC]+$/.test(c.join("")));
    assert.deepEqual(c.slice(0, 3).map((r) => r.replace(/\./g, "")), ["C", "CCC", "C"]);
    assert.ok(c.slice(3).every((r) => !r.includes("C")), "the cross only on top");
    assert.equal(c.join("").split("L").length - 1, 2, "one lit window (two pixels tall)");
    assert.equal(K.churchRows(19, 23).join("").includes("L"), false, "no lit window unless asked");
    const bell = K.churchRows(19, 23, { bell: true });
    for (let y = 11; y < 14; y++) assert.equal(bell[y].slice(3, 6), "KKK", "an open belfry");
    const tall = K.churchRows(19, 37, { slit: true });
    assert.equal([tall[18][4], tall[19][4]].join(""), "KK", "a slit window lower down the tower");
  });
  test("roofSnow: the top pixel of each column turns white when it is a roof's, below row from (the cross stays bare)", () => {
    const rows = ["..C..", ".CCC.", "..C..", ".VVV.", "VUUUV", "UUUUU"];
    assert.deepEqual(K.roofSnow(rows, "V", 3), ["..C..", ".CCC.", "..C..", ".nnn.", "nUUUn", "UUUUU"]);
    assert.deepEqual(K.roofSnow(rows, "V"), ["..C..", ".CCC.", "..C..", ".VVV.", "nUUUn", "UUUUU"], "from the top: the cross's columns keep their roof");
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

describe("toolkit: a group on a route", () => {
  const card = (l, r, top = 300) => ({ l, r, top });
  const legs = [{ x0: 100, x1: 240, y: 300, c: { l: 74, r: 400 } }, { x0: 300, x1: 420, y: 260, c: { l: 274, r: 500 } }, { x0: 600, x1: 480, y: 320, c: { l: 454, r: 700 } }];
  test("legDir, onLeg: the way a leg is walked; a point kept on it", () => {
    assert.equal(K.legDir(legs[0]), 1);
    assert.equal(K.legDir(legs[2]), -1);
    assert.equal(K.legDir({ x0: 5, x1: 5 }), 1, "no length: to the right");
    assert.deepEqual([K.onLeg(legs[2], 400), K.onLeg(legs[2], 650), K.onLeg(legs[2], 500)], [480, 600, 500]);
  });
  test("trailSpot: behind a point on the same leg, else on the legs before, never before the start", () => {
    assert.deepEqual(K.trailSpot(legs, 1, 400, 26), { leg: 1, x: 374 });
    assert.deepEqual(K.trailSpot(legs, 1, 340, 60), { leg: 0, x: 220 });
    assert.deepEqual(K.trailSpot(legs, 1, 340, 1000), { leg: 0, x: 100 });
    assert.deepEqual(K.trailSpot(legs, 2, 520, 26), { leg: 2, x: 546 }, "walking left: behind is to the right");
  });
  test("stretchLeg: only ever longer, inside the card", () => {
    const ends = (L) => [L.x0, L.x1];
    assert.deepEqual(ends(K.stretchLeg({ x0: 300, x1: 330, c: { l: 274, r: 600 } }, 410, 480)), [300, 480], "the start is already before 410");
    assert.deepEqual(ends(K.stretchLeg({ x0: 300, x1: 330, c: { l: 274, r: 600 } }, 200, 900)), [300, 574], "held 26 px in from the card's ends");
    assert.deepEqual(ends(K.stretchLeg({ x0: 500, x1: 400, c: { l: 274, r: 600 } }, 560, 300)), [560, 300], "walking left");
    const edge = { x0: -24, x1: 1304, c: null };
    assert.equal(K.stretchLeg(edge, -100, 2000), edge, "the bottom edge is left as it is");
    assert.deepEqual(ends(edge), [-24, 1304]);
  });
  test("cardLeg, edgeLeg: one card from either side; the bottom edge past both sides", () => {
    const c = { l: 100, r: 400, top: 300, cap: true };
    assert.deepEqual(K.cardLeg(c, 1), { c, x0: 126, x1: 374, y: 298 });
    assert.deepEqual(K.cardLeg(c, -1, 30), { c, x0: 370, x1: 130, y: 298 });
    assert.deepEqual(K.edgeLeg(1), { c: null, x0: -24, x1: 1304, y: 798 });
    assert.deepEqual(K.edgeLeg(-1, 40), { c: null, x0: 1320, x1: -40, y: 798 });
  });
  test("routeStops: in route order; none after the stop that ends a leg, none off the route", () => {
    const s = [{ leg: 1, x: 400, k: "b" }, { leg: 0, x: 200, ends: true, k: "a2" }, { leg: 0, x: 150, k: "a1" }, { leg: 0, x: 230, k: "cut" }, { leg: 2, x: 590, k: "c2" }, { leg: 2, x: 500, k: "c3" }, { leg: 5, x: 1, k: "off" }];
    assert.deepEqual(K.routeStops(legs, s).map((q) => q.k), ["a1", "a2", "b", "c2", "c3"]);
  });

  // a stand-in stage manager: every move done at once and logged
  const stage = (o = {}) => {
    const log = [];
    const C = {
      run: { dead: false, fx: () => {} }, halted: false, tied: o.tied !== false,
      at: (a, x, y) => ({ transform: `${x},${y}` }),
      pose: (a, f, d = a.d) => { a.d = d; a.f = f; },
      place: (a, x, y, d = a.d) => { Object.assign(a, { x, y, d }); log.push(`${a.name} place ${x}`); },
      drop: async (a, g, x, d) => { Object.assign(a, { x, y: g.y, d }); log.push(`${a.name} drop ${x}`); return !C.halted; },
      walk: async (a, g, x) => { a.d = Math.sign(x - a.x) || a.d; a.x = x; log.push(`${a.name} walk ${Math.round(x)}`); return !C.halted; },
      jump: async (a, x, y) => { Object.assign(a, { x, y }); log.push(`${a.name} jump ${x}`); return !C.halted; },
      land: () => {},
      exit: async (a, d) => { log.push(`${a.name} exit ${d}`); return !C.halted; },
      move: async () => !C.halted,
      wait: async () => !C.halted,
    };
    const actor = (name, i) => ({ i, a: { name, x: -999, y: -999, d: 1, speed: 70, el: { style: {}, sq: {} } } });
    return { C, actor, of: (name) => log.filter((l) => l.startsWith(`${name} `)).map((l) => l.slice(name.length + 1)) };
  };
  const two = [{ x0: 100, x1: 240, y: 300, c: card(74, 400) }, { x0: 300, x1: 420, y: 260, c: card(274, 500) }];

  test("trail: each walks to its spot gap px behind the leader; the leader waits for all, plays once, then on together", async () => {
    const { C, actor, of } = stage(), M = [actor("a", 0), actor("b", 1), actor("c", 2)], seen = [];
    const action = (m, s) => { seen.push([m.a.name, s.n, M.map((q) => q.a.x)]); return true; };
    assert.equal(await K.groupPass(C, two, M, { gap: 30, stops: [{ leg: 1, x: 340, action }] }), true);
    assert.deepEqual(seen, [["a", 3, [340, 310, 220]]], "once, by the leader, everyone at their spot (c on the leg before)");
    assert.deepEqual(of("a"), ["drop 100", "walk 240", "jump 300", "walk 340", "walk 420", "exit 1"]);
    assert.deepEqual(of("c"), ["drop 100", "walk 220", "walk 240", "jump 300", "walk 420", "exit 1"]);
  });
  test("an indoor stop (docs/DECISIONS.md, \"Indoors\"): each steps in as it arrives, all out again after the beat; not after a halt", async () => {
    const fig = (a) => { const u = { style: { visibility: "" } }; a.a.el = { dataset: {}, u, querySelectorAll: (sel) => (sel === '[data-look="umbrella"]' ? [u] : []) }; return a; };
    const { C, actor } = stage(), M = [fig(actor("a", 0)), fig(actor("b", 1))], during = [];
    const action = () => { during.push(M.map((q) => q.a.el.u.style.visibility)); return true; };
    assert.equal(await K.groupPass(C, two, M, { gap: 30, stops: [{ leg: 1, x: 340, indoor: true, action }] }), true);
    assert.deepEqual(during, [["hidden", "hidden"]], "both put away for the beat");
    assert.deepEqual(M.map((q) => q.a.el.u.style.visibility), ["", ""], "out again as they walk on");
    const h = stage(), N = [fig(h.actor("a", 0))];
    assert.equal(await K.groupPass(h.C, two, N, { stops: [{ leg: 1, x: 340, indoor: true, action: () => { h.C.halted = true; return false; } }] }), false);
    assert.equal(N[0].a.el.u.style.visibility, "hidden", "halted: it hops out as it was");
  });
  test("line, lead: the leader plays at once; the others stand gap px behind on the leg (never before its start), then leave from where it ended", async () => {
    const { C, actor, of } = stage(), M = [actor("a", 0), actor("b", 1), actor("c", 2)];
    let at = null;
    assert.equal(await K.groupPass(C, two, M, { formation: "line", gap: 50, stops: [{ leg: 0, x: 180, ends: true, action: () => { at = M[0].a.x; return true; } }] }), true);
    assert.equal(at, 180);
    assert.deepEqual(of("a"), ["drop 100", "walk 180", "jump 300", "walk 420", "exit 1"], "the stop ends the leg");
    assert.deepEqual(of("b"), ["drop 100", "walk 130", "walk 180", "jump 300", "walk 420", "exit 1"]);
    assert.deepEqual(of("c"), ["drop 100", "walk 180", "jump 300", "walk 420", "exit 1"], "its place (80) is before the start: it waits where it landed");
  });
  test("each: every member holds its own beat at its place; who leaves some out", async () => {
    const { C, actor } = stage(), M = [actor("a", 0), actor("b", 1)], got = [];
    await K.groupPass(C, two, M, { formation: "line", beat: "each", gap: 24, stops: [
      { leg: 0, x: 200, action: (m) => { got.push(`${m.a.name}@${m.a.x}`); return true; } },
      { leg: 1, x: 420, who: (m) => m.i === 0, action: (m) => { got.push(`${m.a.name} joy`); return true; } },
    ] });
    assert.deepEqual(got.sort(), ["a joy", "a@200", "b@176"]);
  });
  test("a stop that ends the walk; the one slip on ice; a cue the leader walks through", async () => {
    const s1 = stage(), M = [s1.actor("a", 0), s1.actor("b", 1)];
    await K.groupPass(s1.C, two, M, { stops: [{ leg: 1, x: 400, end: true, action: () => true }] });
    assert.deepEqual(s1.of("a").slice(-1), ["walk 400"], "no exit after an end");
    assert.deepEqual(s1.of("b").slice(-1), ["walk 374"]);
    const s2 = stage(), N = [s2.actor("a", 0), s2.actor("b", 1)], cued = [];
    await K.groupPass(s2.C, two, N, { slip: { leg: 0, who: (m) => m.i === 0 }, stops: [{ leg: 1, x: 360, cue: true, action: (m) => { cued.push(m.a.name); return true; } }] });
    assert.deepEqual(s2.of("a"), ["drop 100", "walk 149", "walk 240", "jump 300", "walk 360", "walk 420", "exit 1"], "35 % of the way, a slide, on; the cue walked through");
    assert.deepEqual(s2.of("b"), ["drop 100", "walk 240", "jump 300", "walk 420", "exit 1"], "only the leader slips; the others pass the cue");
    assert.deepEqual(cued, ["a"]);
  });
  test("who: the leader waits only for the members a stop admits; a stop that leaves the leader out is played by each, also on the bottom edge", { timeout: 10000 }, async () => {
    const s1 = stage(), M = [s1.actor("a", 0), s1.actor("b", 1), s1.actor("c", 2)], seen = [];
    assert.equal(await K.groupPass(s1.C, two, M, { gap: 30, wait: 60000, stops: [{ leg: 1, x: 400, who: (m) => m.i < 2, action: (m, s) => { seen.push([m.a.name, s.n]); return true; } }] }), true);
    assert.deepEqual(seen, [["a", 2]], "two admitted, both there: no wait for c");
    const s2 = stage({ tied: false }), N = [s2.actor("a", 0), s2.actor("b", 1)], got = [];
    assert.equal(await K.groupPass(s2.C, null, N, { formation: "line", beat: "lead", wait: 60000, stops: [{ leg: 0, x: 640, who: (m) => m.i === 1, action: (m) => { got.push(m.a.name); return true; } }] }), true);
    assert.deepEqual(got, ["b"], "b plays it itself, nobody waits for the leader");
  });
  test("followers never wait for ever: when the leader's walk ends before a stop, they go on", { timeout: 10000 }, async () => {
    const s1 = stage(), M = [s1.actor("a", 0), s1.actor("b", 1)];
    const r = await K.groupPass(s1.C, two, M, { formation: "line", beat: "lead", gap: 20, wait: 60000, legEnd: async (m, g) => !(m.i === 0 && g === 0), stops: [{ leg: 1, x: 400, action: () => true }] });
    assert.equal(r, false, "the leader stopped");
    assert.deepEqual(s1.of("b").slice(-2), ["walk 420", "exit 1"], "b walked on and left");
  });
  test("walkRoute: dropped in at the start without a leg, to the end of each leg and a hop to the next, to x on leg k; m.g follows", async () => {
    const { C, actor, of } = stage(), m = actor("a", 0);
    assert.equal(await K.walkRoute(C, legs, m, 1, 380), true);
    assert.deepEqual(of("a"), ["drop 100", "walk 240", "jump 300", "walk 380"]);
    assert.deepEqual([m.g, m.moving], [1, false]);
    assert.equal(await K.walkRoute(C, legs, m, 2, 900), true, "on from where it is; x kept on the leg");
    assert.deepEqual(of("a").slice(4), ["walk 420", "jump 600", "walk 600"]);
    assert.equal(await K.walkRoute(C, legs, m, 0, 550), true, "past leg k: to x on its own leg");
    assert.deepEqual([of("a").pop(), m.g], ["walk 550", 2]);
  });
  test("walkRoute: o.leg before each leg's walk, o.walk, o.slip (once, on a long walk), o.frame; false once halted", async () => {
    const { C, actor, of } = stage(), m = actor("a", 0), seen = [], frames = [];
    C.jump = async (a, x, y, lift, f) => { frames.push([Math.round(lift), f]); Object.assign(a, { x, y }); return !C.halted; };
    let slips = 0;
    const o = { leg: (q, L, g, end) => { seen.push([g, end]); return true; }, walk: (q, L, x) => C.walk(q.a, L, x), slip: (q, g) => g === 0 && !slips++, frame: (q) => q.a.name === "a" ? 7 : 4 };
    m.g = 0;
    m.a.x = 100;
    assert.equal(await K.walkRoute(C, legs, m, 1, 400, o), true);
    assert.deepEqual(seen, [[0, 240], [1, 400]]);
    assert.deepEqual(of("a"), ["walk 140", "walk 240", "walk 400"], "40 px, the slide (30 px), on");
    assert.deepEqual(frames, [[39, 7]], "lift 30 + 0.15 × the gap; the jump frame");
    C.halted = true;
    assert.equal(await K.walkRoute(C, legs, m, 2, 500), false);
    assert.equal(await K.legHop(C, m.a, legs[2]), false);
  });
  test("walkOff: to the end of the route, then off the way the last leg goes", async () => {
    const { C, actor, of } = stage(), m = actor("a", 0);
    m.g = 1;
    m.a.x = 300;
    await K.walkOff(C, legs, m);
    assert.deepEqual(of("a"), ["walk 420", "jump 600", "walk 480", "exit -1"]);
  });
  test("no cards: along the bottom edge, placed (no drop) and gone off the far side (no exit); a halt ends it", async () => {
    const s1 = stage({ tied: false }), M = [s1.actor("a", 0)];
    assert.equal(await K.groupPass(s1.C, null, M, { side: -1 }), true);
    assert.deepEqual(s1.of("a"), ["place 1304", "walk -24"]);
    const s2 = stage(), H = [s2.actor("a", 0), s2.actor("b", 1)];
    assert.equal(await K.groupPass(s2.C, two, H, { stops: [{ leg: 0, x: 200, action: () => { s2.C.halted = true; return true; } }] }), false);
    assert.equal(s2.of("a").includes("exit 1"), false);
  });
});

describe("toolkit: leaving the screen", () => {
  const scene = () => {
    const C = K.cast({ dead: false }, true), to = [];
    C.jump = async (a, x) => { to.push(x); return true; };
    C.pose = () => {};
    C.move = async (el, kf) => { to.push(kf.map((k) => k.transform)); return true; };
    return { C, to };
  };
  const actor = (...worn) => { const fr = {}; return { w: 24, h: 38, y: 300, d: 1, el: { fr, fl: { children: [fr, ...worn] } } }; };
  const birch = { offsetLeft: -40, offsetWidth: 72 }, glow = { className: "glow", offsetLeft: -60, offsetWidth: 76 }, front = { offsetLeft: 20, offsetWidth: 10 };
  test("exit and stroll go further by what sticks out behind the body, on both sides", () => {
    const { C, to } = scene(), a = actor(birch, glow, front);
    C.exit(a, 1);
    C.exit(a, -1);
    assert.deepEqual(to.splice(0), [C.vw + 64, -64]);
    C.stroll(a, 1, 1000);
    C.stroll(a, -1, 1000);
    assert.deepEqual(to.map((k) => k[1]), ["translate(calc(100.00vw + 40px),calc(100vh - 38px))", "translate(calc(0.00vw + -64px),calc(100vh - 38px))"]);
  });
  test("with nothing behind it (or no element) an actor leaves one body width past the edge", () => {
    const { C, to } = scene();
    for (const a of [actor(front, glow), { w: 24, y: 300, d: 1 }]) { C.exit(a, 1); C.exit(a, -1); }
    assert.deepEqual(to, [C.vw + 24, -24, C.vw + 24, -24]);
  });
});

describe("toolkit: drawing on a grid, dark glasses", () => {
  test("grid, px, hl, out: changed in place, outside the grid ignored", () => {
    const g = K.grid(4, 2);
    K.px(g, 0, 0, "a");
    K.px(g, 9, 0, "z");
    K.px(g, 0, 5, "z");
    K.hl(g, 1, 5, 1, "b");
    assert.deepEqual(K.out(g), ["a...", ".bbb"]);
  });
  test("pen: a pixel, a row and a column on one grid", () => {
    const g = K.grid(4, 3), [P, H, V] = K.pen(g);
    P(0, 0, "a");
    H(1, 3, 1, "b");
    V(3, 0, 2, "c");
    P(9, 9, "z");
    assert.deepEqual(K.out(g), ["a..c", ".bbc", "...c"]);
  });
  test("shadesOn: a dark line per frame on the outlined grid; null: none on that frame", () => {
    const F = ["....", "...."];
    const [a, b] = K.shadesOn([F, F], (f, i) => (i ? null : [1, 1, 2]));
    assert.deepEqual(a, ["......", "......", "..kk..", "......"]);
    assert.deepEqual(b, ["......", "......", "......", "......"]);
    assert.deepEqual(K.shadesOn([F], () => [0, 2, 9])[0][1], "...kkk", "cut at the grid's edge");
  });
});

describe("toolkit: arcs, throws and holds", () => {
  test("arcFrames: n + 1 points, lift px above the line at the middle", () => {
    assert.deepEqual(K.arcFrames({ x: 0, y: 0 }, { x: 80, y: 0 }, 10, (x, y) => [x, y], 4), [[0, 0], [20, -7.5], [40, -10], [60, -7.5], [80, 0]]);
    assert.equal(K.arcFrames({ x: 0, y: 0 }, { x: 8, y: 8 }, 0, (x, y) => [x, y]).length, 9, "8 steps by default");
    assert.deepEqual(K.arcFrames({ x: 0, y: 0 }, { x: 8, y: 8 }, 0, (x, y) => [x, y])[4], [4, 4], "no lift: the straight line");
  });
  // a cast on a stand-in run: every animation finishes at once and is logged
  const castOf = () => {
    const moves = [], run = { dead: false, sleep: async () => true, later: () => {}, fx: (el, kf, o) => { if (kf[0].transform) moves.push({ kf: kf.map((k) => k.transform), ms: o.duration, easing: o.easing }); return { finished: Promise.resolve(), effect: { getKeyframes: () => kf }, cancel() {} }; } };
    const C = K.cast(run, true);
    const a = { el: { style: {}, fl: { style: {} } }, walk: [], strips: [], w: 10, h: 10, x: 100, y: 200, d: 1 };
    return { C, a, moves };
  };
  test("C.lob: up easing out to the top (halfway, or o.at), o.top there, down easing in; false when o.top says so", async () => {
    const { C, a, moves } = castOf(), tops = [];
    assert.equal(await C.lob(a, 140, 180, 30, { up: 300, down: 200, top: () => { tops.push(a.x); return true; } }), true);
    assert.deepEqual(moves.map((m) => [m.ms, m.easing]), [[300, "ease-out"], [200, "ease-in"]]);
    assert.deepEqual(moves.map((m) => m.kf), [["translate(95px,192px)", "translate(115px,162px)"], ["translate(115px,162px)", "translate(135px,172px)"]]);
    assert.deepEqual([tops, a.x, a.y], [[100], 140, 180], "o.top before the fall; where it landed");
    const s2 = castOf();
    assert.equal(await s2.C.lob(s2.a, 100, 200, 20, { up: 100, at: 90, top: async () => false }), false);
    assert.deepEqual(s2.moves.map((m) => [m.kf[1], m.ms]), [["translate(85px,172px)", 100]], "o.at: the top's x; no fall after a false top");
  });
  // frameEl on a stand-in document: each picture { html, style, img, isConnected }
  const tossOf = () => {
    const c = castOf(), added = [], keep = document.createElement, style = globalThis.getComputedStyle;
    globalThis.getComputedStyle = () => ({ opacity: "0" }); // its fades (inHand) are the browser tests' (hands.test.mjs)
    document.createElement = () => ({ set innerHTML(html) { const img = { style: {} }; this.content = { firstChild: { html, style: {}, img, firstChild: {}, querySelector: () => img, getBoundingClientRect: () => ({ left: 0, top: 0, width: 8, height: 6 }) } }; } });
    c.C.run.stage = { appendChild: (el) => { added.push(el); el.isConnected = true; el.remove = () => { el.isConnected = false; }; } };
    return { ...c, added, done: () => { document.createElement = keep; globalThis.getComputedStyle = style; } };
  };
  const SP = { url: "data:x", w: 8, h: 6, n: 3 };
  test("C.toss: a picture on the stage along arcFrames (its bottom centre, or o.mid), removed when it lands; o.keep leaves it there", async () => {
    const { C, moves, added, done } = tossOf();
    try {
      assert.equal(await C.toss(SP, 2, { x: 100, y: 200 }, { x: 140, y: 200 }, 10, 400), true);
      assert.deepEqual([moves.length, moves[0].ms, moves[0].easing, moves[0].kf.length], [1, 400, "linear", 9]);
      assert.deepEqual([moves[0].kf[0], moves[0].kf[4]], ["translate(96px,194px)", "translate(116px,184px)"], "its bottom centre on the arc, lift px up at the middle");
      assert.deepEqual([added[0].img.style.transform, added[0].isConnected], ["translateX(-16px)", false], "frame f; removed once landed");
      const el = await C.toss(SP, 0, { x: 0, y: 0 }, { x: 40, y: 0 }, 0, 300, { mid: true, keep: true, attrs: "data-k" });
      assert.equal(el, added[1]);
      assert.deepEqual([moves[1].kf[0], el.isConnected], ["translate(-4px,-3px)", true], "o.mid: its centre; kept");
      assert.match(el.html, /data-k/);
    } finally { done(); }
  });
  test("C.toss: o.wait shows frame o.f0 first; o.spin turns it; a halt removes it", async () => {
    const { C, moves, added, done } = tossOf();
    try {
      assert.equal(await C.toss(SP, 2, { x: 0, y: 0 }, { x: 40, y: 0 }, 10, 400, { spin: 540 }), true);
      assert.deepEqual(moves[0].kf, ["rotate(0deg)", "rotate(540deg)"], "the turn, over the flight");
      C.halted = true;
      assert.equal(await C.toss(SP, 2, { x: 0, y: 0 }, { x: 40, y: 0 }, 10, 400, { wait: 300, f0: 1 }), false);
      assert.match(added[1].html, /translateX\(-8px\)/, "frame o.f0 while it waits");
      assert.equal(added[1].isConnected, false);
    } finally { done(); }
  });
  test("C.hold: poses (frames stepped, a facing each), true when the time is up, false once halted", async () => {
    const { C, a } = castOf(), b = { ...castOf().a, d: -1 };
    assert.equal(await C.hold([[a, [3, 4], -1], [b, 5]], 0), true);
    assert.deepEqual([a.d, a.el.fl.style.transform, b.d, b.el.fl.style.transform], [-1, "scaleX(-1)", -1, "scaleX(-1)"]);
    C.halted = true;
    assert.equal(await C.hold([[a, 3]], 1000), false);
  });
  test("shown: on the page at opacity 0.5 or more", () => {
    const keep = globalThis.getComputedStyle;
    globalThis.getComputedStyle = (el) => ({ opacity: el.op });
    try {
      assert.deepEqual([{ isConnected: true, op: "0.5" }, { isConnected: true, op: "0.4" }, { isConnected: false, op: "1" }, null].map(K.shown), [true, false, false, false]);
    } finally { globalThis.getComputedStyle = keep; }
  });
});

describe("toolkit: a point on an actor, a decoration's data and fades", () => {
  test("onActor: from the unmirrored box, mirrored with the actor; an actorAt position does as well", () => {
    const a = { x: 100, y: 200, w: 20, h: 30, d: 1 };
    assert.deepEqual(K.onActor(a, [15, 4]), { x: 105, y: 176 });
    assert.deepEqual(K.onActor({ ...a, d: -1 }, [15, 4]), { x: 95, y: 176 });
    assert.deepEqual(K.onActor({ x: 100, y: 200, left: 90, top: 172, w: 20, h: 30, d: -1 }, [0, 0]), { x: 110, y: 172 }, "the top left of a mirrored actor is its right");
  });
  test("setDecor: a value set and redrawn only when it changes; nothing once the decoration is gone", () => {
    const keep = T.DECOR.redraw, drawn = [];
    T.DECOR.redraw = (d) => drawn.push(d.data.f);
    try {
      const d = { dead: false, data: { f: 0 } };
      K.setDecor(d, "f", 0);
      K.setDecor(d, "f", 2);
      K.setDecor({ dead: true, data: {} }, "f", 3);
      K.setDecor(null, "f", 4);
      assert.deepEqual([drawn, d.data.f], [[2], 2]);
    } finally { T.DECOR.redraw = keep; }
  });
  test("fadeIn, fadeOut: a decoration's grow and leave, opacity only (900 and 2000 ms by default)", async () => {
    const got = [], el = { animate: (kf, o) => { got.push([kf.map((k) => k.opacity), o.duration, o.fill || o.easing]); return { finished: Promise.resolve("done") }; } };
    K.fadeIn({ el });
    K.fadeIn({ el }, 800);
    assert.equal(await K.fadeOut(el), "done", "leave: its finished promise");
    K.fadeOut(el, 1500);
    assert.deepEqual(got, [[[0, 1], 900, "ease-out"], [[0, 1], 800, "ease-out"], [[1, 0], 2000, "forwards"], [[1, 0], 1500, "forwards"]]);
  });
  test("settleIn: a grow from the box's foot that never reaches above the box (no lift, height never over 1), its origin put back after", async () => {
    let end;
    const got = [], run = { fx: (el, kf, o) => { got.push([kf, o, el.style.transformOrigin]); return { finished: new Promise((r) => { end = r; }) }; } };
    const el = { style: { transformOrigin: "10% 20%" } };
    K.settleIn(run, { el }, { delay: 460 });
    const [kf, o, origin] = got[0];
    assert.equal(origin, "50% 100%", "from its foot");
    assert.deepEqual([o.duration, o.delay, o.easing, o.fill], [500, 460, "ease-out", "backwards"]);
    assert.deepEqual([kf[0].opacity, kf[kf.length - 1].opacity, kf[kf.length - 1].transform], [0, 1, "scale(1,1)"]);
    for (const k of kf) {
      assert.ok(!/translate/.test(k.transform), `no lift: ${k.transform}`);
      const [sx, sy = sx] = k.transform.match(/scale\(([^)]*)\)/)[1].split(",").map(Number);
      assert.ok(sy <= 1 && sx <= 1, `stays in its box, never wider (#124): ${k.transform}`);
    }
    end();
    await new Promise((r) => setTimeout(r, 0));
    assert.equal(el.style.transformOrigin, "10% 20%", "its own origin back");
    assert.equal(K.SETTLE_IN, kf);
  });
  test("settleIn with o.el: one part of the box settles from its own foot, the box itself untouched", () => {
    const got = [], run = { fx: (el, kf, o) => { got.push([el, kf, o, el.style.transformOrigin]); return { finished: new Promise(() => {}) }; } };
    const box = { el: { style: { transformOrigin: "" } } }, part = { style: { transformOrigin: "" } };
    K.settleIn(run, box, { el: part, ms: 700, delay: 120 });
    assert.equal(got.length, 1);
    const [el, kf, o, origin] = got[0];
    assert.equal(el, part, "the part settles");
    assert.equal(origin, "50% 100%", "from the part's foot");
    assert.equal(box.el.style.transformOrigin, "", "the box is left as it is");
    assert.deepEqual([kf, o.duration, o.delay, o.fill], [K.SETTLE_IN, 700, 120, "backwards"]);
  });
  test("settleIn with o.hang: a hanging thing unfolds from its top centre, its origin put back after", async () => {
    let end;
    const got = [], run = { fx: (el, kf) => { got.push([kf, el.style.transformOrigin]); return { finished: new Promise((r) => { end = r; }) }; } };
    const el = { style: { transformOrigin: "50% 2px" } };
    K.settleIn(run, { el }, { hang: true });
    assert.deepEqual(got[0], [K.SETTLE_IN, "50% 0"], "from its top");
    end();
    await new Promise((r) => setTimeout(r, 0));
    assert.equal(el.style.transformOrigin, "50% 2px", "its own origin back");
  });
});

describe("toolkit: a scene's stop (STOP, $, safe)", () => {
  test("$: true for a step that went on; a step that resolved false throws STOP", async () => {
    assert.equal(await K.$(Promise.resolve(true)), true);
    const kept = { el: 1 };
    assert.equal(await K.$(Promise.resolve(kept)), kept, "what it resolved to: a picture C.toss kept");
    assert.equal(await K.$(1), 1, "a plain truthy value");
    await assert.rejects(K.$(Promise.resolve(false)), (e) => e === K.STOP);
    await assert.rejects(K.$(null), (e) => e === K.STOP);
  });
  test("safe: a function or a promise; STOP becomes false, any other error goes on", async () => {
    assert.equal(await K.safe(async () => 5), 5);
    assert.equal(await K.safe(K.$(false)), false, "a promise");
    assert.equal(await K.safe(async () => { await K.$(false); return 1; }), false);
    assert.equal(await K.safe(() => { throw K.STOP; }), false, "thrown at once");
    await assert.rejects(K.safe(async () => { throw new Error("broken"); }), /broken/);
  });
  test("castPass: a script that throws STOP ends quietly; another error is thrown", async () => {
    const run = () => ({ dead: false, halted: false, sleep: async () => true });
    assert.equal(await K.castPass(run(), { cards: [], legs: null }, async () => { await K.$(false); }), true);
    await assert.rejects(K.castPass(run(), { cards: [], legs: null }, async () => { throw new Error("broken"); }), /broken/);
  });
  test("castPass: a walk too short to see still ends where it was sent (a loop until the figure is there would never end)", async () => {
    const run = { dead: false, halted: false, sleep: async () => true };
    const a = { x: 100, y: 50, w: 20, h: 20, d: 1, n: 2, speed: 40, cycle: 600, walk: [], strips: [], el: { style: {}, fl: { style: {} } } };
    await K.castPass(run, { cards: [], legs: null, stand: 0 }, async (C) => { assert.equal(await C.walk(a, null, 100.8), true); });
    assert.equal(a.x, 100.8);
    assert.match(a.el.style.transform, /^translate\(91px/);
  });
  test("castPass: a halt of the run (a scroll) halts a card-tied scene in the same call, not on a timer that a busy page runs late", async () => {
    const run = { dead: false, halted: false, onHalt: new Set(), sleep: (ms) => new Promise((r) => setTimeout(() => r(true), ms)) };
    let during = null, halts = 0;
    const ok = await K.castPass(run, { cards: [], legs: [{}], halt: () => halts++ }, async (C) => {
      during = { watching: run.onHalt.size };
      run.halted = true;
      for (const f of run.onHalt) f(); // what run.halt() does in the scroll event
      during.halted = C.halted;
      during.halts = halts;
      await K.$(C.wait(5000)); // the scene's pause ends at once
    });
    assert.deepEqual(during, { watching: 1, halted: true, halts: 1 }, "halted at once, its own halt hook run");
    assert.equal(ok, false, "the scene reports the halt");
    assert.equal(run.onHalt.size, 0, "no longer watched once it ended");
    const free = { dead: false, halted: false, onHalt: new Set(), sleep: async () => true };
    await K.castPass(free, { cards: [], legs: null }, async () => { assert.equal(free.onHalt.size, 0, "a scene off the cards (no legs) ignores a halt"); });
  });
});

describe("toolkit: a route through given cards", () => {
  const card = (id, l, top, w = 300) => ({ el: { id }, l, r: l + w, left: l, width: w, top, room: 200 });
  const cards = [card("a", 20, 300), card("b", 360, 300), card("c", 700, 300), card("d", 20, 520), card("e", 360, 520)];
  const ids = (legs) => legs && legs.map((L) => L.c.el.id);
  const withRandom = (r, fn) => { const keep = Math.random; Math.random = () => r; try { return fn(); } finally { Math.random = keep; } };
  test("legOnCard: the leg on a card element, -1 for none or no legs", () => {
    const legs = [{ c: cards[0] }, { c: cards[1] }];
    assert.deepEqual([K.legOnCard(legs, cards[1].el), K.legOnCard(legs, cards[4].el), K.legOnCard(null, cards[1].el)], [1, -1, -1]);
  });
  test("routeVia: the start card, at most o.max legs (never under 2); null under two cards or with no room", () => {
    const legs = withRandom(0, () => K.routeVia(null, { cards, side: 1, start: cards[1].el }));
    assert.equal(ids(legs)[0], "b");
    assert.equal(withRandom(0.99, () => K.routeVia(null, { cards, side: 1, max: 1 })).length, 2);
    assert.equal(K.routeVia(null, { cards: cards.slice(0, 1) }), null);
    assert.equal(K.routeVia(null, { cards, room: 300 }), null, "no card with 300 px above it");
    assert.equal(ids(withRandom(0, () => K.routeVia(null, { cards, side: 1, start: (c) => c.el.id === "c" })))[0], "c", "a test for the first card");
  });
  test("routeVia: with o.want the route over the most of them; o.score and o.enough your own", () => {
    const want = new Set([cards[2].el, cards[1].el]);
    const legs = withRandom(0, () => K.routeVia(null, { cards, side: 1, want }));
    assert.equal(ids(legs).filter((id) => id === "b" || id === "c").length, 2);
    let n = 0;
    withRandom(0, () => K.routeVia(null, { cards, side: 1, tries: 6, score: () => ++n, enough: 3 }));
    assert.equal(n, 3, "stops at the first route that scores enough");
  });
});

describe("toolkit: groupPass's jump height", () => {
  test("lift: the height of each jump between legs (30 + 0.15 × the gap by default)", async () => {
    const lifts = [];
    const C = { run: { dead: false }, halted: false, tied: true, at: () => ({}), pose: () => {}, land: () => {}, move: async () => true, wait: async () => true,
      drop: async (a, g, x) => { a.x = x; return true; }, walk: async (a, g, x) => { a.x = x; return true; }, exit: async () => true,
      jump: async (a, x, y, lift) => { lifts.push(lift); a.x = x; return true; } };
    const legs = [{ x0: 100, x1: 240, y: 300, c: {} }, { x0: 300, x1: 420, y: 260, c: {} }];
    await K.groupPass(C, legs, [{ a: { x: 0, d: 1, speed: 70 } }]);
    await K.groupPass(C, legs, [{ a: { x: 0, d: 1, speed: 70 } }], { lift: 26 });
    assert.deepEqual(lifts, [39, 35]);
  });
});

describe("toolkit: the shared firefly", () => {
  // the stretches of a cycle where the lamp changes, in ms: [from, to, ms]
  const ramps = (c) => c.keyframes.slice(1).map((k, i) => [c.keyframes[i].opacity, k.opacity, (k.offset - c.keyframes[i].offset) * c.duration]).filter(([a, b]) => a !== b);
  test("lampCycle: up, held, down, dark; every ramp at least FIREFLY_RAMP; 6.5–11.6 s; never out; the same draws give the same cycle", () => {
    assert.equal(K.FIREFLY_RAMP, 2000);
    const rnd = seeded(16);
    for (let i = 0; i < 200; i++) {
      const c = K.lampCycle(rnd), kf = c.keyframes;
      for (const k of kf) assert.ok(k.opacity >= 0.1 && k.opacity <= 1, `opacity ${k.opacity}`);
      assert.equal(kf[0].opacity, kf[kf.length - 1].opacity, "first and last keyframe alike");
      assert.equal(kf[0].offset, 0);
      assert.equal(kf[kf.length - 1].offset, 1);
      for (let j = 1; j < kf.length; j++) assert.ok(kf[j].offset > kf[j - 1].offset, "offsets rising");
      assert.deepEqual(kf.map((k) => k.opacity), [0.1, 1, 1, 0.1, 0.1]);
      const r = ramps(c);
      assert.equal(r.length, 2, "one way up, one way down");
      for (const [a, b, ms] of r) assert.ok(ms >= K.FIREFLY_RAMP - 1e-6, `${a} → ${b} in ${ms} ms`);
      assert.deepEqual([kf[0].easing, kf[2].easing], ["ease-in-out", "ease-in-out"], "both ramps ease in and out");
      assert.ok(c.duration >= 6500 && c.duration <= 11600, `${c.duration} ms`);
    }
    assert.deepEqual(K.lampCycle(seeded(3)), K.lampCycle(seeded(3)));
    const lo = K.lampCycle(() => 0), hi = K.lampCycle(() => 1);
    assert.deepEqual([lo.duration, hi.duration], [6500, 11600]);
  });
  test("its picture: a 5 × 2 bug (14 × 8 px with its outline), the lamp on the outlined grid (7 × 4) only over the abdomen and the outline next to it", () => {
    const { FIREFLY, FIREFLY_LAMP, FIREFLY_PAL, PAL } = K;
    assert.deepEqual([FIREFLY.length, ...new Set(FIREFLY.map((r) => r.length))], [2, 5]);
    assert.deepEqual([FIREFLY_LAMP.length, ...new Set(FIREFLY_LAMP.map((r) => r.length))], [4, 7]);
    for (const ch of FIREFLY.join("") + FIREFLY_LAMP.join("")) assert.ok(ch === "." || FIREFLY_PAL[ch], ch);
    for (const [k, v] of Object.entries(FIREFLY_PAL)) assert.match(v, /^#[0-9a-f]{6}$/i, k);
    assert.equal(FIREFLY_PAL.k, PAL.k, "built on the shared palette");
    // the abdomen (m) on the outlined grid, and the outline pixels next to it
    const grid = ["." + ".".repeat(5) + ".", ...FIREFLY.map((r) => `.${r}.`), "." + ".".repeat(5) + "."];
    const abdomen = (x, y) => grid[y] && grid[y][x] === "m";
    for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++) {
      const ch = FIREFLY_LAMP[y][x];
      if (ch === ".") continue;
      if (ch === "f") assert.ok(abdomen(x, y), `lamp pixel (${x}, ${y}) on the abdomen`);
      else assert.ok(grid[y][x] === "." && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => abdomen(x + dx, y + dy)), `lit outline (${x}, ${y}) next to the abdomen`);
    }
    assert.ok(FIREFLY_LAMP.join("").includes("f") && FIREFLY_LAMP.join("").includes("h"));
    assert.deepEqual(K.FIREFLY_AT, [4, 5], "the abdomen's centre, px: the halo's");
    const art = T.SHARED_ART;
    assert.deepEqual(art.firefly.frames, [FIREFLY]);
    assert.deepEqual([art.fireflyLamp.frames, art.fireflyLamp.ring], [[FIREFLY_LAMP], false]);
  });
  test("lampGlow: from where the lamp is, up, held, down to dark; ramps raised to 2 s; halo and lamp alike, the bug with them; a running cycle held and started again from dark", async () => {
    const fx = [], el = { isConnected: true, lamp: [{ style: { opacity: "0.4" } }, { style: { opacity: "0.4" } }], body: { style: { opacity: "0.7" } }, cycle: [] };
    const anim = () => ({ commitStyles() {}, cancel() { this.cancelled = true; } });
    const old = [anim(), anim(), anim()];
    el.cycle = old;
    const run = { dead: false, fx(t, kf, o) { const a = { t, kf, o, finished: Promise.resolve(), cancel() {} }; fx.push(a); return a; } };
    assert.equal(await K.lampGlow(run, el, { up: 500, hold: 300, down: 900 }), true);
    assert.ok(old.every((a) => a.cancelled), "the cycle held");
    const [h, l, b] = fx;
    assert.deepEqual([h.t, l.t, b.t], [el.lamp[0], el.lamp[1], el.body]);
    assert.deepEqual(h.kf, l.kf, "halo and lamp alike");
    assert.equal(h.o.duration, 2000 + 300 + 2000, "short ramps raised to FIREFLY_RAMP");
    assert.deepEqual(h.kf.map((k) => k.opacity), [0.4, 1, 1, 0.1], "from where it was, never out");
    const ramps = h.kf.slice(1).map((k, i) => [h.kf[i].opacity, k.opacity, (k.offset - h.kf[i].offset) * h.o.duration]).filter(([x, y]) => x !== y);
    for (const [x, y, ms] of ramps) assert.ok(ms >= K.FIREFLY_RAMP - 1e-6, `${x} → ${y} in ${ms}`);
    assert.deepEqual(b.kf.map((k) => k.opacity), [K.bodyOf([{ opacity: 0.4 }])[0].opacity, 1, 1, K.FIREFLY_DIM], "the bug brightens with its lamp");
    assert.equal(fx.length, 3 + 3, "its cycle starts again after the glow (halo, lamp, bug)");
    assert.deepEqual(fx.slice(3).map((a) => a.o.delay), [-0, -0, -0], "from dark");
    assert.deepEqual(el.lamp.map((x) => x.style.opacity), ["0.1", "0.1"]);
    fx.length = 0;
    el.cycle = [];
    await K.lampGlow(run, el);
    assert.equal(fx.length, 3, "a lamp the caller drives is not cycled after it");
    assert.equal(fx[0].o.duration, 2000 + 1000 + 2400);
  });
  test("bodyOf: the bug at FIREFLY_DIM while the lamp is dark, whole while it is lit", () => {
    assert.deepEqual(K.bodyOf([{ opacity: 0.1, offset: 0 }, { opacity: 1, offset: 1 }]), [{ opacity: K.FIREFLY_DIM, offset: 0 }, { opacity: 1, offset: 1 }]);
    assert.ok(K.FIREFLY_DIM >= 0.4 && K.FIREFLY_DIM <= 0.6);
  });
  test("swarmBand: under the strip by its halo's reach, 26–94 vh; above a lower strip; none when less than 8 vh is left", () => {
    const top = { bottom: 120, under: Infinity }, vh = 800;
    assert.deepEqual(K.swarmBand(top, vh), [26, 94], "the strip high up: 26 vh");
    assert.deepEqual(K.swarmBand({ bottom: 300, under: Infinity }, vh), [40, 94], "a tall strip: its line + 20 px");
    const low = K.swarmBand({ bottom: 56, under: 600 }, vh);
    assert.deepEqual(low.map((v) => Math.round(v * 100) / 100), [9.5, 72], "above a lower strip: the top bar + 20 px to the strip − 24 px");
    assert.equal(K.swarmBand({ bottom: 56, under: 120 }, vh), null, "no room");
    assert.equal(K.swarmBand({ bottom: 740, under: Infinity }, vh), null);
  });
  test("swarmPath: a loop of 12 points inside the band and 4–96 vw, no two in a row the same, closed without a rest, even steps", () => {
    const rnd = seeded(5);
    for (let i = 0; i < 200; i++) {
      const lo = 9 + rnd() * 47, band = [lo, lo + 8 + rnd() * (94 - lo - 8)], pts = K.swarmPath(band, rnd);
      assert.equal(pts.length, 12);
      for (const [u, v] of pts) assert.ok(u >= 4 && u <= 96 && v >= band[0] && v <= band[1], `${u}, ${v} in ${band}`);
      for (let j = 0; j < 12; j++) { const a = pts[j], b = pts[(j + 1) % 12]; assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.5, `point ${j}`); }
      const span = (k) => Math.max(...pts.map((p) => p[k])) - Math.min(...pts.map((p) => p[k]));
      assert.ok(span(0) <= 18 && span(1) <= 14, "around one home");
    }
  });
});

describe("toolkit: an ember fire (family embers)", () => {
  const FRAMES = { laid: 0, flames: [1, 3], embers: 4, dying: 5, ash: 6 };
  const ROWS = [["ab"], ["EF"], ["Fa"], [".E"], ["EE"], ["aE"], ["AH"]];
  test("EMBER and LIT: the shared ember colours; a frame is lit when it holds E or F", () => {
    assert.deepEqual(Object.keys(K.EMBER).sort(), ["A", "E", "F", "H"]);
    for (const v of Object.values(K.EMBER)) assert.match(v, /^#[0-9a-f]{6}$/i);
    assert.ok(K.LIT.test("..E..") && K.LIT.test("F") && !K.LIT.test("AaHh.") && !K.LIT.test("e"));
    assert.deepEqual(K.EMBER_LEAN, [0, 4, 14, 20], "a lean per wind level, wet to storm");
  });
  test("emberLit: from the frames' rows, or a function; none: every frame", () => {
    const lit = K.emberLit(ROWS);
    assert.deepEqual(ROWS.map((_, i) => lit(i)), [false, true, true, true, true, true, false]);
    assert.equal(lit(9), false, "no such frame");
    assert.equal(K.emberLit((f) => f === 2)(2), true);
    assert.equal(K.emberLit()(0), true);
  });
  test("emberFrame and emberSteps: a name or a frame; a stepped state is its first frame; no such state: null", () => {
    assert.deepEqual(["laid", "flames", "dying", 3, "lid"].map((s) => K.emberFrame(FRAMES, s)), [0, 1, 5, 3, null]);
    assert.deepEqual([0, 1, 2, 3, 4].map((f) => K.emberSteps(FRAMES, f)), [null, [1, 3], [1, 3], [1, 3], null]);
    assert.equal(K.emberSteps({ glow: [4, 1] }, 4), null, "one frame does not step");
    assert.equal(K.emberSteps({ laid: 0, embers: 1, dying: 4, ash: 5 }, 1), null, "a sprite with no flame frames");
  });
  const fake = () => {
    const loops = [], later = [], spec = {};
    const run = { dead: false, decorate: (s) => Object.assign(spec, s, { boxes: new Map(), dead: false }), loop: (...a) => loops.push(a), later: (ms, fn) => later.push([ms, fn]), ctx: () => ({ family: "clear" }) };
    return { run, spec, loops, later };
  };
  const SP = { url: "data:f", w: 48, h: 28, n: 7 };
  const boxOf = (d) => { const img = {}; return { data: d.data, img, el: { set innerHTML(v) { this.html = v; }, querySelector: (q) => (q === ".ember-f img" ? img : null) } }; };
  test("emberFire: one decoration on the card; the sprite at the box's bottom centre scaled about its foot; the glow only on lit frames; a stepped state steps", () => {
    const { run, spec, loops, later } = fake(), card = { el: "c" };
    const d = K.emberFire(run, card, { id: "pit", sprite: SP, frames: FRAMES, lit: ROWS, state: "flames", w: 100, h: 50, scale: 0.8, glow: 60, at: 0.4, data: { flip: true }, more: (box) => `<i data-more="${box.data.flip}"></i>` });
    assert.equal(d, spec);
    assert.deepEqual([d.id, d.zone, d.at, d.w, d.h, d.inset, d.sink], ["pit", "centre-top", 0.4, 100, 50, 6, 3]);
    assert.deepEqual(d.data, { flip: true, f: 1, scale: 0.8, glow: 60 });
    assert.deepEqual(d.pick([{ el: "a" }, { el: "c" }]).map((c) => c.el), ["c"], "default: the card given");
    const box = boxOf(d);
    d.draw(box);
    assert.match(box.el.html, /^<div class="ember-w" style="position:absolute;left:26px;top:22px;width:48px;height:28px;transform-origin:50% 100%;transform:scale\(0\.8\)">/);
    assert.match(box.el.html, /<div class="ember-g" style="position:absolute;inset:0;opacity:1"><div class="glow" style="width:60px;height:60px;left:-6px;top:-13px">/, "the glow at (w/2, 0.6 h) of the sprite");
    assert.match(box.el.html, /class="ember-f"/);
    assert.match(box.el.html, /<i data-more="true"><\/i>$/, "the show's props after the fire");
    assert.deepEqual(loops, [[box.img, 48, 1800, 3, 1]], "the flames step at 600 ms a frame");
    d.data.f = 6;
    d.draw(box);
    assert.match(box.el.html, /class="ember-g" style="position:absolute;inset:0;opacity:0"/, "no glow on an unlit frame");
    assert.equal(loops.length, 1, "nothing steps");
    const o2 = fake();
    K.emberFire(o2.run, card, { sprite: SP, frames: FRAMES, lit: ROWS, glowAt: [10, 20], step: 400 });
    const b2 = boxOf(o2.spec);
    o2.spec.data.f = 2;
    o2.spec.draw(b2);
    assert.match(b2.el.html, /left:0px;top:0px;width:48px;height:28px;.*scale\(1\)/, "the sprite's own size by default");
    assert.match(b2.el.html, /width:0px;height:0px;left:10px;top:20px/, "glowAt; no glow size: 0");
    assert.deepEqual(o2.loops[0].slice(1), [48, 1200, 3, 1], "step");
    assert.deepEqual(later.map((l) => l[0]), [1500], "its smoke tick starts");
  });
  test("emberFire: an unknown first state shows frame 0; the box is raised to hold the glow (o.glowMax or o.glow, scaled about the foot)", () => {
    const { run, spec } = fake();
    K.emberFire(run, { el: "c" }, { sprite: SP, frames: FRAMES, lit: ROWS, state: "lid", smoke: false });
    assert.equal(spec.data.f, 0, "frame 0, never null");
    const o2 = fake();
    K.emberFire(o2.run, { el: "c" }, { sprite: SP, frames: FRAMES, glow: 60, glowAt: [24, 18], smoke: false });
    assert.equal(o2.spec.h, Math.ceil(10 + 60 * 0.5 * 1.06), "the glow's visible part above its centre, 10 px over the foot");
    const o3 = fake();
    K.emberFire(o3.run, { el: "c" }, { sprite: SP, frames: FRAMES, glow: 20, glowMax: 80, glowAt: [24, 18], scale: 2, h: 30, smoke: false });
    assert.equal(o3.spec.h, Math.ceil(20 + 80 * 0.5 * 1.06), "the largest glow, the sprite scaled");
    assert.equal(K.emberHeight(SP, 90, 40, 18), 90, "a box tall enough is kept");
  });
  // A shown box of the fake: 100 × 50 at (200, 300); puffs and fades recorded.
  const shownRun = (o = {}) => {
    const t = fake(), puffs = [], fx = [];
    Object.assign(t.run, {
      stage: { appendChild() {} }, sleep: () => Promise.resolve(true), ctx: () => ({ family: o.family || "clear", condition: o.condition || "sunny" }),
      fx: (el, kf, opt) => { const a = { el, kf, opt }; a.finished = new Promise((ok, no) => { a.end = ok; a.cancel = no; }); fx.push(a); if (el && el.made) puffs.push(a); return a; },
    });
    return { ...t, puffs, fx };
  };
  const showBox = (spec) => { const g = { appendChild: (p) => { p.made = true; } }; spec.g = g; spec.boxes.set("c", { x: 200, y: 300, w: 100, h: 50, data: spec.data, el: {} }); };
  const withDecor = async (f) => {
    const keep = [T.DECOR.state, T.DECOR.redraw], drawn = [];
    T.DECOR.state = "shown";
    T.DECOR.redraw = (d) => drawn.push(d.data.f);
    const doc = globalThis.document.createElement;
    globalThis.document.createElement = (t) => Object.assign(doc(t), { made: true });
    try { await f(drawn); } finally { [T.DECOR.state, T.DECOR.redraw] = keep; globalThis.document.createElement = doc; }
  };
  test("emberFire's smoke: two pale ash puffs every 3 s from smokeAt while a lit frame shows, leaning o.lean (the wind's by default); steam in rain; none unlit, hidden, with smoke: false or once gone", () => withDecor(() => {
    const { run, spec, later, puffs } = shownRun();
    K.emberFire(run, { el: "c" }, { sprite: SP, frames: FRAMES, lit: ROWS, state: "embers", w: 100, h: 50, smokeAt: [34, 8], lean: () => -14 });
    showBox(spec);
    later.shift()[1]();
    assert.equal(puffs.length, 2, "two puffs");
    for (const p of puffs) {
      const m = /translate\(([-\d.]+)px,([-\d.]+)px\) translate\(0,0\)/.exec(p.kf[0].transform).slice(1).map(Number);
      assert.deepEqual(m, [200 + 50 + 10 - 1, 300 + 50 - 20 - 2], "from smokeAt in the box");
      const end = /translate\(([-\d.]+)px,([-\d.]+)px\) scale\(\.5\)/.exec(p.kf[1].transform).slice(1).map(Number);
      assert.ok(end[0] >= -18 && end[0] <= -10, `leans ${end[0]}`);
    }
    assert.deepEqual(later.map((l) => l[0]), [3000]);
    spec.data.f = 6;
    later.shift()[1]();
    assert.equal(puffs.length, 2, "none on an unlit frame");
    spec.data.f = 4;
    T.DECOR.state = "faded";
    later.shift()[1]();
    assert.equal(puffs.length, 2, "none while the decorations are faded");
    T.DECOR.state = "shown";
    spec.dead = true;
    later.shift()[1]();
    assert.equal(later.length, 0, "a gone fire stops ticking");
    const wet = shownRun({ family: "rain", condition: "rainy" });
    K.emberFire(wet.run, { el: "c" }, { sprite: SP, frames: FRAMES, lit: ROWS, state: "embers" });
    showBox(wet.spec);
    wet.later.shift()[1]();
    assert.equal(wet.puffs.length, 5, "three of steam more in rain");
    const windy = shownRun({ family: "partly", condition: "windy" });
    K.emberFire(windy.run, { el: "c" }, { sprite: SP, frames: FRAMES, lit: ROWS, state: "embers" });
    showBox(windy.spec);
    windy.later.shift()[1]();
    const dx = /translate\(([-\d.]+)px,[-\d.]+px\) scale\(\.5\)/.exec(windy.puffs[0].kf[1].transform)[1];
    assert.ok(+dx >= 10 && +dx <= 18, `the default lean: EMBER_LEAN[windOf(ctx)], ${dx}`);
    const o2 = fake();
    K.emberFire(o2.run, { el: "c" }, { sprite: SP, frames: FRAMES, smoke: false });
    assert.equal(o2.later.length, 0);
  }));
  test("emberSmoke: one puff now from smokeAt, o.at or o.up above the foot; o.dx over the lean; null with no box shown", () => withDecor(() => {
    const { run, spec, puffs } = shownRun();
    const d = K.emberFire(run, { el: "c" }, { sprite: SP, frames: FRAMES, lit: ROWS, w: 100, h: 50, smoke: false });
    assert.equal(K.emberSmoke(run, d), null, "no box yet");
    showBox(spec);
    assert.deepEqual(K.emberSmoke(run, d, { up: 30, n: 3, dx: 0 }), { x: 250, y: 320 });
    assert.equal(puffs.length, 3);
    assert.deepEqual(K.emberSmoke(run, d, { at: [24, 28] }), { x: 250, y: 350 }, "at the sprite's foot");
    assert.equal(K.emberSmoke(run, null), null);
  }));
  test("emberSet: a name or a frame; nothing to do for the same frame, an unknown state or no fire; at once while nothing is shown", async () => {
    const { run, spec } = fake();
    K.emberFire(run, { el: "c" }, { sprite: SP, frames: FRAMES, lit: ROWS, state: "laid", smoke: false });
    assert.equal(await K.emberSet(run, spec, "laid"), true);
    assert.equal(await K.emberSet(run, spec, "lid"), true);
    assert.equal(spec.data.f, 0);
    assert.equal(await K.emberSet(run, null, "ash"), true);
    assert.equal(await K.emberSet(run, spec, "flames", 1200), true);
    assert.equal(spec.data.f, 1, "no box shown: set at once (the next draw shows it)");
    assert.equal(await K.emberSet(run, spec, 5), true);
    assert.equal(spec.data.f, 5);
    run.dead = true;
    assert.equal(await K.emberSet(run, spec, "ash"), false, "false once the run is dead");
  });
  // A shown fire whose box holds a real-looking wrapper: frames stacked in it.
  const fireBox = (spec) => {
    const kids = [], el = (cls) => ({ cls, isConnected: true, querySelector: () => ({}) });
    const w = {
      kids, glow: el("ember-g"),
      querySelector: (q) => (q === ".ember-g" ? w.glow : kids.find((k) => k.cls === "ember-f") || null),
      insertAdjacentHTML: (_, html) => { const k = el(/class="ember-f"/.test(html) ? "ember-f" : ""); k.html = html; kids.push(k); },
      get lastElementChild() { return kids[kids.length - 1]; },
    };
    kids.push(el("ember-f"));
    spec.boxes.set("c", { x: 0, y: 0, w: 48, h: 28, data: spec.data, el: { querySelector: (q) => (q === ".ember-w" ? w : null) } });
    return w;
  };
  const tick = () => new Promise((ok) => setImmediate(ok));
  test("emberSet's cross-fade: the new frame in over the old, the glow from the old frame's to the new one's (glowMs), opacity only; data.f set at once, redrawn at the end", () => withDecor(async (drawn) => {
    const { run, spec, fx } = shownRun();
    K.emberFire(run, { el: "c" }, { sprite: SP, frames: FRAMES, lit: ROWS, state: "laid", smoke: false });
    const w = fireBox(spec);
    const p = K.emberSet(run, spec, "flames", 1200, 3000);
    assert.equal(spec.data.f, 1, "a redraw during the fade shows the new frame");
    assert.equal(fx.length, 3, "old out, glow, new in");
    const [out, glow, inn] = fx;
    assert.equal(out.el, w.kids[0]);
    assert.deepEqual(out.kf, [{ opacity: 1 }, { opacity: 0 }]);
    assert.deepEqual(glow.kf, [{ opacity: 0 }, { opacity: 1 }], "laid is unlit, the flames lit");
    assert.deepEqual([out.opt.duration, glow.opt.duration, inn.opt.duration], [1200, 3000, 1200]);
    assert.equal(inn.el, w.kids[1]);
    assert.match(inn.el.html, /class="ember-f"/);
    assert.deepEqual(inn.kf, [{ opacity: 0 }, { opacity: 1 }]);
    for (const a of fx) for (const k of a.kf) assert.deepEqual(Object.keys(k), ["opacity"], "opacity only");
    inn.end();
    assert.equal(await p, true);
    assert.deepEqual(drawn, [1], "redrawn once at the end");
  }));
  test("emberSet: a call during a fade waits for it, then fades on from there (never back to full); the same state twice is one fade; a redraw mid-fade is no cut", () => withDecor(async (drawn) => {
    const { run, spec, fx } = shownRun();
    K.emberFire(run, { el: "c" }, { sprite: SP, frames: FRAMES, lit: ROWS, state: "laid", smoke: false });
    let w = fireBox(spec);
    const red = T.DECOR.redraw;
    T.DECOR.redraw = (d) => { red(d); w = fireBox(spec); }; // a redraw: the new frame alone
    const p1 = K.emberSet(run, spec, "embers"), p2 = K.emberSet(run, spec, "embers"), p3 = K.emberSet(run, spec, "ash");
    await tick();
    assert.equal(fx.length, 3, "one fade running; the others wait");
    fx[2].end();
    assert.equal(await p1, true);
    assert.equal(await p2, true, "the same state: nothing more to do");
    assert.deepEqual(drawn, [4]);
    await tick();
    assert.equal(fx.length, 6, "one more fade, from the frame the first one ended on");
    assert.deepEqual(fx[4].kf, [{ opacity: 1 }, { opacity: 0 }], "the glow from lit embers to unlit ash");
    assert.equal(fx[3].el, w.kids[0]);
    assert.equal(spec.data.f, 6);
    fx[5].el.isConnected = false; // a scroll redrew the box mid-fade: it already shows ash
    fx[5].cancel();
    assert.equal(await p3, true);
    assert.deepEqual(drawn, [4], "no second redraw: no jump");
  }));
});

describe("toolkit: shared by the Portuguese shows (drawing, the plan's time and sky, small moves)", () => {
  test("line: both ends included, rounded; outside the grid ignored", () => {
    const g = K.grid(5, 3);
    K.line(g, 0, 0, 4, 2, "x");
    assert.deepEqual(K.out(g), ["x....", ".xx..", "...xx"]);
    const h = K.grid(3, 3);
    K.line(h, 1, -2, 1, 5, "y");
    assert.deepEqual(K.out(h), [".y.", ".y.", ".y."]);
    const one = K.grid(2, 1);
    K.line(one, 1, 0, 1, 0, "z");
    assert.deepEqual(K.out(one), [".z"], "a single point");
  });
  test("eyesOf: the lowest row with sksks → [y, first eye, last eye]; one: a profile's sks counts; none: null", () => {
    const face = ["..sksks..", ".sksksk..", "..sss...."];
    assert.deepEqual(K.eyesOf(face), [1, 2, 4], "the lowest such row");
    assert.equal(K.eyesOf(["..sks..", "..sss.."]), null, "one eye does not count by default");
    assert.deepEqual(K.eyesOf(["..sks..", "..sss.."], true), [0, 3, 3]);
    assert.deepEqual(K.eyesOf([".sksks.", "..sks.."], true), [1, 3, 3], "the lowest row wins");
  });
  test("shadesAt: shadesOn's at, one pixel past each outer eye; none on the frames in skip", () => {
    const F = ["......", ".sksks", ".sssss"], at = K.shadesAt([1]);
    assert.deepEqual(at(F, 0), [1, 1, 5]);
    assert.equal(at(F, 1), null, "skipped");
    assert.equal(at(["....", "...."], 0), null, "no face");
    assert.deepEqual(K.shadesAt([], true)(["..sks"], 0), [0, 2, 4], "a profile");
    assert.deepEqual(K.shadesOn([F], K.shadesAt())[0][2], "..kkkkk.", "on the outlined grid");
  });
  test("pinOn: the mark down rows under the collar, its right edge one pixel inside the coat's front; o.out, o.row; no coat: none", () => {
    const F = ["..ss..", ".cccc.", ".cccc.", ".cccc.", ".cccc."], M = ["ab", "cd"];
    const [g] = K.pinOn([F], "c", M);
    assert.deepEqual([g.length, g[0].length], [7, 8], "the outlined grid");
    assert.deepEqual(g.slice(4, 6), ["...ab...", "...cd..."], "rows 3-4 of the frame, right edge at column 3");
    assert.deepEqual(K.pinOn([F], "c", M, { out: 1, down: 1 })[0].slice(3, 5), ["....ab..", "....cd.."]);
    assert.deepEqual(K.pinOn([F], "c", M, { row: (r) => r.includes("s") && r.includes("c") })[0], K.blank(8, 7), "no such collar row: none");
    assert.deepEqual(K.pinOn([["....", "...."]], "c", M)[0], K.blank(6, 4));
  });
  test("basilPot and CLAY_JUG: shared rows in the show's palette; the pot's three frames, more on the flagged ones", () => {
    const pot = K.basilPot();
    assert.equal(pot.length, 3);
    for (const f of pot) assert.deepEqual([f.length, f[0].length], [14, 9]);
    assert.ok(!/[fH]/.test(pot[0].join("")) && /f/.test(pot[1].join("")), "the flag only on frames 1 and 2");
    assert.notDeepEqual(pot[1], pot[2], "2: the dome stroked");
    assert.deepEqual(pot[1].slice(3), pot[0].slice(3), "the same pot under the flag");
    const more = K.basilPot((P, H) => { P(0, 0, "K"); H(1, 2, 1, "K"); });
    assert.equal(more[0][0][0], ".", "not on the bare pot");
    assert.deepEqual([more[1][0][0], more[2][1].slice(1, 3)], ["K", "KK"]);
    assert.deepEqual([K.CLAY_JUG.length, K.CLAY_JUG[0].length], [8, 6]);
    assert.ok(K.CLAY_JUG.every((r) => /^[.Ttf]+$/.test(r)));
  });
  test("cell: 0 the small hours, 1 dawn … 5 night, 3 without a phase; WILD: a storm or the exceptional", () => {
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk", "night"].map((phase) => K.cell({ phase })), [1, 2, 3, 4, 5]);
    assert.equal(K.cell({ phase: "night", rising: true }), 0);
    assert.equal(K.cell({ phase: "night", rising: false }), 5);
    assert.equal(K.cell({}), 3);
    assert.deepEqual(["clear", "partly", "cloudy", "fog", "rain", "storm", "snow", "exceptional"].filter(K.WILD), ["storm", "exceptional"]);
  });
  test("skyLook: palm under rain, a storm, snow or the exceptional, else nod; o.warm in the cold, o.grey under a grey sky", () => {
    const fams = ["clear", "partly", "cloudy", "fog", "rain", "storm", "snow", "exceptional"];
    assert.deepEqual(fams.map((family) => K.skyLook({ family, band: "cold" })), ["nod", "nod", "nod", "nod", "palm", "palm", "palm", "palm"]);
    assert.deepEqual(fams.map((family) => K.skyLook({ family, band: "freezing" }, { warm: true })), ["warm", "warm", "warm", "warm", "palm", "palm", "palm", "palm"]);
    assert.equal(K.skyLook({ family: "clear", band: "mild" }, { warm: true }), "nod");
    assert.deepEqual(fams.map((family) => K.skyLook({ family }, { grey: true })), ["nod", "nod", "shrug", "shrug", "palm", "palm", "palm", "palm"]);
  });
  test("onCardEl: a pick of the one card", () => {
    assert.deepEqual(K.onCardEl("b")([{ el: "a" }, { el: "b" }, { el: "c" }]).map((c) => c.el), ["b"]);
  });
  const fxRun = () => { const fx = []; return { fx, run: { fx: (el, kf, o) => { fx.push({ el, kf, o }); return { el }; } } }; };
  test("bob, nod: translate through ys on a cast actor's body or an element; ms or options; none without one", () => {
    const { run, fx } = fxRun(), sq = {}, a = { el: { sq } }, el = {};
    K.bob(run, a, [0, -3, 0], 380);
    K.bob(run, el, [0, 2], { duration: 900, easing: "ease-in-out" }, "X");
    K.nod(run, a);
    assert.equal(K.nod(run, null), null);
    assert.deepEqual(fx.map((f) => [f.el, f.kf.map((k) => k.transform), f.o]), [
      [sq, ["translateY(0px)", "translateY(-3px)", "translateY(0px)"], { duration: 380 }],
      [el, ["translateX(0px)", "translateX(2px)"], { duration: 900, easing: "ease-in-out" }],
      [sq, ["translateY(0px)", "translateY(2px)", "translateY(0px)"], { duration: 450 }],
    ]);
  });
  test("rise: o.frame, o.op at the fullest, o.clear held under the keep-clear line", () => {
    const keep = document.createElement, made = [], fx = [];
    document.createElement = () => ({ set innerHTML(html) { this.content = { firstChild: { html } }; } });
    const run = { fx: (el, kf, o) => { fx.push({ kf, o }); return { finished: new Promise(() => {}) }; } }, parent = { appendChild: (e) => made.push(e) };
    const sp = { url: "data:x", w: 8, h: 6, n: 3 };
    try {
      K.rise(run, parent, sp, 100, 500, { frame: 2, op: 0.7, dx: 0, up: 20 });
      assert.match(made[0].html, /left:96px;top:494px;/);
      assert.match(made[0].html, /translateX\(-16px\)/, "frame 2");
      assert.equal(fx[0].kf[1].opacity, 0.7);
      K.rise(run, parent, sp, 100, T.KEEP.y, { clear: true, up: 20 });
      assert.match(made[1].html, new RegExp(`top:${Math.round(T.KEEP.y + 6 + 20 + 4 - 6)}px;`), "held so it never rises into the zone");
      K.rise(run, parent, sp, 100, T.KEEP.y);
      assert.match(made[2].html, new RegExp(`top:${Math.round(T.KEEP.y - 6)}px;`), "without clear: where asked");
      assert.match(made[2].html, /translateX\(-0px\)|translateX\(0px\)/, "frame 0 by default");
      // in a decoration's box whose top is 2 px under the line (lowered onto a stand-in card): steam
      // whose top starts at the box's top rises 2 px, not 14, so its top never passes the line (#123)
      const group = { dataset: { sfDecor: "stall" }, style: {} };
      const box = { classList: { contains: (c) => c === "db" }, dataset: {}, parentNode: group, style: { top: `${T.KEEP.y + 2}px` }, appendChild: (e) => made.push(e) };
      K.rise(run, box, sp, 20, 6, { up: 14, dx: 0 });
      assert.deepEqual(fx[3].kf.map((k) => k.transform), ["translate(0px,0px) scale(.6)", "translate(0px,-2px) scale(1)", "translate(0px,-2px) scale(1)"], "held under the line; the first keyframe in px, so run.clear reads it");
      K.rise(run, box, sp, 20, 40, { up: 14, dx: 0 });
      assert.equal(fx[4].kf[2].transform, "translate(0px,-14px) scale(1)", "room enough: as asked");
      const weather = { ...box, parentNode: { dataset: { sfDecor: "caps", sfWeather: "" }, style: {} } };
      K.rise(run, weather, sp, 20, 6, { up: 14, dx: 0 });
      assert.equal(fx[5].kf[2].transform, "translate(0px,-14px) scale(1)", "not the weather's");
      // its foot less than its height under a lowered box's top (Dragobete's notes, Christmas's
      // steam): it starts lower, its top on the line, and only fades in and out there
      const lowered = { ...box, style: { top: `${T.KEEP.y}px` } };
      K.rise(run, lowered, sp, 20, 0, { up: 14, dx: 0 });
      assert.match(made[6].html, /left:16px;top:0px;/, "its top on the box's top, the line");
      assert.equal(fx[6].kf[2].transform, "translate(0px,0px) scale(1)", "no rise over the line");
      // in the group itself (at the overlay's origin), and nested in a box: the inline tops up to the group count
      const inGroup = { ...group, appendChild: (e) => made.push(e) };
      K.rise(run, inGroup, sp, 20, T.KEEP.y + 2, { up: 14, dx: 0 });
      assert.match(made[7].html, new RegExp(`top:${Math.ceil(T.KEEP.y)}px;`), "the group's particle starts under the line");
      assert.equal(fx[7].kf[2].transform, "translate(0px,0px) scale(1)", "the group's: held");
      const nested = { classList: { contains: () => false }, dataset: {}, parentNode: { ...box, style: { top: `${T.KEEP.y - 10}px` } }, style: { top: "16px" }, appendChild: (e) => made.push(e) };
      K.rise(run, nested, sp, 20, 6, { up: 14, dx: 0 });
      assert.equal(fx[8].kf[2].transform, "translate(0px,-6px) scale(1)", "nested 16 px down a box whose top is 10 px over the line: 6 px of rise");
    } finally { document.createElement = keep; }
  });
  test("run.clear: a particle anywhere in a decoration, a box and a whole group are held under the line from where the tops up to its group put them; two translations, or a move along one axis, read as one (#123); on the stage, from its own top", () => {
    const stage = { dataset: {} }, run = { stage };
    const clear = (el, kf) => T.ShowRun.prototype.clear.call(run, el, kf);
    const part = (parentNode, top = 0) => ({ classList: { contains: () => false }, closest: () => null, dataset: {}, parentNode, style: { top: `${top}px`, height: "6px" } });
    const group = { dataset: { sfDecor: "x" }, style: {} }, box = { classList: { contains: (c) => c === "db" }, dataset: {}, parentNode: group, style: { top: `${T.KEEP.y + 4}px` } };
    const inner = { dataset: {}, parentNode: box, style: { top: "6px" } };
    const up = [{ transform: "translate(0px,0px)" }, { transform: "translate(0px,-30px)" }];
    const ys = (kf) => kf.map((k) => k.transform);
    assert.deepEqual(ys(clear(part(box, 2), up)), ["translate(0px,0px)", "translate(0px,-6px)"], "in a box 4 px under the line, 2 px down it: 6 px of rise");
    assert.deepEqual(ys(clear(part(inner, 0), up)), ["translate(0px,0px)", "translate(0px,-10px)"], "nested 6 px down in that box: 10 px");
    assert.deepEqual(ys(clear(part(group, T.KEEP.y + 1), up)), ["translate(0px,0px)", "translate(0px,-1px)"], "in the group itself");
    const weather = { dataset: { sfDecor: "caps", sfWeather: "" }, style: {} };
    assert.equal(clear(part(weather, 0), up), up, "not the weather's");
    assert.equal(clear(part({ dataset: {}, style: {} }, 0), up), up, "not in a decoration");
    // a box itself and a decoration's whole group (a hop, a leave) are held the same way
    const boxEl = { ...part(group, T.KEEP.y + 4), classList: { contains: (c) => c === "db" } };
    assert.deepEqual(ys(clear(boxEl, up)), ["translate(0px,0px)", "translate(0px,-4px)"], "a box 4 px under the line: 4 px of rise");
    const low = { ...part(group, T.KEEP.y + 200), classList: { contains: (c) => c === "db" } };
    assert.equal(clear(low, up), up, "a box far under the line: as given");
    const leave = [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-26px)", opacity: 0 }];
    const g2 = { classList: { contains: () => false }, closest: () => null, dataset: { sfDecor: "share" }, parentNode: {}, style: {}, querySelectorAll(q) { return this.children.filter((b) => b.classList.contains(q.slice(1))); },
      children: [{ classList: { contains: (c) => c === "db" }, style: { top: `${T.KEEP.y + 1}px`, height: "40px" } }, { classList: { contains: () => false }, style: { top: "0px" } }] };
    assert.deepEqual(clear(g2, leave).map((k) => [k.transform, k.opacity]), [["translate(0px,0px)", 1], ["translate(0px,-1px)", 0]], "a group leaving: held from the top of its boxes (a particle in it at 0 is not one)");
    const capsGroup = { ...g2, dataset: { sfDecor: "caps", sfWeather: "" } };
    assert.equal(clear(capsGroup, leave), leave, "not the weather's group");
    assert.equal(clear({ ...g2, children: [] }, leave), leave, "a group with no box: as given");
    const hop = [{ transform: "translateY(0)" }, { transform: "translateY(-10px)", offset: 0.25 }, { transform: "translateY(0)" }];
    assert.deepEqual(ys(clear(part(box, 0), hop)), ["translate(0px,0px)", "translate(0px,-4px)", "translate(0px,0px)"], "a hop along one axis in a box 4 px under the line");
    const y = T.KEEP.y + 10, spark = [{ transform: `translate(5px,${y}px) translate(0px,0px)` }, { transform: `translate(5px,${y}px) translate(3px,-40px)` }];
    assert.deepEqual(ys(clear(part(stage), spark)), [`translate(5px,${y}px)`, `translate(8px,${Math.round(T.KEEP.y)}px)`], "on the stage: folded and held at the line");
    const still = [{ transform: `translate(5px,${y}px) translate(0px,0px)` }, { transform: `translate(5px,${y}px) translate(0px,-4px)` }];
    assert.equal(clear(part(stage), still), still, "nothing to hold: the keyframes as given");
    // on the stage with an inline top of its own (what rise() puts there): held from that top,
    // so a mark well under the line keeps its place and its rise
    assert.equal(clear(part(stage, T.KEEP.y + 200), up), up, "well under the line: as given");
    assert.deepEqual(ys(clear(part(stage, T.KEEP.y + 10), up)), ["translate(0px,0px)", "translate(0px,-10px)"], "10 px under the line: 10 px of rise");
    const fade = up.map((k, i) => ({ ...k, opacity: 1 - i }));
    assert.deepEqual(clear(part(stage, T.KEEP.y - 10), fade).map((k) => [k.transform, k.opacity]), [["translate(0px,10px)", 1], ["translate(0px,10px)", 0]], "asked for over the line: held on it");
    // a strip low on the dashboard: over its floor as given, across it held on it; a rise() from under it is fixed to the screen
    const floor = T.KEEP.floor, keep = document.createElement, made = [];
    document.createElement = () => ({ set innerHTML(html) { this.content = { firstChild: { html, dataset: {} } }; } });
    try {
      T.KEEP.floor = T.KEEP.y + 300;
      assert.equal(clear(part(stage, T.KEEP.y + 200), fade), fade, "over the floor: as given");
      assert.equal(clear(part(stage, T.KEEP.y + 300), fade)[0].transform, "translate(0px,-6px)", "on the floor: held over it");
      const onStage = { appendChild: (e) => made.push(e) }, r = { stage: onStage, fx: () => ({ finished: new Promise(() => {}) }) }, sp = { url: "data:x", w: 8, h: 6, n: 1 };
      K.rise(r, onStage, sp, 100, T.KEEP.floor);
      K.rise(r, onStage, sp, 100, T.KEEP.floor + 100);
      assert.deepEqual(made.map((e) => "sfFixed" in e.dataset), [false, true], "only the one from under the floor is fixed");
    } finally { T.KEEP.floor = floor; document.createElement = keep; }
  });
  test("fadeFrame: data[k] at once, the old boxes fade out as the new ones fade in, the two added up in a box of their own (what both show stays solid), the old ones removed at the end; waits for a running fade; at once when not shown", async () => {
    const keep = [T.DECOR.redraw, T.DECOR.state, document.createElement];
    const fx = [], run = { dead: false, fx: (el, kf, o) => { const a = { el, kf, o }; a.finished = new Promise((ok) => { a.end = ok; }); fx.push(a); return a; } };
    const g = { kids: [] };
    const mk = (tag) => ({ tag, style: {}, kids: [], removed: false, remove() { this.removed = true; }, before(e) { g.kids.splice(g.kids.indexOf(this), 0, e); }, append(...es) { g.kids = g.kids.filter((k) => !es.includes(k)); this.kids.push(...es); } });
    const d = { dead: false, data: { f: 0 }, g, boxes: new Map([["c", { el: mk("old0") }]]) };
    let n = 0;
    T.DECOR.redraw = (x) => { const el = mk(`new${++n}`); x.boxes = new Map([["c", { el }]]); g.kids = [el]; };
    T.DECOR.state = "shown";
    document.createElement = (tag) => mk(tag);
    try {
      const p1 = K.fadeFrame(run, d, 2, 1200), p2 = K.fadeFrame(run, d, 3);
      assert.equal(d.data.f, 2, "the new value from the start");
      const [pair] = g.kids, [was, now] = pair.kids;
      assert.deepEqual([g.kids.length, was.tag, now.tag], [1, "old0", "new1"], "the old box under the new one, both shown");
      assert.deepEqual([pair.style.isolation, now.style.mixBlendMode], ["isolate", "plus-lighter"]);
      assert.deepEqual(fx.map((a) => [a.el.tag, a.kf, a.o.duration]), [["old0", [{ opacity: 1 }, { opacity: 0 }], 1200], ["new1", [{ opacity: 0 }, { opacity: 1 }], 1200]]);
      fx.forEach((a) => a.end());
      assert.equal(await p1, true);
      assert.equal(fx[0].el.removed, true, "the old box removed");
      assert.deepEqual([now.removed, pair.style.isolation, now.style.mixBlendMode], [false, "", ""], "the new one drawn as usual");
      assert.equal(await Promise.race([p2, new Promise((ok) => setTimeout(() => ok("waiting"), 20))]), "waiting", "the second waits, then fades");
      assert.equal(d.data.f, 3);
      fx.slice(2).forEach((a) => a.end());
      assert.equal(await p2, true);
      assert.equal(await K.fadeFrame(run, d, 3), true, "nothing to do");
      T.DECOR.state = "faded";
      assert.equal(await K.fadeFrame(run, d, 4), true);
      assert.deepEqual([d.data.f, fx.length], [4, 4], "not shown: at once, no fade");
      assert.equal(await K.fadeFrame(run, null, 1), true);
    } finally { [T.DECOR.redraw, T.DECOR.state, document.createElement] = keep; }
  });
  const castWith = () => {
    const loops = [], run = { dead: false, fx: (el, kf, o) => { loops.push({ el, kf, o }); return { cancel() {} }; },
      wear: (el, sp, x, y, look) => { const img = { style: {}, dataset: { look } }; el.imgs.push(img); return img; },
      actor: () => { const el = { imgs: [{ style: {} }], dataset: {}, style: {}, fl: { style: {} }, querySelectorAll: () => el.imgs }; return el; } };
    return { C: K.cast(run, true), loops };
  };
  test("C.pose: the walk cycle; a.carry two frames from it at half the cycle; a.still a frame held", () => {
    const { C, loops } = castWith(), a = C.actor({ w: 10, h: 10 }, "x", { cycle: 400 });
    const kf = () => loops[loops.length - 1].kf.map((k) => k.transform);
    C.pose(a, -1);
    assert.deepEqual([kf(), loops[0].o.duration], [["translateX(0px)", "translateX(-40px)"], 400]);
    a.carry = 8;
    C.pose(a, -1);
    assert.deepEqual([kf(), loops[1].o.duration], [["translateX(-80px)", "translateX(-100px)"], 200]);
    a.still = 6;
    C.pose(a, -1);
    assert.deepEqual([loops.length, a.strips[0].style.transform], [2, "translateX(-60px)"], "held, no cycle");
    C.pose(a, 3);
    assert.equal(a.strips[0].style.transform, "translateX(-30px)", "a frame is a frame");
  });
  test("C.wear: one more strip on the body, on the body's frame now, stepping with it from the next pose", () => {
    const { C } = castWith(), a = C.actor({ w: 10, h: 10 }, "x");
    C.pose(a, 5);
    const img = C.wear(a, { url: "u" }, "smudge");
    assert.deepEqual([img.dataset.look, img.style.transform, a.strips.length], ["smudge", "translateX(-50px)", 2]);
    C.pose(a, 2);
    assert.equal(img.style.transform, "translateX(-20px)");
  });
});

describe("toolkit: one tile, a mirrored spot, the sea (families tiles, spots, sea)", () => {
  test("setTile: one tile to a frame; f < 0 hides it; true when it shows and did not before", () => {
    const t = { dataset: {}, style: {}, firstChild: { style: {} } }, sp = { w: 32 };
    assert.equal(K.setTile(t, sp, 2), true, "never set");
    assert.deepEqual([t.style.opacity, t.firstChild.style.transform], [1, "translateX(-64px)"]);
    assert.equal(K.setTile(t, sp, 3), false, "already shown");
    assert.equal(K.setTile(t, sp, -1), false);
    assert.equal(t.style.opacity, 0);
    assert.equal(K.setTile(t, sp, 0), true, "shown again");
  });
  test("cardSpots, spotFrame: a spot with flip is mirrored; spotFrame turns it either way", () => {
    let spec;
    const run = { decorate: (s) => (spec = Object.assign(s, { boxes: new Map(), dead: false })), fx: () => {} };
    const sp = { url: "data:x", w: 10, h: 8, n: 3 }, s1 = { el: "c", frac: 0, frame: 1, flip: true };
    const d = K.cardSpots(run, "pots", [s1], { h: 8, sprite: () => sp });
    const el = { set innerHTML(v) { this.html = v; } }, box = { el, card: { el: "c", top: 50 }, x: 0, y: 0, w: 100, h: 8, data: spec.data };
    spec.draw(box);
    assert.match(el.html, /transform:scaleX\(-1\)/);
    const inner = { style: {} }, spot = { style: { width: "10px" }, firstChild: inner, querySelector: () => ({ style: {} }) };
    d.boxes.set("c", { el: { querySelector: () => spot } });
    assert.equal(K.spotFrame(d, s1, 2, false), spot);
    assert.deepEqual([s1.frame, s1.flip, inner.style.transform], [2, false, ""]);
    K.spotFrame(d, s1, 0, true);
    assert.equal(inner.style.transform, "scaleX(-1)");
    K.spotFrame(d, s1, 1);
    assert.equal(inner.style.transform, "scaleX(-1)", "kept when not given");
  });
  test("cardSpots: a prop slides off what is drawn above its card and off what the decorations drawn before it hold, on each draw; it holds its own place", () => {
    let spec;
    const run = { decorate: (s) => (spec = Object.assign(s, { boxes: new Map(), dead: false })), fx: () => {} };
    const sp = { url: "data:x", w: 20, h: 30, n: 1 }, s1 = { el: "c", frac: 0, frame: 0 };
    K.cardSpots(run, "pots", [s1], { h: 30, sprite: () => sp });
    // a card 300 wide at (100, 300); the strip's box (inset 6, sink 2): x 106, w 288, y 272, h 30; the pot reaches 28 px above the card
    const txt = (l, r) => ({ l, r, t: 275, b: 295, k: 1 });
    const draw = (ink, others) => {
      const el = { set innerHTML(v) { this.html = v; } }, box = { el, card: { el: "c", left: 100, top: 300, width: 300, ink }, x: 106, y: 272, w: 288, h: 30, data: spec.data, others };
      spec.draw(box);
      return box;
    };
    let b = draw([]);
    assert.equal(s1.x0, 106, "nothing drawn above: at its end of the card, as asked");
    assert.deepEqual(b.held.map((q) => [q.l, q.r, q.t]), [[106, 126, 272]], "the place it holds for the ones drawn after it");
    b = draw([txt(100, 180)]);
    assert.equal(s1.x0, 180, "a name over the card's left end: next to it");
    assert.equal(s1.cx, 190);
    b = draw([txt(100, 180)], [{ l: 175, r: 240, t: 250, b: 300, k: 8 }]);
    assert.equal(s1.x0, 240, "a decoration drawn before it there: past it too");
    assert.equal(b.slides.length, 1, "noted for the check that redraws when content comes late");
    assert.equal(s1.frac, 0, "the wish is kept: the next draw starts from it again");
    draw([]);
    assert.equal(s1.x0, 106);
  });
  test("seaOn: the show's tile by the time and the weather, rolling, fixed, fading in; remove fades it out", async () => {
    const S = { waves: { url: "w", w: 16, h: 10 }, wavesNight: { url: "n", w: 16, h: 12 }, wavesFog: { url: "f", w: 16, h: 9 } }, fx = [];
    const run = { dead: false, stage: { appendChild() {} }, fx: (el, kf, o) => { fx.push({ el, kf, o }); return { finished: Promise.resolve() }; } };
    const keep = document.createElement;
    document.createElement = () => ({ dataset: {}, style: {}, remove() { this.gone = true; }, set innerHTML(v) { this.html = v; this.firstChild = { tag: "row" }; } });
    try {
      const sea = K.seaOn(run, { phase: "dusk", family: "clear" }, S, { ms: 700, cls: "my-sea" });
      assert.deepEqual([sea.H, sea.el.className, "sfFixed" in sea.el.dataset], [12, "my-sea", true]);
      assert.match(sea.el.html, /url\(n\)/);
      assert.deepEqual([fx[0].kf[1].transform, fx[0].o.duration, fx[0].o.iterations], ["translateX(-16px)", 700, Infinity]);
      assert.deepEqual(fx[1].kf, [{ opacity: 0 }, { opacity: 1 }]);
      assert.equal(K.seaOn(run, { phase: "morning", family: "fog" }, S).H, 9);
      assert.equal(K.seaOn(run, { phase: "morning", family: "rain" }, S).H, 10);
      assert.equal(fx[fx.length - 2].o.duration, 1600, "1600 ms a tile by default");
      await sea.remove();
      assert.equal(sea.el.gone, true);
    } finally { document.createElement = keep; }
  });
  test("cruise: across the way dir goes in ms, lift px up; dx, span, bob; still: in place", async () => {
    const fx = [], run = { fx: (el, kf, o) => { fx.push({ kf: kf.map((k) => k.transform), o }); return { finished: Promise.resolve() }; } };
    assert.equal(await K.cruise(run, {}, 20, 10, 1, 5000, { lift: 6 }), true);
    assert.deepEqual([fx[0].kf[0], fx[0].kf[8], fx[0].o.duration, fx[0].o.easing], ["translate(calc(0.00vw + -20px),calc(100vh - 16px))", "translate(calc(100.00vw + 0px),calc(100vh - 16px))", 5000, "linear"]);
    await K.cruise(run, {}, 20, 10, -1, 5000, { dx: 4, span: 40 });
    assert.deepEqual([fx[1].kf[0], fx[1].kf[8]], ["translate(calc(100.00vw + 4px),calc(100vh - 10px))", "translate(calc(0.00vw + -36px),calc(100vh - 10px))"]);
    await K.cruise(run, {}, 20, 10, 1, 5000, { still: 0.5 });
    assert.ok(fx[2].kf.every((k) => k === "translate(calc(50.00vw + -10px),calc(100vh - 10px))"), "moored");
    await K.cruise(run, {}, 20, 10, 1, 5000, { bob: 6 });
    assert.notEqual(fx[3].kf[1].split(",")[1], fx[3].kf[0].split(",")[1], "bobs");
    const cut = { fx: () => ({ finished: Promise.reject(new Error("cancelled")) }) };
    assert.equal(await K.cruise(cut, {}, 20, 10, 1, 100), false);
  });
});

describe("toolkit: doors (family doors)", () => {
  test("DOOR_PAL: three paints of the door, its frame, the band and the host", () => {
    assert.deepEqual(Object.keys(K.DOOR_PAL), ["portaAzul", "portaVerde", "portaCastanha"]);
    for (const p of Object.values(K.DOOR_PAL)) assert.deepEqual(Object.keys(p).sort(), ["B", "D", "G", "Q", "q"]);
  });
  test("houseFront: 18 × 20; shut with its knob, ajar, open on the host with a bowl, the arm out, a wave", () => {
    const F = [0, 1, 2, 3, 4].map((f) => K.houseFront(f));
    for (const f of F) assert.deepEqual([f.length, ...new Set(f.map((r) => r.length))], [20, 18]);
    assert.equal(F[0][11][11], "y", "the knob");
    assert.equal(F[0][6].slice(8, 10), "vv", "the pane");
    assert.equal(F[1][10].slice(8, 13), "DDDDD", "ajar: the door on the right half");
    for (const f of F.slice(2)) assert.equal(f[7].slice(8, 11), "sss", "the host's face");
    assert.deepEqual([F[2][12].slice(9, 14), F[3][12].slice(4, 8)], ["lllll", "llll"], "the bowl near, then on the other side");
    assert.deepEqual([F[3][12][14], F[4][7][12]], ["s", "s"], "the hand out; up in a wave");
    assert.deepEqual([F[0][5][17], F[0][18][0], F[0][19].slice(4, 14)], ["H", "B", "tttttttttt"]);
  });
  test("houseFront: o.shade, o.bowl, o.dress after the body and o.more after the bowl, on the open frames only", () => {
    const calls = [];
    const o = { shade: "W", bowl: "b", dress: (g, f) => { calls.push(["dress", f]); K.hl(g, 8, 10, 12, "c"); }, more: (g, f) => { calls.push(["more", f]); K.px(g, 10, 11, "M"); } };
    const F = [0, 2].map((f) => K.houseFront(f, o));
    assert.equal(F[0][5][17], "W");
    assert.deepEqual([F[1][12].slice(8, 14), F[1][13].slice(10, 13), F[1][11][10]], ["clllll", "bbb", "M"], "the bowl over the apron; the cake on the bowl");
    assert.deepEqual(calls, [["dress", 2], ["more", 2]]);
  });
  test("lineAt: the leader off px before the thing, the others behind; past it facing back without room; closer only if neither side has room", () => {
    const legs = [{ x0: 100, x1: 400, y: 300 }, { x0: 600, x1: 300, y: 260 }];
    assert.deepEqual(K.lineAt(legs, 0, 300, 30, 3, 24), { leg: 0, x: 270, spots: [{ leg: 0, x: 270 }, { leg: 0, x: 246 }, { leg: 0, x: 222 }] });
    assert.deepEqual(K.lineAt(legs, 0, 140, 30, 3, 24).spots.map((p) => p.x), [218, 194, 170], "no room behind: past it, the leader furthest");
    assert.deepEqual(K.lineAt(legs, 1, 560, 30, 2, 24).spots.map((p) => p.x), [506, 530], "a leg walked left: no room behind (to the right), so past it, the leader furthest");
    assert.deepEqual(K.lineAt([{ x0: 100, x1: 200, y: 300 }], 0, 150, 30, 4, 24).spots.map((p) => p.x), [120, 108, 100, 100], "12 px apart at the least, kept on the leg");
    assert.deepEqual(K.lineAt(legs, 0, 300, 30, 1, 24).spots, [{ leg: 0, x: 270 }], "one member");
  });
  const doorC = () => {
    const later = [], C = { halted: false, run: { dead: false, later: (ms, fn) => later.push([ms, fn]) }, wait: async () => !C.halted };
    return { C, later };
  };
  test("doorStop: the beat, open, a gift each on frame 3, a wave; shut later to its rest", async () => {
    const { C, later } = doorC(), frames = [], log = [];
    const ok = await K.doorStop(C, (f) => frames.push(f), { at: { ajar: 200, open: 600 }, hold: async () => { log.push("hold"); return true; }, gifts: 2, gap: 100, give: async (C2, i) => { log.push(`give ${i}`); return true; }, after: async () => { log.push("after"); return true; }, rest: 1 });
    assert.equal(ok, true);
    assert.deepEqual([frames, log], [[2, 3, 3, 4], ["hold", "give 0", "give 1", "after"]]);
    assert.deepEqual(later.map(([ms]) => ms), [200, 600, 1200, 1800], "ajar and open while it holds; ajar, then its rest");
    later.forEach(([, fn]) => fn());
    assert.deepEqual(frames.slice(4), [1, 2, 1, 1]);
  });
  test("doorStop: a step that says false or throws STOP stops it, and the door goes back to its rest at once", async () => {
    for (const give of [async () => false, async () => { throw K.STOP; }]) {
      const { C } = doorC(), frames = [];
      assert.equal(await K.doorStop(C, (f) => frames.push(f), { gifts: 2, give, rest: 1 }), false);
      assert.deepEqual(frames, [2, 3, 1]);
    }
    const { C, later } = doorC(), frames = [];
    assert.equal(await K.doorStop(C, (f) => frames.push(f), { at: { ajar: 100 }, hold: async () => { C.halted = true; return false; } }), false);
    later.forEach(([, fn]) => fn());
    assert.deepEqual(frames, [0], "shut; a timer after the halt sets nothing");
  });
  test("throughDoor: in, a step on through the door fading out (on its leg first); out, from inside to the door fading in, facing back", async () => {
    const moves = [], run = { dead: false, sleep: async () => true, later: () => {}, fx: (el, kf, o) => { moves.push(kf.map((k) => [k.transform, k.opacity])); return { finished: Promise.resolve(), effect: { getKeyframes: () => kf }, cancel() {} }; } };
    const C = K.cast(run, true), a = { el: { style: {}, fl: { style: {} } }, walk: [], strips: [], w: 10, h: 10, x: 100, y: 200, d: 1, speed: 70, cycle: 480, n: 4 };
    assert.equal(await K.throughDoor(C, a, 160, false, { L: { x0: 50, x1: 150, y: 200 }, stand: 6 }), true);
    assert.deepEqual([a.x, a.d], [158, 1], "walked to 150 (the leg's end), then 8 px on");
    assert.deepEqual(moves.pop(), [["translate(145px,192px)", 1], ["translate(153px,192px)", 0]]);
    assert.equal(await K.throughDoor(C, a, 160, true, { stand: 6 }), true);
    assert.deepEqual([a.x, a.d, moves.pop()], [160, -1, [["translate(163px,192px)", 0], ["translate(155px,192px)", 1]]]);
    assert.equal(await K.throughDoor(C, a, 160, false, { step: 0, ms: 400 }), true);
    assert.deepEqual([a.x, moves.pop()], [160, [["translate(155px,192px)", 1], ["translate(155px,192px)", 0]]], "step 0: a fade in place");
    C.halted = true;
    assert.equal(await K.throughDoor(C, a, 160, true), false);
  });
  test("doorWaves: each door in turn waves and goes back to its rest; none once the decoration is gone", async () => {
    const got = [], spots = [{ k: "a" }, { k: "b" }], d = { dead: false, data: { spots } };
    await K.doorWaves({ sleep: async () => true }, d, (s, f) => got.push(`${s.k}${f}`), 1);
    assert.deepEqual(got, ["a4", "a1", "b4", "b1"]);
    await K.doorWaves({ sleep: async () => true }, { dead: true, data: { spots } }, (s, f) => got.push(f));
    assert.equal(got.length, 4);
  });
});

describe("LOOKS.of(): Santa's accessory and effects by weather (shared by every character)", () => {
  const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
  // The table in dev/DEVELOPER.md, written out independently.
  const expect = (f, band, phase) => ({
    acc: f === "rain" || f === "storm" ? "umbrella" : f === "snow" ? "snow" : band === "hot" ? "shades" : null,
    hurry: f === "storm" || f === "exceptional",
    glow: phase === "night" || f === "fog",
    slip: band === "freezing" && f !== "snow",
    trail: f === "snow" || phase === "night",
    sweat: band === "hot" && f !== "rain" && f !== "storm" && f !== "snow",
    breath: band === "freezing",
  });
  test("every family × band × phase", () => {
    for (const family of FAMILIES) for (const band of SF.ORDER) for (const phase of SF.PHASES)
      assert.deepEqual(looks({ family, band, phase }), expect(family, band, phase), `${family} ${band} ${phase}`);
  });
  test("precedence: umbrella > snow > sunglasses; one accessory at most", () => {
    assert.equal(looks({ family: "rain", band: "hot", phase: "afternoon" }).acc, "umbrella");
    assert.equal(looks({ family: "storm", band: "hot", phase: "afternoon" }).acc, "umbrella");
    assert.equal(looks({ family: "snow", band: "hot", phase: "afternoon" }).acc, "snow");
    assert.equal(looks({ family: "clear", band: "hot", phase: "night" }).acc, "shades");
    assert.equal(looks({ family: "clear", band: "warm", phase: "afternoon" }).acc, null);
  });
  test("each HA condition maps to the look of its family", () => {
    const want = { rainy: "umbrella", pouring: "umbrella", hail: "umbrella", "snowy-rainy": "umbrella", lightning: "umbrella", "lightning-rainy": "umbrella", snowy: "snow" };
    for (const c of Object.keys(SF.FAMILY)) {
      const ctx = T.seasonCtx({ _sc: { condition: c, band: "cool", phase: "afternoon" }, _date: () => new Date() });
      assert.equal(looks(ctx).acc, want[c] || null, c);
    }
    assert.equal(looks(T.seasonCtx({ _sc: { condition: "fog", band: "cool", phase: "morning" }, _date: () => new Date() })).glow, true);
  });
  test("slip on ice: freezing without snow, any time of day", () => {
    for (const phase of SF.PHASES) {
      assert.equal(looks({ family: "clear", band: "freezing", phase }).slip, true);
      assert.equal(looks({ family: "snow", band: "freezing", phase }).slip, false);
      assert.equal(looks({ family: "clear", band: "cold", phase }).slip, false);
    }
  });
});

describe("LOOKS indoors (docs/DECISIONS.md, \"Indoors\"): a scene at things indoors, and a stop at one on a walk", () => {
  const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
  test("LOOKS.of(ctx, { indoor: true }): nothing for the weather outside; the glow at night only; sweat in the hot band", () => {
    for (const family of FAMILIES) for (const band of SF.ORDER) for (const phase of SF.PHASES) {
      assert.deepEqual(K.LOOKS.of({ family, band, phase }, { indoor: true }),
        { acc: null, hurry: false, glow: phase === "night", slip: false, trail: false, sweat: band === "hot", breath: false, indoor: true }, `${family} ${band} ${phase}`);
    }
    assert.equal(K.LOOKS.of({ family: "rain", band: "cool", phase: "afternoon" }, {}).acc, "umbrella", "without indoor: the weather's look");
  });
  // A figure with things pinned on it, each [data-look=…].
  const figure = (...looks) => {
    const worn = looks.map((look) => ({ look, style: { visibility: "" } }));
    return { worn, dataset: {}, querySelectorAll: (sel) => worn.filter((w) => sel === `[data-look="${w.look}"]`) };
  };
  const hidden = (el) => el.worn.filter((w) => w.style.visibility === "hidden").map((w) => w.look);
  test("LOOKS.inside: the umbrella, snow on the head and shades put away (what it carries stays), and out again", () => {
    const el = figure("umbrella", "snow", "shades", "dish", "brush");
    K.LOOKS.inside(el);
    assert.deepEqual(hidden(el), ["umbrella", "snow", "shades"]);
    assert.ok("sfIndoor" in el.dataset, "marked indoors (no breath meanwhile)");
    K.LOOKS.inside(el, false);
    assert.deepEqual(hidden(el), []);
    assert.equal("sfIndoor" in el.dataset, false);
    K.LOOKS.inside(null);
  });
  test("the folding umbrella: three frames on the open one's grid, narrower each time, the shaft down to the hand in all", () => {
    const wide = (f) => Math.max(...f.map((r) => r.replace(/^\.+|\.+$/g, "").length)), all = [T.SHARED_ART.umbrella.frames[0], ...T.SHARED_ART.umbrellaFold.frames];
    assert.equal(all.length, 4);
    for (const f of all) {
      assert.deepEqual([f.length, ...new Set(f.map((r) => r.length))], [17, 17]);
      assert.ok(f.slice(10).every((r) => r === "........k........"), "the shaft in the hand never moves");
    }
    for (let i = 1; i < 4; i++) assert.ok(wide(all[i]) < wide(all[i - 1]), `frame ${i} narrower`);
  });
  test("LOOKS.within: each stepped in for the beat and out after it (also when it throws, not after a halt); its result passed on", async () => {
    const a = figure("umbrella"), b = figure("snow");
    let during = null;
    assert.equal(await K.LOOKS.within([a, null, b], async () => { during = [hidden(a), hidden(b)]; return "done"; }), "done");
    assert.deepEqual(during, [["umbrella"], ["snow"]]);
    assert.deepEqual([hidden(a), hidden(b)], [[], []]);
    await assert.rejects(K.LOOKS.within([a], async () => { throw new Error("cut"); }));
    assert.deepEqual(hidden(a), [], "out again after a beat that throws");
    assert.equal(await K.LOOKS.within([a], async () => false), false);
    assert.deepEqual(hidden(a), ["umbrella"], "halted (false): left as it was, to hop out");
  });
});

describe("evening, smallHours, lampsLit: by the sun, the same for every show and family", () => {
  const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
  test("the evening: dusk, or a night whose sun is not rising (false or unknown); the small hours: a night whose sun is rising", () => {
    for (const phase of SF.PHASES) for (const rising of [true, false, null, undefined]) {
      const ctx = { phase, rising, family: "clear" };
      assert.equal(K.evening(ctx), phase === "dusk" || (phase === "night" && rising !== true), `${phase} ${rising}`);
      assert.equal(K.smallHours(ctx), phase === "night" && rising === true, `${phase} ${rising}`);
      assert.ok(!(K.evening(ctx) && K.smallHours(ctx)), "never both");
    }
    assert.equal(K.evening({ phase: "dusk", rising: true }), true, "dusk is the evening whatever the sun's way (a dusk without a dawn too)");
    for (const f of [K.evening, K.smallHours, K.lampsLit]) assert.equal(f(null), false, "no context: no");
  });
  test("lamps lit: dusk, night or fog; a character's lantern (LOOKS glow) is night and fog only, so the two differ only at dusk", () => {
    for (const family of FAMILIES) for (const phase of SF.PHASES) for (const band of SF.ORDER) {
      const ctx = { family, phase, band, rising: false };
      assert.equal(K.lampsLit(ctx), phase === "dusk" || phase === "night" || family === "fog", `${family} ${phase}`);
      if (phase !== "dusk") assert.equal(K.lampsLit(ctx), looks(ctx).glow, `${family} ${phase} ${band}: as the lantern`);
    }
  });
  test("handed to shows and families like the other toolkit names", () => {
    for (const n of ["evening", "smallHours", "lampsLit"]) assert.equal(typeof K[n], "function", n);
  });
});

describe("a halt (a scroll) ends card-tied moves, never a flyby's flight", () => {
  // ShowRun's move and halt on a bare run, with stand-in elements whose
  // animations record a cancel (the browser test: flyby-halt in scroll.test.mjs).
  const el = (fixed) => ({ dataset: fixed ? { sfFixed: "" } : {}, style: {}, animate() {
    const a = { cancelled: false, commitStyles() {}, cancel() { if (!this.cancelled) { this.cancelled = true; if (this.oncancel) this.oncancel(); } } };
    return a;
  } });
  const bare = () => Object.assign(Object.create(T.ShowRun.prototype), { dead: false, halted: false, tied: true, holds: 0, cur: null, _a: new Set(), onHalt: new Set(), clear: (e, kf) => kf });
  test("a flyby started after the cast's move: the halt cancels the cast's move and leaves the flight", async () => {
    const run = bare(), walker = el(false), flyer = el(true);
    const walk = run.move(walker, [{}, {}], 5000), wa = run.cur;
    const flight = run.move(flyer, [{}, {}], 5000);
    assert.equal(run.cur, wa, "the flight is not the move a halt ends");
    run.halt();
    assert.equal(await walk, false, "the card-tied move ends");
    assert.equal(run.halted, true);
    const fa = [...run._a].find((a) => a !== wa);
    assert.equal(fa && fa.cancelled, false, "the flight goes on");
    fa.onfinish();
    assert.equal(await flight, true, "and finishes");
  });
  test("a cast moving only through run.fx, a flyby alone in run.move (Paparuda's case): the halt leaves the flight", async () => {
    const run = bare(), flyer = el(true);
    const flight = run.move(flyer, [{}, {}], 5000);
    run.halt();
    assert.equal(run.halted, true, "the pass is halted");
    const [fa] = [...run._a];
    assert.equal(fa.cancelled, false);
    fa.onfinish();
    assert.equal(await flight, true);
  });
});
