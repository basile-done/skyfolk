// Card measurement (perches), the route planning of a card pass, decoration
// zones and the snow-cap shape.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { T, seeded } from "./env.mjs";

const SRC = fileURLToPath(new URL("../../src", import.meta.url));

const { route, perches, cardsKey, ancestors, capShape, CAP_H, PERCH_TOP } = T;

// ---- a fake element tree with shadow roots and rects
const R = (left, top, width, height) => ({ left, top, width, height, right: left + width, bottom: top + height, x: left, y: top });
function el(tag, rect, { attrs = {}, kids = [], shadow } = {}) {
  const n = { localName: tag, nodeType: 1, _attrs: attrs, hasAttribute: (k) => k in attrs, getBoundingClientRect: () => rect || R(0, 0, 0, 0) };
  n.getRootNode = () => { let r = n; while (r.parentNode) r = r.parentNode; return r; };
  link(n, kids);
  if (shadow) { const s = { nodeType: 11, host: n }; link(s, shadow); n.shadowRoot = s; }
  return n;
}
function link(parent, kids) {
  let prev = null;
  for (const k of kids) { k.parentNode = parent; k.previousElementSibling = prev; prev = k; }
  parent.lastElementChild = prev;
}
const wrap = (rect, extra = {}) => el("hui-card", null, { shadow: [el("hui-tile-card", null, { shadow: [el("ha-card", rect, extra)] })] });

describe("perches(): the cards Santa and the caps use", () => {
  const VW = 1280, VH = 800;
  const setVP = () => { globalThis.innerWidth = VW; globalThis.innerHeight = VH; };
  const build = (cards, { viewTag = "hui-view", outside = [] } = {}) => {
    const owner = el("skyfolk-card", R(16, 72, 1248, 48));
    const grid = el("div", null, { kids: [el("hui-card", null, { kids: [owner] }), ...cards] });
    const view = el(viewTag, null, { shadow: [grid] });
    const doc = el("html", null, { kids: [view, ...outside] });
    doc.nodeType = 9;
    return { owner, view };
  };
  test("finds ha-cards through shadow roots and data-sf-perch elements, in document order", () => {
    setVP();
    const { owner, view } = build([wrap(R(16, 140, 300, 100)), el("div", R(330, 140, 300, 100), { attrs: { "data-sf-perch": "" } }), wrap(R(644, 140, 300, 56))]);
    const p = perches(owner);
    assert.deepEqual(p.map((c) => c.left), [16, 330, 644]);
    assert.equal(p.root, view);
    assert.deepEqual(Object.keys(p[0]).sort(), ["el", "free", "height", "l", "left", "r", "room", "top", "width"]);
  });
  test("size, header and viewport rules", () => {
    setVP();
    const ok = R(400, 300, 200, 80);
    const cases = [
      [R(16, PERCH_TOP - 1, 300, 100), false, "top under the header"],
      [R(16, PERCH_TOP, 300, 100), true, "top at the limit"],
      [R(16, VH - 24, 300, 100), true, "top 24 px above the bottom"],
      [R(16, VH - 23, 300, 100), false, "top too low"],
      [R(16, 300, 79, 100), false, "narrower than 80"],
      [R(16, 300, 80, 27), false, "lower than 28"],
      [R(VW - 60, 300, 200, 100), false, "starts in the last 60 px"],
      [R(-140, 300, 200, 60), false, "ends in the first 60 px"],
      [R(-139, 300, 200, 60), true, "ends just past 60 px"],
    ];
    for (const [rect, want, why] of cases) {
      const { owner } = build([wrap(ok), wrap(rect)]);
      assert.equal(perches(owner).length, want ? 2 : 1, why);
    }
  });
  test("the strip itself (an ha-card under the header) is not a perch", () => {
    setVP();
    const owner = el("skyfolk-card", null, { shadow: [el("ha-card", R(16, 64, 1248, 48))] });
    const view = el("hui-view", null, { shadow: [el("div", null, { kids: [owner, wrap(R(16, 140, 300, 100))] })] });
    assert.equal(perches(owner).length, 1);
    assert.equal(perches(owner).root, view);
  });
  test("innermost cards only: a stack's outer ha-card is dropped", () => {
    setVP();
    const outer = el("ha-card", R(16, 140, 600, 220), { kids: [wrap(R(22, 146, 588, 100)), wrap(R(22, 252, 588, 100))] });
    const { owner } = build([el("hui-vertical-stack-card", null, { shadow: [outer] }), wrap(R(644, 140, 300, 100))]);
    assert.deepEqual(perches(owner).map((c) => [c.left, c.top]), [[22, 146], [22, 252], [644, 140]]);
  });
  test("a heading card's ha-card is never a card, whatever its height (#117)", () => {
    setVP();
    const heading = (rect) => el("hui-card", null, { shadow: [el("hui-heading-card", null, { shadow: [el("ha-card", rect)] })] });
    const { owner } = build([heading(R(16, 140, 600, 38.4)), heading(R(16, 300, 600, 80)), wrap(R(16, 190, 300, 100))]);
    const p = perches(owner);
    assert.deepEqual(p.map((c) => [c.left, c.top]), [[16, 190]]);
    assert.equal(p[0].free, Math.floor(190 - p.clear.y), "a heading is no card above: its text is what counts (c.ink)");
  });
  test("duplicate rects (same rounded box) count once", () => {
    setVP();
    const { owner } = build([wrap(R(16, 140, 300, 100)), wrap(R(16.2, 140.3, 300.1, 99.8)), wrap(R(330, 140, 300, 100))]);
    assert.equal(perches(owner).length, 2);
  });
  test("l/r are clamped to the screen (4 px), left/width stay raw", () => {
    setVP();
    const { owner } = build([wrap(R(-30, 140, 200, 100)), wrap(R(1200, 300, 200, 100))]);
    const [a, b] = perches(owner);
    assert.deepEqual([a.l, a.r, a.left, a.width], [4, 170, -30, 200]);
    assert.deepEqual([b.l, b.r, b.left, b.width], [1200, VW - 4, 1200, 200]);
  });
  test("only the card's own view is searched; without hui-view the innermost *-view, else body", () => {
    setVP();
    const stray = wrap(R(16, 400, 300, 100));
    const { owner } = build([wrap(R(16, 140, 300, 100))], { outside: [stray] });
    assert.equal(perches(owner).length, 1);
    const sv = build([wrap(R(16, 140, 300, 100))], { viewTag: "hui-sections-view" });
    assert.equal(perches(sv.owner).root, sv.view);
    const lone = el("skyfolk-card", null);
    const body = el("body", null, { kids: [lone] });
    const prevBody = document.body;
    document.body = body;
    try { assert.equal(perches(lone).root, body); } finally { document.body = prevBody; }
  });
  test("every card in view is kept (#57: not only the first 80); a throwing tree gives []", () => {
    setVP();
    const many = [];
    for (let i = 0; i < 120; i++) many.push(wrap(R(16 + (i % 4) * 310, 100 + Math.floor(i / 4) * 20, 300, 30)));
    globalThis.innerHeight = 5000;
    const { owner } = build(many);
    assert.equal(perches(owner).length, 120);
    setVP();
    const bad = el("hui-view", null, { kids: [] });
    const o2 = el("skyfolk-card", null);
    o2.parentNode = bad;
    link(bad, [o2, { localName: "x", hasAttribute: () => { throw new Error("boom"); } }]);
    assert.deepEqual(perches(o2), []);
  });
  test("a screen of more cards than the core keeps: thinned by place, spread over every column and row, in page order", () => {
    // 40 × 50, 55 × 40 and 89 × 30 cards in view (more than PERCH_MAX, 1,500);
    // 55 and 89 columns: Fibonacci numbers, where one golden-ratio sequence
    // over the whole screen lines its drops up in columns
    for (const [cols, rows] of [[40, 50], [55, 40], [89, 30]]) {
      const tag = `${cols} × ${rows}`;
      globalThis.innerWidth = cols * 100 + 60; globalThis.innerHeight = 100 + rows * 40 + 60;
      const many = [];
      for (let i = 0; i < cols * rows; i++) many.push(wrap(R(16 + (i % cols) * 100, 100 + Math.floor(i / cols) * 40, 90, 30)));
      const { owner } = build(many);
      const t0 = performance.now(), p = perches(owner), ms = performance.now() - t0;
      assert.equal(p.length, 1500, `${tag}: PERCH_MAX kept`);
      const perCol = new Map(), perRow = new Map();
      for (const c of p) { perCol.set(c.left, (perCol.get(c.left) || 0) + 1); perRow.set(c.top, (perRow.get(c.top) || 0) + 1); }
      assert.equal(perCol.size, cols, `${tag}: every column keeps cards`);
      assert.equal(perRow.size, rows, `${tag}: every row keeps cards`);
      const share = 1500 / (cols * rows);
      for (const [x, k] of perCol) assert.ok(k >= Math.floor(rows * share) - 2 && k <= Math.ceil(rows * share) + 2, `${tag}: column at ${x} keeps ${k} of ${rows}, about its share`);
      for (const [y, k] of perRow) assert.ok(Math.abs(k - cols * share) <= 1, `${tag}: row at ${y} keeps ${k} of ${cols}`);
      assert.deepEqual(p.map((c) => c.top * 1e5 + c.left), p.map((c) => c.top * 1e5 + c.left).slice().sort((a, b) => a - b), `${tag}: page order`);
      assert.ok(ms < 1500, `${tag}: measured in ${ms.toFixed(0)} ms (the innermost-card check is not quadratic)`);
    }
    setVP();
  });
  test("cardsKey: rounded left, top, width per card", () => {
    assert.equal(cardsKey([{ left: 16.4, top: 139.6, width: 300.5 }, { left: -3.2, top: 200, width: 80 }]), "16,140,301;-3,200,80");
    assert.equal(cardsKey([]), "");
  });
  test("ancestors(): every element and the document up through shadow hosts, no shadow roots", () => {
    const leaf = el("ha-card", null);
    const host = el("hui-card", null, { shadow: [el("div", null, { kids: [leaf] })] });
    const doc = { nodeType: 9 };
    const top = el("body", null, { kids: [host] });
    top.parentNode = doc;
    const chain = ancestors(leaf);
    assert.deepEqual(chain.map((n) => n.localName || "#document"), ["ha-card", "div", "hui-card", "body", "#document"]);
  });
});

