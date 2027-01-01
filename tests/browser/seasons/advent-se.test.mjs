// Advent in Sweden on the mock dashboard: each review line. The room is one
// canvas that says what it shows; a recorder keeps its states. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "advent-se";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-12-05", temperature: -1, condition: "partlycloudy", phase: "dusk", rising: false, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(wx), ...o });
const night = { phase: "night", condition: "clear-night" };
const morning = (date) => ({ date, phase: "morning", condition: "sunny", rising: true });
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const c = document.querySelector("#skyfolk-decor canvas[data-as], #skyfolk-show canvas[data-as]");
    if (c) __rec.push({ ...c.dataset, umbrella: !!document.querySelector('[data-look="umbrella"]') });
  }, 60);
});
// wait for a recorded state, then give the whole record
const seen = async (p, fn, timeout = 90000) => { await until(p, fn, null, timeout); return p.evaluate(() => __rec); };
// the next sequence starts: the room's clock goes back, or a new walker appears
const next = async (p) => {
  if (await p.evaluate(() => __rec.at(-1).as === "walk")) {
    await p.evaluate(() => { document.querySelector("#skyfolk-show canvas[data-as]").dataset.first = "1"; });
    await until(p, () => !!document.querySelector("#skyfolk-show canvas[data-as]:not([data-first])"), null, 120000);
  } else await until(p, () => __rec.some((s, i) => i && +s.t < +__rec[i - 1].t), null, 90000);
};
const scene = (name, wx, fn, check, o = {}, timeout) => h.test(name, async (p) => {
  await install(p);
  const r = await seen(p, fn, timeout);
  assert.ok(r.every((s) => !s.umbrella), "no umbrella");
  await check(r, p);
  await next(p);
  assert.deepEqual(p.errs, []);
}, view(wx, o));

describe("Advent in Sweden: the candles", { concurrency: 4 }, () => {
  scene("second Sunday, dusk: a match lights two of four under a lit star; her finger goes to the third while he shakes his head", {},
    () => __rec.some((s) => s.shake === "1" && s.finger === "3"), (r) => {
      assert.equal(r[0].lit, "0");
      assert.ok(r.some((s) => s.lit === "2" && s.match === "1" && s.star === "lit" && s.scene === "light"));
      assert.ok(r.every((s) => +s.lit <= 2));
    });
  scene("first Sunday, dusk, second sequence: evening with one flame", { date: "2027-11-28" },
    () => __rec.some((s) => s.scene === "evening"), (r) => {
      const e = r.find((s) => s.scene === "evening");
      assert.deepEqual([e.n, e.lit], ["1", "1"]);
    });
  scene("fourth Sunday, night: four flames, the guest has a biscuit", { date: "2027-12-19", ...night },
    () => __rec.some((s) => s.scene === "evening" && +s.t > 17000), (r) => {
      assert.ok(r.every((s) => s.lit === "4" && s.guest === "1"));
      assert.ok(r.some((s) => s.heart === "1" && +s.t > 14000), "the guest's heart");
    });
  h.test("second Sunday, night, third sequence: a snuffer on a flame, a wisp", async (p) => {
    await install(p);
    // two evenings fill the first window of a minute; the third sequence opens the next
    await until(p, () => __rec.length && !document.querySelector("canvas[data-as]"), null, 100000);
    await p.evaluate(() => { window.__rec.length = 0; wb.playSeasonal("advent-se:day"); });
    const r = await seen(p, () => __rec.some((s) => s.scene === "snuff" && s.snuffer === "1" && +s.wisp > 0 && s.lit === "1"), 60000);
    assert.equal(r.find((s) => s.scene === "snuff").lit, "2");
    await next(p);
    assert.deepEqual(p.errs, []);
  }, view(night, { timeout: 180000 }));
  scene("second Sunday, small hours: the cat walks past the four candles", { ...night, rising: true },
    () => __rec.some((s) => s.cat === "lie"), (r) => {
      assert.ok(r.every((s) => s.scene === "dark" && s.lit === "0" && s.people === "0" && s.star === "lit"));
      assert.ok(r.some((s) => s.cat === "walk"));
    });
});

