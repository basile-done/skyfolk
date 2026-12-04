// Prvi maj on the mock dashboard: the eve (the tent carried in and pitched,
// the campers crawling in at night with a Z rising), 1 May (the grill master
// crawls out at dawn and lights the grill: smoke rises; the blanket and the
// sitting by day; rain: the blanket folded, faces in the tent doorway,
// steam; the lid off at every turn, the plate carried to the tent door; a
// storm: the lid on, no smoke; snow: hands warmed, nobody sits; dusk: by the
// embers, then into the glowing tent), 2 May at dusk (the tent comes down,
// he carries it rolled; a pack halted by a scroll goes on), the walk along the bottom without cards, the smoke
// never more than four wisps, and the real date. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "prvi-maj-rs";
const SUNNY = { condition: "sunny", phase: "afternoon", temperature: 16 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 16, ...wx } });
// Before the card starts: the sequence's chances forced (the show's test
// switch, internals.FORCE): r 0.9 no kid, r2 0.9 no morning wake-up.
const FORCE = ([r, r2]) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("prvi-maj-rs");
    if (s && s.internals) { s.internals.FORCE.r = r; s.internals.FORCE.r2 = r2; clearInterval(t); }
  }, 5);
};
const forced = (r, r2 = 0.9) => ({ init: FORCE, initArg: [r, r2] });
// Page helpers: the actors that can be seen (shown, on the screen), the frame
// a decoration (or an actor's body) shows, what it carries.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__decor = (id, fw) => { const b = T.decor(`prvi-maj-${id}`)[0], img = b && b.querySelector(".pic img"); return img ? __frame(img, fw) : null; };
  window.__body = (a) => __frame(a.querySelector("img.st"), parseFloat(a.style.width));
  window.__wears = (a, prop) => !!a.querySelector(`[data-look="${prop}"]`);
  window.__wisps = () => { const b = T.decor("prvi-maj-grill")[0]; return b ? b.querySelectorAll(".smk > *").length : 0; };
});
const TENT = 64, GRILL = 36, BLANKET = 60; // px a frame

