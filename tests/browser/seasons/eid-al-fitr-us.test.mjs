// Eid al-Fitr on the mock dashboard: what stands on the cards and what plays
// at each time of day, the visit with its embrace and gift at a relative's
// house, the visitors' paths, no figure on the house, the umbrellas out of
// doors and put away at the table, the table at dusk, and the walk along the
// bottom without cards or on one row of cards under the strip.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "eid-al-fitr-us";
const cfg = (wx) => ({ ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } }, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 15, ...wx } });
const install = (p) => p.evaluate((id) => {
  window.__I = sfTest.season(id).internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && getComputedStyle(a).visibility !== "hidden" && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__body = (a) => { const i = a.querySelector("img.st"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / i.parentElement.offsetWidth); };
  window.__flying = (name) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __I.sprites()[name].url);
  window.__look = (a, k) => { const w = a.querySelector(`[data-look="${k}"]`); return w ? getComputedStyle(w).visibility !== "hidden" : null; };
  // the house picture itself (not its glow), and the frame it shows
  window.__houseImg = () => { const b = T.decor("eid-house")[0]; return b ? [...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __I.sprites().house.url) : null; };
  window.__house = () => { const i = __houseImg(); return i ? __rect(i.parentElement.parentElement) : null; };
  window.__houseFrame = () => { const i = __houseImg(); return i ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / i.parentElement.offsetWidth) : -1; };
  // Every visitor, while shown, from the first one seen until the relative
  // has gone in again: how far from the house; it never grows (→ the steps
  // that went away from it).
  window.__paths = () => new Promise((done) => {
    const far = new Map(), bad = [], t0 = performance.now();
    let met = false;
    const tick = () => {
      const hr = __house();
      if (hr) for (const n of ["mum", "dad", "child"]) for (const a of __seen(n)) {
        const r = __rect(a), x = Math.abs((r.left + r.right) / 2 - (hr.left + hr.right) / 2), was = far.get(a);
        if (was != null && x > was + 2) bad.push(`${n} ${Math.round(was)} -> ${Math.round(x)}`);
        far.set(a, x);
      }
      const rel = __seen("relative").length > 0;
      met = met || rel;
      if ((met && !rel) || performance.now() - t0 > 70000) return done(met ? bad : ["no relative seen"]);
      setTimeout(tick, 40);
    };
    tick();
  });
}, ID);
// no standing figure reaches into the house or the table beside another
const clear = (p) => p.evaluate(() => {
  const house = __house();
  const bad = [];
  for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
    if (+getComputedStyle(a).opacity <= 0.5 || getComputedStyle(a).visibility === "hidden") continue;
    const r = __rect(a);
    if (house && Math.min(r.right, house.right) - Math.max(r.left, house.left) > 6 && Math.abs(r.bottom - house.bottom) < 12) bad.push(a.dataset.sfActor);
  }
  return bad;
});

