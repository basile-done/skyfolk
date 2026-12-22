// Nikolaus on the mock dashboard: the doorstep with its two boots, the boots
// polished in the evening of the 5th, the cat alone in the small hours with
// the door shut, the footprints at dawn in snow, the children finding the
// boots, St Nicholas and his helper giving each child a bag, the farewell,
// the bottom-edge version without cards, and nobody standing on anybody at
// 390 px. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "nikolaus-de";
const cfg = (part, condition, phase, extra = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...extra } });
const house = (p) => until(p, () => T.decor("doorstep").length >= 1, null, 15000);
const boots = (p) => p.evaluate(() => T.decor("doorstep")[0].querySelectorAll("[data-boot]").length);
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase]; });
// In the page: the actors seen now (connected, opacity over 0.5, on the screen), by name.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return a.isConnected && parseFloat(getComputedStyle(a).opacity) > 0.5 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight;
  });
});
// Sample the figures for ms: the pairs whose boxes overlap by a third of the narrower one for a second or more.
const onEachOther = (p, ms) => p.evaluate(async (ms) => {
  const names = ["kid", "kid2", "bishop", "rup", "cat"], runs = {}, seen = new Set(), t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const now = performance.now(), A = names.flatMap((n) => __seen(n).map((el) => ({ n, b: el.getBoundingClientRect() })));
    A.forEach((x) => seen.add(x.n));
    for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) {
      const x = A[i].b, y = A[j].b, w = Math.min(x.right, y.right) - Math.max(x.left, y.left), hh = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top);
      const k = `${A[i].n}/${A[j].n}`, r = runs[k] || (runs[k] = { from: null, max: 0 });
      if (w > 0 && hh > 0 && w / Math.min(x.width, y.width) >= 0.34) { if (r.from == null) r.from = now; r.max = Math.max(r.max, now - r.from); } else r.from = null;
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  return { over: Object.entries(runs).filter(([, r]) => r.max >= 1000).map(([k, r]) => `${k} ${Math.round(r.max)} ms`), seen: [...seen] };
}, ms);

// From the saint's first step for ms: how far each of the two walks at full strength (opacity over 0.9)
// before he first stands still for 1.5 s (the way in), and the doorstep's lowest strength: at every
// moment its most opaque box (a change fades the new box in over the old one, never both at half).
const visitWalk = (p, ms) => p.evaluate(async (ms) => {
  const walk = {}, t0 = performance.now(), at = (n) => { const el = __seen(n)[0]; if (!el || parseFloat(getComputedStyle(el).opacity) <= 0.9) return null; const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.bottom]; };
  let house = 1;
  while (performance.now() - t0 < ms) {
    const now = performance.now();
    for (const n of ["bishop", "rup"]) {
      const w = walk[n] || (walk[n] = { px: 0, last: null, still: null, done: false }), q = at(n);
      if (w.done || !q) continue;
      if (w.last) { const d = Math.hypot(q[0] - w.last[0], q[1] - w.last[1]); w.px += d; if (d < 0.5) { w.still = w.still ?? now; if (w.px > 0 && now - w.still >= 1500) w.done = true; } else w.still = null; }
      w.last = q;
    }
    const boxes = T.decor("doorstep").flatMap((g) => [...g.querySelectorAll(".db")]);
    if (boxes.length) house = Math.min(house, Math.max(...boxes.map((b) => parseFloat(getComputedStyle(b).opacity))));
    await new Promise((r) => setTimeout(r, 50));
  }
  return { bishop: Math.round(walk.bishop ? walk.bishop.px : 0), rup: Math.round(walk.rup ? walk.rup.px : 0), house: +house.toFixed(2) };
}, ms);

