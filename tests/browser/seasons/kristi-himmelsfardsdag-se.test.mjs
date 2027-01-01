// Kristi himmelsfärdsdag on the mock dashboard: the birch and the cuckoo, the
// listening and the counting, coffee from under the blanket, the empty hook,
// the call behind the hands, the sleeping bird; rain, storm, snow, warmth,
// fog, narrow cards and no card at all.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "kristi-himmelsfardsdag-se";
const cfg = (wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-06", condition: "sunny", phase: "dawn", temperature: 10, rising: true, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__f = (a) => { const i = a.querySelector("img.st"); return Math.round(-parseFloat((/translateX\((-?[\d.]+)px\)/.exec(i.style.transform) || [0, 0])[1]) / parseFloat(a.style.width)); };
  window.__all = (n) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__one = (n, f) => __all(n).some((a) => __f(a) === f);
  window.__bird = () => { const b = T.decor("kh-birch")[0]; const i = b && b.querySelector(".bird img"); return i ? Math.round(-parseFloat((/translateX\((-?[\d.]+)px\)/.exec(i.style.transform) || [0, 0])[1]) / parseFloat(i.parentElement.parentElement.style.width)) : null; };
  window.__umbrella = () => !!document.querySelector('#skyfolk-show [data-look="umbrella"]');
});
const F = { stand: 6, ear: 7, yawn: 12, under: 15, call: 19, count6: 33, storm: 24, finger: 9 };
const seen = (p, fn, arg, ms = 60000) => until(p, fn, arg, ms);
const run = (name, c, body, o = {}) => h.test(name, async (p) => { await install(p); await body(p); assert.equal(await p.evaluate(() => __umbrella()), false, "no umbrella"); }, { mode: "window", cfg: c, timeout: 120000, ...o });

describe("Kristi himmelsfärdsdag", () => {
  run("dawn: three ears, then two marks and six fingers", cfg(), async (p) => {
    await seen(p, (f) => __one("gran", f) && __one("father", f) && __one("girl", f) && __bird() === 1, F.ear);
    await seen(p, (f) => __one("girl", f) && document.querySelectorAll("#skyfolk-show .mk").length >= 1, F.count6);
  });
  run("morning: a hand under the blanket", cfg({ phase: "morning" }), async (p) => {
    await seen(p, (f) => __one("gran", f) && __all("blanket").length === 1, F.under);
  });
  run("small hours: in file, a yawn", cfg({ phase: "night" }), async (p) => {
    await seen(p, (f) => __one("girl", f) && __all("gran").length === 1 && __all("father").length === 1, F.yawn);
  });
  run("afternoon: the angler and a ring, then the girl calls", cfg({ phase: "afternoon", rising: false }), async (p) => {
    await seen(p, () => __all("ring").length === 1 && __all("angler").length === 1);
    await seen(p, (f) => __one("girl", f) && __all("gran").length === 1, F.call, 90000);
  });
  run("night: a sleeping bird", cfg({ phase: "night", rising: false }), async (p) => {
    await seen(p, () => __bird() === 4);
    assert.equal(await p.evaluate(() => __all("gran").length), 0);
  });
  run("rain: all three out, no umbrella", cfg({ condition: "rainy" }), async (p) => {
    await seen(p, (f) => __one("gran", f) && __one("girl", f), F.ear);
  });
  run("storm: hands on the trunk", cfg({ condition: "lightning-rainy" }), async (p) => {
    await seen(p, (f) => __one("gran", f) && __one("father", f), F.storm);
  });
  run("snow and frost: snow on the branch, breath", cfg({ condition: "snowy", temperature: -1 }), async (p) => {
    await seen(p, () => document.querySelectorAll("#skyfolk-show img").length > 3 && __all("gran").length === 1 && __all("lump").length === 1);
  });
  run("17 degrees: the morning's three", cfg({ phase: "morning", temperature: 17 }), async (p) => {
    await seen(p, () => __all("gran").length === 1 && __all("father").length === 1);
  });
  run("fog: a grey bird", cfg({ condition: "fog" }), async (p) => {
    await seen(p, () => __bird() !== null);
  });
  run("narrow cards: a smaller birch, two people", cfg(), async (p) => {
    await seen(p, () => __all("gran").length === 1 && __all("girl").length === 1 && T.decor("kh-birch").length === 1);
    assert.equal(await p.evaluate(() => __all("father").length), 0);
  }, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } });
  run("no wide card: three along the bottom, listening", cfg(), async (p) => {
    await seen(p, (f) => __one("gran", f) && __all("girl").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 8), F.ear);
    assert.equal(await p.evaluate(() => T.decor("kh-birch").length), 0);
  }, { viewport: { width: 390, height: 844 }, query: { cols: "4", stack: "0" } });
});
