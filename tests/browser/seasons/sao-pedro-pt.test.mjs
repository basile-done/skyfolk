// São Pedro on the mock dashboard: the night (the file with lit arches, the
// sardine handed at the door, the embers jumped from outside the glow), rain,
// the dusk, the dawn walk home, the daytime scenes, a phone's width and the
// walk without cards.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sao-pedro-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (pv, wx) => ({ ...ON, seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 20, ...wx } });
const night = (extra) => ({ condition: "clear-night", phase: "night", rising: false, ...extra });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__box = (id) => T.decor(id)[0] || null;
  window.__has = (sel) => !!document.querySelector(sel);
});
const mid = (r) => (r.left + r.right) / 2;
// The couples' step: a dancer and her partner standing still, face to face,
// for 1.5 s at least (sampled every 100 ms for up to 45 s).
const step = (p) => p.evaluate(async () => {
  const face = (el) => (el.fl && /scaleX\(-1\)/.test(el.fl.style.transform) ? -1 : 1), since = new Map(), last = new Map();
  for (let t = 0; t < 45000; t += 100) {
    const now = performance.now(), at = (a) => { const r = __rect(a); return (r.left + r.right) / 2; };
    for (const a of [...__seen("tricana"), ...__seen("rapaz")]) {
      const x = at(a);
      if (!last.has(a) || Math.abs(last.get(a) - x) >= 1) since.set(a, now);
      last.set(a, x);
    }
    for (const w of __seen("tricana")) {
      if (now - since.get(w) < 1500) continue;
      const x = at(w);
      if (__seen("rapaz").some((m) => now - since.get(m) >= 1500 && Math.abs(at(m) - x) < 50 && face(m) === Math.sign(x - at(m)) && face(w) === Math.sign(at(m) - x))) return true;
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  return false;
});

describe("São Pedro", () => {
  h.test("the night: swags, the table, the stand, dancers in file with lit arches", async (p) => {
    await install(p);
    await until(p, () => !!__box("mesa") && !!__box("fio") && !!__box("trono"), null, 20000);
    await until(p, () => __seen("tricana").length >= 2 && __seen("rapaz").length >= 2, null, 40000);
    assert.ok(await p.evaluate(() => __seen("rapaz").every((r) => r.querySelector('[data-look="arco"] .glow, [data-look="arco"] [style*="radial"]'))), "lit arches");
    await until(p, () => __seen("adepto").length + __seen("adepta").length >= 1, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night()), timeout: 90000 });

  h.test("the night: the file halts and each couple does its step, face to face", async (p) => {
    await install(p);
    assert.ok(await step(p), "a couple stood face to face for its step");
  }, { mode: "window", cfg: cfg(`${ID}:day`, night()), timeout: 90000 });

  h.test("the night at a phone's width: the couples' step", async (p) => {
    await install(p);
    assert.ok(await step(p), "a couple stood face to face for its step");
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day`, night()), timeout: 90000 });

  h.test("the smaller round of the 29th: the couples' step", async (p) => {
    await install(p);
    assert.ok(await step(p), "a couple stood face to face for its step");
  }, { mode: "window", viewport: { width: 800, height: 900 }, cfg: cfg(`${ID}:day:1`, night()), timeout: 90000 });

  h.test("the night: a sardine is handed at the door", async (p) => {
    await install(p);
    await until(p, () => __seen("server").length === 1 && __seen("guest").length === 1, null, 40000);
    await until(p, () => __has('#skyfolk-show [data-sf-actor="guest"] [data-look="sardinha"]'), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night()), timeout: 90000 });

  h.test("the night: the embers are jumped at a run from outside the glow, never stood beside", async (p) => {
    await install(p);
    await until(p, () => !!__box("fogo"), null, 20000);
    const seen = await p.evaluate(async () => {
      const out = { near: [], high: 0, n: 0, first: null, still: 0 };
      let last = null, t0 = 0;
      for (let t = 0; t < 30000 && !(out.n > 20 && !__seen("jumper").length); t += 100) {
        const b = __box("fogo"), a = __seen("jumper")[0];
        if (b && a) {
          const r = __rect(a), f = __rect(b), cx = (f.left + f.right) / 2, x = (r.left + r.right) / 2, dx = Math.abs(x - cx), now = performance.now();
          out.n++;
          if (out.first == null) out.first = Math.round(dx);
          if (dx < 24 && f.bottom - r.bottom > 14) out.high++;
          else if (dx < 24) out.near.push(Math.round(f.bottom - r.bottom));
          // still (the same x) within 60 px of the fire's centre: for how long
          if (dx < 60 && last != null && Math.abs(x - last) < 1) out.still = Math.max(out.still, Math.round(now - t0));
          else t0 = now;
          last = x;
        } else last = null;
        await new Promise((r) => setTimeout(r, 100));
      }
      return out;
    });
    assert.ok(seen.high > 0, "crossed high above");
    assert.deepEqual(seen.near, [], "never low over the embers");
    assert.ok(seen.first >= 79, `comes in from outside the glow (${seen.first} px from the centre)`);
    assert.ok(seen.still <= 500, `never stands still beside the embers (${seen.still} ms)`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night()), timeout: 90000 });

  // What a figure holds is never there, or gone, from one moment to the next:
  // for each figure, its opacity (times the figure's) at every frame it holds
  // one, from the first; the picture may move to the hand of another frame.
  const held = (p, look, ms) => p.evaluate(async ([look, ms]) => {
    const seen = new Map(), t0 = performance.now();
    while (performance.now() - t0 < ms) {
      await new Promise((r) => requestAnimationFrame(r));
      for (const el of document.querySelectorAll(`#skyfolk-show [data-look="${look}"]`)) {
        const a = el.closest("[data-sf-actor]");
        if (!a) continue;
        const o = +getComputedStyle(el).opacity * +getComputedStyle(a).opacity, s = seen.get(a) || seen.set(a, { who: a.dataset.sfActor, first: o }).get(a);
        s.last = o;
      }
      for (const [a, s] of seen) s.gone = !a.querySelector(`[data-look="${look}"]`);
      if ([...seen.values()].some((s) => s.gone)) break;
    }
    return [...seen.values()];
  }, [look, ms]);

  h.test("small hours at a phone's width: the coil comes down with her and fades from her hands", async (p) => {
    const [coil] = await held(p, "rolo", 40000);
    assert.ok(coil, "a coil in her hands");
    assert.ok(coil.first < 0.5, `fades in with her (${coil.first})`);
    assert.ok(coil.gone && coil.last < 0.5, `fades out before it is gone (${coil.last})`);
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(`${ID}:day`, night({ rising: true })), timeout: 90000 });

  h.test("dusk at a phone's width: the sardine fades in at the grill's side, then she turns to the guest", async (p) => {
    await install(p);
    const turned = p.evaluate(async () => {
      for (const t0 = performance.now(); performance.now() - t0 < 40000; await new Promise((r) => requestAnimationFrame(r))) {
        const s = document.querySelector('#skyfolk-show [data-sf-actor="server"]'), g = document.querySelector("[data-grill]");
        if (!s || !g || !s.querySelector('[data-look="sardinha"]')) continue;
        const x = (el) => { const r = el.getBoundingClientRect(); return (r.left + r.right) / 2; };
        return (/scaleX\(-1\)/.test(s.querySelector(".fl").style.transform) ? -1 : 1) === Math.sign(x(g) - x(s));
      }
      return null;
    });
    const seen = await held(p, "sardinha", 40000);
    const first = seen.find((s) => s.who === "server");
    assert.ok(first && first.first < 0.5, `the server's sardine fades in (${first && first.first})`);
    assert.equal(await turned, true, "she faces the grill when it first shows");
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), timeout: 90000 });

  for (const [name, look, pv, wx] of [
    ["the afternoon of the 28th: the grill carried out", "grelha", `${ID}:day`, { condition: "sunny", phase: "afternoon" }],
    ["the morning of the 29th: the broom", "vassoura", `${ID}:day:1`, { condition: "sunny", phase: "morning" }],
  ]) h.test(`at a phone's width, ${name} fades in with her`, async (p) => {
    const [thing] = await held(p, look, 15000);
    assert.ok(thing && thing.first < 0.5, `fades in (${thing && thing.first})`);
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(pv, wx), timeout: 90000 });

  // the hand of the arm held forward is at (29, 21) on the neighbour's box;
  // the grill's rim is 10 to 12 px down its own, 4 to 28 px along
  h.test("at a phone's width: the grill's rim is in her hand, and it fades as it is set down", async (p) => {
    const at = p.evaluate(async () => {
      for (const t0 = performance.now(); performance.now() - t0 < 30000; await new Promise((r) => requestAnimationFrame(r))) {
        const g = document.querySelector('#skyfolk-show [data-look="grelha"]'), a = g && g.closest("[data-sf-actor]");
        // walking: the grill held out in front
        if (a && a.getAnimations({ subtree: true }).some((n) => n.effect.target.matches("img.st"))) return { x: 29 - parseFloat(g.style.left), y: 21 - parseFloat(g.style.top) };
      }
      return null;
    });
    const [grill] = await held(p, "grelha", 40000), hand = await at;
    assert.ok(hand && hand.x >= 4 && hand.x <= 28 && hand.y >= 10 && hand.y <= 12, `the hand on the rim (${JSON.stringify(hand)})`);
    assert.ok(grill && grill.gone && grill.last < 0.5, `fades out before it is gone (${grill && grill.last})`);
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("at a phone's width: she leaves with the broom", async (p) => {
    const end = await p.evaluate(async () => {
      let her = null, last = null;
      for (const t0 = performance.now(); performance.now() - t0 < 80000; await new Promise((r) => requestAnimationFrame(r))) {
        const b = document.querySelector('#skyfolk-show [data-look="vassoura"]');
        her = her || (b && b.closest("[data-sf-actor]"));
        if (!her) continue;
        if (!her.isConnected) return last;
        const r = her.getBoundingClientRect(), o = +getComputedStyle(her).opacity;
        const inside = r.right > 2 && r.left < innerWidth - 2 && r.bottom > 2 && r.top < innerHeight - 2;
        // gone from her hand while she can still be seen: a cut
        if (!her.querySelector('[data-look="vassoura"]') && inside && o > 0.5) return { cut: true };
        last = { inside, o };
      }
      return null;
    });
    assert.ok(end && !end.cut && (!end.inside || end.o < 0.5), `the broom goes with her (${JSON.stringify(end)})`);
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("the night in rain: umbrellas for the crowd, none for the dancers, an awning", async (p) => {
    await install(p);
    await until(p, () => __has("[data-awning]"), null, 20000);
    await until(p, () => __seen("tricana").length >= 1 && __seen("adepta").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => [...__seen("tricana"), ...__seen("rapaz")].filter((a) => a.querySelector('[data-look="umbrella"]')).length), 0);
    assert.ok(await p.evaluate(() => __seen("adepta").every((a) => a.querySelector('[data-look="umbrella"]'))));
  }, { mode: "window", cfg: cfg(`${ID}:day`, night({ condition: "rainy", temperature: 16 })), timeout: 90000 });

  h.test("dusk on the 28th: the lights are on and a guest gets a sardine", async (p) => {
    await install(p);
    await until(p, () => __has("[data-grill=\"1\"]") && __seen("guest").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __seen("tricana").length + __seen("jumper").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), timeout: 90000 });

  h.test("the morning of the 28th: a child helps hang the swags on the next cards", async (p) => {
    await install(p);
    await until(p, () => __seen("miudo").length === 1 && __seen("vizinha").length === 1, null, 40000);
    await until(p, () => T.decor("fio").length >= 2, null, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("the dawn of the 29th: one couple walks home, the grill goes in", async (p) => {
    await install(p);
    await until(p, () => __seen("tricana").length === 1 && __seen("rapaz").length === 1, null, 40000);
    await until(p, () => __has("[data-table]") && !__has("[data-grill]"), null, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "dawn" }), timeout: 120000 });

  h.test("the morning of the 29th: the broom, and the ash swept away", async (p) => {
    await install(p);
    await until(p, () => __has('[data-look="vassoura"]'), null, 40000);
    await until(p, () => !__box("fogo") && !!__box("mesa"), null, 90000);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "morning" }), timeout: 150000 });

  h.test("at a phone's width: two couples at most", async (p) => {
    await install(p);
    await until(p, () => __seen("tricana").length >= 1, null, 40000);
    assert.ok(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="tricana"]').length) <= 2);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day`, night()), timeout: 90000 });

  h.test("without cards: the file walks the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("tricana").some((a) => __rect(a).bottom > innerHeight - 12), null, 40000);
  }, { mode: "window", viewport: { width: 1280, height: 800 }, cfg: cfg(`${ID}:day`, night()), query: { tiles: "0", stack: "0" }, timeout: 90000 });
});
