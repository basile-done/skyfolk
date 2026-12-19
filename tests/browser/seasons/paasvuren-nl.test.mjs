// Paasvuren on the mock dashboard: on Good Friday a builder works at the
// stack, which stands as a heap, nothing fixed to the screen; on a fresh
// Holy Saturday evening three sequences finish the stack, hang the roses and
// measure it; on Easter Sunday afternoon the finished stack stands unlit; at
// dusk the lantern's glow is steady, the stack is lit from it, its glow
// stays inside the stack's box, nothing wide with a background, only
// transform and opacity animated; a window opened after the lighting has
// flames from its first frame; on a phone one fire and at most three
// walkers. Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "paasvuren-nl";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { date: "2027-03-20", condition, phase, temperature: 8, ...o } });
const install = (p) => p.evaluate(() => {
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), w = img.parentElement.offsetWidth;
    return Math.round(-m.m41 / w);
  };
  window.__box = (id) => T.decor(id)[0] || null;
  // the frame the stack shows now (the top one while two cross-fade)
  window.__fire = () => { const b = __box("bult"), f = b && [...b.querySelectorAll(".ember-f img")].pop(); return f ? __frame(f) : null; };
  window.__glow = () => { const b = __box("bult"), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : 0; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
});
// Windows of one date one after another, each a single sequence; the date's
// record starts afresh. → per window: the marks after it, and the stack's
// frame as it opened.
const windows = (p, date, phase, part, n, condition = "clear-night") => p.evaluate(async ([date, phase, part, n, condition]) => {
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  sfTest.SHOW.runMs = () => 1;
  wb.pvDate = null;
  wb.setPreview({ date, condition, phase, rising: false, temperature: 8 });
  await T.until(T.decorSettled, 30000, 50);
  const out = [];
  for (let i = 0; i < n; i++) {
    let done = false, first = null;
    const w = wb.playSeasonal(`paasvuren-nl:${part}`).then(() => { done = true; });
    await T.until(() => done || __box("bult"), 20000, 20);
    first = __fire();
    const roses = { seen: false };
    while (!done) { roses.seen ||= !!document.querySelector('[data-sf-decor="bult"] .pv-roses'); await T.sleep(50); }
    await w;
    out.push({ first, st: { ...(wb.pvDate ? wb.pvDate.st : {}) }, roses: roses.seen });
    await T.until(() => !__box("bult"), 10000, 50);
  }
  return out;
}, [date, phase, part, n, condition]);

describe("paasvuren-nl", () => {
  h.test("Good Friday: a builder at the stack, which stands as a heap; nothing fixed to the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("builder").length >= 1 && __box("bult"), null, 30000);
    const f = await p.evaluate(() => __fire());
    assert.ok(f >= 0 && f <= 2, `a build frame: ${f}`);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-fixed]").length), 0);
    assert.ok(await p.evaluate(() => !!__box("bult").querySelector(".pv-ladder")), "the ladder against it");
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "afternoon"), timeout: 90000 });

  h.test("Holy Saturday evening from a fresh page: three sequences finish the stack, hang the roses and measure it", async (p) => {
    await install(p);
    const w = await windows(p, "2027-03-27", "night", "lead:1", 3);
    assert.deepEqual(w.map((x) => Object.keys(x.st).filter((k) => x.st[k]).sort()), [["vol"], ["rozen", "vol"], ["gemeten", "rozen", "vol"]]);
    assert.deepEqual(w.map((x) => x.first), [2, 3, 3], "the third heap, then the finished stack");
    assert.ok(w[1].roses && w[2].roses, "the roses drawn from the second sequence on");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-27", condition: "clear-night", phase: "night", rising: false } }, timeout: 300000 });

  h.test("Easter Sunday afternoon: the finished stack with its roses, unlit, no glow", async (p) => {
    await install(p);
    await until(p, () => __box("bult") && __seen().length >= 2, null, 30000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    assert.ok(await p.evaluate(() => !!__box("bult").querySelector(".pv-roses")));
    assert.ok(await p.evaluate(() => !__box("bult").querySelector(".pv-ladder")), "no ladder on the day");
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 90000 });

  h.test("Easter Sunday dusk: the lantern's glow is steady; the stack is lit from it; its glow inside the stack's box; nothing wide with a background; only transform and opacity animated", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('#skyfolk-show [data-look="lantern-glow"]'), null, 40000);
    assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('#skyfolk-show [data-look="lantern-glow"]')).animationName), "none");
    await until(p, () => __fire() >= 4 && __fire() <= 6 && __glow() > 0.99, null, 90000);
    const r = await p.evaluate(() => {
      const box = __box("bult"), g = box.querySelector(".ember-g"), a = box.getBoundingClientRect(), b = g.getBoundingClientRect();
      const inside = b.left >= a.left - 0.5 && b.right <= a.right + 0.5 && b.top >= a.top - 0.5 && b.bottom <= a.bottom + 0.5;
      const els = [...document.querySelectorAll("#skyfolk-show *, [data-sf-decor] *")];
      const wide = els.filter((e) => { const s = getComputedStyle(e); return e.getBoundingClientRect().width > 120 && (s.backgroundImage !== "none" || !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor)); }).map((e) => e.className || e.tagName);
      const props = new Set();
      for (const an of document.getAnimations()) {
        const t = an.effect && an.effect.target;
        if (!t || !(t.closest("#skyfolk-show") || t.closest("[data-sf-decor]"))) continue;
        for (const k of an.effect.getKeyframes()) for (const q of Object.keys(k)) if (!["offset", "easing", "composite", "computedOffset"].includes(q)) props.add(q);
      }
      return { inside, wide, props: [...props].sort() };
    });
    assert.ok(r.inside, "the glow's layer lies inside the decoration");
    assert.deepEqual(r.wide, []);
    assert.deepEqual(r.props.filter((q) => q !== "transform" && q !== "opacity"), []);
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk"), timeout: 150000 });

  h.test("a window opened after the lighting: flames from its first frame", async (p) => {
    await install(p);
    const w = await windows(p, "2027-03-28", "dusk", "day", 2);
    assert.equal(w[0].st.lit, true, "lit in the first");
    assert.ok(w[1].first >= 4 && w[1].first <= 6, `flames as the second opens: ${w[1].first}`);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "clear-night", phase: "dusk" } }, timeout: 300000 });

  h.test("on a phone at dusk: one fire, at most three walkers", async (p) => {
    await install(p);
    await until(p, () => __box("bult") && __seen().length >= 1, null, 40000);
    let most = 0;
    for (let i = 0; i < 120; i++) {
      most = Math.max(most, await p.evaluate(() => __seen().length));
      await p.waitForTimeout(100);
    }
    assert.ok(most <= 3, `walkers: ${most}`);
    assert.equal(await p.evaluate(() => T.decor("bult").length + T.decor("verte").length), 1);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "clear-night", "dusk"), timeout: 90000 });
});
