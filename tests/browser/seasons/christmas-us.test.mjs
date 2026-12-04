// christmas-us on the mock dashboard: on the 23rd the cakes, the tree and the
// house lights (unlit by day, lit at dusk) with the parent and the child; on
// the 24th by day the plate by the tree and the child hanging stockings at
// the fireplaces; on the Eve's night Santa filling them, the plate eaten,
// the sleigh fixed to the screen; on the 25th the full stockings, the
// tricycle and the wagon by the tree, and a child riding or pulling one.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites and
// the tree and sleigh families' own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "christmas-us";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The frames shown by the lights' tiles, the fireplaces, what stands by the tree.
const lit = (p) => p.evaluate(() => T.decor("house-lights").map((b) => /translateX\(-/.test(b.querySelector("img").style.transform)));
const stops = (p) => p.evaluate(() => T.decor("stockings").flatMap((b) => [...b.querySelectorAll("[data-stop]")].map((e) => +e.dataset.frame)));
// The cards (by index) a decoration's boxes stand on.
const cardsOf = (p, id) => p.evaluate((id) => T.decor(id).map((b) => {
  const q = __rect(b), x = q.left + q.width / 2;
  return T.cards().findIndex((c) => x >= c.l && x <= c.r && Math.abs(q.bottom - c.t) < 16);
}), id);
// No fireplace on the card of what stands by the tree, nor on the tree's.
async function apart(p) {
  const st = await cardsOf(p, "stockings"), keep = [...(await cardsOf(p, "tree-under")), ...(await cardsOf(p, "tree"))].filter((i) => i >= 0);
  assert.ok(!st.some((i) => i >= 0 && keep.includes(i)), `fireplaces on cards ${st}, the tree and the presents on ${keep}`);
}
const under = (p) => p.evaluate(() => T.decor("tree-under").flatMap((b) => [...b.querySelectorAll("[data-under]")].map((e) => e.querySelector("img").getAttribute("width") + ":" + (e.querySelector("img").style.transform || ""))));

describe("christmas-us", () => {
  h.test("23 Dec by day: the tree, the cakes, the lights strung but unlit; the parent with the cake tin, the child with the bowl", async (p) => {
    await until(p, () => T.decor("tree").length === 1 && T.decor("cakes").length === 1 && T.decor("house-lights").length >= 1, null, 15000);
    assert.ok((await lit(p)).every((x) => !x), "unlit by day");
    await seen(p, actor("parent"));
    await seen(p, actor("kid"));
    assert.ok(await p.evaluate(([a, b]) => !!document.querySelector(a + ' img[data-look="tin"]') && !!document.querySelector(b + ' img[data-look="bowl"]'), [actor("parent"), actor("kid")]));
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 2]);
    assert.equal(await p.evaluate(() => T.decor("stockings").length), 0, "no stockings yet");
  }, { mode: "window", cfg: cfg("lead", "sunny", "afternoon"), timeout: 60000 });

  h.test("23 Dec at dusk: the lights lit (steady), the tree glows; the parent and the child walk round", async (p) => {
    await until(p, () => T.decor("house-lights").length >= 1 && T.decor("tree").length === 1, null, 15000);
    assert.ok((await lit(p)).every(Boolean), "lit");
    assert.equal(await p.evaluate(() => T.decor("house-lights").every((b) => [...b.querySelectorAll("img")].every((i) => !i.getAnimations().length))), true, "no animation: they never blink");
    assert.ok(await p.evaluate(() => !!T.decor("tree")[0].querySelector(".glow")));
    await seen(p, actor("parent"));
    assert.equal(await p.evaluate(() => T.decor("cakes").length), 0);
  }, { mode: "window", cfg: cfg("lead", "clear-night", "dusk"), timeout: 60000 });

  h.test("24 Dec by day: cookies and milk by the tree; the child hangs a stocking at the fireplaces it passes", async (p) => {
    await until(p, () => T.decor("tree-under").length === 1, null, 15000);
    await seen(p, actor("kid"));
    await until(p, () => T.decor("stockings").some((b) => b.querySelector('[data-frame="1"]')), null, 60000);
    assert.ok((await stops(p)).every((f) => f <= 1), "hung, not filled");
    await apart(p);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="santa"]')), false, "no Santa by day");
  }, { mode: "window", cfg: cfg("lead:1", "cloudy", "morning"), timeout: 90000 });

  h.test("24 Dec at night: Santa walks the roofs and fills the stockings, the plate is eaten, the sleigh crosses fixed to the screen", async (p) => {
    await until(p, () => T.decor("stockings").length >= 1, null, 15000);
    assert.ok((await stops(p)).every((f) => f === 1), "hung when the night begins");
    await seen(p, actor("santa"));
    await until(p, () => T.decor("stockings").some((b) => b.querySelector('[data-frame="2"]')), null, 60000);
    await seen(p, actor("sleigh"), 60000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("sleigh")), true);
    assert.ok((await under(p)).length >= 5, "the presents by the tree once he has gone");
    await apart(p);
  }, { mode: "window", cfg: cfg("lead:1", "clear-night", "night", { rising: false }), timeout: 120000 });

  h.test("24 Dec at night, a scroll hops Santa out before he has been round: no eaten plate, no presents, no sleigh", async (p) => {
    await until(p, (s) => { const a = document.querySelector(s); return a && +getComputedStyle(a).opacity > 0.9 && __rect(a).top > 60; }, actor("santa"), 60000);
    const r = await p.evaluate(async (s) => {
      const a = document.querySelector(s);
      await T.scrollBy(120);
      await T.until(() => !a.isConnected, 3000);
      const out = { presents: 0, sleigh: false };
      const t0 = performance.now();
      while (performance.now() - t0 < 3000) {
        out.presents = Math.max(out.presents, T.decor("tree-under").flatMap((b) => [...b.querySelectorAll("[data-under]")]).length);
        if (document.querySelector('#skyfolk-show [data-sf-actor="sleigh"]')) out.sleigh = true;
        await T.sleep(50);
      }
      return out;
    }, actor("santa"));
    assert.ok(r.presents <= 1, `only the plate by the tree (${r.presents})`);
    assert.equal(r.sleigh, false, "no sleigh");
  }, { mode: "window", cfg: cfg("lead:1", "clear-night", "night", { rising: false }), timeout: 120000 });

  h.test("the 25th: full stockings, the tricycle, the wagon and boxes by the tree; a child takes a toy over the cards", async (p) => {
    await until(p, () => T.decor("tree-under").length === 1 && T.decor("stockings").length >= 1, null, 15000);
    assert.ok((await stops(p)).every((f) => f === 2), "full");
    await apart(p);
    await seen(p, actor("kid"));
    assert.equal((await under(p)).length, 4, "the toy taken from the tree");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase]; }), ["day", "morning"]);
  }, { mode: "window", cfg: cfg("day", "snowy", "morning"), timeout: 60000 });

  h.test("on its real dates (24 Dec 2026 is the Eve)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), [ID, "lead", 1, 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-24" } } });
});
