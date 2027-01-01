// Udătoriul on the mock dashboard: the afternoon's four sequences, the other
// parts of the day, the weather, and the walk of a dashboard of narrow cards.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "udatoriul-ro";
const wx = (o) => ({ date: "2027-05-03", temperature: 16, condition: "sunny", phase: "afternoon", rising: false, ...o });
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
const view = (o, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 240000, cfg: cfg(o), ...more });
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth;
    const all = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].filter(seen);
    const man = all("udator")[0], cart = all("cart")[0], water = document.querySelector('[data-sf-decor="ud-water"] [data-water]');
    __rec.push({
      scene: root.dataset.udScene || null, man: man ? man.dataset.pose : null, who: man ? man.dataset.who : null, cart: cart ? cart.dataset.cart : null,
      lads: all("lad").map((a) => a.dataset.pose), kids: [...all("girl"), ...all("boy")].map((a) => a.dataset.pose), fid: all("fiddler").length,
      drops: root.querySelectorAll("[data-drop]").length, coin: all("coin").length, axe: all("axe").length, shed: all("shed").length, table: all("table").length,
      halves: all("half").length, wife: all("wife").map((a) => a.dataset.pose)[0] || null, hen: all("hen").length,
      water: !!water, ice: water ? water.dataset.ice : null, umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const seen = (p, fn, arg, ms = 100000) => until(p, fn, arg, ms);

describe("Udătoriul", () => {
  h.test("afternoon: the coin out of the log, the run to the cart, the stream both ways, the ride", async (p) => {
    await install(p);
    await p.evaluate(() => { const T = window.sfTest; if (T && T.SHOW) T.SHOW.MINUTE = 900000; }); // one window for four sequences
    await seen(p, () => __rec.some((s) => s.scene === "coin" && s.lads.includes("axeHi")));
    await seen(p, () => __rec.some((s) => s.lads.includes("coinUp") && s.lads.some((l) => l.startsWith("cheer")) && s.halves > 0));
    await seen(p, () => __rec.some((s) => s.man === "slap"));
    await seen(p, () => __rec.some((s) => s.scene === "run" && s.man === "held" && s.lads.filter((l) => l.startsWith("link")).length === 2));
    await seen(p, () => __rec.some((s) => s.scene === "run" && s.man === "sitFold"));
    await seen(p, () => __rec.some((s) => s.scene === "stream" && s.man === "sitDuck" && s.drops > 0), null, 100000);
    await seen(p, () => __rec.some((s) => s.scene === "stream" && s.man && s.man.startsWith("wThrow") && s.drops > 0 && s.lads.filter((l) => l.startsWith("w")).length === 3 && s.kids.length === 2 && s.water));
    await seen(p, () => __rec.some((s) => s.man && s.man.startsWith("wShake")));
    await seen(p, () => __rec.some((s) => s.man && s.man.startsWith("wHand") && s.lads.some((l) => l.startsWith("wHand")) && s.cart));
    await seen(p, () => __rec.some((s) => s.scene === "ride" && s.cart && s.fid === 2 && s.man), null, 100000);
    const r = await rec(p);
    assert.deepEqual([...new Set(r.map((s) => s.scene).filter(Boolean))], ["coin", "run", "stream", "ride"]);
    assert.ok(r.every((s) => !s.umbrella));
    assert.ok(r.filter((s) => s.scene === "coin" && s.man).every((s) => s.who === "man"), "dry in the yard");
    assert.ok(r.some((s) => s.scene === "ride" && s.who === "manWet"), "wet afterwards");
  }, view({}, { timeout: 300000 }));
  h.test("dawn: the coin pushed into a log, his wife at the door", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.man === "thumb" && s.wife === "fold"));
  }, view({ phase: "dawn", rising: true }));
  h.test("morning: the children deck the bare cart", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.cart && s.cart.includes("deck:0") && s.kids.length === 2));
    await seen(p, () => __rec.some((s) => s.cart && s.cart.includes("deck:2") && s.cart.includes("rib:1") && s.kids.includes("sitLaugh")));
  }, view({ phase: "morning", rising: true }));
  h.test("dusk: the table, the empty pocket, the ring", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "feast" && s.man === "pocket" && s.table));
    await seen(p, () => __rec.some((s) => s.kids.some((k) => k.startsWith("dance")) && s.lads.some((k) => k.startsWith("dance"))));
  }, view({ phase: "dusk", condition: "partlycloudy" }));
  h.test("the small hours: split nothing, a hen by a bare cart", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "yard" && s.hen && s.cart && s.cart.includes("deck:0") && !s.man));
  }, view({ phase: "night", condition: "clear-night", rising: true }));
  h.test("rain, third sequence: arms out in the cart, no umbrella", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "stream" && s.man === "sitShrug"), null, 150000);
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, view({ condition: "rainy" }, { timeout: 300000 }));
  h.test("frost: ice on the water, a blanket round him", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "stream" && s.who === "manDryWrap" && s.ice === "1"), null, 150000);
    await seen(p, () => __rec.some((s) => s.cart && s.cart.includes("blanket:1")));
  }, view({ temperature: -2 }, { timeout: 300000 }));
  h.test("storm: the shed over the block as the lads cheer", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "coin" && s.shed && s.lads.some((l) => l.startsWith("cheer"))));
  }, view({ condition: "lightning-rainy" }));
  h.test("narrow cards only: the decked cart along the bottom, a hat waved", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "walk-ride" && s.cart && s.cart.includes("deck:2") && s.man && s.man.startsWith("sitWave") && s.lads.filter((l) => l.startsWith("p")).length === 3));
    assert.ok((await rec(p)).every((s) => !s.water));
  }, view({}, { query: { cols: 4, stack: "0" } }));
});
