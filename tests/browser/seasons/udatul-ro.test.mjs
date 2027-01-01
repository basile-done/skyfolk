// Udatul on the mock dashboard: the boy's verse, the two drops, the egg and
// the coin; the lad's flower; the well; the doorstep; the night sill; rain and
// wind; the narrow card and the walk along the bottom of the screen.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "udatul-ro";
const wx = (o) => ({ date: "2027-05-03", temperature: 16, condition: "sunny", phase: "morning", rising: true, ...o });
const PM = { phase: "afternoon", rising: false };
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
const view = (o, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 240000, cfg: cfg(o), ...more });
// A recorder, every 100 ms: who is on screen in which pose.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const who = {};
    for (const a of root.querySelectorAll("[data-sf-actor]")) {
      const r = a.getBoundingClientRect();
      if (+getComputedStyle(a).opacity > 0.5 && r.right > 0 && r.left < innerWidth) who[a.dataset.sfActor] = { pose: a.dataset.pose || "", sheet: a.dataset.sheet || "", x: r.left, y: r.top };
    }
    const marks = [...root.querySelectorAll("[data-ud]")].map((e) => e.dataset.ud);
    __rec.push({ scene: root.dataset.udScene || null, who, marks: [...new Set(marks)], drops: root.querySelectorAll('[data-sf-actor="drop"]').length,
      umbrella: !!root.querySelector('[data-look="umbrella"]'), window: document.querySelector('[data-ud="window"]')?.dataset.f ?? null });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const seen = (p, fn, arg, ms = 90000) => until(p, fn, arg, ms);
const posed = (p, name, pose, ms) => seen(p, ([n, q]) => __rec.some((s) => s.who[n]?.pose === q), [name, pose], ms);
const order = (r, name, poses) => { let i = 0; for (const s of r) if (s.who[name]?.pose === poses[i]) i++; return poses.slice(0, i); };

describe("Udatul", () => {
  h.test("morning: knock, window, cap off, verse, she bows, two drops, egg, coin, cap on, off he goes", async (p) => {
    await install(p);
    await posed(p, "gardener", "capOn");
    await seen(p, () => { const i = __rec.findIndex((s) => s.who.gardener?.pose === "capOn"); return __rec.slice(i).some((s) => !s.who.gardener); });
    const r = await rec(p);
    const beats = ["knockA", "off", "pointFlower", "pointGirl", "lift", "tipped", "pocket", "gotEgg", "gotCoin", "eggBag", "capOn"];
    assert.deepEqual(order(r, "gardener", beats), beats);
    assert.ok(r.some((s) => s.drops >= 1) && r.some((s) => s.who.girl?.pose === "bowWet") && r.some((s) => s.who.grandmother));
    assert.ok(r.every((s) => !s.umbrella));
  }, view({}));
  h.test("afternoon: the boy, then the lad who lays his flower on the sill, then the well", async (p) => {
    await install(p);
    await posed(p, "lad", "flowerLay", 150000);
    await seen(p, () => __rec.some((s) => s.who.grandmother?.pose === "liftHigh"), null, 150000);
    await posed(p, "girl", "squeal");
    const r = await rec(p);
    assert.deepEqual([...new Set(r.map((s) => s.scene).filter(Boolean))], ["gardener", "lad", "well"]);
    assert.ok(r.some((s) => s.who.grandmother?.pose === "plate") && r.some((s) => s.who.lad?.pose === "ladEat"));
  }, view(PM, { timeout: 420000, cfg: { ...cfg(PM), play_minutes: 5 } }));
  h.test("dawn: his mother sets the cap on him and he marches off", async (p) => {
    await install(p);
    await posed(p, "mother", "capSet");
    await posed(p, "gardener", "hold");
    assert.ok((await rec(p)).every((s) => !s.who.girl));
  }, view({ phase: "dawn" }));
  h.test("dusk: eggs and coins counted on the doorstep", async (p) => {
    await install(p);
    await posed(p, "gardener", "sitCountA");
    await seen(p, () => __rec.some((s) => s.who.egg && s.who.coin));
  }, view({ phase: "dusk", rising: false }));
  h.test("night: only the cat on the lit sill", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.who.cat));
    assert.ok((await rec(p)).every((s) => Object.keys(s.who).every((n) => n === "cat")));
  }, view({ phase: "night", rising: false }));
  h.test("rain: the big coat, the hood pushed back, her palm out, no umbrella", async (p) => {
    await install(p);
    await posed(p, "girl", "palmEgg");
    const r = await rec(p);
    assert.ok(r.some((s) => s.who.gardener?.sheet.startsWith("boyBlind")) && r.some((s) => s.who.gardener?.sheet.startsWith("boyWet")));
    assert.ok(r.every((s) => !s.umbrella));
  }, view({ condition: "rainy" }));
  h.test("wind: the cap blows off and he picks it up", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.who.cap));
    await posed(p, "gardener", "capPick");
  }, view({ condition: "windy" }));
  h.test("a narrow card: the window, the girl and the boy; no grandmother", async (p) => {
    await install(p);
    await posed(p, "gardener", "capOn");
    const r = await rec(p);
    assert.ok(r.some((s) => s.who.girl) && r.every((s) => !s.who.grandmother));
  }, view({}, { viewport: { width: 420, height: 900 }, query: { cols: 2, stack: "0" } }));
  h.test("no card wide enough: he meets the older girl along the bottom", async (p) => {
    await install(p);
    await posed(p, "girl", "crouchEgg");
  }, view({}, { query: { cols: 4, stack: "0" } }));
});
