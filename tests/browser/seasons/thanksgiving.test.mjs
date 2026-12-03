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
const ID = "thanksgiving";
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

describe("thanksgiving", () => {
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

  h.test("the day, morning: the finish banner, three runners (one in a turkey hat), then a plain parade balloon in the sky", async (p) => {
    await until(p, () => T.decor("finish").length === 1, null, 12000);
    assert.ok((await spots(p, "finish"))[0].onCard);
    await seen(p, actor("runner"));
    await seen(p, actor("runnerHat"));
    await seen(p, actor("kidRunner"));
    assert.equal(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="umbrella"]'), actor("runner")), false);
    await seen(p, actor("balloon"), 60000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("balloon")), true);
    assert.deepEqual(await ctxNow(p).then((c) => [c.part, c.phase]), ["day", "morning"]);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 100000 });

  h.test("the day, morning in a storm: the race runs, no balloon", async (p) => {
    await seen(p, actor("runner"));
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="runner"]') && !document.querySelector('#skyfolk-show [data-sf-actor="kidRunner"]'), null, 60000);
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("balloon")), false);
  }, { mode: "window", cfg: cfg("day", "lightning-rainy", "dawn"), timeout: 90000 });

  h.test("the day, afternoon: the family table on a card, carved; the parent and the kid play catch", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 12000);
    const t = await spots(p, "table");
    assert.ok(t[0].onCard && t[0].frame <= 1, `the table: ${JSON.stringify(t)}`);
    await until(p, () => /translateX\(-/.test(T.decor("table")[0].querySelector("[data-spot] img").style.transform), null, 15000);
    await seen(p, actor("football"), 30000);
    assert.ok(await p.evaluate(([a, b]) => !!document.querySelector(a) && !!document.querySelector(b), [actor("parent"), actor("kid")]));
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 60000 });

  h.test("the day at dusk: candles lit; each one at the table raises their hands in turn", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 12000);
    assert.ok((await spots(p, "table"))[0].glows >= 2, "two candle glows");
    const raised = new Set();
    for (let n = 0; n < 160 && raised.size < 4; n++) {
      const f = (await spots(p, "table"))[0];
      if (f && f.frame >= 2 && f.frame <= 5) raised.add(f.frame);
      await p.waitForTimeout(100);
    }
    assert.equal(raised.size, 4, `all four: ${[...raised]}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk"), timeout: 60000 });

  h.test("the day in the evening: Grandma brings the pie, then half of it is gone", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 12000);
    await seen(p, actor("grandma"));
    for (let n = 0; n < 600 && (await spots(p, "table"))[0]?.frame !== 7; n++) await p.waitForTimeout(100);
    assert.equal((await spots(p, "table"))[0].frame, 7, "half the pie is gone");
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
