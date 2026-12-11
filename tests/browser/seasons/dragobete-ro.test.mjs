// Dragobete's story on the mock dashboard: the lead-up (two tits on separate
// cards calling and hopping closer, shoots and snowdrops, the lad picking
// them), the day (the nest growing twig by twig, the meeting with the posy,
// the couple hand in hand, the flock of pairs), the afterglow (food, then the
// eggs) and the weather (rain: one umbrella for both, the birds sitting it
// out together; night: asleep under stars). Scrolling, dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dragobete-ro";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, temperature = 8) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature } });
// In the page: the frame shown by a sprite window (outer div with the frame width, img strip inside).
const FRAME = `(el) => { const img = el.querySelector("img"), m = /translateX\\((-?[\\d.]+)px\\)/.exec(img.style.transform || ""); return m ? Math.round(-parseFloat(m[1]) / parseFloat(el.style.width)) : 0; }`;
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.family, c.phase]; });

describe("dragobete-ro", () => {
  h.test("lead-up: two birds on separate cards call (notes) and hop closer; shoots on the cards; the lad walks and picks snowdrops", async (p) => {
    await until(p, () => T.decor("tits").length >= 2 && T.decor("snowdrops").length >= 2, null, 15000);
    assert.deepEqual(await ctxNow(p), ["lead", "clear", "afternoon"]);
    const gap = () => p.evaluate(() => { const b = T.decor("tits").map((x) => __rect(x.querySelector(".bird"))); return Math.hypot(b[0].left - b[1].left, b[0].top - b[1].top); });
    const g0 = await gap();
    await until(p, () => !!document.querySelector('#skyfolk-decor [data-sf-decor="tits"] .db > div:not(.bird)'), null, 15000); // a note
    await until(p, (g) => { const b = T.decor("tits").map((x) => x.querySelector(".bird")).filter(Boolean).map((e) => __rect(e)); return b.length === 2 && Math.hypot(b[0].left - b[1].left, b[0].top - b[1].top) < g - 20; }, g0, 25000);
    await until(p, (s) => document.querySelector(s), actor("lad"), 30000);
    assert.ok(await p.evaluate((s) => document.querySelectorAll(s + ' img[data-look="posy"]').length === 3, actor("lad")), "the posy in his hand grows as he picks");
  }, { mode: "window", cfg: cfg("lead", "sunny", "afternoon"), timeout: 90000 });

  h.test("lead-up in snow: the birds fluffed up on the snow caps; the shoots push through", async (p) => {
    await until(p, () => T.decor("tits").length >= 2 && T.decor("snow-caps").length >= 2, null, 15000);
    await p.waitForFunction((f) => T.decor("tits").map((b) => (0, eval)(f)(b.querySelector(".bird"))).join() === "4,4", FRAME, { timeout: 10000, polling: 50 }); // fluffed
    assert.equal(await p.evaluate(() => T.decor("snowdrops").every((b) => b.querySelector("img").getAttribute("src") === sfTest.season("dragobete-ro").internals.sprites().flowersSnow.url)), true, "the snowy flowers");
  }, { mode: "window", cfg: cfg("lead:1", "snowy", "morning", -2), timeout: 60000 });

  h.test("the day: the nest on a card grows twig by twig; she waits, he brings the snowdrops, a few hearts; the flock of pairs flies over; then hand in hand on the cards", async (p) => {
    await until(p, () => T.decor("nest").length === 1 && T.decor("meeting").length === 1, null, 15000);
    const nestFrame = () => p.evaluate((f) => (0, eval)(f)(T.decor("nest")[0].querySelector(".nst")), FRAME);
    const f0 = await nestFrame();
    assert.equal(f0, 3, "half-built by the afternoon");
    assert.ok(await p.evaluate(() => !!T.decor("meeting")[0].querySelector(".maiden")), "she waits on a card");
    await until(p, () => !!T.decor("meeting")[0]?.querySelector(".suitor"), null, 15000);
    await until(p, (s) => document.querySelector(s), actor("flock"), 20000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("flock")), true, "fixed to the screen");
    await until(p, () => T.decor("meeting")[0]?.querySelectorAll(".suitor ~ div:not(.maiden):not(.suitor)").length > 0 || T.decor("meeting")[0]?.querySelector(".pair"), null, 20000);
    await p.waitForFunction((f) => { const n = T.decor("nest")[0]; return n && (0, eval)(f)(n.querySelector(".nst")) > 3; }, FRAME, { timeout: 40000, polling: 100 });
    await until(p, (s) => document.querySelector(s), actor("couple"), 45000);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon", 6), timeout: 120000 });

  h.test("the day in rain: he carries the umbrella and holds it over both; the birds sit it out together in the nest, under a card's bottom edge", async (p) => {
    await until(p, () => T.decor("nest").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => !!T.decor("nest")[0].querySelector(".cock") && !!T.decor("nest")[0].querySelector(".hen")), "both in the nest");
    // this page has cards with room below: the nest hangs under one, the pair tucked against its
    // bottom edge (their frames' empty top row over it), not floating in the gap below it (#6)
    await until(p, () => !T.decor("nest")[0].getAnimations().length, null, 5000); // grown
    const under = await p.evaluate(() => {
      const d = sfTest.DECOR.list.find((x) => x.id === "nest" && !x.dead), box = d && [...d.boxes.values()][0];
      if (!box) return null;
      const edge = __rect(box.card.el).bottom, top = Math.min(...[...box.el.querySelectorAll(".cock,.hen")].map((e) => __rect(e).top));
      return { under: !!d.data.under, gap: Math.round(top - edge) };
    });
    assert.equal(under && under.under, true, "the nest hangs under a card");
    assert.ok(under.gap >= -2 && under.gap <= 0, `the birds against the card's bottom edge (their frames' top ${under.gap} px from it)`);
    await until(p, () => !!T.decor("meeting")[0]?.querySelector('.suitor img[data-look="umbrella"]'), null, 20000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("couple"), 60000);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="flock"]')), false, "no flock in the rain");
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon", 5), timeout: 120000 });

  h.test("the day in the wind: a twig blows off the nest and stays in view while the bird takes off after it, then it is brought back", async (p) => {
    await until(p, () => T.decor("nest").length === 1, null, 15000);
    await until(p, () => !!T.decor("nest")[0]?.querySelector(".blown"), null, 45000);
    // Seen for 2 s or more, through the nest's redraw as the bird leaves (it used to vanish after 0.4 s).
    const seen = await p.evaluate(async () => {
      const t0 = performance.now(), on = () => [...(T.decor("nest")[0]?.querySelectorAll(".blown") || [])].some((e) => +getComputedStyle(e).opacity > 0.5);
      while (on() && performance.now() - t0 < 5000) await new Promise((r) => setTimeout(r, 50));
      return performance.now() - t0;
    });
    assert.ok(seen >= 2000, `the twig in view for ${Math.round(seen)} ms`);
    assert.ok(await p.evaluate((id) => sfTest.season(id).internals.sprites().twig.w >= 22, ID), "a twig as long as the bird");
    await until(p, () => !!T.decor("nest")[0]?.querySelector(".fly"), null, 10000);
  }, { mode: "window", cfg: cfg("day", "windy", "afternoon", 6), timeout: 90000 });

  h.test("the day at night: the pair asleep in the finished nest under twinkling stars; the two stroll with a glow", async (p) => {
    await until(p, () => T.decor("nest").length === 1, null, 15000);
    const r = await p.evaluate((f) => { const n = T.decor("nest")[0], ev = (0, eval)(f); return { nest: ev(n.querySelector(".nst")), birds: [ev(n.querySelector(".cock")), ev(n.querySelector(".hen"))], stars: n.querySelectorAll(":scope > div:not(.nst):not(.cock):not(.hen)").length }; }, FRAME);
    assert.deepEqual(r, { nest: 5, birds: [5, 5], stars: 3 });
    await until(p, (s) => document.querySelector(s + " .glow"), actor("couple"), 20000);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", -1), timeout: 60000 });

  h.test("afterglow, 26 Feb: the sitting bird stands up to show two eggs; food is brought; flowers in bloom with crocuses; the two stroll", async (p) => {
    await until(p, () => T.decor("nest").length === 1 && T.decor("snowdrops").length >= 4, null, 15000);
    await p.waitForFunction((f) => { const n = T.decor("nest")[0]; return n && (0, eval)(f)(n.querySelector(".nst")) === 7; }, FRAME, { timeout: 15000, polling: 50 });
    // The eggs stay in view a good while (3 s or more) while she stands aside.
    const shown = await p.evaluate(async (f) => { const t0 = performance.now(); while ((0, eval)(f)(T.decor("nest")[0].querySelector(".nst")) === 7 && performance.now() - t0 < 6000) await new Promise((r) => setTimeout(r, 50)); return performance.now() - t0; }, FRAME);
    assert.ok(shown >= 3000, `eggs shown for ${Math.round(shown)} ms`);
    assert.ok(await p.evaluate(() => T.decor("snowdrops").every((b) => { const r = __rect(b.querySelector(".fl")); return r.width >= 26 && r.height >= 28; })), "snowdrops big enough to read");
    await until(p, () => !!T.decor("nest")[0]?.querySelector(".fly"), null, 20000);
    assert.ok(await p.evaluate(() => T.decor("snowdrops").length >= 4));
    await until(p, (s) => document.querySelector(s), actor("couple"), 30000);
  }, { mode: "window", cfg: cfg("after:1", "partlycloudy", "morning", 12), timeout: 90000 });

  h.test("on its real dates (23 Feb: the second lead-up day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), [ID, "lead", 1, 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-02-23" } } });
});
