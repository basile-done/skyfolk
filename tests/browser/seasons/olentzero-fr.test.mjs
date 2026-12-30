// Olentzero on the mock dashboard: one test for each review link of the show.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "olentzero-fr";
const cfg = (wx, part = "day") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: part === "lead" ? "2027-12-23" : "2027-12-24", temperature: 7, condition: "partlycloudy", phase: "dusk", ...wx } });
const view = (c, extra = {}) => ({ mode: "window", viewport: PHONE, timeout: 180000, cfg: c, ...extra });
const morning = { phase: "morning", condition: "sunny" };
const NIGHT = { phase: "night", condition: "clear-night", rising: false };
// Every 100 ms: the figures (name, frame, place, what is pinned on them) and the stage.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const img = a.querySelector("img"), r = a.getBoundingClientRect(), sq = a.querySelector(".sq");
      return {
        n: a.dataset.sfActor, f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1,
        x: Math.round(r.left + r.width / 2), y: Math.round(r.bottom), glow: !!a.querySelector(".glow"),
        looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), tf: sq ? sq.style.transform + "|" + sq.style.filter : "",
        beret: [...a.querySelectorAll('[data-look="beret"] img')].map((e) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(e).transform).m41 / e.parentElement.offsetWidth))[0],
      };
    });
    const d = document.querySelector('[data-sf-decor="ol-stage"]'), at = (k) => d && d.querySelector(`[data-ol="${k}"]`);
    __rec.push({
      actors, stage: !!d, mound: !!at("mound"), house: at("house") ? at("house").dataset.open : null, village: !!at("village"), stoked: at("glow") ? at("glow").dataset.stoked : null,
      stool: !!at("stool"), strawInRoom: !!at("straw"), button: !!root.querySelector('[data-ol="button"]'), prints: root.querySelectorAll('[data-ol="print"]').length, breath: root.querySelectorAll(".ol-breath").length,
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const of = (s, n) => s.actors.filter((a) => a.n === n);
const one = (s, n) => of(s, n)[0];
// Wait until a sample passes ok (a function of one sample, given as text in the page), then → that sample.
const seen = async (p, ok, t = 60000) => {
  await until(p, (src) => { const f = eval(src); return window.__rec.some(f); }, `(s) => { const of = (n) => s.actors.filter((a) => a.n === n), one = (n) => of(n)[0]; return (${ok})(s, one, of); }`, t);
  return p.evaluate((src) => window.__rec.find(eval(src)), `(s) => { const of = (n) => s.actors.filter((a) => a.n === n), one = (n) => of(n)[0]; return (${ok})(s, one, of); }`);
};
const clean = async (p) => assert.ok(!(await p.evaluate(() => window.__rec.some((s) => s.umbrella))), "no umbrella, ever");
const scene = (name, wx, fn, extra, part) => h.test(name, async (p) => { await install(p); await fn(p); await clean(p); }, view(cfg(wx, part), extra));

describe("Olentzero", () => {
  scene("dusk: down the mountain with his sack, then two hands show longer", {}, async (p) => {
    const s = await seen(p, (s, one) => s.stage && one("olentzero") && one("olentzero").f < 4 && one("olentzero").looks.includes("sack"));
    assert.ok(!s.mound);
    assert.ok(one(s, "rock"), "he comes from behind the rock at the bend");
    await seen(p, (s, one) => one("olentzero") && one("olentzero").f === 8);
    await seen(p, (s, one) => one("olentzero") && one("olentzero").f === 9);
  });
  scene("morning: the straw man on the litter, four carriers; the old woman straightens his beret", morning, async (p) => {
    const s = await seen(p, (s, one, of) => s.house === "0" && of("carrier").length === 4 && one("litter") && one("straw") && one("girl"));
    assert.ok(one(s, "litter").y < one(s, "girl").y - 8, "on their shoulders");
    assert.ok(one(s, "straw").y < one(s, "litter").y);
    assert.equal(of(s, "pole").length, 2, "two poles");
    assert.equal(of(s, "grip").length, 4, "a hand of each carrier on a pole");
    await seen(p, (s, one) => one("woman") && one("woman").f === 4 && one("straw").beret === 1);
    await seen(p, (s, one) => one("woman") && one("straw") && one("straw").beret === 0);
  });
  scene("23 December, morning: straw into a coat, a button in the air", { ...morning }, async (p) => {
    await seen(p, (s, one, of) => one("straw") && of("helper").length === 2 && of("helper").some((a) => a.looks.includes("tuft")));
    await seen(p, (s) => s.button);
  }, {}, "lead");
  scene("23 December, small hours: a bowl by the smoking mound, a robin on the beret", { ...NIGHT, rising: true }, async (p) => {
    const s = await seen(p, (s, one) => s.mound && one("olentzero") && one("olentzero").looks.includes("robin"));
    assert.ok(one(s, "olentzero").f <= 4);
    await seen(p, (s, one) => one("olentzero") && one("olentzero").f === 3);
  }, {}, "lead");
  scene("night: a bow at a window, arms spread wide; then the log, big feet and a small stool", NIGHT, async (p) => {
    await seen(p, (s, one) => s.village && one("olentzero") && one("olentzero").f === 10);
    await seen(p, (s, one) => one("olentzero") && one("olentzero").f === 9);
    await seen(p, (s, one) => one("window-child") && one("window-child").f === 1);
    await seen(p, (s, one) => s.stool && one("olentzero") && one("olentzero").f === 6 && s.strawInRoom);
    await seen(p, (s) => s.stoked === "1");
  });
  scene("dusk, second sequence: the round with its small lamp lit", {}, async (p) => {
    await seen(p, (s, one) => s.house !== null && one("lamp") && one("lamp").glow && one("litter"), 90000);
  });
  scene("rain: hoods and oilcloth", { ...morning, condition: "rainy" }, async (p) => {
    await seen(p, (s, one) => one("straw") && one("straw").looks.includes("oilcloth"));
  });
  scene("storm: the litter set down, singing under the eaves", { ...morning, condition: "lightning-rainy" }, async (p) => {
    await seen(p, (s, one, of) => s.house !== null && one("litter") && of("carrier").length === 4 && !of("grip").length && Math.abs(one("litter").y - one("girl").y) < 4 && of("carrier").some((c) => c.f === 10));
  });
  scene("strong wind: a hand on the beret, he leans", { condition: "windy" }, async (p) => {
    const s = await seen(p, (s, one) => one("olentzero") && one("olentzero").f >= 12 && one("olentzero").f <= 15);
    assert.match(one(s, "olentzero").tf, /rotate/);
  });
  scene("snow at -4: large prints and breath", { condition: "snowy", temperature: -4 }, async (p) => {
    await seen(p, (s) => s.prints > 0);
    await seen(p, (s) => s.breath > 0);
  });
  scene("fog: a big grey shadow out of the bank", { condition: "fog" }, async (p) => {
    await seen(p, (s, one) => one("fogbank") && one("olentzero") && one("olentzero").tf.includes("contrast"));
  });
  scene("27 degrees: the coat over the sack", { temperature: 27, condition: "sunny" }, async (p) => {
    await seen(p, (s, one) => one("olentzero") && one("olentzero").looks.includes("coat"));
  });
  scene("narrow cards: he walks along the bottom with his sack", { condition: "cloudy" }, async (p) => {
    const s = await seen(p, (s, one) => one("olentzero") && one("olentzero").f < 4 && one("olentzero").looks.includes("sack"));
    assert.ok(!s.stage);
    assert.ok(one(s, "olentzero").y > PHONE.height - 12);
  }, { query: { cols: "4", stack: "0" } });
});
