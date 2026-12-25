// strao-nl on the mock dashboard: the judged row in the morning; the riders
// in the surf with the horn raised and lowered; the water at the horses' feet
// only; the ride home, everyone apart; umbrellas in rain; the bottom of the
// screen without cards; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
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

// sampled for n × 200 ms: the most two figures on one line overlap, in px
const overlap = (p, n = 60) => p.evaluate(async (n) => {
  let worst = 0;
  for (let i = 0; i < n; i++) {
    const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => a.getBoundingClientRect()).filter((r) => r.right > 0 && r.left < innerWidth && r.bottom > 0);
    for (const a of all) for (const b of all) if (a !== b && a.left <= b.left && Math.abs(a.bottom - b.bottom) < 4 && a.right - b.left > worst) { worst = a.right - b.left; globalThis.__w = [i, a.left, a.right, b.left, b.right, innerWidth]; }
    await new Promise((r) => setTimeout(r, 200));
  }
  return worst;
}, n);

describe("strao-nl", () => {
  h.test("morning: three horses and two villagers in a row, apart", async (p) => {
    await until(p, () => T.decor("st-scene").length === 1 && !!T.decor("st-scene")[0].querySelector('[data-p="p1"]'), null, 20000);
    const list = await parts(p);
    assert.deepEqual(list.map((q) => q[0]).sort(), ["h0", "h1", "h2", "p0", "p1"]);
    assert.ok(apart(list), JSON.stringify(list));
    await frame(p, "p0", 5); // a hand out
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

  h.test("the afternoon: after the surf the band and then the horses walk, nobody on another, the horses' feet on the card", async (p) => {
    // every 100 ms: how far a shown horse's feet have left the line they came on at
    await p.evaluate((s) => {
      const first = new Map();
      globalThis.__off = 0; globalThis.__seen = 0;
      setInterval(() => {
        for (const a of document.querySelectorAll(s)) {
          if (+getComputedStyle(a).opacity < 0.02) continue;
          const y = a.getBoundingClientRect().bottom;
          if (!first.has(a)) first.set(a, y);
          globalThis.__seen++;
          globalThis.__off = Math.max(globalThis.__off, Math.abs(y - first.get(a)));
        }
      }, 100);
    }, actor("horse"));
    await until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.5), actor("horse"), 60000);
    assert.equal(await p.evaluate(() => T.decor("st-scene").length), 0, "the surf has gone");
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("band")), 3);
    // sampled while they walk: two figures on one card line never overlap
    const worst = await overlap(p);
    assert.ok(worst <= 2, `${worst} px over each other`);
    const feet = await p.evaluate(() => [globalThis.__off, globalThis.__seen]);
    assert.ok(feet[1] > 20, "horses seen");
    assert.ok(feet[0] <= 1, `a horse's feet ${feet[0]} px off its card line`);
  }, { mode: "window", cfg: cfg("cloudy", "afternoon", { temperature: 8 }), timeout: 150000 });

  h.test("the cakes: the bearer turns to the guest on the left before that guest reaches out", async (p) => {
    // the date has seen the surf and the ride home: the cakes come next
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.owner && r.day != null); }, null, 15000);
    await p.evaluate(() => { const r = sfTest.SHOW.run; r.owner.stDate = { day: r.day, st: { zee: true, thuis: true, last: "thuis" } }; });
    await until(p, () => !!T.decor("st-scene")[0]?.querySelector('[data-p="p1"]') && !T.decor("st-scene")[0].querySelector("[data-water]"), null, 60000);
    const flipped = (k) => p.evaluate((k) => /scaleX\(-1\)/.test(T.decor("st-scene")[0].querySelector(`[data-p="${k}"]`).firstChild.style.transform), k);
    assert.equal(await flipped("p1"), false, "the bearer faces the guest on the right first");
    await frame(p, "p0", 5, 30000);
    assert.equal(await flipped("p1"), true, "the bearer faces the guest on the left as that guest reaches out");
  }, { mode: "window", cfg: cfg("cloudy", "afternoon", { temperature: 8 }), timeout: 120000 });

  h.test("no cards: the riders pass along the bottom of the screen through the water", async (p) => {
    // the lead, on the screen and walking, goes at the horses' walk (40 px/s), not faster
    await until(p, (s) => { const a = document.querySelector(s); return !!a && +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().left > 0; }, actor("horse"), 40000);
    const pace = await p.evaluate(async (s) => {
      const a = document.querySelector(s), x0 = a.getBoundingClientRect().left, t0 = performance.now();
      await new Promise((r) => setTimeout(r, 1500));
      return ((a.getBoundingClientRect().left - x0) * 1000) / (performance.now() - t0);
    }, actor("horse"));
    assert.ok(Math.abs(pace) > 30 && Math.abs(pace) < 50, `${pace} px/s`);
    await until(p, (s) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.5).length === 3, actor("horse"), 40000);
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), actor("horse")));
    assert.ok(await p.evaluate(() => !!document.querySelector("#skyfolk-show .st-sea")), "the water");
    assert.equal(await p.evaluate(() => T.decor("st-scene").length), 0);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { noon: true, temperature: 6 }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("no cards, a storm in the morning, 390 px: the jurors and the horses walk at one speed, nobody on another", async (p) => {
    await until(p, (s) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.5).length === 2, actor("villager"), 60000);
    assert.equal(await p.evaluate(() => T.decor("st-scene").length), 0);
    const worst = await overlap(p, 75);
    assert.ok(worst <= 2, `${worst} px over each other ${JSON.stringify(await p.evaluate(() => globalThis.__w))}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("lightning-rainy", "morning", { temperature: 6 }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("on its real date: 12 February 2028", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["netherlands/regional"], holidays: { [ID]: true } }, preview: { date: "2028-02-12", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
