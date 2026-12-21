// leonhardifahrt-de on the mock dashboard: the chapel on its hill; in the
// morning the four horses in two pairs and the wagon with its turning wheels
// and the hand; the farmer at the horse in the small hours; the whip men in
// the afternoon; the blanket in the snow; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "leonhardifahrt-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 30000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.5), sel, timeout);

describe("leonhardifahrt-de", () => {
  h.test("morning: the chapel on its hill; two pairs of horses and the wagon seen; its wheels turn", async (p) => {
    await until(p, () => T.decor("lf-hill").length >= 1, null, 15000);
    await seen(p, actor("horses"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("horses")), 2);
    await seen(p, actor("wagon"));
    await until(p, (s) => { const w = document.querySelector(`${s} [data-look="wheel-rear"]`); return !!w && w.getAnimations().length > 0; }, actor("wagon"), 20000);
    await until(p, (s) => !!document.querySelector(s), actor("hand"), 5000);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 7 }), timeout: 120000 });

  h.test("the small hours: the horse at its place and the farmer with his lantern; no child", async (p) => {
    await until(p, () => T.decor("lf-horse").length === 1, null, 15000);
    await seen(p, actor("farmer"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="lantern"]`), actor("farmer")));
    await until(p, () => T.decor("lf-horse").length === 1, null, 5000);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true, temperature: 2 }), timeout: 90000 });

  h.test("the afternoon: the whip men crack together", async (p) => {
    await seen(p, actor("whip"));
    await until(p, (s) => [...document.querySelectorAll(s)].some((a) => /translateX\(-\d+/.test(a.querySelector("img.st").style.transform)), actor("whip"), 30000);
  }, { mode: "window", cfg: cfg("cloudy", "afternoon", { temperature: 8 }), timeout: 90000 });

  h.test("snow in the morning: the horses under blankets with snow on them, the hill white", async (p) => {
    await seen(p, actor("horses"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="snow"]`), actor("horses")));
    await until(p, () => T.decor("lf-hill").some((b) => /translateX\(-\d/.test(b.querySelector("img").style.transform)), null, 5000);
  }, { mode: "window", cfg: cfg("snowy", "morning", { temperature: -3 }), timeout: 120000 });

  h.test("on its real date: 6 November 2028", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["germany/regional"], holidays: { [ID]: true } }, preview: { date: "2028-11-06", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
