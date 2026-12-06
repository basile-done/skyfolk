// silvester-de on the mock dashboard: on the 31st in the morning a child
// sets out the four lucky charms; in the afternoon the host carries the
// plate of doughnuts in, the child following; at dusk the tin is melted
// over the candle and poured; at night three stand on a card with glasses
// raised while fireworks go up, never over them, and later the guest takes
// the mustard doughnut; on the 1st the firework paper lies on the cards and
// the host sweeps some of it away; in the small hours the guest walks home.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites and
// the two families' own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "silvester-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The frame one of the show's things shows now (-1: not drawn).
const frameOf = (p, id) => p.evaluate((id) => { const e = document.querySelector(`[data-sv="${id}"]`); return e ? +e.dataset.frame : -1; }, id);
const frameIs = (p, id, f, timeout = 30000) => until(p, ([id, f]) => { const e = document.querySelector(`[data-sv="${id}"]`); return e && +e.dataset.frame === f; }, [id, f], timeout);
// The paper pieces on view (not swept).
const paper = (p) => p.evaluate(() => T.decor("paper").flatMap((b) => [...b.querySelectorAll("[data-confetti] rect")]).filter((r) => getComputedStyle(r).display !== "none" && r.getAttribute("visibility") !== "hidden").length);

describe("silvester-de", () => {
  h.test("31 Dec in the morning: a child sets out the pig, the clover, the ladybird and the horseshoe", async (p) => {
    await until(p, () => T.decor("charms").length === 1, null, 15000);
    assert.equal(await frameOf(p, "charms"), 0);
    await seen(p, actor("kid"));
    await frameIs(p, "charms", 4, 60000);
    assert.equal(await p.evaluate(() => T.decor("pour").length + T.decor("paper").length + document.querySelectorAll("#skyfolk-show [data-fw]").length), 0, "no pouring, no paper, no fireworks by day");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("31 Dec in the afternoon: the host carries the doughnuts in, the child follows, the plate appears", async (p) => {
    await until(p, () => T.decor("charms").length === 1, null, 15000);
    assert.equal(await frameOf(p, "charms"), 4, "the charms stand");
    await seen(p, actor("host"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="dish"]'), actor("host")), "the plate in the host's hands");
    await seen(p, actor("kid"));
    await until(p, () => T.decor("plate").length === 1, null, 60000);
    assert.equal(await frameOf(p, "plate"), 0, "four doughnuts");
  }, { mode: "window", cfg: cfg("day", "cloudy", "afternoon"), timeout: 120000 });

  h.test("31 Dec at dusk: the host melts the tin over the candle and pours it into the water", async (p) => {
    await until(p, () => T.decor("pour").length === 1, null, 15000);
    assert.equal(await frameOf(p, "pour"), 0, "at rest, the candle out");
    await seen(p, actor("host"));
    await until(p, () => { const e = document.querySelector('[data-sv="pour"]'); return e && +e.dataset.frame >= 1; }, null, 60000); // frame 1 lasts 700 ms: at least lit
    assert.ok(await p.evaluate(() => !!T.decor("pour")[0].querySelector(".glow")), "the candle's soft glow");
    await frameIs(p, "pour", 3, 15000);
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk"), timeout: 120000 });

  h.test("31 Dec at night: glasses raised, fireworks above the cards and never over the three; later the mustard doughnut", async (p) => {
    await seen(p, actor("guest"));
    await until(p, () => document.querySelector("#skyfolk-show [data-fw]"), null, 40000);
    const out = await p.evaluate(async () => {
      const bad = new Set(), kinds = new Set(), toast = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 20000) {
        const people = ["host", "guest", "kid"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)).filter(Boolean).map((e) => e.getBoundingClientRect());
        for (const n of ["host", "guest"]) { const img = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] img.st`); if (img) toast.add(img.style.transform); }
        for (const e of document.querySelectorAll("#skyfolk-show [data-fw]")) {
          const r = e.getBoundingClientRect(), k = e.dataset.fw;
          if (+getComputedStyle(e).opacity < 0.02 || !r.width) continue;
          kinds.add(k);
          if (!("sfFixed" in e.dataset)) bad.add(`${k} not fixed`);
          if (/^(bloom|spark|tail|glow)$/.test(k)) for (const q of people) if (r.right > q.left && r.left < q.right && r.bottom > q.top && r.top < q.bottom) bad.add(`${k} over a watcher`);
        }
        await T.sleep(100);
      }
      return { bad: [...bad], kinds: [...kinds].sort(), toast: [...toast] };
    });
    assert.deepEqual(out.bad, []);
    assert.ok(out.kinds.includes("rocket") && out.kinds.includes("spark"), out.kinds.join());
    assert.ok(out.toast.some((t) => /\(-224px\)/.test(t)), `a raised glass (frame 8 of 28 px wide frames): ${out.toast.join(" ")}`);
    assert.equal(await p.evaluate(() => T.decor("paper").length), 0, "no paper on the cards before the 1st");
    await frameIs(p, "plate", 1, 120000);
    assert.equal(await frameOf(p, "pour"), 3, "the tin poured before the doughnut");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 200000 });

  h.test("1 Jan by day: the paper on the cards; the host sweeps, fewer pieces lie", async (p) => {
    await until(p, () => T.decor("paper").length >= 1, null, 15000);
    const before = await paper(p);
    assert.ok(before > 20, `paper on the cards (${before})`);
    await seen(p, actor("host"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="broom"]'), actor("host")), "the broom in the host's hands");
    await until(p, (n) => { const c = T.decor("paper").flatMap((b) => [...b.querySelectorAll("[data-confetti] rect")]).filter((r) => getComputedStyle(r).display !== "none" && r.getAttribute("visibility") !== "hidden").length; return c < n - 5; }, before, 60000);
    assert.equal(await p.evaluate(() => T.decor("charms").length + T.decor("plate").length + T.decor("pour").length), 0, "the 31st's things are gone");
  }, { mode: "window", cfg: cfg("day:1", "snowy", "morning"), timeout: 120000 });

  h.test("1 Jan in the small hours: the guest walks home over the paper", async (p) => {
    await until(p, () => T.decor("paper").length >= 1, null, 15000);
    await seen(p, actor("guest"));
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fw]").length), 0, "no fireworks after midnight");
  }, { mode: "window", cfg: cfg("day:1", "rainy", "night", { rising: true }), timeout: 60000 });

  h.test("on its real dates (31 Dec 2026 is the first main day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-31" } } });
});
