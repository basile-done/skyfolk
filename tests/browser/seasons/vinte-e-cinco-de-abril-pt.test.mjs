// 25 de Abril on the mock dashboard: the window with its jar and the three
// walkers per phase (the jar filled at dawn, the buttonhole in the morning,
// the walk in the afternoon, the jar of four and the light at dusk, the small
// hours and the evening), what the weather changes (umbrellas, the jar taken
// in, snow brushed off, the jar topped up), the walk along the bottom
// without cards, and the real dates. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vinte-e-cinco-de-abril-pt";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 16, ...wx } });
const opts = (wx, o = {}) => ({ mode: "window", cfg: cfg(wx), timeout: 90000, ...o });
// The show's test switch (internals.FORCE.k: the sequence counter), set before it plays.
const FORCE = (k) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("vinte-e-cinco-de-abril-pt");
    if (s && s.internals) { s.internals.FORCE.k = k; clearInterval(t); }
  }, 5);
};
const forced = (k, wx, o = {}) => opts(wx, { init: FORCE, initArg: k, ...o });
// frame widths in px: (art + 2) × 2
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__box = (id = "abril-janela") => T.decor(id)[0] || null;
  window.__flor = (id) => { const b = __box(id); return b ? b.querySelectorAll('[data-k="flor"]').length : -1; };
  window.__k = (k, id) => { const b = __box(id); return b ? b.querySelector(`[data-k="${k}"]`) : null; };
  window.__jarF = () => __frame(__k("jarra") && __k("jarra").querySelector("img"), 18);
  window.__op = (el) => (el ? +getComputedStyle(el).opacity : 0);
  window.__pinned = (a, look) => [...a.querySelectorAll(`[data-look="${look}"]`)].some((el) => __op(el) > 0.5);
  // an actor's body frame
  window.__af = (a) => __frame(a.querySelector("img.st"), a.offsetWidth);
  window.__florF = () => { const b = __box(); return b ? [...b.querySelectorAll('[data-k="flor"] img')].map((i) => __frame(i, 14)) : []; };
  // each time the home jar gains a flower: was the child just on tiptoe (frame 8), and how far from the wall?
  window.__adds = [];
  let n = null, reach = null;
  setInterval(() => {
    const b = __box(), now = performance.now();
    if (!b) return;
    const w = __rect(b);
    for (const a of __seen("crianca")) if (__af(a) === 8) {
      const r = __rect(a);
      reach = { t: now, dist: Math.max(0, w.left - r.right, r.left - w.right) };
    }
    const k = __flor();
    if (n != null && k > n) __adds.push({ n: k, reach: reach && now - reach.t < 900 ? reach.dist : null });
    n = k;
  }, 30);
  // anything on the stage or the decoration layer that is not the show's or the weather's own
  window.__stray = async (ms) => {
    const bad = new Set(), t0 = performance.now();
    while (performance.now() - t0 < ms) {
      for (const el of document.querySelector("#skyfolk-show").children) if (!el.matches("[data-sf-actor], .pt, style")) bad.add(el.outerHTML.slice(0, 80));
      const ids = new Set([...T.capsEl().querySelectorAll("[data-sf-decor]")].map((d) => d.dataset.sfDecor));
      for (const id of ids) if (!["abril-janela", "abril-vizinha", "snow-caps", "rain-puddles"].includes(id)) bad.add(id);
      await new Promise((r) => setTimeout(r, 200));
    }
    return [...bad];
  };
});
// The child set the flowers herself: on tiptoe, at the wall, as the jar gained each.
const byHand = async (p, n) => {
  await until(p, (k) => __adds.length >= k, n, 60000);
  const adds = await p.evaluate(() => __adds);
  for (const a of adds) assert.ok(a.reach != null && a.reach <= 30, `flower ${a.n}: the child on tiptoe ${a.reach == null ? "nowhere near" : `${Math.round(a.reach)} px from`} the wall`);
};

