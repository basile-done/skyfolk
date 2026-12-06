// ostern-de on the mock dashboard: on Good Friday only the twigs, nobody
// for a whole sequence; on Holy Saturday by day the pile grows as each
// bundle is put down; at dusk the neighbour lights it, the flames fade in
// and the fire is still lit in the next sequence; on Easter Sunday at dawn
// the hare hides eggs half behind the cards, its pannier emptying; in the
// morning a child finds eggs and the basket fills, and the found ones stay
// found after a scroll; on Monday the full basket and the cut cake; over
// two windows of one date the fire lit in the first burns in the second
// from the start (the bread, no lighting) and the eggs found in the first
// stay found; in a storm at dusk the pile stays unlit; and on its real
// dates. Scrolling, dialogs, keep-clear and teardown: the conformance
// suites and the eggs family's own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ostern-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
const frameOf = (p, id) => p.evaluate((id) => { const e = document.querySelector(`[data-os="${id}"]`); return e ? +e.dataset.frame : -1; }, id);

describe("ostern-de", () => {
  h.test("Good Friday: the twigs hung with blown eggs, and nobody at all for a whole sequence", async (p) => {
    await until(p, () => T.decor("twigs").length === 1, null, 15000);
    const out = await p.evaluate(async () => {
      let actors = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 14000) { actors = Math.max(actors, document.querySelectorAll("#skyfolk-show [data-sf-actor]").length); await T.sleep(100); }
      return { actors, decor: [...document.querySelectorAll("[data-sf-decor]")].map((e) => e.dataset.sfDecor).filter((d) => d !== "caps") };
    });
    assert.equal(out.actors, 0, "no character");
    assert.deepEqual([...new Set(out.decor)], ["twigs"], "only the twigs");
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "afternoon"), timeout: 60000 });

  h.test("Holy Saturday by day: the neighbour and the child bring their bundles; the pile grows as each is put down", async (p) => {
    await until(p, () => document.querySelector('[data-os="pile"]'), null, 15000);
    assert.equal(await frameOf(p, "pile"), 0, "a few sticks");
    await seen(p, actor("neighbour"));
    const frames = await p.evaluate(async () => {
      const out = [], t0 = performance.now();
      while (performance.now() - t0 < 40000) {
        const e = document.querySelector('[data-os="pile"]'), f = e ? +e.dataset.frame : -1;
        if (f >= 0 && out[out.length - 1] !== f) out.push(f);
        if (f === 2) break;
        await T.sleep(50);
      }
      return out;
    });
    assert.deepEqual(frames, [0, 1, 2], "few sticks, half, full");
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-flames]").length), 0, "not lit by day");
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "morning"), timeout: 90000 });

  h.test("Holy Saturday at dusk: the neighbour lights the pile, the flames fade in slowly and the fire is still lit in the next sequence, with bread on sticks", async (p) => {
    await until(p, () => document.querySelector('[data-os="pile"]'), null, 15000);
    assert.equal(await frameOf(p, "pile"), 2, "the pile is full");
    await seen(p, actor("neighbour"));
    const ramp = await p.evaluate(async () => {
      await T.until(() => document.querySelector("[data-flames]"), 40000, 20);
      const e = document.querySelector("[data-flames]"), a = e.getAnimations().find((x) => x.effect.getKeyframes().some((k) => k.opacity != null));
      return a ? a.effect.getTiming().duration : 0;
    });
    assert.ok(ramp >= 1500, `the flames fade in over ${ramp} ms`);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="neighbour"] [data-look="stick"]'), null, 60000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-flames]").length), 1, "still burning");
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "dusk"), timeout: 120000 });

  h.test("Easter Sunday at dawn: the hare with its pannier hides dyed eggs half behind the cards, one fewer in the pannier for each", async (p) => {
    await seen(p, `${actor("hare")} [data-look="pannier"]`, 20000);
    const out = await p.evaluate(async () => {
      const eggs = [], pan = [], t0 = performance.now();
      while (performance.now() - t0 < 25000) {
        eggs.push(document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
        const i = document.querySelector('#skyfolk-show [data-look="pannier"] img');
        if (i) pan.push(Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)));
        await T.sleep(100);
      }
      return { eggs, pan };
    });
    assert.equal(out.eggs[0], 0, "none before the hare");
    assert.ok(Math.max(...out.eggs) >= 2, `hidden: ${Math.max(...out.eggs)}`);
    assert.ok(out.pan.length && Math.min(...out.pan) < out.pan[0], `the pannier empties: ${[...new Set(out.pan)]}`);
  }, { mode: "window", cfg: cfg("day:0", "sunny", "dawn"), timeout: 90000 });

  h.test("Easter Sunday morning: the lamb cake; a child finds eggs, each flies into the basket, which fills; the found ones stay found after a scroll", async (p) => {
    await until(p, () => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length >= 3 && document.querySelector('[data-os="cake"]'), null, 15000);
    assert.equal(await frameOf(p, "cake"), 0, "the cake whole");
    const start = await p.evaluate(() => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
    await seen(p, actor("child"));
    const out = await p.evaluate(async () => {
      const basket = [], t0 = performance.now();
      let low = 99;
      while (performance.now() - t0 < 30000) {
        low = Math.min(low, document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
        const i = document.querySelector('#skyfolk-show [data-look="basket"] img');
        if (i) basket.push(Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)));
        if (low <= 3 && basket.length && Math.max(...basket) > basket[0]) break;
        await T.sleep(100);
      }
      const before = document.querySelectorAll('[data-sf-decor="eggs"] .egg').length;
      await T.scrollBy(80);
      await T.sleep(600);
      await T.scrollBy(-80);
      await T.until(() => T.capOpacity() > 0.99 && T.decor("eggs").length, 10000);
      return { low, basket, before, after: document.querySelectorAll('[data-sf-decor="eggs"] .egg').length };
    });
    assert.ok(out.low < start, `found some (${start} → ${out.low})`);
    assert.ok(out.basket.length && Math.max(...out.basket) > out.basket[0], `the basket fills (${[...new Set(out.basket)]})`);
    assert.ok(out.after <= out.before, `the found ones stay found (${out.before} → ${out.after})`);
  }, { mode: "window", cfg: cfg("day:0", "sunny", "morning"), timeout: 90000 });

  h.test("Easter Monday: the full basket and the cut cake on the cards; a child walks past with the basket", async (p) => {
    await until(p, () => document.querySelector('[data-os="cake"]') && document.querySelector('[data-sf-decor="basket"] [data-basket] img'), null, 15000);
    assert.equal(await frameOf(p, "cake"), 1, "cut");
    assert.equal(await p.evaluate(() => { const i = document.querySelector('[data-sf-decor="basket"] [data-basket] img'); return Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)); }), 5, "full");
    await seen(p, `${actor("child")} [data-look="basket"]`);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="eggs"]').length), 0, "no eggs left out");
  }, { mode: "window", cfg: cfg("day:1", "cloudy", "afternoon"), timeout: 60000 });

  h.test("a storm at dusk: the neighbour comes under an umbrella, looks at the full pile and goes; it stays unlit, no flames", async (p) => {
    await until(p, () => document.querySelector('[data-os="pile"]'), null, 15000);
    assert.equal(await frameOf(p, "pile"), 2, "the pile is full");
    await seen(p, `${actor("neighbour")} [data-look="umbrella"]`, 30000);
    const flames = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 12000 && document.querySelector('#skyfolk-show [data-sf-actor="neighbour"]')) { n = Math.max(n, document.querySelectorAll('[data-flames], [data-sf-decor="pile"] .glow').length); await T.sleep(100); }
      return n + document.querySelectorAll("[data-flames]").length;
    });
    assert.equal(flames, 0, "not lit");
  }, { mode: "window", cfg: cfg("lead:1", "lightning-rainy", "dusk"), timeout: 90000 });

  // Two windows of one date, one sequence each, as the schedule plays them.
  const twice = (p, date, phase, part, watch) => p.evaluate(async ([date, phase, part, watch]) => {
    sfTest.SHOW.stop();
    sfTest.SHOW.FIRST = 1e9;
    sfTest.SHOW.runMs = () => 1;
    wb.setPreview({ date, condition: "sunny", phase });
    await T.until(T.decorSettled, 30000, 50);
    const first = await Promise.race([wb.playSeasonal(`ostern-de:${part}`), T.sleep(90000).then(() => "timeout")]);
    await T.until(() => !T.stage() && !document.querySelector('[data-sf-decor="eggs"],[data-sf-decor="pile"]'), 10000);
    const seen = { first, st: { ...wb.osDate.st }, spots: (wb.osDate.spots || []).map((s) => ({ frame: s.frame, found: s.found })) };
    let done = false;
    const second = wb.playSeasonal(`ostern-de:${part}`).then((v) => { done = v; });
    if (watch === "fire") {
      await T.until(() => document.querySelector('[data-os="pile"]'), 15000, 20);
      seen.flamesAtStart = !!document.querySelector("[data-flames]");
      seen.ramp = false;
      seen.stick = false;
      while (!done) {
        const f = document.querySelector("[data-flames]");
        if (f && f.getAnimations().some((a) => a.effect.getKeyframes().some((k) => k.opacity != null))) seen.ramp = true;
        seen.stick ||= !!document.querySelector('#skyfolk-show [data-look="stick"]');
        await T.sleep(50);
      }
    } else {
      await T.until(() => document.querySelector('[data-sf-decor="eggs"]'), 15000, 20);
      seen.drawn = document.querySelectorAll('[data-sf-decor="eggs"] .egg').length;
    }
    await second;
    return seen;
  }, [date, phase, part, watch]);

  h.test("over two windows: the fire lit in the first burns in the second from the start, with bread on sticks and no lighting again", async (p) => {
    const r = await twice(p, "2027-03-27", "dusk", "lead:1", "fire");
    assert.equal(r.first, true, "the first window played to its end");
    assert.equal(r.st.lit, true, "lit in the first");
    assert.equal(r.flamesAtStart, true, "burning as the second opens");
    assert.equal(r.ramp, false, "not lit again (no fade-in)");
    assert.equal(r.stick, true, "the bread scene");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-27", condition: "sunny", phase: "dusk" } }, timeout: 240000 });

  h.test("over two windows: the eggs found in the first stay found in the second (not drawn again), each keeping its egg", async (p) => {
    const r = await twice(p, "2027-03-28", "morning", "day:0", "eggs");
    assert.equal(r.first, true);
    const found = r.spots.filter((s) => s.found);
    assert.ok(found.length >= 1, `found in the first (${found.length})`);
    assert.ok(r.spots.every((s) => s.frame >= 0), "every spot keeps its egg, the found ones too");
    assert.equal(r.drawn, r.spots.length - found.length, "only those not found drawn in the second");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "sunny", phase: "morning" } }, timeout: 240000 });

  h.test("on its real dates: Holy Saturday 2027 is the lead-up with the pile; Easter Monday 2027 the day with the cut cake", async (p) => {
    await until(p, () => document.querySelector('[data-os="pile"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysToDay]; }), [ID, "lead", 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-27", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
  h.test("on its real dates: Easter Monday 2027", async (p) => {
    await until(p, () => document.querySelector('[data-os="cake"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 1]);
    assert.equal(await frameOf(p, "cake"), 1);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-29", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
