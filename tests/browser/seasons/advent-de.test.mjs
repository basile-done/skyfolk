// Advent on the mock dashboard: the lighting of the candle, the calendar door,
// the evening at the table, the small hours, each weather's pane and the
// narrower cards. The room is one canvas that says what it shows; a recorder
// keeps its states. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "advent-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-12-05", temperature: 4, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(wx), ...o });
const sun = (date, o = {}) => view({ date, ...o });
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const c = document.querySelector("#skyfolk-decor canvas[data-av], #skyfolk-show canvas[data-av]");
    if (!c || !c.dataset.scene) return;
    __rec.push({ ...c.dataset, umbrella: !!document.querySelector('[data-look="umbrella"]') });
  }, 60);
});
const seen = async (p, fn, timeout = 60000) => { await until(p, fn, null, timeout); return p.evaluate(() => __rec); };
const start = async (p) => { await install(p); };

describe("Advent: the candle and the door", { concurrency: 4 }, () => {
  h.test("second Sunday, morning: the match to the second wick, two flames, two fingers, the day's door and its chocolate", async (p) => {
    await start(p);
    const r = await seen(p, () => __rec.some((s) => s.scene === "door" && s.choc === "1"), 90000);
    const touch = r.find((s) => s.match === "1t");
    assert.ok(touch && +touch.lit === 1 && +touch.flames === 1 && touch.kid === "kneel", "the match on the second wick beside one burning candle");
    assert.ok(r.every((s) => +s.flames <= 2), "never more flames than Sundays");
    assert.ok(r.some((s) => s.fingers === "2" && +s.lit === 2), "two fingers");
    assert.ok(r.some((s) => s.match === "0" && +s.lit === 2), "the match shaken out");
    assert.ok(r.filter((s) => s.scene === "door").some((s) => s.leaf === "2" && +s.open === 5 && s.choc === "1" && s.kid === "stand"), "the fifth door open, the chocolate taken");
    assert.ok(r.filter((s) => s.scene === "light").every((s) => +s.open === 4), "shut until the door is seen");
    assert.ok(r.every((s) => !s.umbrella));
  }, sun("2027-12-05"));
  h.test("a Sunday in November: a finger along shut doors, a shrug, nothing open", async (p) => {
    await start(p);
    const r = await seen(p, () => __rec.some((s) => s.shrug === "1"), 90000);
    assert.ok(r.every((s) => s.open === "0" && s.choc === "0"));
    assert.ok(r.some((s) => s.scene === "door" && s.hand));
  }, sun("2027-11-28"));
  h.test("third Sunday, afternoon: two flames and the third candle dark at first, though no earlier part was played", async (p) => {
    await start(p);
    const r = await seen(p, () => __rec.length > 20);
    assert.deepEqual([r[0].scene, r[0].lit, r[0].flames], ["light", "2", "2"]);
    assert.equal(r[0].open, "12", "from the afternoon the day's door stands open");
  }, sun("2027-12-12", { phase: "afternoon", rising: false }));
  h.test("third Sunday, dusk: after the lighting, watch with three flames from the start and the day's door open", async (p) => {
    await start(p);
    const r = await seen(p, () => __rec.some((s) => s.scene === "watch" && s.book === "1" && s.hand && s.paper === "1"), 90000);
    const w = r.filter((s) => s.scene === "watch");
    assert.ok(w.every((s) => s.lit === "3" && s.open === "12" && !s.match));
    assert.ok(w.some((s) => s.adult === "sit" && s.paper === "1"), "reading and drawing");
  }, sun("2027-12-12", { phase: "dusk", rising: false }));
  h.test("fourth Sunday, night, -12: four flames, two seated, frost, the child's hands at its chest", async (p) => {
    await start(p);
    const r = await seen(p, () => __rec.some((s) => s.scene === "watch" && s.book === "1" && s.hand), 90000);
    const w = r.filter((s) => s.scene === "watch").at(-1);
    assert.deepEqual([w.lit, w.adult, w.kid, w.match, w.paper], ["4", "sit", "kneel", "", "0"]);
    assert.ok(w.wx.includes("frost"));
    assert.ok(+w.hand.split(",")[1] >= 28, "at the chest");
  }, sun("2027-12-19", { phase: "night", rising: false, condition: "clear-night", temperature: -12 }));
  h.test("third Sunday, small hours: a dark room and no flame", async (p) => {
    await start(p);
    const r = await seen(p, () => __rec.length > 30);
    assert.ok(r.every((s) => s.scene === "quiet" && s.flames === "0" && s.lit === "0" && s.dark === "1" && !s.kid && !s.adult));
  }, sun("2027-12-12", { phase: "night", rising: true, condition: "clear-night" }));
});

describe("Advent: the window", { concurrency: 4 }, () => {
  for (const [label, o, has, hasNot] of [
    ["snow at dawn", { phase: "dawn", condition: "snowy", temperature: -2 }, ["snow"], ["ajar", "rain"]],
    ["rain, though mild", { condition: "rainy", temperature: 16 }, ["rain"], ["ajar"]],
    ["storm", { condition: "lightning-rainy" }, ["storm", "rain"], ["ajar"]],
    ["fog", { condition: "fog" }, ["fog"], ["ajar", "rain"]],
    ["20 degrees", { phase: "afternoon", rising: false, temperature: 20 }, ["ajar"], ["rain", "snow"]],
  ]) h.test(`${label}: the pane, no umbrella, the flames as ever`, async (p) => {
    await start(p);
    const r = await seen(p, () => __rec.length > 20);
    for (const w of has) assert.ok(r[0].wx.split(" ").includes(w), `${w}: ${r[0].wx}`);
    for (const w of hasNot) assert.ok(!r[0].wx.split(" ").includes(w), `no ${w}`);
    assert.ok(r.every((s) => !s.umbrella && +s.flames <= +s.n));
  }, sun("2027-12-12", o));
});

describe("Advent: narrower cards", { concurrency: 2 }, () => {
  h.test("no wide card: the table at the bottom of the screen, a grown-up alone lighting the second candle, then reading", async (p) => {
    await start(p);
    const r = await seen(p, () => __rec.some((s) => s.book === "1"), 90000);
    assert.ok(r.every((s) => s.mode === "narrow" && !s.kid && s.scene !== "door"));
    assert.ok(r.some((s) => s.match === "1t" && s.lit === "1"));
    const box = await p.evaluate(() => { const r = document.querySelector("#skyfolk-show canvas[data-av]").getBoundingClientRect(); return [Math.round(r.bottom), innerHeight]; });
    assert.equal(box[0], box[1]);
  }, view({}, { query: { cols: "4", stack: "0" } }));
  h.test("cards of 170 to 240 px: no calendar, watch in the morning instead of the door", async (p) => {
    await start(p);
    const r = await seen(p, () => __rec.some((s) => s.scene === "watch"), 90000);
    assert.ok(r.every((s) => s.mode === "mid" && s.scene !== "door"));
    const [w, c] = await p.evaluate(() => { const c = document.querySelector("#skyfolk-decor canvas[data-av]").getBoundingClientRect(); return [c.width, c.left]; });
    assert.ok(w <= 170 && c >= 0);
  }, view({}, { query: { cols: "2", stack: "0" } }));
});

describe("Advent: stopped halfway", () => {
  h.test("the tab hidden while the match is carried: no error, nothing left", async (p) => {
    await start(p);
    await seen(p, () => __rec.some((s) => s.match));
    await p.evaluate(() => T.hide(true));
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => document.querySelectorAll("canvas[data-av]").length), 0);
    assert.deepEqual(p.errs, []);
  }, view({}));
});
