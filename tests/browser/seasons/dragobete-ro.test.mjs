// Dragobete's story on the mock dashboard: the lead-up (two tits on separate
// cards calling and hopping closer, shoots and snowdrops, the lad picking
// them), the day (the nest growing twig by twig, the meeting with the posy,
// the couple hand in hand, the flock of pairs), the afterglow (food, then the
// eggs) and the weather (rain: one umbrella for both, the birds sitting it
// out together; night: asleep under stars). Scrolling, dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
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

  // On a phone: the demo dashboard, its cards in one column.
  const phone = (c, more = {}) => ({ mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: c, ...more });

  for (const day of [0, 1]) h.test(`phone, lead-up day ${day + 1}: two birds on two different cards, notes, and one hop closer down the column`, async (p) => {
    await until(p, () => T.decor("tits").length === 2 && T.decor("tits").every((b) => b.querySelector(".bird")), null, 8000);
    const gap = () => p.evaluate(() => { const b = T.decor("tits").map((x) => x.querySelector(".bird")).filter(Boolean).map((e) => __rect(e)); return b.length === 2 ? Math.abs(b[0].top - b[1].top) : 0; });
    const g0 = await gap();
    assert.ok(g0 > 40, `on two cards (${Math.round(g0)} px apart)`);
    await until(p, () => !!document.querySelector('#skyfolk-decor [data-sf-decor="tits"] .db > div:not(.bird)'), null, 15000);
    await until(p, (g) => { const b = T.decor("tits").map((x) => x.querySelector(".bird")).filter(Boolean).map((e) => __rect(e)); return b.length === 2 && Math.abs(b[0].top - b[1].top) < g - 20; }, g0, 25000);
  }, phone(cfg(`lead:${day}`, "sunny", "morning"), { timeout: 90000 }));

  // Which way he walks follows the end of the card the open snowdrop is at: both ways here.
  for (const [way, end] of [["right", 1], ["left", -1]]) h.test(`phone, lead-up: walking ${way}, the lad picks a snowdrop on his first walk and holds the posy`, async (p) => {
    await until(p, () => T.decor("snowdrops").length >= 3, null, 15000);
    // As the day starts, the open cluster is at the left end. For the walk to
    // the left, only the clusters in the right half of their cards are open.
    if (end < 0) await p.evaluate((open) => {
      const d = sfTest.DECOR.list.find((x) => x.id === "snowdrops" && !x.dead);
      for (const s of d.data.spots) s.frame = s.cx > s.box.parentNode.getBoundingClientRect().left + s.box.parentNode.offsetWidth / 2 ? open : 0;
      sfTest.DECOR.redraw(d);
    }, 3);
    await until(p, (s) => document.querySelector(s), actor("lad"), 30000);
    await p.waitForFunction(([f, sel]) => T.decor("snowdrops").some((b) => (0, eval)(f)(b.querySelector(".fl")) === 6) && [...document.querySelectorAll(sel + ' img[data-look="posy"]')].some((i) => i.style.opacity === "1"), [FRAME, actor("lad")], { timeout: 10000, polling: 50 });
    assert.equal(await p.evaluate((s) => !!document.querySelector(s + " [style*='scaleX(-1)']"), actor("lad")), end < 0, `he walks ${way}`);
  }, phone(cfg("lead", "sunny", "morning"), { timeout: 60000 }));

  // The first bird in flight: it starts at the nest with nothing in its beak, head first, and fades away from it.
  const takeOff = async (p) => {
    await until(p, () => !!T.decor("nest")[0]?.querySelector(".fly"), null, 30000);
    return p.evaluate(async () => {
      const nest = T.decor("nest")[0], f = nest.querySelector(".fly"), at = () => __rect(f), n = __rect(nest.querySelector(".nst"));
      const carries = f.children.length > 1, mirrored = f.innerHTML.includes("scaleX(-1)") || f.style.transform.includes("scaleX(-1)"), a = at();
      await new Promise((r) => setTimeout(r, 900));
      const b = at();
      return { carries, mirrored, from: Math.hypot(a.left + a.width / 2 - n.left - n.width / 2, a.top - n.top), dx: b.left - a.left };
    });
  };
  for (const [part, name] of [["day", "a twig"], ["after:1", "a grub"]]) h.test(`phone, ${part}: the mate flies off the nest before it comes back with ${name}`, async (p) => {
    await until(p, () => T.decor("nest").length === 1, null, 15000);
    const r = await takeOff(p);
    assert.equal(r.carries, false, "the first flight is away, with nothing in the beak");
    assert.ok(r.from < 60, `it starts at the nest (${Math.round(r.from)} px)`);
    assert.ok(Math.abs(r.dx) > 40, "it flies away");
    assert.equal(r.mirrored, r.dx < 0, "head first");
    await until(p, () => !!T.decor("nest")[0]?.querySelector(".fly > div"), null, 15000); // back, carrying
  }, phone(cfg(part, "sunny", "morning", 12), { timeout: 90000 }));

  h.test("phone, the day: the waiting girl covers no text", async (p) => {
    await until(p, () => !!T.decor("meeting")[0]?.querySelector(".maiden"), null, 15000);
    await until(p, () => !T.decor("meeting")[0].querySelector(".maiden").getAnimations().length, null, 5000);
    const under = await p.evaluate(() => {
      const g = __rect(T.decor("meeting")[0].querySelector(".maiden")), range = document.createRange(), hit = [];
      const walk = (n) => {
        for (const k of n.childNodes) {
          if (k.nodeType === 3 && k.data.trim()) {
            range.selectNodeContents(k);
            for (const r of range.getClientRects()) if (Math.min(r.right, g.right) - Math.max(r.left, g.left) > 1 && Math.min(r.bottom, g.bottom) - Math.max(r.top, g.top) > 1) hit.push(k.data.trim());
          } else if (k.nodeType === 1 && !/^(style|script)$/i.test(k.tagName) && !/^skyfolk-/.test(k.id)) { if (k.shadowRoot) walk(k.shadowRoot); walk(k); }
        }
      };
      walk(document.body);
      return hit;
    });
    assert.deepEqual(under, []);
  }, phone(cfg("day", "sunny", "morning", 12), { timeout: 60000 }));

  for (const [weather, temperature] of [["sunny", -8], ["rainy", 5]]) h.test(`phone, 26 Feb, ${weather} ${temperature}: side by side, both birds stand aside for the two eggs`, async (p) => {
    // together in the nest while the eggs show (in frost: from the second time on)
    await p.waitForFunction((f) => { const n = T.decor("nest")[0]; return !!n && sfTest.DECOR.list.some((d) => d.id === "nest" && !d.dead && d.data.mate === "in") && (0, eval)(f)(n.querySelector(".nst")) === 7; }, FRAME, { timeout: 60000, polling: 50 });
    await new Promise((r) => setTimeout(r, 600));
    const over = await p.evaluate(() => { const n = T.decor("nest")[0], a = __rect(n.querySelector(".cock")), b = __rect(n.querySelector(".hen")); return Math.min(a.right, b.right) - Math.max(a.left, b.left); });
    assert.ok(over <= 4, `the two overlap by ${Math.round(over)} px`);
  }, phone(cfg("after:1", weather, "morning", temperature), { timeout: 90000 }));

  h.test("phone, the day: beside a nest still being built the mate stands on the card, not in the air", async (p) => {
    const r = await until(p, () => {
      const box = T.decor("nest")[0], cock = box && box.querySelector(".cock"), nest = box && box.querySelector(".nst");
      return cock && nest && { feet: cock.getBoundingClientRect().bottom, floor: nest.getBoundingClientRect().bottom };
    }, null, 30000).then((x) => x.jsonValue());
    assert.ok(Math.abs(r.feet - r.floor) <= 3, JSON.stringify(r));
  }, phone(cfg("day", "sunny", "morning", 12), { timeout: 60000 }));

  h.test("phone, the day: the girl does not stand on the snowdrops", async (p) => {
    await until(p, () => !!T.decor("meeting")[0]?.querySelector(".maiden") && T.decor("snowdrops").length >= 1, null, 15000);
    await until(p, () => !T.decor("meeting")[0].querySelector(".maiden").getAnimations().length, null, 5000);
    const on = await p.evaluate(() => {
      const g = __rect(T.decor("meeting")[0].querySelector(".maiden"));
      return T.decor("snowdrops").map((b) => __rect(b.querySelector(".fl"))).filter((r) => Math.min(r.right, g.right) - Math.max(r.left, g.left) > 1 && Math.min(r.bottom, g.bottom) - Math.max(r.top, g.top) > 1).length;
    });
    assert.equal(on, 0, "clusters under her");
  }, phone(cfg("day", "sunny", "morning", 12), { timeout: 60000 }));

  // Frost: he comes to sit beside her, from the rim (afterwards, with food) or straight from the air (the day, with a twig).
  for (const [part, how] of [["after:1", "from the rim"], ["day", "with a twig"]]) h.test(`phone, ${part}, frost: the mate settles ${how} on her right, and they never pass through each other`, async (p) => {
    await until(p, () => T.decor("nest").length === 1, null, 15000);
    const r = await p.evaluate(() => new Promise((res) => {
      let least = Infinity, jump = 0, was = null, since = 0;
      const t0 = performance.now(), tick = () => {
        const n = T.decor("nest")[0], mid = (e) => { const r = __rect(e); return r.left + r.width / 2; };
        const cock = n?.querySelector(".cock:not(.fly)"), hen = n?.querySelector(".hen");
        const d = sfTest.DECOR.list.find((x) => x.id === "nest" && !x.dead);
        if (hen) { if (was != null) jump = Math.max(jump, Math.abs(mid(hen) - was)); was = mid(hen); }
        if (cock && hen && d && d.data.mate === "in") { least = Math.min(least, mid(cock) - mid(hen)); since = since || performance.now(); }
        if ((since && performance.now() - since > 1000) || performance.now() - t0 > 60000) res({ least, jump });
        else requestAnimationFrame(tick);
      };
      tick();
    }));
    assert.ok(r.least > 16 && r.least < 60, `he sits ${Math.round(r.least)} px right of her at the least`);
    assert.ok(r.jump < 6, `she shifts over without a jump (${Math.round(r.jump)} px in one frame)`);
  }, phone(cfg(part, "sunny", "morning", -8), { timeout: 90000 }));

  for (const [who, temperature] of [["the hen alone", 12], ["both birds", -8]]) h.test(`phone, 26 Feb: ${who} by the eggs, standing at the nest, not over it`, async (p) => {
    const both = temperature < 0;
    await p.waitForFunction(([f, both]) => { const n = T.decor("nest")[0]; return !!n && (!both || sfTest.DECOR.list.some((d) => d.id === "nest" && !d.dead && d.data.mate === "in")) && (0, eval)(f)(n.querySelector(".nst")) === 7; }, [FRAME, both], { timeout: 60000, polling: 50 });
    await new Promise((r) => setTimeout(r, 600));
    const low = await p.evaluate((both) => { const n = T.decor("nest")[0], top = __rect(n.querySelector(".nst")).top; return [".hen", ...(both ? [".cock"] : [])].map((c) => Math.round(__rect(n.querySelector(c)).bottom - top)); }, both);
    assert.ok(low.every((v) => v >= 5), `their feet ${low} px below the nest's top`);
  }, phone(cfg("after:1", "sunny", "morning", temperature), { timeout: 90000 }));

  h.test("on its real dates (23 Feb: the second lead-up day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), [ID, "lead", 1, 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-02-23" } } });
});
