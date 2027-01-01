// Mladenci on the mock dashboard: the kitchen on a card, each scene of each
// part of the day, in the order the date plays them.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mladenci-rs";
const ON = { ...only(ID), shows: { cultures: ["serbia"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-03-22", temperature: 10, ...wx } });
const MORNING = { condition: "sunny", phase: "morning", rising: true };
const AFTERNOON = { condition: "sunny", phase: "afternoon", rising: false };
const DUSK = { condition: "partlycloudy", phase: "dusk", rising: false };
const NIGHT = { condition: "clear-night", phase: "night", rising: false };
const SMALL = { condition: "clear-night", phase: "night", rising: true };
const DAWN = { condition: "sunny", phase: "dawn", rising: true };

const install = (p) => p.evaluate((id) => {
  window.__box = () => { const on = T.decor("kitchen").pop() || document.querySelector("[data-kitchen]"); return on && on.getBoundingClientRect().width ? on : null; };
  window.__el = (k) => { const b = __box(); return b && b.querySelector(`[data-k="${k}"]`); };
  window.__f = (k) => { const e = __el(k); return e ? +e.dataset.f : null; };
  window.__r = (k) => __el(k).getBoundingClientRect();
  window.__buns = () => [...__box().querySelectorAll('[data-k^="bun-"]')].filter((e) => /^bun-\d+$/.test(e.dataset.k));
  // another window: the date's next sequence
  window.__next = () => { sfTest.SHOW.stop(); wb.playSeasonal(`${id}:day`); };
}, ID);
// The scene after n earlier sequences of this part of the day.
async function skip(p, n, first) {
  await until(p, (k) => __el(k), first, 20000);
  for (let i = 0; i < n; i++) {
    await p.evaluate(() => __next());
    await p.waitForTimeout(2600);
  }
}
const wait = (p, fn, arg = null, ms = 45000) => until(p, fn, arg, ms);
const at = (cond, extra = {}) => ({ mode: "window", cfg: cfg(cond), timeout: 150000, ...extra });

describe("Mladenci", () => {
  h.test("the morning: one gap on a shining tray, the husband with full cheeks, the chicken into the gap", async (p) => {
    await install(p);
    await wait(p, () => __el("tray") && __buns().length === 39 && !__el("bun-39"));
    await wait(p, () => __buns().every((b) => +b.dataset.f === 3) && __f("head-man") === 7);
    assert.ok(await p.evaluate(() => __r("head-man").left < __r("head-wife").left));
    await wait(p, () => { const c = __r("chick"), a = __r("bun-38"); return c.left > a.left && Math.abs(c.bottom - a.bottom) < 8; });
  }, at(MORNING));

  h.test("the door: the smallest in front, pointing at the plate; then the three go, the chicken held before him", async (p) => {
    await install(p);
    await skip(p, 1, "tray");
    await wait(p, () => __el("body-tiny") && __el("bun-girl") && __el("bun-boy") && __f("head-tiny") === 2);
    assert.ok(await p.evaluate(() => __r("body-tiny").left < __r("body-girl").left && __r("body-girl").left < __r("body-boy").left));
    await wait(p, () => __el("chick") && __f("head-tiny") === 3 && __r("plate").right > __r("body-tiny").left);
  }, at(MORNING, { viewport: PHONE }));

  h.test("the postman: a bun in his hand, the pencil behind his ear", async (p) => {
    await install(p);
    await skip(p, 2, "tray");
    await wait(p, () => __el("pencil") && __el("bun") && __f("head-post") === 13 && Math.abs(__r("pencil").top - __r("head-post").top - 14) < 14);
  }, at(MORNING));

  h.test("the afternoon: six people and three vases, then the slanting board with her hands under the blue one", async (p) => {
    await install(p);
    await wait(p, () => ["wife", "man", "godma", "godpa", "friend", "aunt"].every((n) => __el(`body-${n}`)) && ["blue", "yellow", "green"].every((c) => __el(`vase-${c}`)));
    await p.evaluate(() => __next());
    await wait(p, () => __el("board") && __f("board") === 1 && __el("arml-wife") && __el("arml-wife").dataset.hand === "up" && __r("vase-blue").left > __r("board").left + 50);
    await wait(p, () => __el("board") && __f("board") === 0 && __el("vase-yellow") && __el("vase-green"));
  }, at(AFTERNOON, { viewport: PHONE }));

  h.test("dusk: spoons, brush and towel in the three vases", async (p) => {
    await install(p);
    await wait(p, () => __el("spoons") && __el("brush") && __el("towel") && __f("towel") === 1 && __el("armr-wife").dataset.hand === "hip");
  }, at(DUSK));

  h.test("the night: a thread of honey between the halves; then the brush at his mouth and her head up", async (p) => {
    await install(p);
    await wait(p, () => __el("thread") && __el("half-l") && __el("half-r"));
    await p.evaluate(() => __next());
    await wait(p, () => __el("brush") && __f("head-pj") === 12);
    await wait(p, () => __el("head-wife") && __f("head-wife") === 3);
  }, at(NIGHT));

  h.test("dawn: the raw rounds and the chicken; the oven lights", async (p) => {
    await install(p);
    await wait(p, () => __el("tray") && __el("chick") && __f("chick") === 0 && __buns().length === 40);
    await wait(p, () => __f("oven") === 1);
  }, at(DAWN));

  h.test("the small hours: the cloth over the bowl, his nose under it, then white with flour", async (p) => {
    await install(p);
    await wait(p, () => __el("bowl") && __f("bowl") === 3 && __f("head-pj") === 5);
    await wait(p, () => __f("head-pj") === 10);
  }, at(SMALL));

  h.test("rain: a hooded caller, no umbrella", async (p) => {
    await install(p);
    await wait(p, () => __el("hood-godma"));
    assert.equal(await p.evaluate(() => !!document.querySelector('[data-sf-umbrella], [data-look="umbrella"]')), false);
  }, at({ ...AFTERNOON, condition: "rainy", temperature: 8 }));

  h.test("snow and frost: snow on hoods and on the hat, breath on the step", async (p) => {
    await install(p);
    await skip(p, 1, "tray");
    await wait(p, () => __el("cap-tiny") && __el("cap-girl") && __el("hood-girl") && !__el("hood-tiny") && __el("breath-girl"));
  }, at({ ...MORNING, condition: "snowy", temperature: -3 }));

  h.test("heat: bare forearms, the door open", async (p) => {
    await install(p);
    await wait(p, () => __el("arml-wife") && __el("arml-wife").dataset.sp === "wifeBare" && __f("door") === 1);
  }, at({ ...MORNING, temperature: 27 }, { viewport: PHONE }));

  h.test("narrow cards: the oven and half a table, no window", async (p) => {
    await install(p);
    await wait(p, () => __el("tray") && __el("head-wife") && __el("head-man"));
    assert.equal(await p.evaluate(() => !!__el("sky") || !!__el("door")), false);
    assert.ok(await p.evaluate(() => __box().getBoundingClientRect().width < 300));
  }, at(MORNING, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } }));

  h.test("no card wide enough: three presents along the bottom", async (p) => {
    await install(p);
    await wait(p, () => ["parcel-0", "parcel-1", "parcel-2"].every((k) => __el(k)) && !__el("table"));
  }, at(AFTERNOON, { viewport: PHONE, query: { cols: "4", stack: "0" } }));
});
