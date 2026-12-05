// Caretos de Podence on the mock dashboard: the run with the copied leap and
// the door (Sunday morning), the band let in and the house ringing (Monday
// afternoon), the scroll from the balcony (Monday dusk and night), the masks
// off (Tuesday dusk, and in the heat), the suit on its peg (Tuesday night),
// the weather (snow shaken off, no umbrellas in rain, the storm's shelter),
// no cards, and the real dates. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "caretos-pt";
// a regional show: switched on with the Portugal calendar
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (k, wx) => ({ ...ON, seasonal_preview: `${ID}:day:${k}`, preview: { date: "2026-12-01", temperature: 10, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__actorFrame = (a) => { const m = new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform); return Math.round(-m.m41 / parseFloat(a.style.width)); };
  window.__frameOf = (el) => {
    const img = el && el.querySelector("img");
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__box = (id) => T.decor(id)[0] || null;
  window.__door = () => { const b = __box("door"); return b ? __frameOf(b.querySelector("[data-casa]")) : null; };
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 4 && r.bottom <= c.t + 8); };
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.phase]; });
// Watch for ms: fn() true at any frame → true.
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);

describe("Caretos de Podence", () => {
  h.test("Sunday morning: Caretos and a child on the card tops; one door; a bell mark rises; the door opens", async (p) => {
    await install(p);
    await until(p, () => T.decor("door").length === 1, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0, "morning"]);
    await until(p, () => __seen("careto").some(__onCard) && __seen("facanito").some(__onCard), null, 30000);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="careto"] .ct-clang'), null, 15000);
    await until(p, () => __door() > 0, null, 60000);
  }, { mode: "window", cfg: cfg(0, { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("Monday afternoon: every Careto goes in at the shut door while the child stays outside; the house rings", async (p) => {
    await install(p);
    await until(p, () => __box("door"), null, 15000);
    await until(p, () => __all("careto").length > 0 && __all("careto").every((a) => +getComputedStyle(a).opacity < 0.05) && __door() === 0 && __seen("facanito").length > 0, null, 90000);
    await until(p, () => !!__box("door").querySelector(".ct-clang"), null, 5000);
  }, { mode: "window", cfg: cfg(1, { condition: "partlycloudy", phase: "afternoon" }), timeout: 150000 });

  h.test("Monday night: the balcony; the scroll reaches the card top", async (p) => {
    await install(p);
    await until(p, () => __box("balcony"), null, 15000);
    await until(p, () => { const r = __box("balcony").querySelector("[data-rolo]"); return r && __frameOf(r) === 3; }, null, 90000);
  }, { mode: "window", cfg: cfg(1, { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("Monday dusk: the scroll is read to its second length, not to the card top", async (p) => {
    await install(p);
    await until(p, () => __box("balcony"), null, 15000);
    await until(p, () => { const r = __box("balcony").querySelector("[data-rolo]"); return r && __frameOf(r) === 2; }, null, 90000);
    assert.equal(await ever(p, () => { const b = __box("balcony"), r = b && b.querySelector("[data-rolo]"); return !!r && __frameOf(r) === 3; }, 8000), false);
  }, { mode: "window", cfg: cfg(1, { condition: "cloudy", phase: "dusk" }), timeout: 120000 });

  h.test("Tuesday dusk: a Careto takes the mask off", async (p) => {
    await install(p);
    await until(p, () => __seen("careto").some((a) => __actorFrame(a) === 10), null, 90000);
  }, { mode: "window", cfg: cfg(2, { condition: "cloudy", phase: "dusk" }), timeout: 120000 });

  h.test("Tuesday evening: the peg goes from bare to full; only the lad and a child, no Careto", async (p) => {
    await install(p);
    await until(p, () => __box("peg") && __frameOf(__box("peg").querySelector("[data-cabide]")) === 0, null, 15000);
    const seen = await p.evaluate(async () => {
      const names = new Set();
      for (let t = 0; t < 30000; t += 100) {
        document.querySelectorAll("#skyfolk-show [data-sf-actor]").forEach((a) => names.add(a.dataset.sfActor));
        const b = __box("peg");
        if (b && __frameOf(b.querySelector("[data-cabide]")) === 2) return [...names];
        await new Promise((r) => setTimeout(r, 100));
      }
      return null;
    });
    assert.ok(seen, "the peg is full");
    assert.ok(seen.includes("rapaz") && !seen.includes("careto"), `${seen}`);
  }, { mode: "window", cfg: cfg(2, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("Tuesday small hours: no child; the peg full", async (p) => {
    await install(p);
    await until(p, () => __seen("rapaz").length > 0, null, 30000);
    assert.equal(await p.evaluate(() => __frameOf(__box("peg").querySelector("[data-cabide]"))), 2);
    assert.equal(await ever(p, () => __all("facanito").length > 0, 8000), false);
  }, { mode: "window", cfg: cfg(2, { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("snow: a white puff at a swing", async (p) => {
    await install(p);
    await until(p, () => __seen("careto").some((a) => [7, 8].includes(__actorFrame(a))) && document.querySelectorAll("#skyfolk-show .pt").length > 0, null, 90000);
  }, { mode: "window", cfg: cfg(0, { condition: "snowy", phase: "morning", temperature: -4 }), timeout: 120000 });

  h.test("rain: no umbrella on a Careto or a child", async (p) => {
    await install(p);
    await until(p, () => __seen("careto").length > 0 && __seen("facanito").length > 0, null, 30000);
    assert.equal(await ever(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="careto"] [data-look="umbrella"], #skyfolk-show [data-sf-actor="facanito"] [data-look="umbrella"]'), 6000), false);
  }, { mode: "window", cfg: cfg(0, { condition: "rainy", phase: "morning" }), timeout: 90000 });

  h.test("rain at night: the lad at the peg carries the umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("rapaz").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
  }, { mode: "window", cfg: cfg(2, { condition: "rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("storm: no child; the band goes in at the door and stays", async (p) => {
    await install(p);
    await until(p, () => __box("door"), null, 15000);
    await until(p, () => __all("careto").length > 0 && __all("careto").every((a) => +getComputedStyle(a).opacity < 0.05) && __door() === 0, null, 90000);
    assert.equal(await p.evaluate(() => __all("facanito").length), 0);
  }, { mode: "window", cfg: cfg(1, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 120000 });

  h.test("heat: a Careto lifts the mask and wipes at a stop; no sunglasses on a Careto", async (p) => {
    await install(p);
    await until(p, () => __seen("careto").some((a) => __actorFrame(a) === 11), null, 90000);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="careto"] [data-look="shades"]')), false);
  }, { mode: "window", cfg: cfg(2, { condition: "sunny", phase: "afternoon", temperature: 33 }), timeout: 120000 });

  h.test("no glow but the window's, the balcony doorway's and the lantern glows; nothing named for a fire", async (p) => {
    await install(p);
    await until(p, () => __box("balcony"), null, 15000);
    const bad = await p.evaluate(async () => {
      for (let t = 0; t < 8000; t += 200) {
        const names = [...document.querySelectorAll("[data-sf-actor],[data-sf-decor],[data-look]")].map((e) => e.dataset.sfActor || e.dataset.sfDecor || e.dataset.look);
        const hit = names.find((n) => /fire|flame|ember|fogo|queima|entrudo/i.test(n || ""));
        if (hit) return hit;
        if (document.querySelector(".ember-f, .ember-g")) return "ember";
        await new Promise((r) => setTimeout(r, 200));
      }
      return null;
    });
    assert.equal(bad, null);
  }, { mode: "window", cfg: cfg(1, { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("no cards: the band runs along the bottom of the screen and leaps; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen("careto").length > 0, null, 20000);
    await until(p, () => __seen("careto").some((a) => __actorFrame(a) === 4), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("door").length), 0);
  }, { mode: "window", cfg: cfg(0, { condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [date, k] of [["2027-02-07", 0], ["2027-02-08", 1], ["2027-02-09", 2]]) {
    h.test(`on its real dates: ${date} plays day ${k}`, async (p) => {
      await until(p, () => T.stage(), null, 10000);
      assert.deepEqual(await ctxOf(p), [ID, "day", k, "morning"]);
    }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 60000 });
  }
  for (const date of ["2027-02-06", "2027-02-10"]) {
    h.test(`${date} plays nothing of it`, async (p) => {
      assert.equal(await ever(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "caretos-pt"); }, 6000), false);
    }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 60000 });
  }
});
