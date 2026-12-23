// Groningens Ontzet on the mock dashboard: the morning (the tower ringing,
// a grown-up and a child beside it, the merry-go-round with its riders), the
// afternoon (two judges, horses led up one by one and back, never onto the
// judges), rain, storm, a scroll, narrow cards, no cards, and the real dates
// and phases. The shared rules: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "groningens-ontzet-nl";
const cfg = (wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-10", condition: "sunny", phase: "morning", temperature: 15, ...wx } });
const opt = (wx, o = {}) => ({ mode: "window", cfg: cfg(wx), timeout: 120000, ...o });
const actor = (n) => `#skyfolk-show [data-sf-actor="${n}"]`;
const seen = (p, name, ms = 30000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.9), actor(name), ms);
const none = (p, name) => p.evaluate((s) => document.querySelectorAll(s).length, actor(name));
// The frames the merry-go-round's picture shows over ms.
const turning = (p, ms) => p.evaluate(async (ms) => {
  const seen = new Set(), t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const box = T.decor("go-fair")[0], img = box && box.querySelector('[data-k="round"] img');
    if (img) seen.add(Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / box.offsetWidth));
    await new Promise((r) => setTimeout(r, 90));
  }
  return [...seen];
}, ms);
// Watch the horses against the judges for ms: the most horses at once, the
// largest overlap (px) of a horse's box with a judge's, the nearest it came.
const watch = (p, ms) => p.evaluate(async ([ms, H, J]) => {
  const out = { most: 0, overlap: -Infinity, coats: new Set() }, t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const horses = [...document.querySelectorAll(H)];
    out.most = Math.max(out.most, horses.length);
    for (const a of horses) {
      if (+getComputedStyle(a).opacity < 0.5) continue;
      out.coats.add(a.querySelector("img").src.slice(-60));
      for (const j of document.querySelectorAll(J)) out.overlap = Math.max(out.overlap, a.getBoundingClientRect().right - j.getBoundingClientRect().left);
    }
    await new Promise((r) => requestAnimationFrame(r));
  }
  return { ...out, coats: out.coats.size };
}, [ms, actor("horse"), actor("judge")]);

