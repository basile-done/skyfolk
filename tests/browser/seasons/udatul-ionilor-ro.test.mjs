// Udatul Ionilor on the mock dashboard: the review links' lines, as far as a
// program can see them. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "udatul-ionilor-ro";
const wx = (o) => ({ date: "2027-01-07", temperature: 1, condition: "sunny", phase: "afternoon", rising: false, ...o });
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
const view = (o, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 300000, cfg: cfg(o), ...more });
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000; // one window for several sequences
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth;
    const all = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].filter(seen);
    const g = all("group")[0], ion = all("ion"), water = document.querySelector('[data-sf-decor="ui-stream"] [data-water]');
    __rec.push({
      scene: root.dataset.uiScene || null, ionWho: root.dataset.uiIon || null,
      group: g ? `${g.dataset.who}:${g.dataset.pose}` : null, ions: ion.map((a) => `${a.dataset.who}:${a.dataset.pose}`),
      lads: all("lad").map((a) => a.dataset.pose), kids: [...all("lass"), ...all("boy")].map((a) => a.dataset.pose), girls: all("girl").length,
      riders: all("rider").length, horse: all("horse").map((a) => `${a.dataset.cloth || ""}${a.dataset.tinsel || ""}`), oxen: all("oxen").map((a) => `${a.dataset.head || ""}:${a.dataset.beads || ""}`),
      float: all("float").length, fox: all("fox").map((a) => a.dataset.pose || ""), drops: root.querySelectorAll("[data-drop]").length,
      water: !!water, ice: water ? water.dataset.ice : null, prints: document.querySelectorAll('[data-sf-decor="ui-stream"] [data-print]').length,
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const seen = (p, fn, ms = 150000) => until(p, fn, null, ms);
// everybody has gone, and the next sequence begins
const again = (p) => seen(p, () => { let st = 0; return __rec.some((s) => { const any = s.lads.length + s.ions.length + s.riders + s.float + s.fox.length + s.horse.length + (s.group ? 1 : 0) > 0; if (st === 0 && any) st = 1; else if (st === 1 && !any) st = 2; else if (st === 2 && any) st = 3; return st === 3; }); });

describe("Udatul Ionilor", () => {
  h.test("afternoon: three Ions in turn, boots in the stream, the towel, the procession", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.group === "stout:lean"));
    await seen(p, () => __rec.some((s) => s.group === "stout:in" && s.drops > 0 && s.riders === 2 && s.water));
    await seen(p, () => __rec.some((s) => s.ions.includes("stout:brow") && s.kids.length === 1));
    await seen(p, () => __rec.some((s) => s.scene === "procession" && s.riders === 2 && s.float === 1 && s.oxen.length === 1));
    await seen(p, () => __rec.some((s) => s.ions.includes("young:wet") && s.lads.filter((l) => l === "throwUp").length === 2));
    await seen(p, () => __rec.some((s) => s.group === "ioana:in"));
    await again(p);
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, view({}, { timeout: 420000 }));
  h.test("morning: the animals dressed, then the procession", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "dress-up" && s.horse.includes("21") && s.oxen.includes("up:1")));
    await seen(p, () => __rec.some((s) => s.scene === "procession" && s.float === 1 && s.riders > 0));
    await again(p);
  }, view({ phase: "morning", rising: true }));
  h.test("dawn: a cloth over the horse, the ox lowers its head for the beads", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "dress-up" && s.horse.includes("1") && s.lads.includes("smooth")));
    await seen(p, () => __rec.some((s) => s.oxen.some((o) => o.startsWith("low")) && s.kids.length === 1));
    await again(p);
  }, view({ phase: "dawn", rising: true }));
  h.test("dusk: the line dance, a sock wrung, no flag", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "dance" && s.lads.some((l) => l.startsWith("dance")) && s.ions.some((i) => i.includes("sock")) && s.ions.length === 3));
    await again(p);
    assert.ok((await rec(p)).filter((s) => s.scene === "dance").every((s) => s.riders === 0 && s.prints > 4));
  }, view({ phase: "dusk", condition: "partlycloudy" }));
  h.test("night, frost: ice on the stream, boot prints, a fox drinks", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "stream" && s.fox.includes("drink") && s.ice === "1" && s.prints >= 8));
    await again(p);
  }, view({ phase: "night", condition: "clear-night", temperature: -5 }));
  h.test("frost: a heel breaks the ice, he hops on the bank", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.lads.includes("heel") && s.ice === "1"));
    await seen(p, () => __rec.some((s) => s.group === "stout:hopL"));
    await again(p);
  }, view({ temperature: -12 }));
  h.test("rain: he looks up and shrugs, no umbrella", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.ions.includes("stout:shrug")));
    await again(p);
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, view({ condition: "rainy" }));
  h.test("a 240 px card: the stream, one Ion, two lads; he wipes with his cap", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.group === "stout:in" && s.water && s.riders === 0));
    await seen(p, () => __rec.some((s) => s.ions.includes("stout:capbrow")));
    await again(p);
    assert.ok((await rec(p)).every((s) => !s.kids.length));
  }, view({}, { viewport: { width: 500, height: 900 }, query: { cols: 2, stack: "0" } }));
  h.test("no wide card: a rider, a lifted Ion, a shaken boot, no water", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "walk-lift" && s.group === "stout:lift" && s.riders === 1));
    await seen(p, () => __rec.some((s) => s.group === "stout:shake"));
    await again(p);
    assert.ok((await rec(p)).every((s) => !s.water));
  }, view({}, { query: { cols: 4, stack: "0" } }));
});
