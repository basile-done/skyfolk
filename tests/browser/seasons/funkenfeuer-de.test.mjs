// Funkenfeuer on the mock dashboard: materials before the first build; a
// fresh Saturday dusk and Sunday before evening always have the finished
// unlit tower; the children's fire is afternoon-only; dusk has steady torch
// glows; the evening fire keeps its glow in its box and never returns to an
// unlit state in the next window. Generic suites cover the weather matrix,
// scrolling, dialogs, reduced motion, keep-clear and teardown.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "funkenfeuer-de";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { date: part === "lead" ? "2027-02-13" : "2027-02-14", condition, phase, temperature: 8, ...o } });
const install = (p) => p.evaluate(() => {
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), w = img.parentElement.offsetWidth;
    return Math.round(-m.m41 / w) || 0;
  };
  window.__box = (id) => T.decor(id)[0] || null;
  window.__fire = (id = "funken") => { const b = __box(id), f = b && [...b.querySelectorAll(".ember-f img")].pop(); return f ? __frame(f) : null; };
  window.__glow = (id = "funken") => { const b = __box(id), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : 0; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__actorFrame = (name) => { const a = __seen(name)[0]; return a ? __frame(a.querySelector("img")) : null; };
});
const windows = (p, n) => p.evaluate(async (n) => {
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  sfTest.SHOW.runMs = () => 1;
  wb.ffDate = null;
  wb.setPreview({ date: "2027-02-14", condition: "clear-night", phase: "night", rising: false, temperature: 8 });
  await T.until(T.decorSettled, 30000, 50);
  const out = [];
  for (let i = 0; i < n; i++) {
    let done = false;
    const w = wb.playSeasonal("funkenfeuer-de:day").then(() => { done = true; });
    await T.until(() => done || (__box("funken") && __fire() != null), 20000, 20);
    const first = __fire();
    while (!done) await T.sleep(50);
    await w;
    out.push({ first, st: { ...(wb.ffDate ? wb.ffDate.st : {}) } });
    await T.until(() => !__box("funken"), 10000, 50);
  }
  return out;
}, n);

