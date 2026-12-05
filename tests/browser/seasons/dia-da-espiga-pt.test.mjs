// Dia da Espiga on the mock dashboard: the morning's gathering (a clump
// picked, the bunch in her hand, then every bird still at once), the
// afternoon's bell and the new bunch on the door, the dawn sale, dusk and
// both nights, the storm's saucer, rain, snow, wind at the hinge, a stroll
// without cards, and its real dates. Scrolling, dialogs and teardown: the
// conformance suites. The Hour itself waits for ctx.noon from the core.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dia-da-espiga-pt";
const NOON = /\bnoon\b/.test(readFileSync(new URL("../../../src/core/80-seasons.js", import.meta.url), "utf8"));
const cfg = (wx, extra = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 16, ...wx }, ...extra });
// Page helpers: the actors that can be seen, the frame a window shows, the
// frames of the nests, the clumps, the bell and the door bunch.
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
  window.__nests = () => T.decor("espiga-nests").map((b) => __frame(b.querySelector("[data-spot] img")));
  window.__clumps = () => T.decor("espiga-field").flatMap((b) => [...b.querySelectorAll('[data-k="a"] img, [data-k="b"] img')].map(__frame));
  window.__bell = () => { const b = T.decor("espiga-bell")[0]; return b ? __frame(b.querySelector("[data-spot] img")) : null; };
  window.__bunch = () => { const b = T.decor("espiga-bunch")[0], w = b && b.querySelector(".es-b"); return w && w.children.length === 1 ? __frame(w.querySelector("img")) : null; };
  window.__url = (name) => sfTest.season("dia-da-espiga-pt").internals.sprites()[name].url;
  window.__flying = (name) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(name) && !i.closest("[data-sf-actor]"));
  window.__held = (name, who = "gatherer") => __seen(who).some((a) => [...a.querySelectorAll(`[data-look="${name}"] img`)].length > 0);
  window.__posy = () => { const a = __seen("gatherer")[0], i = a && a.querySelector('[data-look="posy"] img'); return i ? __frame(i) : null; };
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; });
// Sample fn in the page every ms for total ms → the values seen.
const sample = (p, fn, total, ms = 150) => p.evaluate(async ([src, total, ms]) => {
  const f = new Function(`return (${src})()`), out = [];
  for (let t = 0; t < total; t += ms) { out.push(f()); await new Promise((r) => setTimeout(r, ms)); }
  return out;
}, [fn.toString(), total, ms]);

