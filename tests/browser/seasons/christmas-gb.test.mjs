// Christmas in the United Kingdom on the mock dashboard: the crackers pulled
// across the table and the crowns that follow (the heart), the stocking hung
// on the Eve and filled by Father Christmas, and the walk of the 26th in the
// rain. Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only, umbrellas } from "../lib/helpers.mjs";

const h = harness();
const ID = "christmas-gb";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const waitFrame = (p, id, f, timeout = 60000) => until(p, ([id, f]) => { const b = T.decor(id)[0], e = b && b.querySelector("[data-frame]"); return e && +e.dataset.frame === f; }, [id, f], timeout);

describe("christmas-gb", () => {
  h.test("24 Dec at dusk: the child carries the long stocking to the fireplace and hangs it", async (p) => {
    await until(p, () => T.decor("tree").length === 1 && T.decor("hearth").length === 1, null, 15000);
    await until(p, (s) => !!document.querySelector(s + ' img[data-look="prop"]'), actor("child"), 30000);
    await waitFrame(p, "hearth", 1);
  }, { mode: "window", cfg: cfg("lead", "cloudy", "dusk"), timeout: 90000 });

  h.test("25 Dec in the afternoon: both seated, a cracker between them parts, a crown on each head, the toy left on the cloth", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
    // the two halves meet in the middle before the pull
    await until(p, () => {
      const h = [...document.querySelectorAll('#skyfolk-show [data-look="cracker"]')].map((e) => e.getBoundingClientRect());
      if (h.length !== 2) return false;
      const [a, b] = h.sort((m, n) => m.left - n.left);
      return Math.abs(a.right - b.left) <= 6 && Math.abs(a.top - b.top) <= 1;
    }, null, 45000);
    await waitFrame(p, "table", 5);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show .glow").length), 0, "no flash, no glow");
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon"), timeout: 100000 });

  h.test("25 Dec in the small hours: Father Christmas walks to the fireplace and the stocking is filled", async (p) => {
    await until(p, () => T.decor("hearth").length === 1, null, 15000);
    await until(p, (s) => !!document.querySelector(s), actor("father-christmas"), 20000);
    await waitFrame(p, "hearth", 2);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("26 Dec in the rain: a walk under umbrellas", async (p) => {
    await until(p, (s) => !!document.querySelector(s), actor("child"), 20000);
    await until(p, (s) => !!document.querySelector(s), actor("grown"), 5000);
    const r = await umbrellas(p);
    assert.ok(r.shown > 0, JSON.stringify(r));
  }, { mode: "window", cfg: cfg("day:1", "rainy", "afternoon"), timeout: 60000 });

  h.test("on its real dates (26 Dec 2027 is the second day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-26" } } });
});
