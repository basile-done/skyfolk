// Guelaguetza on the mock dashboard: the review links' lines, as far as a
// program can see them (the stage is one canvas that says what it drew).
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "guelaguetza-mx";
const view = (o = {}, more = {}) => ({
  mode: "window", viewport: PHONE, timeout: 300000,
  cfg: { ...only(ID), seasonal_preview: `${ID}:day:0`, preview: { date: "2027-07-19", temperature: 22, condition: "sunny", phase: "morning", rising: true, ...o } }, ...more,
});
const install = (p) => p.evaluate(() => {
  if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000;
  window.__rec = [];
  setInterval(() => {
    const cv = document.querySelector('[data-sf-decor="gg-stage"] canvas') || document.querySelector("[data-gg-band] canvas");
    const s = cv && cv.sfState;
    if (s) __rec.push({ scene: s.scene, mode: s.mode, t: s.t, list: s.list.map((i) => ({ k: i.k, x: i.x, y: i.y, thing: i.thing, air: i.air, gift: i.gift, held: i.held, turned: i.turned, hand: i.hand, who: i.who, arms: i.arms || (i.sp[1] && i.sp[1].arms), basket: i.sp[1] && i.sp[1].basket, view: i.sp[1] && i.sp[1].view, op: i.op })), band: !!document.querySelector("[data-gg-band]"), writing: cv.parentElement.textContent });
  }, 150);
});
// one recorded moment of a scene that fits
const seen = (p, fn) => until(p, fn, null, 200000);
// and the next scene starts after it
const goesOn = async (p) => until(p, (n) => __rec.some((s, i) => i >= n && (s.scene !== __rec[i - 1].scene || s.t < __rec[i - 1].t - 3000)), await p.evaluate(() => __rec.length), 200000);

describe("Guelaguetza", () => {
  h.test("morning: opening, baskets, giving, crests, line", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "opening" && s.list.some((i) => i.k === "presiding" && i.arms === "greet")));
    await seen(p, () => __rec.some((s) => s.scene === "baskets" && s.list.filter((i) => i.k === "city" && i.basket && i.arms === "one").length === 6));
    await seen(p, () => __rec.some((s) => s.scene === "giving" && s.list.filter((i) => i.k === "city" && i.arms === "out").length === 6
      && ["loaf", "banana", "choc"].every((g) => s.list.some((i) => i.gift === g && i.air)) && s.list.some((i) => i.k === "shawl") && s.list.some((i) => i.k === "hatUp") && s.list.filter((i) => i.k === "band").length === 5));
    await seen(p, () => __rec.some((s) => s.scene === "giving" && s.list.some((i) => i.k === "lap" && i.held === "girl" && i.thing === "loaf") && s.list.some((i) => i.k === "bro" && i.thing === "banana")));
    await seen(p, () => __rec.some((s) => s.scene === "giving" && s.list.some((i) => i.k === "obasket" && i.held === "giver")) && __rec.some((s) => s.list.some((i) => i.k === "oldhat") && s.list.some((i) => i.k === "obasket" && i.held === "oldman")));
    await seen(p, () => __rec.some((s) => s.scene === "crests" && s.list.filter((i) => i.k === "crest").length === 5));
    await seen(p, () => __rec.some((s) => s.scene === "crests" && s.t > 4700 && s.t < 6000 && s.list.filter((i) => i.k === "crest" && i.view === "s").length === 5));
    await seen(p, () => __rec.some((s) => s.scene === "crests" && ["both", "w1"].every((w) => __rec.some((q) => q.scene === "crests" && q.list.some((i) => i.k === "down" && i.held === w)))));
    await seen(p, () => __rec.some((s) => s.scene === "line" && s.list.filter((i) => i.k === "line" && i.arms === "down").length === 8));
    assert.ok(await p.evaluate(() => __rec.every((s) => s.writing === "" && !s.band)));
    await goesOn(p);
  }, view());
  h.test("afternoon: giving, then couples with their hats in hand", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "delegation" && s.list.filter((i) => i.k === "deleg").length === 6 && s.list.filter((i) => i.k === "deleg" && i.arms === "hat").length === 3));
    await goesOn(p);
  }, view({ phase: "afternoon", rising: false }));
  h.test("dawn: the family climbs with cushions", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "climb" && s.list.filter((i) => i.k === "family").length === 5 && s.list.some((i) => i.k === "cushions") && s.list.filter((i) => i.k === "stall").length === 2));
    await goesOn(p);
  }, view({ phase: "dawn" }));
  h.test("dusk: down the path with the loaf in a napkin", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "going-down" && s.list.some((i) => i.k === "napkin" && i.held === "girl") && s.list.some((i) => i.k === "skin" && i.held === "mother")));
    await goesOn(p);
  }, view({ phase: "dusk", rising: false }));
  h.test("night: flower heads, a banana, a hat and a dog", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "stage-empty" && ["hat", "banana", "fl1", "dog"].every((k) => s.list.some((i) => i.k === k)) && !s.list.some((i) => i.k === "spec")));
    await goesOn(p);
  }, view({ phase: "night", rising: false, condition: "clear-night" }));
  h.test("rain: umbrellas turned upside down under flying bread", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.list.some((i) => i.k === "umbrella" && i.turned) && s.list.some((i) => i.gift === "wrap" && i.air)));
    await goesOn(p);
  }, view({ condition: "rainy" }));
  h.test("storm: under the canopy, hand to hand", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "giving" && s.list.some((i) => i.k === "roof") && s.list.some((i) => i.gift && i.hand)));
    assert.ok(await p.evaluate(() => __rec.every((s) => !s.list.some((i) => i.gift && i.air))));
    await goesOn(p);
  }, view({ condition: "lightning-rainy" }));
  h.test("a phone with no wide card: a band along the bottom", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.band && s.mode === "band" && s.scene === "giving" && s.list.filter((i) => i.k === "city").length === 6 && s.list.filter((i) => i.k === "spec").length === 9 && s.list.some((i) => i.gift && i.air)));
    await goesOn(p);
  }, view({}, { query: { cols: 4, stack: "0" } }));
});
