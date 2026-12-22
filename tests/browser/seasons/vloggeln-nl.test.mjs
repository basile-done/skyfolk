// Vlöggeln on the mock dashboard: each time of day its own scene.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vloggeln-nl";
const cfg = (phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview: { date: "2027-03-28", condition: "sunny", phase, temperature: 11, ...o } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].map((a) => {
    const r = a.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.bottom, o: +getComputedStyle(a).opacity };
  }).filter((q) => q.o > 0.9 && q.x > 0 && q.x < innerWidth);
});
const opt = (c) => ({ mode: "window", cfg: c, timeout: 120000 });

describe("vloggeln-nl", () => {
  h.test("small hours: eight men beside the church, no child", async (p) => {
    await install(p);
    await until(p, () => T.decor("kerk").length === 1 && __seen("poaskearl").length === 8, null, 30000);
    assert.equal(await p.evaluate(() => __seen("child").length), 0);
  }, opt(cfg("night", { condition: "clear-night", rising: true })));

  h.test("morning: a wagon at a low pile, which rises; no child", async (p) => {
    await install(p);
    await until(p, () => T.decor("stapel").length === 1 && __seen("wagon").length === 1 && __seen("forker").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]').length), 0);
    const before = await p.evaluate(() => T.decor("stapel")[0].querySelector("img").parentElement.innerHTML);
    await until(p, (b) => T.decor("stapel")[0] && T.decor("stapel")[0].querySelector("img").parentElement.innerHTML !== b, before, 40000);
    assert.ok(await p.evaluate(() => sfTest.SHOW.run.owner.vlDate.st.wagons >= 1));
  }, opt(cfg("morning", { rising: true })));

  h.test("afternoon: the eight take hands and townsfolk link on behind, one unbroken pitch", async (p) => {
    await install(p);
    await until(p, () => __seen("poaskearl").length >= 4 && __seen("townsfolk").length >= 2, null, 40000);
    const gaps = await p.evaluate(() => {
      const all = [...__seen("poaskearl"), ...__seen("townsfolk")], rows = {};
      for (const q of all) (rows[Math.round(q.y / 8)] ||= []).push(q.x);
      return Object.values(rows).flatMap((xs) => xs.sort((a, b) => a - b).slice(1).map((x, i) => x - xs[i]));
    });
    assert.ok(gaps.length >= 4 && gaps.every((g) => Math.abs(g - 24) <= 2), `gaps: ${gaps.map(Math.round)}`);
    assert.ok(await p.evaluate(() => T.decor("poort-a").length === 1 && T.decor("stapel").length === 1));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]').length), 0);
  }, opt(cfg("afternoon")));

  h.test("dusk: a child beside its grown-up, lifted over its head three times and set down beside it", async (p) => {
    await install(p);
    await until(p, () => __seen("child").length >= 1 && __seen("parent").length >= 1, null, 30000);
    const lifts = await p.evaluate(async () => {
      // the grown-up's head top, with its outline: 36 px over its feet
      const HEAD = 36, nearest = (c) => __seen("parent").sort((a, b) => Math.abs(a.x - c.x) - Math.abs(b.x - c.x))[0];
      const c0 = __seen("child")[0], g = nearest(c0), side = c0.x - g.x;
      let n = 0, up = false;
      const end = performance.now() + 25000;
      while (performance.now() < end && __seen("child").length) {
        const c = __seen("child").sort((a, b) => Math.abs(a.x - c0.x) - Math.abs(b.x - c0.x))[0];
        if (!up && c && g.y - c.y >= HEAD && Math.abs(c.x - g.x) <= 3) { up = true; n++; }
        if (up && c && g.y - c.y < 2 && Math.abs(c.x - c0.x) <= 1) up = false;
        if (n === 3 && !up) break;
        await T.sleep(40);
      }
      return { n, up, beside: Math.abs(side) >= 14 && Math.abs(side) <= 18 };
    });
    assert.deepEqual(lifts, { n: 3, up: false, beside: true });
  }, opt(cfg("dusk", { condition: "clear-night" })));

  h.test("evening: the pile, two of the eight and townsfolk", async (p) => {
    await install(p);
    await until(p, () => T.decor("stapel").length === 1 && __seen("poaskearl").length === 2 && __seen("townsfolk").length >= 1, null, 30000);
  }, opt(cfg("night", { condition: "clear-night", rising: false })));

  h.test("one row of cards under the strip: the eight on the bottom edge, not on the cards", async (p) => {
    await install(p);
    await until(p, () => __seen("poaskearl").length >= 2, null, 40000);
    const off = await p.evaluate(async () => {
      let n = 0;
      for (let i = 0; i < 40; i++) { n += __seen("poaskearl").filter((q) => q.y <= innerHeight - 12).length; await T.sleep(60); }
      return n;
    });
    assert.equal(off, 0, "none stands on a card of the row");
  }, { ...opt(cfg("afternoon")), query: { sections: "4", tiles: "2", stack: "0" } });

  h.test("no cards: the eight walk hand in hand along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("poaskearl").length >= 2 && __seen("poaskearl").every((q) => q.y > innerHeight - 12), null, 40000);
  }, { ...opt(cfg("afternoon")), query: { tiles: "0", stack: "0" } });
});
