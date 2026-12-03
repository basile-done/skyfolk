// Independence Day on the mock dashboard: the lead-up (a child strings the
// bunting card by card; in the small hours a parent checks it), the day (the
// morning parade, the afternoon cookout, the night's fireworks, the porch in
// rain, the walk home in the small hours) and the real date. Scrolling,
// dialogs, the keep-clear zone and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "independence-day";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-01-15", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// an actor standing on a card top (feet within a few px of a card's top edge)
const onCard = (p, name, timeout) => until(p, (sel) => {
  const a = document.querySelector(sel);
  if (!a) return false;
  const r = T.rect(a);
  return T.cards().some((c) => r.b >= c.t - 3 && r.b <= c.t + 5 && r.x >= c.l && r.x <= c.r);
}, actor(name), timeout);
describe("Independence Day", () => {
  h.test("lead-up: the child walks the cards and strings red, white and blue bunting behind (1–4 cards)", async (p) => {
    await onCard(p, "child", 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 1]);
    await until(p, () => T.decor("bunting").length >= 1, null, 30000);
    const r = await p.evaluate(() => ({ n: T.decor("bunting").length, pennants: T.decor("bunting")[0].querySelectorAll("img").length }));
    assert.ok(r.n >= 1 && r.n <= 4, `${r.n} strings`);
    assert.ok(r.pennants >= 2);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("lead-up, small hours: the bunting is already up; a parent walks along it with a lantern", async (p) => {
    await until(p, () => T.decor("bunting").length >= 1, null, 15000);
    await onCard(p, "parent", 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="parent"] .glow')));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]').length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the day, morning: bunting up; the parade marches over the cards (drummer, horn, the flag child, a bike)", async (p) => {
    await until(p, () => T.decor("bunting").length >= 1, null, 15000);
    await onCard(p, "drummer", 20000);
    // the followers come in on the drummer's trail
    for (const name of ["horn", "flag", "bike"]) await onCard(p, name, 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="flag"] img[data-look="handFlag"]')), "the small flag in the child's hand");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the day, afternoon: the cook at the grill and the picnic table on two cards; a child carries a plate", async (p) => {
    await until(p, () => T.decor("cook").length === 1 && T.decor("table").length === 1, null, 15000);
    // standing on card tops once they have grown in (re-measured if the page shifted)
    const [a, b] = await until(p, () => {
      const on = (id) => { const x = T.decor(id)[0], r = x && __rect(x); return r ? T.cards().findIndex((c) => Math.abs(c.t + 2 - r.bottom) < 3 && r.left >= c.l - 1 && r.right <= c.r + 1) : -1; };
      const k = [on("cook"), on("table")];
      return k[0] >= 0 && k[1] >= 0 && k;
    }, null, 10000).then((hd) => hd.jsonValue());
    assert.ok(a !== b, `cook on ${a}, table on ${b}`);
    await onCard(p, "child", 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="child"] img[data-look="plate"]')));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("the day, afternoon in rain: the cook grills under an umbrella; the child carries one too", async (p) => {
    await until(p, () => T.decor("cook").length === 1 && T.decor("cook")[0].querySelector("img.umbrella"), null, 15000);
    await onCard(p, "child", 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="umbrella"]')));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day at night: the family on the blanket; rockets go up and burst one at a time", async (p) => {
    await until(p, () => T.decor("blanket").length === 1, null, 15000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="rocket"]'), null, 20000);
    await until(p, () => document.querySelectorAll("#skyfolk-show [data-burst]").length >= 10, null, 10000);
    // small: every spark within ~70 px of the burst's centre, never more than two bursts' worth at once
    const most = await p.evaluate(async () => {
      let n = 0;
      for (let i = 0; i < 40; i++) { n = Math.max(n, document.querySelectorAll("#skyfolk-show [data-burst]").length); await T.sleep(100); }
      return n;
    });
    assert.ok(most <= 36, `${most} sparks at once`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 90000 });

  h.test("the day at night in rain: the fireworks are put off; the family waits under the porch", async (p) => {
    await until(p, () => T.decor("porch").length === 1, null, 15000);
    const fired = await p.evaluate(async () => {
      let n = 0;
      for (let i = 0; i < 120; i++) { n += document.querySelectorAll('#skyfolk-show [data-sf-actor="rocket"], #skyfolk-show [data-burst]').length; await T.sleep(100); }
      return n;
    });
    assert.equal(fired, 0, "no rocket, no burst");
    assert.equal(await p.evaluate(() => T.decor("blanket").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "night" }), timeout: 90000 });

  h.test("the day, small hours: it is over; a parent walks home with the folded blanket, no fireworks", async (p) => {
    await onCard(p, "parent", 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="parent"] img[data-look="folded"]')));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="rocket"]').length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("on its real date (4 July 2027, this show alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("bunting").length >= 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["usa"] }, preview: { date: "2027-07-04", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