describe("nikolaus-de", () => {
  h.test("the afternoon: the saint and his helper come to the door, and both children hold a bag of their own", async (p) => {
    await house(p); await install(p);
    assert.equal(await boots(p), 2, "two boots");
    assert.deepEqual(await ctxOf(p), ["day", "afternoon"]);
    await until(p, () => __seen("bishop").length, null, 20000);
    const w = await visitWalk(p, 14000);
    assert.ok(w.bishop >= 120 && w.rup >= 100, `walked in along the cards: ${JSON.stringify(w)}`);
    assert.ok(w.house >= 0.99, `the doorstep never pales: ${JSON.stringify(w)}`);
    await until(p, () => ["kid", "kid2"].every((n) => __seen(n).some((a) => a.querySelector('[data-look="bag"]'))), null, 60000);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 120000 });

  h.test("the afternoon at 390 px: the saint and his helper walk in along the cards, the doorstep never pales", async (p) => {
    await house(p); await install(p);
    await until(p, () => __seen("bishop").length, null, 20000);
    const w = await visitWalk(p, 14000);
    assert.ok(w.bishop >= 120 && w.rup >= 100, `walked in along the cards: ${JSON.stringify(w)}`);
    assert.ok(w.house >= 0.99, `the doorstep never pales: ${JSON.stringify(w)}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "sunny", "afternoon"), timeout: 120000 });

  h.test("the afternoon at 390 px: nobody stands or walks on anybody, all four seen", async (p) => {
    await house(p); await install(p);
    const r = await onEachOther(p, 45000);
    assert.deepEqual(r.over, [], JSON.stringify(r));
    for (const n of ["bishop", "rup", "kid", "kid2"]) assert.ok(r.seen.includes(n), `${n} seen: ${r.seen}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "sunny", "afternoon"), timeout: 120000 });

  h.test("the morning at 390 px: the two children find the boots, apart from each other", async (p) => {
    await house(p); await install(p);
    const r = await onEachOther(p, 30000);
    assert.deepEqual(r.over, [], JSON.stringify(r));
    for (const n of ["kid", "kid2"]) assert.ok(r.seen.includes(n), `${n} seen: ${r.seen}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("the evening of the 5th: the two dull boots end up polished on the step", async (p) => {
    await house(p);
    const state = (b) => p.evaluate((b) => Math.max(...T.decor("doorstep").flatMap((x) => [...x.querySelectorAll(`[data-boot="${b}"]`)]).map((e) => +e.dataset.state)), b);
    assert.deepEqual([await state("a"), await state("b")], [0, 0], "dull at first");
    await until(p, () => T.decor("doorstep").some((x) => x.querySelector('[data-boot="a"][data-state="1"]')), null, 45000);
    await until(p, () => T.decor("doorstep").some((x) => x.querySelector('[data-boot="b"][data-state="1"]')), null, 45000);
    assert.deepEqual(await ctxOf(p), ["lead", "night"]);
  }, { mode: "window", cfg: cfg("lead", "cloudy", "night"), timeout: 120000 });

  h.test("the small hours of the 6th: for 10 s only the cat, no child, not even in the doorway", async (p) => {
    await house(p); await install(p);
    await until(p, () => __seen("cat").length, null, 20000);
    const bad = await p.evaluate(async () => {
      const out = [], t0 = performance.now();
      while (performance.now() - t0 < 10000) {
        if (__seen("kid").length || __seen("kid2").length) out.push("a child");
        for (const d of T.decor("doorstep").flatMap((x) => [...x.querySelectorAll("[data-door]")])) if (!["0", "1"].includes(d.dataset.door)) out.push(`door ${d.dataset.door}`);
        await new Promise((r) => setTimeout(r, 100));
      }
      return [...new Set(out)];
    });
    assert.deepEqual(bad, []);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: true }), timeout: 60000 });

  h.test("dawn in snow: the night's footprints are in the snow before the cat takes a step", async (p) => {
    await house(p);
    // the first cat of the window, still fading in at the card's end (no step of its own yet)
    const n = await (await until(p, () => { const c = document.querySelector('#skyfolk-show [data-sf-actor="cat"]'); return c ? T.capsEl().querySelectorAll("ellipse").length : false; }, null, 20000)).jsonValue();
    assert.ok(n >= 9, `${n} footprints`);
  }, { mode: "window", cfg: cfg("day", "snowy", "dawn", { rising: true, temperature: -5 }), timeout: 60000 });

  h.test("dusk of the 6th: the saint walks on with his helper", async (p) => {
    await house(p); await install(p);
    await until(p, () => __seen("bishop").length && __seen("rup").length && __seen("kid").length, null, 30000);
  }, { mode: "window", cfg: cfg("day", "cloudy", "dusk"), timeout: 90000 });

  h.test("no cards: the visit on the bottom edge, the boots there and no doorstep, nobody on anybody", async (p) => {
    await install(p);
    await until(p, () => __seen("boot-a").length && __seen("bishop").length, null, 20000);
    assert.ok(await p.evaluate(() => __seen("bishop").concat(__seen("boot-a")).every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) <= 6)), "along the bottom edge");
    const r = await onEachOther(p, 35000);
    assert.deepEqual(r.over, [], JSON.stringify(r));
    for (const n of ["bishop", "rup", "kid", "kid2"]) assert.ok(r.seen.includes(n), `${n} seen: ${r.seen}`);
    assert.equal(await p.evaluate(() => T.decor("doorstep").length), 0, "no doorstep as well");
    assert.ok(await p.evaluate(() => __seen("bishop").concat(__seen("boot-a")).every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) <= 6)), "along the bottom edge");
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("on its real dates (5 Dec is the eve)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-05" } } });
});
