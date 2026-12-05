// nova-godina-rs on the mock dashboard: on the 31st in the morning a
// parent puts the star on the dressed tree; in the afternoon Deda Mraz
// walks to the tree and a child takes the paketić from his hand; at night
// Deda Mraz comes first, then the family stands by the clock, the clock
// strikes twelve and fireworks go up, never over the family, the tree or
// the clock; on one card (no tree) he walks past and the midnight still comes; in the small hours of the 1st the grandmother walks home, the
// clock past twelve; on the 2nd by day in snow the grandmother and the
// child walk past the tree. Scrolling, dialogs, keep-clear and teardown:
// the conformance suites and the families' own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "nova-godina-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The tree's stage (-1: no tree); the clock's frame (-1: no clock; 0 near twelve, 1 twelve, 2 past).
const stage = (p) => p.evaluate(() => { const d = sfTest.SHOW.run && sfTest.SHOW.run["sfTree:tree"]; return d && !d.dead ? d.data.stage : -1; });
const clockOf = (p) => p.evaluate(() => { const e = document.querySelector("[data-clock]"); return e ? +e.dataset.clock : -1; });
const fire = (p) => p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fw]").length);

describe("nova-godina-rs", () => {
  h.test("31 Dec in the morning: the tree dressed without its star; a parent puts the star on", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run["sfTree:tree"], null, 15000);
    assert.equal(await stage(p), 2, "baubles and lights, no star yet");
    await seen(p, actor("parent"));
    await until(p, () => sfTest.SHOW.run["sfTree:tree"].data.stage === 3, null, 60000);
    assert.deepEqual([await clockOf(p), await fire(p)], [-1, 0], "no clock and no fireworks by day");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("31 Dec in the afternoon: Deda Mraz walks to the tree; a child comes, the paketić passes from his hand to the child's", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run["sfTree:tree"], null, 15000);
    assert.equal(await stage(p), 3, "the star on");
    await seen(p, actor("deda-mraz"));
    // recorded in the page: who holds the packet, step by step, and how far from the tree he gives it
    const out = await p.evaluate(async () => {
      const steps = [], t0 = performance.now();
      let near = null;
      while (performance.now() - t0 < 60000) {
        const m = document.querySelector('#skyfolk-show [data-sf-actor="deda-mraz"]'), k = document.querySelector('#skyfolk-show [data-sf-actor="kid"]');
        const now = m && m.querySelector('img[data-look="packet"]') ? "mraz" : k && k.querySelector('img[data-look="packet"]') ? "kid" : k ? "kid-empty" : "none";
        if (steps[steps.length - 1] !== now) steps.push(now);
        if (now === "mraz" && near == null) {
          const t = T.decor("tree")[0].getBoundingClientRect(), r = m.getBoundingClientRect();
          near = Math.max(0, t.left - r.right, r.left - t.right);
        }
        if (now === "kid") break;
        await T.sleep(50);
      }
      return { steps, near };
    });
    assert.deepEqual(out.steps.slice(-3), ["kid-empty", "mraz", "kid"], `the child comes, he holds the packet out, the child has it: ${out.steps.join(" > ")}`);
    assert.ok(out.near != null && out.near < 90, `given by the tree: ${out.near} px from it`);
    assert.deepEqual([await clockOf(p), await fire(p)], [-1, 0], "no clock and no fireworks by day");
    // the child runs off the card's edge and jumps off the screen; he walks on
    await until(p, (s) => { const e = document.querySelector(s), r = e && e.getBoundingClientRect(); return !e || r.right < 0 || r.left > innerWidth || r.top > innerHeight; }, actor("kid"), 20000);
  }, { mode: "window", cfg: cfg("day", "cloudy", "afternoon"), timeout: 120000 });

  h.test("31 Dec at night: Deda Mraz first; then the clock strikes twelve by the family and fireworks go up, never over them, the tree or the clock", async (p) => {
    await until(p, () => document.querySelector("[data-clock]"), null, 15000);
    assert.equal(await clockOf(p), 0, "near twelve");
    await seen(p, actor("deda-mraz"), 20000);
    await seen(p, actor("granny"), 90000);
    const out = await p.evaluate(async () => {
      const bad = new Set(), kinds = new Set(), clocks = new Set(), cheers = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 40000) {
        const c = document.querySelector("[data-clock]");
        if (c) clocks.add(+c.dataset.clock);
        const watchers = ["parent", "granny", "kid"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)).filter(Boolean).map((e) => e.getBoundingClientRect());
        for (const id of ["tree", "clock"]) for (const e of T.decor(id)) watchers.push(e.getBoundingClientRect());
        const img = document.querySelector('#skyfolk-show [data-sf-actor="granny"] img.st');
        if (img) cheers.add(img.style.transform);
        for (const e of document.querySelectorAll("#skyfolk-show [data-fw]")) {
          const r = e.getBoundingClientRect(), k = e.dataset.fw;
          if (+getComputedStyle(e).opacity < 0.02 || !r.width) continue;
          kinds.add(k);
          if (!("sfFixed" in e.dataset)) bad.add(`${k} not fixed`);
          if (/^(bloom|spark|tail|glow)$/.test(k)) for (const q of watchers) if (r.right > q.left && r.left < q.right && r.bottom > q.top && r.top < q.bottom) bad.add(`${k} over a watcher`);
        }
        if (clocks.has(2) && kinds.has("spark") && cheers.size > 1) break;
        await T.sleep(100);
      }
      return { bad: [...bad], kinds: [...kinds].sort(), clocks: [...clocks].sort(), cheers: [...cheers] };
    });
    assert.deepEqual(out.clocks, [0, 1, 2], "near twelve, twelve, past");
    assert.deepEqual(out.bad, []);
    assert.ok(out.kinds.includes("rocket") && out.kinds.includes("spark"), out.kinds.join());
    // frames are 28 px wide (12 art px and the outline, at scale 2): cheer is frame 8
    assert.ok(out.cheers.some((t) => /\(-224px\)/.test(t)), `the grandmother cheers: ${out.cheers.join(" ")}`);
    assert.equal(await clockOf(p), 2, "the hands stay past twelve");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 180000 });

  h.test("31 Dec at night on one card (no tree, no stop): Deda Mraz walks past, and the midnight still comes: the strike and fireworks", async (p) => {
    await seen(p, actor("deda-mraz"), 20000);
    const st = () => p.evaluate(() => ({ ...sfTest.SHOW.run.owner.ngDate.st }));
    assert.deepEqual(await st(), { came: true }, "marked as soon as he is on view; no packet without the tree");
    assert.equal(await stage(p), -1, "no tree on one card");
    // the next sequence is the midnight: fireworks go up and the date marks the strike
    await until(p, () => document.querySelector('#skyfolk-show [data-fw="spark"], #skyfolk-show [data-fw="glow"]'), null, 90000);
    await until(p, () => sfTest.SHOW.run.owner.ngDate.st.struck === true, null, 30000);
    assert.deepEqual(await st(), { came: true, struck: true });
  }, { mode: "window", query: { tiles: "1" }, cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 180000 });

  h.test("1 Jan in the small hours: the grandmother walks home past the tree, the clock past twelve, no fireworks", async (p) => {
    await until(p, () => document.querySelector("[data-clock]"), null, 15000);
    assert.equal(await clockOf(p), 2);
    await seen(p, actor("granny"));
    assert.deepEqual([await stage(p), await fire(p)], [3, 0]);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("deda-mraz")), 0, "no Deda Mraz after New Year's Eve");
  }, { mode: "window", cfg: cfg("day:1", "rainy", "night", { rising: true }), timeout: 60000 });

  h.test("2 Jan by day in the snow: the tree with its star, the grandmother and the child walk; no clock, no Deda Mraz", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run["sfTree:tree"], null, 15000);
    await seen(p, actor("granny"));
    await seen(p, actor("kid"));
    assert.deepEqual([await stage(p), await clockOf(p), await fire(p)], [3, -1, 0]);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("deda-mraz")), 0);
  }, { mode: "window", cfg: cfg("day:2", "snowy", "morning"), timeout: 60000 });

  h.test("on its real dates (2 Jan 2027 is the third main day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 2]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-02" } } });
});
