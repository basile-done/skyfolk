// Sfântul Andrei on the mock dashboard: the lead-up fills a dish with earth
// and hangs garlic on the evening of the 29th, the night of the 30th brings
// wolves and ghosts that keep clear of the garlic (they
// shelter under the cards in rain, come in numbers in fog), the daytime
// sows wheat, the afterglow shows it sprouting while a last ghost peeks.
// (Scrolling, dialogs, teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ONLY = only("sf-andrei-ro"); // independent of the other seasons
const cfg = (pick, preview) => ({ ...ONLY, seasonal_preview: `sf-andrei-ro:${pick}`, preview });
const T_OUT = 120000;

// In the page: helpers for this file.
const setup = (p) => p.evaluate(() => {
  T.sfa = {
    actors: (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)],
    centre: (el) => { const r = __rect(el); return { x: r.left + r.width / 2, y: r.top + r.height / 2, b: r.bottom, l: r.left, r: r.right }; },
    // a box's feet on a card top (2 px into it)?
    onCard: (el) => { const r = __rect(el), x = r.left + r.width / 2; return T.cards().some((c) => Math.abs(r.bottom - (c.t + 2)) < 2.5 && x >= c.l && x <= c.r); },
    // the frame shown in the wheat decoration's dish (from its picture's offset)
    dish: () => { const img = T.decor("wheat")[0] && T.decor("wheat")[0].querySelector('[data-part="dish"] img'); return img ? Math.round(-parseFloat(img.style.transform.replace("translateX(", "")) / 36) : null; },
  };
});

