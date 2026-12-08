// Espírito Santo on the mock dashboard: the império dressed day by day (the
// flag hung on Friday, the flowers on Saturday, the door opened on Sunday),
// the foliões with the young cattle behind them in the lead-up and with the
// flag at their head on the feast morning, the round loaves handed out at a
// house door in the lead-up evening, the long table laid and the guests
// sitting down on Sunday, the strangers at Monday's second sitting, the
// guests sent home with a loaf at dusk, the lit império at night, the
// awning in the rain, a phone, no cards, and the real dates with the show
// switched on. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "espirito-santo-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-02-01", temperature: 16, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("espirito-santo-pt").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  // the frame a decoration's picture shows: the newest box (a cross-fade puts the new one on top)
  window.__decoF = (id, sprite) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? __frameOf([...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url(sprite))) : null; };
  window.__inDeco = (id, sprite) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? [...b.querySelectorAll("img")].filter((i) => i.getAttribute("src") === __url(sprite)).length : 0; };
  window.__flying = (sprite) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(sprite));
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__watch = async (ms, id, sprite) => {
    const frames = [];
    for (let t = 0; t < ms; t += 100) { const f = __decoF(id, sprite); if (f != null && frames[frames.length - 1] !== f) frames.push(f); await __sleep(100); }
    return frames;
  };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};
const opts = (c, more = {}) => ({ mode: "window", cfg: c, timeout: 90000, ...more });

