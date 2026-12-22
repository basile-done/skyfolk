// Noël en Provence on the mock dashboard: on a lead day the window with the
// three saucers of wheat at its step, the crib with one santon fewer until
// the child sets the day's one, and nothing else; on the 24th the angel and
// the cloths by day, the three cloths, wheat and candles at dusk, the thirteen
// desserts in the evening and the shepherds walking with the lamb's cart to
// the piper; on the 25th the figurine in the manger; after it the dishes
// thinned out. Scrolling, dialogs, keep-clear and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "noel-provencal-fr";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
// How many of sel stand in the decoration id, and an attribute of the first.
const count = (p, id, sel) => p.evaluate(([id, sel]) => T.decor(id).reduce((n, b) => n + b.querySelectorAll(sel).length, 0), [id, sel]);
const attr = (p, id, name) => p.evaluate(([id, name]) => { const e = T.decor(id)[0] && T.decor(id)[0].querySelector(`[${name}]`); return e ? e.getAttribute(name) : null; }, [id, name]);
const counted = (p, id, sel, n, timeout = 60000) => until(p, ([id, sel, n]) => T.decor(id).reduce((k, b) => k + b.querySelectorAll(sel).length, 0) === n, [id, sel, n], timeout);

describe(ID, () => {
  h.test("lead day 4: three saucers at step 4, three santons until the child sets the fourth; the manger empty, no table", async (p) => {
    await until(p, () => T.decor("crib").length === 1 && T.decor("window").length === 1, null, 15000);
    assert.equal(await count(p, "window", "[data-saucer]"), 3);
    assert.equal(await count(p, "window", '[data-wheat="4"]'), 3);
    assert.equal(await attr(p, "crib", "data-manger"), "empty");
    await seen(p, actor("child"));
    await counted(p, "crib", "[data-santon]", 4);
    assert.equal(await count(p, "crib", "[data-angel]"), 0);
    assert.equal(await p.evaluate(() => T.decor("table").length), 0);
  }, { mode: "window", cfg: cfg("lead:3", "sunny", "morning"), timeout: 90000 });

  h.test("24 Dec by day: seven santons, the angel hung by the child", async (p) => {
    await until(p, () => T.decor("crib").length === 1 && T.decor("cupboard").length === 1 && T.decor("table").length === 1, null, 15000);
    assert.equal(await count(p, "crib", "[data-santon]"), 7);
    assert.equal(await attr(p, "table", "data-cloths"), "0");
    await counted(p, "crib", "[data-angel]", 1);
    assert.equal(await attr(p, "crib", "data-manger"), "empty");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("24 Dec at dusk: the three cloths are spread, then the wheat moves to the table and three candles are lit", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
    await until(p, () => T.decor("table")[0].querySelector('[data-cloths="3"]') && T.decor("table")[0].querySelectorAll('[data-candle="lit"]').length === 3, null, 60000);
    assert.equal(await count(p, "table", "[data-saucer]"), 3);
    await counted(p, "window", "[data-saucer]", 0);
  }, { mode: "window", cfg: cfg("day", "cloudy", "dusk"), timeout: 90000 });

  h.test("24 Dec in the evening: thirteen desserts, then the piper, the lamb's cart and a shepherd walk; the manger empty", async (p) => {
    await counted(p, "table", "[data-dish]", 13);
    assert.equal(await attr(p, "crib", "data-manger"), "empty");
    for (const who of ["piper", "carter", "shepherd"]) await seen(p, actor(who), 60000);
    assert.ok(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="piper"] [data-look="umbrella"]').length === 0), "both his hands are busy");
  }, { mode: "window", cfg: cfg("day", "rainy", "night"), timeout: 120000 });

  h.test("the small hours of the 25th: the figurine in the manger, the table with its thirteen dishes", async (p) => {
    await until(p, () => T.decor("crib").length === 1 && T.decor("table").length === 1, null, 15000);
    assert.equal(await attr(p, "crib", "data-manger"), "filled");
    assert.equal(await count(p, "table", "[data-dish]"), 13);
    assert.equal(await count(p, "table", "[data-saucer]"), 3);
  }, { mode: "window", cfg: cfg("day:1", "clear-night", "night", { rising: true }), timeout: 90000 });

  for (const [day, dishes] of [[0, 8], [1, 4]]) {
    h.test(`${26 + day} Dec: the crib and the wheat stay, ${dishes} dishes`, async (p) => {
      await until(p, () => T.decor("crib").length === 1 && T.decor("table").length === 1, null, 15000);
      assert.equal(await count(p, "table", "[data-dish]"), dishes);
      assert.equal(await count(p, "table", '[data-wheat="7"]'), 3);
      assert.equal(await count(p, "crib", "[data-santon]"), 7);
      assert.equal(await attr(p, "crib", "data-manger"), "filled");
    }, { mode: "window", cfg: cfg(`after:${day}`, "sunny", "afternoon"), timeout: 90000 });
  }

  h.test("on its real dates (24 Dec 2027 is the first day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-24" } } });
});
