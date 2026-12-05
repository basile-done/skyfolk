// weihnachten-de on the mock dashboard: on the 22nd in the morning the
// wreath, the Barbara branch in bud and the calendar, a child opening the
// day's door; at dusk the parent lighting the four candles; on the 24th in
// the afternoon the bare tree dressed beside the shut door; in the evening
// the children waiting at the door, the bell rung unseen in the room, the
// door opening on the presents; on the
// 25th the roast goose carried in, the wrappings by the tree; on the 26th
// the family's walk. Scrolling, dialogs, keep-clear and teardown: the
// conformance suites and the tree and sleigh families' own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "weihnachten-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The frame one of the show's things shows now (-1: not drawn).
const frameOf = (p, id) => p.evaluate((id) => { const e = document.querySelector(`[data-wd="${id}"]`); return e ? +e.dataset.frame : -1; }, id);
const frameIs = (p, id, f, timeout = 30000) => until(p, ([id, f]) => { const e = document.querySelector(`[data-wd="${id}"]`); return e && +e.dataset.frame === f; }, [id, f], timeout);
// The pictures standing by the tree (their images' sources, in order).
const under = (p) => p.evaluate(() => T.decor("tree-under").flatMap((b) => [...b.querySelectorAll("[data-under] img")].map((i) => i.src)));
const stage = (p) => p.evaluate(() => { const d = sfTest.SHOW.run && sfTest.SHOW.run["sfTree:tree"]; return d && !d.dead ? d.data.stage : -1; });

describe("weihnachten-de", () => {
  h.test("22 Dec in the morning: the wreath, the branch in bud, the calendar with 21 doors open; a child opens the 22nd", async (p) => {
    await until(p, () => T.decor("wreath").length === 1 && T.decor("barbara").length === 1 && T.decor("calendar").length === 1, null, 15000);
    assert.deepEqual([await frameOf(p, "barbara"), await frameOf(p, "wreath")], [0, 0], "in bud; the candles out by day");
    assert.equal(await frameOf(p, "calendar"), 21);
    await seen(p, actor("kid"));
    await frameIs(p, "calendar", 22, 60000);
    assert.equal(await p.evaluate(() => T.decor("tree").length), 0, "no tree before the 24th");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 2]);
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning"), timeout: 90000 });

  h.test("23 Dec at dusk: the parent lights the wreath's four candles one by one", async (p) => {
    await frameIs(p, "wreath", 0, 15000);
    await seen(p, actor("parent"));
    // Each candle stays alone for under a second: wait for the first, then for all four.
    await until(p, () => { const e = document.querySelector('[data-wd="wreath"]'); return e && +e.dataset.frame >= 1; }, null, 60000);
    await frameIs(p, "wreath", 4, 30000);
    assert.ok(await p.evaluate(() => !!T.decor("wreath")[0].querySelector(".glow")), "a soft glow round the lit candles");
  }, { mode: "window", cfg: cfg("lead:1", "clear-night", "dusk"), timeout: 120000 });

  h.test("24 Dec in the afternoon: the bare tree beside the shut door; the parent dresses it to the last stage", async (p) => {
    await until(p, () => T.decor("tree").length === 1 && T.decor("door").length === 1, null, 15000);
    assert.equal(await frameOf(p, "door"), 0, "shut, no light behind it yet");
    assert.equal(await frameOf(p, "barbara"), 1, "the branch in bloom on the Eve");
    assert.equal(await stage(p), 0, "bare when the parent comes");
    await seen(p, actor("parent"));
    await until(p, () => sfTest.SHOW.run["sfTree:tree"].data.stage === 3, null, 60000);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="kid"]')), false, "no children in the room");
  }, { mode: "window", cfg: cfg("day", "cloudy", "afternoon"), timeout: 120000 });

  h.test("24 Dec in the evening: the children wait at the door, the light under it; the bell rings in the room, it opens and the presents are by the tree", async (p) => {
    await until(p, () => T.decor("tree").length === 1 && T.decor("door").length === 1, null, 15000);
    assert.equal(await frameOf(p, "door"), 1, "shut, the lit room behind it");
    assert.equal(await stage(p), 3, "the tree dressed");
    await seen(p, actor("kid"));
    await seen(p, actor("kid2"));
    const places = await under(p);
    assert.ok(places.length === 3 && new Set(places).size === 1, "three clear places by the tree, no presents seen before the door opens");
    await seen(p, "#skyfolk-decor .wd-bell", 60000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.wd.rang), 1, "the bell rings while the door is still shut");
    await frameIs(p, "door", 2, 60000);
    await until(p, (blank) => T.decor("tree-under").flatMap((b) => [...b.querySelectorAll("[data-under] img")]).filter((i) => i.src !== blank).length === 3, places[0], 10000);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="parent"]')), false, "nobody is seen bringing them");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 120000 });

  h.test("25 Dec: the parent carries the roast goose in, a child follows; the wrappings by the tree", async (p) => {
    await until(p, () => T.decor("tree").length === 1 && T.decor("gift-wraps").length >= 1, null, 15000);
    await seen(p, actor("parent"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="platter"]'), actor("parent")), "the platter in the parent's hands");
    await seen(p, actor("kid"));
    await until(p, () => T.decor("goose").length === 1, null, 60000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; }), ["day", 1]);
  }, { mode: "window", cfg: cfg("day:1", "snowy", "morning"), timeout: 120000 });

  h.test("26 Dec: the family walks over the cards past the tree", async (p) => {
    await until(p, () => T.decor("tree").length === 1, null, 15000);
    await seen(p, actor("parent"));
    await seen(p, actor("kid"));
    await seen(p, actor("kid2"));
    assert.equal(await p.evaluate(() => T.decor("door").length + T.decor("calendar").length), 0, "no door, no calendar after the Eve");
  }, { mode: "window", cfg: cfg("day:2", "rainy", "afternoon"), timeout: 60000 });

  h.test("on its real dates (24 Dec 2026 is the first main day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-24" } } });
});
