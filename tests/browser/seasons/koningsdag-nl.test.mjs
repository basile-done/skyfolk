// Koningsdag on the mock dashboard: the eve (a quiet street in its small
// hours, spots claimed with tape and chalk, the chalk washed away in rain, the
// blanket down at dusk with a chair and a lamp) and the day (the neighbour
// dozing by the night market, blankets of toys with a seller at each, a trade
// into the tin, the flag running up the house at dawn, koekhappen, packing up
// at dusk, the walk home; tarpaulin in rain, no coin in a storm, bricks in the
// wind), no cards, and the real dates. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "koningsdag-nl";
const cfg = (pv, wx = {}) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2027-01-10", condition: "sunny", phase: "morning", temperature: 15, ...wx } });
const opt = (pv, wx) => ({ mode: "window", cfg: cfg(pv, wx), timeout: 90000 });
// helpers in the page: actors seen on a card top (shown), the frame a
// frameHtml box shows
const install = async (p) => { await until(p, () => T.stage(), null, 10000); await p.evaluate(() => {
  window.__on = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    if (+getComputedStyle(a).opacity < 0.5) return false;
    const r = T.rect(a);
    return T.cards().some((c) => r.b >= c.t - 4 && r.b <= c.t + 6 && r.x >= c.l && r.x <= c.r);
  });
  window.__frame = (box) => { const img = box && box.querySelector("img"); return img ? Math.abs(Math.round(new DOMMatrixReadOnly(img.style.transform).m41 / box.offsetWidth)) : -1; };
  window.__kdn = (id, sel) => T.decor(id).reduce((n, b) => n + b.querySelectorAll(sel).length, 0);
}); };
// Watch for ms: fn() true at any frame → true.
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);
const SELLERS = ["seller", "seller2", "seller3", "buyer2", "neighbour"];

