// nyar-se on the mock dashboard: the review links of the show, one test each:
// the glasses raised, the burst and the bell, the streamer, the bow tie, the
// balcony, the last glass, the sweeping, the pizza, the weathers, the small
// card and the screen without a wide card.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "nyar-se";
const PHONE = { width: 390, height: 844 };
const cfg = (day, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, breaks: true, play_minutes: 3, preview: { condition: "clear-night", phase, rising: true, temperature: 2, ...o } });
const small = (o) => ({ mode: "window", viewport: PHONE, cfg: cfg(1, "night", o), timeout: 150000 });
// The people in the house: who is on and in which pose.
const house = (p) => p.evaluate(() => [...(T.decor("house")[0]?.querySelectorAll('[data-ny="who"]') || [])].map((e) => ({ who: e.dataset.who, on: e.dataset.on === "1", pose: e.dataset.pose, streamer: e.querySelector('[data-ny="curl"]').style.display !== "none" })));
const allIn = (p, pose, n, timeout = 60000) => until(p, ([pose, n]) => { const on = [...(T.decor("house")[0]?.querySelectorAll('[data-ny="who"][data-on="1"]') || [])]; return on.length === n && on.every((e) => new RegExp(pose).test(e.dataset.pose)); }, [pose, n], timeout);
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// The frame an actor shows (its sheet moved left by frames of its width).
const frameOf = (name) => `(() => { const e = document.querySelector('${actor(name)}'), i = e && e.querySelector("img.st"); return i ? Math.round(-new DOMMatrix(getComputedStyle(i).transform).m41 / e.offsetWidth) : -1; })()`;
const frameIs = (p, name, f, timeout = 60000) => p.waitForFunction(`${frameOf(name)} === ${f}`, null, { timeout, polling: 100 });
const fw = (p, kind, timeout = 60000) => until(p, (k) => document.querySelector(`#skyfolk-show [data-fw="${k}"]`), kind, timeout);
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
const no = async (p) => assert.equal(await count(p, '[data-look="umbrella"]'), 0, "no umbrella");

describe("nyar-se", () => {
  h.test("four glasses raised on the balcony, then one burst, faces up and the bell; a streamer on a head", async (p) => {
    await allIn(p, "^raise$", 4);
    await until(p, () => document.querySelector('[data-ny="bell"][data-ny-ringing]'), null, 20000);
    await fw(p, "spark");
    await allIn(p, "^skyHold$", 4);
    await until(p, () => [...(T.decor("house")[0]?.querySelectorAll('[data-ny="curl"]') || [])].some((e) => e.style.display !== "none"), null, 40000);
    assert.equal((await house(p)).find((x) => x.streamer).who, "round");
    assert.equal(await count(p, '#skyfolk-decor [data-ny-tie]'), 1, "the tied bow tie stays on");
    // the second sequence: the others go in and one man lifts his glass
    await until(p, () => { const on = [...(T.decor("house")[0]?.querySelectorAll('[data-ny="who"][data-on="1"]') || [])]; return on.length === 1 && on[0].dataset.who === "round" && on[0].dataset.pose === "raiseUp"; }, null, 90000);
    await no(p);
  }, small({}));

  h.test("31 Dec at dusk: the host ties the bow tie with his two hands", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("host"), 40000);
    await p.waitForFunction(`${frameOf("host")} >= 0`, null, { timeout: 20000 });
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="round"] [data-look="tied"]'), null, 60000);
  }, { mode: "window", viewport: PHONE, cfg: cfg(0, "dusk", { rising: false }), timeout: 150000 });

  h.test("31 Dec at night, the second sequence: four close together on the balcony, elbows in", async (p) => {
    await allIn(p, "tuck|count", 4, 110000);
    // at the end they go in one after another, the round man last, no breath left behind
    const left = (n) => until(p, (n) => T.decor("house")[0]?.querySelectorAll('[data-ny="who"][data-on="1"]').length === n, n, 40000);
    for (const n of [3, 2, 1]) await left(n);
    assert.deepEqual((await house(p)).filter((x) => x.on).map((x) => x.who), ["round"]);
    await left(0);
    assert.equal(await count(p, "#skyfolk-show [data-ny-breath]"), 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg(0, "night", { rising: false }), timeout: 170000 });

  h.test("1 Jan in the morning: a broom, paper and a gold streamer on a cap", async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show [data-ny-gold]"), null, 30000);
    assert.ok(await until(p, () => T.decor("paper").length > 0, null, 10000));
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="old"][data-ny-gold]'), null, 60000);
  }, { mode: "window", viewport: PHONE, cfg: cfg(1, "morning", { condition: "sunny", rising: true }), timeout: 150000 });

  h.test("1 Jan in the afternoon: the box, the lid, two noses over it", async (p) => {
    await frameIs(p, "bob", 6);
    assert.equal(await count(p, '[data-ny="who"][data-on="1"]'), 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg(1, "afternoon", { condition: "sunny", rising: false }), timeout: 150000 });

  h.test("rain: hoods, no umbrella", async (p) => {
    await allIn(p, "cover|count", 4);
    await no(p);
  }, small({ condition: "rainy" }));

  h.test("storm: hands on the rail, glasses still raised, no fireworks", async (p) => {
    await allIn(p, "^raiseRail$", 4);
    await allIn(p, "^skyRail$", 4);
    assert.equal(await count(p, "#skyfolk-show [data-fw]"), 0);
    await no(p);
  }, small({ condition: "lightning-rainy" }));

  h.test("fog: soft discs in place of bursts", async (p) => {
    await fw(p, "glow");
    assert.equal(await count(p, '#skyfolk-show [data-fw="spark"]'), 0);
  }, small({ condition: "fog" }));

  h.test("snow at -8: snow on the rail and hoods, breath", async (p) => {
    await allIn(p, ".", 4);
    assert.ok(await count(p, "#skyfolk-decor [data-ny=\"cap\"]") === 4);
    await until(p, () => document.querySelector("#skyfolk-show [data-ny-breath]"), null, 20000);
  }, small({ condition: "snowy", temperature: -8 }));

  h.test("a card about 230 px wide: three on the balcony", async (p) => {
    await allIn(p, "^raise", 3);
    assert.equal((await house(p)).length, 3);
  }, { mode: "window", viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" }, cfg: cfg(1, "night"), timeout: 150000 });

  h.test("no wide card: a row along the bottom with raised glasses", async (p) => {
    await frameIs(p, "host", await p.evaluate(() => sfTest.season("nyar-se").internals.NY_F.raise));
    assert.equal(await count(p, '#skyfolk-decor [data-sf-decor="house"]'), 0);
    assert.equal(await count(p, '#skyfolk-show [data-sf-actor]'), 4);
  }, { mode: "window", viewport: PHONE, query: { cols: 4, stack: "0" }, cfg: cfg(1, "night"), timeout: 150000 });
});
