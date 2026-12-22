// Geißbockversteigerung on the mock dashboard: each time of day, the sale,
// the figures apart from each other and from the box, rain and no cards.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "geissbock-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-18", temperature: 14, condition: "sunny", ...wx } });
const INIT = () => {
  const root = "#skyfolk-show";
  const onScreen = (e) => { const r = e.getBoundingClientRect(); return +getComputedStyle(e).opacity > 0.5 && r.width > 0 && r.left < innerWidth && r.right > 0 && r.bottom > 0 && r.top < innerHeight; };
  window.__vis = (n) => [...document.querySelectorAll(`${root} [data-sf-actor="${n}"]`)].filter(onScreen);
  window.__box = (k) => [...document.querySelectorAll(`[data-gb="${k}"]`)].filter(onScreen);
  window.__frame = (e) => {
    const img = e.querySelector("img"), t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
    return Math.round(-m.m41 / e.offsetWidth) + 0;
  };
  // while the three stand: the closest two come, and whether one stands in front of a figure of the box
  window.__bad = [];
  window.__seen = {};
  // what is cut: an actor removed while seen, the bell redrawn mid-swing, the
  // hammer shown or hidden at once (or redrawn so), the winner moved at once (in the stairway's px)
  window.__cut = [];
  window.__gone = 0;
  const ever = new Map();
  let last = {};
  let shown = new Map(), bell = null, bellA = 0, hamBox = null, hamOp = 0, win = null;
  const angle = (e) => { const t = getComputedStyle(e).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t); return (Math.atan2(m.b, m.a) * 180) / Math.PI; };
  // actors every frame: one that leaves is off the screen or faded out in the frame before
  const actorsSeen = () => {
    for (const [e, n] of shown) if (!e.isConnected) __cut.push(`${n} gone while seen`);
    for (const [e] of ever) if (!e.isConnected) { ever.delete(e); __gone++; }
    shown = new Map();
    for (const n of ["goat", "husband", "wife"]) for (const e of __vis(n)) { shown.set(e, n); ever.set(e, n); }
    requestAnimationFrame(actorsSeen);
  };
  requestAnimationFrame(actorsSeen);
  setInterval(() => {
    const b = document.querySelector('[data-gb="bell"]');
    if (bell && bell !== b && Math.abs(bellA) > 2) __cut.push("the bell redrawn mid-swing");
    bell = b;
    bellA = b ? angle(b) : 0;
    const h = document.querySelector('[data-gb="hammer"]'), op = h ? +getComputedStyle(h).opacity : 0;
    const B = b && b.parentElement; // the box the stairway's pictures are drawn in
    if (Math.abs(op - hamOp) > 0.5 && B && B === hamBox) __cut.push("the hammer cut");
    hamBox = B;
    hamOp = op;
    const w = __box("winner")[0], st = __box("stair")[0];
    if (w && st) {
      const r = w.getBoundingClientRect(), q = st.getBoundingClientRect(), now = { x: ((r.left - q.left) / q.width) * 128, y: ((r.bottom - q.bottom) / q.height) * 80 };
      if (win && (Math.abs(now.x - win.x) > 10 || Math.abs(now.y - win.y) > 12)) __cut.push("the winner moved at once");
      win = now;
    } else win = null;
    const now = {}, still = [];
    for (const n of ["goat", "husband", "wife"]) {
      const a = __vis(n)[0];
      if (!a) continue;
      __seen[n] = true;
      const r = a.getBoundingClientRect(), x = (r.left + r.right) / 2;
      now[n] = `${Math.round(r.left)},${Math.round(r.bottom)}`;
      if (now[n] === last[n]) {
        still.push({ n, x, y: r.bottom });
        // nobody stands (or drops in) cut by the edge of the screen; leaving over it is fine
        if (r.left < -1 || r.right > innerWidth + 1) __bad.push(`${n} off the screen`);
      }
    }
    last = now;
    for (const a of still) {
      for (const b of still) if (a.n < b.n && Math.abs(a.y - b.y) < 14 && Math.abs(a.x - b.x) < 24) __bad.push(`${a.n} on ${b.n}`);
      for (const k of ["a", "b", "child", "winner", "warden", "soldier", "owner", "neighbour", "walker", "rack", "tub", "door"]) {
        for (const e of __box(k)) {
          const r = e.getBoundingClientRect(), x = (r.left + r.right) / 2;
          if (Math.abs(a.y - r.bottom) < 14 && Math.abs(a.x - x) < 18) __bad.push(`${a.n} on ${k}`);
        }
      }
    }
  }, 120);
};
const opts = (wx, extra = {}) => ({ mode: "window", cfg: cfg(wx), init: INIT, timeout: 120000, ...extra });
const seen = (p, n, timeout = 30000) => until(p, (n) => __vis(n).length === 1, n, timeout);
const box = (p, k, timeout = 30000) => until(p, (k) => __box(k).length === 1, k, timeout);
const clean = async (p) => assert.deepEqual(await p.evaluate(() => [...new Set(__bad)]), []);
// the three have left the card (n removed) and nothing was cut
const uncut = async (p, n = 3, timeout = 60000) => {
  await until(p, (n) => __gone >= n, n, timeout);
  assert.deepEqual(await p.evaluate(() => [...new Set(__cut)]), []);
};

