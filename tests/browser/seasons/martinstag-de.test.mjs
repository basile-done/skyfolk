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
const ID = "martinstag-de";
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
  // pinned pictures of a sprite on an actor (by the sprite's sheet)
  window.__has = (a, name) => { const u = sfTest.season("martinstag-de").internals.sprites()[name].url; return [...a.querySelectorAll("img")].some((i) => i.getAttribute("src") === u); };
  window.__cx = (el) => { const r = __rect(el); return r.left + r.width / 2; };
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
    // while the line walks on one card the goose is ahead of every child, the way they go
    const r = await (await until(p, () => {
      const g = __seen("goose")[0], kids = __seen("kid");
      if (!g || kids.length < 2) return false;
      const row = (a) => Math.round(__rect(a).bottom);
      if (kids.some((k) => Math.abs(row(k) - row(g)) > 3)) return false; // not all on one card yet
      const gx = __cx(g), d = /scaleX\(-1\)/.test(g.querySelector(".fl").style.transform) ? -1 : 1;
      return { ahead: kids.every((k) => (gx - __cx(k)) * d > 0) };
    }, null, 30000)).jsonValue();
    assert.equal(r.ahead, true, "the goose goes first");
    await until(p, () => __seen("kid").some((k) => __has(k, "note") || __has(k, "noteLight")), null, 40000); // a note rising
    assert.ok(await p.evaluate(() => __seen("kid").every((k) => k.querySelector('[data-look="lantern"]') && k.querySelector(".glow"))), "lit lanterns");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "dusk" }), timeout: 90000 });

  h.test("the eve's small hours: the finished lantern on the work card, the goose asleep by it; it wakes and waddles a round", async (p) => {
    await install(p);
    const r = await (await until(p, () => { const b = __box("making"), im = b && [...b.querySelectorAll("img")]; return im && im.length === 2 ? { stage: __frame(im[0]), goose: __frame(im[1]) } : false; }, null, 15000)).jsonValue();
    assert.deepEqual(r, { stage: 3, goose: 8 }, "the lantern ready, the goose asleep");
    assert.equal(await seen(p, "kid"), 0);
    await until(p, () => __seen("goose").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __box("making").querySelectorAll("img").length), 1, "the goose is up, not in the picture");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the eve's afternoon: once the lantern is finished a third child takes it off the work card and carries it away, unlit", async (p) => {
    await install(p);
    await until(p, () => !!__box("making"), null, 15000);
    await until(p, () => !__box("making") && __seen("kid").some((k) => k.querySelector('[data-look="lantern"]')), null, 60000);
    assert.equal(await p.evaluate(() => __seen("kid").some((k) => k.querySelector('[data-look="lantern"]') && k.querySelector(".glow"))), false, "unlit by day");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "cloudy", phase: "afternoon" }), timeout: 90000 });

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

  h.test("the day's dawn: the horse is led to a card and brushed, the tray beside; the goose follows and honks at it", async (p) => {
    await install(p);
    await until(p, () => !!__box("tray"), null, 15000);
    await until(p, () => __seen("horse").length === 1 && __seen("goose").length === 1, null, 30000);
    // the brush frame (9) on the horse's sheet
    await until(p, () => { const h = __seen("horse")[0], m = h && /translateX\((-?[\d.]+)px\)/.exec(h.querySelector("img.st").style.transform); return !!m && Math.round(-m[1] / parseFloat(h.style.width)) === 9; }, null, 30000);
    await until(p, () => __seen("goose").some((g) => __has(g, "honk")), null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("fog in the morning: the bread man and the goose carry a glow", async (p) => {
    await install(p);
    await until(p, () => __seen("weckmann").length === 1 && __seen("goose").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("weckmann")[0].querySelector(".glow") != null && __seen("goose")[0].querySelector(".glow") != null), true);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "fog", phase: "morning" }), timeout: 60000 });

  h.test("the day at dusk: the horse leads the children to the bonfire; it is lit, and each child holds up a bread man", async (p) => {
    await install(p);
    await until(p, () => !!__box("bonfire") && !!__box("basket"), null, 15000);
    await until(p, () => __seen("horse").length === 1 && __seen("kid").length >= 3, null, 40000);
    const unlit = await p.evaluate(() => +getComputedStyle(__box("bonfire").querySelector(".mt-flame")).opacity);
    assert.ok(unlit < 0.1, "laid, not lit, as they come");
    // lit after the horse stops; the flame steps through its frames
    const f0 = await (await until(p, () => { const b = __box("bonfire"), fl = b && b.querySelector(".mt-flame"); return fl && +getComputedStyle(fl).opacity > 0.9 ? __frame(fl.querySelector("img")) + 1 : false; }, null, 40000)).jsonValue();
    await until(p, (f0) => __frame(__box("bonfire").querySelector(".mt-flame img")) + 1 !== f0, f0, 3000);
    // at the stop: the horse short of the fire, the children in a line behind it, none on another's spot
    const at = await p.evaluate(() => {
      const f = __rect(__box("bonfire").querySelector(".mt-fw")), fx = f.left + f.width / 2, h = __seen("horse")[0], d = Math.sign(fx - __cx(h)) || 1;
      const kids = __seen("kid").map((k) => ({ x: __cx(k), y: Math.round(__rect(k).bottom) }));
      const piled = kids.some((a, i) => kids.some((b, j) => j > i && Math.abs(a.x - b.x) < 8 && Math.abs(a.y - b.y) < 8));
      return { gap: (f.left + (d < 0 ? f.width : 0) - (__cx(h) + d * __rect(h).width / 2)) * d, piled, behind: kids.every((k) => (fx - k.x) * d > 0) };
    });
    assert.ok(at.gap >= 20, `the horse stops short of the fire (${at.gap} px)`);
    assert.deepEqual([at.piled, at.behind], [false, true], "the children stand apart, all on the near side of the fire");
    await until(p, () => __seen("kid").some((k) => k.querySelector('[data-look="bun"]')), null, 20000);
    // then they leave the way they came: nobody on the fire's card passes it
    const crossed = await p.evaluate(async () => {
      const f = __rect(__box("bonfire").querySelector(".mt-fw")), fx = f.left + f.width / 2, d = Math.sign(fx - __cx(__seen("horse")[0])) || 1;
      const row = new Set([...__seen("horse"), ...__seen("kid"), ...__seen("goose")].filter((a) => Math.abs(__rect(a).bottom - f.bottom) < 12));
      const t0 = performance.now();
      let n = 0;
      while (performance.now() - t0 < 25000 && [...row].some((a) => a.isConnected)) {
        for (const a of row) if (a.isConnected && +getComputedStyle(a).opacity > 0.5 && (__cx(a) - fx) * d > 0) n++;
        await T.sleep(50);
      }
      return n;
    });
    assert.equal(crossed, 0, "nobody walks or jumps through the fire");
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
    // the door opens and the bread men come from the doorway into the children's hands
    await until(p, () => { const b = __box("door"); return b && b.querySelector(".mt-open"); }, null, 40000);
    await until(p, () => __seen("kid").some((k) => k.querySelector('[data-look="bun"]')), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("bonfire").length + T.decor("basket").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "dusk" }), timeout: 90000 });

  h.test("the day's doors: after the walk, the children go singing at a front door with their bread men; the bonfire burns on", async (p) => {
    await install(p);
    await until(p, () => !!__box("bonfire"), null, 15000);
    await until(p, () => { const r = sfTest.SHOW.run; if (!r || !r.mt) return false; r.mt.seq = 2; return true; }, null, 15000); // the next sequence is an even one
    await until(p, () => !!__box("door"), null, 60000);
    assert.equal(await p.evaluate(() => T.decor("bonfire").length), 1, "the fire still on its card");
    await until(p, () => __seen("kid").length >= 2, null, 30000);
    assert.equal(await p.evaluate(() => __seen("kid").every((k) => k.querySelector('[data-look="bun"]')) && __seen("horse").length === 0), true, "bread men held, no horse");
    await until(p, () => __seen("kid").some((k) => __has(k, "note") || __has(k, "noteLight")), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), timeout: 150000 });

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
        if (run && run.ctx && run.ctx().season === "martinstag-de") hit = true;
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
