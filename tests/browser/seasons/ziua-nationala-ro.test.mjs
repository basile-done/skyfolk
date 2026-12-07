// 1 Decembrie on the mock dashboard: the lead-up (a child strings bunting
// card by card), the day (the hora on the cards, bunting, the flag child and
// the pot, the fly-past by day or fireworks at night) and the afterglow (a
// dancer walks home humming, the last pennant flutters away). Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ziua-nationala-ro";
const SUNNY = { condition: "sunny", phase: "afternoon" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-07-01", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// an actor standing on a card top (feet within a few px of a card's top edge)
const onCard = (p, name, timeout) => until(p, (sel) => {
  const a = document.querySelector(sel);
  if (!a) return false;
  const r = T.rect(a);
  return T.cards().some((c) => r.b >= c.t - 3 && r.b <= c.t + 5 && r.x >= c.l && r.x <= c.r);
}, actor(name), timeout);

describe("1 Decembrie", () => {
  h.test("lead-up, first day: the child walks the cards and strings bunting behind (1–3 cards)", async (p) => {
    await onCard(p, "child", 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    await until(p, () => T.decor("bunting").length >= 1, null, 30000);
    const r = await p.evaluate(() => ({ n: T.decor("bunting").length, pennants: T.decor("bunting")[0].querySelectorAll("img").length }));
    assert.ok(r.n >= 1 && r.n <= 3, `${r.n} strings`);
    assert.ok(r.pennants >= 2);
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("lead-up, second day: two strings are already up when the window starts", async (p) => {
    await until(p, () => T.decor("bunting").length >= 2, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.daysToDay]; }), ["lead", 1, 1]);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="child"]'), null, 20000);
    assert.ok(await p.evaluate(() => T.decor("bunting").length <= 6));
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 90000 });

  h.test("the day: bunting, the flag child and the pot on the cards; the hora dances on a card; then the tricolour fly-past", async (p) => {
    await until(p, () => T.decor("bunting").length >= 2 && T.decor("flag-kid").length === 1 && T.decor("pot").length === 1, null, 15000);
    // standing on card tops (re-measured if the page shifted after the first draw)
    const deco = await until(p, () => {
      const kid = T.decor("flag-kid")[0], pot = T.decor("pot")[0], b = T.decor("bunting");
      if (!kid || !pot) return false;
      const card = (el) => { const r = __rect(el); return T.cards().find((c) => Math.abs(c.t + 2 - r.bottom) < 2 && r.left >= c.l - 1 && r.right <= c.r + 1); };
      const d = { strings: b.length, onCards: b.every((x) => card(x)), kid: !!card(kid), pot: !!card(pot), apart: card(kid) !== card(pot) };
      return d.onCards && d.kid && d.pot && d.apart && d;
    }, null, 10000).then((hd) => hd.jsonValue());
    assert.ok(deco.strings <= 8 && deco.onCards && deco.kid && deco.pot && deco.apart, JSON.stringify(deco));
    await onCard(p, "hora", 15000);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="plane"]').length === 3, null, 45000);
    // smoke in the three colours follows them
    await until(p, () => document.querySelectorAll("#skyfolk-show .pt").length > 10, null, 5000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 120000 });

  h.test("the day at night: fireworks instead of the fly-past; the dancers carry a glow", async (p) => {
    await onCard(p, "hora", 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="hora"] .glow')));
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="firework"]'), null, 45000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="plane"]').length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 120000 });

  h.test("the day in rain: the dancers share two umbrellas; in snow: snow on their heads and caps on the cards", async (p) => {
    await onCard(p, "hora", 20000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="hora"] [data-look="umbrella"]').length), 2);
    await p.evaluate(() => wb.setPreview({ date: "2026-07-01", condition: "snowy", phase: "afternoon" }));
    await until(p, () => T.capsEl() && T.decor("snow-caps").length > 1, null, 10000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="hora"] [data-look="snow"]'), null, 90000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 150000 });

  h.test("afterglow, first day: sagging bunting with gaps; a dancer walks home humming", async (p) => {
    await onCard(p, "walker", 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; }), ["after", 0]);
    await until(p, () => T.stage().querySelectorAll(":scope > img").length > 0, null, 5000); // a note
    assert.ok(await p.evaluate(() => T.decor("bunting").length >= 1 && T.decor("bunting").length <= 4));
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 90000 });

  h.test("afterglow, second day: the last pennant comes loose and flutters away, leaving a bare string", async (p) => {
    await until(p, () => T.decor("bunting").length === 1 && T.decor("bunting")[0].querySelectorAll("img").length === 1, null, 15000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="pennant"]'), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("bunting")[0].querySelectorAll("img").length), 0, "a bare string");
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="pennant"]'), null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`), timeout: 90000 });

  h.test("on its real date (1 Dec 2026, this season alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("bunting").length >= 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-01", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
