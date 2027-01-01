// Moșoaiele on the mock dashboard: the gate visit (the bow, the stamp, the
// singing, the loaf into the bag, the second gate), the walk over the cards,
// the mask at home by day, the weather, narrow cards and the walk along the
// bottom edge. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mosoaiele-ro";
const NIGHT = { condition: "clear-night", phase: "night", rising: false, temperature: 3 };
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-12-24", ...wx } });
// what can be seen now, and every note and ring mark that rises
const INIT = () => {
  window.__vis = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__mos = (v) => { const m = __vis("mosoi")[0]; return !!m && m.dataset.mos === v; };
  window.__cx = (a) => { const r = a.getBoundingClientRect(); return (r.left + r.right) / 2; };
  window.__made = [];
  new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) { const i = n.querySelector && n.querySelector("img"); if (i && !n.dataset.sfActor) window.__made.push({ url: i.src, t: performance.now() }); } })
    .observe(document, { subtree: true, childList: true });
};
// a phone on the home dashboard: one card across, wide enough for the boy masker
const PHONE = { width: 390, height: 844 };
const opts = (wx, extra = {}) => ({ mode: "window", cfg: cfg(wx), init: INIT, timeout: 150000, ...extra });
const made = (p, kind) => p.evaluate((k) => { const url = sfTest.season("mosoaiele-ro").internals.sprites()[k].url; return window.__made.filter((m) => m.url === url).length; }, kind);
const src = (p, name) => p.evaluate((n) => { const a = __vis(n)[0], S = sfTest.season("mosoaiele-ro").internals.sprites(), s = a && a.querySelector("img.st").src; return Object.keys(S).find((k) => S[k].url === s) || null; }, name);
const noUmbrella = async (p) => assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0, "no umbrella");

