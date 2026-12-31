// St. Lucia Day on the mock dashboard: each scene of the day, the weather in
// the window, and the walk on a phone with no wide card.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "st-lucia-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-12-13", temperature: 8, condition: "sunny", phase: "morning", rising: true, ...wx } });
// A recorder, every 50 ms: what has been seen together.
const install = (p) => p.evaluate(() => {
  const R = (window.__r = { names: {}, looks: {}, dark: 0, door: false, lit: 0, lines: 0, mist: false, candle: false, star: false, reflect: false, pane: {},  });
  setInterval(() => {
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      if (+getComputedStyle(a).opacity < 0.5) continue;
      const n = a.dataset.sfActor;
      R.names[n] = true;
      for (const w of a.querySelectorAll("[data-look]")) {
        R.looks[`${n}:${w.dataset.look}`] = true;
        if (w.dataset.look === "crown") R.lit = Math.max(R.lit, Math.round(-new DOMMatrixReadOnly(getComputedStyle(w.querySelector("img")).transform).m41 / w.offsetWidth));
      }
    }
    const room = document.querySelector('[data-sf-decor="sl-room"]');
    if (room) {
      const op = (k) => +(room.querySelector(`[data-k="${k}"]`) || { style: {} }).style.opacity || 0;
      R.dark = Math.max(R.dark, op("dark"));
      R.door = R.door || op("door") > 0;
      for (const k of ["mist", "candle", "star", "reflect"]) R[k] = R[k] || op(k) > 0;
      R.lines = Math.max(R.lines, [...room.querySelectorAll("[data-line]")].filter((e) => +e.style.opacity).length);
      for (const c of ["sl-drop", "sl-flake", "sl-branch"]) if (room.querySelector(`.${c}`)) R.pane[c] = true;
    }
  }, 50);
});
const scene = (name, wx, done, check, o = {}) => h.test(name, async (p) => {
  await install(p);
  await until(p, done, null, o.ms || 45000);
  await check(await p.evaluate(() => window.__r), p);
  // the scene ends and the next one starts
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 60000);
  await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, 60000);
}, { mode: "window", cfg: cfg(wx), timeout: 200000, ...o });

describe("St. Lucia Day", () => {
  scene("small hours: the dough, the raisins, the handprint", { phase: "night", condition: "clear-night" }, () => __r.looks["grandfather:print"] && __r.names["sl-raisin"], (r) => {
    assert.ok(r.names["sl-dough"] && r.names["sl-stool"] && r.names["small-star-boy"], JSON.stringify(r.names));
  });
  scene("dawn: the crown set on and lit, seven candles", { phase: "dawn" }, () => __r.lit === 7, (r) => {
    assert.ok(r.names.mother && r.names["sl-crown"] && r.looks["lucia:sash"], JSON.stringify(r.names));
  });
  scene("morning: the lamp out, in at the door, five in white sing", {}, () => __r.names["star-boy"] && __r.dark === 1, (r) => {
    for (const n of ["lucia", "attendant-curls", "attendant-plaits", "small-star-boy", "star-boy", "mother", "grandfather"]) assert.ok(r.names[n], n);
    assert.ok(r.door && r.looks["lucia:crown"] && r.looks["lucia:sash"] && r.lit === 7);
  });
  scene("afternoon: the crown tried on before the pane", { phase: "afternoon", rising: false }, () => __r.reflect, (r) => {
    assert.ok(r.names["sl-crown"] && r.names["sl-plate4"] && r.names["attendant-curls"], JSON.stringify(r.names));
  });
  scene("dusk: one candle, a star leaned and a star drawn", { phase: "dusk", rising: false }, () => __r.lines === 10, (r) => {
    assert.ok(r.candle && r.star && r.mist);
  });
  scene("rain on the pane", { condition: "rainy" }, () => __r.pane["sl-drop"], (r) => assert.ok(!r.looks["lucia:umbrella"]));
  scene("storm: a lashing branch", { condition: "lightning-rainy" }, () => __r.pane["sl-branch"], () => {});
  scene("snow: flakes behind the pane", { condition: "snowy", temperature: -8 }, () => __r.pane["sl-flake"], () => {});
  scene("a phone with no wide card: three walk with their lights", { condition: "rainy", phase: "dawn" }, () => __r.names.lucia && __r.names["small-star-boy"] && __r.names["attendant-curls"], (r) => {
    assert.ok(!r.names["star-boy"] && !r.names.mother && r.looks["lucia:crown"]);
  }, { viewport: PHONE, query: { cols: "4", stack: "0" } });
  for (const [name, wx] of [["in the middle of the singing", {}], ["while the crown is set on", { phase: "dawn" }]]) {
    h.test(`stopped ${name}: no error, nothing left`, async (p) => {
      const logs = [];
      p.on("console", (m) => logs.push(m.text()));
      await until(p, () => !!document.querySelector('[data-sf-actor="lucia"]'), null, 45000);
      await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
      await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 20000);
      await p.waitForTimeout(3000);
      assert.deepEqual(logs.filter((t) => /stopped with an error|TypeError|Uncaught/.test(t)), []);
    }, { mode: "window", cfg: cfg(wx), timeout: 100000 });
  }
});
