// Christmas (United Kingdom) on the mock dashboard: what each review link
// shows, the narrow dashboard's walk, and a scene stopped halfway. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "christmas-gb";
const cfg = (day, wx) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: `2027-12-${24 + day}`, temperature: 5, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = (day, wx, viewport = { width: 560, height: 800 }) => ({ mode: "window", viewport, timeout: 150000, cfg: cfg(day, wx), ...(viewport.width === 560 ? { query: { cols: 1, stack: "0" } } : {}) });
// What the canvas says it shows, every 100 ms.
const record = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => { const cv = document.querySelector("#skyfolk-decor canvas[data-xm], #skyfolk-show canvas[data-xm]"); if (cv) window.__rec.push({ ...cv.dataset, umbrella: !!document.querySelector('[data-look="umbrella"]') }); }, 100);
});
// Wait until a sample fits, and give it.
const seen = async (p, fits, ms = 90000) => {
  await record(p);
  await until(p, (src) => window.__rec.some(new Function("s", `return (${src})(s)`)), fits.toString(), ms);
  const all = await p.evaluate(() => window.__rec);
  assert.ok(all.every((s) => !s.umbrella), "no umbrella");
  return all.find(fits);
};

describe("Christmas (United Kingdom)", () => {
  h.test("A1 dusk: the pudding carried, flames, four in crowns", async (p) => {
    const s = await seen(p, (s) => s.scene === "pudding" && s.atPudding === "carried" && +s.t > 10);
    assert.equal(s.atFlames, "1.00");
    assert.equal(s.crowns.split(" ").length, 5);
    assert.equal(s.tree, "bare-top");
  }, view(1, { phase: "dusk", condition: "partlycloudy" }));
  h.test("A2 A3 A4 afternoon: crossed arms and four crackers, the crowns, then the joke", async (p) => {
    await record(p);
    await until(p, () => window.__rec.some((s) => s.scene === "joke" && s.atLaugh === "all"), null, 90000);
    const r = await p.evaluate(() => window.__rec);
    assert.ok(r.some((s) => s.atCrossed === "5" && s.atCrackers === "4"));
    assert.ok(r.some((s) => s.atCrowns && s.atCrowns.includes("father:tiny") && s.atCrowns.includes("son:low")));
    assert.ok(r.some((s) => s.scene === "joke" && s.atLaugh === "grandmother"));
  }, view(1, {}));
  h.test("A5 small hours: the old man in green with the long sock", async (p) => {
    const s = await seen(p, (s) => s.scene === "visit" && +s.t > 13 && +s.t < 15);
    assert.equal(s.atGown, "green");
    assert.equal(s.fire, "0");
    assert.equal(s.who, "fc");
  }, view(1, { phase: "night", rising: true, condition: "clear-night" }));
  h.test("A6 dawn: the boy in the stocking", async (p) => {
    const s = await seen(p, (s) => s.scene === "stockings" && s.atBoy === "in");
    assert.equal(s.fire, "1");
  }, view(1, { phase: "dawn", rising: true }));
  h.test("A7 night: the coin between two fingers", async (p) => {
    const s = await seen(p, (s) => s.scene === "coin" && !!s.atCoin && +s.t > 15);
    assert.equal(s.atHeart, "0");
  }, view(1, { phase: "night", condition: "clear-night" }));
  h.test("A8 eve's dusk: two stockings and a bare foot", async (p) => {
    const s = await seen(p, (s) => s.scene === "hang" && +s.t > 19);
    assert.equal(s.atHung, "striped large");
    assert.equal(s.atBare, "1");
  }, view(0, { phase: "dusk" }));
  h.test("A9 eve's night: after the hanging, two heads at the door", async (p) => {
    await seen(p, (s) => s.scene === "listen" && s.atHeads === "daughter son");
  }, view(0, { phase: "night", condition: "clear-night" }));
  h.test("A10 eve's morning: the plate looked under", async (p) => {
    const s = await seen(p, (s) => s.scene === "pies" && s.atPlate === "under");
    assert.equal(s.stock, "");
  }, view(0, { phase: "morning", rising: true }));
  h.test("A11 Boxing morning: the ball between his feet, a crown", async (p) => {
    const s = await seen(p, (s) => s.scene === "football" && s.atBetween === "1" && +s.t < 20.6);
    assert.ok(s.crowns.includes("father"));
  }, view(2, { phase: "morning", rising: true }));
  h.test("A12 Boxing dusk: two parties nod", async (p) => {
    const s = await seen(p, (s) => s.scene === "walk" && s.atNod === "1");
    assert.equal(s.atStranger, "1");
  }, view(2, { phase: "dusk" }));
  h.test("A13 Boxing storm: hoods, crowns, no umbrella", async (p) => {
    const s = await seen(p, (s) => s.scene === "football" && +s.t > 9);
    assert.ok(s.wx.includes("storm"));
    assert.ok(s.crowns.includes("son"));
  }, view(2, { condition: "lightning-rainy" }));
  h.test("A14 small hours in snow: indoors, on a card of 440 px or more", async (p) => {
    const s = await seen(p, (s) => s.scene === "visit");
    assert.equal(s.mode, "big");
    assert.ok(s.wx.includes("snow"));
  }, view(1, { phase: "night", rising: true, condition: "snowy", temperature: -3 }));
  h.test("A15 no wide card: the grandmother and the pudding along the bottom", async (p) => {
    const s = await seen(p, (s) => s.mode === "walk" && !!s.atWalker);
    assert.equal(s.atWalker, "pudding");
    assert.equal(s.who, "grandmother");
  }, { mode: "window", viewport: PHONE, timeout: 120000, cfg: cfg(1, { phase: "dusk" }), query: { cols: 4, stack: "0" } });
  h.test("a scene stopped halfway leaves no error", async (p) => {
    await record(p);
    await until(p, () => window.__rec.length > 10, null, 60000);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForTimeout(1500);
    assert.deepEqual(p.errs, []);
  }, view(1, {}));
});
