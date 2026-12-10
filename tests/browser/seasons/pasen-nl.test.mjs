// pasen-nl on the mock dashboard: on Good Friday only the branch, nobody
// for a whole sequence; on Holy Saturday the parent and the child sit at
// the table with brushes and the eggs in the cups are painted one at a
// time; on Easter Sunday at dawn the hare, with nothing on its back, hides
// eggs half behind the cards; in the morning the parent slices the loaf,
// then a child finds eggs and the basket fills, and the found ones stay
// found after a scroll; on Monday the sliced loaf and the full basket, and
// a child walks past with a full basket; over two windows of one date the
// eggs painted in the first stay painted in the second, which paints the
// rest, the loaf cut in the first is not cut again, and the eggs found in
// the first stay found; on cards with room for nobody the eggs are still
// painted and the loaf still cut; in the rain the two at the table carry no
// umbrella (indoors); and on its real dates. Scrolling, dialogs, keep-clear and
// teardown: the conformance suites and the eggs family's own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pasen-nl";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// Umbrellas on the stage, sampled every 100 ms until the scene ends (every
// actor gone after some came) or ms pass: { actors (the most at once),
// shown (samples with an umbrella in sight), hidden (samples with one put away) }.
const umbrellas = (p, ms = 60000) => p.evaluate(async (ms) => {
  const r = { actors: 0, shown: 0, hidden: 0 }, t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const n = document.querySelectorAll("#skyfolk-show [data-sf-actor]").length, u = [...document.querySelectorAll('#skyfolk-show [data-look="umbrella"]')];
    if (r.actors && !n) break;
    r.actors = Math.max(r.actors, n);
    if (u.some((e) => e.style.visibility !== "hidden")) r.shown++;
    if (u.some((e) => e.style.visibility === "hidden")) r.hidden++;
    await T.sleep(100);
  }
  return r;
}, ms);
const tableOf = (p) => p.evaluate(() => { const e = document.querySelector('[data-ps="table"]'); return e ? [+e.dataset.frame, +e.dataset.painted] : null; });

