// 1 Iunie's story on the mock dashboard: the lead-up (the kite dragged and,
// on the 31st, lifting for a moment; chalk drawings), the day (the kite high
// on its string, balloons, soap bubbles, the hopscotch; ice cream in the
// heat), the afterglow (the caught balloon, the stuck kite, the scooter,
// fetching the kite) and the weather (rain: puddles and umbrellas, the chalk
// washed away; storm: shelter; night: sparkler, fireflies, a lit kite; cold:
// coats and frozen bubbles). Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "unu-iunie-ro";
const GIRL = '#skyfolk-show [data-sf-actor="kite-girl"]';
const cfg = (part, condition, temperature, phase = "afternoon") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, temperature, phase } });
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.family]; });
const chalkKinds = (p) => p.evaluate(() => T.decor("chalk").flatMap((b) => [...b.querySelectorAll("[data-chalk]")].map((e) => e.dataset.chalk)).sort());

describe("unu-iunie-ro", () => {
  h.test("lead-up, 30 May: the kite girl drags a kite that will not lift; a sun and a flower are drawn in chalk", async (p) => {
    await until(p, (s) => document.querySelector(s + " .kr .kd"), GIRL, 15000);
    assert.deepEqual(await ctxNow(p), ["lead", 0, "clear"]);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s + " .kr .lift"), GIRL), true, "the kite on the ground behind her");
    await until(p, () => T.decor("chalk").length >= 1, null, 10000);
    assert.deepEqual(await chalkKinds(p), ["flower", "sun"]);
  }, { mode: "window", cfg: cfg("lead", "sunny", 20), timeout: 60000 });

  h.test("lead-up, 31 May: the kite hops into the air for a moment; the hopscotch and a rainbow join the drawings", async (p) => {
    await until(p, (s) => document.querySelector(s + " .kr .lift"), GIRL, 15000);
    await until(p, (s) => { const l = document.querySelector(s + " .kr .lift"); return l && l.getAnimations().length > 0; }, GIRL, 15000);
    assert.deepEqual(await chalkKinds(p), ["flower", "hopscotch", "rainbow", "sun"]);
  }, { mode: "window", cfg: cfg("lead:1", "sunny", 20), timeout: 60000 });

  h.test("the day: the kite high on its string, balloons on two corners, soap bubbles; then the hopscotch girl hops along the squares", async (p) => {
    await until(p, (s) => document.querySelector(s + " .kr .kf .kk"), GIRL, 15000);
    assert.deepEqual(await ctxNow(p), ["day", 0, "clear"]);
    assert.equal(await p.evaluate(() => T.decor("balloons").length), 2);
    assert.equal(await p.evaluate(() => T.decor("balloons")[0].querySelectorAll(".bl").length), 3);
    await until(p, () => T.decor("bubble-boy").length > 1, null, 15000); // the boy's box + bubbles in flight
    assert.ok((await chalkKinds(p)).includes("heart"));
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="hop-girl"]'), null, 60000);
    const r = await p.evaluate(() => {
      const g = document.querySelector('#skyfolk-show [data-sf-actor="hop-girl"]'), hs = T.decor("chalk").find((b) => b.querySelector('[data-chalk="hopscotch"]'));
      return { tied: g.hasAttribute("data-sf-tied"), hop: !!hs };
    });
    assert.deepEqual(r, { tied: true, hop: true });
    // she lands on the hopscotch card's top edge, over the squares
    await until(p, () => {
      const g = document.querySelector('#skyfolk-show [data-sf-actor="hop-girl"]'), hs = T.decor("chalk").map((b) => b.querySelector('[data-chalk="hopscotch"]')).find(Boolean);
      if (!g || !hs) return false;
      const a = __rect(g), b = __rect(hs), x = a.left + a.width / 2;
      return x >= b.left && x <= b.right && Math.abs(a.bottom - b.top) < 8;
    }, null, 20000);
  }, { mode: "window", cfg: cfg("day", "sunny", 22), timeout: 120000 });

  h.test("the day, hot and still: the kite droops; the boy eats an ice cream that drips onto the card", async (p) => {
    await until(p, (s) => document.querySelector(s + " .kr .kf"), GIRL, 15000);
    const droop = await p.evaluate((s) => document.querySelector(s + " .kr").getAnimations().some((a) => JSON.stringify(a.effect.getKeyframes()).includes("-3")), GIRL);
    assert.ok(droop, "the rig hangs low");
    await until(p, () => T.decor("bubble-boy")[0]?.querySelector("img.sp"), null, 60000); // the melted splat
  }, { mode: "window", cfg: cfg("day", "sunny", 33), timeout: 120000 });

  h.test("the day in the rain: puddles, no bubbles; the chalk washes away; the girls under umbrellas, one jumping in the puddles", async (p) => {
    await until(p, () => T.decor("puddles").length >= 1 && T.decor("chalk").length >= 1, null, 15000);
    // the puddles lie in the cards, from the top edge down
    assert.ok(await p.evaluate((id) => sfTest.DECOR.list.filter((d) => d.id === id).every((d) => d.boxes.size > 0 && [...d.boxes.values()].every((b) => b.y === Math.round(b.card.top) && b.h <= 8)), "puddles"));
    assert.equal(await p.evaluate(() => T.decor("bubble-boy").length), 0);
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), GIRL, 15000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s + " .kr"), GIRL), false, "the kite stays home");
    await until(p, () => T.decor("chalk").length === 0, null, 15000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="hop-girl"] img[data-look="umbrella"]'), null, 60000);
  }, { mode: "window", cfg: cfg("day", "rainy", 14), timeout: 120000 });

  h.test("the day in a storm: the kite reeled in, she hurries; then the children shelter under a card", async (p) => {
    await until(p, (s) => document.querySelector(s + " .kr .kk"), GIRL, 15000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s + " .kr .kf"), GIRL), false, "not flying");
    await until(p, () => T.decor("shelter").length === 1, null, 45000);
    const r = await p.evaluate(() => { const x = __rect(T.decor("shelter")[0]); return sfTest.DECOR.cards.some((k) => Math.abs(k.top + k.height - x.top) < 4); });
    assert.equal(r, true, "right under a card's bottom edge");
  }, { mode: "window", cfg: cfg("day", "lightning-rainy", 18), timeout: 90000 });

  h.test("the day at night: a lit kite, the boy's sparkler, fireflies", async (p) => {
    await until(p, (s) => document.querySelector(s + " .kr .kf .glow"), GIRL, 15000);
    await until(p, () => T.decor("bubble-boy")[0]?.querySelector(".glow") && T.decor("fireflies").length >= 1, null, 15000);
  }, { mode: "window", cfg: cfg("day", "clear-night", 18, "night"), timeout: 60000 });

  h.test("the day in the cold: coats and hats; the bubbles freeze", async (p) => {
    await until(p, (s) => document.querySelector(s), GIRL, 15000);
    const r = await p.evaluate((s) => { const S = sfTest.season("unu-iunie-ro").internals.sprites(); return document.querySelector(s + " img.st").getAttribute("src") === S["kite-coat"].url; }, GIRL);
    assert.equal(r, true);
    await until(p, () => { const S = sfTest.season("unu-iunie-ro").internals.sprites(); return T.decor("bubble-boy").some((b) => b.querySelector("img")?.getAttribute("src") === S.frozen.url); }, null, 20000);
  }, { mode: "window", cfg: cfg("day", "snowy", -2, "morning"), timeout: 60000 });

  h.test("afterglow, 2 June: a soft balloon caught on a corner, the kite stuck on a card, faded chalk; the scooter", async (p) => {
    await until(p, () => T.decor("caught-balloon").length === 1 && T.decor("stuck-kite").length === 1 && T.decor("chalk").length >= 1, null, 15000);
    const fade = await p.evaluate(() => +T.decor("chalk")[0].querySelector("[data-chalk]").style.opacity);
    assert.ok(fade > 0 && fade < 1, `faded (${fade})`);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="scooter"]'), null, 15000);
  }, { mode: "window", cfg: cfg("after", "sunny", 20), timeout: 60000 });

  h.test("afterglow, 3 June: the kite girl comes back for her kite and leaves with it", async (p) => {
    await until(p, () => T.decor("stuck-kite").length === 1, null, 15000);
    await until(p, (s) => document.querySelector(s), GIRL, 15000);
    await until(p, (s) => T.decor("stuck-kite").length === 0 && document.querySelector(s + " .kr .kk"), GIRL, 30000);
  }, { mode: "window", cfg: cfg("after:1", "sunny", 20), timeout: 60000 });

  h.test("on its real dates (31 May: the second lead-up day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), [ID, "lead", 1, 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-31" } } });
});