describe("funkenfeuer-de", () => {
  h.test("Saturday small hours: waiting materials and a builder, no tower and no guard", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("builder").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 0);
    assert.equal(await p.evaluate(() => __glow()), 0);
    assert.equal(await p.evaluate(() => __seen("guard").length), 0);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-fixed]").length), 0);
  }, { mode: "window", cfg: cfg("lead", "clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("Saturday afternoon: two builders work and the lattice grows", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("builder").length >= 2, null, 40000);
    assert.ok(await p.evaluate(() => __fire()) <= 2);
    await until(p, () => __fire() > 0, null, 90000);
    assert.ok(await p.evaluate(() => __fire()) <= 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
  }, { mode: "window", cfg: cfg("lead", "partlycloudy", "afternoon"), timeout: 150000 });

  h.test("the real Saturday date at dusk: finished unlit tower and seated guard without any building seen", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("guard").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().daysToDay), 1);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    await until(p, () => __actorFrame("guard") === 11, null, 30000);
  }, { mode: "window", cfg: { ...only(ID), breaks: true, play_minutes: 3, preview: { date: "2027-02-13", condition: "clear-night", phase: "dusk", rising: false, temperature: 8 } }, timeout: 90000 });

  h.test("Sunday small hours: the same unlit tower and guard, no ember glow", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("guard").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    assert.equal(await p.evaluate(() => __box("kinder")), null);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("Sunday morning: the bread ring by the unlit tower", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("parent").length && __seen("child").length >= 1 && document.querySelector('#skyfolk-show [data-look="bread"]'), null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    assert.ok(await p.evaluate(() => __seen("child").length >= 1));
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", { rising: true }), timeout: 90000 });

  h.test("Sunday afternoon: the children's fire burns while the main tower remains unlit", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __box("kinder") && __seen("child").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    await until(p, () => __fire("kinder") >= 1 && __fire("kinder") <= 3 && __glow("kinder") > 0.99, null, 60000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
  }, { mode: "window", cfg: cfg("day", "partlycloudy", "afternoon"), timeout: 120000 });

  h.test("Sunday afternoon rain: the children's fire only smoulders", async (p) => {
    await install(p);
    await until(p, () => __box("kinder") && __seen().length >= 1, null, 40000);
    await until(p, () => __fire("kinder") === 4 && __glow("kinder") > 0.99, null, 60000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.ok(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length >= 1));
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon"), timeout: 120000 });

  h.test("Sunday dusk: steady torch glows, no children's fire, main tower unlit", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("torch").length >= 2 && document.querySelector('#skyfolk-show [data-look="torch-glow"]'), null, 50000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    assert.equal(await p.evaluate(() => __box("kinder")), null);
    const glows = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-look="torch-glow"]')].map((el) => ({ animation: getComputedStyle(el).animationName, opacity: +getComputedStyle(el).opacity })));
    assert.ok(glows.length >= 2);
    for (const g of glows) { assert.equal(g.animation, "none"); assert.equal(g.opacity, 0.48); }
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { rising: false }), timeout: 100000 });

  h.test("Sunday evening: the tower burns with its glow inside its box; only transform and opacity animate", async (p) => {
    await install(p);
    await until(p, () => __fire() >= 5 && __fire() <= 7 && __glow() > 0.99 && __seen().length >= 1, null, 100000);
    const r = await p.evaluate(() => {
      const box = __box("funken"), g = box.querySelector(".ember-g"), a = box.getBoundingClientRect(), b = g.getBoundingClientRect();
      const inside = b.left >= a.left - 0.5 && b.right <= a.right + 0.5 && b.top >= a.top - 0.5 && b.bottom <= a.bottom + 0.5;
      const els = [...document.querySelectorAll("#skyfolk-show *, [data-sf-decor] *")];
      const wide = els.filter((e) => { const s = getComputedStyle(e); return e.getBoundingClientRect().width > 120 && (s.backgroundImage !== "none" || !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor)); }).map((e) => e.className || e.tagName);
      const props = new Set();
      for (const an of document.getAnimations()) {
        const t = an.effect && an.effect.target;
        if (!t || !(t.closest("#skyfolk-show") || t.closest("[data-sf-decor]"))) continue;
        for (const k of an.effect.getKeyframes()) for (const q of Object.keys(k)) if (!["offset", "easing", "composite", "computedOffset"].includes(q)) props.add(q);
      }
      return { inside, wide, props: [...props].sort(), child: !!__box("kinder") };
    });
    assert.ok(r.inside);
    assert.deepEqual(r.wide, []);
    assert.deepEqual(r.props.filter((q) => q !== "transform" && q !== "opacity"), []);
    assert.equal(r.child, false);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 150000 });

  h.test("strong wind: all watching actors are farther back on the left while smoke drifts right", async (p) => {
    await install(p);
    await until(p, () => __fire() >= 5 && __fire() <= 7 && __glow() > 0.99 && __seen().length >= 1, null, 100000);
    const r = await p.evaluate(() => {
      const b = __box("funken").getBoundingClientRect(), cx = b.left + b.width / 2;
      return { cx, actors: __seen().map((a) => ({ name: a.dataset.sfActor, x: a.getBoundingClientRect().left + a.getBoundingClientRect().width / 2 })), wind: sfTest.SHOW.run.ctx().condition };
    });
    assert.equal(r.wind, "windy");
    assert.ok(r.actors.length >= 1);
    for (const a of r.actors) assert.ok(a.x < r.cx, `${a.name} stands downwind: ${a.x} >= ${r.cx}`);
  }, { mode: "window", cfg: cfg("day", "windy", "night", { rising: false }), timeout: 150000 });

  h.test("a window opened after lighting starts with flames and a lit diary", async (p) => {
    await install(p);
    const w = await windows(p, 2);
    assert.equal(w[0].st.lit, true);
    assert.equal(w[0].first, 3);
    assert.ok(w[1].first >= 5 && w[1].first <= 7, `flames as the second window opens: ${w[1].first}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 300000 });

  h.test("phone at dusk: at most three walkers, no children's fire, main tower unlit", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("torch").length >= 1, null, 50000);
    let most = 0;
    for (let i = 0; i < 100; i++) {
      most = Math.max(most, await p.evaluate(() => __seen().length));
      await p.waitForTimeout(100);
    }
    assert.ok(most <= 3, `walkers: ${most}`);
    assert.equal(await p.evaluate(() => __box("kinder")), null);
    assert.equal(await p.evaluate(() => __fire()), 3);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "clear-night", "dusk", { rising: false }), timeout: 100000 });
});
