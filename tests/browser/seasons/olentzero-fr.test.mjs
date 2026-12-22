// Olentzero on the mock dashboard: the 23rd (two children stuff the figure and
// set the beret on it, under the mountain), the round on the 24th (the litter
// and the knocker at a door that opens, something into the basket), dusk (the
// lamp and the man on the path; a scroll in the middle of it), night (he walks
// past the sleeping houses), the small hours, rain, wind and snow at dusk, and
// no cards on a phone (dusk and night on the bottom edge).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "olentzero-fr";
const cfg = (part, wx = {}, date = "2027-12-24") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 5, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__ozn = (sel) => document.querySelectorAll(sel).length; // decorations are outside the show layer
  window.__frame = (el) => {
    const img = el && el.querySelector("img");
    if (!img) return null;
    return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0;
  };
  // the sheet an actor's body shows is this sprite's
  window.__is = (name, sprite) => __seen(name).some((a) => a.querySelector("img.st").src === sfTest.season("olentzero-fr").internals.sprites()[sprite].url);
  window.__spot = (id) => T.decor(id).map((b) => __frame(b.querySelector("[data-spot]")))[0];
});

describe("Olentzero", () => {
  h.test("the 23rd, morning: two children at the figure, the beret goes on, the mountain smokes", async (p) => {
    await install(p);
    await until(p, () => __spot("lasto") === 0 && T.decor("mendi").length === 1, null, 20000);
    await until(p, () => __seen("k1").length && __seen("k2").length, null, 20000);
    await until(p, () => __ozn("[data-smoke]") === 3, null, 10000);
    await until(p, () => __spot("lasto") === 2, null, 40000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }, "2027-12-23"), timeout: 90000 });

  h.test("a scroll between stuffing the figure and the beret: it stays stuffed, and the beret still goes on", async (p) => {
    await install(p);
    await until(p, () => __spot("lasto") === 1, null, 30000);
    await p.evaluate(() => {
      window.__made = [];
      window.__box = T.decor("lasto")[0];
      T.scrollBy(60);
      setInterval(() => { const f = __spot("lasto"); if (f != null && f !== __made[__made.length - 1]) __made.push(f); }, 50);
    });
    await until(p, () => { const b = T.decor("lasto")[0]; return b && b !== __box; }, null, 10000); // drawn anew
    await until(p, () => __spot("lasto") === 2, null, 40000);
    assert.deepEqual(await p.evaluate(() => __made), [1, 2], "never half stuffed again");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }, "2027-12-23"), timeout: 90000 });

  h.test("the 24th, morning: the litter behind, the bigger child ahead; the door opens and something goes into the basket", async (p) => {
    await install(p);
    await until(p, () => __seen("litter").length && __seen("knocker").length, null, 20000);
    const x = await p.evaluate(() => [__rect(__seen("litter")[0]).left, __rect(__seen("knocker")[0]).left]);
    assert.ok(x[1] > x[0], "the knocker walks in front");
    await until(p, () => __spot("etxe") >= 2, null, 30000);
    await until(p, () => __ozn("[data-sf-gift]") > 0, null, 20000);
    await until(p, () => __ozn('[data-look="food"]') > 0, null, 10000);
    assert.equal(await p.evaluate(() => __seen("olentzero").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the 24th, dusk: the round with its lamp lit, and a man who goes down the mountain path", async (p) => {
    await install(p);
    await until(p, () => __seen("litter").length, null, 20000);
    assert.equal(await p.evaluate(() => __is("litter", "litterLamp") && !!__seen("litter")[0].querySelector(".glow")), true, "the lamp and its glow");
    await until(p, () => __ozn("[data-far-man]") === 1, null, 20000);
    const a = await p.evaluate(() => __rect(document.querySelector("[data-far-man]")).top);
    await until(p, (y) => { const m = document.querySelector("[data-far-man]"); return m && __rect(m).top > y + 20; }, a, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("a scroll at dusk: the man is on the path again as soon as the mountain is, where he had got to, and the round starts again", async (p) => {
    await install(p);
    const at = () => { const m = document.querySelector("[data-far-man]"), b = T.decor("mendi")[0]; return m && b ? __rect(m).top - __rect(b).top : null; };
    await p.evaluate((f) => { window.__at = new Function(`return (${f})()`); }, at.toString());
    await until(p, () => __seen("litter").length && __ozn("[data-far-man]") === 1, null, 20000);
    const top = await p.evaluate(() => __at());
    await until(p, (y) => __at() > y + 16 && __spot("etxe") >= 2, top, 20000);
    const was = await p.evaluate(() => { window.__box = T.decor("mendi")[0]; const y = __at(); T.scrollBy(60); return y; });
    // the mountain drawn anew after the scroll
    await until(p, () => { const b = T.decor("mendi")[0]; return b && b !== __box; }, null, 10000);
    const back = await p.evaluate(() => __at());
    assert.ok(back != null, "he is on the mountain drawn anew");
    assert.ok(back >= was - 2, `he has not gone back up: ${was} then ${back}`);
    await until(p, () => __spot("etxe") === 0 && __ozn('#skyfolk-show [data-sf-actor="litter"]') === 0, null, 10000); // the door shut behind them
    await until(p, () => __seen("litter").length && __at() != null, null, 10000);
    const on = await p.evaluate(() => __at());
    assert.ok(on >= was - 2, `he goes on from there: ${was} then ${on}`);
    await until(p, (y) => __at() > y + 4, on, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the 24th, night: he walks past the sleeping houses; no mountain, no litter, no fire", async (p) => {
    await install(p);
    await until(p, () => __seen("olentzero").length && T.decor("etxe").length === 1 && T.decor("auzo").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__spot("etxe"), __spot("auzo")]), [1, 1], "both houses dark, their doors shut");
    // he passes in front of one of them, his feet on its card
    await until(p, () => __seen("olentzero").some((a) => ["etxe", "auzo"].some((id) => {
      const m = __rect(a), b = __rect(T.decor(id)[0]);
      return m.left > b.left && m.right < b.right && Math.abs(m.bottom - b.bottom) < 6;
    })), null, 60000);
    assert.deepEqual(await p.evaluate(() => [T.decor("mendi").length, __seen("litter").length, __ozn("[data-log-glow]")]), [0, 0, 0]);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("the small hours: the mountain and a cat, nobody else", async (p) => {
    await install(p);
    await until(p, () => __ozn("[data-smoke]") === 3 && __seen("cat").length, null, 30000);
    assert.equal(await p.evaluate(() => __seen("litter").length + __seen("olentzero").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("rain: the figure goes under a sheet and the child at the door has an umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("litter").length && __seen("knocker").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    assert.equal(await p.evaluate(() => __is("litter", "litterSheet")), true, "the sheet over the figure");
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  for (const [condition, from, name] of [["windy", 2, "wind at dusk: the man on the path has his beret pulled low"], ["snowy", 4, "snow at dusk: snow on the man on the path and on the children with the litter"]]) {
    h.test(name, async (p) => {
      await install(p);
      await until(p, () => __ozn("[data-far-man]") === 1 && __seen("litter").length, null, 30000);
      const r = await p.evaluate(() => [__frame(document.querySelector("[data-far-man]")), __seen("litter").some((a) => a.querySelector('[data-look="snow"]'))]);
      assert.ok(r[0] === from || r[0] === from + 1, `frame ${r[0]}`);
      assert.equal(r[1], condition === "snowy");
    }, { mode: "window", cfg: cfg("day", { condition, phase: "dusk" }), timeout: 60000 });
  }

  h.test("no cards on a phone, dusk: the round never hides the man on the path", async (p) => {
    await install(p);
    await until(p, () => __ozn("[data-far-man]") === 1 && __seen("litter").length && __seen("knocker").length, null, 30000);
    const r = await p.evaluate(async () => {
      const o = { n: 0, over: 0, low: 0 }, t0 = performance.now(), path = document.querySelector("[data-far-man]").parentNode.getBoundingClientRect();
      while (performance.now() - t0 < 20000) {
        const man = document.querySelector("[data-far-man]"), them = [...__seen("litter"), ...__seen("knocker")];
        if (!man || !them.length) break;
        const m = __rect(man);
        o.n++;
        o.low = Math.max(o.low, m.bottom - path.top);
        if (them.some((a) => { const b = __rect(a); return b.left < m.right && b.right > m.left && b.top < m.bottom && b.bottom > m.top; })) o.over++;
        await new Promise((r) => setTimeout(r, 100));
      }
      return { ...o, h: path.height };
    });
    assert.ok(r.n > 20 && r.low > r.h * 0.8, `watched to the foot of the path: ${JSON.stringify(r)}`);
    assert.equal(r.over, 0, `in his way: ${JSON.stringify(r)}`);
  }, { mode: "window", viewport: PHONE, query: { tiles: "0", stack: "0" }, cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("no cards, night: two sleeping houses on the bottom edge and he walks past them", async (p) => {
    await install(p);
    await until(p, () => __seen("olentzero").length && __ozn("#skyfolk-show [data-sf-stage-prop]") === 2, null, 30000);
    const r = await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-sf-stage-prop]")].map((e) => { const b = __rect(e); return [b.left >= 0 && b.right <= innerWidth && Math.abs(b.bottom - innerHeight) < 2, __frame(e)]; }));
    assert.deepEqual(r, [[true, 1], [true, 1]]);
    await until(p, () => { const a = __seen("olentzero")[0]; return a && __rect(a).left > __rect(document.querySelector("#skyfolk-show [data-sf-stage-prop]")).right; }, null, 30000);
  }, { mode: "window", viewport: PHONE, query: { tiles: "0", stack: "0" }, cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });
});
