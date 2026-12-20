// Biikebrennen on the mock dashboard: builders and the growing pile, the
// unlit torch arrival, speech and call followed by a burning four-person ring
// in the first evening window, later embers and supper, cold ash with the
// free-morning child, one adult in the small hours, and two people on a phone.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness(), ID = "biikebrennen-de";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 1,
  preview: { date: part === "after" ? "2027-02-22" : part === "lead" ? "2027-02-20" : "2027-02-21", condition, phase, temperature: 7, ...o } });
const install = (p) => p.evaluate(() => {
  window.__frame = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), w = img.parentElement.offsetWidth; return Math.round(-m.m41 / w); };
  window.__box = (id = "biike-pile") => T.decor(id)[0] || null;
  window.__fire = () => { const b = __box(), f = b && [...b.querySelectorAll(".ember-f img")].pop(); return f ? __frame(f) : null; };
  window.__glow = () => { const b = __box(), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : 0; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    if (a.dataset.sfActor === "pile") return false;
    const r = a.getBoundingClientRect(); return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__centres = () => __seen().map((a) => { const r = a.getBoundingClientRect(); return Math.round(r.left + r.width / 2); }).sort((p, q) => p - q);
  window.__pileEl = () => document.querySelector('[data-sf-actor="pile"]');
  window.__pileFrame = () => { const el = __pileEl(); return el ? __frame(el.querySelector("img.st")) : null; };
  window.__fireRect = () => {
    const b = __box(), w = b && b.querySelector(".ember-w");
    if (w) return w.getBoundingClientRect();
    const el = __pileEl();
    return el ? el.querySelector(".sq").getBoundingClientRect() : null;
  };
  window.__round = () => {
    const fr = __fireRect();
    if (!fr) return 0;
    const fc = fr.left + fr.width / 2;
    return __seen().filter((a) => {
      const r = a.getBoundingClientRect(), c = r.left + r.width / 2;
      return Math.abs(c - fc) > fr.width / 2 + r.width / 2 - 8 && Math.abs(r.bottom - fr.bottom) < 24;
    }).length;
  };
  window.__sitters = () => {
    const b = __box("biike-supper"), tb = b && b.querySelector(".biike-table");
    if (!tb) return 0;
    const tr = tb.getBoundingClientRect();
    return __seen().filter((a) => ["speaker", "woman"].includes(a.dataset.sfActor) && __frame(a.querySelector("img.st")) === 11)
      .filter((a) => { const r = a.getBoundingClientRect(); return r.right <= tr.left + 6 || r.left >= tr.right - 6; }).length;
  };
  window.__speech = false; window.__call = false; window.__litAt = null;
  const scan = () => {
    for (const a of document.querySelectorAll('[data-sf-actor="speaker"]')) {
      const f = __frame(a.querySelector("img.st")); if (f === 7) __speech = true; if (f === 8) __call = true;
    }
    const f = __fire(); if (f != null && f >= 3 && f <= 8 && __litAt == null) __litAt = performance.now();
  };
  window.__scan = scan; new MutationObserver(scan).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["style"] });
});
const restart = (p, phase = "night") => p.evaluate(async (phase) => {
  sfTest.SHOW.stop();
  await T.until(() => !__box() && !document.querySelector("#skyfolk-show [data-sf-actor]"), 10000, 50);
  wb.biikeDate = null;
  wb.setPreview({ date: "2027-02-21", condition: "clear-night", phase, rising: false, temperature: 7 });
  await T.until(T.decorSettled, 10000, 50);
  window.__opened = performance.now(); window.__testWindow = wb.playSeasonal("biikebrennen-de:day");
}, phase);
// Consecutive real windows of one date; the date record survives each one.
const windows = (p, n) => p.evaluate(async (n) => {
  sfTest.SHOW.stop(); sfTest.SHOW.FIRST = 1e9; sfTest.SHOW.runMs = () => 1; wb.biikeDate = null;
  wb.setPreview({ date: "2027-02-21", condition: "clear-night", phase: "night", rising: false, temperature: 7 });
  await T.until(T.decorSettled, 30000, 50);
  const out = [];
  for (let i = 0; i < n; i++) {
    let done = false, first = null, table = false, sitStart = null, sitEnd = null;
    const w = wb.playSeasonal("biikebrennen-de:day").then(() => { done = true; });
    await T.until(() => done || __box(), 20000, 20); first = __fire();
    while (!done) {
      table ||= !!__box("biike-supper");
      if (__sitters() >= 2) { if (sitStart == null) sitStart = performance.now(); sitEnd = performance.now(); }
      await T.sleep(50);
    }
    await w; out.push({ first, table, sitters: sitStart == null ? 0 : Math.round(sitEnd - sitStart), st: { ...(wb.biikeDate ? wb.biikeDate.st : {}) } });
    await T.until(() => !__box(), 10000, 50);
  }
  return out;
}, n);

