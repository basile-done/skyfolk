// La Candelaria de Tlacotalpan on the mock dashboard: the review links' lines,
// as far as a program can see them. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "candelaria-de-tlacotalpan-mx";
const DATES = ["2027-01-31", "2027-02-01", "2027-02-02"];
const view = (day, o = {}, more = {}) => ({
  mode: "window", viewport: PHONE, timeout: 300000,
  cfg: { ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: DATES[day], temperature: 20, condition: "sunny", phase: "afternoon", rising: false, ...o } }, ...more,
});
// a recorder: every 200 ms what stands on the square, on the river, on the band
const install = (p) => p.evaluate(() => {
  if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000;
  window.__rec = [];
  // each sequence names itself on the stage as it starts
  window.__starts = document.querySelector("[data-tlx-scene]") ? 1 : 0;
  new MutationObserver((l) => { __starts += l.length; }).observe(document, { subtree: true, attributes: true, attributeFilter: ["data-tlx-scene"] });
  setInterval(() => {
    const items = (root) => [...(root ? root.querySelectorAll("[data-k]") : [])].filter((e) => +e.style.opacity > 0.4)
      .map((e) => ({ k: e.dataset.k, who: e.dataset.who || e.dataset.ride || null, thing: e.dataset.thing || null, pose: e.dataset.pose || null, x: +e.dataset.x, y: +e.dataset.y }));
    const decor = (id) => items(document.querySelector(`[data-sf-decor="${id}"]`));
    const show = document.querySelector("[data-tlx-scene]");
    __rec.push({ scene: show ? show.dataset.tlxScene : null, square: decor("tlx-square"), river: decor("tlx-river"), band: items(document.querySelector("[data-tlx-band]")),
      notes: show ? 1 : 0, umbrella: !!document.querySelector('[data-look="umbrella"]') });
  }, 200);
});
const seen = (p, fn, ms = 120000) => until(p, fn, null, ms);
const next = (p) => seen(p, () => __starts >= 2);

describe("La Candelaria de Tlacotalpan", () => {
  h.test("2 February afternoon: the boat far out, hats in hands, a child on shoulders, the players", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.river.some((i) => i.thing === "virgin") && s.river.filter((i) => i.k.startsWith("follow")).length === 3
      && s.river.some((i) => i.k === "child" && i.y > 20) && s.river.filter((i) => i.pose === "off").length >= 4 && s.river.some((i) => i.thing === "flower")));
    await seen(p, () => __rec.some((s) => s.river.some((i) => i.pose === "bst0" || i.pose === "bst1")));
    await next(p);
  }, view(2));
  h.test("2 February dawn: four players under the wall, two behind with hats", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "mananitas" && s.square.some((i) => i.k === "wall") && ["old", "young", "singer", "girl"].every((w) => s.square.some((i) => i.k === w)) && s.square.filter((i) => i.pose === "off").length === 2));
    await next(p);
  }, view(2, { phase: "dawn", rising: true }));
  h.test("2 February morning: flowers along an empty boat, then the arch", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.river.some((i) => i.thing === "dressing") && s.river.filter((i) => i.who).length === 5));
    await seen(p, () => document.querySelector('[data-sf-decor="tlx-river"] [data-k="dressing"]').dataset.f === undefined || document.querySelector('[data-sf-decor="tlx-river"] [data-k="dressing"]').dataset.f === "5");
    await next(p);
  }, view(2, { phase: "morning", rising: true }));
  h.test("2 February dusk: the girl crouches and a flower head floats by", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "bank-after" && s.river.some((i) => i.who === "girl" && i.pose.startsWith("watch")) && s.river.some((i) => i.k === "near")));
    await next(p);
  }, view(2, { phase: "dusk" }));
  h.test("31 January afternoon: three horses, the small girl waves, the girl waves with the neck; then the players", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.square.some((i) => i.who === "father" && i.pose >= "2") && s.square.some((i) => i.k === "girl" && i.pose.startsWith("neck"))));
    await seen(p, () => __rec.some((s) => s.square.filter((i) => i.k.startsWith("horse-")).length === 3));
    await seen(p, () => __rec.some((s) => s.scene === "players"));
    await next(p);
  }, view(0));
  h.test("31 January night: the fandango, a second woman steps up", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.square.some((i) => i.who === "dancerM") && s.square.some((i) => i.who === "dancerW") && s.square.some((i) => i.k === "beatM") && s.square.some((i) => i.thing === "lamp")));
    await seen(p, () => __rec.some((s) => s.square.some((i) => i.who === "dancer2W" && i.y === 8) && s.square.some((i) => i.who === "dancerW" && i.y === 0)));
    await next(p);
  }, view(0, { phase: "night", condition: "clear-night" }));
  h.test("1 February morning: the players, then the girl alone on the boards", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "players" && s.square.filter((i) => i.who).length >= 4));
    await seen(p, () => __rec.some((s) => s.scene === "children" && s.square.some((i) => i.k === "girl" && i.y === 8 && i.pose.startsWith("back")) && s.square.some((i) => i.k === "beat")));
    await next(p);
  }, view(1, { phase: "morning", rising: true }));
  h.test("31 January dawn: an old man tunes, a girl beside him", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.square.some((i) => i.k === "old" && i.pose === "tune") && s.square.some((i) => i.k === "girl" && i.pose.startsWith("sitG"))));
    await next(p);
  }, view(0, { phase: "dawn", rising: true }));
  h.test("rain: umbrellas on the bank, a tree over the players, the boat goes by", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.river.some((i) => i.thing === "umbrella") && s.river.some((i) => i.k === "shelter") && s.river.some((i) => i.thing === "virgin")));
    await next(p);
  }, view(2, { condition: "rainy" }));
  h.test("storm: the boat stays tied up", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.river.some((i) => i.thing === "tied") && s.river.some((i) => i.thing === "roof") && s.river.filter((i) => i.pose === "off").length >= 4));
    assert.ok(await p.evaluate(() => __rec.every((s) => !s.river.some((i) => i.thing === "virgin"))));
    await next(p);
  }, view(2, { condition: "lightning-rainy" }));
  h.test("no card wide enough: the bottom band is the river", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.band.some((i) => i.thing === "virgin") && s.band.filter((i) => i.who && i.pose === "off").length === 3));
    await next(p);
  }, view(2, {}, { query: { cols: 4, stack: "0" } }));
});
