// natal-pt on the mock dashboard: on the 22nd the tree with the bare stand at
// its foot, the grandmother setting a saucer of wheat and the child an
// orange; on the 23rd the mother at the stove; on the 24th by day the
// bolo-rei and the sweets carried to the table, from dusk the dish of cod and
// the cruet; on the 25th the presents under the tree (the child takes one),
// the roupa-velha at the stove, the roast; on the 26th the wrappings. Scrolling, dialogs, keep-clear and
// teardown: the conformance suites and the tree and sleigh families' own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "natal-pt";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The frames a stop picture shows (the table, the stove).
const stops = (p, id) => p.evaluate((id) => T.decor(id).flatMap((b) => [...b.querySelectorAll("[data-stop]")].map((e) => +e.dataset.frame)), id);
const stopIs = (p, id, f, timeout = 60000) => until(p, ([id, f]) => T.decor(id).some((b) => b.querySelector(`[data-stop][data-frame="${f}"]`)), [id, f], timeout);
// The frames of what stands at the foot of the tree, in order (the stand, then the boxes).
const ROW = () => T.decor("tree-under").flatMap((b) => [...b.querySelectorAll("[data-under]")].map((e) => {
  const m = /translateX\((-?[\d.]+)px\)/.exec(e.querySelector("img").style.transform);
  return Math.round(-(m ? +m[1] : 0) / parseFloat(e.style.width)) || 0;
}));
const row = (p) => p.evaluate(`(${ROW})()`);
const rowIs = (p, want, timeout = 60000) => until(p, `JSON.stringify((${ROW})()) === ${JSON.stringify(JSON.stringify(want))}`, null, timeout);
const holds = (p, name) => p.evaluate((s) => !!document.querySelector(s + ' img[data-look="prop"]'), actor(name));
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.phase]; });

describe("natal-pt", () => {
  h.test("22 Dec: the tree, the bare stand; the grandmother sets the wheat, the child an orange", async (p) => {
    await until(p, () => T.decor("tree").length === 1 && T.decor("tree-under").length === 1, null, 15000);
    assert.deepEqual(await row(p), [0], "the stand bare, no presents");
    await seen(p, actor("avo"));
    assert.ok(await holds(p, "avo"), "the saucer in her hands");
    await rowIs(p, [1]);
    await seen(p, actor("crianca"), 30000);
    await rowIs(p, [2]);
    assert.equal(await p.evaluate(() => T.decor("mesa").length + T.decor("fogao").length), 0, "no table or stove yet");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 2]);
  }, { mode: "window", cfg: cfg("lead", "sunny", "afternoon"), timeout: 120000 });

  h.test("23 Dec: the mother fries the sweets and carries a plate away", async (p) => {
    await until(p, () => T.decor("fogao").length === 1, null, 15000);
    assert.deepEqual(await stops(p, "fogao"), [0]);
    assert.deepEqual(await row(p), [2]);
    await seen(p, actor("mae"));
    await stopIs(p, "fogao", 1);
    await until(p, (s) => !!document.querySelector(s + ' img[data-look="prop"]'), actor("mae"), 15000);
  }, { mode: "window", cfg: cfg("lead:1", "cloudy", "morning"), timeout: 120000 });

  h.test("24 Dec by day: the bolo-rei and the sweets to the table, on a card of its own", async (p) => {
    await until(p, () => T.decor("mesa").length === 1 && T.decor("tree").length === 1, null, 15000);
    assert.deepEqual(await stops(p, "mesa"), [0]);
    await seen(p, actor("avo"));
    await stopIs(p, "mesa", 1);
    await stopIs(p, "mesa", 2);
    const cards = await p.evaluate(() => ["mesa", "tree", "tree-under"].map((id) => T.decor(id).map((b) => {
      const q = __rect(b), x = q.left + q.width / 2;
      return T.cards().findIndex((c) => x >= c.l && x <= c.r && Math.abs(q.bottom - c.t) < 16);
    })[0]));
    assert.ok(!cards.slice(1).includes(cards[0]), `the table not on the tree's card: ${cards}`);
  }, { mode: "window", cfg: cfg("day", "partlycloudy", "morning"), timeout: 120000 });

  h.test("24 Dec at night: the consoada, the dish of cod then the cruet; the dish under a lid in snow", async (p) => {
    await until(p, () => T.decor("mesa").length === 1, null, 15000);
    assert.deepEqual(await stops(p, "mesa"), [2]);
    await seen(p, actor("mae"));
    assert.ok(await holds(p, "mae"), "the dish in her hands");
    await stopIs(p, "mesa", 3);
    await seen(p, actor("pai"), 30000);
    await stopIs(p, "mesa", 4);
    assert.deepEqual(await ctxOf(p), ["day", 0, "night"]);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor^="sleigh"]')), false, "no sleigh");
  }, { mode: "window", cfg: cfg("day", "snowy", "night", { rising: false }), timeout: 120000 });

  h.test("25 Dec at dawn: three presents under the tree, the child takes one", async (p) => {
    await until(p, () => T.decor("tree-under").length === 1, null, 15000);
    assert.deepEqual(await row(p), [2, 0, 0, 0]);
    await seen(p, actor("crianca"));
    await rowIs(p, [2, 0, 0]);
    assert.ok(await holds(p, "crianca"), "the present in the child's hands");
    assert.deepEqual(await ctxOf(p), ["day", 1, "dawn"]);
  }, { mode: "window", cfg: cfg("day:1", "rainy", "dawn"), timeout: 120000 });

  h.test("25 Dec in the morning, in rain: the mother fries the roupa-velha; two presents left", async (p) => {
    await until(p, () => T.decor("fogao").length === 1 && T.decor("mesa").length === 1, null, 15000);
    assert.deepEqual(await stops(p, "fogao"), [2]);
    assert.deepEqual(await stops(p, "mesa"), [5]);
    assert.deepEqual(await row(p), [2, 0, 0]);
    await seen(p, actor("mae"));
    assert.deepEqual(await ctxOf(p), ["day", 1, "morning"]);
  }, { mode: "window", cfg: cfg("day:1", "rainy", "morning"), timeout: 120000 });

  h.test("25 Dec in the afternoon: the father carries the roast to the table", async (p) => {
    await until(p, () => T.decor("mesa").length === 1, null, 15000);
    assert.deepEqual(await stops(p, "mesa"), [5]);
    await seen(p, actor("pai"));
    await stopIs(p, "mesa", 6);
  }, { mode: "window", cfg: cfg("day:1", "sunny", "afternoon"), timeout: 120000 });

  h.test("26 Dec: the wrappings on the cards, the stand still up, the last sweets back to the table", async (p) => {
    await until(p, () => T.decor("tree-under").length === 1 && T.decor("gift-wraps").length >= 1, null, 15000);
    assert.deepEqual(await row(p), [2]);
    await seen(p, actor("avo"));
    await stopIs(p, "mesa", 2);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysFromDay]; }), ["after", 1]);
  }, { mode: "window", cfg: cfg("after", "foggy", "afternoon"), timeout: 120000 });

  h.test("on its real dates (24 Dec 2027 is the first day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-24" } } });
});
