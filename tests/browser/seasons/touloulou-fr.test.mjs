// touloulou-fr on the mock dashboard: the ball (her hand held out, the dance,
// she walks on), also without cards; the cake, also without cards; the dress;
// the parade, Jé farin; red and black; Vaval carried off; the weather's look
// indoors and out; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "touloulou-fr";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 40000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.5), sel, timeout);
const gone = (p, sel, timeout = 40000) => until(p, (s) => !document.querySelector(s), sel, timeout);
const centre = (p, name) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return r.left + r.width / 2; }, actor(name));
// the body's frame now
const frame = (p, name, f) => until(p, ([s, k]) => { const i = document.querySelector(`${s} img.st`); return !!i && Math.round(-new DOMMatrix(getComputedStyle(i).transform).m41 / parseFloat(i.closest("[data-sf-actor]").style.width)) === k; }, [actor(name), f], 30000);

describe("touloulou-fr", () => {
  h.test("Saturday night: the stage, she holds out her hand, he takes it, they dance apart from each other and she walks on", async (p) => {
    await until(p, () => T.decor("tl-stage").length === 1, null, 15000);
    await seen(p, actor("touloulou"));
    await seen(p, actor("man"));
    await frame(p, "touloulou", 4);
    await frame(p, "man", 4);
    await frame(p, "touloulou", 5);
    const gap = Math.abs(await centre(p, "touloulou") - await centre(p, "man"));
    assert.ok(gap >= 30, `side by side, ${gap}`);
    await gone(p, actor("touloulou"));
  }, { mode: "window", cfg: cfg("lead:1", "clear-night", "night", { rising: false }), timeout: 120000 });

  h.test("Saturday night without cards: the ball along the bottom edge, her hand held out to him", async (p) => {
    await seen(p, actor("touloulou"));
    await seen(p, actor("man"));
    await frame(p, "touloulou", 4);
    const r = await p.evaluate((ss) => ss.map((s) => { const b = document.querySelector(s).getBoundingClientRect(); return [b.left, b.right, b.bottom]; }).concat([[innerWidth, innerHeight]]), [actor("touloulou"), actor("man")]);
    const [[hl, hr, hb], [ml, mr, mb], [vw, vh]] = r;
    for (const [l, rr, b] of [[hl, hr, hb], [ml, mr, mb]]) assert.ok(l >= 0 && rr <= vw && Math.abs(b - vh) <= 4, `on the bottom edge: ${JSON.stringify(r)}`);
    assert.ok(Math.abs((hl + hr) / 2 - (ml + mr) / 2) >= 30, `side by side: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: cfg("lead:1", "clear-night", "night", { rising: false }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("Friday morning without cards: the cake table stands whole on the bottom edge, the host faces it and the slice is cut", async (p) => {
    await seen(p, actor("table"));
    await seen(p, actor("host"));
    const r = await p.evaluate(([t, hs]) => {
      const a = document.querySelector(t).getBoundingClientRect(), h = document.querySelector(hs), b = h.getBoundingClientRect();
      return { l: a.left, r: a.right, t: a.top, b: a.bottom, vw: innerWidth, vh: innerHeight, hl: b.left, left: /scaleX\(-1\)/.test(h.querySelector(".fl").style.transform) };
    }, [actor("table"), actor("host")]);
    assert.ok(r.l >= 0 && r.r <= r.vw && r.t >= 0 && Math.abs(r.b - r.vh) <= 4, `whole, on the bottom edge: ${JSON.stringify(r)}`);
    assert.ok(r.hl >= r.r - 6 && r.left, `the host beside it, facing it: ${JSON.stringify(r)}`);
    await frame(p, "table", 1);
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning", { rising: true }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("Friday morning: the cake, a slice cut and handed from the host to the guest", async (p) => {
    await seen(p, actor("guest"));
    await until(p, (s) => !!document.querySelector(`${s} [data-look="slice"]`), actor("host"), 30000);
    await until(p, (s) => !!document.querySelector(`${s} [data-look="slice"]`), actor("guest"), 30000);
    await until(p, () => T.decor("tl-stage").some((b) => /translateX\(-\d/.test(b.querySelector('[data-prop="table"] img').style.transform)), null, 15000);
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning", { rising: true }), timeout: 90000 });

  h.test("Saturday morning: the seamstress, the ribbon on the dress", async (p) => {
    await seen(p, actor("seam"));
    await until(p, () => T.decor("tl-stage").some((b) => /translateX\(-\d/.test(b.querySelector('[data-prop="dress"] img').style.transform)), null, 40000);
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "morning", { rising: true }), timeout: 90000 });

  h.test("Sunday afternoon: Touloulous parade behind the cart, then Jé farin with two children at a distance", async (p) => {
    await seen(p, actor("float"));
    await seen(p, actor("touloulou"));
    await seen(p, actor("jefarin"), 90000);
    await seen(p, actor("child"));
    const x = await p.evaluate((ss) => ss.map((s) => [...document.querySelectorAll(s)].map((a) => { const r = a.getBoundingClientRect(); return [r.left, r.right]; })), [actor("jefarin"), actor("child")]);
    const [[je], kids] = x;
    for (const [l, r] of kids) assert.ok(l - je[1] >= 12 || je[0] - r >= 12, `12 px apart: ${JSON.stringify(x)}`);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 200000 });

  h.test("Mardi gras: Touloulous in red and black over the cards", async (p) => {
    const red = await p.evaluate(() => sfTest.season("touloulou-fr").internals.sprites().lady_red.url);
    await until(p, ([s, u]) => [...document.querySelectorAll(s)].some((a) => a.querySelector("img.st").src === u && +getComputedStyle(a).opacity > 0.5), [actor("touloulou"), red], 40000);
  }, { mode: "window", cfg: cfg("day:2", "sunny", "morning", { rising: true }), timeout: 90000 });

  h.test("Ash Wednesday: King Vaval carried over the cards and off", async (p) => {
    const bw = await p.evaluate(() => sfTest.season("touloulou-fr").internals.sprites().vaval.url);
    await until(p, ([s, u]) => [...document.querySelectorAll(s)].some((a) => a.querySelector("img.st").src === u && +getComputedStyle(a).opacity > 0.5), [actor("vaval"), bw], 40000);
    await gone(p, actor("vaval"), 90000);
  }, { mode: "window", cfg: cfg("day:3", "sunny", "morning", { rising: true }), timeout: 150000 });

  h.test("rain on Sunday afternoon: the walkers under umbrellas", async (p) => {
    await seen(p, actor("touloulou"));
    await until(p, (s) => !!document.querySelector(`${s} [data-look="umbrella"]`), actor("touloulou"), 20000);
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon"), timeout: 90000 });

  h.test("rain on Saturday night: nobody at the ball under an umbrella, from her arrival to the dance", async (p) => {
    await seen(p, actor("touloulou"));
    // every poll until she turns in the dance (frame 5) also looks for an umbrella
    await until(p, (s) => {
      if (document.querySelector('#skyfolk-show [data-look="umbrella"], [data-res-umbrella]')) window.__umbrella = true;
      const i = document.querySelector(`${s} img.st`);
      return !!i && Math.round(-new DOMMatrix(getComputedStyle(i).transform).m41 / parseFloat(i.closest("[data-sf-actor]").style.width)) === 5;
    }, actor("touloulou"), 40000);
    assert.equal(await p.evaluate(() => !!window.__umbrella), false);
  }, { mode: "window", cfg: cfg("lead:1", "rainy", "night", { rising: false }), timeout: 90000 });

  h.test("on its real date: Dimanche gras 2027 is 7 February", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } }, preview: { date: "2027-02-07", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
