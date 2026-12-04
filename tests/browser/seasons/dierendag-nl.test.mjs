// Dierendag on the mock dashboard: the morning round (every animal and both
// people on card tops, the basket and the hutch, the plate eaten down,
// hearts), the long walk across the cards, the short walk in rain (the
// shake, the cat's huff, an umbrella for the owner and none for the dog),
// no walk in a storm (and at dusk in a storm the dog and the owner still
// seen), the buried bone in snow, the evening and the small
// hours, the bottom edge without cards, and its real date. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dierendag-nl";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-10-04", temperature: 14, ...wx } });
const INIT = () => {
  const sel = (n) => `#skyfolk-show [data-sf-actor="${n}"]`;
  // actors of that name seen now: shown and on the screen
  window.__vis = (n) => [...document.querySelectorAll(sel(n))].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the frame an actor shows now
  window.__af = (a) => {
    const img = a.querySelector("img.st"), t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
    return Math.round(-m.m41 / a.offsetWidth) + 0;
  };
  window.__frames = (n) => __vis(n).map(__af);
  // the cards a walker was seen on, hearts and Zs that rose, drop puffs
  window.__tops = new Set();
  window.__risen = { heart: 0, zee: 0, drops: 0 };
  const urls = () => { const s = window.sfTest && sfTest.season(ID_) && sfTest.season(ID_).internals; return s ? s.sprites() : null; };
  const ID_ = "dierendag-nl";
  const mo = new MutationObserver((ms) => {
    const S = urls();
    for (const m of ms) for (const n of m.addedNodes) {
      if (!n.querySelector) continue;
      if (S && n.querySelector(`img[src="${S.heart.url}"]`)) __risen.heart++;
      if (S && n.querySelector(`img[src="${S.zee.url}"]`)) __risen.zee++;
      if (n.classList && n.classList.contains("pt") && /156, 200, 240|9cc8f0/i.test(n.style.background)) __risen.drops++;
    }
  });
  const watch = () => (document.documentElement ? mo.observe(document.documentElement, { subtree: true, childList: true }) : setTimeout(watch, 5));
  watch();
  // the card a walker stands on (an index in T.cards()), not counting jumps
  setInterval(() => {
    for (const a of __vis("walkers")) {
      if ("sfFixed" in a.dataset || __af(a) === 4) continue;
      const r = a.getBoundingClientRect(), x = (r.left + r.right) / 2, i = T.cards().findIndex((c) => Math.abs(c.t - r.bottom) < 8 && c.l <= x && x <= c.r);
      if (i >= 0) __tops.add(i);
    }
  }, 100);
};
const opts = (wx, extra = {}) => ({ mode: "window", cfg: cfg(wx), init: INIT, timeout: 120000, ...extra });
const seen = (p, n, k = 1, timeout = 30000) => until(p, ({ n, k }) => __vis(n).length >= k, { n, k }, timeout);
const count = (p, n) => p.evaluate((n) => document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`).length, n);

describe("Dierendag", () => {
  h.test("morning, sunny: the dog, the cat, the rabbit, the owner and the child on the cards; the basket and the hutch; the plate eaten down; hearts", async (p) => {
    for (const n of ["dog", "cat", "rabbit", "owner"]) await seen(p, n, 1, 20000);
    await seen(p, "child", 1, 30000);
    assert.ok(await p.evaluate(() => T.decor("dierendag-basket").length === 1 && T.decor("dierendag-hutch").length === 1));
    await until(p, () => __frames("plate").some((f) => f >= 3), null, 40000);
    await until(p, () => __risen.heart >= 3, null, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), ID);
  }, opts({ condition: "sunny", phase: "morning", temperature: 14 }));

  h.test("afternoon, sunny: the owner and the dog on the lead walk across at least three cards", async (p) => {
    await seen(p, "walkers", 1, 60000);
    await until(p, () => __tops.size >= 3, null, 40000);
  }, opts({ condition: "sunny", phase: "afternoon", temperature: 14 }));

  h.test("afternoon, rain: the short walk stays on one card; the wet dog shakes, the cat huffs; an umbrella for the owner, none for the dog", async (p) => {
    await seen(p, "owner", 1, 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="owner"] [data-look="umbrella"]')));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="dog"] [data-look="umbrella"]').length), 0);
    await seen(p, "walkers", 1, 60000);
    await until(p, () => __risen.drops >= 4, null, 40000);
    await until(p, () => __frames("cat").includes(13), null, 5000);
    assert.equal(await p.evaluate(() => __tops.size), 1, "the walkers stayed on one card");
  }, opts({ condition: "rainy", phase: "afternoon", temperature: 12 }));

  h.test("storm: no walk in a whole sequence", async (p) => {
    await seen(p, "owner", 1, 20000);
    await until(p, () => __vis("owner").length === 0 && __vis("dog").length === 0, null, 60000); // the sequence ends
    assert.equal(await count(p, "walkers"), 0);
  }, opts({ condition: "lightning-rainy", phase: "afternoon", temperature: 14 }));

  for (const condition of ["lightning-rainy", "exceptional"]) {
    h.test(`dusk, ${condition}: no walk home, but the dog and the owner are seen`, async (p) => {
      await until(p, () => __vis("dog").length >= 1 && __vis("owner").length >= 1, null, 30000);
      assert.equal(await count(p, "walkers"), 0);
    }, opts({ condition, phase: "dusk", temperature: 14 }));
  }

  h.test("snow: caps on the cards, snow on the dog and the cat, the bone buried and dug up", async (p) => {
    await until(p, () => T.capsEl() && T.capsEl().querySelectorAll("[data-sf-decor]").length > 0, null, 20000);
    await seen(p, "dog", 1, 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="dog"] [data-look="snow"]')));
    await seen(p, "cat", 1, 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="cat"] [data-look="snow"]')));
    await until(p, () => __frames("dog").includes(16), null, 40000);
  }, opts({ condition: "snowy", phase: "morning", temperature: -2 }));

  h.test("the small hours: nobody up, the pets asleep, a Z rises", async (p) => {
    await seen(p, "dog", 1, 20000);
    await until(p, () => __risen.zee >= 1, null, 20000);
    assert.equal(await count(p, "owner") + await count(p, "child"), 0);
  }, opts({ condition: "clear-night", phase: "night", rising: true, temperature: 10 }));

  h.test("the evening: the owner brings the bone by lamplight", async (p) => {
    await seen(p, "owner", 1, 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="owner"] .glow')));
  }, opts({ condition: "clear-night", phase: "night", rising: false, temperature: 10 }));

  h.test("without cards: the animals and the owner along the bottom edge, fixed to the screen", async (p) => {
    for (const n of ["dog", "cat", "rabbit", "owner"]) {
      await until(p, (n) => __vis(n).some((a) => "sfFixed" in a.dataset && Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 6), n, 30000);
    }
    assert.equal(await p.evaluate(() => T.decor("dierendag-basket").length), 0);
  }, opts({ condition: "cloudy", phase: "morning" }, { query: { tiles: "0", stack: "0" } }));

  for (const [date, want] of [["2027-10-03", null], ["2027-10-04", "day"], ["2027-10-05", null]]) {
    h.test(`on its real date (this show alone): ${date} ${want || "nothing"}`, async (p) => {
      const got = await p.evaluate(() => { const b = sfTest.seasonFor(wb); return b ? [b.id, b.part] : null; });
      assert.deepEqual(got, want ? [ID, want] : null);
      if (want) await until(p, () => T.stage(), null, 10000);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
  }
});
