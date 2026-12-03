// Martinstag on the mock dashboard: the eve (the lanterns made on a work
// card by day; at dusk the goose leads the children to a front door, where
// they sing), the day (the bread man out of the oven in the small hours; the
// chase in the morning; at dusk the white horse leads the lantern line to the
// bonfire and every child gets a bread man; in rain the lanterns hang from
// the umbrellas; in a storm the walk ends at a door), its real dates, and
// the walk along the bottom of the screen without cards. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "martinstag";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 10, ...wx } });
// Page helpers: the actors that can be seen (shown, on the screen), the
// frame a sprite window shows, a decoration's first box.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth);
  };
  window.__box = (id) => T.decor(id)[0] || null;
});
const seen = (p, name) => p.evaluate((n) => __seen(n).length, name);

describe("Martinstag", () => {
  h.test("the eve by day: two children bring paper to the work card and its lantern goes up a stage", async (p) => {
    await install(p);
    const s0 = await (await until(p, () => { const b = __box("making"); return b ? __frame(b.querySelector("img")) + 1 : false; }, null, 15000)).jsonValue();
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
    await until(p, () => __seen("kid").length >= 1, null, 20000);
    await until(p, (s0) => { const b = __box("making"); return b && __frame(b.querySelector("img")) + 1 > s0; }, s0, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "cloudy", phase: "morning" }), timeout: 90000 });

  h.test("the eve at dusk: a front door on a card; the goose leads the children there, and they sing", async (p) => {
    await install(p);
    await until(p, () => !!__box("door"), null, 15000);
    // while the line walks the goose is ahead of every child, the way they go
    const r = await (await until(p, () => {
      const g = __seen("goose")[0], kids = __seen("kid");
      if (!g || kids.length < 2) return false;
      const gx = __rect(g).left + __rect(g).width / 2, xs = kids.map((k) => __rect(k).left + __rect(k).width / 2);
      const d = /scaleX\(-1\)/.test(g.querySelector(".fl").style.transform) ? -1 : 1;
      return { ahead: xs.every((x) => (gx - x) * d > 0 || Math.abs(__rect(g).top - __rect(kids[0]).top) > 30) };
    }, null, 30000)).jsonValue();
    assert.equal(r.ahead, true, "the goose goes first");
    await until(p, () => __seen("kid").some((k) => [...k.children].some((c) => !c.classList.contains("sq") && !c.classList.contains("glow"))), null, 40000); // a note rising
    assert.ok(await p.evaluate(() => __seen("kid").every((k) => k.querySelector('[data-look="lantern"]') && k.querySelector(".glow"))), "lit lanterns");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "dusk" }), timeout: 90000 });

  h.test("the day's small hours: the oven glows open and a bread man comes out past the sleeping goose", async (p) => {
    await install(p);
    await until(p, () => !!__box("oven"), null, 15000);
    await until(p, () => __seen("weckmann").length === 1, null, 30000);
    assert.equal(await seen(p, "goose"), 0, "the goose sleeps on in the oven's picture");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the day's morning: a bread man hops off the tray, the goose after him", async (p) => {
    await install(p);
    await until(p, () => !!__box("tray"), null, 15000);
    await until(p, () => __seen("weckmann").length === 1, null, 20000);
    await until(p, () => __seen("goose").length === 1 && __seen("weckmann").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 60000 });

  h.test("the day at dusk: the horse leads the children to the bonfire; it is lit, and each child holds up a bread man", async (p) => {
    await install(p);
    await until(p, () => !!__box("bonfire") && !!__box("basket"), null, 15000);
    await until(p, () => __seen("horse").length === 1 && __seen("kid").length >= 3, null, 40000);
    const unlit = await p.evaluate(() => +getComputedStyle(__box("bonfire").querySelector(".mt-flame")).opacity);
    assert.ok(unlit < 0.1, "laid, not lit, as they come");
    // lit after the horse stops; the flame steps through its frames
    const f0 = await (await until(p, () => { const b = __box("bonfire"), fl = b && b.querySelector(".mt-flame"); return fl && +getComputedStyle(fl).opacity > 0.9 ? __frame(fl.querySelector("img")) + 1 : false; }, null, 40000)).jsonValue();
    await until(p, (f0) => __frame(__box("bonfire").querySelector(".mt-flame img")) + 1 !== f0, f0, 3000);
    await until(p, () => __seen("kid").some((k) => k.querySelector('[data-look="bun"]')), null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), timeout: 120000 });

  h.test("rain at dusk: the lanterns hang from the children's umbrellas; the goose has none", async (p) => {
    await install(p);
    await until(p, () => __seen("kid").length >= 2, null, 30000);
    const r = await p.evaluate(() => {
      const kids = __seen("kid");
      return {
        umbrellas: kids.every((k) => k.querySelector('[data-look="umbrella"]')),
        hang: kids.every((k) => k.querySelector('[data-look="lanternHang"]')),
        stick: kids.some((k) => k.querySelector('[data-look="lantern"]')),
      };
    });
    assert.deepEqual(r, { umbrellas: true, hang: true, stick: false });
    await until(p, () => __seen("goose").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => !!__seen("goose")[0].querySelector('[data-look="umbrella"]')), false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("a storm: the walk ends at a front door, with no bonfire", async (p) => {
    await install(p);
    await until(p, () => !!__box("door"), null, 15000);
    await until(p, () => __seen("horse").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("bonfire").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "dusk" }), timeout: 60000 });

  h.test("on its real dates (this show alone): 10 November 2027 plays the eve", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-10", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("12 November 2027 plays nothing of it", async (p) => {
    const r = await p.evaluate(async () => {
      let hit = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 6000) {
        const run = sfTest.SHOW.run;
        if (run && run.ctx && run.ctx().season === "martinstag") hit = true;
        if (document.querySelector('#skyfolk-show [data-sf-actor="horse"], #skyfolk-show [data-sf-actor="kid"]')) hit = true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return hit;
    });
    assert.equal(r, false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-12", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });

  h.test("no cards: the walk strolls along the bottom of the screen and the bread men appear in the children's hands", async (p) => {
    await install(p);
    await until(p, () => __seen("horse").length === 1, null, 20000);
    await until(p, () => __seen("kid").some((k) => k.querySelector('[data-look="bun"]')), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), query: { tiles: "0", stack: "0" }, timeout: 90000 });
});
