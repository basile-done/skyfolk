// Tânjaua de pe Mara on the mock dashboard: the plough team and the furrow
// (Friday), the carved gate and the poles dressed (Saturday, also on a phone), the procession,
// the splash at the stream and the dance (the day), the escape on a phone,
// rain's empty pail, the storm's axe clear of the fiddler, the iced stream
// and the slip, the heat's line of splashes, the dawn gathering, the quiet
// version, the shoots and the poles carried home (Monday, also on a phone),
// the walk along the bottom without cards, and the real dates. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "tanjaua-ro";
const SUNNY = { condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 18, ...wx } });
// Page helpers: the actors that can be seen (shown, on the screen); the
// frame a picture shows; the water's drops (particles in the stream's blue).
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 2 && r.bottom <= c.t + 8 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
  window.__drops = () => [...document.querySelectorAll("#skyfolk-show .pt")].filter((e) => /90, 169, 230/.test(e.style.background)).length;
  window.__stages = () => T.decor("pole").map((b) => __frame(b.querySelector("img"), 22));
  window.__body = (a) => __frame(a.querySelector("img.st"), parseFloat(a.style.width));
  window.__x = (a) => { const r = __rect(a); return r.left + r.width / 2; };
});
const POLE_W = 22, FURROW_W = 24, FATA_W = 30;
// Before the card starts: the sequence's chances forced (the show's test
// switch, internals.FORCE), so a test does not wait on them.
const FORCE = (f) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("tanjaua-ro");
    if (s && s.internals) { Object.assign(s.internals.FORCE, f); clearInterval(t); }
  }, 5);
};
const forced = (f) => ({ init: FORCE, initArg: f });

