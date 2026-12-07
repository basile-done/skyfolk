// Santo Amaro on the mock dashboard: the lapinha taken down in the morning
// (the oranges fly into the box, the stand ends bare and the box shut), the
// visit in the afternoon (the neighbour with the broom, the cupboard opened,
// the broas going one by one), the last broa and the tipped tin at dusk, the
// broom leaned by the shut doors in the evening, the umbrella in the rain,
// the window lit at night and misted in snow, a phone, no cards, and the real date with the
// show switched on. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "santo-amaro-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 15, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("santo-amaro-pt").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  // the frame shown by a decoration's picture: the newest box (a cross-fade puts the new one on top)
  window.__decoF = (id, sprite) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? __frameOf([...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url(sprite))) : null; };
  window.__flying = (sprite) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(sprite));
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // sample for ms: the frames a decoration shows, and the props seen in flight
  window.__watch = async (ms, id, sprite, props = []) => {
    const o = { frames: [], props: [] };
    for (let t = 0; t < ms; t += 100) {
      const f = __decoF(id, sprite);
      if (f != null && o.frames[o.frames.length - 1] !== f) o.frames.push(f);
      for (const k of props) if (!o.props.includes(k) && __flying(k)) o.props.push(k);
      await __sleep(100);
    }
    return o;
  };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Santo Amaro", () => {
  h.test("morning: the host brings the box, the oranges, the wheat and the greenery fly into it, the stand ends bare and the box shut", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __decoF("lapinha", "lapinha") === 0, null, 15000);
    const r = await p.evaluate(() => __watch(30000, "lapinha", "lapinha", ["laranja", "pires", "rama"]));
    assert.deepEqual(r.frames.slice(0, 5), [0, 1, 2, 3, 4]);
    assert.deepEqual(r.props, ["laranja", "pires", "rama"]);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("morning on ice: the host slips with the box on her way to the stand", async (p) => {
    await install(p);
    await until(p, () => __seen("dona").some((a) => __frameOf(a.querySelector("img.st")) === sfTest.season("santo-amaro-pt").internals.DF.slip), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true, temperature: -3 }), timeout: 90000 });

  h.test("afternoon: the neighbour with the broom knocks, the cupboard opens and the broas go one by one, then the cake; the doors shut", async (p) => {
    await install(p);
    await until(p, () => __decoF("armario", "armario") === 0 && __seen("dona").length === 1, null, 20000);
    const r = await p.evaluate(() => __watch(30000, "armario", "armario", ["broa", "fatia"]));
    assert.deepEqual(r.frames.slice(0, 6), [0, 1, 2, 3, 4, 0]);
    assert.deepEqual(r.props, ["broa", "fatia"]);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("afternoon, storm: a short visit, one broa and no cake", async (p) => {
    await install(p);
    await until(p, () => __decoF("armario", "armario") === 0 && __seen("dona").length === 1, null, 20000);
    const r = await p.evaluate(() => __watch(22000, "armario", "armario", ["broa", "fatia"]));
    assert.deepEqual(r.frames.slice(0, 4), [0, 1, 2, 0]);
    assert.deepEqual(r.props, ["broa"]);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("dusk: the last broa, then the tin tipped over and empty", async (p) => {
    await install(p);
    await until(p, () => __seen("vizinho").length === 1, null, 20000);
    await until(p, () => __decoF("armario", "armario") === 4, null, 20000);
    await until(p, () => __decoF("armario", "armario") === 5, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("evening: the window lit with a steady glow; the doors close, the broom leans by them and the neighbour goes without it", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("armario")[0], null, 15000);
    assert.equal(await p.evaluate(() => { const g = T.decor("armario")[0].querySelector(".glow"); return g && getComputedStyle(g).animationName; }), "none");
    await until(p, () => [6, 7].includes(__decoF("armario", "armario")), null, 40000);
    await until(p, () => __seen("vizinho").some((a) => a.querySelector("img.st").getAttribute("src") === __url("vizinhoLivre")), null, 5000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("snow by day: the window beside the cupboard misted, not lit", async (p) => {
    await install(p);
    await until(p, () => __decoF("armario", "janela") != null, null, 15000);
    assert.equal(await p.evaluate(() => __decoF("armario", "janela")), 2);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "afternoon" }), timeout: 60000 });

  h.test("snow in the evening: the window misted and lit; with the broom set down the snow on the neighbour follows the sheet without it", async (p) => {
    await install(p);
    await until(p, () => __decoF("armario", "janela") != null, null, 15000);
    assert.equal(await p.evaluate(() => __decoF("armario", "janela")), 3);
    await until(p, () => __seen("vizinho").some((a) => a.querySelector("img.st").getAttribute("src") === __url("vizinhoLivre")), null, 45000);
    assert.equal(await p.evaluate(() => {
      const a = __seen("vizinho").find((q) => q.querySelector("img.st").getAttribute("src") === __url("vizinhoLivre")), snow = a && a.querySelector('[data-look="snow"]');
      return snow && snow.getAttribute("src") === __url("vizinhoLivreSnow");
    }), true);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "night", rising: false }), timeout: 90000 });

  h.test("rain: the neighbour comes under an umbrella, the broom still in hand", async (p) => {
    await install(p);
    await until(p, () => __seen("vizinho").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    assert.equal(await p.evaluate(() => __seen("vizinho")[0].querySelector("img.st").getAttribute("src") === __url("vizinho")), true);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the small hours: the host looks in on the full cupboard; the stand still dressed", async (p) => {
    await install(p);
    await until(p, () => __decoF("armario", "armario") === 1 && __seen("dona").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("lapinha").length > 0), true, "the stand beside the cupboard on the desktop");
    assert.equal(await p.evaluate(() => __decoF("lapinha", "lapinha")), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("a phone: the visit plays on one card", async (p) => {
    await install(p);
    await until(p, () => __seen("vizinho").length === 1 && !!T.decor("armario")[0], null, 30000);
    await until(p, () => [1, 2, 3, 4].includes(__decoF("armario", "armario")), null, 30000);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("no cards: the neighbour strolls along the bottom with the broom; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen("vizinho").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => !!T.decor("armario")[0] || !!T.decor("lapinha")[0]), false);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date, switched on: 15 January 2027", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("dona").length === 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-01-15", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("16 January 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "santo-amaro-pt") || document.querySelector('#skyfolk-show [data-sf-actor="vizinho"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-01-16", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
