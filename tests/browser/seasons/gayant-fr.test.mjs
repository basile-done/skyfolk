// The Fêtes de Gayant on the mock dashboard: the fair and the shut doors
// before, the family coming out on Sunday, the lift to Binbin, the
// procession, Monday's walk and lanterns, Tuesday's walk home, the feather
// after, and the street on a phone. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "gayant-fr";
const SUNNY = { condition: "sunny", phase: "morning" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const INIT = () => {
  // actors of that name that can be seen now: shown (opacity > 0.5) and on the screen
  window.__vis = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
};
const opts = (pv, wx, extra = {}) => ({ mode: "window", cfg: cfg(pv, wx), init: INIT, timeout: 150000, ...extra });
const seen = (p, name, n = 1, timeout = 60000) => until(p, ({ name, n }) => __vis(name).length >= n, { name, n }, timeout);
const GIANTS = ["gayant", "marie", "jacquot", "fillon", "binbin"];

describe("Fêtes de Gayant", () => {
  h.test("lead-up: the fair on the cards, the doors shut, a child looks up", async (p) => {
    await until(p, () => T.decor("fair").length === 1 && T.decor("fair-stall").length === 1, null, 20000);
    await seen(p, "house");
    await seen(p, "watcher");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    assert.equal(await p.evaluate(() => GIANT_COUNT()), 0);
  }, opts(`${ID}:lead`, SUNNY, { init: () => { window.GIANT_COUNT = () => ["gayant", "marie", "binbin"].reduce((n, g) => n + __vis(g).length, 0); window.__vis = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5); } }));

  h.test("Sunday morning: the family comes out, on the street, Gayant the tallest; then a child is lifted to Binbin", async (p) => {
    await seen(p, "drummer");
    await seen(p, "fool");
    for (const g of GIANTS) await seen(p, g);
    const hs = await p.evaluate((names) => names.map((n) => __rect(document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)).height), GIANTS);
    assert.deepEqual(hs, [...hs].sort((a, b) => b - a), `${hs}`);
    // their feet on the bottom edge
    const feet = await p.evaluate(() => innerHeight - __rect(__vis("gayant")[0]).bottom);
    assert.ok(Math.abs(feet) < 8, `${feet}`);
    await until(p, () => T.decor("crowd").length >= 1, null, 10000);
    await seen(p, "parent", 1, 90000);
    await until(p, () => {
      const a = __vis("parent")[0], S = sfTest.season("gayant-fr").internals.sprites(), img = a && a.querySelector(".fr img, img.st");
      if (!img || img.getAttribute("src") !== S.parent.url) return false;
      const t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
      return Math.round(-m.m41 / S.parent.w) === 4;
    }, null, 30000);
  }, opts(`${ID}:day`));

  h.test("Sunday afternoon: the hobby-horse goes ahead, the parents close the procession", async (p) => {
    await seen(p, "fool");
    for (const g of GIANTS) await seen(p, g);
    const xs = await p.evaluate(() => ["binbin", "jacquot", "fillon", "marie", "gayant"].map((n) => { const r = __rect(__vis(n)[0]); return r.left + r.width / 2; }));
    assert.ok(xs[0] > xs[4], `walking right, Binbin ahead of Gayant: ${xs}`);
  }, opts(`${ID}:day`, { condition: "sunny", phase: "afternoon" }));

  h.test("Monday: Binbin and the low door; in the evening lanterns behind the band", async (p) => {
    await seen(p, "low-door");
    await seen(p, "binbin");
    await seen(p, "gayant");
    await p.evaluate(() => { wb.setPreview({ condition: "clear-night", phase: "night", rising: false }); });
    await seen(p, "lantern-kid", 2, 90000);
    await seen(p, "drummer");
  }, opts(`${ID}:day:1`, { condition: "sunny", phase: "afternoon" }, { timeout: 200000 }));

  h.test("Tuesday at night: home to the house, then the doors shut", async (p) => {
    await seen(p, "house");
    for (const g of GIANTS) await seen(p, g);
    // every giant goes in, the house still standing
    await until(p, () => ["gayant", "marie", "jacquot", "fillon", "binbin"].every((n) => __vis(n).length === 0) && __vis("house").length === 1, null, 90000);
  }, opts(`${ID}:day:2`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("after: the doors shut and one feather; the fair still up", async (p) => {
    await seen(p, "house");
    await seen(p, "feather");
    await until(p, () => T.decor("fair").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __vis("gayant").length), 0);
  }, opts(`${ID}:after`));

  h.test("on a phone in rain: the procession fits the street, umbrellas on the people watching", async (p) => {
    await seen(p, "gayant");
    await until(p, () => T.decor("crowd").some((b) => b.querySelectorAll("img").length > 1), null, 20000);
    const r = await p.evaluate(() => __rect(__vis("gayant")[0]).height);
    assert.ok(r < 130, `${r}`);
  }, opts(`${ID}:day`, { condition: "rainy", phase: "afternoon" }, { viewport: PHONE }));

  h.test("on its real dates", async (p) => {
    await seen(p, "house");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; }), ["day", 2]);
  }, { mode: "window", init: INIT, cfg: { ...only(ID), preview: { date: "2027-07-13", condition: "sunny", phase: "dusk" } }, timeout: 90000 });
});
