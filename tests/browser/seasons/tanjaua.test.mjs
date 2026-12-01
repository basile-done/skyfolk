// Tânjaua de pe Mara on the mock dashboard: the plough team and the furrow
// (Friday), the poles dressed (Saturday), the procession, the splash at the
// stream and the dance (the day), rain's empty pail, the storm's axe, the
// shoots and the poles carried home (Monday), the walk along the bottom
// without cards, and the real dates. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "tanjaua";
const SUNNY = { condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 18, ...wx } });
// Page helpers: the actors that can be seen (shown, on the screen); the
// frame a picture shows; the water's drops (particles in the stream's blue).
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 2 && r.bottom <= c.t + 8 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
  window.__drops = () => [...document.querySelectorAll("#skyfolk-show .pt")].filter((e) => /90, 169, 230/.test(e.style.background)).length;
  window.__stages = () => T.decor("pole").map((b) => __frame(b.querySelector("img"), 22));
});
const POLE_W = 22, FURROW_W = 24, FATA_W = 30;

describe("Tânjaua de pe Mara", () => {
  h.test("Friday: the plough team crosses the bottom, a furrow grows on a card, the ploughman walks the cards", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="team"]'), null, 15000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    await until(p, () => T.decor("furrow").length >= 1, null, 15000);
    await until(p, () => __seen("plugar").some(__onCard), null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", temperature: 14 }), timeout: 90000 });

  h.test("Saturday: the gate and the poles; a pole gains a stage as the passers go by", async (p) => {
    await install(p);
    await until(p, () => T.decor("pole").length >= 2 && T.decor("gate").length === 1, null, 15000);
    const first = await p.evaluate(() => __stages());
    assert.ok(new Set(first).size > 1, `never all alike at the start: ${first}`);
    await until(p, (s0) => { const s = __stages(); return s.length === s0.length && s.some((v, i) => v > s0[i]); }, first, 45000);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 90000 });

  h.test("the day: the pairs and the cart together on the cards, the stream, a splash from the pail, then a girl dancing", async (p) => {
    await install(p);
    await until(p, () => T.decor("stream").length === 1 && T.decor("gate").length === 1, null, 15000);
    await until(p, () => __seen("yoke").length >= 2 && __seen("cart").length >= 1, null, 30000);
    await until(p, () => __drops() > 0, null, 40000);
    await until(p, (w) => __seen("fata").some((a) => __onCard(a) && [7, 8].includes(__frame(a.querySelector("img.st"), w))), FATA_W, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 120000 });

  h.test("the day in rain: the pail stays empty (no drops thrown), the pairs still pull the cart", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length >= 1, null, 30000);
    const r = await p.evaluate(async () => {
      let drops = 0, man = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 30000) {
        drops = Math.max(drops, __drops());
        if (__seen("plugar").length) man++;
        await new Promise((res) => setTimeout(res, 100));
      }
      return { drops, man };
    });
    assert.equal(r.drops, 0);
    assert.ok(r.man > 0, "he stepped down to take the rain");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day in a storm: the axe stands by the gate", async (p) => {
    await install(p);
    await until(p, () => T.decor("axe").length === 1 && T.decor("gate").length === 1, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("Monday: shoots in the furrow; the poles are carried home one by one", async (p) => {
    await install(p);
    await until(p, () => T.decor("furrow").length >= 1 && T.decor("pole").length >= 1, null, 15000);
    assert.equal(await p.evaluate((w) => __frame(T.decor("furrow")[0].querySelector("img"), w), FURROW_W), 1, "small shoots");
    const n0 = await p.evaluate(() => T.decor("pole").length);
    await until(p, (n) => T.decor("pole").length < n, n0, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 90000 });

  h.test("no cards: the line strolls along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("yoke").length >= 1 && __seen("cart").length + __seen("fecior").length >= 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates (this show alone): 9 May 2027 plays the day", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("gate").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-09", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: 10 May 2027 plays the afterglow", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "after"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-10", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
