// Caloianul on the mock dashboard: the making of the doll (lead-up), the
// tucking-in (day 0), the wait (day 1), the doll on the water with the cloud
// and its drops (day 2), rain's punchline, the afterglow's pie and empty
// board, one girl at night, the walk along the bottom without cards, and the
// real dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "caloianul";
const SUNNY = { condition: "sunny", phase: "morning", temperature: 14 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 14, ...wx } });
// Page helpers: the actors that can be seen (shown, on the screen); the
// frame a picture shows.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__boxFrame = (id, cls, fw) => { const b = T.decor(id)[0], el = b && b.querySelector(`.${cls} img`); return el ? __frame(el, fw) : null; };
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 2 && r.bottom <= c.t + 6 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
  window.__raft = () => { const b = T.decor("stream"), el = b.map((x) => x.querySelector(".rf")).find(Boolean); return el ? { x: __rect(el).left, f: __frame(el.querySelector("img"), 34) } : null; };
});
const BED_W = 64, DOLL_W = 26, PIE_W = 34;
const count = (p, name) => p.evaluate((n) => __seen(n).length, name);

describe("Caloianul", () => {
  h.test("lead-up: the lump on its patch is shaped and capped; a girl walks on a card top", async (p) => {
    await install(p);
    await until(p, () => T.decor("making").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __boxFrame("making", "dl", w), DOLL_W), 0, "a clay lump");
    await until(p, () => __seen("girl").some(__onCard), null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    await until(p, (w) => __boxFrame("making", "dl", w) === 2, DOLL_W, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("day 0: the bed goes from empty shoots to the flower blanket; the leader carries the banner", async (p) => {
    await install(p);
    await until(p, () => T.decor("bed").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __boxFrame("bed", "bd", w), BED_W), 0);
    await until(p, () => __seen("girl").some((a) => a.querySelector('[data-look="banner"]')), null, 20000);
    await until(p, (w) => __boxFrame("bed", "bd", w) === 3, BED_W, 30000);
    await until(p, () => T.decor("bed")[0].querySelector(".bn"), null, 5000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 90000 });

  h.test("day 1: the blanket from the start, the reed planted; no board on the water", async (p) => {
    await install(p);
    await until(p, () => T.decor("bed").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __boxFrame("bed", "bd", w), BED_W), 3);
    assert.ok(await p.evaluate(() => !!T.decor("bed")[0].querySelector(".bn")));
    await until(p, () => __seen("girl").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("stream").length + document.querySelectorAll('#skyfolk-show [data-sf-actor="raft"]').length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "cloudy", phase: "afternoon" }), timeout: 60000 });

  h.test("day 2: water on the cards, the board with the doll drifts right; a cloud passes and drops land", async (p) => {
    await install(p);
    await until(p, () => T.decor("stream").length >= 1, null, 15000);
    const a = await (await until(p, () => { const r = __raft(); return r && r.f <= 1 ? r : false; }, null, 15000)).jsonValue();
    await until(p, (x0) => { const r = __raft(); return r && r.x > x0 + 20; }, a.x, 10000);
    assert.equal(await p.evaluate((w) => __boxFrame("bed", "bd", w), BED_W), 7, "the bed is empty");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="cloud"]'), null, 30000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="drop"]'), null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`), timeout: 90000 });

  h.test("day 2 in rain: no umbrellas, no drawn cloud; the girls throw their arms up", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length >= 1, null, 20000);
    const r = await p.evaluate(async () => {
      let umbrella = 0, cloud = 0, joy = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 16000) {
        for (const a of __seen("girl")) { if (a.querySelector('[data-look="umbrella"]')) umbrella++; if (__frame(a.querySelector("img.st"), 32) === 4 && __onCard(a)) joy++; }
        if (document.querySelector('#skyfolk-show [data-sf-actor="cloud"]')) cloud++;
        await new Promise((res) => setTimeout(res, 100));
      }
      return { umbrella, cloud, joy };
    });
    assert.deepEqual([r.umbrella, r.cloud], [0, 0]);
    assert.ok(r.joy > 0, "arms up on a card");
  }, { mode: "window", cfg: cfg(`${ID}:day:2`, { condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("afterglow day 0: the pie (cut) and the water on the Friday", async (p) => {
    await install(p);
    await until(p, () => T.decor("pie").length === 1 && T.decor("stream").length >= 1, null, 15000);
    assert.ok([1, 2].includes(await p.evaluate((w) => __frame(T.decor("pie")[0].querySelector("img"), w), PIE_W)), "cut, or crumbs");
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 60000 });

  h.test("afterglow day 1: the board drifts on without the doll", async (p) => {
    await install(p);
    await until(p, () => { const r = __raft(); return r && r.f === 3; }, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`), timeout: 60000 });

  h.test("night on day 0: one girl, with the soft glow", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1 && __seen("girl")[0].querySelector(".glow"), null, 20000);
    const most = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 10000) { n = Math.max(n, __seen("girl").length); await new Promise((r) => setTimeout(r, 100)); }
      return n;
    });
    assert.equal(most, 1);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 60000 });

  h.test("no cards: a girl strolls the bottom edge; on the Thursday the board drifts low across the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length >= 1, null, 20000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="raft"]'), null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates (this show alone): 18 May 2027 is the Tuesday, 21 May the afterglow", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
    await until(p, () => T.decor("bed").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-18", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: 21 May 2027 plays the afterglow", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "after"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-21", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
