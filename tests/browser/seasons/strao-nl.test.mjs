// strao-nl on the mock dashboard: the judged row in the morning; the riders
// in the surf with the horn raised and lowered; the water at the horses' feet
// only; the ride home, everyone apart; umbrellas in rain; the bottom of the
// screen without cards; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "strao-nl";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
// the parts of the standing scene: [key, left, right, top, bottom]
const parts = (p) => p.evaluate(() => {
  const b = T.decor("st-scene")[0];
  return b ? [...b.querySelectorAll("[data-p]")].filter((e) => !e.dataset.p.includes("~")).map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.p, r.left, r.right, r.top, r.bottom]; }) : [];
});
const apart = (list) => [...list].sort((a, b) => a[1] - b[1]).every((q, i, all) => !i || q[1] >= all[i - 1][2] - 0.5);
// the frame a part of the standing scene shows
const frame = (p, key, f, timeout = 30000) => until(p, ([k, n]) => {
  const e = T.decor("st-scene")[0]?.querySelector(`[data-p="${k}"]`), img = e && e.querySelector("img");
  return !!img && img.style.transform === `translateX(${-n * parseFloat(e.style.width)}px)`;
}, [key, f], timeout);

describe("strao-nl", () => {
  h.test("morning: three horses and two villagers in a row, apart", async (p) => {
    await until(p, () => T.decor("st-scene").length === 1 && !!T.decor("st-scene")[0].querySelector('[data-p="p1"]'), null, 20000);
    const list = await parts(p);
    assert.deepEqual(list.map((q) => q[0]).sort(), ["h0", "h1", "h2", "p0", "p1"]);
    assert.ok(apart(list), JSON.stringify(list));
    await frame(p, "p0", 1);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 6 }), timeout: 90000 });

  h.test("the noon hour: the riders in the surf; the horn goes up and comes down; the water at the feet only", async (p) => {
    await until(p, () => T.decor("st-scene").length === 1 && !!T.decor("st-scene")[0].querySelector("[data-water]"), null, 20000);
    const list = await parts(p);
    assert.equal(list.length, 3);
    assert.ok(apart(list));
    const water = await p.evaluate(() => { const b = T.decor("st-scene")[0], w = b.querySelector("[data-water]").getBoundingClientRect(), r = b.querySelector('[data-p="h0"]').getBoundingClientRect(); return { top: r.bottom - w.top, over: !!(b.querySelector('[data-p="h2"]').compareDocumentPosition(b.querySelector("[data-water]")) & 4) }; });
    assert.ok(water.top > 0 && water.top <= 10, `water ${water.top} px up the horses`);
    assert.ok(water.over, "drawn in front of the legs");
    await frame(p, "h2", 7);
    await until(p, () => +getComputedStyle(T.decor("st-scene")[0].querySelector("[data-arcs]")).opacity > 0.5, null, 5000);
    await frame(p, "h2", 4, 10000);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { noon: true, temperature: 6 }), timeout: 90000 });

  h.test("rain in the morning: umbrellas over the villagers", async (p) => {
    await until(p, () => T.decor("st-scene")[0]?.querySelectorAll('[data-p$="~um"]').length === 2, null, 20000);
  }, { mode: "window", cfg: cfg("rainy", "morning", { temperature: 6 }), timeout: 90000 });

  h.test("the afternoon: after the surf the band and then the horses walk, nobody on another", async (p) => {
    await until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.5), actor("horse"), 60000);
    assert.equal(await p.evaluate(() => T.decor("st-scene").length), 0, "the surf has gone");
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("band")), 3);
    // sampled while they walk: two figures on one card line never overlap
    const worst = await p.evaluate(async () => {
      let worst = 0;
      for (let i = 0; i < 60; i++) {
        const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => a.getBoundingClientRect()).filter((r) => r.right > 0 && r.left < innerWidth && r.bottom > 0);
        for (const a of all) for (const b of all) if (a !== b && a.left <= b.left && Math.abs(a.bottom - b.bottom) < 4) worst = Math.max(worst, a.right - b.left);
        await new Promise((r) => setTimeout(r, 200));
      }
      return worst;
    });
    assert.ok(worst <= 2, `${worst} px over each other`);
  }, { mode: "window", cfg: cfg("cloudy", "afternoon", { temperature: 8 }), timeout: 150000 });

  h.test("no cards: the riders pass along the bottom of the screen through the water", async (p) => {
    await until(p, (s) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.5).length === 3, actor("horse"), 40000);
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), actor("horse")));
    assert.ok(await p.evaluate(() => !!document.querySelector("#skyfolk-show .st-sea")), "the water");
    assert.equal(await p.evaluate(() => T.decor("st-scene").length), 0);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { noon: true, temperature: 6 }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real date: 12 February 2028", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["netherlands/regional"], holidays: { [ID]: true } }, preview: { date: "2028-02-12", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
