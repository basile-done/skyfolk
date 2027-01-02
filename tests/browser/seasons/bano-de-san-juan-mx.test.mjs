// Baño de San Juan on the mock dashboard: the review links' lines, as far as a
// program can see them. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "bano-de-san-juan-mx";
const view = (o = {}, more = {}) => ({
  mode: "window", viewport: PHONE, timeout: 300000,
  cfg: { ...only(ID), seasonal_preview: `${ID}:day:0`, preview: { date: "2027-06-24", temperature: 29, condition: "sunny", phase: "morning", rising: true, ...o } }, ...more,
});
// a recorder: every 150 ms what stands on the bank, or on the band
const install = (p) => p.evaluate(() => {
  if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000;
  window.__rec = []; window.__err = [];
  window.__starts = document.querySelector("[data-sjb-scene]") ? 1 : 0;
  new MutationObserver((l) => { __starts += l.length; }).observe(document, { subtree: true, attributes: true, attributeFilter: ["data-sjb-scene"] });
  setInterval(() => {
    const root = document.querySelector('[data-sf-decor="sjb-bank"]') || document.querySelector("[data-sjb-band]");
    const show = document.querySelector("[data-sjb-scene]");
    const items = [...(root ? root.querySelectorAll("[data-k]") : [])].filter((e) => +e.style.opacity > 0.4)
      .map((e) => ({ k: e.dataset.k, who: e.dataset.who || null, sp: e.dataset.thing || null, pose: e.dataset.pose || null, wet: e.dataset.wet === "1", x: +e.dataset.x, y: +e.dataset.y, on: e.dataset.on || null, line: +e.dataset.line, top: +e.dataset.top, cut: +e.dataset.cut || 0 }));
    __rec.push({ scene: show ? show.dataset.sjbScene : null, band: !!document.querySelector("[data-sjb-band]"), items, umbrella: !!document.querySelector('[data-k*="umbrella"]') });
  }, 150);
});
const seen = (p, fn, ms = 150000) => until(p, fn, null, ms);
// nothing thrown near the litter, everybody on firm ground, and the next scene starts
const clean = async (p) => {
  const n = await p.evaluate(() => __starts);
  await until(p, (k) => __starts > k, n, 150000);
  const r = await p.evaluate(() => ({ umbrella: __rec.some((s) => s.umbrella), near: __rec.some((s) => s.scene === "splash" && s.items.some((l) => l.k === "litter" && s.items.some((d) => ["drop", "splash"].includes(d.sp) && l.x - 42 - d.x < 60))),
    // everybody and everything stands on the sand, or in the water up to the knees
    nowhere: __rec.flatMap((s) => s.items.filter((i) => (i.who && !i.on) || (i.on === "bank" && (i.y < i.line - 1 || i.y > i.top + 1)) || (i.on === "water" && i.y + i.cut > i.line + 1)).map((i) => `${s.scene} ${i.k} ${i.y} ${i.line}`)).slice(0, 3),
    grounds: __rec.some((s) => s.items.some((i) => i.on)) }));
  assert.deepEqual(r, { umbrella: false, near: false, nowhere: [], grounds: true });
};