describe("Prvi maj", () => {
  h.test("the eve: he carries the rolled tent in, she a sleeping bag; then the tent stands pitched on a card", async (p) => {
    await install(p);
    await until(p, () => __seen("griller").some((a) => __wears(a, "tentRoll")), null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
    await until(p, () => __seen("friend").some((a) => __wears(a, "bedroll")), null, 15000);
    await until(p, () => __decor("tent", 64) === 2, null, 30000);
    await until(p, () => __seen("griller").some((a) => __body(a) === 10), null, 30000); // they sit by it a while
  }, { mode: "window", cfg: cfg(`${ID}:lead`), ...forced(0.9), timeout: 90000 });

  h.test("the eve at night: after the pitch they crawl in; the tent glows and a Z rises from it", async (p) => {
    await install(p);
    await until(p, () => __decor("tent", 64) === 2, null, 40000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="griller"]') && T.decor("prvi-maj-tent")[0].querySelector(".glow"), null, 40000);
    await until(p, () => T.decor("prvi-maj-tent")[0].querySelector(".zed"), null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night" }), ...forced(0.9), timeout: 120000 });

  h.test("1 May at dawn: the grill master crawls out of the tent and lights the cold grill; smoke rises in its box", async (p) => {
    await install(p);
    await until(p, () => __decor("grill", 36) === 0 && __decor("tent", 64) != null, null, 15000);
    await until(p, () => __seen("griller").length === 1, null, 20000);
    await until(p, () => __decor("grill", 36) >= 1, null, 30000);
    await until(p, () => __wisps() > 0, null, 10000);
    await until(p, () => __seen("friend").length === 1, null, 20000); // he wakes the camp
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", temperature: 10 }), ...forced(0.9), timeout: 90000 });

  h.test("1 May, afternoon: the blanket is shaken out on a card and she sits down; she raises her cup once", async (p) => {
    await install(p);
    await until(p, () => T.decor("prvi-maj-blanket").length === 1, null, 15000);
    await until(p, () => __seen("friend").some((a) => __body(a) === 8), null, 40000);
    assert.equal(await p.evaluate(() => __decor("blanket", 60)), 2, "the basket, the flask and the cups on it");
    await until(p, () => __seen("friend").some((a) => __body(a) === 9), null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), ...forced(0.9), timeout: 90000 });

  h.test("1 May in the rain: the blanket stays folded, steam rises, and faces watch from the tent doorway", async (p) => {
    await install(p);
    await until(p, () => __decor("blanket", 60) === 4, null, 15000);
    await until(p, () => { const b = T.decor("prvi-maj-grill")[0]; return b && b.querySelector(".smk .steam"); }, null, 20000);
    assert.equal(await p.evaluate(() => !!T.decor("prvi-maj-grill")[0].querySelector(".smk .wisp")), false, "steam, not smoke");
    await until(p, () => __decor("tent", 64) === 7, null, 40000);
    await until(p, () => __seen("griller").some((a) => a.querySelector('[data-look="umbrella"]')), null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), ...forced(0.9), timeout: 90000 });

  h.test("1 May in the rain: the lid comes off at every turn of the tongs; he carries the plate to the tent door, where her face shows", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      let tongs = 0, shut = 0, plate = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 45000) {
        const g = __seen("griller")[0];
        if (g && __body(g) === 6) { tongs++; if (__decor("grill", 36) === 4) shut++; }
        if (g && __wears(g, "plate")) plate = true;
        if (plate && [7, 9].includes(__decor("tent", 64))) break;
        await new Promise((r) => setTimeout(r, 40));
      }
      return { tongs: tongs > 3, shut, plate, faces: __decor("tent", 64) };
    });
    assert.deepEqual(r, { tongs: true, shut: 0, plate: true, faces: 7 });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), ...forced(0.9), timeout: 90000 });

  h.test("1 May in snow: nobody sits; she warms her hands at the grill", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      let warm = false, sat = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 40000 && !warm) {
        const f = __seen("friend")[0], g = __seen("griller")[0];
        if (f && __body(f) === 10) warm = true;
        if ((f && [8, 9].includes(__body(f))) || (g && __body(g) === 10)) sat++;
        await new Promise((r) => setTimeout(r, 50));
      }
      return { warm, sat };
    });
    assert.deepEqual(r, { warm: true, sat: 0 });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "afternoon", temperature: -2 }), ...forced(0.9), timeout: 90000 });

  h.test("1 May at dusk: by the embers on the blanket, then into the tent, which glows", async (p) => {
    await install(p);
    await until(p, () => __seen("friend").some((a) => __body(a) === 8), null, 40000);
    await until(p, () => __seen("griller").some((a) => __body(a) === 10), null, 20000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor]') && T.decor("prvi-maj-tent")[0].querySelector(".glow"), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dusk", temperature: 14 }), ...forced(0.9), timeout: 120000 });

  h.test("2 May at dusk, a pack halted by a scroll: what was packed stays packed, and it ends with the tent rolled", async (p) => {
    await install(p);
    await until(p, () => T.decor("prvi-maj-tent").length === 1 && T.decor("prvi-maj-grill").length === 1, null, 15000);
    await until(p, () => T.decor("prvi-maj-grill").length === 0 && T.decor("prvi-maj-tent").length === 1, null, 60000);
    const r = await p.evaluate(async () => {
      const blanketGone = T.decor("prvi-maj-blanket").length === 0;
      await T.scrollBy(120);
      await new Promise((r) => setTimeout(r, 400));
      await T.scrollBy(-120);
      let back = 0, roll = false, done = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 80000 && !done) {
        if (T.decor("prvi-maj-grill").length || (blanketGone && T.decor("prvi-maj-blanket").length)) back++;
        roll = roll || __seen("griller").some((a) => __wears(a, "tentRoll"));
        done = roll && T.decor("prvi-maj-tent").length + T.decor("prvi-maj-blanket").length + T.decor("prvi-maj-grill").length === 0;
        await new Promise((r) => setTimeout(r, 60));
      }
      return { back, roll, done };
    });
    assert.deepEqual(r, { back: 0, roll: true, done: true });
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "partlycloudy", phase: "dusk" }), ...forced(0.9), timeout: 150000 });

  h.test("1 May in a storm: the grill's lid stays on and no smoke rises", async (p) => {
    await install(p);
    await until(p, () => __decor("grill", 36) === 4, null, 15000);
    const r = await p.evaluate(async () => {
      let n = 0, lid = true;
      const t0 = performance.now();
      while (performance.now() - t0 < 10000) { n += __wisps(); lid = lid && __decor("grill", 36) === 4; await new Promise((r) => setTimeout(r, 200)); }
      return { n, lid };
    });
    assert.deepEqual(r, { n: 0, lid: true });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("the smoke stays steady: never more than four wisps in the grill's box at once", async (p) => {
    await install(p);
    await until(p, () => __wisps() > 0, null, 20000);
    const most = await p.evaluate(async () => {
      let m = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 10000) { m = Math.max(m, __wisps()); await new Promise((r) => setTimeout(r, 200)); }
      return m;
    });
    assert.ok(most >= 1 && most <= 4, `${most} wisps`);
  }, { mode: "window", cfg: cfg(`${ID}:day`), ...forced(0.9), timeout: 60000 });

  h.test("2 May at dusk: the grill goes out, the blanket is rolled, the tent comes down and he carries it rolled", async (p) => {
    await install(p);
    await until(p, () => T.decor("prvi-maj-tent").length === 1, null, 15000);
    await until(p, () => T.decor("prvi-maj-tent").length === 0, null, 60000);
    await until(p, () => __seen("griller").some((a) => __wears(a, "tentRoll")), null, 15000);
    assert.equal(await p.evaluate(() => T.decor("prvi-maj-blanket").length + T.decor("prvi-maj-grill").length), 0, "the camp is gone");
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "partlycloudy", phase: "dusk" }), ...forced(0.9), timeout: 120000 });

  h.test("no cards: they walk along the bottom of the screen with what they carry", async (p) => {
    await install(p);
    const r = await (await until(p, () => {
      const a = __seen("griller")[0];
      return a ? { bottom: Math.abs(__rect(a).bottom - innerHeight) < 6, roll: __wears(a, "tentRoll") } : false;
    }, null, 20000)).jsonValue();
    assert.deepEqual(r, { bottom: true, roll: true });
  }, { mode: "window", cfg: cfg(`${ID}:lead`), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date (1 May 2028, this show alone): the day plays with the camp on the cards", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("prvi-maj-tent").length === 1 && T.decor("prvi-maj-grill").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-05-01", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