describe("Eid al-Fitr", () => {
  h.test("small hours: the house, the mother alone, no child", async (p) => {
    await install(p);
    await until(p, () => __seen("mum").length === 1 && !!T.decor("eid-house")[0], null, 25000);
    assert.deepEqual(await clear(p), []);
    // over the whole scene, until the mother has gone in
    const kids = await p.evaluate(() => new Promise((done) => {
      let n = 0;
      const t0 = performance.now(), tick = () => {
        n = Math.max(n, document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]').length);
        if (!__seen("mum").length || performance.now() - t0 > 30000) return done(n);
        setTimeout(tick, 100);
      };
      tick();
    }));
    assert.equal(kids, 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: the child in morning clothes, then the new dress and the embrace", async (p) => {
    await install(p);
    await until(p, () => __seen("child").some((a) => a.querySelector("img.st").src === __I.sprites().childpj.url), null, 25000);
    await until(p, () => __seen("child").some((a) => a.querySelector("img.st").src === __I.sprites().child.url), null, 20000);
    await until(p, () => __seen("hug").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("morning: the parents sit at the table", async (p) => {
    await install(p);
    await until(p, () => ["mum", "dad"].every((n) => __seen(n).some((a) => __body(a) === __I.GF.sit)), null, 30000);
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("afternoon: the family walks towards a relative's house, embraces, the child gets the gift", async (p) => {
    await install(p);
    await p.evaluate(() => { window.__walked = __paths(); });
    await until(p, () => __seen("mum").length === 1 && __seen("child").length === 1, null, 30000);
    await until(p, () => __seen("hug").length === 1, null, 30000);
    assert.ok(await p.evaluate(() => __houseFrame() >= 8), "the relative's house, not the family's");
    await until(p, () => __flying("gift"), null, 30000);
    await until(p, () => __seen("child").some((a) => a.querySelector('[data-look="satchel"]')), null, 20000);
    await until(p, () => __seen("dad").length === 1, null, 20000);
    assert.deepEqual(await clear(p), []);
    assert.deepEqual(await p.evaluate(() => window.__walked), []);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("evening: the visit comes first, by a lit window", async (p) => {
    await install(p);
    await until(p, () => __seen("relative").length === 1, null, 40000);
    assert.ok(await p.evaluate(() => !!T.decor("eid-house")[0].querySelector(".glow")));
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("afternoon, after the visit: the fair, the child is given a balloon animal", async (p) => {
    await install(p);
    await until(p, () => __flying("dog"), null, 80000);
    assert.ok(await p.evaluate(() => __seen("child").length === 1 && !!document.querySelector('#skyfolk-show [data-look="bunch"]')));
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon" }), timeout: 150000 });

  h.test("evening, after the visit: the family at the table, the child's gift on it", async (p) => {
    await install(p);
    await until(p, () => ["mum", "dad"].every((n) => __seen(n).some((a) => __body(a) === __I.GF.sit)), null, 80000);
    assert.ok(await p.evaluate(() => __houseFrame() >= 0 && __houseFrame() < 8), "the family's own house");
    assert.ok(await p.evaluate(() => [...T.decor("eid-house")[0].querySelectorAll("img")].some((i) => i.getAttribute("src") === __I.sprites().table.url && new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 === -4 * i.parentElement.offsetWidth)));
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 150000 });

  h.test("dusk, after the visit: the family at the laid table", async (p) => {
    await install(p);
    await until(p, () => ["mum", "dad"].every((n) => __seen(n).some((a) => __body(a) === __I.GF.sit)), null, 80000);
    assert.ok(await p.evaluate(() => __houseFrame() >= 0 && __houseFrame() < 8), "the family's own house");
    assert.ok(await p.evaluate(() => [...T.decor("eid-house")[0].querySelectorAll("img")].some((i) => i.getAttribute("src") === __I.sprites().table.url)), "the table");
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "partlycloudy", phase: "dusk" }), timeout: 150000 });

  h.test("one row of cards under the strip: the house on a stand-in card, the family along the bottom edge", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const tied = new Set(), t0 = performance.now();
      let hug = false, standIn = false, house = false;
      while (!hug && performance.now() - t0 < 60000) {
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) if (+getComputedStyle(a).opacity > 0.05 && "sfTied" in a.dataset) tied.add(a.dataset.sfActor);
        hug = hug || __seen("hug").length > 0;
        standIn = standIn || !!sfTest.DECOR.cards.standIn;
        house = house || !!T.decor("eid-house")[0];
        await T.sleep(100);
      }
      return { hug, standIn, house, tied: [...tied] };
    });
    assert.deepEqual(r, { hug: true, standIn: true, house: true, tied: [] });
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), query: { sections: "4", tiles: "1", cols: "1", stack: "0" }, timeout: 120000 });

  h.test("rain: the family walks under umbrellas", async (p) => {
    await install(p);
    await until(p, () => __seen("mum").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("rain: the umbrella is out at the door and put away at the table", async (p) => {
    await install(p);
    await until(p, () => __seen("mum").some((a) => __body(a) !== __I.GF.sit && __look(a, "umbrella") === true), null, 30000);
    await until(p, () => __seen("mum").some((a) => __body(a) === __I.GF.sit && __look(a, "umbrella") === false), null, 30000);
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("no cards: the family walks along the bottom and embraces; no house", async (p) => {
    await install(p);
    await until(p, () => __seen("hug").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => !!T.decor("eid-house")[0]), false);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 90000 });
});
