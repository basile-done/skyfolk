// La Braderie de Lille on the mock dashboard: each review line that a program
// can see, the bottom walk, and a scene stopped halfway. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "braderie-de-lille-fr";
const DATES = { lead: "2027-09-03", 0: "2027-09-04", 1: "2027-09-05" };
const cfg = (part, phase, rising, wx = {}) => ({
  ...only(ID), seasonal_preview: `${ID}:${part === "lead" ? "lead" : `day:${part}`}`,
  preview: { date: DATES[part], temperature: 18, condition: "sunny", phase, rising, ...wx },
});
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
// Every 100 ms: what the decoration (or the bottom walk) shows.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const roots = [...document.querySelectorAll("#skyfolk-decor [data-br-part]")];
    const s = { scene: null, seen: {}, n: {}, walkers: [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.sfActor) };
    for (const r of roots) {
      s.scene = r.dataset.scene || s.scene;
      if (+getComputedStyle(r).opacity < 0.5) continue;
      for (const e of r.querySelectorAll("[data-br]")) {
        if (+getComputedStyle(e).opacity < 0.5 || getComputedStyle(e).visibility === "hidden") continue;
        const k = e.dataset.br;
        s.n[k] = (s.n[k] || 0) + 1;
        s.seen[k] = e.dataset.n || e.dataset.what || e.dataset.level || true;
      }
    }
    s.umbrella = !!document.querySelector('[data-look="umbrella"]');
    s.text = roots.map((r) => r.textContent).join("").trim();
    window.__rec.push(s);
  }, 100);
});
const saw = (p, fn, ms = 45000) => until(p, `window.__rec.some(${fn})`, null, ms);
const rec = (p) => p.evaluate(() => window.__rec);
const run = (name, c, steps, query) => h.test(name, async (p) => {
  await install(p);
  for (const s of steps) await saw(p, s);
  const r = await rec(p);
  assert.ok(r.every((s) => !s.umbrella && !s.text), "no umbrella, no writing");
}, { ...view, cfg: c, ...(query ? { query } : {}) });