describe("route(): Santa's legs across card tops", () => {
  const VW = 1280, VH = 800, PAD = 22; // pad = half Santa (32/2) + 6
  const card = (l, top, w = 300, cap) => ({ l, r: l + w, top, left: l, width: w, el: {}, ...(cap ? { cap: {} } : {}) });
  const grid = () => [0, 1, 2].flatMap((row) => [0, 1, 2, 3].map((col) => card(16 + col * 314, 120 + row * 130)));
  const plan = (cards, side, seed) => route(cards, PAD, VW, VH, side, seeded(seed));
  const sig = (legs) => legs && legs.map((g) => [g.x0, g.x1, g.y].map((v) => Math.round(v)).join(",")).join(" ");
  const maxWalk = Math.max(110, Math.min(160, VW * 0.16));

  test("fewer than two cards: null (the bottom-edge walk takes over)", () => {
    assert.equal(route([], PAD, VW, VH, 1), null);
    assert.equal(route([card(16, 120)], PAD, VW, VH, 1), null);
  });
  test("cards too far apart to jump: null", () => {
    assert.equal(plan([card(16, 120, 200), card(1000, 120, 200)], 1, 1), null, "dx above max(300, vw/2)");
    assert.equal(plan([card(16, 120), card(16, 700)], 1, 1), null, "dy above max(200, 0.45 vh)");
  });
  test("deterministic for a given random source", () => {
    for (const seed of [1, 2, 3, 42, 1234]) assert.equal(sig(plan(grid(), 1, seed)), sig(plan(grid(), 1, seed)));
  });
  test("the random source changes the start card and the length", () => {
    const seen = new Set(), lengths = new Set();
    for (let s = 1; s <= 60; s++) { const legs = plan(grid(), 1, s); seen.add(sig(legs).split(" ")[0]); lengths.add(legs.length); }
    assert.ok(seen.size >= 2, "more than one start");
    assert.deepEqual([...lengths].sort(), [3, 4]);
  });
  test("3 or 4 legs, on distinct cards, each inside its card and at most maxWalk long", () => {
    for (let s = 1; s <= 80; s++) for (const side of [1, -1]) {
      const cards = grid(), legs = plan(cards, side, s);
      assert.ok(legs.length >= 3 && legs.length <= 4);
      assert.equal(new Set(legs.map((g) => g.c)).size, legs.length, "no card twice");
      for (const [i, g] of legs.entries()) {
        assert.ok(g.x0 >= g.c.l + PAD - 1e-9 && g.x0 <= g.c.r - PAD + 1e-9, "x0 on the card");
        assert.ok(Math.abs(g.x1 - g.x0) <= maxWalk + 1e-9, "walk capped");
        assert.equal(g.y, g.c.top);
        if (i) assert.ok(Math.abs(g.x1 - g.x0) >= 40, "room ahead >= 40 px");
      }
    }
  });
  test("starts on one of the three top-most cards on the entering side, walking inwards", () => {
    for (let s = 1; s <= 40; s++) {
      const r = plan(grid(), 1, s), l = plan(grid(), -1, s);
      assert.ok([16, 330, 644].includes(r[0].c.l), "from the left: one of the three left-most top cards");
      assert.ok(r[0].x1 > r[0].x0);
      assert.equal(r[0].x0, r[0].c.l + PAD, "enters at the card's left edge");
      assert.ok([330, 644, 958].includes(l[0].c.l), "from the right: one of the three right-most top cards");
      assert.ok(l[0].x1 < l[0].x0);
      assert.equal(l[0].x0, l[0].c.r - PAD);
    }
  });
  test("start(card): starts on one of those cards (the same draw), else as usual", () => {
    for (let s = 1; s <= 40; s++) for (const side of [1, -1]) {
      const cards = grid(), low = (c) => c.top === 250 && c.l <= 330; // two cards of the second row, on the left
      const legs = route(cards, PAD, VW, VH, side, seeded(s), low);
      assert.ok(low(legs[0].c), `seed ${s}, side ${side}: starts on ${legs[0].c.l},${legs[0].c.top}`);
      assert.equal(sig(route(grid(), PAD, VW, VH, side, seeded(s), () => false)), sig(plan(grid(), side, s)), "none of them there: the usual route");
    }
  });
  test("jumps stay within the distance caps", () => {
    for (let s = 1; s <= 80; s++) {
      const legs = plan(grid(), s % 2 ? 1 : -1, s);
      for (let i = 1; i < legs.length; i++) {
        assert.ok(Math.abs(legs[i].x0 - legs[i - 1].x1) <= Math.max(300, VW * 0.5));
        assert.ok(Math.abs(legs[i].y - legs[i - 1].y) <= Math.max(200, VH * 0.45));
      }
    }
  });
  test("keeps its direction while it can (turning costs 300 px)", () => {
    // one long row, entering from the left: he walks right and turns only
    // after the right-most card
    const row = [0, 1, 2, 3].map((i) => card(16 + i * 314, 200));
    for (let s = 1; s <= 40; s++) {
      const legs = plan(row, 1, s), turn = legs.findIndex((g) => g.x1 < g.x0);
      if (turn >= 0) assert.equal(legs[turn - 1].c.l, 958, `seed ${s}: turned before the end of the row`);
      for (const g of legs.slice(0, turn < 0 ? legs.length : turn)) assert.ok(g.x1 > g.x0);
    }
    // a dead end on the right: the only way on is back to the left
    const end = [card(700, 200, 250), card(380, 330, 250)];
    const legs = route(end, PAD, VW, VH, 1, () => 0); // starts on the top card
    assert.equal(legs.length, 2);
    assert.ok(legs[0].x1 > legs[0].x0 && legs[1].x1 < legs[1].x0, "turned round");
  });
  test("on a snow cap he stands 2 px higher", () => {
    const cards = [card(16, 200, 300, true), card(330, 200, 300, true), card(644, 200, 300)];
    const legs = plan(cards, 1, 3);
    for (const g of legs) assert.equal(g.y, g.c.top - (g.c.cap ? 2 : 0));
  });
  test("narrow screens: walks are at least 110 px", () => {
    const phone = [0, 1, 2, 3].map((i) => ({ l: 16, r: 374, top: 120 + i * 110, left: 16, width: 358, el: {} }));
    const legs = route(phone, PAD, 390, 800, 1, seeded(5));
    assert.ok(legs.length >= 2);
    assert.ok(Math.abs(legs[0].x1 - legs[0].x0) <= 110 + 1e-9);
  });
});

describe("capShape(): the snow outline", () => {
  const sample = (W, seed) => Array.from({ length: Math.ceil(W / 3) + 1 }, (_, i) => capShape(W, seed)(Math.min(W, i * 3)));
  test("deterministic: the same card (width, seed) gives the same outline", () => {
    assert.deepEqual(sample(294, 16 * 7919 + 300 * 104729), sample(294, 16 * 7919 + 300 * 104729));
  });
  test("different cards give different outlines", () => {
    const a = sample(294, 16 * 7919 + 300 * 104729), b = sample(294, 330 * 7919 + 300 * 104729), c = sample(294, 16 * 7919 + 301 * 104729);
    assert.notDeepEqual(a, b);
    assert.notDeepEqual(a, c);
  });
  test("thickness within (0, CAP_H − 1], thin at both ends, lumpy in the middle", () => {
    for (const seed of [1, 99, 123456, 2 ** 31 + 5]) for (const W of [20, 80, 294, 900]) {
      const s = capShape(W, seed), v = sample(W, seed);
      for (const t of v) assert.ok(t > 0 && t <= CAP_H - 1 + 1e-9, `t=${t}`);
      assert.ok(s(0) <= 0.3 * (CAP_H - 1) + 1e-9 && s(W) <= 0.3 * (CAP_H - 1) + 1e-9, "tapered ends");
      if (W >= 80) assert.ok(new Set(v.slice(5, -5).map((t) => t.toFixed(2))).size > 3, "not flat");
    }
  });
});

describe("decoration zones (zoneBox)", () => {
  const c = { left: 100.4, top: 200.6, width: 300, height: 120, l: 100.4, r: 400.4 };
  test("strips along the top and bottom edges; the caps' numbers (left + 3, bottom = top + 3, width − 6)", () => {
    assert.deepEqual(T.zoneBox({ zone: "top", h: T.CAP_H }, c), { x: 103, y: 201 + 3 - T.CAP_H, w: 294, h: T.CAP_H });
    assert.deepEqual(T.zoneBox({ zone: "bottom", h: 10, inset: 0, sink: 4 }, c), { x: 100, y: 317, w: 300, h: 10 });
    assert.equal(T.zoneBox({ zone: "top", h: 5 }, { ...c, width: 10 }).w, 20, "at least 20 px");
  });
  test("points on the top edge: corners, centre, a fraction along; none when the card is too narrow", () => {
    const z = (o) => T.zoneBox({ w: 40, h: 30, inset: 8, sink: 2, ...o }, c);
    assert.deepEqual(z({ zone: "top-left" }), { x: 108, y: 201 + 2 - 30, w: 40, h: 30 });
    assert.equal(z({ zone: "top-right" }).x, Math.round(100.4 + 300 - 8 - 40));
    assert.equal(z({ zone: "centre-top" }).x, Math.round(100.4 + 150 - 20));
    assert.equal(z({ zone: "centre-top", at: 0 }).x, Math.round(100.4 + 8), "kept inside the insets");
    assert.equal(z({ zone: "centre-top", at: 1 }).x, Math.round(100.4 + 300 - 8 - 40));
    assert.equal(T.zoneBox({ zone: "top-left", w: 296, h: 10 }, c), null, "300 px < 296 + 2 × 3");
  });
  test("the keep-clear zone: above the line y: not drawn, or lowered to it (stand-ins); under a lower strip: not drawn", () => {
    const c = { left: 100, top: 125, width: 300, height: 56 }, spec = { zone: "centre-top", w: 40, h: 44, inset: 8, sink: 2 };
    assert.equal(T.zoneBox(spec, c, 109), null, "44 px tall, 16 px of room");
    assert.deepEqual(T.zoneBox(spec, c, 109, null, true), { x: 230, y: 109, w: 40, h: 44 }, "lowered into the card, its top on the line");
    assert.deepEqual(T.zoneBox(spec, c, 60), { x: 230, y: 83, w: 40, h: 44 }, "room enough: as it is");
    assert.deepEqual(T.zoneBox(spec, c, 60, 125), { x: 230, y: 83, w: 40, h: 44 }, "its foot sunk 2 px at the strip's top: within KEEP_GAP");
    assert.equal(T.zoneBox({ zone: "bottom", h: 10, sink: 2 }, c, 60, 170), null, "a strip under the card: a box hanging under it is not drawn");
  });
});

