// Halloween in Scotland on the mock dashboard: one test for each review link (tools/links/halloween-gb.txt):
// the door with the guisers and the glowing turnip, the juggled apple, the poem, the two nuts, the kitchen
// by part of the day, rain, storm, snow and a phone with no wide card. Scrolling, dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";
import { T } from "../../unit/env.mjs";

const h = harness();
const ID = "halloween-gb";
const { IDX, NEEP } = T.season(ID).internals;
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-10-31", temperature: 9, condition: "clear-night", phase: "night", rising: false, ...wx } });
const view = (wx, o) => ({ mode: "window", viewport: PHONE, timeout: 400000, cfg: cfg(wx), ...o });
const day = (phase, o) => view({ condition: "partlycloudy", phase, rising: phase === "morning", ...o });
// A recorder, every 100 ms: who is on screen, in which frame, with what in hand.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  // one long window, so that a second and third sequence follow at once
  window.sfTest.SHOW.MINUTE = 900000;
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().left < innerWidth && a.getBoundingClientRect().right > 0;
    const list = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => ({
      n: a.dataset.sfActor, f: frame(a), x: Math.round(a.getBoundingClientRect().left), y: Math.round(a.getBoundingClientRect().bottom),
      looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look),
    }));
    __rec.push({ list, umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 100);
});
// wait until one sample holds everything asked for: [name, frames or null, look or null]
const sees = async (p, want, ms = 90000) => {
  await until(p, (want) => __rec.some((s) => want.every(([n, frames, look]) => s.list.some((a) => a.n === n && (!frames || frames.includes(a.f)) && (!look || a.looks.includes(look))))), want, ms);
};
const run = async (p, want, ms) => {
  await install(p);
  await sees(p, want, ms);
  const rec = await p.evaluate(() => __rec);
  assert.ok(rec.every((s) => !s.umbrella), "no umbrella");
  return rec;
};
// the scene ends, the stage empties, and the next one starts
const nextStarts = async (p, ms = 150000) => {
  const from = await p.evaluate(() => __rec.length);
  await until(p, (from) => {
    const gap = __rec.findIndex((s, i) => i >= from && !s.list.length);
    return gap >= 0 && __rec.slice(gap).some((s) => s.list.length);
  }, from, ms);
};
const F = (...names) => names.map((n) => IDX[n]);
const lit = ["lit", "carryLit", "litSnow"].map((n) => NEEP.indexOf(n));
const who = (name, frames, look) => [name, frames || null, look || null];
const guisers = [who("girl"), who("boy"), who("smallest")];

describe("Halloween in Scotland", () => {
  h.test("night, turn: three guisers, the neighbour with her bowl, the glowing turnip on the ground", async (p) => {
    const rec = await run(p, [...guisers, who("neighbour", null, "bowl"), who("lantern", lit)]);
    assert.ok(rec.every((s) => s.list.every((a) => a.n !== "father")));
    await nextStarts(p);
  }, view());
  h.test("night, turn: the boy juggles and an apple lands on his paper beak", async (p) => {
    await run(p, [who("juggle")]);
    await sees(p, [who("boy", null, "beakapple")]);
    await nextStarts(p);
  }, view({ condition: "partlycloudy" }));
  h.test("night, second sequence: the small ghost stiff with eyes to one side, then arms flying", async (p) => {
    await run(p, [who("smallest", F("gazeL", "gazeR"))], 150000);
    await sees(p, [who("smallest", F("fly1", "fly2"))]);
    await nextStarts(p);
  }, view());
  h.test("night, third sequence: two hazelnuts at the edge of the fire, the old woman and the child sitting", async (p) => {
    await run(p, [who("nut"), who("hearth"), who("neighbour", F("sit", "sitLook", "sitAway", "sitReach")), who("smallest", F("sit", "sitLook", "sitAway", "sitReach"))], 320000);
    await nextStarts(p);
  }, view({}, { timeout: 600000 }));
  h.test("morning: the father with the spoon over the turnip and the little heap", async (p) => {
    await run(p, [who("father"), who("hands", null, "spoon"), who("girl"), who("heap")]);
    await nextStarts(p);
  }, day("morning", { condition: "sunny" }));
  h.test("afternoon: two triangle eyes and a nose are cut", async (p) => {
    await run(p, [who("father"), who("smallest"), who("neep", ["face", "dark"].map((n) => NEEP.indexOf(n)))]);
    await nextStarts(p);
  }, day("afternoon", { condition: "sunny" }));
  h.test("afternoon, second sequence: an apple in the girl's teeth", async (p) => {
    await run(p, [who("girl", null, "bitten"), who("tub")], 150000);
    await nextStarts(p);
  }, day("afternoon"));
  h.test("afternoon, third sequence: scones on strings, treacle on a face", async (p) => {
    await run(p, [who("scone"), who("smallest", null, "treacle")], 320000);
    await nextStarts(p);
  }, view({ condition: "cloudy", phase: "afternoon" }, { timeout: 600000 }));
  h.test("dusk: the sheet gropes with no eyes; the lantern is lit at the end", async (p) => {
    const rec = await run(p, [who("smallest", F("grope")), who("neep", [NEEP.indexOf("dark")])]);
    assert.ok(rec.every((s) => s.list.every((a) => a.n !== "neep" || !lit.includes(a.f))), "dark while she gropes");
    await sees(p, [who("neep", lit)]);
    await nextStarts(p);
  }, day("dusk"));
  h.test("night, rain: capes, no umbrella, a lit lantern", async (p) => {
    await run(p, [...guisers, who("lantern", lit)]);
    await nextStarts(p);
  }, view({ condition: "rainy" }));
  h.test("night, storm: the smallest holds on to the big girl's cloak", async (p) => {
    await run(p, [who("smallest", F("cling")), who("girl")]);
    await nextStarts(p);
  }, view({ condition: "lightning-rainy" }));
  h.test("night, snow: snow on the lantern", async (p) => {
    await run(p, [...guisers, who("lantern", [NEEP.indexOf("litSnow")])]);
    await nextStarts(p);
  }, view({ condition: "snowy", temperature: -2 }));
  h.test("a phone with no wide card: three guisers and a lantern along the bottom", async (p) => {
    const rec = await run(p, [...guisers, who("girl", null, "lantern")]);
    assert.ok(rec.every((s) => s.list.every((a) => a.n !== "door" && a.n !== "neighbour")));
    await nextStarts(p);
  }, view({}, { query: { cols: "4", stack: "0" } }));
});
