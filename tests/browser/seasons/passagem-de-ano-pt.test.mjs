// passagem-de-ano-pt on the mock dashboard: on the 31st in the morning a
// child counts twelve raisins into the dish on the table; in the evening
// three stand at the table, the clock strikes and the dish empties one
// raisin a ring, the host steps down from the chair with the banknote, and
// a few soft rockets go up, never over the people; on the 1st in the
// morning the swimmer runs into the sea while the child waits with the
// towel; in the afternoon the broom stays in its corner. Scrolling,
// dialogs, keep-clear and teardown: the conformance suites and the
// families' own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "passagem-de-ano-pt";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
const frameOf = (p, id) => p.evaluate((id) => { const e = document.querySelector(`[data-pda="${id}"]`); return e ? +e.dataset.frame : -1; }, id);
const frameIs = (p, id, f, timeout = 30000) => until(p, ([id, f]) => { const e = document.querySelector(`[data-pda="${id}"]`); return e && +e.dataset.frame === f; }, [id, f], timeout);

describe("passagem-de-ano-pt", () => {
  h.test("31 Dec in the morning: the child counts twelve raisins into the dish", async (p) => {
    await until(p, () => T.decor("pda-table").length === 1, null, 15000);
    assert.equal(await frameOf(p, "table"), 0, "an empty dish, no glasses");
    await seen(p, actor("kid"));
    await frameIs(p, "table", 12, 60000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fw]").length + T.decor("clock").length), 0, "no fireworks and no clock by day");
  }, { mode: "window", cfg: cfg("day:0", "sunny", "morning"), timeout: 90000 });

  h.test("31 Dec at night: the clock strikes, the dish empties ring by ring, the banknote, rockets never over the three", async (p) => {
    await until(p, () => T.decor("pda-table").length === 1 && T.decor("pda-chair").length === 1 && T.decor("clock").length === 1, null, 15000);
    assert.equal(await frameOf(p, "table"), 25, "twelve raisins and the glasses");
    await seen(p, actor("host"));
    const out = await p.evaluate(async () => {
      const bad = new Set(), kinds = new Set(), frames = new Set(), dish = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 30000) {
        const people = ["host", "guest", "kid"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)).filter(Boolean).map((e) => e.getBoundingClientRect());
        const img = document.querySelector('#skyfolk-show [data-sf-actor="host"] img.st');
        if (img) frames.add(img.style.transform);
        const d = document.querySelector('[data-pda="table"]');
        if (d) dish.add(+d.dataset.frame);
        for (const e of document.querySelectorAll("#skyfolk-show [data-fw]")) {
          const r = e.getBoundingClientRect(), k = e.dataset.fw;
          if (+getComputedStyle(e).opacity < 0.02 || !r.width) continue;
          kinds.add(k);
          if (/^(bloom|spark|tail|glow)$/.test(k)) for (const q of people) if (r.right > q.left && r.left < q.right && r.bottom > q.top && r.top < q.bottom) bad.add(`${k} over a watcher`);
        }
        await T.sleep(80);
      }
      return { bad: [...bad], kinds: [...kinds], frames: [...frames], dish: [...dish].sort((a, b) => a - b) };
    });
    assert.deepEqual(out.bad, []);
    assert.ok(out.kinds.includes("rocket"), out.kinds.join());
    assert.ok(out.dish.includes(13) && out.dish.filter((f) => f > 13 && f < 25).length >= 6, `the dish empties ring by ring: ${out.dish.join()}`);
    assert.ok(out.frames.some((t) => /\(-280px\)/.test(t)), `the banknote held up (frame 10 of 28 px wide frames): ${out.frames.join(" ")}`);
    await until(p, () => { const c = document.querySelector("[data-clock]"); return c && c.dataset.clock !== "0"; }, null, 10000);
  }, { mode: "window", cfg: cfg("day:0", "clear-night", "night", { rising: false }), timeout: 120000 });

  h.test("31 Dec in a storm: the raisins are still eaten ring by ring, no rocket goes up", async (p) => {
    await until(p, () => T.decor("pda-table").length === 1 && T.decor("clock").length === 1, null, 15000);
    await seen(p, actor("host"));
    const out = await p.evaluate(async () => {
      const dish = new Set(), kinds = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 30000) {
        const d = document.querySelector('[data-pda="table"]');
        if (d) dish.add(+d.dataset.frame);
        for (const e of document.querySelectorAll("#skyfolk-show [data-fw]")) kinds.add(e.dataset.fw);
        await T.sleep(80);
      }
      return { dish: [...dish], kinds: [...kinds] };
    });
    assert.ok(out.dish.includes(13) && out.dish.filter((f) => f > 13 && f < 25).length >= 6, `the dish empties ring by ring: ${out.dish.join()}`);
    assert.equal(out.kinds.includes("rocket"), false, out.kinds.join());
  }, { mode: "window", cfg: cfg("day:0", "lightning-rainy", "night", { rising: false }), timeout: 120000 });

  h.test("1 Jan in the morning: the swimmer runs into the sea, the child waits with the towel", async (p) => {
    await until(p, () => T.decor("pda-beach").length === 1, null, 15000);
    await seen(p, actor("swimmer"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="towel"]'), actor("kid")), "the towel in the child's hands");
    assert.equal(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="umbrella"]'), actor("swimmer")), false, "no umbrella for the swimmer");
  }, { mode: "window", cfg: cfg("day:1", "rainy", "morning", { band: "cold" }), timeout: 60000 });

  h.test("1 Jan in the afternoon: the broom leans in its corner and the child leaves it be", async (p) => {
    await until(p, () => T.decor("pda-broom").length === 1, null, 15000);
    await seen(p, actor("kid"));
    await seen(p, actor("host"));
    assert.equal(await p.evaluate(() => T.decor("pda-table").length + T.decor("pda-beach").length), 0, "no table and no beach");
  }, { mode: "window", cfg: cfg("day:1", "cloudy", "afternoon"), timeout: 60000 });

  h.test("on its real dates: 31 Dec 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "passagem-de-ano-pt"); }, null, 15000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-31", condition: "sunny", phase: "afternoon" } }, timeout: 40000 });
});