describe("Koningsdag", () => {
  h.test("the day, morning: blankets of toys and the house; the girl and the boy on the cards; a toy is sold and a coin lands in the tin", async (p) => {
    await install(p);
    await until(p, () => T.decor("stalls").length >= 1 && T.decor("house").length === 1, null, 15000);
    await until(p, () => __on("seller").length && __on("buyer").length, null, 30000);
    const toys0 = await p.evaluate(() => __kdn("stalls", '[data-k="toy"]'));
    await until(p, (n) => __kdn("stalls", '[data-k="toy"]') < n, toys0, 40000);
    await until(p, () => T.decor("stalls").some((b) => +(b.querySelector('[data-k="tin"]') || { dataset: {} }).dataset.f > 0), null, 15000);
  }, opt(`${ID}:day`));

  h.test("the day, dawn: the flag runs up from the pole's foot and stays in the house's box", async (p) => {
    const r = await until(p, () => {
      const b = T.decor("house")[0], f = b && b.querySelector('[data-k="flag"] > div');
      const a = f && f.getAnimations()[0];
      return a && /translate/.test(JSON.stringify(a.effect.getKeyframes()[0])) && (() => { const q = b.getBoundingClientRect(), w = f.getBoundingClientRect(); return { in: w.left >= q.left - 1 && w.right <= q.right + 1 && w.top >= q.top - 1 && w.bottom <= q.bottom + 1 }; })();
    }, null, 15000).then((x) => x.jsonValue());
    assert.ok(r.in, JSON.stringify(r));
  }, opt(`${ID}:day`, { phase: "dawn" }));

  h.test("the day, afternoon: the koekhappen line; a slice is bitten; a seller at every blanket", async (p) => {
    await until(p, () => T.decor("koek").length === 1, null, 15000);
    await until(p, (names) => T.decor("stalls").length >= 2 && T.decor("stalls").every((b) => {
      const r = b.getBoundingClientRect();
      return [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].some((a) => {
        const q = a.getBoundingClientRect(), x = (q.left + q.right) / 2;
        return names.includes(a.dataset.sfActor) && +getComputedStyle(a).opacity > 0.5 && x >= r.left && x <= r.right && q.bottom >= r.top && q.bottom <= r.bottom + 6;
      });
    }), SELLERS, 30000);
    await until(p, () => +T.decor("koek")[0].dataset.bitten >= 1, null, 60000);
  }, opt(`${ID}:day`, { phase: "afternoon" }));

  h.test("the day, dusk: a blanket is rolled up and gone; the girl carries it", async (p) => {
    await until(p, () => T.decor("stalls").length >= 1, null, 15000);
    const n = await p.evaluate(() => T.decor("stalls").length);
    await until(p, (k) => T.decor("stalls").length < k, n, 40000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="seller"] [data-look="rolled"]'), null, 10000);
  }, opt(`${ID}:day`, { condition: "clear-night", phase: "dusk" }));

  h.test("the day, evening: no blankets, a lamp's glow, only the people (nothing in the sky)", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="seller"]'), null, 20000);
    await until(p, () => document.querySelector("#skyfolk-show .glow"), null, 5000);
    assert.equal(await ever(p, () => T.decor("stalls").length > 0 || [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].some((a) => !["seller", "buyer", "buyer2", "neighbour", "toy", "coin", "tompouce"].includes(a.dataset.sfActor)), 5000), false);
  }, opt(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("the day, rain: the tarpaulin over the toys, the boy's umbrella, the flag hangs limp", async (p) => {
    await install(p);
    await until(p, () => T.decor("stalls").length >= 1 && T.decor("house").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => T.decor("stalls").every((b) => [3, 5].includes(__frame(b.querySelector('[data-k="blanket"]'))))));
    assert.equal(await p.evaluate(() => __frame(T.decor("house")[0].querySelector('[data-k="flag"] > div'))), 0);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="buyer"] [data-look="umbrella"]'), null, 20000);
  }, opt(`${ID}:day`, { condition: "rainy" }));

  h.test("the day, storm: no coin is ever thrown", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="buyer"]'), null, 20000);
    assert.equal(await ever(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="coin"]'), 12000), false);
  }, opt(`${ID}:day`, { condition: "lightning-rainy" }));

  h.test("the day, wind: bricks on the blankets", async (p) => {
    await until(p, () => T.decor("stalls").length >= 1 && T.decor("stalls").every((b) => b.querySelector('[data-k="brick"]')), null, 15000);
  }, opt(`${ID}:day`, { condition: "windy" }));

  h.test("the eve, morning: spots claimed with tape; the neighbour on the cards", async (p) => {
    await until(p, () => T.decor("claims").length >= 1, null, 15000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="neighbour"]'), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("stalls").length), 0);
  }, opt(`${ID}:lead`));

  h.test("the eve, rain: the chalk is washed away, the tape holds", async (p) => {
    await install(p);
    await until(p, () => __kdn("claims", '[data-k="claim"]') >= 1, null, 15000);
    await until(p, () => __kdn("claims", '[data-k="chalk"]') === 0, null, 20000);
    assert.ok(await p.evaluate(() => __kdn("claims", '[data-k="claim"]') >= 1));
  }, opt(`${ID}:lead`, { condition: "rainy", phase: "afternoon" }));

  h.test("the eve, dusk: the blanket goes down with the chair and the lamp", async (p) => {
    await until(p, () => T.decor("stalls").length === 1 && T.decor("guard").length === 1, null, 40000);
  }, opt(`${ID}:lead`, { condition: "clear-night", phase: "dusk" }));

  h.test("the eve, small hours (before its dawn): a quiet street, nothing claimed, no blanket; the neighbour passes with her lamp", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="neighbour"] [data-look="lamp"]'), null, 20000);
    assert.equal(await ever(p, () => T.decor("claims").length + T.decor("stalls").length + T.decor("guard").length > 0, 8000), false);
  }, opt(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: true }));

  h.test("the day, small hours: the night market; the neighbour dozes on the chair by the blanket and a Z rises", async (p) => {
    await until(p, () => T.decor("stalls").length >= 1 && T.decor("guard").length === 1, null, 15000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="neighbour"] .zed'), null, 30000);
  }, opt(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }));

  h.test("no cards: the girl with her rolled blanket and the boy with a toy stroll the bottom edge; no blankets", async (p) => {
    const s = await until(p, () => {
      const a = document.querySelector('#skyfolk-show [data-sf-actor="seller"]'), b = document.querySelector('#skyfolk-show [data-sf-actor="buyer"]');
      return a && b && +getComputedStyle(a).opacity > 0.5 && { fixed: "sfFixed" in a.dataset, bottom: a.getBoundingClientRect().bottom, rolled: !!a.querySelector('[data-look="rolled"]'), toy: !!b.querySelector('[data-look="toy"]') };
    }, null, 20000).then((x) => x.jsonValue());
    assert.ok(s.fixed && s.rolled && s.toy && s.bottom > 760, JSON.stringify(s));
    assert.equal(await p.evaluate(() => T.decor("stalls").length), 0);
  }, { ...opt(`${ID}:day`), query: { tiles: "0", stack: "0" } });

  h.test("on its real dates (this show alone): 26 April 2027 the eve, 27 April the day", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-04-26", condition: "sunny", phase: "morning" } }, timeout: 60000 });

  h.test("on its real dates: 26 April 2031 is the day (the 27th is a Sunday)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2031-04-26", condition: "sunny", phase: "morning" } }, timeout: 60000 });

  h.test("on its real dates: nothing on 28 April 2027", async (p) => {
    assert.equal(await ever(p, () => !!T.stage() || !!sfTest.SHOW.run, 6000), false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-04-28", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
