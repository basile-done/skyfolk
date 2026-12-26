// Kwanzaa on the mock dashboard: the table and its candles; the lighting in
// order; the small hours; the feast; the gifts; the narrow view; rain; no
// cards; one row of cards.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "kwanzaa-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (day, wx) => ({ ...ON, seasonal_preview: `${ID}:day:${day}`, preview: { date: "2026-06-01", temperature: 6, ...wx } });
const EVE = { condition: "clear-night", phase: "night", rising: false };
const install = (p) => p.evaluate(() => {
  const box = () => [...document.querySelectorAll('[data-sf-decor="table"], [data-sf-actor="table"]')].pop();
  window.__box = box;
  window.__flames = () => (box() ? [...box().querySelectorAll("[data-flame]")].map((e) => +e.dataset.flame) : null);
  window.__count = (sel) => (box() ? box().querySelectorAll(sel).length : -1);
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.9);
  // figures standing still beside the table: none over it or over another
  window.__overlaps = () => {
    const t = box().getBoundingClientRect(), out = [];
    const rs = ["mother", "father", "grandmother", "girl", "boy"].flatMap((n) => __seen(n)).map((a) => a.getBoundingClientRect());
    rs.forEach((r, i) => {
      if (Math.min(r.right - 2, t.right) - Math.max(r.left + 2, t.left) > 1 && Math.abs(r.bottom - t.bottom) < 12) out.push("table");
      rs.slice(i + 1).forEach((q) => { if (Math.min(r.right, q.right) - Math.max(r.left, q.left) > 4 && Math.abs(r.bottom - q.bottom) < 12) out.push("figure"); });
    });
    return out;
  };
});

