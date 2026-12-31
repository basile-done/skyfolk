// Jokkmokks marknad on the mock dashboard: each review line that a program can
// see, the bottom walk, and a scene stopped halfway. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "jokkmokks-marknad-se";
const DATES = ["2027-02-04", "2027-02-05", "2027-02-06"];
const cfg = (day, phase, rising, wx = {}) => ({
  ...only(ID), seasonal_preview: `${ID}:day:${day}`,
  preview: { date: DATES[day], temperature: -12, condition: "sunny", phase, rising, ...wx },
});
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// Every 100 ms: what the stalls' decoration shows.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const s = { scene: null, seen: {}, n: {}, umbrella: !!document.querySelector('[data-look="umbrella"]'), animal: !!document.querySelector('[data-jm="tent"],[data-jm="reindeer"],[data-jm="dog"]') };
    for (const r of document.querySelectorAll("#skyfolk-decor [data-jm-root]")) {
      s.scene = r.dataset.jmScene || s.scene;
      for (const e of r.querySelectorAll("[data-jm]")) {
        if (+getComputedStyle(e).opacity < 0.5) continue;
        const k = e.dataset.jm;
        s.n[k] = (s.n[k] || 0) + 1;
        s.seen[k] = { pose: e.dataset.pose, gear: e.dataset.gear, f: e.dataset.f, open: e.dataset.open };
      }
    }
    window.__rec.push(s);
  }, 100);
});
const saw = (p, fn, ms = 60000) => until(p, `window.__rec.some(${fn})`, null, ms);
const rec = (p) => p.evaluate(() => window.__rec);
const run = (name, c, steps, query) => h.test(name, async (p) => {
  await install(p);
  for (const s of steps) await saw(p, s, 100000);
  const r = await rec(p);
  assert.ok(r.every((s) => !s.umbrella && !s.animal), "no umbrella, no animal, no tent");
}, { ...view, cfg: c, ...(query ? { query } : {}) });

describe("Jokkmokks marknad", () => {
  run("Thursday morning: mittens put on a thin man over a table", cfg(0, "morning", true), [
    '(s) => s.scene === "market" && s.n.stall === 2 && s.seen.seller && s.seen.thin && s.seen.thin.gear === "0" && s.seen.pair',
    '(s) => s.seen.thin && s.seen.thin.gear === "1" && s.seen.seller',
  ]);
  run("Saturday morning: mittens, scarf and hat, and he smiles", cfg(2, "morning", true), [
    '(s) => s.seen.thin && s.seen.thin.gear === "2" && s.seen.cap',
    '(s) => s.seen.thin && s.seen.thin.gear === "3" && s.seen.thin.pose === "easy"',
  ]);
  run("Friday morning: a handshake with a child", cfg(1, "morning", true), [
    '(s) => s.seen.scarf && s.seen.thin',
    '(s) => s.seen.child && s.seen.child.pose === "offer" && s.seen.thin && /shake/.test(s.seen.thin.pose) && s.seen.thin.gear === "2"',
  ]);
  run("dawn: the cloths roll up and two traders clap", cfg(0, "dawn", true), [
    '(s) => s.scene === "open" && s.seen.cloth && s.seen.cloth.open === "0"',
    '(s) => s.seen.seller && s.seen.baker && s.seen.seller.pose === "clapc" && s.seen.baker.pose === "clapc" && s.seen.cloth.open === "1"',
  ]);
  run("Thursday afternoon, the second sequence: steam at a door", cfg(0, "afternoon", false), [
    '(s) => s.scene === "market"',
    '(s) => s.scene === "warm" && s.seen.house && s.seen.house.f === "2" && s.seen.steam && s.seen.oldman',
    '(s) => s.scene === "warm" && s.seen.thin && s.seen.oldman && s.seen.oldman.pose === "pdoor"',
  ]);
  run("Saturday night: a last pair of mittens on the baker", cfg(2, "night", false, { condition: "clear-night" }), [
    '(s) => s.scene === "pack" && s.seen.box && s.seen.baker',
    '(s) => s.scene === "pack" && s.seen.lastpair && s.seen.baker && s.seen.baker.gear === "0"',
    '(s) => s.scene === "pack" && s.seen.baker && s.seen.baker.gear === "1"',
  ]);
  run("small hours: shut stalls, a man at a lit window", cfg(0, "night", true, { condition: "clear-night" }), [
    '(s) => s.scene === "shut" && s.seen.cloth && s.seen.cloth.open === "0" && s.seen.thin && s.seen.thin.pose === "peer" && !s.seen.seller',
  ]);
  run("-32 degrees: breath and stamping", cfg(0, "morning", true, { temperature: -32 }), ['(s) => s.seen.breath && Object.values(s.seen).some((o) => o.pose === "stamp")']);
  run("3 degrees: drops, slush, puddles", cfg(0, "morning", true, { temperature: 3 }), ["(s) => s.seen.drop && s.seen.slush && s.n.puddle >= 2 && !s.seen.ground"]);
  run("snow: the roofs grow thicker", cfg(0, "morning", true, { condition: "snowy", temperature: -6 }), ['(s) => s.seen.roofsnow && s.seen.roofsnow.f === "0"', '(s) => s.seen.roofsnow && s.seen.roofsnow.f === "1"']);
  run("rain: hoods, drops, no umbrella", cfg(0, "morning", true, { condition: "rainy", temperature: 3 }), ['(s) => s.scene === "market" && s.seen.drop && s.seen.mother']);
  run("storm: mittens straight out, the stalls open", cfg(0, "morning", true, { condition: "lightning-rainy", temperature: -3 }), ['(s) => s.seen.hang && +s.seen.hang.f % 3 === 2 && s.seen.seller && s.seen.cloth.open === "1"']);
  run("27 degrees: no snow", cfg(0, "morning", true, { temperature: 27 }), ['(s) => s.scene === "market" && s.seen.thin && !s.seen.ground && !s.seen.slush && !s.seen.roofsnow']);
  h.test("cards of 240 px: one stall on each", async (p) => {
    await until(p, () => {
      const roots = [...document.querySelectorAll("#skyfolk-decor [data-jm-root]")].filter((r) => r.querySelector('[data-jm="stall"]'));
      return roots.length && roots.every((r) => r.querySelectorAll('[data-jm="stall"]').length === 1) && roots.some((r) => r.querySelector('[data-jm="thin"]') && r.querySelector('[data-jm="seller"]') && r.querySelector('[data-jm="child"]'));
    }, null, 100000);
  }, { ...view, viewport: { width: 272, height: 800 }, cfg: cfg(0, "morning", true) });
  h.test("no card wide enough: three walk along the bottom and stop to stamp", async (p) => {
    await until(p, () => ["thin", "mother", "child"].every((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"][data-jm-stop]`)), null, 60000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-jm-root]").length), 0);
  }, { ...view, cfg: cfg(0, "morning", true), query: { cols: "4", stack: "0" } });
  h.test("stopped halfway: no error, nothing left", async (p) => {
    await install(p);
    await saw(p, '(s) => s.seen.pair && s.seen.thin');
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-jm-root]").length), 0);
    assert.deepEqual(p.errs, []);
  }, { ...view, cfg: cfg(0, "morning", true) });
});
