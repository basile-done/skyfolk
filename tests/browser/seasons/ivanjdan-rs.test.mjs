// Ivanjdan on the mock dashboard: on the eve the old wreath over the door and
// the wheat sown in the pot, and at dusk the hill fire with the singers clear
// of the hill; on the day the picking at dawn with the sun on a clear one, the
// dry wreath taken down and the new one hung (once a date), the household
// under it; on the after days the drier wreath and the green wheat; rain's
// shawl; and without cards the walk along the bottom edge. (Scrolling,
// dialogs, teardown, reduced motion, the keep-clear zone: the conformance
// suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ivanjdan-rs";
const ONLY = only(ID);
const cfg = (pick, wx) => ({ ...ONLY, seasonal_preview: `${ID}:${pick}`, preview: { date: "2026-12-01", temperature: 16, ...wx } });
const T_OUT = 90000;
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const DOOR = '#skyfolk-decor [data-sf-decor="ivanjdan-door"]';
const wreathIs = (p, n) => until(p, ([sel, n]) => document.querySelector(`${sel} [data-wreath="${n}"]`), [DOOR, n], 45000);
const potIs = (p, n) => until(p, ([sel, n]) => document.querySelector(`${sel} [data-pot="${n}"]`), [DOOR, n], 45000);
const seen = (p, sel, ms = 20000) => until(p, (s) => document.querySelector(s), sel, ms);

describe(ID, () => {
  h.test("the eve by day: last year's wreath over the door; the girl comes and the grains go into the pot", async (p) => {
    await wreathIs(p, 3);
    await potIs(p, 0);
    await seen(p, `${actor("girl")} [data-look="pouch"]`);
    await potIs(p, 1);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("the eve at dusk: the fire with its steady glow; the singers stand clear of the hill; no door", async (p) => {
    await until(p, () => T.decor("ivanjdan-hill").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-decor [data-sf-decor="ivanjdan-hill"] [data-glow]')));
    await seen(p, '#skyfolk-show [data-sf-actor]');
    // once landed, nobody's middle is over the hill
    await p.waitForTimeout(4000);
    const over = await p.evaluate(() => {
      const hill = __rect(T.decor("ivanjdan-hill")[0]);
      const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.9).map((a) => __rect(a));
      return { n: all.length, over: all.filter((r) => { const m = (r.left + r.right) / 2; return m > hill.left && m < hill.right; }).length };
    });
    assert.ok(over.n >= 2, `singers ${over.n}`);
    assert.equal(over.over, 0);
    assert.equal(await p.evaluate(() => T.decor("ivanjdan-door").length), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: T_OUT });

  h.test("a clear dawn on the day: meadow clumps, the sun, two girls who pick and plait", async (p) => {
    await until(p, () => T.decor("ivanjdan-meadow").length === 1 && T.decor("ivanjdan-sun").length === 1, null, 15000);
    await seen(p, actor("girl"));
    await seen(p, actor("friend"));
    await seen(p, `${actor("girl")} [data-look="wreath"]`, 45000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn" }), timeout: T_OUT });

  h.test("a rainy dawn: shawls, no umbrellas, no sun", async (p) => {
    await seen(p, `${actor("girl")} [data-look="shawl"]`);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    assert.equal(await p.evaluate(() => T.decor("ivanjdan-sun").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dawn" }), timeout: T_OUT });

  h.test("the morning of the day: the dry wreath comes down and the new one goes up, and stays up", async (p) => {
    await wreathIs(p, 3);
    await seen(p, `${actor("woman")} [data-look="wreath"]`);
    await seen(p, `${actor("child")} [data-look="wreath"]`, 30000);
    await wreathIs(p, 0);
    // the next sequence of the same date: the household's, the new wreath still up
    await until(p, ([a, sel]) => !document.querySelector(a), [actor("woman")], 30000);
    await seen(p, actor("woman"), 30000);
    assert.equal(await p.evaluate((sel) => !!document.querySelector(`${sel} [data-wreath="0"]`), DOOR), true);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="wreath"]').length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("the afternoon of the day: the woman and the child under the new wreath", async (p) => {
    await wreathIs(p, 0);
    await seen(p, actor("woman"));
    await seen(p, actor("child"));
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "afternoon" }), timeout: T_OUT });

  h.test("the first day after: the wreath a little drier, the wheat green, a girl looks", async (p) => {
    await wreathIs(p, 1);
    await potIs(p, 2);
    await seen(p, actor("girl"));
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("no cards: the woman and the child walk along the bottom edge", async (p) => {
    await seen(p, actor("woman"));
    await seen(p, actor("child"));
    assert.equal(await p.evaluate(() => T.decor("ivanjdan-door").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });
});
