// Braderie de Lille on the mock dashboard: the Friday (chalk and boxes, a
// first stall by lamplight), the Saturday (a floor lamp carried off, the pot
// of mussels and the cone of chips, the first shells) and the Sunday (the
// heap over the diners' heads, the hunter with all three things, the walk
// home), rain, no cards and the real dates. Scrolling, dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "braderie-de-lille-fr";
const cfg = (pv, wx = {}) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2027-01-10", condition: "sunny", phase: "morning", temperature: 16, ...wx } });
const opt = (pv, wx) => ({ mode: "window", cfg: cfg(pv, wx), timeout: 90000 });
const carries = (p, what) => until(p, (w) => w.every((k) => document.querySelector(`#skyfolk-show [data-sf-actor="hunter"] [data-look="${k}"]`)), what, 40000);
const stallHas = (p, k) => p.evaluate((k) => T.decor("stall").some((b) => b.querySelector(`[data-k="${k}"]`)), k);

describe("Braderie de Lille", () => {
  h.test("Friday morning: chalk on the pavement and a box carried to it; no stall yet", async (p) => {
    await until(p, () => T.decor("chalk").length === 1, null, 15000);
    await until(p, () => +T.decor("chalk")[0].dataset.boxes >= 2, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("stall").length + T.decor("heap").length), 0);
  }, opt(`${ID}:lead`));

  h.test("Friday evening: a first stall by lamplight, the hunter with her pocket lamp", async (p) => {
    await until(p, () => T.decor("stall").length === 1, null, 15000);
    await carries(p, ["torch"]);
    assert.equal(await p.evaluate(() => T.decor("heap").length), 0);
  }, opt(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("Saturday morning: the stall of old things; she carries off the floor lamp", async (p) => {
    await until(p, () => T.decor("stall").length === 1, null, 15000);
    assert.ok((await stallHas(p, "flamp")) && (await stallHas(p, "books")) && (await stallHas(p, "chair")));
    await carries(p, ["lamp"]);
    assert.equal(await stallHas(p, "flamp"), false);
  }, opt(`${ID}:day`));

  h.test("Saturday afternoon: the pot and the cone on the table; the first shells by the door", async (p) => {
    await until(p, () => T.decor("table").some((b) => b.querySelector('[data-k="pot"]') && b.querySelector('[data-k="cone"]')), null, 15000);
    await until(p, () => T.decor("heap").some((b) => +b.dataset.size === 2), null, 30000);
  }, opt(`${ID}:day`, { phase: "afternoon", rising: false }));

  h.test("Sunday morning: she takes the chair and the birdcage too", async (p) => {
    await until(p, () => T.decor("stall").length >= 1, null, 15000);
    await carries(p, ["lamp", "chair", "cage"]);
  }, opt(`${ID}:day:1`));

  h.test("Sunday afternoon: the heap stands far above the diners; she carries all three", async (p) => {
    await until(p, () => T.decor("heap").some((b) => +b.dataset.size === 4) && T.decor("table").length === 1, null, 15000);
    await carries(p, ["lamp", "chair", "cage"]);
    const r = await p.evaluate(() => {
      const box = (el) => el.getBoundingClientRect(), shells = box(T.decor("heap")[0].querySelector('[data-k="shells"]')), diner = box(T.decor("table")[0].querySelector('[data-k="diner"]'));
      return { heapFoot: shells.bottom, dinerFoot: diner.bottom, dinerH: diner.height, heapBox: shells.height };
    });
    // the heap's picture is 80 px tall with its shells filling all but a few
    assert.ok(Math.abs(r.heapFoot - r.dinerFoot) <= 4 && r.heapBox > r.dinerH * 2, JSON.stringify(r));
  }, opt(`${ID}:day:1`, { phase: "afternoon", rising: false }));

  h.test("Sunday evening: no table and no stall; the heap stays and she walks home with everything", async (p) => {
    await until(p, () => T.decor("heap").length === 1, null, 15000);
    await carries(p, ["lamp", "chair", "cage"]);
    assert.equal(await p.evaluate(() => T.decor("table").length + T.decor("stall").length), 0);
  }, opt(`${ID}:day:1`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("Sunday, rain: a sheet over the stall, a parasol over the diners, the lampshade on her head", async (p) => {
    await until(p, () => T.decor("stall").some((b) => b.querySelector('[data-k="sheet"]')) && T.decor("table").some((b) => b.querySelector('[data-k="umbrella"]')), null, 15000);
    await carries(p, ["hat", "lamp"]);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="hunter"] [data-look="umbrella"]')), false);
  }, opt(`${ID}:day:1`, { condition: "rainy", phase: "afternoon", rising: false }));

  h.test("no cards: she strolls the bottom edge with what she has", async (p) => {
    const s = await until(p, () => {
      const a = document.querySelector('#skyfolk-show [data-sf-actor="hunter"]');
      return a && +getComputedStyle(a).opacity > 0.5 && { fixed: "sfFixed" in a.dataset, bottom: a.getBoundingClientRect().bottom, lamp: !!a.querySelector('[data-look="lamp"]') };
    }, null, 20000).then((x) => x.jsonValue());
    assert.ok(s.fixed && s.lamp && s.bottom > 760, JSON.stringify(s));
  }, { ...opt(`${ID}:day`), query: { tiles: "0", stack: "0" } });

  h.test("on its real dates (this show alone): 30 August 2030 is the Friday", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2030-08-30", condition: "sunny", phase: "morning" } }, timeout: 60000 });

  h.test("on its real dates: 1 September 2030 is the Sunday", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2030-09-01", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