describe("Groningens Ontzet", () => {
  h.test("morning: the bell swings, a grown-up and a child come to the tower, the merry-go-round turns through its twelve frames", async (p) => {
    await until(p, () => T.decor("go-tower").length === 1 && T.decor("go-fair").length === 1, null, 20000);
    await until(p, () => T.decor("go-tower")[0].dataset.ring === "1", null, 20000);
    await seen(p, "grown"); await seen(p, "child");
    const frames = await turning(p, 5000);
    assert.ok(frames.length >= 10 && frames.every((f) => f >= 12 && f < 24), `ridden frames only: ${frames}`);
    const gap = await p.evaluate((s) => {
      const t = T.decor("go-tower")[0].getBoundingClientRect(), q = document.querySelector(s).getBoundingClientRect();
      return Math.max(t.left - q.right, q.left - t.right);
    }, actor("child"));
    assert.ok(gap > -12, `beside the tower, not on it: ${gap}`);
    assert.equal(await p.evaluate(() => T.decor("go-square").length), 0);
  }, opt());

  h.test("morning: the bells stop and a parent comes to wave at the merry-go-round", async (p) => {
    await seen(p, "parent", 60000);
    assert.equal(await p.evaluate(() => T.decor("go-tower")[0].dataset.ring || ""), "");
  }, opt());

  h.test("afternoon: two judges, one horse at a time walks up to them and back, then another of another coat; never onto them", async (p) => {
    await until(p, () => T.decor("go-square").length === 1, null, 20000);
    await seen(p, "judge"); await seen(p, "horse");
    assert.equal(await none(p, "judge"), 2);
    const r = await watch(p, 30000);
    assert.equal(r.most, 1, "one by one");
    assert.ok(r.coats >= 2, `coats: ${r.coats}`);
    assert.ok(r.overlap <= 0, `the horse and groom stop short of the judges: ${r.overlap}`);
    assert.equal(await p.evaluate(() => T.decor("go-tower").length), 0);
  }, opt({ phase: "afternoon" }));

  h.test("afternoon, rain: umbrellas over the judges and the groom", async (p) => {
    await seen(p, "horse");
    await until(p, (s) => document.querySelectorAll(s).length === 2, `${actor("judge")} [data-look="umbrella"]`, 20000);
    assert.equal(await none(p, "horse"), 1);
    assert.ok(await p.evaluate((s) => !!document.querySelector(s), `${actor("horse")} [data-look="umbrella"]`));
  }, opt({ phase: "afternoon", condition: "rainy" }));

  h.test("storm: the merry-go-round stands, nobody rides", async (p) => {
    await until(p, () => T.decor("go-fair").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("go-fair")[0].dataset.turn), "0");
    assert.deepEqual(await turning(p, 2000), [0]);
  }, opt({ phase: "afternoon", condition: "lightning-rainy" }));

  h.test("a scroll: the horse hops away and the square and a judge come back", async (p) => {
    await seen(p, "judge");
    await p.mouse.move(200, 400);
    await p.mouse.wheel(0, 300);
    await until(p, (s) => !document.querySelector(s), actor("horse"), 15000);
    await seen(p, "judge", 60000);
    await until(p, () => T.decor("go-square").length === 1, null, 20000);
  }, opt({ phase: "afternoon" }));

  h.test("narrow cards (390 px, two to a row): the narrow square inside its card, the tower and the fair on cards of their own", async (p) => {
    await until(p, () => T.decor("go-square").length === 1 && T.decor("go-fair").length === 1, null, 20000);
    const r = await p.evaluate(() => {
      const q = T.decor("go-square")[0].getBoundingClientRect(), f = T.decor("go-fair")[0].getBoundingClientRect();
      return { w: q.width, apart: f.left >= q.right || f.right <= q.left || f.bottom <= q.top || f.top >= q.bottom };
    });
    assert.ok(r.w < 200 && r.apart, JSON.stringify(r));
    await seen(p, "horse");
  }, opt({ phase: "afternoon" }, { viewport: { width: 390, height: 800 }, query: { cols: "2" } }));

  h.test("no cards: the judges and a horse along the bottom edge", async (p) => {
    await seen(p, "horse"); await seen(p, "judge");
    const s = await p.evaluate((sel) => { const a = document.querySelector(sel); return { fixed: "sfFixed" in a.dataset, bottom: a.getBoundingClientRect().bottom, h: innerHeight }; }, actor("horse"));
    assert.ok(s.fixed && s.bottom > s.h - 20, JSON.stringify(s));
    assert.equal(await p.evaluate(() => T.decor("go-square").length), 0);
  }, opt({ phase: "afternoon" }, { query: { tiles: "0", stack: "0" } }));

  const real = (date, phase) => ({ mode: "window", cfg: { ...only(ID), preview: { date, condition: "sunny", phase } }, timeout: 60000 });
  h.test("on its real date: 28 August 2027, afternoon", async (p) => {
    await until(p, () => T.stage(), null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, real("2027-08-28", "afternoon"));
  h.test("on its real date: 27 August 2033, the 28th being a Sunday", async (p) => {
    await until(p, () => T.stage(), null, 15000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), ID);
  }, real("2033-08-27", "morning"));
  for (const [date, phase] of [["2027-08-28", "night"], ["2027-08-28", "dusk"], ["2027-08-27", "afternoon"]]) {
    h.test(`nothing on ${date}, ${phase}`, async (p) => {
      const any = await p.evaluate(async () => {
        const t0 = performance.now();
        while (performance.now() - t0 < 6000) { if (T.stage() || sfTest.SHOW.run) return true; await new Promise((r) => setTimeout(r, 100)); }
        return false;
      });
      assert.equal(any, false);
    }, real(date, phase));
  }
});
