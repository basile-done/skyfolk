// Lucia on the mock dashboard: each scene, the weather in the window, the
// small card and the walk with no wide card.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lucia-se";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-12-13", temperature: 3, condition: "sunny", phase: "morning", rising: true, ...wx } });
// A recorder, every 50 ms: what has been seen together.
const install = (p) => p.evaluate(() => {
  const R = (window.__r = { names: {}, door: 0, under: 0, lamp: 0, sill: 0, pane: {}, most: 0, apart: 999, discs: 0, umbrella: false });
  setInterval(() => {
    const xs = [];
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      if (+getComputedStyle(a).opacity < 0.5) continue;
      const n = a.dataset.sfActor;
      R.names[n] = true;
      if (a.querySelector('[data-look="umbrella"]')) R.umbrella = true;
      if (/lucia|attendant|star-boy|child/.test(n)) xs.push(a.getBoundingClientRect().x + a.offsetWidth / 2);
    }
    R.most = Math.max(R.most, xs.length);
    const room = document.querySelector('[data-sf-decor="lu-room"]');
    if (room) {
      const op = (k) => +(room.querySelector(`[data-k="${k}"]`) || { style: {} }).style.opacity || 0;
      for (const k of ["under", "sill"]) R[k] = Math.max(R[k], op(k));
      R.lamp = Math.max(R.lamp, op("shine"));
      const open = room.querySelector('[data-door="2"]');
      if (open && open.style.display !== "none") R.door = 1;
      for (const c of ["lu-drop", "lu-flake", "lu-branch", "lu-casement"]) if (room.querySelector(`.${c}`)) R.pane[c] = true;
    }
  }, 50);
});
const scene = (name, wx, done, check, o = {}) => h.test(name, async (p) => {
  const logs = [];
  p.on("console", (m) => logs.push(m.text()));
  await install(p);
  await until(p, done, null, o.ms || 60000);
  await check(await p.evaluate(() => window.__r), p);
  assert.deepEqual(logs.filter((t) => /stopped with an error|TypeError|Uncaught/.test(t)), []);
}, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(wx), timeout: 200000, ...o });

describe("Lucia", () => {
  scene("morning: in at the door, five in file, then out again", {}, () => __r.door && __r.most === 5, (r) => {
    for (const n of ["lucia", "attendant-girl", "attendant-boy", "star-boy", "child", "grown-up", "old-man", "lu-tray", "lu-table"]) assert.ok(r.names[n], n);
    assert.ok(!r.umbrella);
  });
  scene("small hours: the old man asleep, light under the door", { phase: "night", condition: "clear-night" }, () => __r.under > 0 && __r.names["old-man"], (r) => {
    assert.ok(!r.names.lucia && r.names["grown-up"]);
  });
  scene("afternoon: buns, the child and a raisin", { phase: "afternoon", rising: false }, () => __r.names["lu-raisin"], (r) => {
    assert.ok(r.names.child && r.names["lu-lantern"] && r.names["lu-bun"] && r.lamp === 0);
  }, { ms: 90000 });
  scene("dusk: the lamp is lit", { phase: "dusk", rising: false }, () => __r.lamp > 0.9, () => {});
  scene("rain on the panes, no umbrella", { condition: "rainy" }, () => __r.pane["lu-drop"] && __r.names.lucia, (r) => assert.ok(!r.umbrella));
  scene("storm: a branch behind the panes", { condition: "lightning-rainy" }, () => __r.pane["lu-branch"], () => {});
  scene("snow: flakes behind the panes", { condition: "snowy", temperature: -5 }, () => __r.pane["lu-flake"], () => {});
  scene("heat: the window stands open", { temperature: 27 }, () => __r.pane["lu-casement"], () => {});
  scene("fog: a disc round each light", { condition: "fog" }, () => __r.names.lucia, async (r, p) => {
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-sf-actor="lucia"] [data-light]')));
  });
  scene("a 240 px card: three in the line and the old man", {}, () => __r.names.child && __r.names["attendant-girl"], (r) => {
    assert.ok(!r.names["star-boy"] && !r.names["attendant-boy"] && r.names["old-man"]);
  }, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } });
  scene("a phone with no wide card: three in file along the bottom", { condition: "windy" }, () => __r.names.lucia && __r.names["star-boy"] && __r.names["attendant-girl"], (r) => {
    assert.ok(!r.names.child && !r.names["old-man"] && !r.umbrella);
  }, { viewport: PHONE, query: { cols: "4", stack: "0" } });
  for (const [name, wx, who] of [["in the procession", {}, "lucia"], ["in the fika", { phase: "afternoon", rising: false }, "child"], ["in the night's sleep", { phase: "night", condition: "clear-night" }, "old-man"]]) {
    h.test(`stopped ${name}: no error, nothing left`, async (p) => {
      const logs = [];
      p.on("console", (m) => logs.push(m.text()));
      await until(p, `!!document.querySelector('[data-sf-actor="${who}"]')`, null, 60000);
      await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
      await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 20000);
      await p.waitForTimeout(3000);
      assert.deepEqual(logs.filter((t) => /stopped with an error|TypeError|Uncaught/.test(t)), []);
    }, { mode: "window", cfg: cfg(wx), timeout: 120000 });
  }
});
