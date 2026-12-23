// Stir-up Sunday on the mock dashboard: one kitchen on a card; in the
// afternoon the family behind the table, each stirring with eyes shut while
// the bowl moves along and the coin drops in; in the morning the ingredients
// on the table; at dusk the covered pot steaming; in the evening the pot put
// up on the shelf; at 390 px the whole kitchen on one card. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "stir-up-sunday-gb";
const ON = { ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 8, ...wx } });
const DAY = { condition: "cloudy", phase: "afternoon", rising: false };
// The kitchen as it is on screen: each picture's name and its frame.
const install = (p) => p.evaluate(() => {
  window.__box = () => T.decor("kitchen").pop();
  window.__el = (k) => { const b = __box(); return b && b.querySelector(`[data-k="${k}"]`); };
  window.__f = (k) => { const e = __el(k); return e ? +e.dataset.f : null; };
  window.__x = (k) => { const e = __el(k); return e ? e.getBoundingClientRect().left : null; };
});
const SHUT = 1;

describe("Stir-up Sunday", () => {
  h.test("the afternoon: mum, then the girl, stirs with eyes shut; the coin drops; the bowl goes from place to place", async (p) => {
    await install(p);
    await until(p, () => __el("bowl") && __el("head-mum"), null, 20000);
    await until(p, (s) => __f("head-mum") === s && __f("spoon") > 0 && __el("star"), SHUT, 20000);
    assert.equal(await p.evaluate((s) => ["girl", "dad", "boy"].filter((n) => __f(`head-${n}`) === s).length, SHUT), 0, "only the stirrer's eyes are shut");
    const x0 = await p.evaluate(() => __x("bowl"));
    await until(p, () => __el("coin"), null, 20000);
    const y0 = await p.evaluate(() => __el("coin").getBoundingClientRect().top);
    await until(p, (y) => __el("coin") && __el("coin").getBoundingClientRect().top > y + 12, y0, 10000);
    await until(p, (s) => __f("head-girl") === s && __el("bowl") && __f("spoon") > 0, SHUT, 20000);
    assert.ok(await p.evaluate((x) => __x("bowl") > x + 15, x0), "the bowl has moved along to the girl");
    await until(p, (s) => __f("head-boy") === s, SHUT, 40000);
  }, { mode: "window", cfg: cfg(DAY), timeout: 120000 });

  h.test("the morning: the ingredients end up on the table", async (p) => {
    await install(p);
    await until(p, () => ["fruit", "peel", "crumbs", "sugar", "spice"].every((n) => __el(`item-${n}`)) && __el("bowl"), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("dusk: the pot steams on the stove", async (p) => {
    await install(p);
    await until(p, () => __el("steam") && __el("pot"), null, 20000);
    const f = await p.evaluate(() => __f("steam"));
    await until(p, (f) => __f("steam") !== f, f, 5000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 60000 });

  h.test("the evening: the pot is carried up to the shelf", async (p) => {
    await install(p);
    await until(p, () => __el("pot") && __el("shelf"), null, 20000);
    assert.ok(await p.evaluate(() => __el("pot").getBoundingClientRect().left < __el("shelf").getBoundingClientRect().left - 60), "on the stove first");
    await until(p, () => { const a = __el("pot"), b = __el("shelf"); if (!a || !b) return false; const r = a.getBoundingClientRect(), s = b.getBoundingClientRect(); return Math.abs(r.left - s.left) <= 6 && Math.abs(r.bottom - s.top) <= 6; }, null, 30000);
    assert.equal(await p.evaluate(() => !!__el("steam")), false);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("at 390 px: one kitchen on one card, inside the screen, no umbrella in the rain", async (p) => {
    await install(p);
    await until(p, () => __el("bowl") && __el("table") && __el("stove"), null, 20000);
    const r = await p.evaluate(() => { const b = __box().getBoundingClientRect(); return { n: T.decor("kitchen").length, l: b.left, r: b.right, w: innerWidth, um: document.querySelectorAll('#skyfolk-decor [data-look="umbrella"]').length }; });
    assert.equal(r.n, 1);
    assert.ok(r.l >= -1 && r.r <= r.w + 1, JSON.stringify(r));
    assert.equal(r.um, 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "rainy", phase: "afternoon", rising: false }), timeout: 60000 });
});