describe("Baño de San Juan", () => {
  h.test("morning: the procession, the bath with three pourings, then the river", async (p) => {
    await install(p);
    // 5: drum, flute, four bearers with a level litter, the town, the woman at her door
    await seen(p, () => __rec.some((s) => s.scene === "procession" && ["dr", "fl", "m1", "m2", "fa", "yw", "gm", "mo", "girl", "boy", "fm", "litter"].every((k) => s.items.some((i) => i.k === k)) && s.items.some((i) => i.k === "ow" && i.pose === "hatChest") && s.items.some((i) => i.sp === "dust")));
    // 4: a half ring with hats off, the grandmother pouring over the figure's feet
    await seen(p, () => __rec.some((s) => s.scene === "the-bath" && s.items.filter((i) => i.pose === "off").length >= 5 && s.items.some((i) => i.k === "gm" && i.pose === "pour") && s.items.some((i) => i.sp === "stream") && s.items.some((i) => i.k === "litter")));
    // 3: cupped hands over a woman holding up her skirt
    await seen(p, () => __rec.some((s) => s.scene === "splash" && s.items.some((i) => i.k === "fa" && i.pose === "cupPour") && s.items.some((i) => i.k === "mo" && i.pose === "skirt")));
    // 2: two children pour the bucket over the grandmother's bent head
    await seen(p, () => __rec.some((s) => s.items.some((i) => i.k === "gm" && i.pose === "bent" && i.on === "bank") && s.items.filter((i) => i.pose === "bkUp").length === 2 && s.items.some((i) => i.k === "bucket")));
    // 1: everybody in the water, dark with wet, four at the old farmer, the dog, the litter apart with the musicians
    await seen(p, () => __rec.some((s) => s.items.some((i) => i.k === "fm" && i.pose === "armsOut") && s.items.filter((i) => i.who && i.who !== "dr" && i.who !== "fl" && i.wet).length === 9 && s.items.filter((i) => i.sp === "drop").length >= 10 && s.items.some((i) => i.sp === "dog") && ["dr", "fl", "litter", "roof"].every((k) => s.items.some((i) => i.k === k))));
    await clean(p);
  }, view());
  h.test("dawn: two men lay branches over four poles, the dog lies in the shallows", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "canopy" && s.items.filter((i) => i.sp === "pole").length === 4 && s.items.some((i) => i.k === "fm" && i.pose === "lift") && s.items.some((i) => i.k === "m1" && i.pose === "lift")));
    await seen(p, () => __rec.some((s) => s.items.some((i) => i.k === "roof") && s.items.some((i) => i.k === "dog" && i.x < 120)));
    await clean(p);
  }, view({ phase: "dawn" }));
  h.test("afternoon, clear: splash, sky-watch and drying in turn", async (p) => {
    await install(p);
    // 7: shading the eyes, the boy copying, then a hand on his shoulder
    await seen(p, () => __rec.some((s) => s.scene === "sky-watch" && s.items.some((i) => i.k === "fm" && i.pose === "shade") && s.items.some((i) => i.k === "boy" && i.pose === "shade")));
    await seen(p, () => __rec.some((s) => s.scene === "sky-watch" && s.items.some((i) => i.k === "fm" && i.pose === "handOn")));
    // 8: shirts on thorn bushes, the dog shaking beside the grandmother
    await seen(p, () => __rec.some((s) => s.scene === "drying" && s.items.filter((i) => i.sp === "bush").length === 2 && s.items.some((i) => i.k === "dog") && s.items.some((i) => i.k === "gm" && i.pose === "flick")));
    await clean(p);
  }, view({ phase: "afternoon", rising: false }));
  h.test("dusk: carried home, barefoot with shoes, footprints", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "carried-home" && s.items.some((i) => i.k === "litter") && s.items.filter((i) => i.pose && i.pose.startsWith("shoes")).length >= 4 && s.items.filter((i) => i.sp === "foot").length >= 3));
    // lifted from its two sticks by all four
    assert.ok(await p.evaluate(() => __rec.some((s) => s.scene === "carried-home" && s.items.filter((i) => i.pose === "carryLow").length === 4 && s.items.filter((i) => i.sp === "stick").length === 2)));
    await clean(p);
  }, view({ phase: "dusk", rising: false }));
  h.test("night, clear: the man on the bucket by the low river and cracked earth", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "dry-night" && s.items.some((i) => i.k === "fm" && i.pose === "perchLook") && s.items.some((i) => i.k === "upturned") && s.items.filter((i) => i.sp === "cracks").length >= 2));
    await clean(p);
  }, view({ phase: "night", condition: "clear-night", rising: false }));
  h.test("night, rain: the hat off", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.items.some((i) => i.k === "fm" && i.pose === "perchSmile")));
    await clean(p);
  }, view({ phase: "night", condition: "rainy", rising: false }));
  h.test("morning, rain: everybody looks up, a hat held upside down, a cheer mark, no umbrella", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "splash" && s.items.some((i) => i.k === "fm" && i.pose === "hatOut") && s.items.some((i) => i.k === "cheer") && s.items.filter((i) => i.pose === "look" && i.on === "water").length >= 8));
    await clean(p);
  }, view({ condition: "rainy" }));
  // 13: soaked people under the porch's roof, none in the river or under a tree
  const sheltered = (least, litter) => [(a) => __rec.some((s) => s.scene === "splash" && ["porch", "church", ...(a.litter ? ["litter"] : [])].every((k) => s.items.some((i) => i.k === k)) && s.items.filter((i) => i.who && i.wet).length >= a.least && s.items.some((i) => i.sp === "drop")), { least, litter }];
  const dry = (p) => p.evaluate(() => __rec.flatMap((s) => s.items.filter((i) => (i.who && i.on !== "bank") || /tree/i.test(i.sp || "")).map((i) => `${s.scene} ${i.k}`)).slice(0, 3));
  for (const [name, least, litter, more] of [["a wide card", 9, true, {}], ["cards of 230 px", 5, false, { viewport: { ...PHONE, width: 500 }, query: { cols: 2, stack: "0" } }], ["390 px with no wide card", 5, false, { query: { cols: 2, stack: "0" } }]]) h.test(`morning, storm, ${name}: the town under the church porch, nobody in the river or under a tree`, async (p) => {
    await install(p);
    const [fn, a] = sheltered(least, litter);
    await until(p, fn, a, 150000);
    await seen(p, () => __rec.some((s) => s.items.some((i) => i.pose === "hatFling")) && __rec.some((s) => s.items.some((i) => i.pose === "bkSwing")));
    await clean(p);
    assert.deepEqual(await dry(p), []);
  }, view({ condition: "lightning-rainy" }, more));
  h.test("cards of 230 px: two people at the bath, then five in the river and no litter", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "the-bath" && s.items.filter((i) => i.who).length === 2 && s.items.some((i) => i.pose === "pour") && s.items.some((i) => i.k === "litter")));
    await seen(p, () => __rec.some((s) => s.scene === "splash" && s.items.filter((i) => i.who && i.on === "water").length === 5 && !s.items.some((i) => i.k === "litter")));
    await clean(p);
  }, view({}, { viewport: { ...PHONE, width: 500 }, query: { cols: 2, stack: "0" } }));
  h.test("390 px with no wide card: the bottom edge is the river", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "splash" && s.band && s.items.filter((i) => i.who).length >= 7 && ["dr", "fl"].every((k) => s.items.some((i) => i.k === k)) && !s.items.some((i) => i.k === "litter")));
    await clean(p);
  }, view({}, { query: { cols: 2, stack: "0" } }));
});
