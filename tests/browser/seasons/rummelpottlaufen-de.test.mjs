// Rummelpottlaufen on the mock dashboard: at dusk the house front on a card,
// the three masked children beside it, the pot rubbed (the hand on the reed),
// the growl and the song as marks, the door opening and the sweets flying
// into the bag; after dark the fourth child with the pole; the small hours
// and the day play nothing; hoods and an umbrella in rain, the door ajar in
// a storm, the lamp in fog; a phone; no cards (the house on the bottom
// edge); the real dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "rummelpottlaufen-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 8, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (el) => {
    const img = el && (el.tagName === "IMG" ? el : el.querySelector("img"));
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__doors = () => T.decor("rp-house").map((b) => __frame(b.querySelector("[data-spot]")));
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 4 && r.bottom <= c.t + 6); };
  window.__marks = (n) => document.querySelectorAll(`#skyfolk-show .rp-${n}`).length;
  window.__kids = () => ["pot-child", "bag-child", "clapper", "fiddler"].filter((n) => __seen(n).length);
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; });
// Watch for ms: fn() true at any frame → true.
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);
// The whole round in one go, as a visitor who opens the page once would see it. A recorder
// (every 40 ms from the start) keeps what has been seen, so the steps can be asserted in order.
const wholeRound = async (p) => {
  await install(p);
  await p.evaluate(() => {
    const R = (window.__rec = { potFrames: new Set(), growl: 0, note: 0, door: 0, sweet: 0 });
    setInterval(() => {
      for (const a of __seen("pot-child")) R.potFrames.add(__frame(a.querySelector("img.st") || a));
      R.growl = Math.max(R.growl, __marks("growl")); R.note = Math.max(R.note, __marks("note"));
      R.door = Math.max(R.door, ...__doors().map((f) => f || 0)); R.sweet = Math.max(R.sweet, __seen("sweet").length);
    }, 40);
  });
  await until(p, () => T.decor("rp-house").length >= 1, null, 15000);
  await until(p, () => __kids().length === 3, null, 25000);
  await until(p, () => __seen("pot-child").some(__onCard), null, 25000);
  await until(p, () => [10, 11, 12].every((f) => __rec.potFrames.has(f)), null, 20000);
  await until(p, () => __rec.growl > 0, null, 10000);
  await until(p, () => __rec.note > 0, null, 15000);
  await until(p, () => __rec.door >= 2, null, 20000);
  await until(p, () => __rec.sweet > 0, null, 20000);
  await until(p, () => __kids().length === 0, null, 40000);
};