describe("Advent in Sweden: the day", { concurrency: 4 }, () => {
  scene("third Sunday, morning: eleven doors open, a finger at the twelfth, which opens", morning("2027-12-12"),
    () => __rec.some((s) => s.open === "12" && s.finger === "13"), (r) => {
      assert.equal(r[0].open, "11");
      assert.ok(r.some((s) => s.finger === "12" && s.stool === "1"));
    });
  scene("first Sunday, morning: every door shut, a sigh on the stool", morning("2027-11-28"),
    () => __rec.some((s) => s.sigh === "1" && s.stool === "1"), (r) => assert.ok(r.every((s) => s.open === "0")));
  scene("second Sunday, afternoon: a tower of biscuits, the lowest taken out", { phase: "afternoon" },
    () => __rec.some((s) => s.tower === "4" && s.taken === "1"), (r) => {
      assert.ok(r.some((s) => s.tower === "5" && s.taken === "0"));
      assert.ok(r.every((s) => s.scene === "fika" && s.lit === "0" && s.star === "pale"));
    });
});

describe("Advent in Sweden: the window", { concurrency: 4 }, () => {
  for (const [name, wx, words, check] of [
    ["rain: drops on the pane", { condition: "rainy", temperature: 4 }, ["rain"]],
    ["snow at -5: frost and a white sill", { condition: "snowy", temperature: -5 }, ["snow", "freezing"]],
    ["fog in the afternoon: the star lit by day", { condition: "fog", phase: "afternoon", temperature: 4 }, ["fog"], (s) => s.star === "lit"],
    ["27 degrees: the window open, the cat stretched out", { condition: "sunny", phase: "afternoon", temperature: 27 }, ["hot"], (s) => s.cat === "stretch"],
  ]) scene(name, wx, () => __rec.some((s) => +s.t > 3000), (r) => {
    const last = r.at(-1);
    for (const w of words) assert.ok(last.wx.split(" ").includes(w), `${w}: ${last.wx}`);
    if (check) assert.ok(check(last), JSON.stringify(last));
  });
});

describe("Advent in Sweden: narrower dashboards", { concurrency: 2 }, () => {
  scene("cards of 230 px: the window, the candles, the father and the child", {},
    () => __rec.some((s) => +s.lit === 2), (r) => assert.ok(r.every((s) => s.mode === "mid" && s.people === "2" && s.guest === "0")),
    { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" }, timeout: 180000 });
  scene("no wide card: a carried star and two fingers along the bottom of the screen", {},
    () => __rec.some((s) => s.as === "walk"), async (r, p) => {
      assert.deepEqual([r[0].fingers, r[0].star], ["2", "lit"]);
      const box = () => p.evaluate(() => { const b = document.querySelector("#skyfolk-show canvas[data-as]").getBoundingClientRect(); return [b.left, Math.round(b.bottom), innerHeight]; });
      const a = await box();
      assert.equal(a[1], a[2], "on the bottom edge");
      await until(p, (x) => document.querySelector("#skyfolk-show canvas[data-as]").getBoundingClientRect().left > x + 40, a[0], 30000);
    }, { query: { cols: "4", stack: "0" }, timeout: 200000 });
});

describe("Advent in Sweden: stopped halfway", () => {
  for (const [name, o] of [["on a card", {}], ["along the bottom", { query: { cols: "4", stack: "0" } }]]) h.test(`the tab hidden ${name}: no error, nothing left`, async (p) => {
    await install(p);
    await seen(p, () => __rec.length > 20);
    await p.evaluate(() => T.hide(true));
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => document.querySelectorAll("canvas[data-as]").length), 0);
    assert.deepEqual(p.errs, []);
  }, view({}, o));
});
