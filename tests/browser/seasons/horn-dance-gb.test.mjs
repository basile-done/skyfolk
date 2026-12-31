// The Horn Dance on the mock dashboard: the horns in the hands at the
// shoulders, the two rows, the door, the farm, the hat on the step, the
// weather, a narrow dashboard.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only, rhythm } from "../lib/helpers.mjs";

const h = harness();
const ID = "horn-dance-gb";
// one long window, so that the next scene follows
const ON = { ...only(ID), ...rhythm(5), shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-09-06", temperature: 16, condition: "sunny", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__seen = (name) => __all(name).filter((a) => { const r = a.getBoundingClientRect(); return +getComputedStyle(a).opacity > 0.5 && r.right > 0 && r.left < innerWidth; });
  window.__frame = (a) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform).m41 / parseFloat(a.style.width));
  window.__horns = (c) => __seen("dancer").filter((a) => a.dataset.horns === c).length;
  window.__porch = () => { const e = document.querySelector("#skyfolk-decor [data-porch]"); return e && { f: +e.dataset.f, hat: +e.dataset.hat, lamp: +e.dataset.lamp }; };
  window.__brolly = () => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length;
});
// the scene ends, the stage empties, and the next one starts
const nextScene = async (p) => {
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 90000);
  await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, 30000);
};
const run = (name, wx, fn, o = {}) => h.test(name, async (p) => { await install(p); await fn(p); await nextScene(p); assert.equal(await p.evaluate(() => __brolly()), 0); }, { mode: "window", cfg: cfg(wx), timeout: 210000, ...o });

describe("Abbots Bromley Horn Dance", () => {
  run("dusk: white and brown rows, as many of each, then the Bowman", { phase: "dusk" }, async (p) => {
    await until(p, () => __horns("white") >= 2 && __horns("white") === __horns("brown") && __seen("bowman").length === 1 && __seen("boy").length === 1, null, 30000);
  });
  run("morning: the door opens and the lad goes down on his knees", { phase: "morning" }, async (p) => {
    await until(p, () => __porch() && __porch().f === 2, null, 30000);
    await until(p, () => __seen("dancer").some((a) => a.dataset.who === "b2" && [7, 8].includes(__frame(a))), null, 30000);
  });
  run("afternoon: horns lean on the wall, three or two of each, a cow looks", { phase: "afternoon" }, async (p) => {
    await until(p, () => !!document.querySelector('#skyfolk-decor [data-cow="1"]'), null, 40000);
    const n = await p.evaluate(() => ["white", "brown"].map((c) => document.querySelectorAll(`#skyfolk-decor [data-lean="${c}"]`).length));
    assert.ok(n[0] === n[1] && n[0] >= 1, `${n}`);
  });
  run("night: the horns go in, the dancers come out empty-handed, a hat stays on the step", { condition: "clear-night", phase: "night", rising: false }, async (p) => {
    await until(p, () => __porch() && __porch().f === 2, null, 40000);
    await until(p, () => __all("dancer").length > 0 && __all("dancer").every((a) => !a.dataset.horns) && __seen("dancer").length > 0, null, 40000);
    await until(p, () => __porch() && __porch().hat === 1 && __porch().f === 0, null, 60000);
  });
  run("dawn: the boy and the sleeping lad before a shut door, no horns out", { phase: "dawn" }, async (p) => {
    await until(p, () => __seen("boy").length === 1 && __seen("dancer").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__porch().f, __horns("white") + __horns("brown")]), [0, 0]);
  });
  run("rain: capes and water from the tips", { condition: "rainy", phase: "dusk" }, async (p) => {
    await until(p, () => __seen("dancer").length >= 2 && !!document.querySelector("#skyfolk-show [data-drip]"), null, 30000);
  });
  run("fog: a lamp by the door", { condition: "fog", phase: "morning" }, async (p) => {
    await until(p, () => __porch() && __porch().lamp === 1, null, 30000);
  });
});
