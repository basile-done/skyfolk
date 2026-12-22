// Martinisingen on the mock dashboard: at dusk three children, one with the
// beet lantern, reach a doorway, a treat flies into each bag; in wind a hand
// round each lantern; in rain umbrellas; the small hours' cat and unlit beet
// with no child; the doorway on the bottom edge without cards; the standing
// places and the paths on a phone. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "martinisingen-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 8, ...wx } });
const dusk = { condition: "sunny", phase: "dusk" };
const install = (p) => p.evaluate(() => {
  window.__kids = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="kid"]')].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__doors = () => [...(T.decor("doors") || []), ...document.querySelectorAll('#skyfolk-show [data-ms="screen-door"]')];
  window.__frame = (el) => {
    const img = el && (el.tagName === "IMG" ? el : el.querySelector("img"));
    if (!img) return null;
    return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__open = () => __doors().map((d) => __frame(d.querySelector("[data-spot]")));
  window.__treats = () => document.querySelectorAll('#skyfolk-show [data-ms="treat"]').length;
  window.__heaps = () => __kids().map((a) => __frame(a.querySelector('[data-look="heap"]')));
  // every frame for ms: the worst overlap of two children at rest, and of a child with a doorway
  window.__watch = async (ms) => {
    const t0 = performance.now(), worst = { pairs: 0, door: 0, path: 0, still: 0 };
    let before = [];
    while (performance.now() - t0 < ms) {
      const now = __kids().map((a) => ({ a, r: __rect(a) }));
      const still = now.filter((k) => before.some((b) => b.a === k.a && Math.abs(b.r.left - k.r.left) < 0.5 && Math.abs(b.r.top - k.r.top) < 0.5));
      const doors = __doors().map((d) => __rect(d.querySelector("[data-spot]") || d));
      for (let i = 0; i < still.length; i++) {
        for (let j = i + 1; j < still.length; j++) if (Math.abs(still[i].r.bottom - still[j].r.bottom) < 4) worst.pairs = Math.max(worst.pairs, Math.min(still[i].r.right, still[j].r.right) - Math.max(still[i].r.left, still[j].r.left));
        for (const d of doors) if (Math.abs(still[i].r.bottom - d.bottom) < 8) worst.door = Math.max(worst.door, Math.min(still[i].r.right, d.right) - Math.max(still[i].r.left, d.left));
      }
      // walking too: on a doorway's own card nobody crosses it
      for (const k of now) for (const d of doors) if (Math.abs(k.r.bottom - d.bottom) < 3) worst.path = Math.max(worst.path, Math.min(k.r.right, d.right) - Math.max(k.r.left, d.left));
      worst.still = Math.max(worst.still, still.length);
      before = now;
      await new Promise((r) => requestAnimationFrame(r));
    }
    return worst;
  };
});

describe("Martinisingen", () => {
  h.test("dusk: doorways; three children, one with the lit beet lantern; the door opens; a treat lands in each bag", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 1, null, 15000);
    await until(p, () => __kids().length === 3, null, 30000);
    const got = await p.evaluate(() => __kids().map((a) => {
      const b = a.querySelector('[data-look="beet"]');
      return { beet: b ? __frame(b) : null, lamp: !!a.querySelector('[data-look="lantern"]'), halo: !!a.querySelector("[data-halo]") };
    }));
    assert.equal(got.filter((g) => g.beet === 1).length, 1);
    assert.equal(got.filter((g) => g.lamp).length, 2);
    assert.ok(got.every((g) => g.halo));
    assert.ok((await p.evaluate(() => __heaps())).every((f) => f === 0));
    await until(p, () => __open().some((f) => f === 3), null, 40000);
    await until(p, () => __treats() > 0, null, 15000);
    await until(p, () => __kids().length === 3 && __heaps().every((f) => f >= 1), null, 20000);
  }, { mode: "window", cfg: cfg(dusk), timeout: 120000 });

  h.test("the evening: the bags come already begun", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 3, null, 30000);
    assert.ok((await p.evaluate(() => __heaps())).every((f) => f >= 1));
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("wind: a hand round each lantern, and no halo moves", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 3, null, 30000);
    const r = await p.evaluate(() => __kids().map((a) => {
      const g = a.querySelector("[data-halo]");
      return { hand: !!a.querySelector('[data-look="hand"]'), still: getComputedStyle(g).animationName === "none" && g.getAnimations().length === 0 };
    }));
    assert.deepEqual(r, Array(3).fill({ hand: true, still: true }));
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "dusk" }), timeout: 60000 });

  h.test("rain: three umbrellas, drips from the gables", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 3, null, 30000);
    assert.equal(await p.evaluate(() => __kids().filter((a) => a.querySelector('[data-look="umbrella"]')).length), 3);
    await until(p, () => __doors().some((d) => d.querySelector("[data-drip]")), null, 10000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk" }), timeout: 60000 });

  h.test("small hours: a dark doorway, the unlit beet and the cat beside it, and no child", async (p) => {
    await install(p);
    await until(p, () => __doors().some((d) => d.querySelector('[data-ms="cat"]')), null, 30000);
    const r = await p.evaluate(() => {
      const d = __doors()[0], rc = (s) => __rect(d.querySelector(s)), door = rc("[data-spot]"), beet = rc('[data-ms="step-beet"]'), cat = rc('[data-ms="cat"]');
      const over = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left);
      return { beet: __frame(d.querySelector('[data-ms="step-beet"]')), over: Math.max(over(door, beet), over(door, cat), over(beet, cat)), doors: __doors().length };
    });
    assert.equal(r.beet, 0);
    assert.equal(r.doors, 1);
    assert.ok(r.over <= 0, `${r.over}`);
    await until(p, () => __frame(__doors()[0].querySelector('[data-ms="cat"]')) === 5, null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="kid"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("on a phone: standing children never overlap each other or a doorway", async (p) => {
    await install(p);
    await until(p, () => __kids().length >= 1, null, 30000);
    const w = await p.evaluate(() => __watch(20000));
    assert.ok(w.still >= 3, JSON.stringify(w));
    assert.ok(w.pairs <= 2, JSON.stringify(w));
    assert.ok(w.door <= 2, JSON.stringify(w));
    assert.ok(w.path <= 2, JSON.stringify(w));
  }, { mode: "window", cfg: cfg(dusk), viewport: PHONE, timeout: 90000 });

  h.test("small hours in the rain: the cat stays curled", async (p) => {
    await install(p);
    await until(p, () => __doors().some((d) => d.querySelector('[data-ms="cat"]')), null, 30000);
    const seen = await p.evaluate(async () => {
      const f = new Set();
      for (let t = 0; t < 10000; t += 100) { f.add(__frame(__doors()[0].querySelector('[data-ms="cat"]'))); await new Promise((r) => setTimeout(r, 100)); }
      return [...f];
    });
    assert.deepEqual(seen, [2]);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: true }), timeout: 60000 });

  h.test("without cards: the doorway on the bottom edge, the children beside it", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-ms="screen-door"]'), null, 30000);
    await until(p, () => __open().some((f) => f === 3), null, 40000);
    const r = await p.evaluate(() => ({ kids: __kids().map((a) => Math.round(innerHeight - __rect(a).bottom)), decor: (T.decor("doors") || []).length }));
    assert.equal(r.kids.length, 3);
    assert.ok(r.kids.every((b) => b >= 0 && b < 8), `${r.kids}`);
    assert.equal(r.decor, 0);
  }, { mode: "window", cfg: cfg(dusk), query: { tiles: "0", stack: "0" }, timeout: 90000 });
});