describe("Braderie de Lille", () => {
  run("Sunday afternoon: the heap over the diners, a bucket on top, the boy with the last shell", cfg(1, "afternoon", false), [
    '(s) => s.scene === "heap" && s.seen.heap === "4" && s.seen.gran && s.seen.boy',
    "(s) => s.seen.cook && s.seen.bucket && s.seen.ladder && s.seen.falling",
    "(s) => s.seen.lastshell && s.seen.boy && s.seen.ladder",
  ]);
  run("Saturday morning: five fingers, two, the lamp under an arm, a friend", cfg(0, "morning", true), [
    '(s) => s.scene === "bargain" && s.seen.floorlamp && s.seen.fingers === "5"',
    '(s) => s.seen.fingers === "2"',
    '(s) => s.seen.bought === "lamp" && s.seen.friend && !s.seen.floorlamp',
  ]);
  run("Saturday afternoon: a black pot, a cone of chips, an ankle-high heap", cfg(0, "afternoon", false), [
    '(s) => s.scene === "mussels" && s.seen.pot && s.seen.cone && s.seen.heap === "1" && s.seen.gran && s.seen.boy',
    "(s) => s.seen.shellbit", "(s) => s.seen.empties", "(s) => s.seen.cook && s.seen.bucket",
  ]);
  run("Saturday night: small lamps, a sleeper with three fingers up", cfg(0, "night", false, { condition: "clear-night" }), [
    '(s) => s.scene === "lamps" && s.n.stalllamp === 2 && s.seen.blanket && s.seen.youth && s.seen.fingers === "3"',
  ]);
  run("Sunday morning: a lampshade as a hat, the birdcage, a sparrow on it", cfg(1, "morning", true), [
    '(s) => s.scene === "cage" && s.seen.shadehat && s.seen.cage',
    "(s) => s.seen.sparrow && s.seen.cage && s.seen.bag",
  ]);
  run("Friday morning: chalk corners, a man on a box, a pigeon", cfg("lead", "morning", true), [
    '(s) => s.scene === "chalk" && s.n.chalk === 2 && s.seen.box && s.seen.holder && s.seen.pigeon && !s.seen.table',
  ]);
  run("Friday dusk: a pocket lamp in a box", cfg("lead", "dusk", false), [
    '(s) => s.scene === "early" && s.seen.box && s.seen.torch && s.seen.beam',
  ]);
  run("Sunday dusk: folded table, a teapot into a coat", cfg(1, "dusk", false), [
    '(s) => s.scene === "pack" && s.seen.folded && s.seen.box && s.seen.teapot && s.seen.holder',
    '(s) => s.scene === "pack" && s.seen.holder && !s.seen.teapot && s.seen.folded',
  ]);
  run("Sunday night: two with lamp, cage and chair, a pigeon on the heap", cfg(1, "night", false, { condition: "clear-night" }), [
    '(s) => s.scene === "homeward" && s.seen.floorlamp && s.seen.cage && s.seen.chair && s.seen.pigeon && s.seen.hunter && s.seen.friend && s.seen.heap === "4" && s.seen.streetlamp',
  ]);
  run("Friday small hours: a pigeon alone", cfg("lead", "night", true, { condition: "clear-night" }), [
    '(s) => s.scene === "pavement" && s.seen.pigeon && !s.seen.holder && !s.seen.table',
  ]);
  run("rain: a clear sheet, a lampshade as rain hat", cfg(0, "morning", true, { condition: "rainy" }), ["(s) => s.seen.sheet && s.seen.rainhat"]);
  run("wind: the clock laid down, the books' pages", cfg(0, "morning", true, { condition: "windy" }), ["(s) => s.seen.clock && s.seen.books"]);
  run("snow: the heap", cfg(1, "afternoon", false, { condition: "snowy", temperature: -3 }), ['(s) => s.seen.heap === "4" && s.seen.breath']);
  run("fog: lamps at night", cfg(0, "night", false, { condition: "fog" }), ["(s) => s.n.stalllamp === 2"]);
  run("31 degrees: she comes first, the man fans himself", cfg(0, "afternoon", false, { temperature: 31 }), ['(s) => s.scene === "bargain" && s.seen.hunter && s.seen.fanbook']);
  h.test("no card wide enough: she walks along the bottom with her finds, he behind", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="hunter"]') && document.querySelector('#skyfolk-show [data-sf-actor="friend"] [data-look="find"]'), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-br-part]").length), 0);
  }, { ...view, cfg: cfg(0, "morning", true), query: { cols: "4", stack: "0" } });
  h.test("one card wide enough: the restaurant and the stall take turns on it", async (p) => {
    // narrow every card but one, then hide and show the page: the show starts again on what it finds
    await p.evaluate(() => {
      const cards = [], go = (n) => { if (n.localName === "ha-card") cards.push(n); if (n.shadowRoot) go(n.shadowRoot); for (const c of n.children || []) go(c); };
      go(document.body);
      cards.slice(1).forEach((c, i) => { if (i !== 1) c.style.width = "150px"; });
    });
    const hide = (v) => p.evaluate((v) => { Object.defineProperty(document, "hidden", { configurable: true, get: () => v }); document.dispatchEvent(new Event("visibilitychange")); }, v);
    await hide(true); await p.waitForTimeout(1500); await hide(false);
    await install(p);
    await saw(p, '(s) => s.scene === "mussels" && s.seen.pot && !s.seen.table');
    await saw(p, '(s) => s.scene === "bargain" && s.seen.table && !s.seen.pot && s.seen.fingers === "5"', 90000);
  }, { ...view, cfg: cfg(0, "afternoon", false), query: { cols: "1", sections: "1", tiles: "3", stack: "0", gap: "90" } });
  h.test("stopped halfway: no error, nothing left", async (p) => {
    await install(p);
    await saw(p, '(s) => s.seen.fingers === "5"');
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(2500);
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-br-part]").length), 0);
    assert.deepEqual(p.errs, []);
  }, { ...view, cfg: cfg(0, "morning", true) });
});
