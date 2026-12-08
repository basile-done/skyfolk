// Midwinterhoornblazen on the mock dashboard: at dusk the horn taken up
// from the well, the water poured through it, the call over the well and
// the answer from the far farm; in the small hours the horn wetted and laid
// on the rim; by day the maker hollowing the trunk at the bench, and the
// afternoon's turn of the call; in the evening the walk home under the far
// farm's lit window, with one call and its answer; snow on the well
// and the farm, the far farm faint in fog, a phone, no cards, and the real
// date with the show switched on. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "midwinterhoorn-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 4, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("midwinterhoorn-nl").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  // the frame a decoration's picture shows: the newest box (a cross-fade puts the new one on top)
  window.__decoF = (id, sprite) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? __frameOf([...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url(sprite))) : null; };
  window.__calls = (id) => T.decor(id).reduce((n, b) => n + b.querySelectorAll("[data-call]").length, 0);
  window.__load = () => { const a = __seen("blazer")[0], b = a && a.querySelector('[data-look="load"] img'); return b ? __frameOf(b) : null; };
  window.__flying = (sprite) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(sprite));
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__watch = async (ms, id, sprite) => {
    const o = [];
    for (let t = 0; t < ms; t += 100) { const f = __decoF(id, sprite); if (f != null && o[o.length - 1] !== f) o.push(f); await __sleep(100); }
    return o;
  };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Midwinterhoornblazen", () => {
  h.test("dusk: the horn taken up from the well, poured through, blown over the well; the far farm's blower answers", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __decoF("put", "well") === 2 && __decoF("hoeve", "farm") === 4, null, 15000);
    await until(p, () => __decoF("put", "well") === 0 && __seen("blazer").length === 1, null, 30000);
    await until(p, () => __load() === 2 && __flying("drop"), null, 15000);
    await until(p, () => __load() === 3 && __calls("put") > 0, null, 15000);
    await until(p, () => __decoF("hoeve", "farm") === 5, null, 15000);
    await until(p, () => __calls("hoeve") > 0, null, 5000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("dusk, storm: one call and one answer, then the horn back on the shoulder", async (p) => {
    await install(p);
    await until(p, () => __load() === 3, null, 40000);
    const f = await p.evaluate(() => __watch(26000, "hoeve", "farm"));
    assert.deepEqual(f.filter((x) => x === 5 || x === 8).length, 1, JSON.stringify(f));
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("the small hours: the water poured through the horn, then the horn laid across the well's rim", async (p) => {
    await install(p);
    await until(p, () => __decoF("put", "well") === 0 && __seen("blazer").length === 1, null, 20000);
    await until(p, () => __flying("drop"), null, 20000);
    await until(p, () => __decoF("put", "well") === 2, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("hoeve").length), 0, "no far farm before daybreak");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("morning: the maker at the bench, the hollow begun in the split trunk", async (p) => {
    await install(p);
    await until(p, () => __decoF("bank", "bench") === 0, null, 15000);
    await until(p, () => __seen("maker").length === 1, null, 20000);
    await until(p, () => __decoF("bank", "bench") === 1, null, 25000);
    assert.equal(await p.evaluate(() => T.decor("put").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("afternoon: the hollow carried on from the morning's", async (p) => {
    await install(p);
    await until(p, () => __decoF("bank", "bench") === 1, null, 15000);
    await until(p, () => __decoF("bank", "bench") === 2, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("afternoon, the third pass: the horn blown once over the well, and answered", async (p) => {
    await install(p);
    await until(p, () => __seen("maker").length === 1, null, 20000);
    await until(p, () => __seen("blazer").length === 1, null, 60000);
    await until(p, () => __load() === 3 && __calls("put") > 0, null, 20000);
    await until(p, () => __decoF("hoeve", "farm") === 2 && __calls("hoeve") > 0, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "afternoon" }), timeout: 130000 });

  h.test("evening: the far farm's window lit with a steady glow, its blower out; the blower comes past the well with the horn on the shoulder, blows once and is answered", async (p) => {
    await install(p);
    await until(p, () => __decoF("hoeve", "farm") === 4 && __decoF("put", "well") === 0, null, 15000);
    assert.equal(await p.evaluate(() => { const g = T.decor("hoeve")[0].querySelector(".glow"); return g && getComputedStyle(g).animationName; }), "none");
    await until(p, () => __seen("blazer").length === 1 && __load() === 0, null, 20000);
    await until(p, () => __load() === 3 && __calls("put") > 0, null, 20000);
    await until(p, () => __decoF("hoeve", "farm") === 5 && __calls("hoeve") > 0, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("snow at dusk: snow on the well with the horn on it, and on the far farm", async (p) => {
    await install(p);
    await until(p, () => __decoF("put", "well") != null && __decoF("hoeve", "farm") != null, null, 15000);
    assert.deepEqual(await p.evaluate(() => [__decoF("put", "well"), __decoF("hoeve", "farm")]), [5, 10]);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "dusk", rising: false, temperature: -2 }), timeout: 60000 });

  h.test("fog at dusk: the far farm faint", async (p) => {
    await install(p);
    await until(p, () => __decoF("hoeve", "farm") != null, null, 15000);
    assert.equal(await p.evaluate(() => { const b = T.decor("hoeve")[0], img = [...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url("farm")); return +getComputedStyle(img.parentElement.parentElement).opacity; }), 0.5);
  }, { mode: "window", cfg: cfg({ condition: "fog", phase: "dusk", rising: false }), timeout: 60000 });

  h.test("a phone: the call over the well on one card", async (p) => {
    await install(p);
    await until(p, () => __seen("blazer").length === 1 && !!T.decor("put")[0], null, 30000);
    await until(p, () => __calls("put") > 0, null, 40000);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("no cards: the blower walks along the bottom with the horn; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen("blazer").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("put").length + T.decor("hoeve").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date, switched on: the first Sunday of Advent, 28 November 2027", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("blazer").length === 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-11-28", condition: "cloudy", phase: "dusk", rising: false } }, timeout: 60000 });

  h.test("the Monday after, 29 November 2027, plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "midwinterhoorn-nl") || document.querySelector('#skyfolk-show [data-sf-actor="blazer"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-11-29", condition: "cloudy", phase: "dusk", rising: false } }, timeout: 60000 });
});