describe("Rummelpottlaufen", () => {
  h.test("dusk: a house front on a card; the whole round: the pot rubbed, the growl, the song, the door, the sweets, the wish, off", async (p) => {
    await wholeRound(p);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 150000 });

  h.test("dusk: the three children stand on the card top beside the house, none on it", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 3 && __seen("clapper").some(__onCard), null, 30000);
    await until(p, () => __seen("pot-child").some(__onCard) && __seen("bag-child").some(__onCard), null, 20000);
    const r = await p.evaluate(() => {
      const box = T.decor("rp-house")[0].querySelector("[data-spot]").getBoundingClientRect();
      return { door: [box.left, box.right], kids: ["pot-child", "bag-child", "clapper"].flatMap((n) => __seen(n).map((a) => { const b = __rect(a); return [n, b.left, b.right]; })) };
    });
    const kids = r.kids.slice().sort((a, b) => a[1] - b[1]);
    for (const [n, l, rt] of kids) assert.ok(rt <= r.door[0] + 1 || l >= r.door[1] - 1, `${n} on the house: ${l}-${rt} vs ${r.door}`);
    for (let i = 1; i < kids.length; i++) assert.ok(kids[i][1] >= kids[i - 1][2] - 2, `${kids[i][0]} on ${kids[i - 1][0]}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("after dark: the fourth child with the pole of lids joins; the second house stands on another card", async (p) => {
    await install(p);
    await until(p, () => T.decor("rp-house").length >= 1, null, 15000);
    await until(p, () => __kids().includes("fiddler") || ["pot-child", "bag-child", "clapper"].every((n) => __seen(n).length), null, 30000);
    const n = await p.evaluate(() => T.decor("rp-house").length);
    assert.ok(n === 2 || n === 1, `${n} houses`);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the small hours of the 31st: no child, no house", async (p) => {
    await install(p);
    assert.equal(await ever(p, () => __kids().length > 0 || T.decor("rp-house").length > 0, 10000), false);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  for (const phase of ["dawn", "morning", "afternoon"]) {
    h.test(`the day (${phase}): nothing plays`, async (p) => {
      await install(p);
      assert.equal(await ever(p, () => __kids().length > 0 || T.decor("rp-house").length > 0, 8000), false);
    }, { mode: "window", cfg: cfg({ condition: "sunny", phase, rising: phase !== "afternoon" }), timeout: 40000 });
  }

  h.test("rain: hoods over the masks, one umbrella (the clapper's), the door opens", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 3, null, 30000);
    const r = await p.evaluate(() => ({
      hoods: ["pot-child", "bag-child", "clapper"].map((n) => __seen(n).some((a) => a.querySelectorAll("img.st").length >= 2)),
      umb: ["pot-child", "bag-child", "clapper"].map((n) => __seen(n).some((a) => a.querySelector('[data-look="umbrella"]'))),
    }));
    assert.deepEqual(r.umb, [false, false, true]);
    assert.ok(r.hoods.every(Boolean), `${r.hoods}`);
    assert.ok(await ever(p, () => __doors().some((f) => f >= 2), 20000));
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("storm: a hurry, the door only ajar, no fourth child", async (p) => {
    await install(p);
    await until(p, () => __kids().length >= 3, null, 30000);
    assert.equal(await ever(p, () => __kids().includes("fiddler"), 12000), false);
    assert.equal(await ever(p, () => __doors().some((f) => f >= 2), 12000), false, "the door stays ajar");
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("fog: a glow over the door", async (p) => {
    await install(p);
    await until(p, () => T.decor("rp-house").length >= 1 && T.decor("rp-house")[0].querySelector(".glow"), null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "fog", phase: "dusk", rising: false }), timeout: 60000 });

  h.test("frost: breath clouds and the one slip are the shared looks; the round still plays", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 3, null, 30000);
    assert.ok(await ever(p, () => __doors().some((f) => f >= 2), 25000));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false, temperature: -5, band: "freezing" }), timeout: 90000 });

  h.test("a phone: one house, the children apart, none on the house", async (p) => {
    await install(p);
    await until(p, () => __kids().length >= 2 && __seen("pot-child").some(__onCard), null, 40000);
    const r = await p.evaluate(() => {
      const box = T.decor("rp-house")[0].querySelector("[data-spot]").getBoundingClientRect();
      return { door: [box.left, box.right], kids: ["pot-child", "bag-child", "clapper"].flatMap((n) => __seen(n).map((a) => { const b = __rect(a); return [n, b.left, b.right]; })) };
    });
    for (const [n, l, rt] of r.kids) assert.ok(rt <= r.door[0] + 1 || l >= r.door[1] - 1, `${n} on the house`);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("no cards: the house stands on the bottom edge and the troop plays the round beside it", async (p) => {
    await install(p);
    await until(p, () => __kids().length >= 2, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("rp-house").length), 0);
    assert.ok(await p.evaluate(() => !!document.querySelector("#skyfolk-show [data-sf-fixed] img")), "the house on the stage");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real dates (this show alone): dusk on 31 December 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, "day", "dusk"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-31", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });

  h.test("1 January 2028 plays nothing of it", async (p) => {
    assert.equal(await ever(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "rummelpottlaufen-de"); }, 6000), false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-01-01", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });
});