describe("Dia da Espiga", () => {
  h.test("morning, fair: the field, the nests and the old bunch; a clump picked, the bunch in her hand; then every bird still at once", async (p) => {
    await install(p);
    await until(p, () => T.decor("espiga-field").length === 1 && T.decor("espiga-nests").length >= 1 && T.decor("espiga-bunch").length === 1, null, 15000);
    assert.deepEqual((await ctxOf(p)).slice(0, 2), [ID, "day"]);
    assert.equal(await p.evaluate(() => __bunch()), 1, "last year's dry bunch on the door");
    await until(p, () => __seen("gatherer").length === 1, null, 20000);
    await until(p, () => __clumps().includes(1) && __held("posy"), null, 30000);
    await until(p, () => { const n = __nests(); return n.length >= 1 && n.every((f) => f === 4); }, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("afternoon, fair: the bell swings once, the birds wake, the new bunch replaces the dry one", async (p) => {
    await install(p);
    await until(p, () => __bell() === 0 && __bunch() === 1, null, 15000);
    await until(p, () => __bell() > 0, null, 20000);
    await until(p, () => __bell() === 0, null, 5000);
    await until(p, () => __nests().some((f) => f !== 4), null, 10000);
    await until(p, () => __bunch() === 0, null, 40000);
    await until(p, () => __posy() === 6, null, 5000); // the dry one in her hand
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false }), timeout: 120000 });

  h.test("dawn: the seller and the gatherer; a bunch sold, a coin into the basin", async (p) => {
    await install(p);
    await until(p, () => __seen("seller").length === 1 && __seen("gatherer").length === 1, null, 40000);
    await until(p, () => __flying("coin"), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("dusk: the new bunch is up from the start; the seller goes home", async (p) => {
    await install(p);
    await until(p, () => __bunch() === 0, null, 15000);
    await until(p, () => __seen("seller").length === 1, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("the evening: the new bunch by a lit doorway, every bird asleep, a lamp", async (p) => {
    await install(p);
    await until(p, () => __bunch() === 0 && !!T.decor("espiga-bunch")[0].querySelector(".glow"), null, 15000);
    await until(p, () => { const n = __nests(); return n.length >= 1 && n.every((f) => f === 5); }, null, 10000);
    await until(p, () => __held("lamp"), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the small hours: last year's bunch, the seller setting out", async (p) => {
    await install(p);
    await until(p, () => __bunch() === 1, null, 15000);
    await until(p, () => __seen("seller").length === 1 && __held("basin", "seller"), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the Hour (ctx.noon): every bird still all through, the bell at rest, the bunch held up", async (p) => {
    await install(p);
    await until(p, () => __seen("gatherer").length === 1, null, 30000);
    const r = await sample(p, () => ({ n: __nests(), bell: __bell(), anim: T.decor("espiga-nests").some((b) => b.querySelector("[data-spot]").getAnimations({ subtree: true }).some((a) => a.playState === "running")) }), 15000, 200);
    for (const s of r) { assert.ok(s.n.every((f) => f === 4), `nests ${s.n}`); assert.equal(s.bell, 0); assert.equal(s.anim, false); }
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false, noon: true }), timeout: 90000, skip: !NOON && "the core gives no ctx.noon yet: the Hour is told at the turn of rising" });

  h.test("thunderstorm: the olive leaf smoulders in a saucer; nothing picked, nothing sold", async (p) => {
    await install(p);
    await until(p, () => __seen("gatherer").length === 1, null, 30000);
    const r = await sample(p, () => ({ c: __clumps(), coin: __flying("coin"), saucer: T.decor("espiga-saucer").length }), 20000);
    assert.ok(r.some((s) => s.saucer === 1), "the saucer");
    assert.ok(r.every((s) => s.c.every((f) => f === 2) && !s.coin), "no picking, no coin");
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("rain: umbrellas, the heads bowed", async (p) => {
    await install(p);
    await until(p, () => __clumps().length === 2 && __clumps().every((f) => f === 2 || f === 3), null, 15000);
    await until(p, () => __seen("gatherer").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("snow: no clumps, the plants from her basket, the bunch tied; caps on the cards", async (p) => {
    await install(p);
    await until(p, () => T.decor("espiga-field").length === 1 && T.capsEl() && T.capsEl().querySelector('[data-sf-decor="snow-caps"]'), null, 15000);
    assert.equal(await p.evaluate(() => __clumps().length), 0);
    await until(p, () => __posy() === 4, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", rising: true, band: "freezing", temperature: -2 }), timeout: 90000 });

  h.test("windy, the hinge: the wheat sways while every bird is still", async (p) => {
    await install(p);
    await until(p, () => {
      const n = __nests(), sway = T.decor("espiga-field").some((b) => [...b.querySelectorAll("[data-k]")].some((e) => e.getAnimations().some((a) => a.playState === "running")));
      return n.length >= 1 && n.every((f) => f === 4) && sway;
    }, null, 60000);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("no cards: she strolls along the bottom with the bunch; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen("gatherer").length === 1 && __held("posy"), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("espiga-field").length + T.decor("espiga-nests").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date (this show alone): 6 May 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual((await ctxOf(p)).slice(0, 2), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-06", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  for (const date of ["2027-05-05", "2027-05-07"]) h.test(`${date} plays nothing of it`, async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "dia-da-espiga-pt") || document.querySelector('#skyfolk-show [data-sf-actor="gatherer"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
