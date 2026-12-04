// oud-en-nieuw-nl on the mock dashboard: on the 31st in the morning the
// parent and the child queue at the oliebollen stall and the parent comes
// away with the paper bag; in the afternoon the plate is filled; at dusk
// the child takes an oliebol; at night three stand on a card, the clock
// strikes twelve (no sparks) and glasses are raised, with no fireworks,
// popper or confetti; on the 1st the guest walks home in the small hours
// past the clock, by day two swimmers go into the sea and come out to the
// towels; on the 2nd the child drags the bare tree to the heap.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites and
// the families' own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "oud-en-nieuw-nl";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, seasonal_run: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The frame one of the show's things shows now (-1: not drawn).
const frameOf = (p, id) => p.evaluate((id) => { const e = document.querySelector(`[data-on="${id}"]`); return e ? +e.dataset.frame : -1; }, id);
const frameIs = (p, id, f, timeout = 30000) => until(p, ([id, f]) => { const e = document.querySelector(`[data-on="${id}"]`); return e && +e.dataset.frame === f; }, [id, f], timeout);
// Anything like fire in the air: the fireworks family, the popper, falling confetti, confetti on the cards.
const noFire = (p) => p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fw], [data-popper], [data-confetti-fall], [data-confetti]").length);

describe("oud-en-nieuw-nl", () => {
  h.test("31 Dec in the morning: the queue at the stall; the parent comes away with the paper bag", async (p) => {
    await until(p, () => T.decor("stall").length === 1, null, 15000);
    await seen(p, actor("kid"));
    await seen(p, actor("parent") + ' img[data-look="bag"]', 60000);
    assert.equal(await p.evaluate(() => T.decor("plate").length + T.decor("clock").length), 0, "no plate, no clock in the morning");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("31 Dec in the afternoon: the bag is carried to the plate and the plate fills", async (p) => {
    await until(p, () => T.decor("plate").length === 1, null, 15000);
    assert.equal(await frameOf(p, "plate"), 0, "the empty plate waits");
    await seen(p, actor("parent") + ' img[data-look="bag"]');
    await frameIs(p, "plate", 1, 60000);
  }, { mode: "window", cfg: cfg("day", "cloudy", "afternoon"), timeout: 90000 });

  h.test("31 Dec at dusk: the plate on the table, the clock near twelve; the child takes an oliebol", async (p) => {
    await until(p, () => T.decor("plate").length === 1 && T.decor("clock").length === 1, null, 15000);
    assert.equal(await frameOf(p, "plate"), 1);
    assert.equal(await p.evaluate(() => +T.decor("clock")[0].querySelector("[data-clock]").dataset.clock), 0, "the hands a little before twelve");
    assert.equal(await p.evaluate(() => T.decor("stall").length), 0, "the stall is gone by evening");
    await seen(p, actor("kid"));
    await frameIs(p, "plate", 2, 60000);
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk"), timeout: 90000 });

  h.test("31 Dec at night: three on a card, the clock strikes twelve, glasses raised; nothing like fireworks", async (p) => {
    await until(p, () => T.decor("clock").length === 1, null, 15000);
    await seen(p, actor("guest"));
    const out = await p.evaluate(async () => {
      const clock = new Set(), toast = new Set(), fire = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 22000) {
        const c = document.querySelector("[data-clock]");
        if (c) clock.add(+c.dataset.clock);
        for (const n of ["parent", "guest"]) { const img = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] img.st`); if (img) toast.add(img.style.transform); }
        for (const e of document.querySelectorAll("#skyfolk-show [data-fw], [data-popper], [data-confetti-fall], [data-confetti]")) fire.add(e.tagName);
        await T.sleep(100);
      }
      return { clock: [...clock].sort(), toast: [...toast], fire: [...fire] };
    });
    assert.deepEqual(out.fire, [], "no fireworks, popper or confetti");
    assert.ok(out.clock.includes(0) && out.clock.includes(1), `the hands go up to twelve: ${out.clock}`);
    assert.ok(out.toast.some((t) => /\(-224px\)/.test(t)), `a raised glass (frame 8 of 28 px wide frames): ${out.toast.join(" ")}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 90000 });

  h.test("1 Jan in the small hours: the clock past twelve, the guest walks home", async (p) => {
    await until(p, () => T.decor("clock").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => +T.decor("clock")[0].querySelector("[data-clock]").dataset.clock), 2, "a little past twelve");
    await seen(p, actor("guest"));
    assert.equal(await noFire(p), 0);
  }, { mode: "window", cfg: cfg("day:1", "rainy", "night", { rising: true }), timeout: 60000 });

  h.test("1 Jan by day: two swimmers run into the sea and straight back out to the towels", async (p) => {
    await until(p, () => T.decor("sea").length === 1, null, 15000);
    await seen(p, actor("kid") + ' img[data-look="towels"]');
    const frames = await p.evaluate(async () => {
      const seen = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 30000 && !(seen.has("wade") && seen.has("towel"))) {
        for (const n of ["parent", "guest"]) {
          const img = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] img.st`);
          if (!img) continue;
          if (/\(-196px\)/.test(img.style.transform)) seen.add("wade");
          if (/\(-252px\)/.test(img.style.transform)) seen.add("towel");
        }
        await T.sleep(50);
      }
      return [...seen].sort();
    });
    assert.deepEqual(frames, ["towel", "wade"], "in the waves (frame 7), then in a towel (frame 9)");
  }, { mode: "window", cfg: cfg("day:1", "partlycloudy", "morning"), timeout: 90000 });

  h.test("2 Jan: the child drags the bare tree to the collecting place; the heap grows", async (p) => {
    await until(p, () => T.decor("heap").length === 1, null, 15000);
    assert.equal(await frameOf(p, "heap"), 0, "the marked place, empty");
    await seen(p, actor("kid") + ' img[data-look="drag"]');
    await frameIs(p, "heap", 1, 60000);
  }, { mode: "window", cfg: cfg("after", "snowy", "afternoon"), timeout: 90000 });

  h.test("on its real dates (31 Dec 2026 is the first main day, 2 Jan 2027 the afterglow)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-31" } } });
});
