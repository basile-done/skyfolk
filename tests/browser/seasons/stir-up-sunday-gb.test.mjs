// Stir-up Sunday on the mock dashboard: one kitchen on a card; in the
// afternoon the family behind the table, each stirring with eyes shut while
// the bowl moves along and the coin drops in; in the morning the ingredients
// on the table; at dusk the mixture into the pot, then steam; in the evening
// the pot put up on the shelf, once a day. The same on narrow cards, on one
// row of them (there it stands on the screen's bottom edge, never in a card), on a phone's two and three columns and with no cards at all.
// Nothing vanishes and nothing dims when a sequence follows another.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "stir-up-sunday-gb";
const ON = { ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 8, ...wx } });
const AFTERNOON = { condition: "cloudy", phase: "afternoon", rising: false };
const DUSK = { condition: "sunny", phase: "dusk", rising: false }, EVENING = { condition: "clear-night", phase: "night", rising: false };
// The kitchen as it is on screen, on a card or on the screen's bottom edge:
// each picture's name and its frame.
const install = (p) => p.evaluate(() => {
  window.__box = () => { const on = T.decor("kitchen").pop() || document.querySelector("[data-kitchen]"); return on && on.getBoundingClientRect().width ? on : null; };
  window.__el = (k) => { const b = __box(); return b && b.querySelector(`[data-k="${k}"]`); };
  window.__f = (k) => { const e = __el(k); return e ? +e.dataset.f : null; };
  window.__x = (k) => { const e = __el(k); return e ? e.getBoundingClientRect().left : null; };
  // the pot on the shelf: its foot on the dresser's top, over its middle
  window.__shelved = () => {
    const a = __el("pot"), b = __el("dresser");
    if (!a || !b) return false;
    const r = a.getBoundingClientRect(), s = b.getBoundingClientRect();
    return Math.abs(r.left + r.width / 2 - s.left - s.width / 2) <= 4 && Math.abs(r.bottom - s.top) <= 6;
  };
});
const SHUT = 1;

