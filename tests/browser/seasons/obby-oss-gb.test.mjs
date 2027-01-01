// 'Obby 'Oss on the mock dashboard, a test for the review lines: the dance
// and the sinking, the stable door, the greenery, the night singing, the
// homecoming and the walk home, the weather, a narrow screen, and a scene
// stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, rhythm } from "../lib/helpers.mjs";

const h = harness();
const ID = "obby-oss-gb";
const ON = { ...only(ID), ...rhythm(10), // the scenes follow one another
  shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-05-01", condition: "sunny", temperature: 13, phase: "afternoon", rising: false, ...wx } });
const opts = (wx, extra = {}) => ({ mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(wx), timeout: 240000, ...extra });
const install = (p) => p.evaluate(() => {
  const I = () => sfTest.season("obby-oss-gb").internals;
  window.__all = (who) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${who}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.9);
  // the name of the pose a figure shows (the 'Oss: its frame number)
  window.__pose = (who) => {
    const a = __all(who)[0];
    if (!a) return null;
    const f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform).m41 / parseFloat(a.style.width));
    return who === "oss" ? f : Object.keys(I().POSES[who])[f];
  };
  window.__box = (who) => __all(who)[0].getBoundingClientRect();
  window.__sheet = (who, key) => !!__all(who)[0] && __all(who)[0].querySelector("img.st").getAttribute("src") === I().sprites()[key].url;
  window.__door = () => T.decor("door")[0] || null;
  window.__doorFrame = () => { const img = __door() && __door().querySelector("img"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0 : null; };
  window.__seen = {};
  window.__watch = (key, fn) => setInterval(() => { if (fn()) __seen[key] = true; }, 60);
});
const seen = (p, key, timeout = 150000) => until(p, (k) => !!__seen[k], key, timeout);
// the scene ends (everybody gone) and the next one starts
const again = async (p) => {
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 150000);
  await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, 60000);
};
const watch = (p, list) => p.evaluate((list) => { for (const [k, src] of list) __watch(k, new Function(`return (${src});`)); }, list);

describe("'Obby 'Oss", () => {
  h.test("afternoon: it whirls behind the Teaser, comes nose to nose, sinks flat while she kneels, and springs up", async (p) => {
    await install(p);
    await watch(p, [
      ["whirl", `__pose("oss") >= 6 && __pose("oss") <= 9 && /^c/.test(__pose("teaser")) && __box("teaser").left + 23 > __box("oss").left + 49`],
      ["nose", `__pose("oss") === 5 && __pose("teaser") === "lean" && (() => { const d = __box("teaser").left + 23 - __box("oss").left - 49; return d > 55 && d < 80; })()`],
      ["kneel", `__pose("oss") === 16 && /^stroke/.test(__pose("teaser") || "") && __pose("drummer") === "still" && __pose("girl") === "breath"`],
      ["leap", `__pose("oss") === 17 && __box("oss").bottom < __box("drummer").bottom - 8 && __box("teaser").left + 23 - __box("oss").left - 49 > 68`],
    ]);
    for (const k of ["whirl", "nose"]) await seen(p, k);
    await again(p);
    for (const k of ["kneel", "leap"]) await seen(p, k);
  }, opts());

  h.test("morning: the door opens and the 'Oss comes through it tilted, the Teaser before it", async (p) => {
    await install(p);
    await watch(p, [["tilted", `__doorFrame() === 2 && __pose("oss") === 12 && __all("teaser").length === 1`], ["head", `__doorFrame() === 2 && __pose("oss") === 10`]]);
    await seen(p, "head");
    await seen(p, "tilted");
    await again(p);
  }, opts({ phase: "morning", rising: true }));

  h.test("dawn: the old man up the ladder with a bough, the girl with flowers, three boughs and three flowers at last", async (p) => {
    await install(p);
    await watch(p, [
      ["up", `/^tie/.test(__pose("elder") || "") && __box("girl").bottom - __box("elder").bottom > 15 && !!__door().querySelector("[data-ladder]")`],
      ["given", `__pose("girl") === "give" && __pose("elder") === "take"`],
      ["done", `!!__door() && __door().querySelectorAll("[data-bough]").length === 3 && __door().querySelectorAll("[data-flower]").length === 3`],
    ]);
    for (const k of ["up", "given", "done"]) await seen(p, k);
    await again(p);
  }, opts({ phase: "dawn", rising: true }));

  h.test("small hours: five in coats before the shut door, the girl with her eyes shut", async (p) => {
    await install(p);
    await watch(p, [["sing", `["accordion", "drummer", "teaser", "elder", "girl"].every((w) => __sheet(w, w + "_n")) && /^shut/.test(__pose("girl")) && __doorFrame() === 0`]]);
    await seen(p, "sing");
    await again(p);
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("dusk: it turns before the open door, goes in, and then they walk home, the girl with round arms", async (p) => {
    await install(p);
    await watch(p, [
      ["turn", `__doorFrame() === 2 && __pose("oss") >= 6 && __pose("oss") <= 9`],
      ["wave", `/^wave/.test(__pose("girl") || "") && __doorFrame() === 0 && __all("oss").length === 0`],
      ["home", `/^q/.test(__pose("girl") || "") && __all("oss").length === 0 && __doorFrame() === 0`],
    ]);
    for (const k of ["turn", "wave", "home"]) await seen(p, k);
    await again(p);
  }, opts({ condition: "partlycloudy", phase: "dusk" }));

  h.test("rain: clear capes, no umbrella, a ring of drops round the 'Oss", async (p) => {
    await install(p);
    await watch(p, [["ring", `document.querySelectorAll('[data-ring="drop"]').length >= 8 && __sheet("drummer", "drummer_r") && __sheet("oss", "ossWet") && !document.querySelector('[data-look="umbrella"]')`]]);
    await seen(p, "ring");
  }, opts({ condition: "rainy", temperature: 11 }));

  h.test("storm: the skirt pressed aside, the 'Oss leaning", async (p) => {
    await install(p);
    await watch(p, [["lean", `__sheet("oss", "ossStormM") || __sheet("oss", "ossStormP")`]]);
    await seen(p, "lean");
  }, opts({ condition: "lightning-rainy", temperature: 11 }));

  h.test("snow: white flies off the black round", async (p) => {
    await install(p);
    await watch(p, [["before", `__sheet("oss", "ossSnow")`], ["flakes", `document.querySelectorAll('[data-ring="snow"]').length >= 8`]]);
    await seen(p, "before");
    await seen(p, "flakes");
  }, opts({ condition: "snowy", temperature: -1 }));

  h.test("heat: after the leap the girl fans with a twig", async (p) => {
    await install(p);
    await watch(p, [["fan", `/^fan/.test(__pose("girl") || "") && __sheet("girl", "girl_h")`]]);
    await seen(p, "fan", 200000);
  }, opts({ temperature: 28 }));

  h.test("no wide card: the Teaser, the 'Oss and the drummer along the bottom", async (p) => {
    await install(p);
    await watch(p, [["row", `["teaser", "oss", "drummer"].every((w) => __all(w).length === 1 && "sfFixed" in __all(w)[0].dataset && innerHeight - __box(w).bottom < 8) && __all("girl").length === 0`]]);
    await seen(p, "row");
  }, opts({}, { query: { cols: "4", stack: "0" } }));

  h.test("the page hidden halfway: nothing stays and nothing fails", async (p) => {
    await install(p);
    await until(p, () => __all("oss").length === 1, null, 60000);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 20000);
    await p.waitForTimeout(3000);
    assert.deepEqual(p.errs, []);
  }, opts());
});