describe("pasen-nl", () => {
  h.test("Good Friday: the branch hung with eggs, and nobody at all for a whole sequence", async (p) => {
    await until(p, () => T.decor("branch").length === 1, null, 15000);
    const out = await p.evaluate(async () => {
      let actors = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 14000) { actors = Math.max(actors, document.querySelectorAll("#skyfolk-show [data-sf-actor]").length); await T.sleep(100); }
      return { actors, decor: [...document.querySelectorAll("[data-sf-decor]")].map((e) => e.dataset.sfDecor).filter((d) => d !== "caps") };
    });
    assert.equal(out.actors, 0, "no character");
    assert.deepEqual([...new Set(out.decor)], ["branch"], "only the branch");
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "afternoon"), timeout: 60000 });

  h.test("Holy Saturday: the parent and the child sit at the table with brushes; the eggs in the cups are painted one at a time, never unpainted", async (p) => {
    await until(p, () => document.querySelector('[data-ps="table"]'), null, 15000);
    assert.deepEqual(await tableOf(p), [0, 0], "the cups, four white eggs");
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="table"] [data-cup]').length), 4);
    // the painted count sampled from here, while the eggs are still white, so
    // a slow wait for the brushes below cannot miss the first egg
    const sampled = p.evaluate(async () => {
      const out = [], t0 = performance.now();
      while (performance.now() - t0 < 90000) {
        const e = document.querySelector('[data-ps="table"]'), n = e ? +e.dataset.painted : -1;
        if (n >= 0 && out[out.length - 1] !== n) out.push(n);
        if (n === 4) break;
        await T.sleep(50);
      }
      return out;
    });
    await seen(p, `${actor("parent")} [data-look="brush"]`, 30000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="brush"]')), "the child has a brush too");
    assert.deepEqual(await sampled, [0, 1, 2, 3, 4], "one at a time, up to four");
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "morning"), timeout: 150000 });

  h.test("Easter Sunday at dawn: the hare, with nothing on its back, leaves eggs half behind the cards", async (p) => {
    await seen(p, actor("hare"), 20000);
    const out = await p.evaluate(async () => {
      const eggs = [], t0 = performance.now();
      let pannier = false;
      while (performance.now() - t0 < 25000) {
        eggs.push(document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
        pannier ||= !!document.querySelector('#skyfolk-show [data-look="pannier"]');
        await T.sleep(100);
      }
      return { eggs, pannier };
    });
    assert.equal(out.eggs[0], 0, "none before the hare");
    assert.ok(Math.max(...out.eggs) >= 2, `left: ${Math.max(...out.eggs)}`);
    assert.equal(out.pannier, false, "no pannier");
  }, { mode: "window", cfg: cfg("day:0", "sunny", "dawn"), timeout: 90000 });

  h.test("Easter Sunday morning: the parent slices the loaf with the knife; a child finds eggs, each flies into the basket, which fills; the found ones stay found after a scroll", async (p) => {
    await until(p, () => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length >= 3 && document.querySelector('[data-ps="table"]'), null, 15000);
    assert.equal((await tableOf(p))[0], 1, "the loaf whole");
    await seen(p, `${actor("parent")} [data-look="knife"]`, 30000);
    await until(p, () => { const e = document.querySelector('[data-ps="table"]'); return e && e.dataset.frame === "2"; }, null, 20000);
    const start = await p.evaluate(() => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
    await seen(p, actor("child"), 30000);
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
      return { low, basket, before, after: document.querySelectorAll('[data-sf-decor="eggs"] .egg').length, table: +document.querySelector('[data-ps="table"]').dataset.frame };
    });
    assert.ok(out.low < start, `found some (${start} → ${out.low})`);
    assert.ok(out.basket.length && Math.max(...out.basket) > out.basket[0], `the basket fills (${[...new Set(out.basket)]})`);
    assert.ok(out.after <= out.before, `the found ones stay found (${out.before} → ${out.after})`);
    assert.equal(out.table, 2, "the loaf stays sliced");
  }, { mode: "window", cfg: cfg("day:0", "sunny", "morning"), timeout: 120000 });

  h.test("Easter Monday: the sliced loaf and the full basket on the cards; a child walks past with the basket", async (p) => {
    await until(p, () => document.querySelector('[data-ps="table"]') && document.querySelector('[data-sf-decor="basket"] [data-basket] img'), null, 15000);
    assert.equal((await tableOf(p))[0], 2, "sliced");
    assert.equal(await p.evaluate(() => { const i = document.querySelector('[data-sf-decor="basket"] [data-basket] img'); return Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)); }), 5, "full");
    await seen(p, `${actor("child")} [data-look="basket"]`);
    assert.equal(await p.evaluate(() => { const i = document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="basket"] img'); return Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)); }), 5, "the child's basket full");
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="eggs"]').length), 0, "no eggs left out");
  }, { mode: "window", cfg: cfg("day:1", "cloudy", "afternoon"), timeout: 60000 });

  // Two windows of one date, one sequence each, as the schedule plays them
  // (room: the cards' room capped, px; condition: the weather).
  const twice = (p, date, phase, part, o = {}) => p.evaluate(async ([date, phase, part, o]) => {
    sfTest.SHOW.stop();
    sfTest.SHOW.FIRST = 1e9;
    sfTest.SHOW.runMs = () => 1;
    wb.psDate = null; // the date starts afresh
    wb.setPreview({ date, condition: o.condition || "sunny", phase });
    await T.until(T.decorSettled, 30000, 50);
    const forPass = sfTest.DECOR.forPass;
    if (o.room) sfTest.DECOR.forPass = (w) => { const c = forPass.call(sfTest.DECOR, w); return Object.assign(c.map((k) => ({ ...k, room: Math.min(k.room, o.room) })), { clear: c.clear, root: c.root, standIn: c.standIn }); };
    const first = await Promise.race([wb.playSeasonal(`pasen-nl:${part}`), T.sleep(90000).then(() => "timeout")]);
    if (o.once) { sfTest.DECOR.forPass = forPass; return { first, st: { ...wb.psDate.st } }; }
    await T.until(() => !T.stage() && !document.querySelector('[data-sf-decor="table"]'), 10000);
    const found = () => (wb.psDate.spots || []).filter((s) => s.found).length;
    const seen = { first, st: { ...wb.psDate.st }, found: found(), brush: false, knife: false };
    let done = false;
    const second = wb.playSeasonal(`pasen-nl:${part}`).then((v) => { done = v; });
    await T.until(() => document.querySelector('[data-ps="table"]'), 15000, 20);
    const t = document.querySelector('[data-ps="table"]');
    seen.atStart = [+t.dataset.frame, +t.dataset.painted];
    seen.eggsAtStart = document.querySelectorAll('[data-sf-decor="eggs"] .egg').length;
    while (!done) {
      seen.brush ||= !!document.querySelector('#skyfolk-show [data-look="brush"]');
      seen.knife ||= !!document.querySelector('#skyfolk-show [data-look="knife"]');
      await T.sleep(50);
    }
    await second;
    sfTest.DECOR.forPass = forPass;
    return { ...seen, st2: { ...wb.psDate.st }, found2: found(), n: (wb.psDate.spots || []).length };
  }, [date, phase, part, o]);

  h.test("over two windows: the two eggs painted in the first stay painted in the second, which paints the other two", async (p) => {
    const r = await twice(p, "2027-03-27", "afternoon", "lead:1");
    assert.equal(r.first, true, "the first window played to its end");
    assert.equal(r.st.painted, 2, "two painted in the first");
    assert.deepEqual(r.atStart, [0, 2], "painted as the second opens");
    assert.deepEqual([r.brush, r.st2.painted], [true, 4], "the other two painted in the second");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-27", condition: "sunny", phase: "afternoon" } }, timeout: 240000 });

  h.test("over two windows of Easter Sunday afternoon: the eggs found in the first stay found in the second, which finds more", async (p) => {
    const r = await twice(p, "2027-03-28", "afternoon", "day:0");
    assert.equal(r.first, true);
    assert.ok(r.found >= 1, `found in the first: ${r.found}`);
    assert.equal(r.eggsAtStart, r.n - r.found, `only the ones not found as the second opens (${r.eggsAtStart} of ${r.n})`);
    assert.ok(r.found2 > r.found, `more found in the second (${r.found} → ${r.found2})`);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "sunny", phase: "afternoon" } }, timeout: 240000 });

  h.test("cards with room for nobody: in the rain the eggs are still painted on Saturday and the loaf still cut on Sunday morning", async (p) => {
    const sat = await twice(p, "2027-03-27", "afternoon", "lead:1", { room: 16, condition: "rainy", once: true });
    assert.deepEqual([sat.first, sat.st.painted], [true, 4]);
    const sun = await twice(p, "2027-03-28", "morning", "day:0", { room: 16, condition: "rainy", once: true });
    assert.deepEqual([sun.first, sun.st.sliced], [true, true]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-27", condition: "rainy", phase: "afternoon" } }, timeout: 240000 });

  h.test("in the rain the two painting at the table are indoors: no umbrella", async (p) => {
    await seen(p, actor("parent"), 30000);
    const r = await umbrellas(p);
    assert.ok(r.actors >= 2, `the two came: ${JSON.stringify(r)}`);
    assert.deepEqual([r.shown, r.hidden], [0, 0], "no umbrella at all");
  }, { mode: "window", cfg: cfg("lead:1", "rainy", "afternoon"), timeout: 120000 });

  h.test("over two windows: the loaf cut in the first window is sliced from the start of the second, and not cut again", async (p) => {
    const r = await twice(p, "2027-03-28", "morning", "day:0");
    assert.equal(r.first, true);
    assert.equal(r.st.sliced, true, "cut in the first");
    assert.equal(r.atStart[0], 2, "sliced as the second opens");
    assert.equal(r.knife, false, "no knife in the second");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "sunny", phase: "morning" } }, timeout: 240000 });

  h.test("on its real dates: Holy Saturday 2027 is the lead-up with the table and its cups", async (p) => {
    await until(p, () => document.querySelector('[data-ps="table"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysToDay]; }), [ID, "lead", 1]);
    assert.equal((await tableOf(p))[0], 0);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-27", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
  h.test("on its real dates: Easter Monday 2027, the sliced loaf", async (p) => {
    await until(p, () => document.querySelector('[data-ps="table"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 1]);
    assert.equal((await tableOf(p))[0], 2);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-29", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