describe("biikebrennen-de", () => {
  h.test("lead morning: two visible builders and the half-height pile", async (p) => {
    await install(p); await until(p, () => __box() && __seen("builder").length === 2 && __seen("builder").every((a) => +getComputedStyle(a).opacity > 0.99), null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 1);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
  }, { mode: "window", cfg: cfg("lead", "partlycloudy", "morning", { rising: true }), timeout: 90000 });

  h.test("day dusk: four visible torch bearers around a pile that stays unlit", async (p) => {
    await install(p);
    await until(p, () => __box() && __seen().length === 4 && __seen().every((a) => a.querySelector('[data-look="torch"]')), null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 2); assert.equal(await p.evaluate(() => __glow()), 0);
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { rising: false }), timeout: 90000 });

  h.test("a fresh evening window: speech, call, ignition and four beside the fire before half the minute", async (p) => {
    await install(p); await restart(p);
    await until(p, () => __speech && __call, null, 30000);
    await until(p, () => __litAt != null && __fire() >= 3 && __fire() <= 8 && __round() === 4 && wb.biikeDate && wb.biikeDate.st.rings === 1, null, 30000);
    const r = await p.evaluate(() => ({ elapsed: __litAt - __opened, speaker: __seen("speaker").length, states: { ...wb.biikeDate.st }, centres: __centres() }));
    assert.ok(r.elapsed < 30000, `fire visible after ${Math.round(r.elapsed)} ms`);
    assert.equal(r.speaker, 1); assert.equal(r.states.spoken, true); assert.equal(r.states.lit, true); assert.equal(r.states.rings, 1);
    for (let i = 1; i < r.centres.length; i++) assert.ok(r.centres[i] - r.centres[i - 1] >= 34, `figures apart: ${r.centres}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 90000 });

  h.test("later windows open on flames, then embers, then the kale supper and quiet embers", async (p) => {
    await install(p); const w = await windows(p, 4);
    assert.equal(w[0].st.lit, true); assert.equal(w[0].st.rings, 1);
    assert.ok(w[1].first >= 3 && w[1].first <= 8, `the second window opens burning: ${w[1].first}`);
    assert.equal(w[1].st.embers, true); assert.equal(w[2].first, 9); assert.equal(w[2].table, true); assert.equal(w[2].st.supper, true); assert.equal(w[3].first, 9);
    assert.ok(w[2].sitters >= 7500, `the sitters sit beside the table for ${w[2].sitters} ms`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 240000 });

  h.test("the real after-date: cold ash, an adult and the free-morning child", async (p) => {
    await install(p); await until(p, () => __box() && __seen("child").length === 1 && __seen().length === 2, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 10); assert.equal(await p.evaluate(() => __glow()), 0);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "after");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-02-22", condition: "sunny", phase: "morning", rising: true, temperature: 8 } }, timeout: 90000 });

  h.test("after small hours: one adult at cold ash and never a child", async (p) => {
    await install(p); await until(p, () => __box() && __seen().length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __seen("child").length), 0); assert.equal(await p.evaluate(() => __seen("elder").length), 1); assert.equal(await p.evaluate(() => __fire()), 10);
  }, { mode: "window", cfg: cfg("after", "clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("390 px: the evening keeps the fire and reduces the crowd to two", async (p) => {
    await install(p); await until(p, () => __box() && __litAt != null && __seen().length === 2, null, 50000);
    assert.equal(await p.evaluate(() => __seen().length), 2); assert.ok(await p.evaluate(() => __fire() >= 3 && __fire() <= 8));
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 120000 });

  h.test("day morning: two adults gather round the unlit pile", async (p) => {
    await install(p); await until(p, () => __box() && __round() >= 2, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 2);
    assert.ok((await p.evaluate(() => __seen().length)) >= 2);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", { rising: true, temperature: 12 }), timeout: 90000 });

  h.test("windy evening: the crowd stands upwind and the flames lean away from it", async (p) => {
    await install(p);
    await until(p, () => __box() && __fire() >= 5 && __fire() <= 8 && __round() >= 2, null, 60000);
    const r = await p.evaluate(() => {
      const fr = __fireRect(), fc = fr.left + fr.width / 2;
      return { f: __fire(), sides: __centres().map((c) => Math.sign(c - fc)) };
    });
    assert.ok(r.sides.length >= 2 && r.sides.every((s) => s === r.sides[0] && s !== 0), `the crowd on one side: ${r.sides}`);
    if (r.sides[0] > 0) assert.ok(r.f >= 5 && r.f <= 6, `flames lean left, away from the crowd: frame ${r.f}`);
    else assert.ok(r.f >= 7 && r.f <= 8, `flames lean right, away from the crowd: frame ${r.f}`);
  }, { mode: "window", cfg: cfg("day", "windy", "night", { rising: false }), timeout: 120000 });

  h.test("along the bottom edge: the pile stays between visits and the crowd stands beside it", async (p) => {
    await install(p);
    await until(p, () => __pileEl() && __pileFrame() >= 3 && __pileFrame() <= 8 && __seen().length === 2, null, 90000);
    assert.equal(await p.evaluate(() => __round()), 2);
    await p.evaluate(() => { window.__pileRef = __pileEl(); });
    await until(p, () => __seen().length === 0, null, 90000);
    const between = await p.evaluate(() => ({ same: __pileEl() === window.__pileRef, op: +getComputedStyle(__pileEl()).opacity, f: __pileFrame() }));
    assert.ok(between.same && between.op > 0.9 && between.f >= 3 && between.f <= 8, `the same lit pile between visits: ${JSON.stringify(between)}`);
    await until(p, () => __seen().length === 2 && __pileEl() === window.__pileRef, null, 90000);
  }, { mode: "window", query: { tiles: "0", stack: "0" }, cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 240000 });

  h.test("one row of cards: the pile and the crowd play along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __pileEl() && __pileFrame() === 2 && __seen().length === 2, null, 90000);
    const r = await p.evaluate(() => ({
      ih: innerHeight,
      pileBottom: Math.round(__pileEl().getBoundingClientRect().bottom),
      feet: __seen().map((a) => Math.round(a.getBoundingClientRect().bottom)),
      centres: __centres(),
    }));
    assert.ok(r.pileBottom > r.ih - 90, `the pile at the bottom: ${r.pileBottom} of ${r.ih}`);
    assert.ok(r.feet.every((y) => y > r.ih - 90), `the crowd at the bottom: ${r.feet}`);
    assert.ok(r.centres[1] - r.centres[0] >= 34, `the crowd apart: ${r.centres}`);
  }, { mode: "window", query: { sections: "4", tiles: "2", stack: "0" }, cfg: cfg("day", "partlycloudy", "afternoon", { temperature: 12 }), timeout: 120000 });
});