describe("tall decorations stand where the card above is empty (#81)", () => {
  const K = T.TOOLKIT;
  // a card 300 px wide at (100, 300), the card above it ends 8 px higher;
  // text of the card above in the band above it: a name at 220..300, a state at 330..360
  const text = (l, r, t = 270, b = 292, k = 1) => ({ l, t, r, b, k });
  const card = (ink, o = {}) => ({ left: 100, top: 300, width: 300, height: 56, l: 100, r: 400, room: 200, free: 8, ink, ...o });
  const spec = { zone: "centre-top", at: 0.5, w: 60, h: 50, inset: 6, sink: 2 };
  test("inkCost: what a box covers above its card, weighted; unknown: the part past the card right above", () => {
    const c = card([text(200, 260), text(300, 320, 270, 292, 0.3)]);
    assert.equal(K.inkCost(c, 100, 40, 48), 0, "nothing there");
    assert.equal(K.inkCost(c, 200, 60, 48), 60 * 22, "text: all of it");
    assert.ok(Math.abs(K.inkCost(c, 300, 20, 48) - 20 * 22 * 0.3) < 1e-9, "a picture weighs less");
    assert.equal(K.inkCost(c, 200, 60, 6), 0, "a lower thing does not reach the text");
    assert.equal(K.inkCost(card(null), 200, 60, 48), (48 - 8) * 60, "unknown: what reaches past the card right above (free 8)");
    assert.equal(K.inkCost(card(undefined, { free: 60 }), 200, 60, 48), 0, "unknown, the card above far enough");
  });
  test("the slide (zoneBox): nothing covered, no move; else the nearest place covering least; no blank spot: the least bad, always drawn", () => {
    const at = (ink, o = {}) => T.zoneBox({ ...spec, ...o }, card(ink));
    assert.equal(at([]).x, 220, "nothing drawn above: where it was asked for (the centre)");
    assert.equal(at([text(110, 160)]).x, 220, "text elsewhere: no move");
    assert.equal(at([text(230, 270)]).x, 170, "text under it: to the nearest blank place (its right edge on the text's left)");
    assert.equal(at([text(200, 250)]).x, 250, "the nearest is the other way");
    assert.equal(at([text(106, 394, 270, 292, 0.3), text(240, 270)]).x, 180, "a picture all along and text in the middle: the nearest place over the picture alone");
    const worst = at([text(106, 250), text(250, 394, 270, 292, 0.3)]);
    assert.ok(worst && worst.x >= 250, `no blank spot: the least bad place, over the picture (x ${worst && worst.x})`);
    assert.equal(at([text(230, 270)], { slide: false }).x, 220, "slide false: where it was asked for");
    assert.equal(at([text(106, 394)]).x, 220, "covered everywhere alike: stays");
    assert.equal(T.zoneBox({ ...spec, zone: "top" }, card([text(106, 394)])).x, 106, "a strip along the edge does not slide");
    assert.equal(T.zoneBox({ ...spec, h: 6 }, card([text(230, 270, 280, 290)])).x, 220, "something that does not reach the card above (4 px over its top, 8 px gap): no move");
  });
  test("a slid box goes to whole px on the side that covers nothing (#114)", () => {
    // text ending at 253.31: the box slides flush to it; 253 would cover 0.31 px of it
    const z = T.zoneBox(spec, card([text(230, 253.31)]));
    assert.equal(z.x, 254, `rounded away from the text, not into it (x ${z.x})`);
    // text starting at 260.6: flush on its left is 200.6; 201 would cover 0.4 px of it
    assert.equal(T.zoneBox({ ...spec, at: 0.48 }, card([text(260.6, 300)])).x, 200, "rounded away on the left too");
  });
  test("a turning decoration's declared reach counts (spec.reach): for the slide and for the line", () => {
    // a pole 20 × 100 lying to the left of its foot: it reaches 90 px left of its box
    const pole = { zone: "centre-top", at: 0.5, w: 20, h: 100, inset: 6, sink: 2, reach: { t: 0, l: 90, r: 0 } };
    const c = card([text(160, 200)], { room: 300 });
    assert.equal(T.zoneBox({ ...pole, reach: 0 }, c).x, 240, "without its reach: the box alone covers nothing");
    const z = T.zoneBox(pole, c);
    assert.ok(z.x - 90 >= 200, `with it: the whole sweep keeps off the text (x ${z.x})`);
    assert.equal(T.zoneBox({ ...pole, reach: 30 }, { ...c, ink: [] }, 300 + 2 - 100 - 20), null, "what turns above the box counts for the line");
    assert.deepEqual(K.spotNeed({ ...pole, reach: 12 }), { w: 20, up: 110, l: 0, r: 0, inset: 6 }, "a number: above the box");
    assert.deepEqual(K.spotNeed({ ...pole, reach: 0 }), { w: 20, up: 98, l: 0, r: 0, inset: 6 }, "none");
  });
  test("blankCost / spotNeed: the blank spot a decoration needs above its card", () => {
    assert.deepEqual(K.spotNeed(spec), { w: 60, up: 48, l: 0, r: 0, inset: 6 });
    assert.equal(K.spotNeed({ ...spec, zone: "top" }), null, "a strip: none");
    assert.equal(K.spotNeed({ ...spec, h: 2 }), null, "nothing above the card: none");
    assert.deepEqual(K.spotNeed({ w: 100, up: 70 }), { w: 100, up: 70, l: 0, r: 0 });
    assert.equal(K.blankCost(card([text(230, 270)]), { w: 60, up: 48 }), 0, "a blank spot along the card");
    assert.ok(K.blankCost(card([text(104, 396)]), { w: 60, up: 48 }) > 0, "none");
  });
  test("the card choice and the slide agree on a reach wider than the card (the sweep may overhang it)", () => {
    // a pole 20 wide whose sweep reaches 120 px left of its box, on a card 100 wide (at 100..200):
    // the slide puts it at the card's right end, its sweep over 0..200; the choice must see the same spot
    const pole = { zone: "centre-top", at: 0.5, w: 20, h: 100, inset: 6, sink: 2, reach: { t: 0, l: 120, r: 0 } };
    const narrow = (ink) => card(ink, { width: 100, r: 200, room: 300 });
    const need = K.spotNeed(pole);
    assert.deepEqual([need.w, need.l, need.r], [20, 120, 0], "the need carries the box and what turns past its sides");
    assert.equal(K.blankCost(narrow([]), need), 0, "nothing drawn: a blank spot, though the sweep is wider than the card");
    // text past the card's right end (in the band beside it): the sweep, reaching left, keeps off it
    const z = T.zoneBox(pole, narrow([text(200, 240)]));
    assert.ok(z.x + 20 <= 200, `the slide keeps the sweep off the text (x ${z.x})`);
    assert.equal(K.blankCost(narrow([text(200, 240)]), need), 0, "and the choice finds that place blank (not the box at the card's left end with the sweep to its right)");
    assert.ok(K.blankCost(narrow([text(60, 240)]), need) > 0, "no such place: not blank");
  });
  test("decorations on one card keep off each other: each slides off what those drawn before it hold (DECOR.held)", () => {
    // a 320 px card, the name of the card above over its left part; a table (60 wide, at 0.14) drawn first, a grill (36 wide, at 0.55) after it
    const c = card([text(106, 240)], { width: 320, r: 420 });
    const table = { zone: "centre-top", at: 0.14, w: 60, h: 30, inset: 6, sink: 2 }, grill = { zone: "centre-top", at: 0.55, w: 36, h: 48, inset: 6, sink: 2 };
    const a = T.zoneBox(table, c), alone = T.zoneBox(grill, c);
    const apart = (p, q) => p.x + p.w <= q.x || q.x + q.w <= p.x;
    assert.ok(!apart(a, alone), `on their own they land on each other (table ${a.x}, grill ${alone.x}): what was wrong`);
    const b = T.zoneBox(grill, c, null, null, false, { held: a.held });
    assert.ok(apart(a, b), `the grill keeps off the table (table ${a.x}..${a.x + a.w}, grill ${b.x}..${b.x + b.w})`);
    assert.equal(K.inkCost(c, b.x, b.w, 46), 0, "and off the text");
    // what each holds: its sweep above the card, for the ones drawn after it
    assert.deepEqual(a.held.map((q) => [q.l, q.r, q.t, q.b]), [[a.x, a.x + 60, 300 - 28, 300]]);
    assert.deepEqual(Object.keys(b), ["x", "y", "w", "h"], "the box itself stays { x, y, w, h }");
    // DECOR.held: what the decorations drawn before d hold on the card, in drawing order; not the lowest, the weather's, every card's or a dead one's
    const box = (l) => ({ held: [{ l, r: l + 10, t: 0, b: 1, k: 8 }] }), on = (l) => ({ boxes: new Map([["c", box(l)]]) });
    const d = on(0), list = [{ ...on(1), under: true }, on(2), { ...on(3), weather: true }, { ...on(4), all: true }, { ...on(5), dead: true }, on(6), d, on(7)];
    assert.deepEqual(T.DECOR.held.call({ list }, d, { el: "c" }).map((q) => q.l), [2, 6]);
    assert.deepEqual(T.DECOR.held.call({ list }, d, { el: "x" }), [], "another card: nothing");
  });
  test("a follower (spec.follow) stays beside its leader: gifts under a tree that slid", () => {
    // a 400 px card, text of the card above over its right corner; the tree at top-right, the gifts left of it as asked
    const c = card([text(400, 494)], { width: 400, r: 500 });
    const tree = { zone: "top-right", w: 30, h: 42, inset: 10, sink: 3 };
    const gifts = { zone: "top-right", w: 58, h: 18, inset: 10 + 30 + 2, sink: 2, follow: tree };
    const t = T.zoneBox(tree, c);
    assert.ok(t.x + 30 <= 400, `the tree slides off the text (x ${t.x})`);
    const g = T.zoneBox(gifts, c, null, null, false, { held: t.held, lead: t });
    assert.equal(g.x + 58 + 2, t.x, "beside the tree, 2 px apart, as asked");
    // no room left of the tree (it slid to the card's left end): on its other side
    const c2 = card([text(140, 494)], { width: 400, r: 500 });
    const t2 = T.zoneBox(tree, c2);
    assert.equal(t2.x, 110, "the tree at the card's left end");
    const g2 = T.zoneBox(gifts, c2, null, null, false, { held: t2.held, lead: t2 });
    assert.equal(g2.x, t2.x + 30 + 2, "the gifts on its right");
    assert.deepEqual(T.zoneBox(gifts, card([]), null, null, false, { lead: T.zoneBox(tree, card([])) }).x, T.zoneBox({ ...gifts, follow: null }, card([])).x, "nothing moved: where it always stood");
  });
  test("a leader slides with its followers (o.followers): the group stands where the card above is empty", () => {
    // a 400 px card; text over 150..210 above it. The tree (30 px) asks for the left end with the
    // gifts (58 px) on its right: alone it fits at the left end (110..140), but the gifts would
    // cover the text; together they slide past it.
    const c = card([text(150, 210)], { width: 400, r: 500 });
    const tree = { zone: "top-left", w: 30, h: 42, inset: 10, sink: 3 };
    const gifts = { zone: "top-left", w: 58, h: 18, inset: 10 + 30 + 2, sink: 2, follow: tree };
    assert.equal(T.zoneBox(tree, c).x, 110, "alone: the tree stays where it was asked");
    const t = T.zoneBox(tree, c, null, null, false, { followers: [gifts] });
    const g = T.zoneBox(gifts, c, null, null, false, { held: t.held, lead: t });
    assert.equal(g.x, t.x + 30 + 2, "the gifts beside it, as asked");
    assert.equal(K.inkCost(c, t.x, 30, 39) + K.inkCost(c, g.x, 58, 16), 0, `neither covers the text (tree at ${t.x}, gifts at ${g.x})`);
    assert.equal(t.x, 210, "the nearest blank place for both");
    assert.equal(t.slid.cost, 0, "the leader's own place, as DECOR.check keeps it");
    // no blank place for both: the leader slides alone, as without followers
    const crowded = card([text(150, 210), text(250, 260, 296, 300)], { width: 400, r: 500 });
    assert.equal(T.zoneBox(tree, crowded, null, null, false, { followers: [{ ...gifts, w: 250 }] }).x, T.zoneBox(tree, crowded).x, "no blank place for the group: the tree's own");
    // a leader redrawn in place (o.stay) keeps its place, even off its best one
    assert.equal(T.zoneBox(tree, c, null, null, false, { followers: [gifts], stay: 300 }).x, 300, "redrawn: where it stood");
    assert.equal(T.zoneBox(tree, c, null, null, false, { followers: [gifts], stay: 480 }).x, 210, "a place now off the card: it slides again");
    // a follower that cannot fit beside it is left out
    assert.equal(T.zoneBox(tree, card([]), null, null, false, { followers: [gifts] }).x, 110, "nothing drawn: where it was asked");
    const narrow = card([text(150, 210)], { width: 90, r: 190 });
    assert.equal(T.zoneBox(tree, narrow, null, null, false, { followers: [gifts] }).x, T.zoneBox(tree, narrow).x, "the gifts do not fit beside it: the tree slides alone");
  });
  // a fake tree: elements with text nodes, shadow roots, rects
  const X = (data, rect) => ({ nodeType: 3, data, rect });
  const join = (p, kids) => {
    let prev = null, prevEl = null;
    p.firstChild = kids[0] || null; p.firstElementChild = null;
    for (const k of kids) {
      k.parentNode = p;
      if (prev) prev.nextSibling = k;
      prev = k;
      if (k.nodeType === 1) { k.previousElementSibling = prevEl; if (!p.firstElementChild) p.firstElementChild = k; prevEl = k; }
    }
    if (prev) prev.nextSibling = null;
    p.lastElementChild = prevEl;
  };
  const E = (tag, rect, kids = [], o = {}) => {
    const n = { localName: tag, nodeType: 1, id: "", attrs: o.attrs || {}, getBoundingClientRect: () => rect || R(0, 0, 0, 0) };
    n.hasAttribute = (k) => k in n.attrs; n.getAttribute = (k) => (k in n.attrs ? n.attrs[k] : null);
    join(n, kids);
    if (o.shadow) { const sr = { nodeType: 11, host: n }; join(sr, o.shadow); n.shadowRoot = sr; }
    return n;
  };
  // what the walk needs of the browser: text rects, computed styles
  const withInk = (fn) => {
    const gcs = globalThis.getComputedStyle, cr = document.createRange;
    globalThis.getComputedStyle = () => ({ backgroundImage: "none", backgroundColor: "transparent" });
    document.createRange = () => ({ selectNodeContents(t) { this.t = t; }, getBoundingClientRect() { return this.t.rect; } });
    try { return fn(); } finally { globalThis.getComputedStyle = gcs; document.createRange = cr; }
  };
  test("perches(owner, true): what is drawn above each card, as the walk finds it", () => {
    globalThis.innerWidth = 1280; globalThis.innerHeight = 800;
    let ownerReads = 0;
    const owner = E("skyfolk-card", null);
    owner.getBoundingClientRect = () => { ownerReads++; return R(16, 64, 1248, 48); }; // the line at 114
    const off = []; // 7,000 text nodes scrolled out of view: not counted against INK_MAX
    for (let i = 0; i < 7000; i++) off.push(X("x", R(10, -900, 10, 10)));
    const view = E("hui-view", null, [
      owner,
      E("img", R(0, 0, 1280, 800)), E("svg", R(0, 0, 1280, 800)), // a page's background, not in a card: no ink
      E("div", null, off),
      // A: a tile whose whole background is role=button (a ripple and a focus ring filling it), a short name in it, a picture
      E("ha-card", R(100, 200, 300, 92), [E("div", R(100, 200, 300, 92), [X("Lamp", R(110, 260, 40, 20)), E("md-ripple", R(100, 200, 300, 92)), E("md-focus-ring", R(100, 200, 300, 92)), E("ha-ripple", R(100, 200, 300, 92))], { attrs: { role: "button" } }), E("img", R(300, 210, 80, 40))]),
      E("ha-card", R(100, 300, 300, 56)), // B, under A
      // C: text right in a card's shadow root
      E("ha-card", R(500, 200, 300, 92), [], { shadow: [X("21 °C", R(520, 250, 60, 20))] }),
      E("ha-card", R(500, 300, 300, 56)), // D, under C
      E("ha-card", R(860, 250, 60, 40)), // E: too narrow to stand on, still a card above F
      E("ha-card", R(840, 300, 200, 56)), // F
      E("ha-card", R(1060, 40, 200, 250)), // G: partly under the header
      E("ha-card", R(1060, 300, 200, 56)), // H, under G
    ]);
    join(E("html", null), [view]);
    const gcs = globalThis.getComputedStyle, cr = document.createRange;
    globalThis.getComputedStyle = () => ({ backgroundImage: "none", backgroundColor: "transparent" });
    document.createRange = () => ({ selectNodeContents(t) { this.t = t; }, getBoundingClientRect() { return this.t.rect; } });
    try {
      const p = T.perches(owner, true), at = (l, t) => p.find((c) => c.left === l && c.top === t);
      const B = at(100, 300), D = at(500, 300), F = at(840, 300), H = at(1060, 300);
      assert.ok(Array.isArray(B.ink), "measured (the marks out of view do not count against INK_MAX)");
      const heavy = (c) => c.ink.filter((q) => q.k === 1 && q.b > 205 && q.t < 290); // under the top edge of the card above, over the cards' own row
      assert.deepEqual(heavy(B).map((q) => [q.l, q.r]), [[110, 150]], "the tile's role=button background is no ink, its name is; ripples and focus rings are none");
      assert.equal(K.blankCost(B, { w: 60, up: 40, inset: 6 }), 0, "the rest of the tile above is blank");
      assert.ok(B.ink.some((q) => q.k === 0.3 && q.l === 300), "a picture in a card: light ink");
      assert.ok(!B.ink.some((q) => q.l <= 0 && q.r >= 1280), "the page's background picture and graph: none");
      assert.deepEqual(heavy(D).map((q) => [q.l, q.r]), [[520, 580]], "text right in a shadow root counts");
      assert.equal(F.free, 10, "a card above narrower than 80 px still counts (c.free)");
      assert.ok(F.ink.some((q) => q.k === 1 && q.t === 247 && q.l === 860), "and its top edge");
      assert.equal(H.free, 10, "a card above partly under the header still counts");
      // DECOR off: forDecor measures what is drawn only when a card's ink is read
      ownerReads = 0;
      const cards = T.DECOR.forDecor(owner);
      assert.equal(ownerReads, 1, "one walk for the cards");
      assert.ok(!Object.keys(cards[0]).includes("ink"));
      assert.ok(Array.isArray(cards.find((c) => c.left === 100 && c.top === 300).ink), "read: measured");
      assert.equal(ownerReads, 2, "a second walk, once");
      cards.forEach((c) => c.ink);
      assert.equal(ownerReads, 2);
    } finally {
      globalThis.getComputedStyle = gcs; document.createRange = cr;
    }
  });
  test("DECOR.check: content drawn after the decorations over a place one slid to redraws them, on the checks after a draw or a card's resize", () => {
    globalThis.innerWidth = 1280; globalThis.innerHeight = 800;
    const owner = E("skyfolk-card", R(16, 64, 1248, 48));
    const label = E("div", null), upper = E("ha-card", R(100, 200, 300, 92), [label]), lower = E("ha-card", R(100, 300, 300, 56));
    join(E("html", null), [E("hui-view", null, [owner, upper, lower])]);
    const cards = withInk(() => T.perches(owner, true)), c = cards.find((k) => k.el === lower);
    // a decoration slid to 220..280 along the lower card, reaching 40 px up, nothing drawn there then
    const spec = { zone: "centre-top", at: 0.5, w: 60, h: 42, inset: 6, sink: 2 }, z = T.zoneBox(spec, c);
    let moved = 0;
    const fake = { on: true, state: "shown", owner, key: T.cardsKey(cards), _inkChecks: 1, list: [{ boxes: new Map([[lower, { card: c, slides: [z.slid] }]]) }], moved() { moved++; } };
    const check = (ink) => withInk(() => T.DECOR.check.call(fake, ink));
    check();
    assert.equal(moved, 0, "nothing new: no redraw");
    // the tile above renders its name under the decoration
    join(label, [X("Living room lamp", R(215, 265, 120, 20))]);
    check();
    assert.equal(moved, 0, "past the checks after a draw: not measured again (the timer stays cheap)");
    check(true);
    assert.equal(moved, 1, "a card's resize: measured, covered, a better place: redrawn");
    fake._inkChecks = 1;
    check();
    assert.equal(moved, 2, "one of the checks after a draw: the same");
    // covered everywhere along the card: no better place, no redraw
    join(label, [X("x".repeat(40), R(100, 265, 300, 20))]);
    check(true);
    assert.equal(moved, 2);
  });
  test("perches: c.free is the px up to the card right above, else to the line (c.room)", () => {
    globalThis.innerWidth = 1280; globalThis.innerHeight = 800;
    const R = (left, top, width, height) => ({ left, top, width, height, right: left + width, bottom: top + height, x: left, y: top });
    const mk = (rect) => ({ localName: "ha-card", nodeType: 1, hasAttribute: () => false, getBoundingClientRect: () => rect });
    const owner = { localName: "skyfolk-card", nodeType: 1, hasAttribute: () => false, getBoundingClientRect: () => R(16, 64, 1248, 48) };
    const kids = [owner, mk(R(16, 140, 300, 56)), mk(R(16, 204, 300, 56)), mk(R(400, 300, 300, 56)), mk(R(200, 400, 300, 56))];
    const view = { localName: "hui-view", nodeType: 1, hasAttribute: () => false };
    let prev = null;
    for (const k of kids) { k.parentNode = view; k.previousElementSibling = prev; prev = k; }
    view.lastElementChild = prev;
    const p = T.perches(owner);
    const byTop = (t) => p.find((c) => c.top === t);
    assert.equal(byTop(204).free, 8, "a tile 8 px above");
    assert.equal(byTop(140).free, byTop(140).room, "nothing above: the line");
    assert.equal(byTop(300).free, byTop(300).room, "the card above to the side: nothing above");
    assert.equal(byTop(400).free, 44, "the card above overlapping it (by 300 px)");
  });
});

