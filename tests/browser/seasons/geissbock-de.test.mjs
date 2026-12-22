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
  let last = {};
  setInterval(() => {
    const now = {}, still = [];
    for (const n of ["goat", "husband", "wife"]) {
      const a = __vis(n)[0];
      if (!a) continue;
      __seen[n] = true;
      const r = a.getBoundingClientRect(), x = (r.left + r.right) / 2;
      now[n] = `${Math.round(r.left)},${Math.round(r.bottom)}`;
      if (now[n] === last[n]) still.push({ n, x, y: r.bottom });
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

  h.test("dawn: the warden and the soldier at the wood, and the three apart", async (p) => {
    await box(p, "warden");
    await box(p, "soldier");
    await seen(p, "goat");
    await until(p, () => __box("warden").some((e) => __frame(e) === 8), null, 30000);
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
    await clean(p);
  }, opts({ phase: "afternoon" }));

  h.test("before dawn: a lit doorway and the lantern, no child", async (p) => {
    await box(p, "door");
    await seen(p, "husband");
    await until(p, () => !!__vis("husband")[0] && !!__vis("husband")[0].querySelector('[data-look="lantern"]'), null, 20000);
    assert.equal(await p.evaluate(() => __box("child").length), 0);
    await clean(p);
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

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
