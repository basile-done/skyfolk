// Biikebrennen on the mock dashboard: builders and the growing pile, the
// unlit torch arrival, speech and call followed by a burning four-person ring
// in the first evening window, later embers and supper, cold ash with the
// free-morning child, one adult in the small hours, and two people on a phone.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness(), ID = "biikebrennen-de";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 1,
  preview: { date: part === "after" ? "2027-02-22" : part === "lead" ? "2027-02-20" : "2027-02-21", condition, phase, temperature: 7, ...o } });
const install = (p) => p.evaluate(() => {
  window.__frame = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), w = img.parentElement.offsetWidth; return Math.round(-m.m41 / w); };
  window.__box = (id = "biike-pile") => T.decor(id)[0] || null;
  window.__fire = () => { const b = __box(), f = b && [...b.querySelectorAll(".ember-f img")].pop(); return f ? __frame(f) : null; };
  window.__glow = () => { const b = __box(), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : 0; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    if (a.dataset.sfActor === "pile") return false;
    const r = a.getBoundingClientRect(); return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__centres = () => __seen().map((a) => { const r = a.getBoundingClientRect(); return Math.round(r.left + r.width / 2); }).sort((p, q) => p - q);
  window.__pileEl = () => document.querySelector('[data-sf-actor="pile"]');
  window.__pileFrame = () => { const el = __pileEl(); return el ? __frame(el.querySelector("img.st")) : null; };
  window.__fireRect = () => {
    const b = __box(), w = b && b.querySelector(".ember-w");
    if (w) return w.getBoundingClientRect();
    const el = __pileEl();
    return el ? el.querySelector(".sq").getBoundingClientRect() : null;
  };
  window.__round = () => {
    const fr = __fireRect();
    if (!fr) return 0;
    const fc = fr.left + fr.width / 2;
    return __seen().filter((a) => {
      const r = a.getBoundingClientRect(), c = r.left + r.width / 2;
      return Math.abs(c - fc) > fr.width / 2 + r.width / 2 - 8 && Math.abs(r.bottom - fr.bottom) < 24;
    }).length;
  };
  window.__sitters = () => {
    const b = __box("biike-supper"), tb = b && b.querySelector(".biike-table");
    if (!tb) return 0;
    const tr = tb.getBoundingClientRect();
    return __seen().filter((a) => ["speaker", "woman"].includes(a.dataset.sfActor) && __frame(a.querySelector("img.st")) === 11)
      .filter((a) => { const r = a.getBoundingClientRect(); return r.right <= tr.left + 6 || r.left >= tr.right - 6; }).length;
  };
  window.__pileCount = () => (document.querySelector('[data-sf-actor="pile"]') ? 1 : 0) + (__box() ? 1 : 0);
  window.__watch = async (n, want = 1, ms = 90000) => {
    const order = new Map(); let seq = 0; const snaps = [], keys = new Set(), start = Date.now();
    while (Date.now() - start < ms && snaps.length < want) {
      const all = __seen();
      for (const a of all) if (!order.has(a)) order.set(a, seq++);
      const actors = all.filter((a) => __frame(a.querySelector("img.st")) === 6);
      if (actors.length >= n) {
        const fr = __fireRect(), box = __box();
        if (fr) {
          const pc = fr.left + fr.width / 2;
          const key = actors.map((a) => order.get(a)).sort((x, y) => x - y).join(",");
          if (!keys.has(key)) {
            keys.add(key);
            snaps.push({ pileC: Math.round(pc), pileFrac: box && box.card ? +(((pc - box.card.l) / (box.card.r - box.card.l)).toFixed(2)) : null,
              actors: actors.map((a) => { const r = a.getBoundingClientRect(), c = r.left + r.width / 2; return { ord: order.get(a), c: Math.round(c), dist: Math.round(Math.abs(c - pc)), side: Math.sign(c - pc) }; }) });
          }
        }
      }
      await T.sleep(50);
    }
    return snaps;
  };
  window.__speech = false; window.__call = false; window.__litAt = null;
  const scan = () => {
    for (const a of document.querySelectorAll('[data-sf-actor="speaker"]')) {
      const f = __frame(a.querySelector("img.st")); if (f === 7) __speech = true; if (f === 8) __call = true;
    }
    const f = __fire(); if (f != null && f >= 3 && f <= 8 && __litAt == null) __litAt = performance.now();
  };
  window.__scan = scan; new MutationObserver(scan).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["style"] });
});
const restart = (p, phase = "night") => p.evaluate(async (phase) => {
  sfTest.SHOW.stop();
  await T.until(() => !__box() && !document.querySelector("#skyfolk-show [data-sf-actor]"), 10000, 50);
  wb.biikeDate = null;
  wb.setPreview({ date: "2027-02-21", condition: "clear-night", phase, rising: false, temperature: 7 });
  await T.until(T.decorSettled, 10000, 50);
  window.__opened = performance.now(); window.__testWindow = wb.playSeasonal("biikebrennen-de:day");
}, phase);
// Consecutive real windows of one date; the date record survives each one.
const windows = (p, n) => p.evaluate(async (n) => {
  sfTest.SHOW.stop(); sfTest.SHOW.FIRST = 1e9; sfTest.SHOW.runMs = () => 1; wb.biikeDate = null;
  wb.setPreview({ date: "2027-02-21", condition: "clear-night", phase: "night", rising: false, temperature: 7 });
  await T.until(T.decorSettled, 30000, 50);
  const out = [];
  for (let i = 0; i < n; i++) {
    let done = false, first = null, table = false, sitStart = null, sitEnd = null;
    const w = wb.playSeasonal("biikebrennen-de:day").then(() => { done = true; });
    await T.until(() => done || __box(), 20000, 20); first = __fire();
    while (!done) {
      table ||= !!__box("biike-supper");
      if (__sitters() >= 2) { if (sitStart == null) sitStart = performance.now(); sitEnd = performance.now(); }
      await T.sleep(50);
    }
    await w; out.push({ first, table, sitters: sitStart == null ? 0 : Math.round(sitEnd - sitStart), st: { ...(wb.biikeDate ? wb.biikeDate.st : {}) } });
    await T.until(() => !__box(), 10000, 50);
  }
  return out;
}, n);

