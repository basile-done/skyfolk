// Braemar Gathering on the mock dashboard: the afternoon's four scenes in
// turn, the morning's, the weather's looks, the narrow screen's band along the
// bottom, and a scene cut short.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only, rhythm } from "../lib/helpers.mjs";

const h = harness();
const ID = "braemar-gathering-gb";
const DEMO = { demo: "home" };
const ON = { ...only(ID), ...rhythm(10), // the scenes follow one another
  shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", condition: "sunny", temperature: 13, phase: "afternoon", rising: false, ...wx } });
const install = (p) => p.evaluate(() => {
  const shownNow = (e) => +getComputedStyle(e).opacity > 0.9;
  window.__who = (who) => [...document.querySelectorAll(`#skyfolk-show [data-bg-who="${who}"]`)].filter(shownNow);
  window.__thing = (name) => [...document.querySelectorAll(`#skyfolk-show [data-bg="${name}"]`)];
  window.__scene = () => { const e = [...document.querySelectorAll("#skyfolk-show [data-bg-name]")].pop(); return e ? e.dataset.bgName : null; };
  window.__deg = (e) => { const m = new DOMMatrixReadOnly(getComputedStyle(e).transform); return (Math.atan2(m.b, m.a) * 180) / Math.PI; };
  // every picture of the show's own that was ever put up
  window.__all = new Set();
  setInterval(() => { for (const e of document.querySelectorAll("#skyfolk-show [data-bg]")) __all.add(e.dataset.bg); }, 100);
});
const scene = (p, name, ms = 120000) => until(p, (n) => __scene() === n, name, ms);
const KNOWN = ["breath", "bucket", "sponge", "grass", "hill", "peg", "caber", "shaft", "hammer", "house", "platform", "tent", "fog", "thing"];
const known = async (p) => assert.deepEqual((await p.evaluate(() => [...__all])).filter((n) => !KNOWN.includes(n)), [], "no crown, flag or cup: only these things");

describe("Braemar Gathering", () => {
  h.test("afternoon: the caber up, over and away; then the band; then the hill race; then the dancer", async (p) => {
    await install(p);
    // 1: upright against his shoulder, the onlookers' heads back
    await until(p, () => __thing("caber").length && Math.abs(__deg(__thing("caber")[0])) < 10 && __who("athlete").length === 1, null, 40000);
    // 2: on its other end, then falling away, and flat
    await until(p, () => __thing("caber").length && Math.abs(__deg(__thing("caber")[0])) > 170, null, 30000);
    await until(p, () => __thing("caber").length && Math.abs(__deg(__thing("caber")[0]) - 90) < 3, null, 30000);
    // 3: the judge, then the boy at the big man's side
    await until(p, () => __who("judge").length === 1, null, 30000);
    await until(p, () => {
      const a = __who("athlete")[0], b = __who("boy")[0];
      if (!a || !b) return false;
      const A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
      return A.left < B.left && B.left - A.left < 60;
    }, null, 30000);
    // 4: three pipers and a drummer
    await scene(p, "march");
    await until(p, () => __who("leader").length + __who("piper").length === 3 && __who("drummer").length === 1 && __who("boy").length === 1, null, 40000);
    // 5: the runners get small on the hill
    await scene(p, "hillrace");
    await until(p, () => __thing("hill").length === 1 && __who("runnerW").some((a) => a.getBoundingClientRect().height < 34), null, 40000);
    // 6: the dancer on the platform with the piper
    await scene(p, "dancer");
    await until(p, () => __thing("platform").length === 1 && __who("dancer").length === 1 && __who("leader").length === 1, null, 40000);
    await known(p);
  }, { mode: "window", query: DEMO, cfg: cfg({}), timeout: 420000 });

  h.test("morning: the trunk on a shoulder and the boy, the band, then the hammer and the judge far off", async (p) => {
    await install(p);
    await until(p, () => __thing("caber").length && __deg(__thing("caber")[0]) > 85 && __who("athlete").length === 1, null, 40000);
    await until(p, () => __who("boy").length === 1 && __thing("peg").length === 1, null, 40000);
    await scene(p, "march");
    await scene(p, "hammer");
    await until(p, () => __thing("hammer").length === 1 && __who("judge").length === 1, null, 40000);
    // it flies far from the man who threw it
    await until(p, () => {
      const b = __thing("hammer")[0], a = __who("athlete")[0];
      return b && a && b.getBoundingClientRect().left - a.getBoundingClientRect().right > 80;
    }, null, 40000);
    await known(p);
  }, { mode: "window", query: DEMO, cfg: cfg({ phase: "morning", rising: true }), timeout: 420000 });

  h.test("rain: hooded waterproofs from the wet sheets, no umbrella", async (p) => {
    await install(p);
    await until(p, () => __who("farmer").length === 1 && __who("athlete").length === 1, null, 40000);
    const got = await p.evaluate(() => {
      const S = sfTest.season("braemar-gathering-gb").internals.SETS.wet();
      return {
        wet: __who("farmer")[0].querySelector("img.st").getAttribute("src") === S.farmer.url,
        umbrellas: document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length,
      };
    });
    assert.deepEqual(got, { wet: true, umbrellas: 0 });
  }, { mode: "window", query: DEMO, cfg: cfg({ condition: "rainy", temperature: 11 }), timeout: 90000 });

  h.test("storm: the second scene's kilts from the windy sheets", async (p) => {
    await install(p);
    await scene(p, "march");
    await until(p, () => __who("drummer").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __who("drummer")[0].querySelector("img.st").getAttribute("src") === sfTest.season("braemar-gathering-gb").internals.SETS.wetW().drummer.url), true);
  }, { mode: "window", query: DEMO, cfg: cfg({ condition: "lightning-rainy", temperature: 11 }), timeout: 200000 });

  h.test("fog: grey over the top of the hill, above the runners", async (p) => {
    await install(p);
    await scene(p, "hillrace", 200000);
    await until(p, () => __thing("fog").length === 1 && __thing("fog")[0].parentElement.dataset.bgScene === "front", null, 40000);
  }, { mode: "window", query: DEMO, cfg: cfg({ condition: "fog", temperature: 10 }), timeout: 300000 });

  h.test("27 degrees: a bucket and a sponge, the hot sheets", async (p) => {
    await install(p);
    await until(p, () => __thing("bucket").length === 1 && __thing("sponge").length === 1 && __who("athlete").length === 1, null, 40000);
  }, { mode: "window", query: DEMO, cfg: cfg({ temperature: 27 }), timeout: 90000 });

  h.test("narrow tiles: the band along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __who("drummer").length === 1, null, 40000);
    const got = await p.evaluate(() => [__scene(), Math.round(innerHeight - __who("drummer")[0].getBoundingClientRect().bottom)]);
    assert.equal(got[0], "march");
    assert.ok(got[1] >= -2 && got[1] <= 12, `${got[1]}`);
  }, { mode: "window", viewport: { width: 390, height: 844 }, query: { cols: "4", stack: "0" }, cfg: cfg({ phase: "morning", rising: true }), timeout: 90000 });

  h.test("the tab hidden in the middle of the toss: everything goes, no error", async (p) => {
    await install(p);
    await until(p, () => __thing("caber").length && Math.abs(__deg(__thing("caber")[0])) < 10, null, 40000);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector("#skyfolk-show [data-bg]"), null, 10000);
    await p.waitForTimeout(1500);
  }, { mode: "window", query: DEMO, cfg: cfg({}), timeout: 90000 });
});
