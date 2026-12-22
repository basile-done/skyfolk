// Patriots' Day on the mock dashboard: the Sunday (the church, the parade,
// the two lanterns) and the Monday (the crowd on the green, the rider and
// the doors, the breakfast, the parade, the runners, the lantern walk), with
// the weather's changes. (Scrolling, dialogs, teardown, reduced motion: the
// conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "patriots-day-us";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-12-01", temperature: 10, ...wx } });
const T_OUT = 120000;
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const seen = (p, name, timeout = 40000) => until(p, (s) => document.querySelector(s), actor(name), timeout);
const decor = (p, id, timeout = 20000) => until(p, (id) => T.decor(id).length === 1, id, timeout);
const count = (p, id, sel) => p.evaluate(({ id, sel }) => T.decor(id)[0].querySelectorAll(sel).length, { id, sel });

describe("patriots-day-us, the Sunday before", () => {
  h.test("morning: the white church with a dark window and a neighbour walking past; no lanterns", async (p) => {
    await decor(p, "church");
    await seen(p, "neighbour");
    assert.equal(await count(p, "church", "[data-lamp]"), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("afternoon: the fife and drum lead a parade, onlookers watching", async (p) => {
    await decor(p, "watch");
    await seen(p, "fifer");
    await seen(p, "drummer");
    assert.equal(await count(p, "watch", "[data-onlooker]"), 3);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("dusk: two lanterns side by side in the steeple", async (p) => {
    await decor(p, "church");
    await until(p, () => T.decor("church")[0].querySelectorAll("[data-lamp]").length === 2, null, 15000);
    const [a, b] = await p.evaluate(() => [...T.decor("church")[0].querySelectorAll("[data-lamp]")].map((e) => __rect(e)));
    assert.ok(Math.abs(a.top - b.top) < 3 && Math.abs(a.left - b.left) > 6, JSON.stringify([a, b]));
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "dusk" }), timeout: T_OUT });
});

describe("patriots-day-us, the Monday", () => {
  h.test("dawn, cold and clear: the crowd on the green with figures in long coats at its far end, frost, the sun, a neighbour arriving", async (p) => {
    await decor(p, "green");
    assert.ok((await count(p, "green", '[data-person="crowd"]')) >= 6);
    assert.equal(await count(p, "green", '[data-person="coat"]'), 4);
    assert.equal(await count(p, "green", '[data-grass="frost"]'), 1);
    assert.equal(await count(p, "green", "[data-sun]"), 1);
    assert.equal(await count(p, "green", "[data-umbrella]"), 0);
    await seen(p, "neighbour");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn", temperature: 1 }), timeout: T_OUT });

  h.test("the small hours: fewer on the green", async (p) => {
    await decor(p, "green");
    assert.equal(await count(p, "green", '[data-person="crowd"]'), 4);
    assert.equal(await count(p, "green", "[data-sun]"), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: T_OUT });

  h.test("dawn in the rain: umbrellas over the crowd", async (p) => {
    await decor(p, "green");
    assert.ok((await count(p, "green", "[data-umbrella]")) >= 3);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dawn" }), timeout: T_OUT });

  h.test("morning: the rider calls, the doors open; then the breakfast and the fife and drum", async (p) => {
    await decor(p, "doors");
    await decor(p, "table");
    await seen(p, "rider");
    await until(p, () => [...document.querySelectorAll('#skyfolk-decor [data-door] img')].some((i) => new DOMMatrixReadOnly(i.style.transform).m41 < -1), null, 40000);
    await seen(p, "fifer", 80000);
    await seen(p, "drummer");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 200000 });

  h.test("afternoon: runners stream past onlookers with cups", async (p) => {
    await decor(p, "cups");
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="runner"]').length >= 5, null, 30000);
    assert.equal(await count(p, "cups", "[data-onlooker]"), 3);
    assert.equal(await count(p, "cups", "[data-umbrella]"), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "afternoon" }), timeout: T_OUT });

  h.test("afternoon in the heat: a fourth onlooker", async (p) => {
    await decor(p, "cups");
    assert.equal(await count(p, "cups", "[data-onlooker]"), 4);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon", temperature: 32 }), timeout: T_OUT });

  h.test("night: people walk with candle lanterns to the old wooden bridge", async (p) => {
    await decor(p, "bridge");
    await seen(p, "vigil");
    assert.ok((await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="vigil"] [data-look="handlamp"]').length)) >= 2);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: T_OUT });

  h.test("on a phone the crowd on the green stays within the screen", async (p) => {
    await decor(p, "green");
    const b = await p.evaluate(() => __rect(T.decor("green")[0]));
    assert.ok(b.left >= 0 && b.right <= 390, JSON.stringify(b));
  }, { mode: "window", viewport: { width: 390, height: 800 }, cfg: cfg("day", { condition: "cloudy", phase: "dawn" }), timeout: T_OUT });
});
