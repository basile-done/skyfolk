// Dia da Espiga on the mock dashboard: the morning's gathering (a clump
// picked, the bunch in her hand, then every bird still at once), the
// afternoon's bell and the new bunch on the door, the dawn sale, dusk and
// both nights, the Hour (ctx.noon), the storm's saucer, exceptional
// weather, rain, snow, wind at the hinge, a phone, a stroll without cards,
// and its real dates; she stands by what she picks and by the door bunch
// she changes. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dia-da-espiga-pt";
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
  window.__cx = (el) => { const r = __rect(el); return (r.left + r.right) / 2; };
  // Watch for ms: each time a clump turns picked (frame 0 to 1) or the door
  // bunch starts its cross-fade, how far the gatherer's centre is from it (px).
  window.__nearness = async (ms) => {
    const out = [], prev = {};
    for (let t = 0; t < ms; t += 50) {
      const g = __seen("gatherer")[0];
      for (const b of T.decor("espiga-field")) for (const k of ["a", "b"]) {
        const e = b.querySelector(`[data-k="${k}"]`), f = e ? __frame(e.querySelector("img")) : null;
        if (prev[k] === 0 && f === 1) out.push({ what: `clump ${k}`, d: g ? Math.abs(__cx(e) - __cx(g)) : null });
        prev[k] = f;
      }
      const w = T.decor("espiga-bunch")[0], es = w && w.querySelector(".es-b"), n = es ? es.children.length : 0;
      if (prev.bunch === 1 && n === 2) out.push({ what: "the door bunch", d: g ? Math.abs(__cx(es) - __cx(g)) : null });
      prev.bunch = n;
      await new Promise((r) => setTimeout(r, 50));
    }
    return out;
  };
  // Watch for ms: the actors' centres, every 100 ms.
  window.__track = async (ms) => {
    const out = [];
    for (let t = 0; t < ms; t += 100) {
      const at = (n) => { const a = __seen(n)[0]; return a ? Math.round(__cx(a)) : null; };
      out.push({ g: at("gatherer"), s: at("seller"), coin: __flying("coin") });
      await new Promise((r) => setTimeout(r, 100));
    }
    return out;
  };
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
    const near = await p.evaluate(() => __nearness(30000));
    assert.ok(near.length >= 1, "a clump picked");
    for (const n of near) assert.ok(n.d != null && n.d <= 30, `she stands by ${n.what} (${n.d} px)`);
    await until(p, () => __held("posy"), null, 10000);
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
    // the next sequence: she stands by the door bunch as it changes
    const near = await p.evaluate(() => __nearness(40000));
    assert.ok(near.some((n) => n.what === "the door bunch"), "the door bunch cross-fades");
    for (const n of near) assert.ok(n.d != null && n.d <= 30, `she stands by ${n.what} (${n.d} px)`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false }), timeout: 120000 });

  h.test("dawn: the seller and the gatherer; a bunch sold, a coin into the basin", async (p) => {
    await install(p);
    await until(p, () => __seen("seller").length === 1 && __seen("gatherer").length === 1, null, 40000);
    await until(p, () => __flying("coin"), null, 30000);
    // after the sale she walks on and he goes the other way
    const r = (await p.evaluate(() => __track(4000))).filter((q) => q.g != null && q.s != null);
    assert.ok(r.length >= 10, "both seen after the sale");
    const dg = r[r.length - 1].g - r[0].g, ds = r[r.length - 1].s - r[0].s;
    assert.ok(Math.abs(dg) > 20 && Math.abs(ds) > 20 && Math.sign(dg) !== Math.sign(ds), `opposite ways (${dg}, ${ds})`);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("dusk: the new bunch is up from the start; the seller goes home", async (p) => {
    await install(p);
    await until(p, () => __bunch() === 0, null, 15000);
    await until(p, () => __seen("seller").length === 1, null, 40000);
    // where they meet, they stand apart (two sprites 28 px wide)
    const r = (await p.evaluate(() => __track(6000))).filter((q) => q.g != null && q.s != null);
    const still = r.filter((q, i) => i && q.s === r[i - 1].s && q.g === r[i - 1].g);
    assert.ok(still.length >= 3, "they stop where they meet");
    for (const q of still) assert.ok(Math.abs(q.g - q.s) >= 36, `apart (${Math.abs(q.g - q.s)} px)`);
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

  h.test("the Hour (ctx.noon): every bird still all through, the bell at rest, the bunch held up, its halo under the strip", async (p) => {
    await install(p);
    await until(p, () => __seen("gatherer").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().noon), true);
    // the nests' own arrival (the decorations growing in) over, then nothing moves on them
    await until(p, () => T.decor("espiga-nests").every((b) => !b.getAnimations({ subtree: true }).some((a) => a.playState === "running")), null, 5000);
    const r = await sample(p, () => {
      const s = wb.shadowRoot.querySelector("ha-card").getBoundingClientRect(), zone = { bottom: Math.max(56, s.bottom), under: Infinity, strip: { left: s.left, top: s.top, right: s.right, bottom: s.bottom } };
      return { n: __nests(), bell: __bell(), posy: __posy(), halo: __seen("gatherer").some((a) => a.querySelector(".glow")), hits: sfTest.zoneHits(sfTest.showRects(__rect), zone, innerWidth).length,
        anim: T.decor("espiga-nests").some((b) => b.querySelector("[data-spot]").getAnimations({ subtree: true }).some((a) => a.playState === "running")) };
    }, 15000, 200);
    for (const s of r) { assert.ok(s.n.every((f) => f === 4), `nests ${s.n}`); assert.ok(s.bell === 0, `bell ${s.bell}`); assert.equal(s.anim, false); assert.equal(s.hits, 0, "nothing over the strip"); }
    assert.ok(r.some((s) => s.posy === 4 || s.posy === 5), "the tied bunch in her hand");
    assert.ok(r.some((s) => s.halo), "the halo in a fair Hour");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false, noon: true }), timeout: 90000 });

  h.test("thunderstorm: the olive leaf smoulders in a saucer; nothing picked, nothing sold", async (p) => {
    await install(p);
    await until(p, () => __seen("gatherer").length === 1, null, 30000);
    const r = await sample(p, () => ({ c: __clumps(), coin: __flying("coin"), saucer: T.decor("espiga-saucer").length }), 20000);
    assert.ok(r.some((s) => s.saucer === 1), "the saucer");
    assert.ok(r.every((s) => s.c.every((f) => f === 2) && !s.coin), "no picking, no coin");
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("exceptional weather, afternoon: nothing picked, no saucer; the finished bunch carried to the door, where she stands", async (p) => {
    await install(p);
    await until(p, () => __seen("gatherer").length === 1, null, 30000);
    const near = await p.evaluate(() => __nearness(25000));
    for (const n of near) assert.ok(n.what === "the door bunch" && n.d != null && n.d <= 30, `${n.what}: ${n.d} px`);
    assert.equal(await p.evaluate(() => T.decor("espiga-saucer").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "exceptional", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("a phone, 390 px: the morning's gathering, she stands by what she picks", async (p) => {
    await install(p);
    await until(p, () => T.decor("espiga-nests").length >= 1, null, 15000);
    const near = await p.evaluate(() => __nearness(30000));
    for (const n of near) assert.ok(n.d != null && n.d <= 30, `she stands by ${n.what} (${n.d} px)`);
    await until(p, () => __held("posy"), null, 30000);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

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