describe("the keep-clear zone: the weather strip and everything above it", () => {
  const { keepClear, zoneHits, keepBelow, keepAbove, headroom, rigReach, turnsOf, platforms, PLATFORM_ROOM, KEEP, KEEP_TOL, clearPath } = T;
  const VW = 1280, VH = 800;
  const setVP = (w = VW, h = VH) => { globalThis.innerWidth = w; globalThis.innerHeight = h; };
  // a weather card whose strip (its own ha-card) is at `strip`, in a view with the given cards
  const page = (strip, cards) => {
    const hc = el("ha-card", strip);
    const owner = el("skyfolk-card", R(0, 0, 0, 0), { shadow: [hc] });
    owner.shadowRoot.querySelector = (sel) => (sel === "ha-card" ? hc : null);
    const grid = el("div", null, { kids: [el("hui-card", null, { kids: [owner] }), ...cards.map((r) => wrap(r))] });
    el("hui-view", null, { shadow: [grid] });
    return owner;
  };

  test("keepClear(): measured from the strip itself; never above the top bar", () => {
    setVP();
    assert.deepEqual(keepClear(page(R(16, 72, 1248, 35), [])), { y: 109, bottom: 107, under: Infinity, floor: Infinity, strip: { left: 16, top: 72, right: 1264, bottom: 107 } });
    assert.equal(KEEP.y, 109, "KEEP holds the last measurement");
    assert.equal(keepClear(page(R(16, 72, 358, 58.4), [])).y, 133, "a taller strip (phone): its real bottom, rounded up, + 2");
    const scrolled = keepClear(page(R(16, -60, 1248, 35), []));
    assert.equal(scrolled.y, 58, "strip scrolled away: the top bar (56) + 2");
    assert.equal(scrolled.strip, null);
    assert.equal(keepClear(null).y, 58, "no card: the top bar");
  });

  test("keepClear(): a strip lower on the screen than it has room under it: the shows play above it", () => {
    setVP();
    // 444 px between the top bar and the strip, 265 px under it
    assert.deepEqual(keepClear(page(R(16, 500, 1248, 35), [])), { y: 58, bottom: 56, under: 500, floor: 498, strip: { left: 16, top: 500, right: 1264, bottom: 535 } });
    assert.deepEqual([KEEP.y, KEEP.under, KEEP.floor], [58, 500, 498], "KEEP holds it too");
    // more room under it: the usual zone, the strip and everything above it
    assert.deepEqual(keepClear(page(R(16, 300, 1248, 35), [])), { y: 337, bottom: 335, under: Infinity, floor: Infinity, strip: { left: 16, top: 300, right: 1264, bottom: 335 } });
    // under the bottom of the screen: not on screen, only the top bar
    const below = keepClear(page(R(16, 900, 1248, 35), []));
    assert.deepEqual([below.y, below.strip, below.floor], [58, null, Infinity]);
    // a sticky strip at the bottom of the screen
    assert.equal(keepClear(page(R(16, 760, 1248, 35), [])).floor, 758);
    keepClear(page(R(16, 72, 1248, 35), []));
    assert.equal(KEEP.floor, Infinity, "back at the top: no floor");
  });

  test("perches(): the strip is never a card, even where it would pass the header rule", () => {
    setVP();
    const owner = page(R(16, 120, 1248, 40), [R(16, 180, 300, 100), R(330, 260, 300, 100)]);
    const p = perches(owner);
    assert.deepEqual(p.map((c) => c.top), [180, 260], "only the two tiles");
    assert.equal(p.clear.y, 162);
    assert.deepEqual(p.map((c) => c.room), [18, 98], "room: px from the line down to the card's top");
  });

  test("platforms(): cards with PLATFORM_ROOM px under the line, at least two, else none", () => {
    setVP();
    const owner = page(R(16, 72, 1248, 35), [R(16, 125, 300, 56), R(330, 125, 300, 120), R(16, 189, 300, 90), R(330, 253, 300, 56)]);
    const all = perches(owner), p = platforms(all);
    assert.equal(all.length, 4);
    assert.deepEqual(p.map((c) => c.top), [189, 253], "the first row (16 px under the strip) is not one");
    assert.ok(p.every((c) => c.room >= PLATFORM_ROOM));
    assert.equal(p.clear, all.clear);
    assert.equal(p.root, all.root);
    const none = platforms(perches(page(R(16, 72, 1248, 35), [])));
    assert.deepEqual([...none], [], "no cards at all: none");
    assert.ok(none.clear, "still carries the zone");
  });

  test("platforms(): one row of cards under the strip: they stand in (for decorations), when there are two", () => {
    setVP();
    const one = platforms(perches(page(R(16, 72, 1248, 35), [R(16, 125, 300, 56), R(330, 125, 300, 56), R(644, 300, 300, 56)])));
    assert.deepEqual(one.map((c) => [c.top, c.room]), [[125, 16], [125, 16], [300, 191]], "every card wholly under the line");
    assert.equal(one.standIn, true);
    const level = platforms(perches(page(R(16, 72, 600, 35), [R(630, 72, 300, 120), R(944, 72, 300, 120), R(16, 125, 300, 56)])));
    assert.deepEqual([...level], [], "cards level with the strip (above the line) do not stand in; one card alone is not enough");
    assert.equal(level.standIn, false);
    const p = platforms(perches(page(R(16, 72, 1248, 35), [R(16, 125, 300, 56), R(16, 189, 300, 90), R(330, 253, 300, 56)])));
    assert.equal(p.standIn, false, "two platforms: no stand-ins");
  });

  test("route(): leaves out cards with less than PLATFORM_ROOM under the line (stand-ins)", () => {
    const c = (l, top, room) => ({ l, r: l + 300, top, left: l, width: 300, room });
    assert.equal(route([c(16, 125, 16), c(330, 125, 16), c(644, 125, 16)], 22, 1280, 800, 1, seeded(1)), null);
    const legs = route([c(16, 125, 16), c(330, 200, 91), c(644, 200, 91)], 22, 1280, 800, 1, seeded(1));
    assert.ok(legs && legs.every((g) => g.c.room >= PLATFORM_ROOM), "only the platforms");
  });

  test("platforms(): with the shows above a lower strip, only cards above it, with room under the top bar", () => {
    setVP();
    // strip at 500: cards at 72 (room 14), 160 and 300 above it; 560 under it
    const all = perches(page(R(16, 500, 1248, 35), [R(16, 120, 300, 30), R(16, 160, 300, 120), R(330, 300, 300, 120), R(16, 560, 300, 100), R(330, 500, 300, 100)]));
    assert.equal(all.clear.floor, 498);
    assert.deepEqual(platforms(all).map((c) => c.top), [160, 300], "the cards under the strip (and level with it) are not platforms");
    const few = platforms(perches(page(R(16, 500, 1248, 35), [R(16, 160, 300, 120), R(16, 560, 300, 100)])));
    assert.deepEqual([...few], [], "fewer than two above the strip: none (no bottom edge under the strip)");
  });

  test("zoneHits(): strip overlap for everything, the zone for card-tied things, the top of the screen", () => {
    const zone = { y: 109, bottom: 107, strip: { left: 16, top: 72, right: 1264, bottom: 107 } };
    const it = (kind, l, t, r, b, name = kind) => ({ kind, name, l, t, r, b });
    const why = (items) => zoneHits(items, zone, VW).map((h) => `${h.name}:${h.why}`);
    assert.deepEqual(why([it("tied", 100, 110, 132, 148)]), [], "under the strip");
    assert.deepEqual(why([it("tied", 100, 107 - KEEP_TOL, 132, 148)]), [], "within the tolerance");
    assert.deepEqual(why([it("tied", 100, 90, 132, 128)]), ["tied:strip"], "a head in the strip");
    assert.deepEqual(why([it("decor", 100, 90, 132, 128)]), ["decor:strip"]);
    assert.deepEqual(why([it("fixed", 300, 60, 350, 80)]), ["fixed:strip"], "a flyby through the text");
    assert.deepEqual(why([it("fixed", 300, 10, 350, 40)]), [], "a high pass over the top bar, clear of the strip");
    assert.deepEqual(why([it("tied", 2, 20, 12, 40)]), ["tied:zone"], "card-tied, beside the strip but above its bottom");
    assert.deepEqual(why([it("actor", 2, 20, 12, 40)]), ["actor:zone"]);
    assert.deepEqual(why([it("fixed", 500, -30, 540, 0)]), ["fixed:top"], "above the top of the screen");
    assert.deepEqual(why([it("tied", -60, -30, -20, 0), it("tied", VW + 4, 20, VW + 40, 50)]), [], "off the sides: not on screen");
    assert.deepEqual(why([it("tied", 10, 10, 10, 40)]), [], "empty");
    assert.deepEqual(zoneHits([it("tied", 100, 100, 132, 138)], zone, VW, 10).length, 0, "a looser tolerance");
    assert.deepEqual(why([{ kind: "tied", name: "kite girl", noReach: true, l: 0, t: 0, r: 0, b: 0 }]), ["kite girl:reach"], "a turning rig without a declared reach");
  });

  test("zoneHits(): a lower strip, the shows above it: nothing card-tied under its top", () => {
    const zone = { y: 58, bottom: 56, under: 500, floor: 498, strip: { left: 16, top: 500, right: 1264, bottom: 535 } };
    const it = (kind, l, t, r, b, name = kind) => ({ kind, name, l, t, r, b });
    const why = (items) => zoneHits(items, zone, VW).map((h) => `${h.name}:${h.why}`);
    assert.deepEqual(why([it("tied", 100, 400, 132, 499), it("decor", 300, 60, 340, 500 + KEEP_TOL)]), [], "above the strip (within the tolerance)");
    assert.deepEqual(why([it("tied", 2, 520, 12, 560)]), ["tied:zone"], "card-tied, beside the strip, below its top");
    assert.deepEqual(why([it("actor", 100, 600, 132, 640)]), ["actor:zone"], "under the strip");
    assert.deepEqual(why([it("tied", 100, 30, 132, 70)]), ["tied:zone"], "in the top bar");
    assert.deepEqual(why([it("fixed", 300, 480, 350, 510)]), ["fixed:strip"]);
    assert.deepEqual(why([it("fixed", 300, 600, 350, 640)]), [], "a flyby clear of the strip");
    assert.deepEqual(why([it("weather", 300, 590, 600, 603), it("weather", 300, 495, 600, 510)]), ["weather:strip"], "snow caps: exempt from the zone, never in the strip");
  });

  test("keepBelow(): a jump keeps its shape, its rise flattened to the line", () => {
    const arc = (y0, y1, lift) => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return { transform: `translate(${100 + 10 * i}px,${Math.round(y0 + (y1 - y0) * t - lift * 4 * t * (1 - t))}px)` }; });
    const kf = arc(150, 150, 70), out = keepBelow(kf, 109, 38);
    const ys = out.map((k) => +/,(-?\d+)px\)/.exec(k.transform)[1]);
    assert.ok(Math.min(...ys) >= 109, `apex ${Math.min(...ys)} under the line`);
    assert.equal(Math.min(...ys), 109, "just enough");
    assert.deepEqual([ys[0], ys[8]], [150, 150], "ends unchanged");
    assert.ok(ys[4] < ys[2] && ys[2] < ys[0], "still an arc");
    assert.deepEqual(out.map((k) => /translate\((-?\d+)px/.exec(k.transform)[1]), kf.map((k) => /translate\((-?\d+)px/.exec(k.transform)[1]), "x unchanged");
    assert.equal(keepBelow(arc(200, 200, 30), 109, 38)[4].transform, arc(200, 200, 30)[4].transform, "a low jump: untouched");
    assert.equal(keepBelow(arc(200, 200, 30), 109, 38).length, 9);
    assert.ok(!("opacity" in out[0]), "no fade for a jump");
  });

  test("scaleGrow(): how far scale() keyframes grow a box past its translate", () => {
    const flash = [{ transform: "translate(100px,80px) scale(.5)" }, { transform: "translate(100px,80px) scale(1.3)" }];
    assert.ok(Math.abs(T.scaleGrow(flash, 56) - 8.4) < 1e-9, "about its centre: half of what it grows");
    assert.ok(Math.abs(T.scaleGrow(flash, 56, "50% 100%") - 16.8) < 1e-9, "another origin: all of it");
    assert.ok(Math.abs(T.scaleGrow([{ transform: "translate(0px,0px) scale(1,2)" }], 10) - 5) < 1e-9, "the vertical scale counts");
    assert.ok(Math.abs(T.scaleGrow([{ transform: "translate(0px,0px) scaleY(1.5)" }], 20) - 5) < 1e-9, "scaleY too");
    assert.equal(T.scaleGrow([{ transform: "translate(0px,0px) scale(2,1)" }], 10), 0, "only wider: no growth up or down");
    assert.equal(T.scaleGrow([{ transform: "translate(0px,0px) scale(.4)" }, { opacity: 0 }], 10), 0, "shrinking: none");
  });

  test("keepAbove(): held at or above the line when the shows play above a lower strip", () => {
    const kf = [{ transform: "translate(10px,300px)" }, { transform: "translate(60px,560px) scale(1)", opacity: 0.5 }, { transform: "translate(90px,700px)" }];
    assert.deepEqual(keepAbove(kf, 460).map((k) => k.transform), ["translate(10px,300px)", "translate(60px,460px) scale(1)", "translate(90px,460px)"]);
    assert.equal(keepAbove(kf, 460)[1].opacity, 0.5, "other properties kept");
    assert.equal(keepAbove(kf, Infinity), kf, "no floor: as given");
    assert.equal(keepAbove(kf, 800), kf, "all above it: as given");
    const vw = [{ transform: "translate(calc(10vw - 4px),calc(80vh - 8px))" }];
    assert.equal(keepAbove(vw, 100), vw, "viewport units: left alone");
  });

  test("keepBelow(): a drop-in from above the screen starts under the line and fades in", () => {
    const out = keepBelow([{ transform: "translate(300px,-44px)" }, { transform: "translate(300px,151px)" }], 109, 38);
    assert.deepEqual(out.map((k) => k.transform), ["translate(300px,127px)", "translate(300px,151px)"], "from 24 px above where it lands");
    assert.deepEqual(out.map((k) => k.opacity), [0, 1]);
    const near = keepBelow([{ transform: "translate(300px,-44px)" }, { transform: "translate(300px,120px)" }], 109, 38);
    assert.deepEqual(near.map((k) => k.transform), ["translate(300px,109px)", "translate(300px,120px)"], "a row right under the line: from the line");
    const op = keepBelow([{ transform: "translate(1px,-44px)", opacity: 1 }, { transform: "translate(1px,151px)", opacity: 1 }], 109, 38);
    assert.deepEqual(op.map((k) => k.opacity), [1, 1], "its own opacity is kept");
  });

  const xy = (k) => { const m = /translate\((-?[\d.]+)px,(-?[\d.]+)px\)/.exec(k.transform); return { x: +m[1], y: +m[2] }; };
  test("keepBelow(): a fading walker stays at its row's height (no faded figure over the cards above)", () => {
    // a walker 38 px tall dropping in onto a row far down the screen (its frame's top at 460, feet at 496),
    // in two keyframes and in several, with the line at 109
    for (const kf of [
      [{ transform: "translate(300px,-44px)" }, { transform: "translate(300px,460px)" }],
      [{ transform: "translate(300px,-44px)" }, { transform: "translate(300px,200px)", offset: 0.5 }, { transform: "translate(300px,460px)" }],
    ]) {
      const out = keepBelow(kf, 109, 38);
      assert.ok(out.every((k) => k.opacity === 1 || xy(k).y >= 460 - 24), `faded only within 24 px of its row: ${JSON.stringify(out)}`);
      assert.equal(out[0].opacity, 0, "it fades in");
      assert.equal(xy(out[out.length - 1]).y, 460, "and lands on its row");
    }
  });
  test("keepBelow(): only a fall is a drop-in; a longer path keeps its shape; a fall past the screen's bottom is not faded", () => {
    // a walker on a card at 200 that then drops to a row at 460, starting above the line (109)
    const path = keepBelow([{ transform: "translate(300px,-44px)" }, { transform: "translate(300px,200px)" }, { transform: "translate(300px,200px)" }, { transform: "translate(300px,460px)" }], 109, 38);
    assert.deepEqual(path.map((k) => xy(k).y), [176, 200, 200, 460], "its first keyframe 24 px above the next, the rest as given");
    assert.deepEqual(path.map((k) => k.opacity), [0, 1, 1, 1], "faded in on its first leg only");
    // a fall ending below the viewport (800): held at the line, never faded (it would start out of sight)
    const past = keepBelow([{ transform: "translate(300px,-44px)" }, { transform: "translate(300px,900px)" }], 109, 38, 800);
    assert.deepEqual(past.map((k) => xy(k).y), [109, 900]);
    assert.ok(past.every((k) => !("opacity" in k)), "no fade");
  });

  test("foldTranslates(): a particle's two translations read as one, so its rise is held under the line (#123)", () => {
    const { foldTranslates } = T;
    // the fountains' spark: where it starts, then how far it goes
    const spark = [{ transform: "translate(616px,116px) translate(0,0)", opacity: 1 }, { transform: "translate(616px,116px) translate(-6.5px,-60px)", opacity: 1, offset: 0.5 }, { transform: "translate(616px,116px) translate(-11px,-14px) scale(.5)", opacity: 0 }];
    const f = foldTranslates(spark);
    assert.deepEqual(f.map((k) => k.transform), ["translate(616px,116px)", "translate(609.5px,56px)", "translate(605px,102px) scale(.5)"]);
    assert.deepEqual(f.map((k) => [k.opacity, k.offset]), spark.map((k) => [k.opacity, k.offset]), "the rest of each keyframe kept");
    const held = keepBelow(f, 109, 3);
    assert.ok(held.every((k) => +/translate\([^,]+,\s*(-?[\d.]+)px/.exec(k.transform)[1] >= 109 - 0.5), `the rise flattened under the line: ${held.map((k) => k.transform).join(" | ")}`);
    assert.equal(keepBelow(spark, 109, 3), spark, "unfolded, the safety net cannot read it");
    const one = [{ transform: "translate(1px,2px)" }, { transform: "rotate(3deg)" }];
    assert.equal(foldTranslates(one), one, "nothing to fold: the same keyframes");
    const pc = [{ transform: "translate(-50%,0px) translate(4px,5px)" }];
    assert.equal(foldTranslates(pc), pc, "a percentage is not read");
  });
  test("axisMoves(): a move along one axis in a decoration reads as translate(x, y), so a hop or a leave is held under the line", () => {
    const { axisMoves } = T;
    // Paște's winner hops on a box lowered onto a stand-in card; Sf. Ilie's honey scene rises as it leaves
    const hop = [{ transform: "translateY(0)" }, { transform: "translateY(-10px)", offset: 0.25 }, { transform: "translateY(0)" }];
    assert.deepEqual(axisMoves(hop).map((k) => k.transform), ["translate(0px,0px)", "translate(0px,-10px)", "translate(0px,0px)"]);
    assert.equal(axisMoves(hop)[1].offset, 0.25, "the rest of each keyframe kept");
    assert.deepEqual(keepBelow(axisMoves(hop), -4).map((k) => k.transform), ["translate(0px,0px)", "translate(0px,-4px)", "translate(0px,0px)"], "held: 4 px of room over it");
    const leave = [{ transform: "none", opacity: 1 }, { transform: "translateY(-26px) scale(.9)", opacity: 0 }];
    assert.deepEqual(axisMoves(leave).map((k) => k.transform), ["translate(0px,0px)", "translate(0px,-26px) scale(.9)"]);
    assert.deepEqual(axisMoves([{ transform: "translateX(4px)" }, { transform: "translate(1px,2px)" }]).map((k) => k.transform), ["translate(4px,0px)", "translate(1px,2px)"]);
    for (const kf of [[{ transform: "scale(.6)" }, { transform: "translateY(-3px)" }], [{ opacity: 0 }, { transform: "translateY(-3px)" }], [{ transform: "translate(1px,2px)" }], [{ transform: "translateY(10%)" }]])
      assert.equal(axisMoves(kf), kf, `left as it is: ${JSON.stringify(kf)}`);
  });
  test("keepBelow(): a number written with an exponent is read (an arc's last keyframe; Dragobete's mate flew over the strip, #123)", () => {
    // a fly-in's arc ends at 30 · sin(π) = 3.67e-15 px: the keyframe was not read, so nothing of it was held
    const arc = Array.from({ length: 9 }, (_, n) => { const t = n / 8; return { transform: `translate(${-320 + 320 * t}px,${-110 + 110 * t - 30 * Math.sin(Math.PI * t)}px)`, opacity: t < 0.15 ? t / 0.15 : 1 }; });
    assert.match(arc[8].transform, /e-\d+px\)$/, "the case: an exponent");
    const out = keepBelow(arc, -1, 22);
    assert.notEqual(out, arc, "read and held");
    assert.ok(out.every((k) => +/translate\([^,]+,\s*(-?[\d.e+-]+)px/.exec(k.transform)[1] >= -1 - 0.5), out.map((k) => k.transform).join(" | "));
    assert.deepEqual(T.foldTranslates([{ transform: "translate(1e1px,2px) translate(0px,-1e0px)" }]).map((k) => k.transform), ["translate(10px,1px)"], "foldTranslates reads it too");
  });
  test("keepBelow(): what it reads and what it leaves alone", () => {
    const lim = 109;
    // the hop-out after a halt: a committed matrix plus translateY
    const hop = keepBelow([{ transform: "matrix(1, 0, 0, 1, 40, 115)", opacity: 1 }, { transform: "matrix(1, 0, 0, 1, 40, 115) translateY(-24px)", opacity: 0 }], lim, 38);
    assert.deepEqual(hop.map((k) => k.transform), ["translate(40px,115px)", "translate(40px,109px)"]);
    // other functions after the translation are kept
    assert.equal(keepBelow([{ transform: "translate(5px,200px)" }, { transform: "translate(5px,40px) rotate(12deg)" }], lim)[1].transform, "translate(5px,109px) rotate(12deg)");
    // explicit offsets are honoured
    const off = keepBelow([{ transform: "translate(0px,200px)" }, { transform: "translate(0px,60px)", offset: 0.25 }, { transform: "translate(0px,200px)" }], lim);
    assert.equal(off[1].transform, "translate(0px,109px)");
    const same = [{ transform: "translate(calc(10vw - 4px),calc(12vh - 8px))" }, { transform: "translate(calc(90vw - 4px),calc(2vh - 8px))" }];
    assert.equal(keepBelow(same, lim), same, "viewport units: left alone (flybys)");
    const op = [{ opacity: 1 }, { opacity: 0 }];
    assert.equal(keepBelow(op, lim), op, "no transform");
    assert.equal(keepBelow({ transform: ["translate(0px,0px)"] }, lim).transform[0], "translate(0px,0px)", "the object form: left alone");
  });

  test("hopOut(): from the opacity the actor has now, so a hidden one stays hidden; ends faded out, 24 px higher", () => {
    const { hopOut } = T.TOOLKIT;
    const el = { style: { transform: "translate(40px,115px)" } };
    const from = (op) => hopOut(el, op)[0].opacity;
    assert.equal(from(0), 0, "not shown yet: stays hidden");
    assert.equal(from(0.3), 0.3, "fading in: fades out from where it is");
    assert.equal(from(1), 1, "shown");
    assert.equal(from(NaN), 0, "unreadable: hidden");
    assert.equal(from(2), 1, "clamped to 1");
    assert.deepEqual(hopOut(el, 0.3), [{ transform: "translate(40px,115px)", opacity: 0.3 }, { transform: "translate(40px,115px) translateY(-24px)", opacity: 0 }]);
    // without op: the computed opacity (a stub getComputedStyle)
    const gcs = globalThis.getComputedStyle;
    globalThis.getComputedStyle = () => ({ opacity: "0.6" });
    try { assert.equal(hopOut(el)[0].opacity, 0.6); } finally { globalThis.getComputedStyle = gcs; }
  });

  test("a glow is measured as far as its gradient is drawn: radial-gradient(circle, …) reaches the farthest corner, so 70 % of it is 0.495 of the box", () => {
    // every glow gradient of the core and the helpers: `circle` (the farthest
    // corner, half the box's diagonal), its last stop at p %; the round box clips at 0.5
    const files = ["core/50-decor.js", "core/60-show.js", ...fs.readdirSync(path.join(SRC, "helpers")).map((f) => `helpers/${f}`)];
    const drawn = [];
    for (const f of files) for (const m of fs.readFileSync(path.join(SRC, f), "utf8").matchAll(/radial-gradient\(circle,[^;`"]*?(\d+)%\)/g)) drawn.push([f, Math.min(0.5, (+m[1] / 100) * Math.SQRT1_2)]);
    assert.ok(drawn.length >= 3, "the gradients are found");
    // the measured reach of a 100 px glow centred on the frame's top, not pulsing: headroom / 1.06 = the radius measured
    const g = { localName: "div", style: { top: "-50px", height: "100px" }, classList: { contains: (c) => c === "glow" }, children: [] };
    const measured = headroom({ style: {}, dataset: {}, children: [g] }) / 1.06 / 100;
    for (const [f, r] of drawn) assert.ok(measured >= r - 1e-9, `${f}: drawn to ${r.toFixed(3)} of the box, measured ${measured.toFixed(3)}`);
    assert.ok(measured <= 0.5 + 1e-9, "never more than the round box");
  });

  // A lantern walker with its glow measured as drawn (GLOW_R 0.5) on a row
  // with 64–90 px of room under the line: is it pushed down into its card?
  // Its frame stands 2 px into the card top; the safety net holds the frame's
  // top headroom() under the line. Santa (craciun-ro; LOOKS.dress: a 110 px
  // glow at his centre) walks by cardPass, which only takes cards with room
  // for his frame and his headroom; Martinstag's children (their stick
  // lantern's glow centred 7 px under the frame's top: 80 px at night, 104
  // in fog) walk routes of every platform (routeVia, route: 64 px).
  const sinkOf = (h, size, cy, room) => {
    const g = { localName: "div", style: { top: `${cy - size / 2}px`, height: `${size}px` }, classList: { contains: (c) => c === "glow" }, children: [] };
    const head = headroom({ style: {}, dataset: {}, children: [g] }), line = 114, y = line + room + 2 - h;
    return { head, need: h - 2 + head, sink: xyOfY(keepBelow([{ transform: `translate(0px,${y}px)` }, { transform: `translate(40px,${y}px)` }], line + head, h)[0]) - y };
  };
  const xyOfY = (k) => +/translate\(-?[\d.]+px,(-?[\d.]+)px\)/.exec(k.transform)[1];
  const tall = (id, k) => (T.season(id).internals.ART[k].frames[0].length + 2) * 2; // scale 2, outlined
  test("a lantern walker on a row with 64–90 px of room: Santa is never routed where his glow would push him into the card", () => {
    const h = tall("craciun-ro", "santa");
    for (let room = 64; room <= 90; room++) {
      const r = sinkOf(h, 110, h / 2, room);
      // cardPass leaves out a card with less room than h - 2 + headroom: there he is never pushed down
      if (room >= r.need) assert.equal(r.sink, 0, `room ${room}: on the card, not pushed down`);
    }
    const r = sinkOf(h, 110, h / 2, 64);
    assert.ok(r.need > 64 && r.need < 80, `rows with 64 to ${Math.ceil(r.need) - 1} px of room are not his platforms any more (needs ${r.need.toFixed(1)}; ${(r.need - (110 * 0.35 * 1.06 - 110 * 0.5 * 1.06)).toFixed(1)} with the glow measured at 0.35)`);
  });
  test("a lantern walker on a row with 64–90 px of room: Martinstag's children are not pushed into their card", () => {
    // their routes (routeVia's room: kidRoom) take only cards with room for the frame and the glow as drawn
    const I = T.season("martinstag-de").internals, h = tall("martinstag-de", "kid0"), worst = {}, rooms = {};
    const cy = I.LAN_AT[1] + I.LAN_C[1];
    assert.deepEqual([I.KID_H, cy], [h, 7], "the frame's height; the stick lantern's glow centred 7 px under the frame's top");
    for (const [when, family] of [["night", "clear"], ["fog", "fog"]]) {
      const size = I.glowOf({ phase: "night", family }), room = I.kidRoom({ lit: true, glow: size, lanterns: "stick" }), r = sinkOf(h, size, cy, room);
      rooms[when] = room;
      assert.ok(room >= r.need && room < r.need + 1, `${when}: the room asked (${room}) is the need as drawn (${r.need.toFixed(1)})`);
      for (let k = room; k <= 90; k++) worst[when] = Math.max(worst[when] || 0, sinkOf(h, size, cy, k).sink);
    }
    assert.deepEqual(rooms, { night: 72, fog: 85 }, "rows with less room than these are not theirs");
    assert.deepEqual(worst, { night: 0, fog: 0 }, "pushed down into the card by at most (px)");
    // by day, unlit, or with a faint glow: every platform
    assert.equal(I.kidRoom({ lit: false, glow: 0, lanterns: "stick" }), 64);
    assert.equal(I.kidRoom({ lit: true, glow: 34, lanterns: "stick" }), 64);
    // in the rain (a lantern hung under the umbrella, its glow centred 3 px under the frame's top): more room still
    const rain = I.kidRoom({ lit: true, glow: 80, lanterns: "hang" });
    assert.equal(sinkOf(h, 80, 3, rain).sink, 0, `rain at night: ${rain} px, not pushed down`);
  });
  test("a glow's room is worked out once (glowOver): Ostern's pile, Martinstag's children and the toolkit's fires (#121, #122)", () => {
    const { glowOver } = T.kit();
    assert.equal(glowOver(100, 0), 53, "half its size, pulse included, over its centre");
    assert.equal(glowOver(100, 60), -7, "a centre deep enough: under the line");
    const O = T.season("ostern-de").internals, pile = { h: (O.ART.pile.frames[0].length + 2) * 2 }; // as painted: scale 2, outlined
    assert.equal(O.glowPad(pile), Math.ceil(glowOver(O.GLOW, Math.round(pile.h * O.GLOW_AT))));
    assert.equal(O.glowPad(pile), 22, "Ostern's pile: 22 px over it");
    const M = T.season("martinstag-de").internals;
    const rooms = ["clear", "fog"].map((family) => M.kidRoom({ lit: true, glow: M.glowOf({ phase: "night", family }), lanterns: "stick" }));
    assert.deepEqual([...rooms, M.kidRoom({ lit: false, glow: 0, lanterns: "stick" })], [72, 85, 64], "Martinstag's children: night, fog, unlit");
    const SP = { w: 48, h: 28 };
    assert.equal(T.TOOLKIT.emberHeight(SP, 10, 60, 18), Math.ceil(10 + 60 * 0.5 * 1.06));
    assert.equal(T.TOOLKIT.emberHeight(SP, 30, 80, 18, 2), Math.ceil(20 + 80 * 0.5 * 1.06));
  });
  test("headroom(): pinned pictures above the frame, nested tops added up; a declared reach wins when larger", () => {
    const node = (tag, top, kids = [], cls = "", height) => ({ localName: tag, style: { top: top == null ? "" : `${top}px`, height: height == null ? "" : `${height}px` }, classList: { contains: (c) => cls === c }, children: kids });
    const fr = node("div", null, [node("img", 0)]);
    const actor = (kids, reach) => ({ fl: { children: [fr, ...kids] }, fr, dataset: reach == null ? {} : { sfReach: String(reach) } });
    assert.equal(headroom(actor([])), 0, "just the frame");
    assert.equal(headroom(actor([node("img", -14)])), 14, "an umbrella");
    assert.equal(headroom(actor([node("div", 0, [node("div", -52, [node("img", 0)]), node("img", -38)])])), 52, "a kite on its string (nested)");
    // a 100 px lantern glow centred 19 px under the frame's top: its gradient reaches the round box's edge (50 % of 100 px), pulsing up to 106 %
    assert.ok(Math.abs(headroom(actor([node("div", -31, [], "glow", 100)])) - (31 - 50 + 50 * 1.06)) < 1e-9, "the visible part of a glow counts");
    assert.equal(headroom(actor([node("div", 2, [], "glow", 30)])), 0, "a small glow inside the frame");
    const withGlow = actor([]);
    withGlow.children = [{ localName: "div", style: { top: "-40px", height: "60px" }, classList: { contains: (c) => c === "glow" } }];
    assert.ok(Math.abs(headroom(withGlow) - (40 - 30 + 30 * 1.06)) < 1e-9, "a glow put on the actor itself (LOOKS.dress)");
    assert.equal(headroom(actor([node("img", -14)], 70)), 70, "a declared reach");
    assert.equal(headroom(actor([node("img", -14)], 5)), 14);
  });

  test("rigReach(): what a turning rig can reach above the frame, from inline styles and the recorded angles", () => {
    // a fake actor: .a > .sq > .fl > (.fr, rig…), linked both ways
    const N = (tag, style = {}, attrs = {}, kids = [], cls = "") => {
      const n = { localName: tag, style: { ...style }, getAttribute: (k) => (k in attrs ? String(attrs[k]) : null), classList: { contains: (c) => c === cls }, children: kids };
      for (const k of kids) k.parentElement = n;
      return n;
    };
    const make = (rig, sqTurn) => {
      const fr = N("div", {}, {}, [N("img", {}, { width: 160, height: 40 }, [], "st")], "fr");
      const fl = N("div", {}, {}, [fr, ...rig], "fl");
      const sq = N("div", {}, {}, [fl], "sq");
      const a = N("div", { width: "40px", height: "40px" }, {}, [sq], "a");
      Object.assign(a, { sq, fl, fr, dataset: {} });
      if (sqTurn) sq.sfTurn = sqTurn;
      return a;
    };
    const pic = (left, top, w = 10, h = 10) => N("img", { left: `${left}px`, top: `${top}px` }, { width: w, height: h });
    // nothing turns: 0 (headroom reads inline tops itself)
    assert.equal(rigReach(make([pic(0, -30)])), 0);
    // a wrapper pivoting at the hand (23, 21), swinging -5…5°, holding a picture 30 px above the frame
    const wrap = N("div", { left: "0px", top: "0px", width: "40px", height: "40px", transformOrigin: "23px 21px" }, {}, [pic(0, -30)]);
    wrap.sfTurn = [-5, 5, -5];
    const y5 = (dx, dy, deg) => { const r = (deg * Math.PI) / 180; return 21 + dx * Math.sin(r) + dy * Math.cos(r); };
    assert.equal(rigReach(make([wrap])), Math.ceil(-Math.min(y5(-23, -51, 5), y5(-23, -51, -5), y5(-13, -51, 5))), "its highest corner over the sweep");
    assert.equal(rigReach(make([wrap])), 32);
    // a wider sweep sampled in between: a picture to the side of the pivot, swung through the top
    const side = N("div", { width: "40px", height: "40px", transformOrigin: "20px 20px" }, {}, [pic(60, 15, 10, 10)]);
    side.sfTurn = [0, -90];
    assert.equal(rigReach(make([side])), Math.ceil(Math.hypot(50, 5) - 20), `swung up through -90°: ${rigReach(make([side]))}`);
    // nested turns compose (a kite turning on its own inside the swinging wrapper)
    const kk = N("div", { left: "0px", top: "-40px", width: "10px", height: "10px", transformOrigin: "5px 5px" }, {}, [pic(0, 0)]);
    kk.sfTurn = [-30, 30];
    const outer = N("div", { width: "40px", height: "40px", transformOrigin: "20px 40px" }, {}, [kk]);
    outer.sfTurn = [-10, 10];
    const plain = N("div", { width: "40px", height: "40px", transformOrigin: "20px 40px" }, {}, [N("div", { left: "0px", top: "-40px", width: "10px", height: "10px" }, {}, [pic(0, 0)])]);
    plain.sfTurn = [-10, 10];
    assert.ok(rigReach(make([outer])) > rigReach(make([plain])), "the inner turn adds to the reach");
    // an inline rotate() is one fixed angle
    const fixed = N("div", { width: "40px", height: "40px", transformOrigin: "20px 40px", transform: "rotate(90deg)" }, {}, [pic(18, -60, 4, 4)]);
    assert.equal(rigReach(make([fixed])), 0, "turned flat: the picture is beside the pivot now, not above");
    // the body itself turning (a slip, about its feet), either way round
    assert.equal(rigReach(make([], [0, -8, 7, -5, 3, 0])), Math.ceil(-(40 - 20 * Math.sin((8 * Math.PI) / 180) - 40 * Math.cos((8 * Math.PI) / 180))));
    // headroom takes the largest of all
    const a = make([wrap]);
    a.dataset.sfReach = "12";
    assert.equal(headroom(a), 32);
  });

  test("turnsOf(): the rotate() angles of keyframes", () => {
    assert.deepEqual(turnsOf([{ transform: "rotate(-5deg)" }, { transform: "translate(1px,2px) rotate(7deg)" }, { transform: "none" }, { opacity: 1 }]), [-5, 7, 0]);
    assert.deepEqual(turnsOf([{ transform: "rotate(0.25turn)" }, { transform: "rotate(0)" }, { transform: "rotate(10deg) rotate(5deg)" }]), [90, 0, 15]);
  });

  test("clearPath(): a flyby path lowered as a whole to pass under the strip; a high pass as given", () => {
    setVP();
    const owner = page(R(16, 72, 1248, 35), []), run = { owner };
    const path = (t) => ({ u: t, yv: 10 + 6 * Math.sin(t * Math.PI) });
    const p = clearPath(run, path, 26);
    const need = ((109 + 4 + 13) / VH) * 100;
    let min = Infinity;
    for (let i = 0; i <= 48; i++) min = Math.min(min, p(i / 48).yv);
    assert.ok(Math.abs(min - need) < 1e-9, `lowest point ${min} vh = just under the strip`);
    assert.ok(Math.abs(p(0.5).yv - p(0).yv - (path(0.5).yv - path(0).yv)) < 1e-9, "shape kept");
    assert.equal(p(0.3).u, 0.3);
    assert.equal(clearPath(run, p, 26), p, "already cleared: as is");
    const low = (t) => ({ u: t, yv: 40 });
    assert.equal(clearPath(run, low, 26)(0.5).yv, 40, "already low: unchanged");
    assert.equal(clearPath(run, path, 26, true), path, "high: as given");
    // a tilted sprite reaches higher: with its width, the tilt along the path counts
    const steep = (t) => ({ u: t, yv: 12 + 30 * t });
    const flat = clearPath(run, steep, 20), tilted = clearPath(run, steep, 20, false, { w: 160 });
    assert.ok(tilted.cleared > flat.cleared, `tilted ${tilted.cleared} > ${flat.cleared}`);
    assert.equal(clearPath(run, steep, 20, false, { w: 160, slope: () => 0 }).cleared, flat.cleared, "a level sprite (slope 0): as without");
  });

  test("clearPath(): a glow tilts with its sprite: its round box measured as the browser bounds it, off-centre too", () => {
    setVP();
    const run = { owner: page(R(16, 72, 1248, 35), []) };
    // Sf. Ilie's chariot at night: a 190 px glow on a sprite 100 wide, 40 tall, on a slope
    const slope = (t) => ({ u: t, yv: 14 + 20 * t }), r = Math.atan((20 * VH) / (100 * VW)), G = 190 * 1.06;
    const top = (p, half) => { let m = Infinity; for (let i = 0; i <= 48; i++) m = Math.min(m, (p(i / 48).yv * VH) / 100 - half); return m; };
    const p = clearPath(run, slope, 40, false, { w: 100, glow: { size: 190 } });
    const bound = (G * (Math.cos(r) + Math.sin(r))) / 2; // the tilted square's bounding box, from its centre
    assert.ok(top(p, bound) >= 109 + 4 - 1e-6, `the tilted glow's bounding box stays under the strip (top ${top(p, bound).toFixed(2)})`);
    assert.ok(Math.abs(top(p, bound) - (109 + 4)) < 1e-6, "and no lower than it needs");
    // the glow's centre 8 px left of the sprite's: tilted, it swings 8 sin r higher
    const q = clearPath(run, slope, 40, false, { w: 100, glow: { size: 190, x: 42 } });
    assert.ok(Math.abs(q.cleared - p.cleared - ((8 * Math.sin(r)) / VH) * 100) < 1e-6, "an off-centre glow swings with the tilt");
    // the tilt it reads off the path is the one flyby draws (its slope: yv in vh, u a fraction of vw)
    const drawn = (t) => ((20 * VH) / VW) / 100;
    assert.ok(Math.abs(clearPath(run, slope, 40, false, { w: 100, glow: { size: 190 }, slope: drawn }).cleared - p.cleared) < 1e-9, "read off the path or given: the same tilt");
    // a level path: the glow's own half, as before
    const level = clearPath(run, (t) => ({ u: t, yv: 10 }), 40, false, { w: 100, glow: { size: 190 } });
    assert.ok(Math.abs((level(0.5).yv * VH) / 100 - G / 2 - (109 + 4)) < 1e-6);
  });

  test("clearPath(): with the shows above a lower strip, the path also stays above it (room for a trail)", () => {
    setVP();
    const run = { owner: page(R(16, 500, 1248, 35), []) };
    const arc = (t) => ({ u: t, yv: 10 + 6 * Math.sin(t * Math.PI) });
    assert.equal(clearPath(run, arc, 26).cleared, 0, "a high arc between the top bar and the strip: as given");
    const low = (t) => ({ u: t, yv: 60 + 10 * t });
    const p = clearPath(run, low, 26);
    let max = -Infinity;
    for (let i = 0; i <= 48; i++) max = Math.max(max, p(i / 48).yv);
    assert.ok(Math.abs(max - ((500 - 4 - 20 - 13) / VH) * 100) < 1e-9, `raised: its lowest point ${max} vh just above the strip and a trail`);
    assert.ok(p.cleared < 0);
    const deep = (t) => ({ u: t, yv: 2 + 80 * t });
    const q = clearPath(run, deep, 26);
    assert.ok(q(1).yv * VH / 100 + 13 <= 500 - 4 - 20 + 1e-9, "no room for both: the strip is kept clear");
  });

  test("clearPath(): a path that climbs more than the band above a lower strip holds is squashed into it, clear of the top bar too", () => {
    setVP();
    const run = { owner: page(R(16, 500, 1248, 35), []) };
    const z = keepClear(run.owner);
    // a paper balloon rising from 86 vh to 22 vh (São João): taller than the band
    const rise = (t) => ({ u: 0.4 + 0.2 * t, yv: 86 - 64 * t });
    const p = clearPath(run, rise, 12);
    assert.ok(p.squashed > 0 && p.squashed < 1, `squashed by ${p.squashed}`);
    let min = Infinity, max = -Infinity;
    for (let i = 0; i <= 48; i++) { const y = (p(i / 48).yv * VH) / 100; min = Math.min(min, y); max = Math.max(max, y); }
    assert.ok(min - 6 >= z.y + 4 - 1e-9, `top ${min - 6} px clear of the top bar (${z.y})`);
    assert.ok(max + 6 <= 500 - 4 - 20 + 1e-9, `bottom ${max + 6} px clear of the strip and a trail`);
    assert.ok(Math.abs(min - (z.y + 4 + 6)) < 1e-9 && Math.abs(max - (500 - 4 - 20 - 6)) < 1e-9, "it fills the band");
    assert.equal(p(0.3).u, rise(0.3).u, "along u as given");
    assert.ok(p(0).yv > p(0.5).yv && p(0.5).yv > p(1).yv, "still rising all the way");
    // a path that fits is not squashed
    assert.equal(clearPath(run, (t) => ({ u: t, yv: 10 + 6 * Math.sin(t * Math.PI) }), 26).squashed, undefined);
    // a sprite taller than the band: the strip still wins
    const q = clearPath(run, rise, 600);
    assert.equal(q.squashed, undefined);
    for (let i = 0; i <= 48; i++) assert.ok((q(i / 48).yv * VH) / 100 + 300 <= 500 - 4 - 20 + 1e-9, "the strip kept clear");
  });
});