describe("Moșoaiele", () => {
  h.test("night: the stamp rings three times, the bow in the yard, the carollers sing, the loaf goes into the bag", async (p) => {
    await until(p, () => __mos("stamp"), null, 60000);
    assert.equal(await p.evaluate(() => T.decor("mosoaiele-gate").length), 1);
    assert.ok((await made(p, "ring")) >= 3, "a triple mark");
    await until(p, () => __mos("bow"), null, 30000);
    assert.equal(await p.evaluate(() => __vis("host").length), 1, "a householder");
    assert.equal(await p.evaluate(() => __vis("caroller").length), 4);
    const dx = await p.evaluate(() => Math.min(...__vis("caroller").map((c) => __cx(__vis("mosoi")[0]) - __cx(c))));
    assert.ok(dx > 20, "the carollers still wait at the gate");
    await noUmbrella(p);
    await until(p, () => __mos("lift"), null, 20000);
    const notes = await made(p, "note");
    await until(p, () => __vis("caroller").every((c) => __cx(c) > __cx(__vis("mosoi")[0])), null, 30000);
    await until(p, (n) => { const url = sfTest.season("mosoaiele-ro").internals.sprites().note.url; return window.__made.filter((m) => m.url === url).length > n + 3; }, notes, 20000);
    await until(p, () => !!document.querySelector('[data-sf-actor="host"][data-mos="gave"]'), null, 20000);
    await until(p, () => !!document.querySelector('[data-sf-actor="caroller"][data-mos-bag="1"]'), null, 20000);
    await until(p, () => !document.querySelector('[data-look="gift"]:not([data-sf-leaving])'), null, 10000);
  }, opts(NIGHT));

  h.test("night, third sequence: the second gate, a deeper bow, a cap off, a mother and a daughter", async (p) => {
    await until(p, () => __mos("deep"), null, 120000);
    assert.equal(await p.evaluate(() => __vis("host").length), 2);
    const off = await p.evaluate(() => __vis("caroller").some((c) => { const i = c.querySelector("img.st"), m = new DOMMatrixReadOnly(getComputedStyle(i).transform); return Math.round(-m.m41 / c.offsetWidth) === 6; }));
    assert.ok(off, "one caroller holds his cap");
  }, opts(NIGHT, { timeout: 180000 }));

  h.test("dusk: the masker walks ahead of four carollers, a boy masker behind him on wide cards", async (p) => {
    await until(p, () => __vis("mosoi").length && __vis("caroller").length === 4, null, 45000);
    const r = await p.evaluate(() => ({ m: __cx(__vis("mosoi")[0]), c: Math.max(...__vis("caroller").map(__cx)), boy: __vis("boy").map(__cx), h: __vis("boy").map((b) => b.offsetHeight / __vis("mosoi")[0].offsetHeight) }));
    assert.ok(r.m - r.c > 60, "six steps ahead");
    assert.equal(r.boy.length, 1);
    assert.ok(r.boy[0] < r.m && r.boy[0] > r.c);
    assert.ok(r.h[0] < 0.65, "half his size");
  }, opts({ condition: "partlycloudy", phase: "dusk", rising: false, temperature: 3 }, { viewport: PHONE, query: { demo: "home" } }));

  h.test("morning: the lad ties the paper flower on the mask", async (p) => {
    await until(p, () => { const a = __vis("lad")[0]; return !!a && a.dataset.mos === "3"; }, null, 45000);
  }, opts({ condition: "sunny", phase: "morning", rising: true, temperature: 3 }));

  h.test("afternoon, second sequence: the hen runs at the stamp and the mask is lifted to his face", async (p) => {
    await until(p, () => { const a = __vis("lad")[0]; return !!a && a.dataset.mos === "stamp"; }, null, 90000);
    assert.equal(await p.evaluate(() => __vis("hen").length), 1);
    await until(p, () => { const a = __vis("lad")[0]; return !!a && a.dataset.mos === "face"; }, null, 30000);
  }, opts({ condition: "sunny", phase: "afternoon", rising: false, temperature: 3 }));

  h.test("small hours: the mask and the bells on their nails, a hen on the step", async (p) => {
    await until(p, () => __vis("hen").length === 1 && T.decor("mosoaiele-house").length === 1, null, 45000);
    assert.equal(await p.evaluate(() => __vis("mosoi").length), 0);
  }, opts({ ...NIGHT, rising: true }));

  h.test("snow: it lies on the fur and is gone at the stamp", async (p) => {
    await until(p, () => !!document.querySelector('[data-sf-actor="mosoi"] [data-look="snow"]'), null, 45000);
    await until(p, () => __mos("stamp"), null, 60000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-actor="mosoi"] [data-look="snow"]:not([data-sf-leaving])').length), 0);
    assert.ok((await made(p, "clump")) >= 10);
  }, opts({ condition: "snowy", phase: "night", rising: false, temperature: -3 }));

  h.test("rain: dark wet fur with drooping flowers, hoods up, no umbrella", async (p) => {
    await until(p, () => __mos("stamp"), null, 60000);
    assert.match(await src(p, "mosoi"), /^maskerWet/);
    assert.match(await src(p, "caroller"), /^lad\dh/);
    await noUmbrella(p);
  }, opts({ condition: "rainy", phase: "night", rising: false, temperature: 4 }));

  h.test("fog, second sequence: the whole figure comes out pale", async (p) => {
    // past the gate visit, the walk: horns and coat alike are pale at first
    await until(p, () => __mos("stamp"), null, 60000);
    await until(p, () => {
      const a = document.querySelector('#skyfolk-show [data-sf-actor="mosoi"]');
      const o = a ? +getComputedStyle(a).opacity : 0;
      return !T.decor("mosoaiele-gate").length && o > 0.4 && o < 0.7;
    }, null, 90000);
    await until(p, () => __vis("mosoi").some((a) => +getComputedStyle(a).opacity > 0.95), null, 30000);
  }, opts({ condition: "fog", phase: "night", rising: false, temperature: 3 }, { viewport: PHONE, query: { demo: "home" }, timeout: 180000 }));

  h.test("narrow cards: the masker and the householder at the gate", async (p) => {
    await until(p, () => __mos("bow"), null, 60000);
    const r = await p.evaluate(() => { const m = __vis("mosoi")[0], c = T.decor("mosoaiele-gate")[0].getBoundingClientRect(); return { card: c.width, host: __vis("host").length, near: __vis("caroller").filter((a) => __cx(a) > c.left && __cx(a) < c.right && Math.abs(a.getBoundingClientRect().bottom - m.getBoundingClientRect().bottom) < 6).length }; });
    assert.ok(r.card >= 170 && r.card < 260, `${r.card}`);
    assert.equal(r.host, 1);
    assert.equal(r.near, 0, "the carollers are on another card");
  }, opts(NIGHT, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } }));

  h.test("a phone with no wide card: the walk along the bottom edge, stamp and bow", async (p) => {
    await until(p, () => __mos("stamp"), null, 60000);
    const r = await p.evaluate(() => { const m = __vis("mosoi")[0]; return { bottom: m.getBoundingClientRect().bottom, c: Math.max(...__vis("caroller").map(__cx)), m: __cx(m) }; });
    assert.ok(r.bottom > 844 - 10);
    assert.ok(r.m - r.c > 60);
    await until(p, () => __mos("bow"), null, 20000);
  }, opts(NIGHT, { viewport: { width: 390, height: 844 }, query: { cols: "4", stack: "0" } }));
});
