// vaskrs-rs on the mock dashboard: on Good Friday the woman of the house
// sets the first red egg on its shelf, then nobody for a whole sequence; on
// Holy Saturday the basket fills one dyed egg at a time; on Easter Sunday at
// dawn the red egg is laid in the wash-water and the child washes; in the
// afternoon two eggs are tapped and one cracks; on Easter Monday a guest is
// given a dyed egg at the round bread, then a child finds hidden eggs, which
// stay found after a scroll; over two windows of Good Friday the egg set in
// the first stands on its shelf in the second, with nobody; and on its real
// dates. Scrolling, dialogs, keep-clear and teardown: the conformance suites
// and the eggs family's own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vaskrs-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, seasonal_run: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The frame an image shows in its window (its translateX over the frame's width).
const FRAME = `(i, w) => Math.round(-parseFloat(/translateX\\((-?[\\d.]+)px/.exec(i.style.transform)[1]) / w) || 0`;

describe("vaskrs-rs", () => {
  h.test("Good Friday: the woman of the house sets the first red egg on its shelf, then nobody for a whole sequence", async (p) => {
    await until(p, () => T.decor("shelf").length === 1 && T.decor("pot").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="shelf"] [data-guard]').length), 0, "the shelf empty");
    await seen(p, actor("mother"));
    await until(p, () => document.querySelector('[data-sf-decor="shelf"] [data-guard]'), null, 40000);
    assert.equal(await p.evaluate(() => wb.vkDate.st.guard), true, "marked as it is set");
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="mother"]'), null, 20000);
    const out = await p.evaluate(async () => {
      let actors = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 12000) { actors = Math.max(actors, document.querySelectorAll("#skyfolk-show [data-sf-actor]").length); await T.sleep(100); }
      return { actors, guard: document.querySelectorAll('[data-sf-decor="shelf"] [data-guard]').length };
    });
    assert.deepEqual(out, { actors: 0, guard: 1 }, "quiet, the egg on its shelf");
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "afternoon"), timeout: 90000 });

  h.test("Holy Saturday: dyed eggs carried from the pot, the basket filling one at a time", async (p) => {
    await until(p, () => document.querySelector('[data-sf-decor="basket"] [data-basket] img') && T.decor("pot").length, null, 15000);
    await seen(p, `${actor("mother")} [data-look="egg"]`, 30000);
    const fills = await p.evaluate(async (F) => {
      const frame = eval(F), out = [], t0 = performance.now();
      while (performance.now() - t0 < 50000) {
        const i = document.querySelector('[data-sf-decor="basket"] [data-basket] img'), f = i ? frame(i, i.width / 6) : -1;
        if (f >= 0 && out[out.length - 1] !== f) out.push(f);
        if (f >= 3) break;
        await T.sleep(50);
      }
      return out;
    }, FRAME);
    assert.deepEqual(fills.slice(0, 4), [0, 1, 2, 3], "one at a time");
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "morning"), timeout: 90000 });

  h.test("Easter Sunday at dawn: the red egg laid in the bowl of water with sprigs, then the child washes in it", async (p) => {
    await until(p, () => document.querySelector('[data-vk="basin"]'), null, 15000);
    assert.equal(await p.evaluate(() => document.querySelector('[data-vk="basin"]').dataset.frame), "0", "water only");
    await seen(p, `${actor("mother")} [data-look="egg"]`, 20000);
    await until(p, () => document.querySelector('[data-sf-decor="basin"] [data-guard]'), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelector('[data-vk="basin"]').dataset.frame), "1", "the sprigs");
    await seen(p, actor("child"), 30000);
    await until(p, () => wb.vkDate.st.washed === true, null, 30000);
  }, { mode: "window", cfg: cfg("day:0", "sunny", "dawn"), timeout: 120000 });

  h.test("Easter Sunday afternoon: the woman and the child tap their eggs at the basket and one cracks", async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-look="egg"]').length === 2, null, 30000);
    const out = await p.evaluate(async (F) => {
      const frame = eval(F), t0 = performance.now();
      let whole = 0, cracked = 0;
      while (performance.now() - t0 < 15000 && !cracked) {
        const f = [...document.querySelectorAll('#skyfolk-show [data-look="egg"] img')].map((i) => frame(i, i.parentNode.offsetWidth));
        whole = Math.max(whole, f.filter((x) => x < 5).length);
        cracked = Math.max(cracked, f.filter((x) => x >= 5 && x < 10).length);
        await T.sleep(50);
      }
      return { whole, cracked };
    }, FRAME);
    assert.equal(out.whole, 2, "both whole at first");
    assert.equal(out.cracked, 1, "one cracked");
  }, { mode: "window", cfg: cfg("day:0", "cloudy", "afternoon"), timeout: 90000 });

  h.test("Easter Monday: the round bread; a guest is given a dyed egg, then a child finds hidden eggs, which stay found after a scroll", async (p) => {
    await until(p, () => document.querySelector('[data-vk="bread"]') && document.querySelectorAll('[data-sf-decor="eggs"] .egg').length >= 3, null, 15000);
    const start = await p.evaluate(() => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
    await seen(p, `${actor("guest")} [data-look="egg"]`, 30000);
    assert.equal(await p.evaluate(() => wb.vkDate.st.visit), true, "the visit marked");
    await seen(p, actor("child"), 40000);
    const out = await p.evaluate(async () => {
      const t0 = performance.now();
      let low = 99;
      while (performance.now() - t0 < 30000 && low >= 5) { low = Math.min(low, document.querySelectorAll('[data-sf-decor="eggs"] .egg').length); await T.sleep(100); }
      const found = wb.vkDate.spots.filter((s) => s.found).length;
      await T.scrollBy(80);
      await T.sleep(600);
      await T.scrollBy(-80);
      await T.until(() => T.capOpacity() > 0.99 && T.decor("eggs").length, 10000);
      return { low, found, after: document.querySelectorAll('[data-sf-decor="eggs"] .egg').length, n: wb.vkDate.spots.length };
    });
    assert.ok(out.low < start, `found some (${start} → ${out.low})`);
    assert.ok(out.found >= 1, `marked (${out.found})`);
    assert.ok(out.after <= out.n - out.found, `the found ones stay found (${out.after} of ${out.n}, ${out.found} found)`);
  }, { mode: "window", cfg: cfg("day:1", "sunny", "afternoon"), timeout: 120000 });

  h.test("over two windows of Good Friday: the egg set in the first stands on its shelf from the start of the second, and nobody comes", async (p) => {
    const r = await p.evaluate(async () => {
      sfTest.SHOW.stop();
      sfTest.SHOW.FIRST = 1e9;
      sfTest.SHOW.runMs = () => 1;
      wb.setPreview({ date: "2028-04-14", condition: "sunny", phase: "morning" });
      await T.until(T.decorSettled, 30000, 50);
      const first = await Promise.race([wb.playSeasonal("vaskrs-rs:lead:0"), T.sleep(90000).then(() => "timeout")]);
      await T.until(() => !T.stage() && !document.querySelector('[data-sf-decor="shelf"]'), 10000);
      const out = { first, guard: wb.vkDate.st.guard, actors: 0 };
      let done = false;
      const second = wb.playSeasonal("vaskrs-rs:lead:0").then(() => { done = true; });
      await T.until(() => document.querySelector('[data-sf-decor="shelf"]'), 15000, 20);
      out.atStart = !!document.querySelector('[data-sf-decor="shelf"] [data-guard]');
      while (!done) { out.actors = Math.max(out.actors, document.querySelectorAll("#skyfolk-show [data-sf-actor]").length); await T.sleep(100); }
      await second;
      return out;
    });
    assert.deepEqual(r, { first: true, guard: true, actors: 0, atStart: true });
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-04-14", condition: "sunny", phase: "morning" } }, timeout: 240000 });

  h.test("on its real dates: Good Friday 2028 is the first lead-up day, with the pot", async (p) => {
    await until(p, () => document.querySelector('[data-vk="pot"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysToDay]; }), [ID, "lead", 2]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-04-14", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
  h.test("on its real dates: Easter Tuesday 2028 is the third day, with the bread", async (p) => {
    await until(p, () => document.querySelector('[data-vk="bread"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 2]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-04-18", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