describe("25 de Abril", () => {
  h.test("morning: the window with three carnations; the three walkers; the grandfather's buttonhole pinned", async (p) => {
    await install(p);
    await until(p, () => __flor() === 3, null, 15000);
    await until(p, () => __seen("crianca").length && __seen("avo").length && __seen("vizinha").length, null, 40000);
    const bare = await p.evaluate(() => __seen("avo").every((a) => !__pinned(a, "lapela")));
    assert.ok(bare, "his lapel bare at first");
    await until(p, () => __seen("avo").some((a) => __pinned(a, "lapela")), null, 40000);
    assert.deepEqual(await p.evaluate(() => __stray(3000)), []);
  }, opts({ condition: "sunny", phase: "morning", temperature: 17 }));

  h.test("morning, the grandfather's on already: the neighbour gets hers from the child", async (p) => {
    await install(p);
    await until(p, () => __seen("vizinha").length && __seen("avo").some((a) => __pinned(a, "lapela")), null, 40000);
    assert.ok(await p.evaluate(() => __seen("vizinha").every((a) => !__pinned(a, "lapela"))), "her lapel bare at first");
    await until(p, () => __seen("vizinha").some((a) => __pinned(a, "lapela")), null, 40000);
  }, forced(2, { condition: "sunny", phase: "morning", temperature: 17 }));

  h.test("morning, one in four: the child pins her own too", async (p) => {
    await install(p);
    await until(p, () => __seen("avo").some((a) => __pinned(a, "lapela")), null, 50000);
    await until(p, () => __seen("crianca").some((a) => __pinned(a, "lapela")), null, 15000);
  }, forced(3, { condition: "sunny", phase: "morning", temperature: 17 }));

  h.test("dawn: the jar goes from one carnation to three; the grandfather carries the bunch", async (p) => {
    await install(p);
    await until(p, () => __flor() === 1, null, 15000);
    await until(p, () => __seen("avo").some((a) => a.querySelector('[data-look="ramo"]')), null, 30000);
    await until(p, () => __flor() === 3, null, 50000);
    await byHand(p, 2);
  }, opts({ condition: "sunny", phase: "dawn", temperature: 12 }));

  h.test("a phone, 390 px, one column: at dawn the group reaches the window and the child sets both flowers", async (p) => {
    await install(p);
    await until(p, () => __flor() === 1, null, 15000);
    await until(p, () => __flor() === 3, null, 50000);
    await byHand(p, 2);
  }, opts({ condition: "sunny", phase: "dawn", temperature: 12 }, { viewport: PHONE, query: { cols: "1", stack: "0" } }));

  h.test("wide cards: at dusk the group reaches the window and the child sets her flower", async (p) => {
    await install(p);
    await until(p, () => __flor() === 3, null, 15000);
    await byHand(p, 1);
  }, opts({ condition: "sunny", phase: "dusk" }, { viewport: { width: 1280, height: 800 }, query: { cols: "1", stack: "0" } }));

  h.test("afternoon: three walkers, each with a carnation; nothing else on the stage", async (p) => {
    await install(p);
    await until(p, () => __seen().length === 3 && __seen().every((a) => __pinned(a, "cravo")), null, 40000);
    assert.deepEqual(await p.evaluate(() => __stray(6000)), []);
  }, opts({ condition: "sunny", phase: "afternoon", temperature: 19 }));

  h.test("afternoon, the child leads: she runs ahead of the grown-ups", async (p) => {
    await install(p);
    await until(p, () => {
      const [k] = __seen("crianca"), x = (a) => __rect(a).left + __rect(a).width / 2;
      return !!k && __seen().filter((a) => a !== k).every((a) => Math.abs(x(a) - x(k)) > 90);
    }, null, 40000);
  }, forced(0, { condition: "sunny", phase: "afternoon", temperature: 19 }));

  h.test("wind: the jar's flowers lean and sway; flowers held cupped at the stop", async (p) => {
    await install(p);
    await until(p, () => { const f = __florF(); return f.length === 3 && f.every((x) => x === 1 || x === 2); }, null, 15000);
    assert.ok(await p.evaluate(() => [...__box().querySelectorAll('[data-k="flor"]')].some((e) => e.getAnimations().length)), "they sway");
    await until(p, () => __seen().some((a) => __af(a) === 9), null, 50000);
  }, opts({ condition: "windy", phase: "afternoon", temperature: 15 }));

  h.test("fog: the windows lit by day", async (p) => {
    await install(p);
    await until(p, () => __op(__k("lit")) > 0.99 && __op(__k("lit", "abril-vizinha")) > 0.99, null, 15000);
  }, opts({ condition: "fog", phase: "morning", temperature: 10 }));

  h.test("exceptional weather: the jar inside; the leader looks up at the window in passing", async (p) => {
    await install(p);
    await until(p, () => !!__k("vidro"), null, 15000);
    await until(p, () => __seen().some((a) => __af(a) === 10), null, 50000);
  }, opts({ condition: "exceptional", phase: "afternoon", temperature: 15 }));

  h.test("a frost: the one slip, a grown-up with empty hands", async (p) => {
    await install(p);
    await until(p, () => __seen().some((a) => __af(a) === 5 && a.dataset.sfActor !== "crianca"), null, 60000);
  }, opts({ condition: "sunny", phase: "morning", temperature: -3 }));

  h.test("dusk: the child's flower makes four; the window lights slowly", async (p) => {
    await install(p);
    await until(p, () => __flor() === 3 && __op(__k("lit")) === 0, null, 15000);
    const samples = await p.evaluate(async () => {
      const s = [], t0 = performance.now();
      while (performance.now() - t0 < 45000) {
        s.push([__flor(), __op(__k("lit"))]);
        if (s.length > 30 && s[s.length - 1][1] >= 0.999 && s[s.length - 12][1] >= 0.999) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      return s;
    });
    assert.ok(samples.some(([n]) => n === 4), "four in the jar");
    const ops = samples.map(([, o]) => o);
    assert.ok(ops[ops.length - 1] > 0.99, "lit at the end");
    for (let i = 1; i < ops.length; i++) assert.ok(ops[i] - ops[i - 1] < 0.6, `no jump at ${i}: ${ops[i - 1]} → ${ops[i]}`);
    const first = ops.findIndex((o) => o > 0.02), full = ops.findIndex((o) => o > 0.98);
    assert.ok(full - first >= 8, `the light comes up over a second or more (${full - first} samples)`);
    await byHand(p, 1);
    assert.deepEqual(await p.evaluate(() => __stray(3000)), []);
  }, opts({ condition: "sunny", phase: "dusk" }));

  h.test("dusk, the next sequence: the jar keeps four and one flower is straightened", async (p) => {
    await install(p);
    await until(p, () => __flor() === 4, null, 60000);
    await until(p, () => __flor() === 4 && __florF().includes(1), null, 70000);
    await until(p, () => __flor() === 4 && __florF().every((f) => f === 0), null, 10000);
  }, opts({ condition: "sunny", phase: "dusk" }, { timeout: 150000 }));

  h.test("evening: four carnations in the lit window; one or two walkers", async (p) => {
    await install(p);
    await until(p, () => __flor() === 4 && __op(__k("lit")) > 0.99 && __k("glow").querySelector(".glow"), null, 15000);
    await until(p, () => __seen().length >= 1, null, 30000);
    assert.ok((await p.evaluate(() => __seen().length)) <= 2);
  }, opts({ condition: "clear-night", phase: "night", rising: false, temperature: 13 }));

  h.test("small hours: the jar goes from none to one", async (p) => {
    await install(p);
    await until(p, () => __flor() === 0 && __box(), null, 15000);
    await until(p, () => __flor() === 1, null, 50000);
  }, opts({ condition: "clear-night", phase: "night", rising: true, temperature: 11 }));

  h.test("small hours, one in three: the neighbour brings the bunch", async (p) => {
    await install(p);
    await until(p, () => __seen("vizinha").some((a) => a.querySelector('[data-look="ramo"]')), null, 30000);
    assert.equal(await p.evaluate(() => __seen("avo").length), 0);
    await until(p, () => __flor() === 1, null, 50000);
  }, forced(2, { condition: "clear-night", phase: "night", rising: true, temperature: 11 }));

  h.test("rain: umbrellas on the walkers, the jar still on the sill", async (p) => {
    await install(p);
    await until(p, () => __seen().some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    assert.equal(await p.evaluate(() => !!__k("vidro")), false);
  }, opts({ condition: "rainy", phase: "afternoon", temperature: 14 }));

  h.test("storm: the jar behind the glass, and nobody stands still", async (p) => {
    await install(p);
    await until(p, () => !!__k("vidro"), null, 15000);
    await until(p, () => __seen().length > 0, null, 30000);
    const still = await p.evaluate(async () => {
      const at = new Map(), t0 = performance.now();
      let worst = 0;
      while (performance.now() - t0 < 10000) {
        for (const a of __seen()) {
          const x = Math.round(__rect(a).left), q = at.get(a), now = performance.now();
          if (!q || q.x !== x) at.set(a, { x, t: now }); else worst = Math.max(worst, now - q.t);
        }
        await new Promise((r) => setTimeout(r, 50));
      }
      return worst;
    });
    assert.ok(still < 900, `stood still for ${Math.round(still)} ms`);
  }, opts({ condition: "lightning-rainy", phase: "afternoon", temperature: 15 }));

  h.test("snow: a white puff at the jar before the hand-over", async (p) => {
    await install(p);
    await until(p, () => __flor() === 3, null, 15000);
    const florF = () => { const b = __box(), i = b && b.querySelector('[data-k="flor"] img'); return __frame(i, 14); };
    await until(p, (f) => eval(f)() === 4, florF.toString(), 15000);
    // the brush: a white puff at the jar, and the flowers clean (frame 0)
    await until(p, (f) => { const b = __box(); return (!!b && !!b.closest("[data-sf-decor]").querySelector(".pt")) || eval(f)() === 0; }, florF.toString(), 80000);
  }, opts({ condition: "snowy", phase: "morning", temperature: 4, band: "cold" }, { timeout: 120000 }));

  h.test("a frost: the jar taken in behind the glass", async (p) => {
    await install(p);
    await until(p, () => !!__k("vidro") && __jarF() === 2, null, 15000);
  }, opts({ condition: "sunny", phase: "morning", temperature: -3 }));

  h.test("heat: the cup comes once and the jar is topped up", async (p) => {
    await install(p);
    await until(p, () => __jarF() === 0, null, 15000);
    await until(p, () => __seen().some((a) => a.querySelector('[data-look="copo"]')), null, 50000);
    await until(p, () => __jarF() === 1, null, 20000);
  }, opts({ condition: "sunny", phase: "morning", temperature: 33 }));

  h.test("no cards: three walkers along the bottom; no window", async (p) => {
    await install(p);
    await until(p, () => __seen().length === 3, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("abril-janela").length), 0);
  }, opts({ condition: "sunny", phase: "afternoon" }, { query: { tiles: "0", stack: "0" }, timeout: 60000 }));

  h.test("on its real date: 25 April 2027", async (p) => {
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor]') || T.decor("abril-janela").length > 0, null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), ID);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-04-25", condition: "sunny", phase: "morning" } }, timeout: 60000 });

  for (const date of ["2027-04-24", "2027-04-26"]) h.test(`nothing on ${date}`, async (p) => {
    await new Promise((r) => setTimeout(r, 6000));
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length + T.decor("abril-janela").length), 0);
  }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "sunny", phase: "morning" } }, timeout: 30000 });
});
