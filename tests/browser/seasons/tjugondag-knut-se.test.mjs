// Tjugondag Knut on the mock dashboard: one check for each review link (the
// scenario's section 11). Scrolling, keep-clear and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "tjugondag-knut-se";
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const opt = (c, extra = {}) => ({ mode: "window", cfg: c, timeout: 300000, query: { demo: "home" }, ...extra });
const flag = (p, k, timeout = 120000) => until(p, (key) => sfTest.SHOW.run && sfTest.SHOW.run.js && sfTest.SHOW.run.js[key], k, timeout);
const scene = (p, name) => until(p, (n) => sfTest.SHOW.run && sfTest.SHOW.run.js && sfTest.SHOW.run.js.scene === n, name, 120000);
const COUNT = `((n) => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="' + n + '"]')].filter((e) => +getComputedStyle(e).opacity > 0.5).length)`;
const seen = (p, name, n = 1, timeout = 90000) => until(p, `${COUNT}(${JSON.stringify(name)}) >= ${n}`, null, timeout);
const count = (p, name) => p.evaluate(`${COUNT}(${JSON.stringify(name)})`);
const PEOPLE = ["father", "mother", "grandma", "girl", "boy", "lad", "lass"];
const people = async (p) => { let n = 0; for (const who of PEOPLE) n += await count(p, who); return n; };
// No fire, no mask, no umbrella.
const clean = async (p) => assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"], [data-tk*="fire"], [data-tk*="mask"]').length), 0);
const all = (p, s) => p.evaluate((sel) => document.querySelectorAll(sel).length, s);
const STARTS = `Object.values(sfTest.SHOW.run?.js?.D?.st?.n || {}).reduce((a, b) => a + b, 0)`;
const next = async (p) => { const was = await p.evaluate(STARTS); await until(p, `${STARTS} > ${was}`, null, 200000); };

const dusk = () => cfg("partlycloudy", "dusk", { rising: false });
const morning = () => cfg("sunny", "morning");
const afternoon = () => cfg("sunny", "afternoon", { rising: false });

describe("tjugondag-knut-se on the mock dashboard", () => {
  h.test("dusk: the bare spruce stuck in the door, four children pushing; then an empty room with the door open", async (p) => {
    await flag(p, "pushing");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.js.stuck), true);
    await seen(p, "spruce");
    for (const who of ["girl", "boy", "lad", "lass"]) await seen(p, who);
    assert.equal(await all(p, '[data-tk="door"][data-door="2"]'), 1);
    await flag(p, "empty");
    assert.equal(await people(p), 0);
    assert.equal(await count(p, "spruce"), 0);
    assert.equal(await all(p, '[data-tk="door"][data-door="2"]'), 1);
    assert.equal(await all(p, '#skyfolk-decor [data-tk="tree"]'), 0);
    await clean(p);
    await next(p);
  }, opt(dusk()));

  h.test("morning: a ring of seven round the dressed tree, three before and four behind; a man on one foot, a slipper on the floor", async (p) => {
    await flag(p, "joined");
    assert.equal(await people(p), 7);
    const z = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor]')].map((e) => e.style.zIndex));
    assert.equal(z.filter((v) => v === "3").length, 3);
    assert.equal(z.filter((v) => v === "1").length, 4);
    assert.ok(await all(p, '#skyfolk-decor [data-tk="sweet"]') >= 8);
    await flag(p, "hopping");
    assert.equal(await count(p, "slipper"), 1);
    await flag(p, "shod");
    await next(p);
  }, opt(morning()));

  h.test("afternoon: the girl lifts the boy; a girl on the father's shoulders with the star, the tree bare", async (p) => {
    await flag(p, "lifted");
    await seen(p, "boy");
    await seen(p, "girl");
    await flag(p, "starred");
    assert.equal(await all(p, '#skyfolk-decor [data-tk="sweet"], #skyfolk-decor [data-tk="bauble"], #skyfolk-decor [data-tk="star"]'), 0);
    assert.equal(await all(p, '#skyfolk-decor [data-tk="tree"][data-lit="0"]'), 1);
    await seen(p, "lass");
    await next(p);
  }, opt(afternoon()));

  h.test("dawn: the grandmother takes one sweet", async (p) => {
    await scene(p, "last-look");
    await flag(p, "took");
    await seen(p, "grandma");
    assert.equal(await all(p, '#skyfolk-decor [data-tk="sweet"]'), 7);
    await next(p);
  }, opt(cfg("sunny", "dawn", { rising: true })));

  h.test("night: the boy's arms out, a bauble on his finger; no tree", async (p) => {
    await flag(p, "hung");
    await seen(p, "boy");
    assert.equal(await all(p, '[data-tk="tree"]'), 0);
    await next(p);
  }, opt(cfg("clear-night", "night", { rising: false })));

  h.test("dusk in the snow: the second sequence has a half-white tree outside the window", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.js && sfTest.SHOW.run.js.scene === "swept", null, 280000);
    await until(p, () => !!document.querySelector('[data-tk="lain"][data-snow="1"]'), null, 90000);
    // (a whole sequence is played to its end by the dusk test)
  }, opt(cfg("snowy", "dusk", { rising: false, temperature: -3 })));

  h.test("storm: two push the door shut", async (p) => {
    await flag(p, "shoving");
    assert.ok(await all(p, "[data-twig]") >= 1);
    await next(p);
  }, opt(cfg("lightning-rainy", "dusk", { rising: false, temperature: 4 })));

  h.test("strong wind: needles blow in", async (p) => {
    await until(p, () => !!document.querySelector('[data-tk="blown"]'), null, 120000);
    await next(p);
  }, opt(cfg("windy", "dusk", { rising: false, temperature: 4 })));

  h.test("-5: breath only with the door open", async (p) => {
    await flag(p, "doorOpen");
    await until(p, () => !!document.querySelector('[data-frost]'), null, 30000);
    await flag(p, "looking");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.js.doorOpen), false);
    await next(p);
  }, opt(cfg("partlycloudy", "dusk", { rising: false, temperature: -5 })));

  h.test("a 240 px card: four in the ring", async (p) => {
    await flag(p, "joined");
    assert.equal(await people(p), 4);
    await next(p);
  }, opt(morning(), { viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } }));

  h.test("no wide card: the tree carried along the bottom, a chewing boy", async (p) => {
    await seen(p, "spruce");
    await seen(p, "boy");
    await seen(p, "father");
    await seen(p, "mother");
    assert.equal(await all(p, '#skyfolk-decor [data-tk="door"]'), 0);
    await next(p);
  }, opt(dusk(), { viewport: { width: 390, height: 844 }, query: { cols: 4, stack: "0" } }));
});
