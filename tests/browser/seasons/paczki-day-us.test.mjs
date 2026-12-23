// Pączki Day on the mock dashboard: before light the window lights and a
// third one joins; at dawn the queue grows; in the morning one comes out
// with a white box and the line stays as long; umbrellas in the rain and
// snow on the hats leave the line as long; in the afternoon the box is
// opened and bitten into; at dusk it is empty; at night the child; on a
// phone and on a row of cards too low to walk on; the real date. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "paczki-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 4, condition: "sunny", ...wx } });
const install = (p) => p.evaluate(() => {
  const box = () => T.decor("paczki").pop();
  window.__n = (sel) => (box() ? box().querySelectorAll(sel).length : 0);
  window.__line = () => __n("[data-pz]");
  window.__tableBox = () => { const b = box() && box().querySelector("[data-box]"); return b ? +b.dataset.box : null; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__st = () => (sfTest.SHOW.run && sfTest.SHOW.run.owner.paczkiDate || { st: {} }).st;
});

describe("Pączki Day", () => {
  h.test("the small hours: two at the dark door, the window lights, a third joins", async (p) => {
    await install(p);
    await until(p, () => __line() === 2, null, 20000);
    await until(p, () => __st().lit, null, 15000);
    await until(p, () => __line() === 3 && __st().early, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: the queue grows by one", async (p) => {
    await install(p);
    await until(p, () => __line() >= 2 && !__st().gathered, null, 20000);
    const n = await p.evaluate(() => __line());
    await until(p, () => __st().gathered, null, 20000);
    assert.equal(await p.evaluate(() => __line()), n + 1, "joined the moment it is marked");
  }, { mode: "window", cfg: cfg({ phase: "dawn", rising: true }), timeout: 90000 });

  h.test("the morning: one comes out with a white box, and the line is as long as before", async (p) => {
    await install(p);
    await until(p, () => __line() >= 3, null, 20000);
    const n = await p.evaluate(() => __line());
    await until(p, () => __seen("customer").some((a) => a.querySelector('[data-look="prop"]')), null, 30000);
    assert.equal(await p.evaluate(() => __line()), n);
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), timeout: 90000 });

  h.test("rain: an umbrella for each in the line, and for the one going home; snow: snow on every hat", async (p) => {
    await install(p);
    await until(p, () => __line() >= 3, null, 20000);
    assert.equal(await p.evaluate(() => __n("[data-pz]")), 6);
    assert.equal(await p.evaluate(() => [...T.decor("paczki").pop().querySelectorAll("[data-pz]")].every((e) => e.children.length === 2)), true, "body and umbrella");
    await until(p, () => __seen("customer").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    await p.evaluate(() => wb.setPreview({ ...wb._config.preview, condition: "snowy", temperature: -4 }));
    await until(p, () => __n("[data-pz]") === 6 && T.decor("paczki").pop().querySelector("[data-bakery] img"), null, 60000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the afternoon: the box opened, one taken and bitten into", async (p) => {
    await install(p);
    await until(p, () => __tableBox() === 0, null, 20000);
    await until(p, () => __tableBox() === 1 && __st().opened, null, 20000);
    await until(p, () => __tableBox() === 2 && __st().taken === 1, null, 20000);
    await until(p, () => __seen("child").some((a) => a.querySelector('[data-look="prop"]')), null, 10000);
    assert.equal(await p.evaluate(() => __line()), 0, "no queue indoors");
  }, { mode: "window", cfg: cfg({ phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("dusk: the empty box and the sugar; nobody under an umbrella indoors", async (p) => {
    await install(p);
    await until(p, () => __tableBox() === 5 && __seen("parent").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("the night: the child at the empty box", async (p) => {
    await install(p);
    await until(p, () => __tableBox() === 5 && __seen("child").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("on a phone: the line and the bakery on one card", async (p) => {
    await install(p);
    await until(p, () => __line() >= 3 && __n("[data-bakery]") === 1, null, 20000);
    const b = await p.evaluate(() => { const r = T.decor("paczki").pop().getBoundingClientRect(); return [r.left, r.right, innerWidth]; });
    assert.ok(b[0] >= 0 && b[1] <= b[2], `${b}`);
  }, { mode: "window", viewport: { width: 390, height: 800 }, cfg: cfg({ phase: "morning", rising: true }), timeout: 90000 });

  h.test("on its real date, 9 February 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-09", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
