// noel-fr on the mock dashboard: on the 22nd the tree and the Advent
// calendar, the crib at the foot of the tree (its manger empty until after
// midnight on the 24th), the child opening the day's window; on the 24th by day the last
// window and the table laid; from dusk on the 24th the parent bringing the
// bûche to the table and the child lining up the shoes at the foot of the
// tree; in the night Père Noël filling the shoes (no sleigh), and nothing
// filled when a scroll hops him out first; on the 25th the full shoes, the
// wrappings and the child taking a present; on the 26th the grandmother's
// present. Scrolling, dialogs, keep-clear and teardown: the conformance
// suites and the tree and sleigh families' own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "noel-fr";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The frames a stop picture shows (the calendar, the table).
const stops = (p, id) => p.evaluate((id) => T.decor(id).flatMap((b) => [...b.querySelectorAll("[data-stop]")].map((e) => +e.dataset.frame)), id);
// The frames of what stands at the foot of the tree, in order (read in the page).
const ROW = () => T.decor("tree-under").flatMap((b) => [...b.querySelectorAll("[data-under]")].map((e) => {
  const m = /translateX\((-?[\d.]+)px\)/.exec(e.querySelector("img").style.transform);
  return Math.round(-(m ? +m[1] : 0) / parseFloat(e.style.width)) || 0;
}));
const row = (p) => p.evaluate(`(${ROW})()`);
const rowIs = (p, want, timeout = 60000) => until(p, `JSON.stringify((${ROW})()) === ${JSON.stringify(JSON.stringify(want))}`, null, timeout);
const holds = (p, name) => p.evaluate((s) => !!document.querySelector(s + ' img[data-look="prop"]'), actor(name));
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.phase]; });

