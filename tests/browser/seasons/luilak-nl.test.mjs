// Luilak on the mock dashboard: at dawn the children bang under the
// shuttered house until it opens, then it shuts again; in the small hours
// the lamp comes on before the window opens, and the cyclist rides by with
// a lamp; the quiet afternoon and evening make no mark at all; umbrellas on
// the children in rain and none at the window; no cyclist in a storm; a
// phone (one house, no horn); no cards (the bottom edge, the din still
// drawn); the real date. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "luilak-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 12, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("luilak-nl").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  const url = () => I.sprites().huis.url;
  // each house's { state, lit } (the newest box of each: a cross-fade puts the new one on top)
  window.__houses = () => [...document.querySelectorAll('[data-sf-decor="luilak-huis"]')].map((g) => {
    const imgs = [...g.querySelectorAll("img")].filter((i) => i.getAttribute("src") === url()), f = __frameOf(imgs[imgs.length - 1]);
    return f == null ? null : { state: Math.floor(f / 8), lit: Math.floor(f / 2) % 2 };
  }).filter(Boolean);
  window.__marks = () => document.querySelectorAll("#skyfolk-show .lk-din, #skyfolk-show .lk-tik").length;
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__watch = async (ms, f) => { const o = []; for (let t = 0; t < ms; t += 100) { o.push(f()); await __sleep(100); } return o; };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Luilak", () => {
  h.test("dawn: pan and lids bang under the shuttered house, marks fly, the window opens, and it is shut again at the end", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __houses().length >= 1 && __houses().every((x) => x.state === 0), null, 15000);
    await until(p, () => __seen("pan").length === 1 && __seen("lids").length === 1, null, 25000);
    await until(p, () => __marks() > 0, null, 20000);
    await until(p, () => __houses().some((x) => x.lit === 1), null, 25000);
    await until(p, () => __houses().some((x) => [1, 2, 3, 4, 5, 6, 7, 8, 10].includes(x.state)), null, 15000);
    await until(p, () => __houses().every((x) => x.state === 0 && x.lit === 0), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("the small hours: the lamp comes on before the window opens; then the cyclist rides by with a lamp", async (p) => {
    await install(p);
    const seq = await p.evaluate(async () => {
      const o = [];
      for (let t = 0; t < 40000; t += 100) {
        for (const x of __houses()) { if (x.lit && !o.includes("lit")) o.push("lit"); if ([1, 2, 3, 4, 5, 6, 7, 8, 10].includes(x.state) && !o.includes("open")) o.push("open"); }
        if (o.includes("open")) break;
        await __sleep(100);
      }
      return o;
    });
    assert.deepEqual(seq, ["lit", "open"]);
    await until(p, () => { const a = document.querySelector('#skyfolk-show [data-sf-actor="cyclist"]'); return !!a && "sfFixed" in a.dataset && !!a.querySelector(".glow"); }, null, 50000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  for (const [label, wx] of [["afternoon", { condition: "sunny", phase: "afternoon", rising: false }], ["evening", { condition: "clear-night", phase: "night", rising: false }]]) {
    h.test(`${label}: the quiet street, the children going home, no mark of noise anywhere`, async (p) => {
      await install(p);
      await until(p, () => __seen("pan").length === 1, null, 25000);
      const marks = await p.evaluate(() => __watch(18000, () => __marks()));
      assert.equal(Math.max(...marks), 0);
      assert.ok(await p.evaluate(() => __houses().length >= 1));
    }, { mode: "window", cfg: cfg(wx), timeout: 90000 });
  }

  h.test("rain at dawn: umbrellas on the children, none at the window", async (p) => {
    await install(p);
    await until(p, () => __seen("pan").length === 1 && !!__seen("pan")[0].querySelector('[data-look="umbrella"]'), null, 25000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="luilak-huis"] [data-look="umbrella"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dawn", rising: true }), timeout: 60000 });

  h.test("a storm at dawn: one hurried clash, never a cyclist", async (p) => {
    await install(p);
    await until(p, () => __seen("pan").length === 1, null, 25000);
    const bikes = await p.evaluate(() => __watch(20000, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="cyclist"]').length));
    assert.equal(Math.max(...bikes), 0);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("a phone at dawn: one house, two children, no horn; the din drawn", async (p) => {
    await install(p);
    await until(p, () => __houses().length === 1 && __seen("pan").length === 1, null, 25000);
    await until(p, () => __marks() > 0, null, 25000);
    const horns = await p.evaluate(() => __watch(8000, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="horn"]').length + (document.querySelectorAll('[data-sf-decor="luilak-huis"]').length > 1 ? 10 : 0)));
    assert.equal(Math.max(...horns), 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("no cards: the children on the bottom edge, the din still drawn", async (p) => {
    await install(p);
    await until(p, () => { const a = __seen("pan")[0]; return !!a && "sfFixed" in a.dataset; }, null, 25000);
    await until(p, () => __marks() > 0, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real date, switched on: the Saturday before Pentecost, 15 May 2027", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("pan").length === 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-05-15", condition: "sunny", phase: "dawn", rising: true } }, timeout: 60000 });

  h.test("Pentecost Sunday, 16 May 2027, plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "luilak-nl") || document.querySelector('#skyfolk-show [data-sf-actor="pan"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-05-16", condition: "sunny", phase: "dawn", rising: true } }, timeout: 60000 });
});
