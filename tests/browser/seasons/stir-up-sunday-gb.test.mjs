// Stir-up Sunday on the mock dashboard: the three afternoon sequences, the other
// parts of the day, the weathers, the narrower cards. The kitchen is one canvas
// that says what it shows; a recorder keeps its states. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "stir-up-sunday-gb";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-11-21", temperature: 7, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = (wx = {}, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 480000, cfg: cfg(wx), ...o });
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const c = document.querySelector("#skyfolk-decor canvas[data-su], #skyfolk-show canvas[data-su]");
    if (!c || !c.dataset.scene) return;
    __rec.push({ at: Math.round(performance.now() / 1000), ...c.dataset, umbrella: !!document.querySelector('[data-look="umbrella"]') });
  }, 60);
});
const seen = async (p, fn, timeout = 90000) => { await until(p, fn, null, timeout); return p.evaluate(() => __rec); };
const scene = (r, name) => r.filter((s) => s.scene === name);

describe("Stir-up Sunday: the parts of the day", { concurrency: 4 }, () => {
  h.test("afternoon: everyone turns the spoon the same way, the boy on the stool, old hands, the wish; then the coin and the basin", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.some((s) => s.scene === "basin" && s.head === "1"), 420000).catch(async (e) => {
      const last = await p.evaluate(() => __rec.at(-1));
      throw new Error(`${e.message}: last ${JSON.stringify(last)}`);
    });
    const stir = scene(r, "stir");
    for (const who of ["father", "mother", "daughter", "son"]) {
      const a = stir.filter((s) => s.turner === who && s.angle !== "").map((s) => +s.angle);
      assert.ok(a.length > 3, `${who} stirs`);
      assert.ok(a.every((v, i) => !i || v >= a[i - 1] - 0.01), `${who}: one way round`);
      assert.ok(a.at(-1) - a[0] > 3, `${who}: a round`);
    }
    assert.ok(stir.some((s) => s.turner === "son" && s.stool === "1" && +s.lean <= -3), "leaning on the spoon that does not move");
    assert.ok(stir.some((s) => s.wish === "1" && s.eyes.includes("son:t")), "eyes shut tight");
    assert.ok(stir.some((s) => s.cat === "yawn"));
    const coin = scene(r, "coin");
    assert.ok(coin.some((s) => s.coin) && coin.some((s) => s.finger), "the coin, then a finger on the bowl");
    assert.ok(scene(r, "basin").some((s) => s.knot === "2"), "the cloth tied");
    assert.ok(r.every((s) => s.mode === "wide" && !s.umbrella));
  }, view());
  h.test("morning: a white cloud and floured glasses", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.some((s) => s.cloud === "1") && __rec.some((s) => s.flour === "1"));
    assert.ok(r.every((s) => s.scene === "mixture"));
  }, view({ phase: "morning", rising: true }));
  h.test("dusk: the lamp, a pudding drawn on the misted pane", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.some((s) => +s.draw > 0.9));
    assert.ok(r.every((s) => s.scene === "steam" && s.lamp === "1"));
  }, view({ phase: "dusk", condition: "partlycloudy" }));
  h.test("night: the basin to the shelf and five fingers; then the two who smell", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.some((s) => s.scene === "wait" && s.smell.includes("grandmother")), 200000);
    assert.ok(scene(r, "wait").some((s) => s.smell === "son"), "the boy smells first");
    assert.ok(scene(r, "shelf").some((s) => s.fingers === "5"));
  }, view({ phase: "night", condition: "clear-night" }));
  h.test("small hours: the mouse, and nobody else but the cat", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.some((s) => s.mouse === "1"));
    assert.ok(r.every((s) => s.scene === "mouse" && s.who === ""));
  }, view({ phase: "night", rising: true, condition: "clear-night" }));
});

describe("Stir-up Sunday: weather and width", { concurrency: 4 }, () => {
  h.test("rain: drops on the panes, the window shut, no umbrella", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.length > 20);
    assert.ok(r[0].wx.includes("rain"));
    assert.equal(r[0].window, "shut");
    assert.ok(r.every((s) => !s.umbrella));
  }, view({ condition: "rainy" }));
  h.test("27 degrees: the window open", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.length > 20);
    assert.equal(r[0].window, "open");
  }, view({ temperature: 27 }));
  h.test("220 px cards: the grandmother, the boy and the bowl; no window", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.some((s) => s.scene === "stir" && s.stool === "1"));
    assert.ok(r.every((s) => s.mode === "mid" && s.window === "" && s.who === "grandmother son"));
  }, view({}, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } }));
  h.test("no wide card: the two carry the bowl along the bottom and are gone within a minute", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.mode === "walk"), null, 30000);
    await until(p, () => !document.querySelector('[data-sf-actor="kitchen-walk"]'), null, 60000);
    assert.ok((await p.evaluate(() => __rec)).every((s) => !s.umbrella));
  }, view({}, { query: { cols: "4", stack: "0" } }));
});
