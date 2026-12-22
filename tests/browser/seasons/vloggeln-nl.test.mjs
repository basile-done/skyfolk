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

  h.test("morning: a wagon at a low pile, which rises", async (p) => {
    await install(p);
    await until(p, () => T.decor("stapel").length === 1 && __seen("wagon").length === 1 && __seen("forker").length === 1, null, 30000);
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
  }, opt(cfg("afternoon")));

  h.test("dusk: a child lifted above its grown-up three times and set down", async (p) => {
    await install(p);
    await until(p, () => __seen("child").length >= 1 && __seen("parent").length >= 1, null, 30000);
    const lifts = await p.evaluate(async () => {
      const ground = __seen("parent")[0].y;
      let n = 0, up = false;
      const end = performance.now() + 25000;
      while (performance.now() < end && __seen("child").length) {
        const c = __seen("child")[0];
        if (!up && c && ground - c.y > 14) { up = true; n++; }
        if (up && c && ground - c.y < 4) up = false;
        if (n === 3 && !up) break;
        await T.sleep(60);
      }
      return { n, up };
    });
    assert.deepEqual(lifts, { n: 3, up: false });
  }, opt(cfg("dusk", { condition: "clear-night" })));

  h.test("evening: the pile, two of the eight and townsfolk", async (p) => {
    await install(p);
    await until(p, () => T.decor("stapel").length === 1 && __seen("poaskearl").length === 2 && __seen("townsfolk").length >= 1, null, 30000);
  }, opt(cfg("night", { condition: "clear-night", rising: false })));

  h.test("no cards: the eight walk hand in hand along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("poaskearl").length >= 2 && __seen("poaskearl").every((q) => q.y > innerHeight - 12), null, 40000);
  }, { ...opt(cfg("afternoon")), query: { tiles: "0", stack: "0" } });
});
