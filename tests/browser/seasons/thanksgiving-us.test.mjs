// Thanksgiving's story on the mock dashboard: the car and the travellers on
// Tuesday, the pies and Grandma on Wednesday, the turkey trot and the parade
// balloon, the table, the catch, the thanks and the pie on the day, the
// leftovers and the slow walk on Friday. Scrolling, dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "thanksgiving-us";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
// The pictures of a decoration now: their frame and whether they stand on a card top.
const spots = (p, id) => p.evaluate((id) => T.decor(id).map((b) => {
  const pic = b.querySelector("[data-spot]"), img = pic.querySelector("img"), r = __rect(b), w = __rect(pic), x = w.left + w.width / 2;
  const frame = 0 + Math.round(-parseFloat(/translateX\((-?[\d.]+)px\)/.exec(img.style.transform || "translateX(0px)")[1]) / parseFloat(pic.style.width));
  return { frame, onCard: T.cards().some((c) => r.bottom >= c.t && r.bottom <= c.t + 6 && x >= c.l && x <= c.r), glows: b.querySelectorAll(".glow, [class*=glow]").length, extra: b.children.length };
}), id);
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return { part: c.part, phase: c.phase, family: c.family, rising: c.rising, daysToDay: c.daysToDay }; });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// Umbrellas on the stage, sampled every 100 ms until the scene ends (every
// actor gone after some came) or ms pass: { actors (the most at once),
// shown (samples with an umbrella in sight), hidden (samples with one put away) }.
const umbrellas = (p, ms = 60000) => p.evaluate(async (ms) => {
  const r = { actors: 0, shown: 0, hidden: 0 }, t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const n = document.querySelectorAll("#skyfolk-show [data-sf-actor]").length, u = [...document.querySelectorAll('#skyfolk-show [data-look="umbrella"]')];
    if (r.actors && !n) break;
    r.actors = Math.max(r.actors, n);
    if (u.some((e) => e.style.visibility !== "hidden")) r.shown++;
    if (u.some((e) => e.style.visibility === "hidden")) r.hidden++;
    await T.sleep(100);
  }
  return r;
}, ms);
// on the stage and showing (a follower waits unseen until its lag is over)
const showing = (p, sel, timeout = 20000) => until(p, (s) => {
  const e = document.querySelector(s), r = e && __rect(e);
  return r && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight && +getComputedStyle(e).opacity > 0.5;
}, sel, timeout);