describe("Espírito Santo", () => {
  h.test("Friday's small hours: the member hangs the red flag at the império's window", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    // frames 4 and 5: the same, lit (it is night)
    await until(p, () => __decoF("imperio", "imperio") === 4, null, 15000);
    await until(p, () => __seen("irmao").length === 1, null, 20000);
    await until(p, () => __decoF("imperio", "imperio") === 5, null, 30000);
  }, opts(cfg("lead", { condition: "clear-night", phase: "night", rising: true })));

  h.test("Saturday's dawn: the flowers about the door", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 1]);
    await until(p, () => __decoF("imperio", "imperio") === 1, null, 15000);
    await until(p, () => __decoF("imperio", "imperio") === 2, null, 30000);
  }, opts(cfg("lead:1", { condition: "sunny", phase: "dawn", rising: true })));

  h.test("the lead-up morning: the three foliões play over the cards, two young cattle behind them", async (p) => {
    await install(p);
    await until(p, () => ["caixa", "pratos", "pandeiro"].every((k) => __seen(k).length === 1) && __seen("bezerro").length === 2, null, 30000);
    assert.equal(await p.evaluate(() => __seen("bandeira").length), 0, "no flag carried with the cattle");
  }, opts(cfg("lead", { condition: "sunny", phase: "morning", rising: true })));

  h.test("the lead-up evening: the door opens and each neighbour is handed a round loaf", async (p) => {
    await install(p);
    await until(p, () => __decoF("casa", "casaLit") === 0, null, 15000);
    await until(p, () => __decoF("casa", "casaLit") === 3 && __flying("pao"), null, 30000);
    await until(p, () => __seen().some((a) => ["homem", "mulher"].includes(a.dataset.sfActor) && __frameOf(a.querySelector("img.st")) >= 8), null, 15000);
  }, opts(cfg("lead", { condition: "partlycloudy", phase: "dusk" })));

  h.test("Sunday's dawn: the door opened", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __decoF("imperio", "imperio") === 2, null, 15000);
    await until(p, () => __decoF("imperio", "imperio") === 3, null, 30000);
  }, opts(cfg("day", { condition: "sunny", phase: "dawn", rising: true })));

  h.test("Sunday morning: the flag on its pole at the head of the foliões", async (p) => {
    await install(p);
    await until(p, () => __seen("bandeira").length === 1 && __seen("caixa").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("bezerro").length), 0);
    assert.equal(await p.evaluate(() => __decoF("imperio", "imperio")), 3, "the império open");
  }, opts(cfg("day", { condition: "sunny", phase: "morning", rising: true })));

  h.test("Sunday afternoon: the table laid with loaves and soup, three guests sit down and the bowls are emptied", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("mesa")[0] && __seen("irmao").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __inDeco("mesa", "tigela")), 0, "a bare table first");
    await until(p, () => __inDeco("mesa", "tigela") === 3 && __inDeco("mesa", "pao") === 3, null, 30000);
    await until(p, () => ["homem", "mulher", "forasteiro"].every((k) => __inDeco("mesa", `${k}Sentado`) === 1), null, 30000);
    await until(p, () => { const bs = T.decor("mesa"), b = bs[bs.length - 1]; return [...b.querySelectorAll("img")].filter((i) => i.getAttribute("src") === __url("tigela")).every((i) => __frameOf(i) === 1); }, null, 20000);
  }, opts(cfg("day", { condition: "sunny", phase: "afternoon" })));

  h.test("Monday afternoon: the first guests rise and go, strangers sit down at the table laid again", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 1]);
    await until(p, () => __inDeco("mesa", "homemSentado") === 1, null, 15000);
    await until(p, () => __inDeco("mesa", "forasteiraSentado") === 1 && __inDeco("mesa", "forasteiroSentado") === 1, null, 60000);
  }, opts(cfg("day:1", { condition: "partlycloudy", phase: "afternoon" }), { timeout: 120000 }));

  h.test("dusk: each guest rises and is handed a loaf to take home", async (p) => {
    await install(p);
    await until(p, () => __inDeco("mesa", "forasteiroSentado") === 1, null, 15000);
    await until(p, () => __flying("pao") && __seen("forasteiro").length === 1, null, 30000);
    await until(p, () => __seen("forasteiro").some((a) => __frameOf(a.querySelector("img.st")) >= 8), null, 10000);
  }, opts(cfg("day", { condition: "sunny", phase: "dusk" })));

  h.test("the evening: the império lit and open with a steady glow, the foliões at its steps", async (p) => {
    await install(p);
    await until(p, () => __decoF("imperio", "imperio") === 7, null, 15000);
    assert.equal(await p.evaluate(() => { const g = T.decor("imperio")[0].querySelector(".glow"); return g && getComputedStyle(g).animationName; }), "none");
    await until(p, () => __seen("pandeiro").length === 1, null, 30000);
  }, opts(cfg("day", { condition: "clear-night", phase: "night", rising: false })));

  h.test("rain: the awning over the table, the member under an umbrella", async (p) => {
    await install(p);
    await until(p, () => __inDeco("mesa", "toldo") === 1, null, 15000);
    await until(p, () => __seen("irmao").some((a) => a.querySelector('[data-look="umbrella"]')), null, 20000);
  }, opts(cfg("day", { condition: "rainy", phase: "afternoon" })));

  h.test("a phone: the table on one card", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("mesa")[0] && __seen("irmao").length === 1, null, 30000);
  }, opts(cfg("day", { condition: "sunny", phase: "afternoon" }), { viewport: PHONE }));

  h.test("no cards: the foliões walk along the bottom; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen("caixa").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => !!T.decor("imperio")[0] || !!T.decor("mesa")[0]), false);
  }, opts(cfg("day", { condition: "sunny", phase: "afternoon" }), { query: { tiles: "0", stack: "0" }, timeout: 60000 }));

  h.test("on its real dates, switched on: Friday 14 May 2027 is the first day of the lead-up", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
  }, opts({ ...ON, preview: { date: "2027-05-14", condition: "cloudy", phase: "afternoon" } }, { timeout: 60000 }));

  h.test("Pentecost Monday 2027 is the show's second day", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 1]);
    await until(p, () => __seen("irmao").length === 1, null, 30000);
  }, opts({ ...ON, preview: { date: "2027-05-17", condition: "cloudy", phase: "afternoon" } }, { timeout: 60000 }));

  h.test("18 May 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "espirito-santo-pt") || document.querySelector('#skyfolk-show [data-sf-actor="caixa"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, opts({ ...ON, preview: { date: "2027-05-18", condition: "cloudy", phase: "afternoon" } }, { timeout: 60000 }));
});
