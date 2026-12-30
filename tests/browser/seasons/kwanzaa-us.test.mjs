// Kwanzaa on the mock dashboard, a test for each review link. The room is one
// canvas that says what it shows; a recorder keeps its states. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "kwanzaa-us";
const DATES = ["2027-12-26", "2027-12-27", "2027-12-28", "2027-12-29", "2027-12-30", "2027-12-31", "2028-01-01"];
const view = (day, phase, wx = {}, o = {}) => ({
  mode: "window", viewport: PHONE, timeout: 240000,
  cfg: { ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: DATES[day], temperature: 6, condition: "sunny", phase, rising: phase === "morning", ...wx } }, ...o,
});
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    for (const c of document.querySelectorAll("#skyfolk-decor canvas[data-kw], #skyfolk-show canvas[data-kw]")) __rec.push({ ...c.dataset, umbrella: !!document.querySelector('[data-look="umbrella"]') });
  }, 60);
});
// waits until a state satisfies `fn`, keeps the states so far, then waits for the next scene to start
const seen = async (p, fn, timeout = 70000) => {
  await install(p);
  await until(p, fn, null, timeout);
  const rec = await p.evaluate(() => __rec.slice());
  await until(p, (first) => __rec.some((s) => +s.play > first), +rec.at(-1).play, 100000);
  return rec;
};
const all = (r) => { assert.ok(r.every((s) => !s.umbrella)); return r; };

describe("Kwanzaa: the evening", { concurrency: 4 }, () => {
  h.test("26 December: the cup tipped over the bowl, then the girl on her grandfather's knee lights the black candle", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.beat === "4")));
    assert.ok(r.some((s) => s.beat === "2" && s.cup === "tipped" && s.pour === "1"));
    assert.ok(r.some((s) => s.beat === "3" && s.child === "gi" && s.match === "1" && s.gf === "sit"));
    assert.equal(r.at(-1).flames, "3");
    assert.ok(r.every((s) => +s.lit <= 1));
  }, view(0, "dusk"));
  h.test("28 December: three flames, black, red and green next to it", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.beat === "4")));
    assert.equal(r.at(-1).flames, "234");
  }, view(2, "dusk"));
  h.test("1 January: seven flames", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.beat === "4")));
    assert.equal(r.at(-1).flames, "0123456");
    assert.deepEqual([r.at(-1).book, r.at(-1).toy, r.at(-1).parcels], ["shut", "1", "0"]);
  }, view(6, "dusk"));
  h.test("rain on the 26th: drops on the pane, no umbrella", async (p) => {
    const r = all(await seen(p, () => __rec.length > 20));
    assert.ok(r[0].wx.includes("rain"));
  }, view(0, "dusk", { condition: "rainy" }));
  h.test("27 December, snow at -5: frost, two flames, the boy lights", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.beat === "4")));
    assert.ok(r[0].wx.includes("snow") && r[0].wx.includes("freezing"));
    assert.equal(r.at(-1).flames, "23");
    assert.ok(r.some((s) => s.child === "bo"));
  }, view(1, "dusk", { condition: "snowy", temperature: -5 }));
});

describe("Kwanzaa: the days", { concurrency: 4 }, () => {
  h.test("26 December, morning: the mat unrolled, two ears side by side", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.mat === "65" && s.corn === "38,29 48,29")));
    assert.ok(r.some((s) => +s.mat > 0 && +s.mat < 65));
    assert.ok(r.every((s) => s.lit === "0"));
  }, view(0, "morning"));
  h.test("27 December: the braid stands up, and one on her mother's head", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.strand === "1")));
    assert.ok(r.some((s) => s.braid === "0") && r.at(-1).braid === "1");
  }, view(1, "morning"));
  h.test("28 December: the chair is tied and the grandfather sits", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.chair === "tied" && s.gf === "sit")));
    assert.ok(r.some((s) => s.chair === "loose"));
  }, view(2, "morning"));
  h.test("29 December: two heaps of coins pushed into one", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.coins.split(",").length === 10 && s.coins.split(",").every((x) => +x >= 43 && +x <= 49))));
    assert.ok(r.some((s) => { const x = s.coins.split(",").map(Number); return x.length === 10 && x.slice(0, 5).every((v) => v < 42) && x.slice(5).every((v) => v > 50); }));
  }, view(3, "morning"));
  h.test("30 December: a tie far too long, too short, right; then a bow", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.bow === "1")));
    for (const len of ["19", "1", "5"]) assert.ok(r.some((s) => s.tie === len), len);
  }, view(4, "morning"));
  h.test("31 December, morning: an ear on the drum's skin", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.ear === "1" && s.drum === "1")));
    assert.ok(r.every((s) => s.lit === "0"));
  }, view(5, "morning"));
  h.test("1 January, morning: a book read to a small drum", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.book === "open" && s.toy === "1")));
    assert.ok(r.some((s) => s.parcels === "2"));
  }, view(6, "morning"));
});

describe("Kwanzaa: the feast and the narrow dashboard", { concurrency: 3 }, () => {
  h.test("31 December, night: drum, six candles, then the poem with its sheet", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.beat === "2.5")));
    assert.ok(r.some((s) => s.beat === "1" && s.note === "1" && s.drum === "1" && s.people.split(",").length === 7));
    assert.ok(r.some((s) => s.beat === "2" && s.sheet === "1" && s.people.includes("gf")));
    assert.ok(r.every((s) => s.lit === "6" && s.flames === "012345"));
  }, view(5, "night", { condition: "clear-night" }));
  h.test("27 degrees: the window open", async (p) => {
    const r = all(await seen(p, () => __rec.length > 20));
    assert.ok(r[0].wx.includes("hot"));
  }, view(5, "night", { condition: "clear-night", temperature: 27 }));
  h.test("no wide card: the two children carry fruit and corn along the bottom", async (p) => {
    const r = all(await seen(p, () => __rec.length > 20));
    assert.deepEqual([...new Set(r.map((s) => `${s.kw} ${s.who} ${s.carry}`))].sort(), ["walk bo fruit", "walk gi corn"]);
  }, view(1, "morning", {}, { query: { cols: "4", stack: "0" } }));
  h.test("cards of 230 px: the table, the grandfather and the girl", async (p) => {
    const r = all(await seen(p, () => __rec.some((s) => s.beat === "3")));
    assert.ok(r.every((s) => s.mode === "mid" && s.people.split(",").every((k) => k === "gf" || k === "gi")));
  }, view(0, "dusk", {}, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } }));
});