describe("sf-andrei-ro", () => {
  // Watched for ms: the most braids seen hanging, the dish's frames, the actors.
  const watch = (p, ms) => p.evaluate(async (ms) => {
    const seen = { garlic: 0, frames: new Set(), actors: new Set(), girlByDish: false }, t0 = performance.now();
    while (performance.now() - t0 < ms) {
      seen.garlic = Math.max(seen.garlic, T.decor("garlic").length);
      const f = T.sfa.dish();
      if (f !== null) seen.frames.add(f);
      if (T.decor("wheat")[0] && T.decor("wheat")[0].querySelector('[data-part="girl"]')) seen.girlByDish = true;
      for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) seen.actors.add(a.dataset.sfActor);
      await T.sleep(50);
    }
    return { ...seen, frames: [...seen.frames].sort(), actors: [...seen.actors].sort() };
  }, ms);

  h.test("28 November by day: the girl fills a dish with earth on a card, then walks the cards; no garlic", async (p) => {
    await setup(p);
    await until(p, () => T.decor("wheat").length, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.daysToDay]; }), ["lead", 0, 2]);
    const r = await watch(p, 20000);
    assert.equal(r.garlic, 0, "no garlic on the 28th");
    assert.deepEqual(r.frames, [0, 4], "empty, then full of earth");
    assert.ok(r.girlByDish && r.actors.includes("girl"), JSON.stringify(r));
  }, { mode: "window", cfg: cfg("lead", { condition: "cloudy", phase: "afternoon" }), timeout: T_OUT });

  h.test("29 November by day: nothing hangs yet; the dish of earth stands, she walks the cards and a grey wolf trots by", async (p) => {
    await setup(p);
    await until(p, () => T.sfa.actors("girl")[0], null, 15000);
    await until(p, () => T.sfa.actors("wolf-far")[0], null, 40000);
    const r = await watch(p, 5000);
    assert.equal(r.garlic, 0, "no garlic before the evening");
    assert.deepEqual([r.frames, r.girlByDish], [[0], false], "bare earth, nobody at it");
    const url = await p.evaluate(() => { const el = T.sfa.actors("wolf-far")[0]; return !el || el.querySelector("img.st").src === sfTest.season("sf-andrei-ro").internals.sprites().wolf.url; });
    assert.ok(url, "in his grey coat");
  }, { mode: "window", cfg: cfg("lead:1", { condition: "cloudy", phase: "morning" }), timeout: T_OUT });

  h.test("29 November at dusk: none up at first; the girl hangs garlic braids on cards she walks on (at most 6)", async (p) => {
    await setup(p);
    await until(p, () => T.sfa.actors("girl")[0], null, 15000);
    assert.equal(await p.evaluate(() => T.decor("garlic").length), 0, "nothing hung yet");
    await until(p, () => T.decor("garlic").length >= 1, null, 30000);
    const r = await p.evaluate(async () => {
      let max = 0;
      for (let i = 0; i < 60; i++) { max = Math.max(max, T.decor("garlic").length); await T.sleep(100); }
      // each braid hangs from a card's top edge at its right corner, once one just hung swings no more
      await T.until(() => T.decor("garlic").every((b) => !b.getAnimations().length), 10000);
      const ok = T.decor("garlic").every((b) => { const r = __rect(b); return T.cards().some((c) => r.top < c.t && r.bottom > c.t + 10 && r.right <= c.r && r.right > c.r - 30); });
      return { max, ok };
    });
    assert.ok(r.max >= 1 && r.max <= 6, `${r.max} braids`);
    assert.ok(r.ok, "hung over a card's top-right corner");
  }, { mode: "window", cfg: cfg("lead:1", { condition: "cloudy", phase: "dusk" }), timeout: T_OUT });

  h.test("lead-up, the eve under a clear night sky: the first two braids are up, more follow, then a wolf howls on a card", async (p) => {
    await setup(p);
    await until(p, () => T.stage(), null, 10000);
    await until(p, () => T.decor("garlic").length >= 2, null, 5000);
    await until(p, () => T.decor("howl").length, null, 60000);
    const r = await p.evaluate(async () => {
      await T.sleep(700); // it hops in
      const box = T.decor("howl")[0], rr = __rect(box);
      const onCard = T.cards().some((c) => Math.abs(rr.bottom - (c.t + 2)) < 2.5);
      const notes = await T.until(() => document.querySelectorAll('#skyfolk-decor [data-sf-decor="howl"] .db').length > 1, 5000);
      const cardOf = (b) => { const q = __rect(b), x = q.left + q.width / 2; return T.cards().findIndex((c) => x > c.l && x < c.r && q.top < c.t && q.bottom >= c.t); };
      const dish = T.decor("wheat")[0];
      return { onCard, notes: !!notes, garlic: T.decor("garlic").length, dish: !!dish, clear: !dish || !T.decor("garlic").some((b) => cardOf(b) === cardOf(dish)) };
    });
    assert.ok(r.onCard, "sitting on a card top");
    assert.ok(r.notes, "notes rise from the howl");
    assert.ok(r.garlic >= 2 && r.garlic <= 6, `${r.garlic} braids`);
    assert.ok(r.dish && r.clear, "the dish stands on a card without garlic");
  }, { mode: "window", cfg: cfg("lead:1", { condition: "clear-night", phase: "night" }), timeout: T_OUT });

  h.test("lead-up at night under clouds: a dark wolf shape trots along the bottom edge (fixed to the screen)", async (p) => {
    await setup(p);
    await until(p, () => T.sfa.actors("wolf-shadow")[0], null, 60000);
    const r = await p.evaluate(() => { const el = T.sfa.actors("wolf-shadow")[0], c = T.sfa.centre(el); return { fixed: "sfFixed" in el.dataset, bottom: Math.round(c.b), vh: innerHeight }; });
    assert.equal(r.fixed, true);
    assert.ok(Math.abs(r.bottom - r.vh) <= 4, `at the bottom edge (${r.bottom} / ${r.vh})`);
  }, { mode: "window", cfg: cfg("lead", { condition: "cloudy", phase: "night" }), timeout: T_OUT });

  h.test("the night of the 30th: garlic up, two wolves (grey and pale) on the card tops, ghosts that never come near the garlic", async (p) => {
    await setup(p);
    await until(p, () => T.decor("garlic").length >= 2, null, 10000);
    await until(p, () => T.sfa.actors("wolf")[0] && T.sfa.onCard(T.sfa.actors("wolf")[0]), null, 20000);
    const r = await p.evaluate(async () => {
      const coats = new Set(), R = sfTest.season("sf-andrei-ro").internals.SHY_R;
      let ghosts = 0, near = Infinity, fixed = true;
      const t0 = performance.now();
      while (performance.now() - t0 < 30000 && !(coats.size === 2 && ghosts >= 2 && performance.now() - t0 > 12000)) {
        for (const w of T.sfa.actors("wolf")) coats.add(w.dataset.coat);
        const gs = T.sfa.actors("ghost"), braids = T.decor("garlic").map(T.sfa.centre);
        ghosts = Math.max(ghosts, gs.length);
        for (const g of gs) {
          fixed = fixed && "sfFixed" in g.dataset;
          const c = T.sfa.centre(g);
          if (c.r < 0 || c.l > innerWidth) continue;
          for (const b of braids) near = Math.min(near, Math.hypot(c.x - b.x, c.y - b.y));
        }
        await T.sleep(40);
      }
      return { coats: [...coats].sort(), ghosts, near, R, fixed, ctx: sfTest.SHOW.run.ctx().part, dish: T.sfa.dish() };
    });
    assert.equal(r.ctx, "day");
    assert.ok(r.dish != null, "the dish stands through the night of the wolves");
    assert.deepEqual(r.coats, ["grey", "pale"]);
    assert.ok(r.ghosts >= 2, `${r.ghosts} ghosts at once`);
    assert.ok(r.fixed, "ghosts are fixed to the screen");
    assert.ok(r.near >= r.R - 14, `a ghost came ${Math.round(r.near)} px from a braid (keeps ~${r.R})`);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "night" }), timeout: T_OUT });

  h.test("rain at night: ghosts shelter under card bottoms (not under the garlic cards)", async (p) => {
    await setup(p);
    await until(p, () => T.decor("shelter").length, null, 40000);
    const r = await p.evaluate(() => {
      const b = __rect(T.decor("shelter")[0]), img = __rect(T.decor("shelter")[0].querySelector("img"));
      const under = T.deepAll((n) => n.localName === "ha-card").map((e) => __rect(e)).find((c) => Math.abs(c.bottom - 2 - b.top) < 1.5 && img.right - 24 >= c.left && img.right - 4 <= c.right); // the strip shows its last frame only
      return { under: !!under, garlic: T.decor("garlic").length };
    });
    assert.ok(r.under, "its top tucked under a card's bottom edge");
    const halo = await p.evaluate(() => { const f = T.decor("shelter")[0].firstElementChild; return [getComputedStyle(f).filter, getComputedStyle(f.querySelector("img")).filter]; });
    assert.ok(halo[0].includes("drop-shadow") && halo[1] === "none", `the halo round the frame, not cut with the picture: ${halo}`);
    assert.ok(r.garlic >= 1);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "night" }), timeout: T_OUT });

  h.test("fog at dusk: more ghosts, fainter", async (p) => {
    await setup(p);
    const r = await p.evaluate(async () => {
      let most = 0, alpha = 1;
      const t0 = performance.now();
      while (performance.now() - t0 < 30000 && most < 4) {
        const gs = T.sfa.actors("ghost");
        most = Math.max(most, gs.length);
        for (const g of gs) alpha = Math.min(alpha, +g.style.opacity);
        await T.sleep(50);
      }
      return { most, alpha };
    });
    assert.ok(r.most >= 4, `${r.most} ghosts at once`);
    assert.ok(r.alpha <= 0.6, `opacity ${r.alpha}`);
  }, { mode: "window", cfg: cfg("day", { condition: "fog", phase: "dusk" }), timeout: T_OUT });

  h.test("the 30th by day: she sows wheat in a dish on a card (bare soil, then sown), hops off, then walks the cards", async (p) => {
    await setup(p);
    await until(p, () => T.decor("wheat").length, null, 10000);
    const r = await p.evaluate(async () => {
      const frames = new Set(), seen = { girlInScene: false, seeds: false };
      const t0 = performance.now();
      while (performance.now() - t0 < 12000 && !(frames.has(1) && !T.decor("wheat")[0].querySelector('[data-part="girl"]'))) {
        frames.add(T.sfa.dish());
        const box = T.decor("wheat")[0];
        if (box && box.querySelector('[data-part="girl"]')) seen.girlInScene = true;
        if (document.querySelector('#skyfolk-decor [data-sf-decor="wheat"] .pt')) seen.seeds = true;
        await T.sleep(50);
      }
      const b = __rect(T.decor("wheat")[0]), onCard = T.cards().some((c) => Math.abs(b.bottom - (c.t + 2)) < 2.5);
      return { frames: [...frames].sort(), ...seen, onCard, girlLeft: !T.decor("wheat")[0].querySelector('[data-part="girl"]') };
    });
    assert.deepEqual(r.frames, [0, 1], "bare soil, then sown");
    assert.ok(r.girlInScene && r.seeds && r.girlLeft, JSON.stringify(r));
    assert.ok(r.onCard, "the dish stands on a card top");
    await until(p, () => T.sfa.actors("girl")[0], null, 20000);
    assert.equal(await p.evaluate(() => T.sfa.dish()), 1, "the dish stays, sown");
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "morning" }), timeout: T_OUT });

  h.test("afterglow: short sprouts the first day, tall wheat the second; a last ghost peeks over a card and leaves", async (p) => {
    await setup(p);
    await until(p, () => T.decor("wheat").length && T.decor("peek").length, null, 10000);
    const cut = await p.evaluate(() => { const b = T.decor("peek")[0], f = b.firstElementChild; return { clip: getComputedStyle(b).clipPath, overflow: getComputedStyle(b).overflow, frame: getComputedStyle(f).filter, img: getComputedStyle(f.querySelector("img")).filter }; });
    assert.deepEqual([cut.overflow, /^inset\(-8px -8px 0px( -8px)?\)$/.test(cut.clip), cut.frame.includes("drop-shadow"), cut.img], ["visible", true, true, "none"], `cut along the card's top only, the halo round the frame: ${JSON.stringify(cut)}`);
    assert.equal(await p.evaluate(() => T.sfa.dish()), 2, "short sprouts");
    assert.ok(await p.evaluate(() => T.decor("garlic").length >= 1), "the garlic is still up on the first day");
    await until(p, () => !T.decor("peek").length, null, 20000);
    await until(p, () => T.sfa.actors("girl")[0], null, 20000);
    const p2 = await h.open({ mode: "window", cfg: cfg("after:1", { condition: "cloudy", phase: "afternoon" }) });
    try {
      await setup(p2);
      await until(p2, () => T.decor("wheat").length, null, 10000);
      assert.equal(await p2.evaluate(() => T.sfa.dish()), 3, "tall wheat");
      assert.equal(await p2.evaluate(() => T.decor("garlic").length), 0, "the garlic is down");
    } finally {
      await p2.context().close();
    }
  }, { mode: "window", cfg: cfg("after", { condition: "cloudy", phase: "afternoon" }), timeout: T_OUT });

  h.test("freezing at night: breath clouds from the wolves; in snow, wolf tracks in the caps: pairs of paw prints, a notch and a mark each", async (p) => {
    await setup(p);
    const r = await p.evaluate(async () => {
      let breath = false, dents = 0, prints = [];
      const t0 = performance.now();
      while (performance.now() - t0 < 30000 && !(breath && prints.length >= 8)) {
        breath = breath || [...document.querySelectorAll("#skyfolk-show .sfa-breath")].some((e) => e.querySelector("img"));
        dents = T.caps().reduce((n, c) => n + c.dents.length, 0);
        prints = [...document.querySelectorAll('#skyfolk-decor [data-sf-decor="wolf-tracks"] .sfa-print')].map((e) => { const q = __rect(e); return { x: q.left + q.width / 2, y: q.top, h: q.height }; });
        await T.sleep(50);
      }
      // each print sits in a snow cap: its mark starts within the cap band over a card's top edge
      const inCap = prints.every((q) => T.cards().some((c) => q.y >= c.t - 13 && q.y <= c.t + 3));
      // in pairs: each print has a partner PAW px from it, as high as the snow is there (a cap slopes)
      const { PAW } = sfTest.season("sf-andrei-ro").internals;
      const alone = prints.filter((q) => !prints.some((o) => o !== q && Math.abs(o.y - q.y) <= 6 && Math.abs(Math.abs(o.x - q.x) - PAW) <= 1));
      const paired = prints.length - alone.length;
      return { breath, dents, n: prints.length, inCap, paired, alone, band: sfTest.SHOW.run.ctx().band };
    });
    assert.equal(r.band, "freezing");
    assert.ok(r.breath, "breath clouds");
    assert.ok(r.n >= 8 && r.dents >= r.n, `paw prints in the snow caps, each with its notch: ${JSON.stringify(r)}`);
    assert.ok(r.inCap, "every mark in a cap");
    assert.ok(r.paired >= r.n - 1, `in pairs: ${r.paired} of ${r.n}: ${JSON.stringify(r.alone)}`);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "night", band: "freezing" }), timeout: T_OUT });

  h.test("the afterglow's last day at dusk: the last ghost rises over a card and waves goodbye (the arm up and out, in turn)", async (p) => {
    await setup(p);
    await until(p, () => T.decor("peek").length, null, 15000);
    const r = await p.evaluate(async () => {
      const { WAVE, ART } = sfTest.season("sf-andrei-ro").internals, w = (ART.ghost.frames[0][0].length + 2) * 2, seen = [], t0 = performance.now();
      while (T.decor("peek").length && performance.now() - t0 < 30000) {
        const img = T.decor("peek")[0].querySelector("img");
        if (img) {
          const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), f = Math.round(-m.m41 / w);
          if (seen[seen.length - 1] !== f) seen.push(f);
        }
        await T.sleep(30);
      }
      return { seen, WAVE };
    });
    const waves = r.seen.filter((f) => r.WAVE.includes(f));
    assert.ok(waves.length >= 4 && waves.includes(r.WAVE[0]) && waves.includes(r.WAVE[1]), `the arm goes up and out a few times: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: cfg("after:1", { condition: "cloudy", phase: "dusk" }), timeout: T_OUT });

  h.test("on its real dates: 29 Nov is the eve (lead-up, day 2), 2 Dec the afterglow's second day", async (p) => {
    await until(p, () => sfTest.SHOW.run, null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), ["sf-andrei-ro", "lead", 1, 1]);
    const p2 = await h.open({ mode: "window", cfg: { ...ONLY, preview: { date: "2026-12-02" } } });
    try {
      await until(p2, () => sfTest.SHOW.run, null, 10000);
      assert.deepEqual(await p2.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysFromDay]; }), ["sf-andrei-ro", "after", 1, 2]);
    } finally {
      await p2.context().close();
    }
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2026-11-29" } }, timeout: T_OUT });
});