describe("Tânjaua de pe Mara", () => {
  h.test("Friday: the plough team crosses the bottom, a furrow grows on a card, the ploughman walks the cards", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="team"]'), null, 15000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    await until(p, () => T.decor("furrow").length >= 1, null, 15000);
    await until(p, () => __seen("plugar").some(__onCard), null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", temperature: 14 }), timeout: 90000 });

  h.test("Saturday: the carved gate and the poles; a pole gains a stage as the passers go by", async (p) => {
    await install(p);
    await until(p, () => T.decor("pole").length >= 2 && T.decor("gate").length === 1, null, 15000);
    // the gate is drawn with its carving (the sun and the rope): the gate sprite, unlit by day
    const gate = await p.evaluate(() => { const g = T.decor("gate")[0].querySelector(".gt img"); return g && g.src === sfTest.season("tanjaua-ro").internals.sprites().gate.url; });
    assert.equal(gate, true, "the carved gate");
    const first = await p.evaluate(() => __stages());
    assert.ok(new Set(first).size > 1, `never all alike at the start: ${first}`);
    await until(p, (s0) => { const s = __stages(); return s.length === s0.length && s.some((v, i) => v > s0[i]); }, first, 45000);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 90000 });

  h.test("Saturday on a phone (full-width cards): the passers still reach the poles in the middle of the cards", async (p) => {
    await install(p);
    await until(p, () => T.decor("pole").length >= 2, null, 15000);
    const first = await p.evaluate(() => __stages());
    await until(p, (s0) => { const s = __stages(); return s.length === s0.length && s.some((v, i) => v > s0[i]); }, first, 60000);
  }, { mode: "window", viewport: PHONE, query: { cols: "1" }, cfg: cfg(`${ID}:lead:1`), timeout: 90000 });

  h.test("the day: the pairs and the cart together on the cards, the stream, a splash from the pail, then a girl dancing", async (p) => {
    await install(p);
    await until(p, () => T.decor("stream").length === 1 && T.decor("gate").length === 1, null, 15000);
    await until(p, () => __seen("yoke").length >= 2 && __seen("cart").length >= 1, null, 30000);
    await until(p, () => __drops() > 0, null, 40000);
    await until(p, (w) => __seen("fata").some((a) => __onCard(a) && [7, 8].includes(__frame(a.querySelector("img.st"), w))), FATA_W, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 120000 });

  h.test("the day in rain: the pail is turned over empty over the ploughman (no drops thrown); he spreads his arms to the sky", async (p) => {
    await install(p);
    // every frame from the start: drops thrown, until he stands arms spread by the upturned pail
    const r = await (await p.waitForFunction(() => {
      window.__dropsSeen = Math.max(window.__dropsSeen || 0, __drops());
      const man = __seen("plugar").find((a) => __body(a) === 6);
      const pail = __seen("fecior").map((a) => a.querySelector('[data-look="pail"]')).find((b) => b && __frame(b.querySelector("img"), parseFloat(b.style.width)) === 2);
      return man && pail ? { drops: window.__dropsSeen, near: Math.abs(__x(man) - __x(pail.closest("[data-sf-actor]"))) } : false;
    }, null, { timeout: 60000, polling: "raf" })).jsonValue();
    assert.equal(r.drops, 0, "the sky does the splashing");
    assert.ok(r.near < 60, `the lad by him (${r.near} px)`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day in a storm: the axe stands by the gate, clear of the fiddler", async (p) => {
    await install(p);
    await until(p, () => T.decor("axe").length === 1 && T.decor("gate").length === 1 && T.decor("gate")[0].querySelector(".ct"), null, 15000);
    const r = await p.evaluate(() => {
      const a = __rect(T.decor("axe")[0]), f = __rect(T.decor("gate")[0].querySelector(".ct")), g = __rect(T.decor("gate")[0].querySelector(".gt"));
      return { overlap: a.left < f.right && a.right > f.left, byGate: a.left >= g.left - 4 && a.right <= g.right + 4 };
    });
    assert.equal(r.overlap, false, "not drawn on the fiddler");
    assert.equal(r.byGate, true, "at the gate");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  for (const [where, viewport] of [["on a phone", PHONE], ["on a desktop", undefined]]) {
    h.test(`the day ${where}, morning (the escape forced): he runs off and is brought back; no pair walks off its card`, async (p) => {
      await install(p);
      // every frame until the lad with the pail comes (the escape is over by then): where the ploughman was
      const r = await p.evaluate(async () => {
        let off = 0, xs = [], end = null;
        const t0 = performance.now();
        while (performance.now() - t0 < 60000) {
          const m = __seen("plugar")[0];
          if (m && __onCard(m)) xs.push(__x(m));
          // a pair in a walk frame with its feet at a card top's height stands over that card (no glide across a gap)
          for (const a of __seen("yoke")) {
            const q = __rect(a), x = q.left + q.width / 2, level = T.cards().filter((c) => Math.abs(q.bottom - c.t) <= 3);
            if (__body(a) <= 3 && level.length && !level.some((c) => x >= c.l && x <= c.r)) off++;
          }
          if (m && __seen("fecior").some((a) => a.querySelector('[data-look="pail"]'))) { end = __x(m); break; }
          await new Promise((res) => requestAnimationFrame(res));
        }
        // how far he got from the spot he is brought back to (where he stepped down)
        return { off, man: xs.length > 0, end, far: end == null ? 0 : Math.max(0, ...xs.map((x) => Math.abs(x - end))) };
      });
      assert.ok(r.man && r.end != null, "he stepped down, then the lad with the pail came");
      assert.equal(r.off, 0, "a pair glided off its card");
      assert.ok(r.far >= 50, `he ran off (${Math.round(r.far)} px from where he stepped down) and was brought back`);
    }, { mode: "window", viewport, cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", temperature: 16 }), ...forced({ r: 0.1 }), timeout: 90000 });
  }

  h.test("the day in a frost: the stream is iced; on the ice a pair slips once; a dab of water from the hole", async (p) => {
    await install(p);
    await until(p, () => T.decor("stream").length === 1, null, 15000);
    await until(p, () => __seen("yoke").some((a) => __body(a) === 5) || __seen("cart").some((a) => __body(a) === 5), null, 40000);
    await until(p, () => __drops() > 0, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", temperature: -4 }), ...forced({ r: 0.9 }), timeout: 90000 });

  h.test("the day in the heat: after him, every pair down the line gets a pail", async (p) => {
    await install(p);
    const n = await (await p.waitForFunction(() => {
      const wet = window.__wet || (window.__wet = new Set());
      if (__drops() > 0) for (const a of __seen("yoke")) if (__body(a) === 4 && __onCard(a)) wet.add(a);
      return wet.size >= 2 ? wet.size : false;
    }, null, { timeout: 60000, polling: "raf" })).jsonValue();
    assert.ok(n >= 2, `${n} pairs splashed`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", temperature: 33 }), timeout: 90000 });

  h.test("the day at dawn: the pairs gather by the gate one by one before the cart comes", async (p) => {
    await install(p);
    await until(p, () => T.decor("gate").length === 1, null, 15000);
    const n = await (await until(p, () => {
      const g = __rect(T.decor("gate")[0]), by = __seen("yoke").filter((a) => { const r = __rect(a); return Math.abs(r.bottom - g.bottom) < 12 && r.left + r.width / 2 > g.left && r.left + r.width / 2 < g.right; });
      return by.length >= 2 && !__seen("cart").length ? by.length : false;
    }, null, 30000)).jsonValue();
    assert.ok(n >= 2);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", temperature: 9 }), timeout: 60000 });

  h.test("exceptional weather: the quiet version (no procession: the ploughman by the gate, the fiddler's notes)", async (p) => {
    await install(p);
    await until(p, () => T.decor("gate").length === 1, null, 15000);
    const n0 = await p.evaluate(() => T.decor("gate")[0].children.length);
    await until(p, () => __seen("plugar").some((a) => { const r = __rect(a), g = __rect(T.decor("gate")[0]); return Math.abs(r.bottom - g.bottom) < 12; }), null, 30000);
    await until(p, (n) => T.decor("gate")[0].children.length > n, n0, 15000); // a note rising from the fiddler
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="yoke"]').length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "exceptional", phase: "afternoon" }), timeout: 60000 });

  h.test("Monday: shoots in the furrow; the poles are carried home one by one", async (p) => {
    await install(p);
    await until(p, () => T.decor("furrow").length >= 1 && T.decor("pole").length >= 1, null, 15000);
    assert.equal(await p.evaluate((w) => __frame(T.decor("furrow")[0].querySelector("img"), w), FURROW_W), 1, "small shoots");
    const n0 = await p.evaluate(() => T.decor("pole").length);
    await until(p, (n) => T.decor("pole").length < n, n0, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 90000 });

  h.test("Monday on a phone: the carrier reaches a pole in the middle of a full-width card and takes it home", async (p) => {
    await install(p);
    await until(p, () => T.decor("pole").length >= 1, null, 15000);
    const n0 = await p.evaluate(() => T.decor("pole").length);
    await until(p, (n) => T.decor("pole").length < n, n0, 60000);
  }, { mode: "window", viewport: PHONE, query: { cols: "1" }, cfg: cfg(`${ID}:after`), timeout: 90000 });

  h.test("no cards: the line strolls along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("yoke").length >= 1 && __seen("cart").length + __seen("fecior").length >= 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates (this show alone): 9 May 2027 plays the day", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("gate").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-09", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: 10 May 2027 plays the afterglow", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "after"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-10", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
