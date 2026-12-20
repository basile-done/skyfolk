// Osterräderlauf on the mock dashboard: Holy Saturday morning the
// haulers are at the rope and the wet wheel stands in its river picture
// on the kept card; Easter Sunday afternoon the horse cart rolls with
// helpers behind it on its real date; at dusk from a fresh page the
// packed wheel at the hilltop is lit with a slow glow and the burning
// wheel rolls, the date remembering the rolled wheel; on a phone the
// stage and a figure still show. Scrolling, dialogs, keep-clear and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "osterraederlauf-de";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { date: "2027-03-28", condition, phase, temperature: 8, ...o } });
const install = (p) => p.evaluate(() => {
  window.__box = (id) => T.decor(id)[0] || null;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__rolled = () => (wb.orDate && wb.orDate.st && wb.orDate.st.rolled) || 0;
});

describe("osterraederlauf-de", () => {
  h.test("Holy Saturday morning: a hauler at the rope and the wet wheel in the river picture on its card", async (p) => {
    await install(p);
    await until(p, () => __seen("hauler").length >= 1 && __box("wheel") && __box("wheel").querySelector("img"), null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    assert.ok(await p.evaluate(() => __box("wheel").getBoundingClientRect().width >= 140), "the stage box drawn on its card");
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning", { date: "2027-03-27" }), timeout: 120000 });

  h.test("Easter Sunday afternoon on its real date: the horse cart rolls with a helper walking behind it", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length >= 1, null, 40000);
    await until(p, () => __seen("helper").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
    const r = await p.evaluate(() => { const a = __seen("cart")[0].getBoundingClientRect(), b = __seen("helper")[0].getBoundingClientRect(); return { cart: a.left + a.width / 2, helper: b.left + b.width / 2, dy: Math.abs(a.bottom - b.bottom) }; });
    assert.ok(r.dy < 40, `helper on the cart's road: ${JSON.stringify(r)}`);
    assert.ok(r.helper < r.cart, `the helper walks behind the cart: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "sunny", phase: "afternoon", temperature: 14 } }, timeout: 120000 });

  h.test("Easter Sunday dusk from a fresh page: the burning wheel appears at the hilltop, rolls, and the date remembers it rolled", async (p) => {
    await install(p);
    await until(p, () => __seen("burnWheel").length >= 1 && +getComputedStyle(__seen("burnWheel")[0]).opacity > 0.9, null, 60000);
    const glow = await p.evaluate(() => { const g = document.querySelector('[data-look="wheel-glow"]'); return g ? +getComputedStyle(g).opacity : 0; });
    assert.ok(glow > 0.1, `the wheel's steady glow travels with it: ${glow}`);
    await until(p, () => __rolled() >= 1, null, 60000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { temperature: 9 }), timeout: 180000 });

  h.test("on a phone at dusk: the wheel stage stands on its card and somebody is there", async (p) => {
    await install(p);
    await until(p, () => __box("wheel") && __seen().length >= 1, null, 60000);
    const n = await p.evaluate(() => __seen().length);
    assert.ok(n >= 1 && n <= 5, `figures on the phone stage: ${n}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "clear-night", "dusk", { temperature: 9 }), timeout: 120000 });
});
