// The season toolkit's pure helpers (core/20-art.js, core/70-toolkit.js):
// building frames, snow on a sprite, card picking, the shared firefly. dev/SEASONS.md ("The
// toolkit") documents each contract.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, seeded } from "./env.mjs";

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
