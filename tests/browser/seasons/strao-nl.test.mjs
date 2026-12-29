// strao-nl on the mock dashboard: each review line that a program can see.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "strao-nl";
const A = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const HORSE = A("horse");
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const opts = (c, extra = {}) => ({ mode: "window", cfg: c, timeout: 240000, ...extra });
const count = (p, sel, n, timeout = 60000) => until(p, ([s, k]) => document.querySelectorAll(s).length >= k, [sel, n], timeout);
const there = (p, sel, timeout = 60000) => until(p, (s) => !!document.querySelector(s), sel, timeout);
const none = async (p, sel) => assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, sel), 0, sel);
const look = (name) => `${HORSE} [data-look="${name}"]`;
const morning = (condition, o = {}) => cfg(condition, "morning", { rising: true, temperature: 7, ...o });
const noon = (condition, o = {}) => cfg(condition, "afternoon", { rising: false, noon: true, temperature: 7, ...o });
const later = (condition, o = {}) => cfg(condition, "afternoon", { rising: false, noon: false, temperature: 7, ...o });
// the horses' boxes: their middles stay at least a horse's width apart
const apart = async (p) => {
  const xs = await p.evaluate((s) => [...document.querySelectorAll(s)].map((a) => { const r = a.getBoundingClientRect(); return r.x + r.width / 2; }).sort((a, b) => a - b), HORSE);
  xs.slice(1).forEach((x, i) => assert.ok(x - xs[i] >= 58, `${xs}`));
};
const stop = async (p) => {
  await p.evaluate(() => { document.documentElement.style.minHeight = "3000px"; window.scrollTo(0, 60); window.dispatchEvent(new Event("scroll")); });
  await until(p, (s) => !document.querySelector(s), HORSE, 15000);
  await p.waitForTimeout(2000);
};

describe("strao-nl", () => {
  h.test("morning: a row with riders at the heads and two judges; then the riders mounted and the horn", async (p) => {
    await count(p, HORSE, 3);
    await count(p, A("rider"), 3);
    await count(p, A("judge"), 2);
    await there(p, look("trim"));
    await there(p, look("mane"));
    await none(p, look("man"));
    await apart(p);
    await there(p, look("man"), 90000);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, look("man")), 3);
    await none(p, A("judge"));
    await there(p, look("arm-blow"));
    await there(p, "#skyfolk-show .st-mark");
  }, opts(morning("sunny")));

  h.test("hour after noon: the surf, three in the saddle, a hoof lifted, the horn and the pats, nobody dismounts", async (p) => {
    await count(p, HORSE, 3);
    await there(p, A("sea"));
    await count(p, look("man"), 3);
    await until(p, (s) => [...document.querySelectorAll(s)].some((a) => { const i = a.querySelector(".fr img"); return /translateX\(-240px\)/.test(i.style.transform); }), HORSE);
    await there(p, look("arm-pat"));
    await there(p, look("arm-blow"));
    await none(p, A("rider"));
    await apart(p);
    await stop(p);
  }, opts(noon("sunny")));

  h.test("afternoon: the surf first, then the band ahead of three riders, then the cakes", async (p) => {
    await there(p, A("sea"));
    await count(p, A("band"), 3, 120000);
    await count(p, HORSE, 3);
    await there(p, A("child"));
    await none(p, A("sea"));
    const x = await p.evaluate(([b, h2]) => [Math.min(...[...document.querySelectorAll(b)].map((e) => e.getBoundingClientRect().x)), Math.max(...[...document.querySelectorAll(h2)].map((e) => e.getBoundingClientRect().x))], [A("band"), HORSE]);
    assert.ok(x[0] > x[1], `${x}`);
    await there(p, `${A("woman")} [data-look="plate0"]`, 120000);
    await there(p, `${A("rider")} [data-look="cake"]`);
    await there(p, `${A("child")} [data-look="cake"]`);
    await there(p, `${A("rider")} [data-look="cake"]`);
  }, opts(later("sunny")));

  h.test("rain: capes, ribbons hanging, no umbrella", async (p) => {
    await count(p, HORSE, 3);
    await there(p, `${HORSE}[data-wear="cape"][data-mane="hang"]`);
    await none(p, '#skyfolk-show [data-look="umbrella"]');
  }, opts(noon("rainy")));

  h.test("storm: higher foam, no horn", async (p) => {
    await there(p, '[data-sea="surfhigh"]');
    await there(p, look("arm-pat"));
    await p.waitForTimeout(5000);
    await none(p, look("arm-blow"));
    await none(p, "#skyfolk-show .st-mark");
  }, opts(noon("lightning-rainy")));

  h.test("wind: ribbons and manes stream, more foam", async (p) => {
    await there(p, `${HORSE}[data-mane="wind"]`);
    await there(p, '[data-sea="surfmore"]');
  }, opts(noon("windy")));

  h.test("snow and frost: snow on horses and riders, breath", async (p) => {
    await there(p, look("hsnow"));
    await there(p, look("snow"));
    await there(p, `${HORSE} [data-breath="horse"]`);
    await there(p, `${HORSE} [data-breath="man"]`);
  }, opts(noon("snowy", { temperature: -3 })));

  h.test("fog: the far horses paler, wide soft marks", async (p) => {
    await there(p, look("arm-blow"));
    await there(p, "#skyfolk-show .st-mark");
    assert.match(await p.evaluate((s) => document.querySelector(s).querySelector(".fl").style.filter, `${HORSE}[data-coat="black"]`), /contrast/);
  }, opts(noon("fog")));

  h.test("hot: white shirts, a rider wipes the forehead", async (p) => {
    await there(p, `${HORSE}[data-wear="hot"]`);
    await there(p, look("arm-wipe"));
  }, opts(noon("sunny", { temperature: 31 })));

  h.test("no card wide enough: the riders along the bottom with foam under them", async (p) => {
    await count(p, HORSE, 3);
    await there(p, A("sea"));
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), HORSE));
  }, opts(noon("sunny"), { query: { tiles: "0", stack: "0" } }));
});
