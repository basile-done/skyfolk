// Bogojavljenje on the mock dashboard: one test for each review line. The
// swim to the small cross and the blankets, the two winds over the hill, the
// hat, the hare, the opened sky, the river at dawn, the water carried home,
// the ash, the duck in the cap, the bottle on the shelf; rain, snow, heat and
// a narrow card. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "bogojavljenje-rs";
const cfg = (day, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${day === 19 ? "day" : "lead"}`, preview: { date: `2027-01-${day}`, temperature: 7, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (day, wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(day, wx), ...o });
// A recorder: every 100 ms, what stands on the stage.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const at = {};
    for (const a of root.querySelectorAll("[data-sf-actor]")) {
      if (+getComputedStyle(a).opacity < 0.6) continue;
      const r = a.getBoundingClientRect(), d = a.dataset;
      (at[d.sfActor] = at[d.sfActor] || []).push({ pose: d.pose, dress: d.dress, wx: d.wx, f: d.f, made: d.made, x: Math.round(r.left), y: Math.round(r.top), looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look) });
    }
    window.__rec.push(at);
  }, 100);
});
// wait for a sample where fn holds
const seen = async (p, fn, timeout = 60000) => {
  await until(p, `window.__rec && window.__rec.some(${fn})`, null, timeout);
  return p.evaluate((f) => window.__rec.find(eval(f)), fn.toString());
};
const run = async (p) => { await install(p); };
const rec = (p) => p.evaluate(() => window.__rec);

describe("Bogojavljenje", () => {
  h.test("swim, then blankets: bare shoulders, the cross held at its foot, the wading back, no cross on the bank", async (p) => {
    await run(p);
    const one = await seen(p, (s) => s.sister && s.broad && s.thin && s.cross && s.sister[0].dress === "swim" && s.grandmother[0].looks.includes("load"));
    assert.equal(one.cross[0].made, "wood");
    await seen(p, (s) => s.sister && s.sister[0].pose === "grip" && s.cross && s.broad[0].pose === "stand");
    await seen(p, (s) => s.thin && s.thin[0].pose === "chin");
    await seen(p, (s) => s.girl && s.sister && s.cross && s.sister[0].dress === "swim" && s.sister[0].pose === "stand" && window.__rec.some((q) => q.sister && q.sister[0].pose === "grip") && s.sister[0].x < s.cross[0].x - 90);
    await seen(p, (s) => s.duck && s.cap && s.sister && s.sister[0].dress === "wrap" && s.broad && s.broad[0].dress === "wrap" && s.thin && s.thin[0].dress === "wrap", 90000);
    await seen(p, (s) => s.thin && s.thin[0].dress === "wrapClear", 40000);
    const all = await rec(p);
    const crosses = new Set(all.filter((s) => s.cross).map((s) => `${s.cross[0].x},${s.cross[0].y}`));
    assert.equal(crosses.size, 1, "the cross never moves");
    assert.ok(all.filter((s) => s.sister && /^wrap/.test(s.sister[0].dress)).every((s) => !s.cross), "no cross with the blankets");
  }, view(19));
  h.test("18 January, windy: leaves against straw, two holding on", async (p) => {
    await run(p);
    await seen(p, (s) => s.windLeaf && s.windStraw && s.tree && s.grandfather[0].pose === "reach" && s.girl[0].pose === "reach");
  }, view(18, { condition: "windy" }));
  h.test("18 January, cloudy: both let go, leaves and straw fall, empty hands", async (p) => {
    await run(p);
    await seen(p, (s) => s.tree && s.grandfather && s.grandfather[0].pose === "shrug" && !s.windLeaf);
  }, view(18, { condition: "cloudy" }));
  h.test("18 January, afternoon: the hat on the girl, a hand on a bald head", async (p) => {
    await run(p);
    await seen(p, (s) => s.hat && s.grandfather && s.grandfather[0].dress === "coat");
    await seen(p, (s) => s.girl && s.girl[0].dress === "coatHat" && s.grandfather[0].pose === "bald" && !s.hat);
  }, view(18, { phase: "afternoon", rising: false }));
  h.test("18 January, small hours: a hare holds its ears down", async (p) => {
    await run(p);
    await seen(p, (s) => s.hare && s.hare[0].f === "3");
  }, view(18, { condition: "clear-night", phase: "night" }));
  h.test("19 January, small hours: a girl with her hands over her eyes, the band in the sky", async (p) => {
    await run(p);
    await seen(p, (s) => s.sky && s.window && s.girl[0].pose === "eyes" && s.grandmother && s.grandmother[0].pose === "eyes");
  }, view(19, { condition: "clear-night", phase: "night" }));
  h.test("19 January, dawn, -6: a foot in the water, a duck, a cross of ice", async (p) => {
    await run(p);
    const s = await seen(p, (s) => s.thin && s.thin[0].pose === "toe" && s.duck && s.cross);
    assert.deepEqual([s.cross[0].made, s.thin[0].dress], ["ice", "coatCap"]);
  }, view(19, { phase: "dawn", temperature: -6 }));
  h.test("19 January, afternoon: the bottle carried round the puddle", async (p) => {
    await run(p);
    const s = await seen(p, (s) => s.puddle && s.girl && s.girl[0].looks.includes("bottle"));
    await seen(p, (q) => q.puddle && q.girl && q.girl[0].y < window.__rec.find((r) => r.girl).girl[0].y - 6 && Math.abs(q.girl[0].x - q.puddle[0].x) < 20, 40000);
    assert.ok(s.grandmother);
  }, view(19, { phase: "afternoon", rising: false }));
  h.test("19 January, afternoon, the second sequence, cloudy: two bent over ash on a boot", async (p) => {
    await run(p);
    await seen(p, (s) => s.heap && s.grandfather[0].pose === "bend" && s.girl[0].pose === "bend", 90000);
  }, view(19, { phase: "afternoon", rising: false, condition: "cloudy" }));
  h.test("19 January, dusk: footprints, a duck in a cap, hands on the ears", async (p) => {
    await run(p);
    await seen(p, (s) => s.prints && s.duck && s.cap && s.thin && s.thin[0].pose === "ears" && !s.cross);
  }, view(19, { phase: "dusk", rising: false }));
  h.test("19 January, night: the bottle on the shelf, the hat pulled down", async (p) => {
    await run(p);
    await seen(p, (s) => s.bottle && s.shelf && s.girl[0].dress === "indoorLow" && s.girl[0].pose === "both");
  }, view(19, { condition: "clear-night", phase: "night", rising: false }));
  h.test("rain: hoods, no umbrella", async (p) => {
    await run(p);
    const s = await seen(p, (s) => s.grandmother && s.sister && s.cross);
    assert.equal(s.grandmother[0].wx, "rain");
    assert.ok((await rec(p)).every((q) => Object.values(q).flat().every((a) => !a.looks.includes("umbrella"))));
  }, view(19, { condition: "rainy" }));
  h.test("snow: a cross of ice, snow on coats and none on swimmers", async (p) => {
    await run(p);
    const s = await seen(p, (s) => s.grandmother && s.sister && s.cross);
    assert.deepEqual([s.cross[0].made, s.grandmother[0].wx, s.sister[0].wx], ["ice", "snow", ""]);
  }, view(19, { condition: "snowy", temperature: -5 }));
  h.test("26 degrees: open coats, a wooden cross", async (p) => {
    await run(p);
    const s = await seen(p, (s) => s.grandmother && s.cross);
    assert.deepEqual([s.cross[0].made, s.grandmother[0].wx], ["wood", "hot"]);
  }, view(19, { temperature: 26 }));
  h.test("a 230 px card: the big sister, the thin swimmer and the grandmother", async (p) => {
    await run(p);
    await seen(p, (s) => s.sister && s.thin && s.grandmother && s.cross);
    assert.ok((await rec(p)).every((s) => !s.broad && !s.grandfather && !s.girl));
  }, view(19, {}, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } }));
  h.test("no wide card: blankets along the bottom of the screen, no cross", async (p) => {
    await run(p);
    await seen(p, (s) => s.grandmother && s.sister && s.sister[0].dress === "wrap" && s.thin);
    assert.ok((await rec(p)).every((s) => !s.cross && !s.water));
  }, view(19, {}, { viewport: { width: 390, height: 800 }, query: { cols: "4", stack: "0" } }));
});