describe("thanksgiving-us", () => {
  h.test("Tuesday: the car with bags on a card; the parent rolls a suitcase, the kid follows with a dish; a plane crosses", async (p) => {
    await until(p, () => T.decor("car").length === 1, null, 12000);
    const car = await spots(p, "car");
    assert.ok(car[0].onCard && car[0].frame === 0, `the car with bags on a card: ${JSON.stringify(car)}`);
    await seen(p, actor("parent"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="suitcase"]'), actor("parent")), "the suitcase");
    await seen(p, actor("kid"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="dish"]'), actor("kid")), "the covered dish");
    assert.deepEqual(await ctxNow(p).then((c) => [c.part, c.daysToDay]), ["lead", 2]);
    await seen(p, actor("plane"), 60000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("plane")), true, "fixed to the screen");
  }, { mode: "window", cfg: cfg("lead", "sunny", "afternoon"), timeout: 90000 });

  h.test("Wednesday in rain: the pies under a cloth, the car unloaded; Grandma carries a pie under an umbrella", async (p) => {
    await until(p, () => T.decor("pies").length >= 2 && T.decor("car").length === 1, null, 12000);
    const pies = await spots(p, "pies");
    assert.ok(pies.every((s) => s.frame === 2 && s.onCard), `covered, on cards: ${JSON.stringify(pies)}`);
    assert.equal((await spots(p, "car"))[0].frame, 1, "unloaded");
    await seen(p, actor("grandma"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="umbrella"]') && !!document.querySelector(s + ' img[data-look="piePan"]'), actor("grandma")));
  }, { mode: "window", cfg: cfg("lead:1", "rainy", "morning"), timeout: 60000 });

  h.test("Wednesday, a cool dry day: pumpkin and pecan pies, steam rises as Grandma passes", async (p) => {
    await until(p, () => T.decor("pies").length >= 2, null, 12000);
    const pies = await spots(p, "pies");
    assert.ok(pies.some((s) => s.frame === 0) && pies.some((s) => s.frame === 1), `pumpkin and pecan: ${JSON.stringify(pies)}`);
    await until(p, () => T.decor("pies").some((b) => b.children.length > 1), null, 40000);
  }, { mode: "window", cfg: cfg("lead:1", "cloudy", "afternoon", { temperature: 10 }), timeout: 60000 });

  h.test("the day, morning: the finish banner, three runners (one in a turkey hat) who stop under it, then a plain parade balloon in the sky", async (p) => {
    await until(p, () => T.decor("finish").length === 1, null, 12000);
    assert.ok((await spots(p, "finish"))[0].onCard);
    await seen(p, actor("runner"));
    await seen(p, actor("runnerHat"));
    await seen(p, actor("kidRunner"));
    assert.equal(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="umbrella"]'), actor("runner")), false);
    // the lead runner reaches the banner: on its card's top, under its middle
    await until(p, () => {
      const b = T.decor("finish")[0], r = document.querySelector('#skyfolk-show [data-sf-actor="runner"]');
      if (!b || !r) return false;
      const f = __rect(b.querySelector("[data-spot]")), a = __rect(r);
      return Math.abs((a.left + a.right) / 2 - (f.left + f.right) / 2) < 12 && Math.abs(a.bottom - f.bottom) < 12;
    }, null, 30000);
    await seen(p, actor("balloon"), 60000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("balloon")), true);
    assert.deepEqual(await ctxNow(p).then((c) => [c.part, c.phase]), ["day", "morning"]);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 100000 });

  h.test("the day, morning, the second sequence: the live turkey runs after the runners, no food in sight", async (p) => {
    await until(p, () => (sfTest.SHOW.run?.tgN || 0) >= 2, null, 80000);
    await showing(p, actor("turkey"), 30000);
    assert.deepEqual(await p.evaluate(() => ["pies", "table", "leftovers"].map((id) => T.decor(id).length)), [0, 0, 0]);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 120000 });

  h.test("the day, morning in the wind: the balloon flies and rocks along its path", async (p) => {
    await seen(p, actor("balloon"), 80000);
    const span = await p.evaluate(async (s) => {
      let lo = Infinity, hi = -Infinity;
      for (let el; (el = document.querySelector(s)); ) {
        const r = __rect(el);
        lo = Math.min(lo, r.top); hi = Math.max(hi, r.top);
        await new Promise((r) => setTimeout(r, 50));
      }
      return hi - lo;
    }, actor("balloon"));
    assert.ok(span > 12, `it rocks: ${span} px`);
  }, { mode: "window", cfg: cfg("day", "windy", "morning"), timeout: 120000 });

  h.test("the day, morning in a storm: the race runs, no balloon", async (p) => {
    await p.evaluate(() => { window.__balloon = false; setInterval(() => { if (document.querySelector('#skyfolk-show [data-sf-actor="balloon"]')) window.__balloon = true; }, 50); });
    await seen(p, actor("runner"));
    // the next sequence starts only after this one (and a balloon it might have sent) is over
    await until(p, () => (sfTest.SHOW.run?.tgN || 0) >= 2, null, 80000);
    assert.equal(await p.evaluate(() => window.__balloon), false);
  }, { mode: "window", cfg: cfg("day", "lightning-rainy", "dawn"), timeout: 100000 });

  h.test("the day, afternoon: the family table on a card, carved; the parent and the kid play catch, their places empty meanwhile", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 12000);
    const t = await spots(p, "table");
    assert.ok(t[0].onCard && t[0].frame <= 1, `the table: ${JSON.stringify(t)}`);
    await seen(p, actor("football"), 30000);
    assert.ok(await p.evaluate(([a, b]) => !!document.querySelector(a) && !!document.querySelector(b), [actor("parent"), actor("kid")]));
    assert.equal((await spots(p, "table"))[0].frame, 8, "two empty chairs during the catch");
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 60000 });

  h.test("the day, a rainy afternoon: the kid puts the umbrella away at the table before sitting down", async (p) => {
    await seen(p, actor("kid"), 30000);
    const r = await umbrellas(p);
    assert.ok(r.shown > 0 && r.hidden > 0, `under it on the way, put away at the table: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon"), timeout: 90000 });

  h.test("the day, a rainy afternoon: no catch; the kid walks to the table with the dish under an umbrella and sits down", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 12000);
    await seen(p, actor("kid"), 30000);
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="umbrella"]') && !!document.querySelector(s + ' img[data-look="dish"]'), actor("kid")));
    assert.equal((await spots(p, "table"))[0].frame, 9, "the kid's chair empty while it walks");
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="kid"]'), null, 40000);
    assert.equal((await spots(p, "table"))[0].frame, 1, "seated again");
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("football")), false);
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon"), timeout: 90000 });

  h.test("the day at dusk: candles lit; each one at the table raises their hands in turn and a heart rises", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 12000);
    assert.ok((await spots(p, "table"))[0].glows >= 2, "two candle glows");
    await p.evaluate(() => { window.__raised = new Set(); window.__hearts = 0; });
    await until(p, () => {
      const b = T.decor("table")[0], img = b && b.querySelector("[data-spot] img"), pic = b && b.querySelector("[data-spot]");
      if (!img) return false;
      const f = Math.round(-parseFloat(/translateX\((-?[\d.]+)px\)/.exec(img.style.transform || "translateX(0px)")[1]) / parseFloat(pic.style.width));
      if (f >= 2 && f <= 5) window.__raised.add(f);
      window.__hearts = Math.max(window.__hearts, b.querySelectorAll(":scope > :not([data-spot]):not([class*=glow])").length);
      return window.__raised.size === 4;
    }, null, 30000);
    assert.ok(await p.evaluate(() => window.__hearts) >= 1, "a heart rises");
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk"), timeout: 60000 });

  h.test("the day in the evening: Grandma brings the pie to the table (her chair empty until she sits), then half of it is gone", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 12000);
    await seen(p, actor("grandma"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="piePan"]'), actor("grandma")));
    assert.equal((await spots(p, "table"))[0].frame, 10, "her chair empty while she carries the pie");
    await until(p, () => { const b = T.decor("table")[0]; return b && /translateX\(-(\d+)/.exec(b.querySelector("[data-spot] img").style.transform)?.[1] / parseFloat(b.querySelector("[data-spot]").style.width) === 7; }, null, 60000);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 90000 });

  h.test("the day in the small hours: Grandma carries the roasting pan out by lantern glow", async (p) => {
    await seen(p, actor("grandma"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="roastPan"]') && !!document.querySelector(s + " .glow"), actor("grandma")));
    assert.equal((await ctxNow(p)).rising, true);
    assert.equal(await p.evaluate(() => T.decor("table").length), 0, "no table yet");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: true }), timeout: 60000 });

  h.test("Friday: leftovers on a card; Grandma and the parent walk slowly", async (p) => {
    await until(p, () => T.decor("leftovers").length === 1, null, 12000);
    assert.equal((await spots(p, "leftovers"))[0].frame, 0);
    await seen(p, actor("grandma"));
    await seen(p, actor("parent"));
  }, { mode: "window", cfg: cfg("after", "cloudy", "afternoon"), timeout: 60000 });

  h.test("Friday, the second sequence: the turkey far behind the walkers, the leftovers put away", async (p) => {
    await until(p, () => (sfTest.SHOW.run?.tgN || 0) >= 2, null, 80000);
    await showing(p, actor("turkey"), 30000);
    assert.equal(await p.evaluate(() => T.decor("leftovers").length), 0);
  }, { mode: "window", cfg: cfg("after", "cloudy", "afternoon"), timeout: 120000 });

  h.test("Friday in the small hours: the kid tiptoes past and the sandwich is gone", async (p) => {
    await until(p, () => T.decor("leftovers").length === 1, null, 12000);
    await seen(p, actor("kid"));
    await until(p, () => /translateX\(-/.test(T.decor("leftovers")[0].querySelector("[data-spot] img").style.transform), null, 60000);
  }, { mode: "window", cfg: cfg("after", "clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("on its real dates (25 Nov 2026 is the Wednesday)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), [ID, "lead", 1, 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-11-25" } } });
});
