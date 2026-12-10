// easter-us on the mock dashboard: in the small hours of Holy Saturday
// only the two hats, nobody for a whole sequence; by day a child turns each
// hat into a nest of grass; on Easter Sunday at dawn the hare with its
// basket on its back hides pastel eggs half behind the cards, fills the
// nests and sets its basket down; in the morning a child finds eggs and its
// basket fills, and the found ones stay found after a scroll; on Easter
// Monday two children push rolling eggs along the lawn with long-handled
// spoons towards the finish stake, and the first there hops; over two
// windows of one date the nests made in the first stand made in the second
// (the look, no making again) and the eggs found stay found; a window that
// passes from dawn into the morning shows the nests filled; on cards with
// room for nobody the nests are still made; in the rain the child at the
// hats is indoors (no umbrella); and on its
// real dates. Scrolling,
// dialogs, keep-clear and teardown: the conformance suites and the eggs
// family's own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "easter-us";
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
const nests = (p) => p.evaluate(() => [...document.querySelectorAll('[data-eu="nest"]')].map((e) => [+e.dataset.made, +e.dataset.filled]));

describe("easter-us", () => {
  h.test("Holy Saturday in the small hours: the straw hat and the bonnet as they sit, and nobody for a whole sequence", async (p) => {
    await until(p, () => T.decor("nest-hat").length === 1 && T.decor("nest-bonnet").length === 1, null, 15000);
    const out = await p.evaluate(async () => {
      let actors = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 14000) { actors = Math.max(actors, document.querySelectorAll("#skyfolk-show [data-sf-actor]").length); await T.sleep(100); }
      return { actors, decor: [...new Set([...document.querySelectorAll("[data-sf-decor]")].map((e) => e.dataset.sfDecor))].filter((d) => d !== "caps").sort() };
    });
    assert.equal(out.actors, 0, "no character");
    assert.deepEqual(out.decor, ["nest-bonnet", "nest-hat"], "only the hats");
    assert.deepEqual(await nests(p), [[0, 0], [0, 0]], "as they sit");
  }, { mode: "window", cfg: cfg("lead", "clear-night", "night", { rising: true }), timeout: 60000 });

  h.test("Holy Saturday by day: a child walks to each hat, stoops, and it turns over full of grass; the marks are kept for the date", async (p) => {
    await until(p, () => document.querySelectorAll('[data-eu="nest"]').length === 2, null, 15000);
    assert.deepEqual(await nests(p), [[0, 0], [0, 0]], "hats at first");
    await seen(p, actor("child"));
    const made = await p.evaluate(async () => {
      const out = [], t0 = performance.now();
      while (performance.now() - t0 < 45000) {
        const n = document.querySelectorAll('[data-eu="nest"][data-made="1"]').length;
        if (out[out.length - 1] !== n) out.push(n);
        if (n === 2) break;
        await T.sleep(50);
      }
      return { out, st: wb.euDate.st.made };
    });
    assert.deepEqual(made.out, [0, 1, 2], "one nest, then the other");
    assert.deepEqual(made.st, [true, true]);
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning"), timeout: 90000 });

  h.test("Easter Sunday at dawn: the hare with its basket hides pastel eggs half behind the cards, fills the nests, then sets its basket down full", async (p) => {
    await seen(p, `${actor("hare")} [data-look="pannier"]`, 20000);
    const out = await p.evaluate(async () => {
      const eggs = [], filled = [], t0 = performance.now();
      let carried = null;
      while (performance.now() - t0 < 80000) {
        eggs.push(document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
        filled.push(document.querySelectorAll('[data-eu="nest"][data-filled="1"]').length);
        if (document.querySelector('[data-sf-decor="basket"] [data-basket]')) { carried = !!document.querySelector('#skyfolk-show [data-sf-actor="hare"] [data-look="pannier"]'); break; }
        await T.sleep(100);
      }
      const i = document.querySelector('[data-sf-decor="basket"] [data-basket] img');
      return { eggs, filled, carried, fill: i ? Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)) : -1, st: wb.euDate.st };
    });
    assert.equal(out.eggs[0], 0, "none before the hare");
    assert.ok(Math.max(...out.eggs) >= 2, `hidden: ${Math.max(...out.eggs)}`);
    assert.equal(out.filled[0], 0, "the nests empty before the hare");
    assert.equal(Math.max(...out.filled), 2, "both nests filled");
    assert.equal(out.carried, false, "the basket is no longer on its back");
    assert.equal(out.fill, 5, "set down full");
    assert.deepEqual([out.st.filled, out.st.basket], [[true, true], true]);
  }, { mode: "window", cfg: cfg("day:0", "sunny", "dawn"), timeout: 120000 });

  h.test("Easter Sunday morning: the nests full and the hare's basket standing; a child finds eggs, each flies into its basket, which fills; the found ones stay found after a scroll", async (p) => {
    await until(p, () => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length >= 3 && document.querySelector('[data-sf-decor="basket"] [data-basket]'), null, 15000);
    assert.deepEqual(await nests(p), [[1, 1], [1, 1]], "the nests made and filled");
    const start = await p.evaluate(() => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
    await seen(p, actor("child"));
    const out = await p.evaluate(async () => {
      const basket = [], t0 = performance.now();
      let low = 99;
      while (performance.now() - t0 < 30000) {
        low = Math.min(low, document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
        const i = document.querySelector('#skyfolk-show [data-look="basket"] img');
        if (i) basket.push(Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)));
        if (basket.length && Math.max(...basket) > basket[0]) break;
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

  h.test("Easter Monday: the lawn with its finish stake; two children with long-handled spoons push rolling eggs along it towards the stake", async (p) => {
    await until(p, () => document.querySelector('[data-sf-decor="lawn"] [data-eu="finish"]'), null, 15000);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="child"] [data-look="spoon"]').length === 2, null, 20000);
    const out = await p.evaluate(async () => {
      const xs = new Map(), t0 = performance.now();
      let rolling = 0;
      while (performance.now() - t0 < 12000) {
        document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (+getComputedStyle(el).opacity > 0.5) xs.set(el, [...(xs.get(el) || []), r.left + r.width / 2]);
        });
        rolling = Math.max(rolling, [...document.querySelectorAll('#skyfolk-show [data-look="egg"] img')].filter((i) => i.getAnimations().length).length);
        await T.sleep(100);
      }
      const stake = document.querySelector('[data-eu="finish"]').getBoundingClientRect();
      return { moved: [...xs.values()].map((v) => Math.max(...v) - Math.min(...v)), ends: [...xs.values()].map((v) => [v[0], v[v.length - 1]]), stake: stake.left, rolling };
    });
    assert.equal(out.moved.length, 2, "two children");
    for (const m of out.moved) assert.ok(m >= 60, `pushed along the lawn: ${out.moved}`);
    for (const [a, b] of out.ends) assert.ok(a < out.stake && b > a, `from the far end towards the stake: ${a} → ${b}, the stake at ${out.stake}`);
    assert.ok(out.rolling >= 1, "the eggs roll over as they go");
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="eggs"], [data-sf-decor^="nest"]').length), 0, "no eggs or nests on Monday");
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="basket"] [data-basket]').length), 1, "the hare's basket still standing");
  }, { mode: "window", cfg: cfg("day:1", "cloudy", "afternoon"), timeout: 60000 });

  h.test("Easter Monday: the first child at the finish stake hops; the other does not", async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="child"] [data-look="spoon"]').length === 2, null, 30000);
    const out = await p.evaluate(async () => {
      const stake = document.querySelector('[data-eu="finish"]').getBoundingClientRect(), ys = new Map(), t0 = performance.now();
      // a hop: up from the lawn and down again on the spot (x unchanged), near the stake; the jump off at the end moves along
      const hop = () => [...ys.values()].map((v) => {
        const near = v.filter((q) => q.x > stake.left - 70), n = new Map();
        near.forEach((q) => n.set(Math.round(q.y), (n.get(Math.round(q.y)) || 0) + 1));
        const ground = [...n.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
        let at = null, up = 0;
        for (const q of near) {
          if (Math.abs(q.y - ground) <= 1) at = q.x;
          else if (q.y < ground && at != null && Math.abs(q.x - at) <= 1.5) up = Math.max(up, ground - q.y);
          else at = null;
        }
        return up;
      });
      while (performance.now() - t0 < 45000) {
        const kids = document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]');
        kids.forEach((el) => { const r = el.getBoundingClientRect(); ys.set(el, [...(ys.get(el) || []), { x: r.left + r.width / 2, y: r.bottom }]); });
        if (!kids.length && ys.size) break;
        await T.sleep(30);
      }
      return hop().sort((a, b) => b - a);
    });
    assert.equal(out.length, 2, "two children");
    assert.ok(out[0] >= 8, `the first hops at the stake (${out})`);
    assert.ok(out[1] <= 3, `the other does not (${out})`);
  }, { mode: "window", cfg: cfg("day:1", "sunny", "afternoon"), timeout: 90000 });

  // Two windows of one date, one sequence each, as the schedule plays them.
  const twice = (p, date, phase, part, watch) => p.evaluate(async ([date, phase, part, watch]) => {
    sfTest.SHOW.stop();
    sfTest.SHOW.FIRST = 1e9;
    sfTest.SHOW.runMs = () => 1;
    wb.setPreview({ date, condition: "sunny", phase });
    await T.until(T.decorSettled, 30000, 50);
    const first = await Promise.race([wb.playSeasonal(`easter-us:${part}`), T.sleep(90000).then(() => "timeout")]);
    await T.until(() => !T.stage() && !document.querySelector('[data-sf-decor="eggs"],[data-sf-decor^="nest"]'), 10000);
    const seen = { first, st: JSON.parse(JSON.stringify(wb.euDate.st)), spots: (wb.euDate.spots || []).map((s) => ({ frame: s.frame, found: s.found })) };
    const second = wb.playSeasonal(`easter-us:${part}`);
    if (watch === "nests") {
      await T.until(() => document.querySelectorAll('[data-eu="nest"]').length === 2, 15000, 20);
      seen.madeAtStart = document.querySelectorAll('[data-eu="nest"][data-made="1"]').length;
    } else {
      await T.until(() => document.querySelector('[data-sf-decor="eggs"]'), 15000, 20);
      seen.drawn = document.querySelectorAll('[data-sf-decor="eggs"] .egg').length;
    }
    await second;
    return seen;
  }, [date, phase, part, watch]);

  h.test("over two windows: the nests made in the first stand made in the second from the start", async (p) => {
    const r = await twice(p, "2027-03-27", "afternoon", "lead", "nests");
    assert.equal(r.first, true, "the first window played to its end");
    assert.deepEqual(r.st.made, [true, true], "made in the first");
    assert.equal(r.madeAtStart, 2, "nests as the second opens");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-27", condition: "sunny", phase: "afternoon" } }, timeout: 240000 });

  h.test("over two windows: the eggs found in the first stay found in the second (not drawn again), each keeping its egg", async (p) => {
    const r = await twice(p, "2027-03-28", "morning", "day:0", "eggs");
    assert.equal(r.first, true);
    const found = r.spots.filter((s) => s.found);
    assert.ok(found.length >= 1, `found in the first (${found.length})`);
    assert.ok(r.spots.every((s) => s.frame >= 0), "every spot keeps its egg, the found ones too");
    assert.equal(r.drawn, r.spots.length - found.length, "only those not found drawn in the second");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "sunny", phase: "morning" } }, timeout: 240000 });

  h.test("a window that passes from dawn into the morning: the nests drawn empty at dawn show filled once it is morning", async (p) => {
    const r = await p.evaluate(async () => {
      sfTest.SHOW.stop();
      sfTest.SHOW.FIRST = 1e9;
      sfTest.SHOW.runMs = () => 120000;
      wb.euDate = null;
      wb.setPreview({ date: "2027-03-28", condition: "sunny", phase: "dawn" });
      await T.until(T.decorSettled, 30000, 50);
      // nobody can walk the cards, so the hare fills no nest at dawn
      const forPass = sfTest.DECOR.forPass;
      sfTest.DECOR.forPass = (w) => { const c = forPass.call(sfTest.DECOR, w); return Object.assign(c.map((k) => ({ ...k, room: 10 })), { clear: c.clear, root: c.root, standIn: c.standIn }); };
      const filled = () => document.querySelectorAll('[data-eu="nest"][data-filled="1"]').length;
      const play = wb.playSeasonal("easter-us:day:0");
      await T.until(() => document.querySelectorAll('[data-eu="nest"]').length === 2, 15000, 20);
      const run = sfTest.SHOW.run, atDawn = filled();
      wb.setPreview({ date: "2027-03-28", condition: "sunny", phase: "morning" });
      await T.until(() => filled() === 2 || sfTest.SHOW.run !== run, 60000, 50).catch(() => {});
      const out = { atDawn, morning: filled(), same: sfTest.SHOW.run === run, st: wb.euDate.st.filled };
      sfTest.SHOW.stop();
      await play;
      sfTest.DECOR.forPass = forPass;
      return out;
    });
    assert.deepEqual(r, { atDawn: 0, morning: 2, same: true, st: [true, true] });
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "sunny", phase: "dawn" } }, timeout: 180000 });

  h.test("in the rain the child making the nests in the hats is indoors: no umbrella", async (p) => {
    await seen(p, actor("child"), 30000);
    const r = await umbrellas(p);
    assert.ok(r.actors >= 1, JSON.stringify(r));
    assert.deepEqual([r.shown, r.hidden], [0, 0], "no umbrella at all");
  }, { mode: "window", cfg: cfg("lead", "rainy", "afternoon"), timeout: 120000 });

  h.test("cards with room for nobody: in the rain the nests are still made on Saturday", async (p) => {
    const r = await p.evaluate(async () => {
      sfTest.SHOW.stop();
      sfTest.SHOW.FIRST = 1e9;
      sfTest.SHOW.runMs = () => 1;
      wb.euDate = null;
      wb.setPreview({ date: "2027-03-27", condition: "rainy", phase: "afternoon" });
      await T.until(T.decorSettled, 30000, 50);
      const forPass = sfTest.DECOR.forPass;
      sfTest.DECOR.forPass = (w) => { const c = forPass.call(sfTest.DECOR, w); return Object.assign(c.map((k) => ({ ...k, room: Math.min(k.room, 16) })), { clear: c.clear, root: c.root, standIn: c.standIn }); };
      const first = await Promise.race([wb.playSeasonal("easter-us:lead"), T.sleep(90000).then(() => "timeout")]);
      sfTest.DECOR.forPass = forPass;
      return { first, made: wb.euDate.st.made };
    });
    assert.deepEqual(r, { first: true, made: [true, true] });
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-27", condition: "rainy", phase: "afternoon" } }, timeout: 150000 });

  h.test("on its real dates: Holy Saturday 2027 is the lead-up with the hats", async (p) => {
    await until(p, () => document.querySelector('[data-eu="nest"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysToDay]; }), [ID, "lead", 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-27", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
  h.test("on its real dates: Easter Monday 2027 is the second day with the lawn", async (p) => {
    await until(p, () => document.querySelector('[data-sf-decor="lawn"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-29", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
