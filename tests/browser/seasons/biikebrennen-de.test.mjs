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
    let done = false, first = null, table = false;
    const w = wb.playSeasonal("biikebrennen-de:day").then(() => { done = true; });
    await T.until(() => done || __box(), 20000, 20); first = __fire();
    while (!done) { table ||= !!__box("biike-supper"); await T.sleep(50); }
    await w; out.push({ first, table, st: { ...(wb.biikeDate ? wb.biikeDate.st : {}) } });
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

  h.test("a fresh evening window: speech, call, ignition and four round the fire before half the minute", async (p) => {
    await install(p); await restart(p);
    await until(p, () => __speech && __call, null, 30000);
    await until(p, () => __litAt != null && __fire() >= 3 && __fire() <= 8 && __seen().length === 4 && wb.biikeDate && wb.biikeDate.st.rings === 1, null, 30000);
    const r = await p.evaluate(() => ({ elapsed: __litAt - __opened, speaker: __seen("speaker").length, states: { ...wb.biikeDate.st } }));
    assert.ok(r.elapsed < 30000, `fire visible after ${Math.round(r.elapsed)} ms`);
    assert.equal(r.speaker, 1); assert.equal(r.states.spoken, true); assert.equal(r.states.lit, true); assert.equal(r.states.rings, 1);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 90000 });

  h.test("later windows open on flames, then embers, then the kale supper and quiet embers", async (p) => {
    await install(p); const w = await windows(p, 4);
    assert.equal(w[0].st.lit, true); assert.equal(w[0].st.rings, 1);
    assert.ok(w[1].first >= 3 && w[1].first <= 8, `the second window opens burning: ${w[1].first}`);
    assert.equal(w[1].st.embers, true); assert.equal(w[2].first, 9); assert.equal(w[2].table, true); assert.equal(w[2].st.supper, true); assert.equal(w[3].first, 9);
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
});
