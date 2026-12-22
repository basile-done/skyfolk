// Kirchweih on the mock dashboard: the tree raised on Saturday, the ring with
// the alarm clock on Sunday, the roof in rain, and the burial of the fair on
// Monday evening. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "kirchweih-de";
const ON = { ...only(ID), shows: { cultures: ["germany"], holidays: { [ID]: true } } };
const cfg = (part, wx, date = "2026-06-03") => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 16, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__box = () => { const bs = T.decor("kw-tree"), b = bs[bs.length - 1]; return b || null; };
  window.__q = (s) => { const b = __box(); return b ? b.querySelector(s) : null; };
  window.__angle = () => { const t = __q('[data-kw="tree"]'); return t ? +t.dataset.angle : null; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  // visible figures of a kind standing over the floor box
  window.__onFloor = (names) => {
    const b = __box();
    if (!b) return [];
    const r = b.getBoundingClientRect();
    return names.flatMap(__seen).filter((a) => { const q = a.getBoundingClientRect(), x = (q.left + q.right) / 2; return x > r.left + 2 && x < r.right - 2; });
  };
});

describe("Kirchweih", () => {
  h.test("the Saturday morning: the trunk goes from lying to halfway, pushed with poles", async (p) => {
    await install(p);
    await until(p, () => __angle() === 0, null, 15000);
    await until(p, () => !!__q('[data-kw="pole"]'), null, 20000);
    assert.equal(await p.evaluate(() => __onFloor(["lad", "girl", "child"]).length), 0, "nobody where the trunk lies");
    await until(p, () => __angle() === 45, null, 30000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the Sunday afternoon: couples in the ring, the clock shakes and rings, a tower with its cloth", async (p) => {
    await install(p);
    await until(p, () => __seen("couple").length >= 2, null, 20000);
    await until(p, () => !!__q('[data-kw="clock"]'), null, 10000);
    await until(p, () => __seen("couple").some((a) => a.querySelector('img[data-look="flowers"]')), null, 10000);
    await until(p, () => !!T.decor("kw-tower").length, null, 10000);
    const before = await p.evaluate(() => __q('[data-kw="clock"] img').style.transform);
    await until(p, (b) => __q('[data-kw="clock"] img') && __q('[data-kw="clock"] img').style.transform !== b, before, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon", rising: false }), timeout: 120000 });

  h.test("the Sunday in rain: a roof's edge beside the tree, couples under it", async (p) => {
    await install(p);
    await until(p, () => !!__q('[data-kw="roof"]'), null, 15000);
    await until(p, () => __seen("couple").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => {
      const r = __q('[data-kw="roof"]').getBoundingClientRect();
      return __seen("couple").every((a) => { const q = a.getBoundingClientRect(), x = (q.left + q.right) / 2; return x > r.left && x < r.right; });
    }), true);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("no cards: the tree and the dance stand at the bottom of the screen, the watchers off the floor", async (p) => {
    await install(p);
    const floor = () => document.querySelector('#skyfolk-show [data-kw="floor"]');
    await until(p, () => __seen("couple").length >= 2 && document.querySelector('#skyfolk-show [data-kw="floor"] [data-kw="tree"]'), null, 40000);
    assert.equal(await p.evaluate(() => {
      const f = document.querySelector('#skyfolk-show [data-kw="floor"]').getBoundingClientRect();
      const low = Math.abs(f.bottom - innerHeight) < 8;
      const off = ["girl", "child", "player"].flatMap(__seen).every((a) => { const q = a.getBoundingClientRect(), x = (q.left + q.right) / 2; return x < f.left || x > f.right; });
      return low && off;
    }), true);
    await p.evaluate(`window.__floor = (${floor})()`);
    await until(p, () => !__seen("couple").length, null, 40000);
    assert.ok(await p.evaluate(() => __floor.isConnected), "the tree stays between two dances");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon", rising: false }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("the Monday evening: the crate is carried in, set down, covered with leaves", async (p) => {
    await install(p);
    await until(p, () => __seen("bearer").some((a) => a.querySelector('img[data-look="crate"]')), null, 25000);
    assert.equal(await p.evaluate(() => !!__q('[data-kw="crate"]')), false, "not down before it is carried in");
    await until(p, () => !!__q('[data-kw="crate"]'), null, 30000);
    await until(p, () => !!__q('[data-kw="leaves"]'), null, 20000);
  }, { mode: "window", cfg: cfg("day:1", { condition: "partlycloudy", phase: "night", rising: false }), timeout: 120000 });
});