// Every frame: each load in a builder's hands until it is taken out of them,
// with its opacity, how far it has moved on and the pile's frame.
const loads = (p, n) => p.evaluate((n) => new Promise((done) => {
  const seen = new Map(), out = [], start = performance.now();
  const tick = () => {
    for (const img of document.querySelectorAll('#skyfolk-show [data-sf-actor="builder"] img:is([data-look="brush"], [data-look="fir"])')) {
      if (!seen.has(img)) seen.set(img, { actor: img.closest("[data-sf-actor]"), look: img.dataset.look, frames: [] });
    }
    for (const [img, r] of seen) {
      if (img.isConnected) {
        const a = img.getBoundingClientRect(), b = r.actor.getBoundingClientRect(), fire = __fireRect();
        const toPile = fire ? Math.sign(fire.left + fire.width / 2 - (b.left + b.width / 2)) : 0;
        r.frames.push({ op: +getComputedStyle(img).opacity, x: a.left - b.left, toPile, pile: __box() ? __fire() : __frame([...(__pileEl()?.querySelectorAll("img.st") || [])].pop()) });
      } else if (r.actor.isConnected) { out.push({ look: r.look, frames: r.frames }); seen.delete(img); }
      else seen.delete(img);
    }
    if (out.length >= n || performance.now() - start > 80000) done(out); else requestAnimationFrame(tick);
  };
  tick();
}), n);
const putDownSeen = (r) => {
  const mid = r.frames.filter((f) => f.op > 0.1 && f.op < 0.9), ops = r.frames.map((f) => +f.op.toFixed(2));
  assert.ok(mid.length, `${r.look} is cut from whole to gone: ${ops.slice(-12)}`);
  assert.ok(ops.at(-1) < 0.1, `${r.look} is faded out before it is taken away: ${ops.slice(-12)}`);
  const last = r.frames.at(-1);
  assert.ok((last.x - r.frames[0].x) * last.toPile >= 5, `${r.look} moves towards the pile: ${r.frames[0].x} to ${last.x}, pile ${last.toPile}`);
  return { mid, side: last.toPile };
};