describe("Stir-up Sunday", () => {
  h.test("the afternoon: mum, then the girl, stirs with eyes shut; the coin drops; the bowl goes from place to place", async (p) => {
    await install(p);
    await until(p, () => __el("bowl") && __el("head-mum"), null, 20000);
    await until(p, (s) => __f("head-mum") === s && __f("spoon") > 0 && __el("star"), SHUT, 20000);
    assert.equal(await p.evaluate((s) => ["girl", "dad", "boy"].filter((n) => __f(`head-${n}`) === s).length, SHUT), 0, "only the stirrer's eyes are shut");
    const x0 = await p.evaluate(() => __x("bowl"));
    await until(p, () => __el("coin"), null, 20000);
    const y0 = await p.evaluate(() => __el("coin").getBoundingClientRect().top);
    await until(p, (y) => __el("coin") && __el("coin").getBoundingClientRect().top > y + 6, y0, 10000);
    await until(p, (s) => __f("head-girl") === s && __el("bowl") && __f("spoon") > 0, SHUT, 20000);
    assert.ok(await p.evaluate((x) => __x("bowl") > x + 15, x0), "the bowl has moved along to the girl");
    await until(p, (s) => __f("head-boy") === s, SHUT, 40000);
  }, { mode: "window", cfg: cfg(AFTERNOON), timeout: 120000 });

  h.test("the morning: the ingredients end up on the table", async (p) => {
    await install(p);
    await until(p, () => ["fruit", "peel", "crumbs", "sugar", "spice"].every((n) => __el(`item-${n}`)) && __el("bowl"), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("dusk: the mixture goes from the bowl into the pot, the lid goes on, and it steams", async (p) => {
    await install(p);
    await until(p, () => __el("tip") && __el("fall") && __el("pot"), null, 20000);
    assert.equal(await p.evaluate(() => !!__el("steam-0")), false, "no steam yet");
    await until(p, () => __el("pot") && __f("pot") === 0 && !__el("lid"), null, 20000);
    await until(p, () => __box() && __box().querySelectorAll('[data-k^="steam-"]').length >= 2 && !__el("tip"), null, 10000);
  }, { mode: "window", cfg: cfg(DUSK), timeout: 60000 });

  h.test("the evening: the pot is carried up to the shelf, and in a later window it is still there", async (p) => {
    await install(p);
    await until(p, () => __el("pot") && __el("dresser"), null, 20000);
    assert.ok(await p.evaluate(() => __el("pot").getBoundingClientRect().left < __el("dresser").getBoundingClientRect().left - 60), "on the stove first");
    await until(p, () => __shelved(), null, 30000);
    // the date has seen it: another window opens on the pot put away
    const r = await p.evaluate(async (id) => {
      await T.until(() => __el("head-boy"), 20000, 50);
      sfTest.SHOW.stop();
      wb.playSeasonal(`${id}:day`);
      await T.until(() => __el("pot"), 20000, 20);
      const at = [];
      for (let i = 0; i < 60; i++) { at.push(!__el("pot") || __shelved()); await T.sleep(100); }
      return at.every(Boolean);
    }, ID);
    assert.equal(r, true, "never back on the stove");
  }, { mode: "window", cfg: cfg(EVENING), timeout: 120000 });

  // [name, page, viewport, what it stands on, with the door or without]
  for (const [name, query, viewport, on, door] of [
    ["one row of narrow cards", { sections: "4", tiles: "2", stack: "0" }, { width: 1280, height: 800 }, "edge", true],
    ["two narrow columns a section", { cols: "2", stack: "0" }, { width: 1280, height: 800 }, "card", false],
    ["two columns on a phone", { cols: "2", stack: "0" }, PHONE, "card", true],
    ["three columns on a phone", { cols: "3", stack: "0" }, PHONE, "card", false],
    ["cards too narrow for any kitchen: on the bottom edge of the screen", { cols: "4", stack: "0" }, PHONE, "edge", false],
    ["no cards at all: on the bottom edge of the screen", { tiles: "0" }, PHONE, "edge", true],
  ]) h.test(`${name}: the bowl, the shut eyes and the coin are all there to see`, async (p) => {
    await install(p);
    await until(p, () => __el("bowl") && __el("table") && ["mum", "girl", "dad", "boy"].every((n) => __el(`head-${n}`)), null, 20000);
    await until(p, (s) => __f("head-mum") === s && __f("spoon") > 0, SHUT, 20000);
    await until(p, () => __el("coin"), null, 20000);
    await until(p, (s) => __f("head-girl") === s && __f("spoon") > 0, SHUT, 20000);
    const r = await p.evaluate(() => {
      const b = __box().getBoundingClientRect();
      return { n: T.decor("kitchen").length + document.querySelectorAll("[data-kitchen]").length, l: b.left, r: b.right, t: b.top, b: b.bottom, w: innerWidth, h: innerHeight, tables: __box().querySelectorAll('[data-k="table"]').length, door: !!__el("door"), foot: __el("table").getBoundingClientRect().bottom, tops: T.cards().filter((c) => c.l < b.right && c.r > b.left).map((c) => c.t), opacity: +getComputedStyle(__box()).opacity };
    });
    assert.equal(r.n, 1);
    assert.ok(r.l >= -1 && r.r <= r.w + 1 && r.b <= r.h + 1 && r.t > 56, JSON.stringify(r));
    assert.equal(r.opacity, 1);
    assert.equal(r.door, door, "the door, where there is room for it");
    // the floor: a card's top edge, or the bottom of the screen; never inside a card
    if (on === "card") assert.ok(r.tops.some((y) => Math.abs(r.foot - y) <= 4), `on no card's top edge: ${JSON.stringify(r)}`);
    else assert.ok(Math.abs(r.foot - r.h) <= 2, `not on the bottom of the screen: ${JSON.stringify(r)}`);
  }, { mode: "window", viewport, query, cfg: cfg(AFTERNOON), timeout: 90000 });

  h.test("from one sequence to the next: the family, the bowl and the steam stay, nothing dims, and the steam never stands still", async (p) => {
    await install(p);
    // the afternoon: watched on every frame over the end of the first
    // stirring and the start of the next (the scheduler waits 2 to 3 s between)
    const r = await p.evaluate(async () => {
      await T.until(() => __el("head-boy") && +getComputedStyle(__box()).opacity > 0.99, 20000, 50);
      const need = ["head-mum", "head-girl", "head-dad", "head-boy", "bowl", "table"], bad = new Set();
      let stirred = 0, was = null, done = false;
      const t0 = performance.now();
      await new Promise((end) => (function f() {
        const box = __box();
        if (!box) bad.add("no kitchen");
        else {
          for (const k of need) { const e = __el(k); if (!e) bad.add(`${k} gone`); else if (+getComputedStyle(e).opacity < 0.99) bad.add(`${k} faded`); }
          if (+getComputedStyle(box).opacity < 0.99) bad.add("the kitchen dimmed");
        }
        const mum = __f("head-mum") === 1; // shut once in a sequence, for her wish
        if (mum && !was) stirred++;
        was = mum;
        done = stirred >= 2;
        if (done || performance.now() - t0 > 45000) return end();
        requestAnimationFrame(f);
      })());
      return { bad: [...bad], stirred };
    });
    assert.deepEqual(r, { bad: [], stirred: 2 });
  }, { mode: "window", cfg: cfg(AFTERNOON), timeout: 120000 });

  h.test("dusk: over the pause between two sequences the steam keeps climbing", async (p) => {
    await install(p);
    await until(p, () => __box() && __box().querySelectorAll('[data-k^="steam-"]').length >= 3 && !__el("lid"), null, 40000);
    // 22 s hold the end of one sequence, the pause and the start of the next
    const still = await p.evaluate(async () => {
      let last = "", since = performance.now(), worst = 0;
      const t0 = since;
      while (performance.now() - t0 < 22000) {
        const now = [...__box().querySelectorAll('[data-k^="steam-"]')].map((e) => e.style.transform + e.style.opacity).join("|"), t = performance.now();
        if (now !== last) { last = now; since = t; }
        worst = Math.max(worst, t - since);
        await T.sleep(50);
      }
      return Math.round(worst);
    });
    assert.ok(still < 1500, `the steam stood still for ${still} ms`);
  }, { mode: "window", cfg: cfg(DUSK), timeout: 120000 });

  h.test("at 390 px: one kitchen on one card, inside the screen, no umbrella in the rain", async (p) => {
    await install(p);
    await until(p, () => __el("bowl") && __el("table") && __el("door") && __el("weather"), null, 20000);
    const r = await p.evaluate(() => { const b = __box().getBoundingClientRect(); return { n: T.decor("kitchen").length, l: b.left, r: b.right, w: innerWidth, um: document.querySelectorAll('#skyfolk-decor [data-look="umbrella"]').length }; });
    assert.equal(r.n, 1);
    assert.ok(r.l >= -1 && r.r <= r.w + 1, JSON.stringify(r));
    assert.equal(r.um, 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "rainy", phase: "afternoon", rising: false }), timeout: 60000 });
});
