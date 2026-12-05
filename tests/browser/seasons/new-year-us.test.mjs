// new-year-us on the mock dashboard: on the 31st in the morning a
// passer-by stops at the dark ball on its pole; in the afternoon the
// crowd gathers by it, bare-headed; at dusk the ball is lit and the crowd
// puts on paper hats; at night the lit ball slides down the pole, confetti
// falls and then lies on the cards, horns and rattles sound and fireworks
// go up, never over the crowd or the pole; in the small hours of the 1st
// two walk home in their hats past the ball at the foot of its pole; by
// day the confetti lies and a parent and the child walk, the pole gone.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites and
// the two families' own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "new-year-us";
const END = 21; // the ball's place at the foot of the pole
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, seasonal_run: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The ball now: { pos, lit } (null: no ball).
const ball = (p) => p.evaluate(() => { const e = document.querySelector('[data-ny="ball"]'); return e ? { pos: +e.dataset.pos, lit: e.dataset.lit === "1" } : null; });
// Paper hats on actors on view.
const hats = (p) => p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor] img[data-look="hat"]').length);
// Confetti pieces lying on the cards.
const lying = (p) => p.evaluate(() => T.decor("confetti").flatMap((b) => [...b.querySelectorAll("[data-confetti] rect")]).length);

describe("new-year-us", () => {
  h.test("31 Dec in the morning: the ball dark at the top of its pole, a passer-by stops by it", async (p) => {
    await until(p, () => T.decor("pole").length === 1, null, 15000);
    assert.deepEqual(await ball(p), { pos: 0, lit: false });
    await seen(p, actor("neighbour"));
    assert.equal(await p.evaluate(() => T.decor("confetti").length + document.querySelectorAll("#skyfolk-show [data-fw], #skyfolk-show [data-confetti-fall]").length), 0, "no confetti, no fireworks by day");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 60000 });

  h.test("31 Dec in the afternoon: the crowd gathers by the pole, bare-headed", async (p) => {
    await until(p, () => T.decor("pole").length === 1, null, 15000);
    for (const who of ["neighbour", "parent", "kid", "friend"]) await seen(p, actor(who), 30000);
    // all four stand on the pole's card, left of the pole
    await until(p, () => {
      const pole = T.decor("pole")[0].getBoundingClientRect();
      const on = ["neighbour", "parent", "kid", "friend"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)).filter((e) => e && +getComputedStyle(e).opacity > 0.5).map((e) => e.getBoundingClientRect());
      return on.length === 4 && on.every((r) => r.right <= pole.left + 4 && Math.abs(r.bottom - pole.bottom) < 12);
    }, null, 30000);
    assert.equal(await hats(p), 0, "no hats by day");
    assert.deepEqual(await ball(p), { pos: 0, lit: false });
  }, { mode: "window", cfg: cfg("day", "cloudy", "afternoon"), timeout: 90000 });

  h.test("31 Dec at dusk: the ball is lit at the top of its pole and the crowd puts on paper hats", async (p) => {
    await until(p, () => T.decor("pole").length === 1, null, 15000);
    assert.deepEqual(await ball(p), { pos: 0, lit: false }, "dark at first");
    await seen(p, actor("friend"), 30000);
    await until(p, () => { const e = document.querySelector('[data-ny="ball"]'); return e && e.dataset.lit === "1"; }, null, 30000);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-ny="ball"] .glow')), "the ball's soft glow");
    assert.equal((await ball(p)).pos, 0, "lit at the top");
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor] img[data-look="hat"]').length === 4, null, 20000);
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk"), timeout: 90000 });

  h.test("31 Dec at night: the lit ball slides down, confetti falls and lies, horns and rattles, fireworks never over the crowd or the pole", async (p) => {
    await until(p, () => T.decor("pole").length === 1, null, 15000);
    assert.deepEqual(await ball(p), { pos: 0, lit: true }, "lit at the top: lit in the evening");
    await seen(p, actor("friend"), 30000);
    assert.equal(await hats(p), 4, "the crowd in paper hats");
    // the slide, recorded in the page: every place it passes, one step at a time
    const slide = await p.evaluate(async (END) => {
      const at = [], t0 = performance.now();
      while (performance.now() - t0 < 40000) {
        const e = document.querySelector('[data-ny="ball"]'), v = e ? +e.dataset.pos : -1;
        if (at[at.length - 1] !== v) at.push(v);
        if (v === END) break;
        await T.sleep(50);
      }
      return at;
    }, END);
    assert.equal(slide[slide.length - 1], END, `to the foot: ${slide.join()}`);
    assert.ok(slide.length >= 8 && slide.every((v, i) => !i || v > slide[i - 1]), `down step by step, never up: ${slide.join()}`);
    await until(p, () => document.querySelector("#skyfolk-show [data-confetti-fall]"), null, 5000);
    const out = await p.evaluate(async () => {
      const bad = new Set(), kinds = new Set(), poses = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 20000) {
        const watchers = ["neighbour", "parent", "kid", "friend"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)).filter(Boolean).map((e) => e.getBoundingClientRect());
        const pole = T.decor("pole")[0];
        if (pole) watchers.push(pole.getBoundingClientRect());
        for (const n of ["neighbour", "parent"]) { const img = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] img.st`); if (img) poses.add(img.style.transform); }
        for (const e of document.querySelectorAll("#skyfolk-show [data-fw]")) {
          const r = e.getBoundingClientRect(), k = e.dataset.fw;
          if (+getComputedStyle(e).opacity < 0.02 || !r.width) continue;
          kinds.add(k);
          if (!("sfFixed" in e.dataset)) bad.add(`${k} not fixed`);
          if (/^(bloom|spark|tail|glow)$/.test(k)) for (const q of watchers) if (r.right > q.left && r.left < q.right && r.bottom > q.top && r.top < q.bottom) bad.add(`${k} over a watcher`);
        }
        await T.sleep(100);
      }
      return { bad: [...bad], kinds: [...kinds].sort(), poses: [...poses] };
    });
    assert.deepEqual(out.bad, []);
    assert.ok(out.kinds.includes("rocket") && out.kinds.includes("spark"), out.kinds.join());
    // frames are 28 px wide (12 art px and the outline, at scale 2): the horn is frame 7, the rattle 8 and 9
    assert.ok(out.poses.some((t) => /\(-196px\)/.test(t)), `a horn: ${out.poses.join(" ")}`);
    assert.ok(out.poses.some((t) => /\(-(224|252)px\)/.test(t)), `a rattle: ${out.poses.join(" ")}`);
    assert.ok((await lying(p)) > 20, "confetti lies on the cards");
    assert.deepEqual(await ball(p), { pos: END, lit: true }, "the ball stays at the foot");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 150000 });

  h.test("1 Jan in the small hours: the ball lit at the foot of its pole, two walk home in their hats, no fireworks", async (p) => {
    await until(p, () => T.decor("pole").length === 1 && T.decor("confetti").length >= 1, null, 15000);
    assert.deepEqual(await ball(p), { pos: END, lit: true });
    await seen(p, actor("neighbour"));
    await seen(p, actor("friend"));
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor] img[data-look="hat"]').length >= 1, null, 10000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fw], #skyfolk-show [data-confetti-fall]").length), 0, "no fireworks after midnight");
  }, { mode: "window", cfg: cfg("day:1", "rainy", "night", { rising: true }), timeout: 60000 });

  h.test("1 Jan by day in the snow: confetti on the cards, the pole gone, a parent and the child walk", async (p) => {
    await until(p, () => T.decor("confetti").length >= 1, null, 15000);
    assert.ok((await lying(p)) > 20, "confetti lies");
    await seen(p, actor("parent"));
    await seen(p, actor("kid"));
    assert.equal(await p.evaluate(() => T.decor("pole").length), 0, "no pole on the 1st by day");
    assert.equal(await hats(p), 0);
  }, { mode: "window", cfg: cfg("day:1", "snowy", "morning"), timeout: 60000 });

  h.test("on its real dates (31 Dec 2026 is the first main day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-31" } } });
});