describe("noel-fr", () => {
  h.test("22 Dec: the tree, the calendar at 21 open doors; the child opens the 22nd", async (p) => {
    await until(p, () => T.decor("tree").length === 1 && T.decor("calendar").length === 1, null, 15000);
    assert.deepEqual(await stops(p, "calendar"), [0]);
    await seen(p, actor("kid"));
    await until(p, () => T.decor("calendar").some((b) => b.querySelector('[data-frame="1"]')), null, 60000);
    assert.deepEqual(await row(p), [0, 0, 0, 0], "the crib, its manger empty; no shoes yet: three clear places");
    assert.equal(await p.evaluate(() => T.decor("table").length), 0);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 2]);
  }, { mode: "window", cfg: cfg("lead", "sunny", "afternoon"), timeout: 90000 });

  h.test("24 Dec by day: the last window, the table laid", async (p) => {
    await until(p, () => T.decor("calendar").length === 1 && T.decor("table").length === 1, null, 15000);
    assert.deepEqual(await stops(p, "table"), [0]);
    assert.deepEqual(await stops(p, "calendar"), [2]);
    await seen(p, actor("kid"));
    await until(p, () => T.decor("calendar").some((b) => b.querySelector('[data-frame="3"]')), null, 60000);
    const cards = await p.evaluate(() => ["table", "calendar", "tree", "tree-under"].map((id) => T.decor(id).map((b) => {
      const q = __rect(b), x = q.left + q.width / 2;
      return T.cards().findIndex((c) => x >= c.l && x <= c.r && Math.abs(q.bottom - c.t) < 16);
    })[0]));
    assert.equal(new Set(cards.slice(0, 2)).size, 2, `the table and the calendar on cards of their own: ${cards}`);
    assert.ok(!cards.slice(2).includes(cards[0]) && !cards.slice(2).includes(cards[1]), `not on the tree's or the row's card: ${cards}`);
  }, { mode: "window", cfg: cfg("day", "cloudy", "morning"), timeout: 90000 });

  h.test("24 Dec at dusk: the parent carries the bûche to the table, the child lines up the shoes at the foot of the tree", async (p) => {
    await until(p, () => T.decor("table").length === 1 && T.decor("tree-under").length === 1, null, 15000);
    assert.deepEqual(await stops(p, "table"), [0], "laid");
    await seen(p, actor("parent"));
    assert.ok(await holds(p, "parent"), "the bûche in the parent's hands");
    await until(p, () => T.decor("table").some((b) => b.querySelector('[data-frame="1"]')), null, 60000);
    await seen(p, actor("kid"), 30000);
    await rowIs(p, [0, 1, 1, 1]);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="pere-noel"]')), false, "not yet");
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk"), timeout: 120000 });

  h.test("the night of the 24th: Père Noël walks to the shoes and fills them, two boxes beside; no sleigh", async (p) => {
    await until(p, () => T.decor("tree-under").length === 1 && T.decor("table").length === 1, null, 15000);
    assert.deepEqual(await row(p), [1, 1, 1, 1], "after midnight the infant in the manger; the shoes lined up, empty");
    assert.deepEqual(await stops(p, "table"), [1], "the bûche on the table");
    await seen(p, actor("pere-noel"));
    await rowIs(p, [1, 2, 2, 2, 0, 0]);
    assert.deepEqual(await ctxOf(p), ["day", 1, "night"]);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor^="sleigh"]')), false, "no sleigh");
  }, { mode: "window", cfg: cfg("day:1", "snowy", "night", { rising: true }), timeout: 120000 });

  h.test("a scroll hops Père Noël out before he reaches the shoes: nothing is filled", async (p) => {
    await until(p, (s) => { const a = document.querySelector(s); return a && +getComputedStyle(a).opacity > 0.9 && __rect(a).top > 60; }, actor("pere-noel"), 60000);
    const r = await p.evaluate(async (s) => {
      const a = document.querySelector(s), shoes = () => T.decor("tree-under").flatMap((b) => [...b.querySelectorAll("[data-under]")]).length;
      if (shoes() > 4) return { early: true };
      await T.scrollBy(120);
      await T.until(() => !a.isConnected, 3000);
      let most = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 3000) { most = Math.max(most, shoes()); await T.sleep(50); }
      return { most };
    }, actor("pere-noel"));
    assert.ok(!r.early, "the scroll came after he had filled the shoes: nothing was checked");
    assert.ok(r.most <= 4, `the crib and the shoes alone (${r.most})`);
  }, { mode: "window", cfg: cfg("day:1", "clear-night", "night", { rising: true }), timeout: 120000 });

  h.test("the 25th: the shoes full, two boxes beside, the wrappings on the cards; the child takes a present", async (p) => {
    await until(p, () => T.decor("tree-under").length === 1 && T.decor("gift-wraps").length >= 1, null, 15000);
    assert.deepEqual(await row(p), [1, 2, 2, 2, 0, 0]);
    await seen(p, actor("kid"));
    await rowIs(p, [1, 2, 2, 2, 0]);
    assert.ok(await holds(p, "kid"), "the present in the child's hands");
    assert.equal(await p.evaluate(() => T.decor("table").length), 0);
    assert.deepEqual(await ctxOf(p), ["day", 1, "morning"]);
  }, { mode: "window", cfg: cfg("day:1", "rainy", "morning"), timeout: 90000 });

  h.test("the 26th: the grandmother brings a present for the wider family and sets it under the tree", async (p) => {
    await until(p, () => T.decor("tree-under").length === 1, null, 15000);
    assert.deepEqual(await row(p), [1, 0, 0], "the crib, two presents, the shoes put away");
    await seen(p, actor("granny"));
    assert.ok(await holds(p, "granny"));
    await rowIs(p, [1, 0, 0, 0]);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysFromDay]; }), ["after", 1]);
  }, { mode: "window", cfg: cfg("after", "foggy", "afternoon"), timeout: 90000 });

  h.test("on its real dates (24 Dec 2026 is the first day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-24" } } });
});
