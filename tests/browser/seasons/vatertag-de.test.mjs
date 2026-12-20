// Vatertag on the mock dashboard: the cart and its puller walking the
// cards in the morning with the drawbar between them, the afternoon
// picnic on its cloth with the cart halted beside and bread handed
// round, the carriage as its own sequence, the dawn loading and the
// evening unload with the boots set out, the small-hours check with
// its lantern, rain, snow, a storm with nobody riding, a phone and no
// cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vatertag-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 12, ...wx } });
const SUN = { condition: "sunny", phase: "morning" };
const FORCE = (f) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("vatertag-de");
    if (s && s.internals) { Object.assign(s.internals.FORCE, f); clearInterval(t); }
  }, 5);
};
const forced = (f) => ({ init: FORCE, initArg: f });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (a) => { const img = a.querySelector("img.st"), m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-m[1] / parseFloat(a.style.width)) + 0 : null; };
  window.__cx = (a) => { const r = __rect(a); return (r.left + r.right) / 2; };
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 3 && r.bottom <= c.t + 4 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
});
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);

describe("Vatertag", () => {
  h.test("morning: the puller tows the loaded cart along the cards, the drawbar at his hands, the group behind the cart", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1 && __seen("puller").length === 1, null, 30000);
    const w = await p.evaluate(() => { const r = __rect(__seen("cart")[0]); return Math.round(r.right - r.left); });
    assert.ok(w >= 60, `the cart reads ${w}px wide`);
    // while both walk on a card, the cart's front stays just behind the
    // puller and no follower covers it
    await until(p, () => {
      const pl = __seen("puller")[0], ca = __seen("cart")[0];
      if (!pl || !ca || !__onCard(pl) || !__onCard(ca)) return false;
      const dx = Math.abs(__cx(pl) - __cx(ca));
      (window.__gap = window.__gap || []).push(Math.round(dx));
      return dx > 30 && dx < 65;
    }, null, 30000);
    assert.equal(await ever(p, () => {
      const pl = __seen("puller")[0], ca = __seen("cart")[0];
      if (!pl || !ca) return false;
      const cr = __rect(ca);
      // on the ground (walking frames, not the jump between cards)
      return __seen("sticker").concat(__seen("walkerB"), __seen("walkerC"))
        .filter((a) => [0, 1, 2, 3].includes(__frame(a)))
        .some((a) => { const r = __rect(a); return r.left < cr.right - 10 && r.right > cr.left + 10 && Math.abs(r.bottom - cr.bottom) < 6; });
    }, 15000), false);
  }, { mode: "window", cfg: cfg(SUN), timeout: 90000 });

  h.test("afternoon: the picnic on its cloth, the cart halted beside it, bread handed round and the child reaching", async (p) => {
    await install(p);
    await until(p, () => T.decor("vt-picnic").length === 1, null, 40000);
    await until(p, () => __seen("cart").length === 1 && __seen("walkerB").length >= 1, null, 20000);
    // sitters apart from each other, beside the cloth, never on it
    await until(p, () => {
      const all = ["puller", "sticker", "walkerB", "walkerC", "child"].flatMap((n) => __seen(n));
      const sits = all.filter((a) => [8, 9, 10, 7].includes(__frame(a)));
      if (sits.length < 3) return false;
      const xs = sits.map(__cx).sort((x, y) => x - y);
      for (let i = 1; i < xs.length; i++) if (xs[i] - xs[i - 1] < 18) return false;
      const cloth = T.decor("vt-picnic")[0].getBoundingClientRect();
      return sits.every((a) => { const r = __rect(a); return r.right <= cloth.left + 8 || r.left >= cloth.right - 8; });
    }, null, 30000);
    // the child reaches at some point, and somebody holds bread
    const reached = await ever(p, () => __seen("child").some((a) => __frame(a) === 8), 20000);
    assert.ok(reached, "the child reached for the bread");
    await until(p, () => T.decor("vt-picnic").length === 0, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), ...forced({ step: 0 }), timeout: 120000 });

  h.test("morning, third sequence: the carriage passes alone, with no handcart anywhere", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1, null, 30000);
    assert.equal(await ever(p, () => __seen("cart").length > 0, 8000), false);
    const w = await p.evaluate(() => { const r = __rect(__seen("carriage")[0]); return Math.round(r.right - r.left); });
    assert.ok(w >= 100, `the carriage reads ${w}px wide`);
  }, { mode: "window", cfg: cfg(SUN), ...forced({ step: 2 }), timeout: 90000 });

  h.test("the small hours: the covered cart by the door, one adult with a lantern, no child", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1 && __seen("puller").length === 1, null, 30000);
    const lit = await p.evaluate(() => !!__seen("puller")[0].querySelector('.glow, [data-look="lantern"]'));
    assert.ok(lit, "the lantern glow is out");
    assert.equal(await ever(p, () => __seen("child").length > 0, 8000), false);
    assert.ok(await p.evaluate(() => T.decor("vt-house").length >= 1), "the house stands on a card");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "night", rising: true, temperature: 8 }), timeout: 90000 });

  h.test("dawn: the cart is loaded at the door and the group sets out with it", async (p) => {
    await install(p);
    await until(p, () => T.decor("vt-house").length >= 1 && __seen("cart").length === 1, null, 30000);
    await until(p, () => __seen("puller").some(__onCard), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", temperature: 9 }), ...forced({ step: 0 }), timeout: 90000 });

  h.test("evening: the cart comes home, the boots are set beside it and the puller steps in", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1, null, 40000);
    await until(p, () => { const b = T.decor("vt-boots")[0]; const img = b && b.querySelector("img"); const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-m[1]) >= 18 : false; }, null, 60000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "night", rising: false, temperature: 10 }), ...forced({ step: 0 }), timeout: 120000 });

  h.test("rain: umbrellas up and at least two people out with the covered cart", async (p) => {
    await install(p);
    await until(p, () => __seen("puller").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    await until(p, () => __seen("cart").length === 1 && __seen("sticker").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", temperature: 11 }), timeout: 90000 });

  h.test("snow: snow on the puller's head while the cart goes through", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1 && __seen("puller").some((a) => a.querySelector('[data-look="snow"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -2 }), timeout: 90000 });

  h.test("a storm: no carriage, and the group shelters heads-down with the cart", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1 && __seen("puller").length === 1, null, 30000);
    assert.equal(await ever(p, () => __seen("carriage").length > 0, 20000), false);
    const ducked = await ever(p, () => ["puller", "sticker", "walkerB", "walkerC"].some((n) => __seen(n).some((a) => __frame(a) === 12)), 25000);
    assert.ok(ducked, "heads went down in the shelter stop");
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "morning", temperature: 12 }), ...forced({ step: 2 }), timeout: 90000 });

  h.test("a phone width: the cart and puller keep walking, the followers stay home", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1 && __seen("puller").length === 1, null, 30000);
    assert.equal(await ever(p, () => __seen("walkerB").length > 0 || __seen("walkerC").length > 0 || __seen("child").length > 0, 15000), false);
  }, { mode: "window", viewport: PHONE, cfg: cfg(SUN), timeout: 90000 });

  h.test("no cards: the cart and puller walk the bottom of the screen together", async (p) => {
    await install(p);
    await until(p, () => __seen("puller").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 6) && __seen("cart").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg(SUN), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real date (6 May 2027, this show alone): it plays in the morning", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; }), [ID, "day", "morning"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-06", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
