// epiphanie-fr on the mock dashboard: before dawn the baker sets a galette in
// the shop window; at dawn a grown-up leaves it with a paper bag (wet, under
// an umbrella, in rain); in the morning the cake waits in its paper; in the
// afternoon the cake is cut, the child goes under the table, the charm is
// held up and the crown goes on; from dusk the crown stays on and the extra
// slice waits. The table is indoors: no umbrella at it in rain. Scrolling,
// dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "epiphanie-fr";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
const frameOf = (p, what) => p.evaluate((w) => { const e = document.querySelector(`[data-ef="${w}"]`); return e ? +e.dataset.frame : -1; }, what);
const frameIs = (p, what, f, timeout = 45000) => until(p, ([w, f]) => { const e = document.querySelector(`[data-ef="${w}"]`); return e && +e.dataset.frame === f; }, [what, f], timeout);
const look = (p, who, what, timeout = 45000) => until(p, (s) => document.querySelector(s), `${actor(who)} img[data-look="${what}"]`, timeout);
const has = (p, who, what) => p.evaluate((s) => !!document.querySelector(s), `${actor(who)} img[data-look="${what}"]`);
const attr = (p, what, k) => p.evaluate(([w, k]) => { const e = document.querySelector(`[data-ef="${w}"]`); return e ? e.dataset[k] : null; }, [what, k]);
const page = (condition, phase, o) => ({ mode: "window", cfg: cfg(condition, phase, o), timeout: 120000 });

describe("epiphanie-fr", () => {
  h.test("before dawn: the baker carries a galette to the shop window and sets it there", async (p) => {
    await seen(p, actor("baker"));
    await look(p, "baker", "carried");
    await frameIs(p, "shop", 1);
    assert.equal(await has(p, "baker", "carried"), false);
    assert.equal(await frameOf(p, "table"), -1, "no table at the shop");
  }, page("clear-night", "night", { rising: true }));

  h.test("dawn in rain: a grown-up leaves the window with a wet paper bag, under an umbrella", async (p) => {
    await frameIs(p, "shop", 2);
    await look(p, "parent", "bagWet");
    assert.equal(await has(p, "parent", "umbrella"), true);
    assert.equal(await attr(p, "shopview", "on"), "rain");
  }, page("rainy", "dawn"));

  h.test("the morning: the cake waits in its paper and the child comes to look", async (p) => {
    await frameIs(p, "table", 0);
    await seen(p, actor("child"));
    assert.equal(await attr(p, "view", "on"), "snow");
    assert.equal(await frameOf(p, "shop"), -1);
  }, page("snowy", "morning"));

  h.test("the afternoon in rain: cut, one slice aside, the child under the table, the charm held up, the grown-up's crown; no umbrella indoors", async (p) => {
    await seen(p, actor("partner"));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    await frameIs(p, "table", 2);
    await frameIs(p, "table", 3);
    await seen(p, actor("child-under"));
    const under = await p.evaluate(() => {
      const c = __rect(document.querySelector('#skyfolk-show [data-sf-actor="child-under"]')), t = __rect(document.querySelector('[data-ef="table"]'));
      return c.top >= t.top + t.height / 2 && c.left > t.left - 40 && c.right < t.right + 40;
    });
    assert.ok(under, "under the table");
    await frameIs(p, "table", 4);
    await look(p, "partner", "charm");
    await frameIs(p, "table", 5);
    await look(p, "partner", "crown");
  }, page("rainy", "afternoon"));

  h.test("the next sharing: the other grown-up finds the charm and sets the crown on the child", async (p) => {
    await look(p, "partner", "crown", 60000);
    await look(p, "parent", "charm", 60000);
    await look(p, "child", "crown", 30000);
  }, { ...page("sunny", "afternoon"), timeout: 150000 });

  h.test("dusk: the child's crown stays on, the extra slice and the crumbs on the table", async (p) => {
    await frameIs(p, "table", 5);
    await look(p, "child", "crown");
    await seen(p, actor("parent"));
    assert.equal(await attr(p, "window", "sky"), "dusk");
  }, page("cloudy", "dusk"));

  h.test("on its real date (3 January 2027)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-03" } } });
});
