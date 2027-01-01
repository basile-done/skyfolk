// Jul on the mock dashboard: one check for each review link (the scenario's
// section 11). Scrolling, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "jul-se";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
// The mock home dashboard: its cards are wide enough for the whole family.
const opt = (c, extra = {}) => ({ mode: "window", cfg: c, timeout: 300000, query: { demo: "home" }, ...extra });
const scene = (p, name) => until(p, (n) => sfTest.SHOW.run && sfTest.SHOW.run.js && sfTest.SHOW.run.js.scene === n, name, 90000);
const flag = (p, k, timeout = 90000) => until(p, (key) => sfTest.SHOW.run && sfTest.SHOW.run.js && sfTest.SHOW.run.js[key], k, timeout);
// Actors of a name seen (opacity 0.5 or more).
const COUNT = `((n) => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="' + n + '"]')].filter((e) => +getComputedStyle(e).opacity > 0.5).length)`;
const seen = (p, name, n = 1, timeout = 90000) => until(p, `${COUNT}(${JSON.stringify(name)}) >= ${n}`, null, timeout);
const count = (p, name) => p.evaluate(`${COUNT}(${JSON.stringify(name)})`);
// The next sequence starts (the one checked ran to its end without breaking).
const STARTS = `Object.values(sfTest.SHOW.run?.js?.D?.st?.n || {}).reduce((a, b) => a + b, 0)`;
const next = async (p) => { const was = await p.evaluate(STARTS); await until(p, `${STARTS} > ${was}`, null, 200000); };
const door = () => +document.querySelector('#skyfolk-decor [data-js="door"]')?.dataset.frame;

const afternoon = () => cfg("day", "sunny", "afternoon");

describe("jul-se on the mock dashboard", () => {
  h.test("24 Dec afternoon: the jultomte in the open door with cap, beard and sack; no father; no umbrella, no screen", async (p) => {
    await scene(p, "tomte");
    await seen(p, "jultomte");
    await until(p, door, null, 90000);
    assert.equal(await count(p, "father"), 0);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="jultomte"] [data-look="sack"]')), "the sack on his shoulder");
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    await next(p);
  }, opt(afternoon()));

  h.test("24 Dec afternoon: the girl sees the slippers; then the father is back and the boy tells him", async (p) => {
    await until(p, () => !!document.querySelector('#skyfolk-show [data-js="knock"]'), null, 90000);
    await flag(p, "sees");
    await seen(p, "girl");
    await seen(p, "jultomte");
    await flag(p, "breathless");
    await until(p, `${COUNT}("father") >= 1 && ${COUNT}("boy") >= 1 && ${COUNT}("jultomte") === 0`, null, 90000);
    await next(p);
  }, opt(afternoon()));

  h.test("23 Dec morning: the spruce sticks in the open door", async (p) => {
    await scene(p, "fetch");
    await flag(p, "stuck");
    await seen(p, "spruce");
    assert.ok(await p.evaluate(door) >= 2, "the door open");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.js.tree == null), true, "no tree yet");
    await next(p);
  }, opt(cfg("lead", "sunny", "morning")));

  h.test("23 Dec dusk: baubles bend one branch; a girl on the father's shoulders with the star", async (p) => {
    await scene(p, "dress");
    await until(p, () => +document.querySelector('[data-js="branch"]')?.dataset.frame === 4, null, 90000);
    await until(p, () => sfTest.SHOW.run.js.D && sfTest.SHOW.run.js.D.st.star, null, 90000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.js.tree.data.stage), 3);
    await next(p);
  }, opt(cfg("lead", "sunny", "dusk")));

  h.test("23 Dec night: the boy carries in the straw goat and leaves it by the tree", async (p) => {
    await scene(p, "goat");
    await seen(p, "boy");
    await seen(p, "strawGoat");
    await until(p, () => !!document.querySelector('#skyfolk-decor [data-js="goat"]'), null, 90000);
    await next(p);
  }, opt(cfg("lead", "clear-night", "night", { rising: false })));

  h.test("24 Dec morning: a biscuit on a fork over the black pot, then the sausages in a row", async (p) => {
    await scene(p, "dip");
    await seen(p, "pot");
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="boy"] img.st[src]') && sfTest.SHOW.run && sfTest.SHOW.run.js.dipped, null, 90000);
    await flag(p, "lined", 140000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.js.lined), 4);
    await seen(p, "table");
    await next(p);
  }, opt(cfg("day", "sunny", "morning"), { timeout: 300000 }));

  h.test("24 Dec night: the bowl on the step, an eye at the door's crack", async (p) => {
    await flag(p, "eye");
    assert.equal(await p.evaluate(door), 4);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-js="bowl"][data-bowl="full"]')));
    await next(p);
  }, opt(cfg("day", "clear-night", "night", { rising: false })));

  h.test("25 Dec small hours: an empty bowl, a boy in a night shirt", async (p) => {
    await scene(p, "bowl");
    await until(p, () => !!document.querySelector('[data-js="bowl"][data-bowl="empty"]'), null, 90000);
    await seen(p, "boy");
    assert.equal(await p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="boy"]').dataset.outfit), "shirt");
    await next(p);
  }, opt(cfg("day:1", "clear-night", "night", { rising: true })));

  h.test("25 Dec dawn: a lit church and three people, one with a lantern", async (p) => {
    await scene(p, "julotta");
    await until(p, () => !!document.querySelector('#skyfolk-decor [data-js="church"]'), null, 90000);
    for (const who of ["grandma", "old", "young"]) await seen(p, who);
    await next(p);
  }, opt(cfg("day:1", "sunny", "dawn")));

  h.test("26 Dec morning: a handshake at the door", async (p) => {
    await flag(p, "shaking");
    await seen(p, "old");
    await seen(p, "father");
    await next(p);
  }, opt(cfg("day:2", "sunny", "morning")));

  h.test("snow, -6: snow on the jultomte and frost on the panes, none on the family", async (p) => {
    await until(p, () => !!document.querySelector('[data-frost]'), null, 90000);
    await seen(p, "jultomte");
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="jultomte"] [data-look="snow"]')));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="girl"] [data-look="snow"]').length), 0);
    await next(p);
  }, opt(cfg("day", "snowy", "afternoon", { temperature: -6 })));

  h.test("rain: drips from the beard, no umbrella", async (p) => {
    await until(p, () => !!document.querySelector('#skyfolk-show [data-js="drip"]'), null, 90000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look="umbrella"]').length), 0);
    await next(p);
  }, opt(cfg("day", "rainy", "afternoon")));

  h.test("storm: the mother holds the door, a branch lashes behind the panes", async (p) => {
    await until(p, () => !!document.querySelector("[data-twig]"), null, 90000);
    await seen(p, "jultomte");
    assert.equal(await count(p, "mother"), 1);
    await next(p);
  }, opt(cfg("day", "lightning-rainy", "afternoon")));

  h.test("a narrow card: tree, door, the jultomte and one child", async (p) => {
    await seen(p, "jultomte");
    await seen(p, "girl");
    assert.equal(await count(p, "boy"), 0);
    assert.equal(await count(p, "mother"), 0);
    await next(p);
  }, opt(afternoon(), { viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } }));

  h.test("no card: the jultomte and two children along the bottom", async (p) => {
    await seen(p, "jultomte");
    await seen(p, "girl");
    await seen(p, "boy");
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="house"] [data-js="door"]').length), 0);
    await next(p);
  }, opt(afternoon(), { viewport: { width: 390, height: 844 }, query: { cols: 4, stack: "0" } }));
});
