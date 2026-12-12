// Bloemencorso Bollenstreek on the mock dashboard: the hall on Thursday (the
// next colour fades in; at night in rain nobody inside holds an umbrella
// while the visitor does on the way in), Friday's lit parade (the lamps fade
// in once over at least 2 s and then stay, nothing blinks), Saturday's
// convoy (every float and car stays inside the road card; watchers on other
// cards), the float parked in the evening, Sunday's floats on paving, a
// phone (one float, no child), no cards, and the real dates.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "bloemencorso-bollenstreek-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 14, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Bloemencorso Bollenstreek", () => {
  h.test("Thursday morning: the hall stands on a card, the volunteer climbs its platform and the next colour fades in", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => !!T.decor("hal")[0] && __seen("steker").length === 1, null, 20000);
    // the volunteer stands inside the hall's box once up on the platform
    await until(p, () => {
      const b = __rect(T.decor("hal")[0]), a = __seen("steker")[0];
      if (!a) return false;
      const r = __rect(a), x = (r.left + r.right) / 2;
      return x > b.left && x < b.left + b.width * 0.3 && r.bottom < b.bottom - 16;
    }, null, 20000);
    await until(p, () => sfTest.SHOW.run.bcb.hall.data.f === 2, null, 20000);
  }, { mode: "window", cfg: cfg("lead:0", { condition: "partlycloudy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("Thursday night in rain: nobody in the hall holds an umbrella, the visitor does on the way in", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("hal")[0], null, 20000);
    const r = await p.evaluate(async () => {
      const o = { inside: false, visitor: false };
      for (let t = 0; t < 20000 && !o.visitor; t += 100) {
        for (const a of __seen("steker").concat(__seen("kind"))) if (a.querySelector('[data-look="umbrella"]')) o.inside = true;
        for (const a of __seen("kijker")) { const u = a.querySelector('[data-look="umbrella"]'); if (u && u.style.visibility !== "hidden") o.visitor = true; }
        await __sleep(100);
      }
      return o;
    });
    assert.deepEqual(r, { inside: false, visitor: true });
  }, { mode: "window", cfg: cfg("lead:0", { condition: "rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("Friday at dusk: the floats roll under lamps that fade in once over 2 s or more and then stay at full", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 1]);
    await until(p, () => __seen("praalwagen").some((a) => a.querySelector('[data-look="lampjes"]')), null, 20000);
    const fade = await p.evaluate(() => {
      const l = __seen("praalwagen")[0].querySelector('[data-look="lampjes"]');
      return l.getAnimations().map((a) => a.effect.getTiming().duration);
    });
    assert.ok(fade.length === 1 && fade[0] >= 2000, `${fade}`);
    const after = await p.evaluate(async () => {
      const l = __seen("praalwagen")[0].querySelector('[data-look="lampjes"]');
      await __sleep(3000);
      const out = [];
      for (let t = 0; t < 2000; t += 200) { out.push([+getComputedStyle(l).opacity, l.getAnimations().filter((a) => a.playState === "running").length]); await __sleep(200); }
      return out;
    });
    assert.ok(after.every(([op, n]) => op === 1 && n === 0), JSON.stringify(after));
  }, { mode: "window", cfg: cfg("lead:1", { condition: "clear-night", phase: "dusk" }), timeout: 90000 });

  h.test("Saturday afternoon: the busiest stretch on two road cards, the convoy inside them, three vehicles under way at once, a car among the floats, watchers on other cards", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("praalwagen").length >= 1 && !!T.decor("kijkers")[0], null, 20000);
    const r = await p.evaluate(async () => {
      const o = { out: [], car: false, n: 0 };
      for (let t = 0; t < 16000; t += 100) {
        const st = sfTest.SHOW.run.bcb, roads = [st.road, st.road2].filter(Boolean).map((el) => __rect(el));
        const all = __seen("praalwagen").concat(__seen("bloemenauto"));
        for (const a of all) {
          const q = __rect(a);
          o.n++;
          if (roads.length && !roads.some((c) => q.left >= c.left - 2 && q.right <= c.right + 2 && Math.abs(q.bottom - c.top) < 40)) o.out.push([q.left, q.right, q.bottom, roads.map((c) => [c.left, c.right, c.top])]);
        }
        o.most = Math.max(o.most || 0, all.length);
        if (__seen("bloemenauto").length) o.car = true;
        await __sleep(100);
      }
      return o;
    });
    assert.ok(r.n > 0);
    assert.deepEqual(r.out, []);
    assert.ok(r.car, "a flower car between the floats");
    assert.ok(r.most >= 3, `the busiest stretch: ${r.most} vehicles under way at once`);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("Saturday evening: a float rolls in and stays parked, its driver steps out", async (p) => {
    await install(p);
    await until(p, () => __seen("praalwagen").length === 1, null, 20000);
    await until(p, () => !!T.decor("praalwagens")[0] && __seen("steker").length === 1, null, 40000);
    const b = await p.evaluate(() => { const r = __rect(T.decor("praalwagens")[0]); const a = __rect(__seen("steker")[0]); return { l: r.left, r: r.right, x: (a.left + a.right) / 2 }; });
    assert.ok(b.x > b.l && b.x < b.r + 40, JSON.stringify(b));
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("Sunday morning: the floats stand on paving, visitors come", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "after", 0]);
    await until(p, () => T.decor("praalwagens").length >= 1 && !!T.decor("klinkers")[0], null, 20000);
    await until(p, () => __seen("kijker").length >= 1 && __seen("kind").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("a phone at dusk on Saturday: one float on screen at a time", async (p) => {
    await install(p);
    await until(p, () => __seen("praalwagen").length >= 1, null, 20000);
    const most = await p.evaluate(async () => { let m = 0; for (let t = 0; t < 12000; t += 100) { m = Math.max(m, __seen("praalwagen").length); await __sleep(100); } return m; });
    assert.equal(most, 1);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), timeout: 90000 });

  h.test("a phone on Thursday: the hall without the child", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("hal")[0] && __seen("steker").length === 1, null, 30000);
    const kid = await p.evaluate(async () => { let k = 0; for (let t = 0; t < 8000; t += 100) { k = Math.max(k, __seen("kind").length); await __sleep(100); } return k; });
    assert.equal(kid, 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg("lead:0", { condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("no cards: something strolls along the bottom; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen().length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => ["hal", "praalwagens", "kijkers", "klinkers"].some((k) => !!T.decor(k)[0])), false);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates, switched on: 17 April 2027 is the parade, 15 April the Thursday", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("praalwagen").length >= 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-04-17", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("15 April 2027: the hall", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => !!T.decor("hal")[0], null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-04-15", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
