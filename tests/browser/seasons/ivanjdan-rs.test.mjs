// Ivanjdan on the mock dashboard: one test for each part with what the review
// links show, and a scene stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ivanjdan-rs";
const DATES = { lead: "2027-07-06", day: "2027-07-07", after: "2027-07-08", last: "2027-07-09" };
const view = (part, wx, more) => ({
  mode: "window", viewport: PHONE, timeout: 200000,
  cfg: { ...only(ID), preview: { date: DATES[part], temperature: 20, condition: "sunny", phase: "morning", rising: true, ...wx } }, ...more,
});
// A recorder, every 150 ms: the figures seen, what they hold, what the scene shows.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  window.fig = (s, n) => s.figs.find((a) => a.n === n);
  setInterval(() => {
    const seen = (e) => +getComputedStyle(e).opacity > 0.6;
    const figs = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter(seen).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, x: r.left + r.width / 2, y: r.bottom, looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), pose: a.dataset.pose };
    });
    const iv = [...document.querySelectorAll('#skyfolk-decor [data-sf-decor="iv-stage"] [data-iv]')];
    window.__rec.push({
      figs, decor: iv.map((e) => e.dataset.iv), pot: iv.find((e) => e.dataset.iv === "pot")?.dataset.level,
      wreath: iv.find((e) => e.dataset.iv === "wreath")?.dataset.level, rim: iv.find((e) => e.dataset.iv === "rim")?.dataset.step,
      umbrella: !!document.querySelector('[data-look="umbrella"]'), snow: !!document.querySelector('[data-iv="snow"]'),
    });
  }, 150);
});
const run = async (p, fn, t = 120000) => { await install(p); await until(p, fn, null, t); return p.evaluate(() => window.__rec); };
const has = (r, fn) => assert.ok(r.some(fn), fn.toString());
const fig = (s, n) => s.figs.find((a) => a.n === n);

describe(ID, () => {
  h.test("lead-up afternoon (sow): a bare pot, grains, the father", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.n === "father")));
    has(r, (s) => s.pot === "0" && s.wreath === "3");
    has(r, (s) => fig(s, "sister")?.looks.includes("grain"));
  }, view("lead", { phase: "afternoon", rising: false }));
  h.test("lead-up dusk (hillfire): a fire, two pairs well away from it", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.length >= 4 && s.decor.includes("fire")));
    has(r, (s) => s.decor.includes("hill") && s.figs.some((a) => a.n === "young"));
  }, view("lead", { phase: "dusk", rising: false }));
  h.test("the day's morning (hang): the broom, the wreath on it, then on the nail", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.wreath === "0" && s.figs.some((a) => a.n === "girl" && a.looks.includes("broom"))));
    has(r, (s) => fig(s, "girl")?.looks.includes("broom") && fig(s, "girl")?.looks.includes("wreath"));
    has(r, (s) => fig(s, "goat") && fig(s, "father") && fig(s, "gran"));
    assert.ok(r.every((s) => !s.umbrella));
  }, view("day"));
  h.test("the day's dawn under a clear sky: the sun's rim", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.rim === "3"));
    has(r, (s) => s.rim === "1");
  }, view("day", { phase: "dawn" }));
  h.test("the day's dawn under a grey sky: no sun", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => fig(s, "goat")?.looks.includes("stalk")));
    assert.ok(r.every((s) => !s.rim || s.rim === "0"));
  }, view("day", { phase: "dawn", condition: "cloudy" }));
  h.test("rain: no umbrella, snow: snow on the eaves", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.n === "father")));
    assert.ok(r.every((s) => !s.umbrella && !s.snow));
  }, view("day", { condition: "rainy", temperature: 16 }));
  h.test("snow: snow on the eaves and the caps", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => fig(s, "gran")?.looks.includes("snow")));
    has(r, (s) => s.snow);
  }, view("day", { condition: "snowy", temperature: -2 }));
  h.test("afterglow morning (vineyard): the father and his foot, the hoe with a tendril", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.n === "gran" && a.pose === "sitArm")));
    has(r, (s) => s.decor.includes("hoe") && s.decor.includes("vine"));
  }, view("after"));
  h.test("the last day's morning (sprout): a full pot", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => fig(s, "father")));
    has(r, (s) => s.pot === "2");
  }, view("last"));
  h.test("no card wide enough: a walk along the bottom", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => fig(s, "girl")?.looks.includes("broom")));
    assert.ok(r.every((s) => !s.decor.includes("door")));
  }, view("day", {}, { query: { cols: 4, stack: "0" } }));
  h.test("stopped halfway: no error", async (p) => {
    await until(p, () => document.querySelector('[data-sf-actor="girl"]'), null, 60000);
    await p.evaluate(() => T.hide(true));
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, view("day"));
});