describe("Kwanzaa", () => {
  h.test("the third evening: the black candle, then the red beside it, then the green beside it, with one taper; three flames stay", async (p) => {
    await install(p);
    await until(p, () => __flames() && __flames().length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => __flames()), [3]);
    // one taper, lit throughout, from the first candle to the last
    await p.evaluate(() => {
      window.__taper = __box().querySelector("[data-taper]");
      window.__tapers = new Set();
      const watch = () => { __box().querySelectorAll("[data-taper]").forEach((t) => __tapers.add(t)); if (!__taper.isConnected || +getComputedStyle(__taper).opacity < 0.99) window.__out = true; if (!window.__stop) requestAnimationFrame(watch); };
      watch();
    });
    await until(p, () => __flames().length === 3, null, 20000);
    assert.equal(await p.evaluate(() => { window.__stop = true; return !window.__out && __tapers.size === 1; }), true);
    assert.deepEqual(await p.evaluate(() => __flames()), [3, 2, 4]);
    assert.equal(await p.evaluate(() => __count("[data-candle]")), 7);
    assert.ok(await p.evaluate(() => __seen("mother").length === 1));
    assert.deepEqual(await p.evaluate(() => __overlaps()), []);
  }, { mode: "window", cfg: cfg(2, EVE), timeout: 90000 });

  h.test("the small hours: a grown-up, no child, nothing lit", async (p) => {
    await install(p);
    await until(p, () => __seen("mother").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __flames().length), 0);
    assert.equal(await p.evaluate(() => __seen("girl").length + __seen("boy").length), 0);
  }, { mode: "window", cfg: cfg(3, { ...EVE, rising: true }), timeout: 90000 });

  h.test("31 December, the evening: six flames, then the drum is played and a poem read", async (p) => {
    await install(p);
    await until(p, () => __flames() && __flames().length === 6, null, 40000);
    await until(p, () => !!document.querySelector('[data-extra="drum"]'), null, 10000);
    await until(p, () => !!document.querySelector('[data-sf-actor="mother"] [data-look="paper"]'), null, 30000);
  }, { mode: "window", cfg: cfg(5, EVE), timeout: 120000 });

  h.test("31 December, a phone: the father's hand is on the drum in every drum beat, walking in either way", async (p) => {
    await install(p);
    // by how much the father's box overlaps the drum's while he is at it: his
    // hand out (reach or the drumming frame), his hands empty, the drum there
    await p.evaluate(() => {
      window.__beat = () => {
        const a = __seen("father")[0], d = document.querySelector('[data-extra="drum"]');
        const img = a && a.querySelector("img");
        if (!img || !d || __flames().length !== 6) return null;
        const f = Math.round(-new DOMMatrixReadOnly(img.style.transform).m41 / a.offsetWidth);
        if (f !== 6 && f !== 9) return null;
        const r = a.getBoundingClientRect(), q = d.getBoundingClientRect();
        return Math.min(r.right, q.right) - Math.max(r.left, q.left);
      };
    });
    // the first sequence and the next: the sides the family comes from differ
    for (const pass of [1, 2]) {
      const { over } = await (await until(p, () => { const over = __beat(); return over === null ? null : { over }; }, null, 90000)).jsonValue();
      assert.ok(over >= 4, `sequence ${pass}: overlap ${over}`);
      if (pass === 1) await until(p, () => __seen("father").length === 0, null, 60000);
    }
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(5, EVE), timeout: 240000 });

  h.test("31 December, a phone: the sheet with the poem fades into the mother's hands", async (p) => {
    await p.evaluate(() => {
      new MutationObserver((_, o) => {
        const el = document.querySelector('[data-look="paper"]');
        if (!el) return;
        o.disconnect();
        requestAnimationFrame(() => { window.__first = +getComputedStyle(el).opacity; window.__paper = el; });
      }).observe(document.documentElement, { childList: true, subtree: true });
    });
    await until(p, () => window.__first !== undefined, null, 90000);
    assert.ok((await p.evaluate(() => window.__first)) < 0.5);
    await until(p, () => +getComputedStyle(__paper).opacity === 1, null, 4000);
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(5, EVE), timeout: 150000 });

  h.test("1 January, the morning: both parcels leave the table and the children hold toys", async (p) => {
    await install(p);
    await until(p, () => __count("[data-parcel]") === 2, null, 30000);
    await until(p, () => __count("[data-parcel]") === 0, null, 40000);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-look="toy"]').length >= 1, null, 20000);
  }, { mode: "window", cfg: cfg(6, { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("a phone: the table and the family apart", async (p) => {
    await install(p);
    await until(p, () => __flames() && __flames().length === 2, null, 40000);
    assert.ok(await p.evaluate(() => __seen("mother").length === 1));
    assert.deepEqual(await p.evaluate(() => __overlaps()), []);
  }, { mode: "window", viewport: { width: 390, height: 800 }, cfg: cfg(1, EVE), timeout: 90000 });

  h.test("rain: the family comes under umbrellas and puts them away at the table", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector('[data-sf-actor="mother"] [data-look="umbrella"]'), null, 30000);
    await until(p, () => { const u = document.querySelector('[data-sf-actor="mother"] [data-look="umbrella"]'); return u && u.style.visibility === "hidden"; }, null, 30000);
  }, { mode: "window", cfg: cfg(2, { condition: "rainy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("no cards: the same table along the bottom, lit, with the family apart beside it, kept into the next sequence", async (p) => {
    await install(p);
    await until(p, () => __flames() && __flames().length === 2 && __seen("mother").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => !!document.querySelector('[data-sf-actor="table"]')), true);
    assert.deepEqual(await p.evaluate(() => __overlaps()), []);
    // the table stays for the window: through the end of the sequence and
    // into the next it is the same, fully shown, its flames burning
    await p.evaluate(() => {
      const t = document.querySelector('[data-sf-actor="table"]');
      window.__dim = 1;
      const watch = () => { window.__dim = Math.min(__dim, t.isConnected ? +getComputedStyle(t).opacity : 0); requestAnimationFrame(watch); };
      window.__table = t;
      watch();
    });
    await until(p, () => __seen("mother").length === 0, null, 40000);
    await until(p, () => __seen("mother").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => document.querySelector('[data-sf-actor="table"]') === __table), true);
    assert.equal(await p.evaluate(() => __dim), 1);
    assert.ok((await p.evaluate(() => __flames().length)) >= 1);
  }, { mode: "window", cfg: cfg(1, EVE), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("one row of cards under the strip: one table only, along the bottom, its flames lit there with the family beside it", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__most = 0;
      const watch = () => { window.__most = Math.max(__most, document.querySelectorAll('[data-sf-decor="table"], [data-sf-actor="table"]').length); requestAnimationFrame(watch); };
      watch();
    });
    await until(p, () => __flames() && __flames().length === 3 && __seen("mother").length === 1, null, 60000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="table"]').length), 0);
    assert.equal(await p.evaluate(() => !!__box().closest('[data-sf-actor="table"]')), true);
    assert.deepEqual(await p.evaluate(() => __flames()), [3, 2, 4]);
    assert.equal(await p.evaluate(() => __most), 1);
    assert.deepEqual(await p.evaluate(() => __overlaps()), []);
  }, { mode: "window", cfg: cfg(2, EVE), query: { sections: "4", tiles: "1", cols: "1", stack: "0" }, timeout: 120000 });
});
