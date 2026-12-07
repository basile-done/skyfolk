// Independence Day on the mock dashboard: the lead-up (in the small hours a
// parent walks the bare cards with a lantern; by day a child strings the
// bunting card by card; at night the parent checks it), the day (the small
// hours' check before the parade, the morning parade, the afternoon cookout
// and the porch in a storm, the night's fireworks, glows in fog, the porch in
// rain) and the real date. Scrolling,
// dialogs, the keep-clear zone and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "independence-day-us";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-01-15", ...wx } });
// The shared fireworks family marks every piece [data-fw] (rocket, trail, bloom, spark, tail, glow) with its burst's [data-fw-id].
const ROCKET = '#skyfolk-show [data-fw="rocket"]', BURST = '#skyfolk-show [data-fw]:not([data-fw="rocket"]):not([data-fw="trail"])';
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

  h.test("lead-up, small hours (before the day's dawn): no bunting yet; a parent walks the cards with a lantern", async (p) => {
    await onCard(p, "parent", 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="parent"] .glow')));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]').length), 0);
    assert.equal(await p.evaluate(() => T.decor("bunting").length), 0, "nothing strung yet");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("lead-up, evening night: the bunting is up (1–4 cards); the parent checks it with a lantern", async (p) => {
    await until(p, () => T.decor("bunting").length >= 1, null, 15000);
    await onCard(p, "parent", 20000);
    assert.ok(await p.evaluate(() => T.decor("bunting").length <= 4));
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="parent"] .glow')));
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the day, morning: bunting up; the parade marches over the cards (drummer, horn, the flag child, a bike)", async (p) => {
    await until(p, () => T.decor("bunting").length >= 1, null, 15000);
    await onCard(p, "drummer", 20000);
    // the followers come in on the drummer's trail
    for (const name of ["horn", "flag", "bike"]) await onCard(p, name, 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="flag"] img[data-look="handFlag"]')), "the small flag in the child's hand");
    // spread out: on the same card row, neighbours on the trail barely overlap
    const worst = await p.evaluate(async () => {
      let w = 0;
      const names = ["drummer", "horn", "flag", "bike"];
      for (let i = 0; i < 30; i++) {
        const r = names.map((n) => { const a = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); return a && +getComputedStyle(a).opacity > 0.5 && T.rect(a); });
        for (let j = 1; j < r.length; j++) {
          const a = r[j - 1], b = r[j];
          if (!a || !b || Math.abs(a.b - b.b) > 3) continue;
          const lo = Math.max(a.l, b.l), hi = Math.min(a.l + a.w, b.l + b.w);
          w = Math.max(w, (hi - lo) / Math.min(a.w, b.w));
        }
        await T.sleep(150);
      }
      return w;
    });
    assert.ok(worst < 0.5, `neighbours overlap by ${Math.round(worst * 100)} %`);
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

  h.test("the day, afternoon in a storm: the cookout moves under the porch", async (p) => {
    await until(p, () => T.decor("porch").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("cook").length + T.decor("table").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("the day, afternoon in rain: the cook grills under an umbrella; the child carries one too", async (p) => {
    await until(p, () => T.decor("cook").length === 1 && T.decor("cook")[0].querySelector("img.umbrella"), null, 15000);
    await onCard(p, "child", 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="umbrella"]')));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day at night: the family on the blanket; rockets go up and burst one at a time", async (p) => {
    await until(p, () => T.decor("blanket").length === 1, null, 15000);
    await until(p, (s) => document.querySelector(s), ROCKET, 20000);
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} img`), ROCKET), "the rocket is the show's painted picture");
    await until(p, (s) => document.querySelectorAll(s).length >= 10, BURST, 10000);
    // one burst at a time (the pieces of one burst share an id; no rocket while a burst is in the sky), at least three rockets
    const seen = await p.evaluate(async ([ROCKET, BURST]) => {
      let most = 0, both = 0, trail = 0, bloom = 0, dots = 0;
      const rockets = new Set();
      for (let i = 0; i < 260 && rockets.size < 3; i++) {
        const b = new Set([...document.querySelectorAll(BURST)].map((e) => e.dataset.fwId)), r = [...document.querySelectorAll(ROCKET)];
        trail += document.querySelectorAll('#skyfolk-show [data-fw="trail"]').length;
        bloom += document.querySelectorAll('#skyfolk-show [data-fw="bloom"]').length;
        dots += [...document.querySelectorAll('#skyfolk-show [data-fw="tail"]')].filter((e) => e.offsetWidth < 12).length;
        most = Math.max(most, b.size);
        if (b.size && r.some((e) => !b.has(e.dataset.fwId))) both++;
        for (const e of r) rockets.add(e.dataset.fwId);
        await T.sleep(100);
      }
      return { most, both, trail, bloom, dots, rockets: rockets.size };
    }, [ROCKET, BURST]);
    assert.deepEqual([seen.trail, seen.bloom, seen.dots], [0, 0, 0], "no trail, no bloom, streak tails only");
    assert.ok(seen.most <= 1, `${seen.most} bursts at once`);
    assert.equal(seen.both, 0, "the next rocket waits for the last burst");
    assert.ok(seen.rockets >= 3, `${seen.rockets} rockets`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 90000 });

  h.test("the day at night in rain: the fireworks are put off; the family waits under the porch", async (p) => {
    await until(p, () => T.decor("porch").length === 1, null, 15000);
    const fired = await p.evaluate(async () => {
      let n = 0;
      for (let i = 0; i < 120; i++) { n += document.querySelectorAll("#skyfolk-show [data-fw]").length; await T.sleep(100); }
      return n;
    });
    assert.equal(fired, 0, "no rocket, no burst");
    assert.equal(await p.evaluate(() => T.decor("blanket").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "night" }), timeout: 90000 });

  h.test("the day at night in fog: rockets go up and open as soft glows, no sparks", async (p) => {
    await until(p, (s) => document.querySelector(s), ROCKET, 20000);
    await until(p, (s) => document.querySelectorAll(s).length >= 1, BURST, 10000);
    const r = await p.evaluate(async (BURST) => {
      let most = 0, small = 0;
      for (let i = 0; i < 25; i++) {
        const all = [...document.querySelectorAll(BURST)];
        most = Math.max(most, all.length);
        small += all.filter((e) => e.offsetWidth < 50).length;
        await T.sleep(100);
      }
      return { most, small };
    }, BURST);
    assert.ok(r.most <= 3, `${r.most} glows at once (one per colour of a burst)`);
    assert.equal(r.small, 0, "no sparks in fog");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "fog", phase: "night" }), timeout: 90000 });

  h.test("the day, small hours (before the parade): the bunting is up, a parent checks it; no blanket, no fireworks", async (p) => {
    await until(p, () => T.decor("bunting").length >= 1, null, 15000);
    await onCard(p, "parent", 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="parent"] .glow')));
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fw]").length + T.decor("blanket").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("on its real date (4 July 2027, this show alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("bunting").length >= 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["usa"] }, preview: { date: "2027-07-04", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