describe("biikebrennen-de", () => {
  // With cards, the room beside the pile decides where the builder stands; on
  // the bare bottom edge the side alternates from one visit to the next.
  for (const [where, query, bare] of [["390 px", { demo: "home" }, false], ["390 px, no cards", { tiles: "0", stack: "0" }, true]]) {
    h.test(`${where}, lead dawn: the brushwood fades into the pile, as the pile grows`, async (p) => {
      await install(p);
      const r = await loads(p, 2);
      assert.equal(r.length, 2, "two visits with a bundle");
      const [first, next] = r.map(putDownSeen);
      if (bare) assert.equal(first.side, -next.side, "one visit from each side");
      assert.ok(first.mid.some((f) => f.pile === 1), "the half pile comes in while the bundle goes");
      assert.equal(r[0].frames[0].pile + 0, 0, "the pile is low when the builder brings the bundle");
    }, { mode: "window", query, viewport: PHONE, cfg: cfg("lead", "sunny", "dawn", { rising: true }), timeout: 150000 });
  }

  h.test("390 px, lead morning: the dry fir and the brushwood are both put down where that can be seen", async (p) => {
    await install(p);
    const r = await loads(p, 2);
    assert.deepEqual(r.map((l) => l.look).sort(), ["brush", "fir"]);
    r.forEach(putDownSeen);
  }, { mode: "window", query: { demo: "home" }, viewport: PHONE, cfg: cfg("lead", "partlycloudy", "morning", { rising: true }), timeout: 120000 });

  h.test("lead morning: two visible builders and the half-height pile", async (p) => {
    await install(p); await until(p, () => __box() && __seen("builder").length === 2 && __seen("builder").every((a) => +getComputedStyle(a).opacity > 0.99), null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 1);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
  }, { mode: "window", cfg: cfg("lead", "partlycloudy", "morning", { rising: true }), timeout: 90000 });

  h.test("day dusk: four visible torch bearers around a pile that stays unlit", async (p) => {
    await install(p);
    await until(p, () => __box() && __seen().length === 4 && __seen().every((a) => a.querySelector('[data-look="torch"]')), null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 2); assert.equal(await p.evaluate(() => __glow()), 0);
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { rising: false }), timeout: 90000 });

  h.test("a fresh evening window: speech, call, ignition and four beside the fire before half the minute", async (p) => {
    await install(p); await restart(p);
    await until(p, () => __speech && __call, null, 30000);
    await until(p, () => __litAt != null && __fire() >= 3 && __fire() <= 8 && __round() === 4 && wb.biikeDate && wb.biikeDate.st.rings === 1, null, 30000);
    const r = await p.evaluate(() => ({ elapsed: __litAt - __opened, speaker: __seen("speaker").length, states: { ...wb.biikeDate.st }, centres: __centres() }));
    assert.ok(r.elapsed < 30000, `fire visible after ${Math.round(r.elapsed)} ms`);
    assert.equal(r.speaker, 1); assert.equal(r.states.spoken, true); assert.equal(r.states.lit, true); assert.equal(r.states.rings, 1);
    for (let i = 1; i < r.centres.length; i++) assert.ok(r.centres[i] - r.centres[i - 1] >= 34, `figures apart: ${r.centres}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 90000 });

  h.test("later windows open on flames, then embers, then the kale supper and quiet embers", async (p) => {
    await install(p); const w = await windows(p, 4);
    assert.equal(w[0].st.lit, true); assert.equal(w[0].st.rings, 1);
    assert.ok(w[1].first >= 3 && w[1].first <= 8, `the second window opens burning: ${w[1].first}`);
    assert.equal(w[1].st.embers, true); assert.equal(w[2].first, 9); assert.equal(w[2].table, true); assert.equal(w[2].st.supper, true); assert.equal(w[3].first, 9);
    assert.ok(w[2].sitters >= 7500, `the sitters sit beside the table for ${w[2].sitters} ms`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 240000 });

  h.test("the real after-date: cold ash, an adult and the free-morning child", async (p) => {
    await install(p); await until(p, () => __box() && __seen("child").length === 1 && __seen().length === 2, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 10); assert.equal(await p.evaluate(() => __glow()), 0);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "after");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-02-22", condition: "sunny", phase: "morning", rising: true, temperature: 8 } }, timeout: 90000 });

  h.test("after small hours: one adult at cold ash and never a child", async (p) => {
    await install(p); await until(p, () => __box() && __seen().length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __seen("child").length), 0); assert.equal(await p.evaluate(() => __seen("elder").length), 1); assert.equal(await p.evaluate(() => __fire()), 10);
  }, { mode: "window", cfg: cfg("after", "clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("390 px: the evening keeps the fire and reduces the crowd to two", async (p) => {
    await install(p); await until(p, () => __box() && __litAt != null && __seen().length === 2, null, 50000);
    assert.equal(await p.evaluate(() => __seen().length), 2); assert.ok(await p.evaluate(() => __fire() >= 3 && __fire() <= 8));
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 120000 });

  h.test("day morning: two adults gather round the unlit pile", async (p) => {
    await install(p); await until(p, () => __box() && __round() >= 2, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 2);
    assert.ok((await p.evaluate(() => __seen().length)) >= 2);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", { rising: true, temperature: 12 }), timeout: 90000 });

  h.test("windy evening: the crowd stands upwind and the flames lean away from it", async (p) => {
    await install(p);
    await until(p, () => __box() && __fire() >= 5 && __fire() <= 8 && __round() >= 2, null, 60000);
    const r = await p.evaluate(() => {
      const fr = __fireRect(), fc = fr.left + fr.width / 2;
      return { f: __fire(), sides: __centres().map((c) => Math.sign(c - fc)) };
    });
    assert.ok(r.sides.length >= 2 && r.sides.every((s) => s === r.sides[0] && s !== 0), `the crowd on one side: ${r.sides}`);
    if (r.sides[0] > 0) assert.ok(r.f >= 5 && r.f <= 6, `flames lean left, away from the crowd: frame ${r.f}`);
    else assert.ok(r.f >= 7 && r.f <= 8, `flames lean right, away from the crowd: frame ${r.f}`);
  }, { mode: "window", cfg: cfg("day", "windy", "night", { rising: false }), timeout: 120000 });

  h.test("along the bottom edge: the pile stays between visits and the crowd stands beside it", async (p) => {
    await install(p);
    await until(p, () => __pileEl() && __pileFrame() >= 3 && __pileFrame() <= 8 && __seen().length === 2, null, 90000);
    assert.equal(await p.evaluate(() => __round()), 2);
    await p.evaluate(() => { window.__pileRef = __pileEl(); });
    await until(p, () => __seen().length === 0, null, 90000);
    const between = await p.evaluate(() => ({ same: __pileEl() === window.__pileRef, op: +getComputedStyle(__pileEl()).opacity, f: __pileFrame() }));
    assert.ok(between.same && between.op > 0.9 && between.f >= 3 && between.f <= 8, `the same lit pile between visits: ${JSON.stringify(between)}`);
    await until(p, () => __seen().length === 2 && __pileEl() === window.__pileRef, null, 90000);
  }, { mode: "window", query: { tiles: "0", stack: "0" }, cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 240000 });

  h.test("one row of cards: the pile and the crowd play along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __pileEl() && __pileFrame() === 2 && __seen().length === 2, null, 90000);
    const r = await p.evaluate(() => ({
      ih: innerHeight,
      pileBottom: Math.round(__pileEl().getBoundingClientRect().bottom),
      feet: __seen().map((a) => Math.round(a.getBoundingClientRect().bottom)),
      centres: __centres(),
    }));
    assert.ok(r.pileBottom > r.ih - 90, `the pile at the bottom: ${r.pileBottom} of ${r.ih}`);
    assert.ok(r.feet.every((y) => y > r.ih - 90), `the crowd at the bottom: ${r.feet}`);
    assert.ok(r.centres[1] - r.centres[0] >= 34, `the crowd apart: ${r.centres}`);
  }, { mode: "window", query: { sections: "4", tiles: "2", stack: "0" }, cfg: cfg("day", "partlycloudy", "afternoon", { temperature: 12 }), timeout: 120000 });

  h.test("no cards with wind: everybody on the upwind side, first in innermost", async (p) => {
    await install(p);
    const snaps = await p.evaluate(() => __watch(2, 1, 90000));
    assert.equal(snaps.length, 1, JSON.stringify(snaps));
    const a = snaps[0].actors;
    assert.equal(a.length, 2);
    assert.ok(a.every((x) => x.side === a[0].side && x.side !== 0), `one side only: ${JSON.stringify(a)}`);
    const byOrd = [...a].sort((x, y) => x.ord - y.ord);
    assert.ok(byOrd[0].dist < byOrd[1].dist, `first to set off is innermost, so nobody passes a standing figure: ${JSON.stringify(a)}`);
  }, { mode: "window", query: { tiles: "0", stack: "0" }, cfg: cfg("day", "windy", "night", { rising: false }), timeout: 150000 });

  h.test("from either end of its card: first to set off takes the innermost place on each side", async (p) => {
    await install(p);
    const snaps = await p.evaluate(() => __watch(4, 2, 150000));
    assert.ok(snaps.length >= 2, `two opposite entries watched: ${JSON.stringify(snaps.map((s) => s.pileFrac))}`);
    for (const s of snaps) {
      assert.ok(s.pileFrac == null || (s.pileFrac > 0 && s.pileFrac < 1), `pile on its card: ${s.pileFrac}`);
      for (const side of [-1, 1]) {
        const stream = s.actors.filter((x) => x.side === side).sort((x, y) => x.ord - y.ord);
        for (let i = 1; i < stream.length; i++) assert.ok(stream[i].dist > stream[i - 1].dist, `side ${side} innermost first: ${JSON.stringify(stream)}`);
      }
    }
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 300000 });

  h.test("along the bottom edge: a figure stays invisible after its exit", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const rec = new Map(); let resurrect = false; const start = Date.now();
      while (Date.now() - start < 120000) {
        for (const el of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
          if (el.dataset.sfActor === "pile") continue;
          const rect = el.getBoundingClientRect();
          if (!(rect.left < innerWidth && rect.right > 0 && rect.top < innerHeight && rect.bottom > 0)) continue;
          if (!rec.has(el)) rec.set(el, { seen: false, faded: false });
          const o = +getComputedStyle(el).opacity, x = rec.get(el);
          if (o > 0.5) x.seen = true;
          if (x.seen && o < 0.5) x.faded = true;
          if (x.faded && o > 0.5) resurrect = true;
        }
        if ([...rec.values()].filter((x) => x.faded).length >= 2 && __seen().length === 0) break;
        await T.sleep(30);
      }
      return { resurrect, faded: [...rec.values()].filter((x) => x.faded).length, total: rec.size };
    });
    assert.equal(r.resurrect, false, JSON.stringify(r));
    assert.ok(r.faded >= 2, `two figures were seen to fade out: ${JSON.stringify(r)}`);
  }, { mode: "window", query: { tiles: "0", stack: "0" }, cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 180000 });

  h.test("never more than one pile when the bottom edge gives way to a card", async (p) => {
    await install(p);
    await p.evaluate(async () => {
      sfTest.SHOW.stop();
      await T.until(() => !__box() && !document.querySelector("#skyfolk-show [data-sf-actor]"), 10000, 50);
      const walk = (root, fn) => { root.querySelectorAll?.("*").forEach((el) => { fn(el); if (el.shadowRoot) walk(el.shadowRoot, fn); }); };
      window.__cards = (show) => walk(document, (el) => { if (el.localName === "ha-card") el.style.display = show ? "" : "none"; });
      __cards(false);
      wb.biikeDate = null;
      wb.setPreview({ date: "2027-02-21", condition: "clear-night", phase: "night", rising: false, temperature: 7 });
      await T.until(T.decorSettled, 10000, 50);
      window.__maxPiles = 0; window.__sawFixed = false; window.__sawCard = false;
      window.__pileTimer = setInterval(() => {
        const n = __pileCount(); if (n > window.__maxPiles) __maxPiles = n;
        if (document.querySelector('[data-sf-actor="pile"]')) __sawFixed = true;
        if (__box()) __sawCard = true;
      }, 30);
      window.__opened = performance.now(); window.__testWindow = wb.playSeasonal("biikebrennen-de:day");
    });
    await until(p, () => __pileEl() && __seen().length === 2, null, 90000);
    await p.evaluate(() => __cards(true));
    // the timer's own sample, not __box(): the page can show the card pile
    // between two samples, and the timer is stopped right after
    await until(p, () => window.__sawCard, null, 120000);
    const r = await p.evaluate(() => { clearInterval(window.__pileTimer); return { max: window.__maxPiles, fixed: window.__sawFixed, card: window.__sawCard }; });
    assert.ok(r.fixed && r.card, `both piles seen in turn: ${JSON.stringify(r)}`);
    assert.ok(r.max <= 1, `never two piles at once: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 300000 });
});