describe("Geißbockversteigerung", () => {
  h.test("dusk: the goat climbs to the landing, hands go up, the new owner shakes hands", async (p) => {
    await box(p, "auctioneer");
    await seen(p, "husband");
    await seen(p, "wife");
    await seen(p, "goat");
    await until(p, () => {
      const g = __vis("goat")[0], s = __box("stair")[0];
      if (!g || !s) return false;
      const a = g.getBoundingClientRect(), b = s.getBoundingClientRect();
      return a.left > b.left && a.right < b.right && b.bottom - a.bottom > 18;
    }, null, 30000);
    await until(p, () => __box("a").some((e) => __frame(e) === 7), null, 20000);
    await until(p, () => __box("winner").some((e) => __frame(e) === 8), null, 20000);
    await clean(p);
  }, opts({ phase: "dusk" }));

  h.test("dusk: nothing is cut, the couple walk off, the goat fades, the bell swings out and the new owner walks down again", async (p) => {
    await box(p, "auctioneer");
    await seen(p, "goat");
    await until(p, () => __box("winner").some((e) => __frame(e) === 7), null, 30000);
    await uncut(p);
    // the next sale starts from the box as it was: the owner back in the crowd
    await seen(p, "goat");
    assert.deepEqual(await p.evaluate(() => [...new Set(__cut)]), []);
    await clean(p);
  }, opts({ phase: "dusk" }));

  h.test("dawn: the warden and the soldier at the wood, and the three apart", async (p) => {
    await box(p, "warden");
    await box(p, "soldier");
    await seen(p, "goat");
    await until(p, () => __box("warden").some((e) => __frame(e) === 8), null, 30000);
    await uncut(p);
    await clean(p);
  }, opts({ phase: "dawn" }));

  h.test("morning: the three walk the cards and the goat stops to eat", async (p) => {
    await box(p, "walker");
    await seen(p, "goat");
    await seen(p, "wife");
    await until(p, () => __vis("goat").some((a) => __frame(a.querySelector(".fr")) === 7), null, 60000);
  }, opts({ phase: "morning" }));

  h.test("afternoon: the goat eats at the foot of the stairway, no crowd yet", async (p) => {
    await box(p, "stair");
    await box(p, "tub");
    await until(p, () => __vis("goat").some((a) => __frame(a.querySelector(".fr")) === 7), null, 40000);
    assert.equal(await p.evaluate(() => __box("a").length), 0);
    await uncut(p);
    await clean(p);
  }, opts({ phase: "afternoon" }));

  h.test("before dawn: a lit doorway and the lantern, no child", async (p) => {
    await box(p, "door");
    await seen(p, "husband");
    await until(p, () => !!__vis("husband")[0] && !!__vis("husband")[0].querySelector('[data-look="lantern"]'), null, 20000);
    assert.equal(await p.evaluate(() => __box("child").length), 0);
    await clean(p);
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("fog at dawn: the husband carries the lit lantern, its glow on it", async (p) => {
    await box(p, "warden");
    await until(p, () => {
      const a = __vis("husband")[0], l = a && a.querySelector('[data-look="lantern"]'), g = a && a.querySelector(".glow");
      if (!l || !g || g.parentElement !== l.parentElement) return false;
      const r = l.getBoundingClientRect(), q = g.getBoundingClientRect();
      return Math.abs((r.left + r.right) / 2 - (q.left + q.right) / 2) < 6;
    }, null, 30000);
    await clean(p);
  }, opts({ condition: "fog", temperature: 4, phase: "dawn" }));

  h.test("evening: the goat eats beside its new owner; the couple wave", async (p) => {
    await box(p, "goat");
    await box(p, "owner");
    await until(p, () => __vis("wife").some((a) => __frame(a.querySelector(".fr")) === 7), null, 40000);
    await until(p, () => __box("goat").some((e) => __frame(e) === 7), null, 40000);
    await clean(p);
  }, opts({ condition: "clear-night", phase: "night", rising: false }));

  h.test("rain at dusk: umbrellas over the crowd and the couple, none for the goat", async (p) => {
    await box(p, "a");
    await seen(p, "wife");
    assert.ok(await p.evaluate(() => document.querySelectorAll("[data-gb-umbrella]").length >= 2));
    assert.ok(await p.evaluate(() => !!__vis("wife")[0].querySelector('[data-look="umbrella"]')));
    assert.ok(await p.evaluate(() => !__vis("goat")[0] || !__vis("goat")[0].querySelector('[data-look="umbrella"]')));
  }, opts({ condition: "rainy", phase: "dusk" }));

  h.test("without cards: the sale on the bottom edge, the three fixed to the screen and apart", async (p) => {
    await until(p, () => !!document.querySelector('[data-gb-edge="auction"]'), null, 30000);
    for (const n of ["goat", "husband", "wife"]) {
      await until(p, (n) => __vis(n).some((a) => "sfFixed" in a.dataset), n, 30000);
    }
    await until(p, () => __box("winner").some((e) => __frame(e) === 8), null, 40000);
    await clean(p);
  }, opts({ phase: "dusk" }, { query: { tiles: "0", stack: "0" } }));

  h.test("without cards in the morning: the walk has the bottom edge to itself", async (p) => {
    await until(p, () => __vis("goat").some((a) => "sfFixed" in a.dataset), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-gb-edge]").length), 0);
  }, opts({ phase: "morning" }, { query: { tiles: "0", stack: "0" } }));

  h.test("phone width: the sale stands on a card with the three beside it", async (p) => {
    await box(p, "stair");
    await seen(p, "goat");
    await seen(p, "wife");
    await until(p, () => __box("winner").some((e) => __frame(e) === 8), null, 40000);
    await clean(p);
  }, opts({ phase: "dusk" }, { viewport: { width: 390, height: 800 } }));
});
