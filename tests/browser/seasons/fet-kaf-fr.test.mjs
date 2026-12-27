// Fèt Kaf on the mock dashboard: the kabar at night (the ring, the drum,
// the rattle shaken, the singer's call and the ring's answer), on a phone
// and on small tiles with fewer people, in rain, storm, snow, heat and wind;
// after a scroll the kabar and the stalls on a card in view; the parade in
// the morning, its people always apart, also on tiles of 95 px; the stalls in
// the afternoon; one quiet walker at dawn, in the small hours and where no
// card has room for the ring; fog, frost and exceptional weather; the real
// date. Dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fet-kaf-fr";
const ON = { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-06-01", temperature: 26, ...wx } });
const NIGHT = { condition: "clear-night", phase: "night", rising: false };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__figs = (role) => T.decor("kf-kabar").flatMap((b) => [...b.querySelectorAll(`[data-role="${role}"]`)]);
  // the boxes of a decoration that stand whole on the screen, shown, with their figures
  window.__inView = (id) => T.decor(id).filter((b) => { const r = b.getBoundingClientRect(), root = document.getElementById(b.closest("[id]").id); return r.top > 0 && r.bottom < innerHeight && +getComputedStyle(root).opacity > 0.9 && b.querySelectorAll("[data-role]").length >= 3; });
  // the frame a figure shows now
  window.__frame = (el) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(el.querySelector("img")).transform).m41 / parseFloat(el.style.width));
});
// every frame each role shows over ms
const watch = (p, ms) => p.evaluate(async (ms) => {
  const seen = {};
  for (let t = 0; t < ms; t += 100) {
    for (const role of ["singer", "ring", "rattle", "drummer", "dancer"]) for (const el of __figs(role)) (seen[role] || (seen[role] = new Set())).add(__frame(el));
    await __sleep(100);
  }
  return Object.fromEntries(Object.entries(seen).map(([k, v]) => [k, [...v].sort()]));
}, ms);
const count = (p) => p.evaluate(() => Object.fromEntries(["drum", "drummer", "rattle", "singer", "dancer", "ring", "front"].map((r) => [r, __figs(r).length])));

describe("fet-kaf-fr", () => {
  h.test("night: the ring with its drum, rattle, singer and dancers; a call, then the whole ring answers", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    const n = await count(p);
    assert.deepEqual([n.drum, n.drummer, n.rattle, n.singer, n.dancer], [1, 1, 1, 1, 2]);
    assert.ok(n.ring >= 6 && n.front >= 3, JSON.stringify(n));
    const seen = await watch(p, 8000);
    assert.ok(seen.singer.includes(4) && seen.singer.includes(0), `the singer calls and rests: ${seen.singer}`);
    assert.ok(seen.ring.includes(1) && seen.ring.includes(2) && seen.ring.includes(0), `the ring rests, then answers with claps: ${seen.ring}`);
    assert.deepEqual(seen.rattle, [0, 2], "the rattle shaken from side to side");
    assert.deepEqual(seen.drummer, [0, 1, 2], "both hands on the skin, one lifted, then the other");
    // the player is painted over the drum, both people at the sides look in
    assert.ok(await p.evaluate(() => !!(__figs("drum")[0].compareDocumentPosition(__figs("drummer")[0]) & Node.DOCUMENT_POSITION_FOLLOWING)));
    assert.ok(seen.dancer.length >= 3, `the dancers step: ${seen.dancer}`);
    assert.ok(await p.evaluate(() => T.decor("kf-kabar").every((b) => b.querySelector("[data-glow]") && b.querySelector("[data-floor]"))));
  }, { mode: "window", cfg: cfg(NIGHT), timeout: 90000 });

  h.test("on a phone: fewer people, still the drum, the rattle, the singer and a dancer, inside the screen", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    const n = await count(p);
    assert.deepEqual([n.drum, n.drummer, n.rattle, n.singer, n.dancer], [1, 1, 1, 1, 1]);
    assert.ok(n.ring + n.front <= 6, JSON.stringify(n));
    await p.waitForTimeout(1000);
    const off = await p.evaluate(() => T.decor("kf-kabar").flatMap((b) => [...b.querySelectorAll("[data-role]")]).filter((e) => { const r = __rect(e); return r.left < 0 || r.right > innerWidth; }).length);
    assert.equal(off, 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg(NIGHT), timeout: 90000 });

  h.test("on tiles of about 146 px: the small ring, inside its card", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    const n = await count(p);
    assert.deepEqual([n.drum, n.drummer, n.rattle, n.singer, n.dancer, n.ring, n.front], [1, 1, 1, 1, 1, 2, 1]);
    const w = await p.evaluate(() => T.decor("kf-kabar").map((b) => b.getBoundingClientRect().width));
    assert.ok(w[0] <= 140, `${w}`);
  }, { mode: "window", query: { stack: "0" }, cfg: cfg(NIGHT), timeout: 90000 });

  h.test("on tiles of about 146 px, afternoon: one stall, its cook and two people, inside the card", async (p) => {
    await install(p);
    await until(p, () => T.decor("kf-stalls").length === 1, null, 20000);
    const r = await p.evaluate(() => { const b = T.decor("kf-stalls")[0], q = (s) => b.querySelectorAll(s), o = b.getBoundingClientRect(); return { n: [q("[data-table]").length, q('[data-role="cook"]').length, q('[data-role="taster"]').length], w: o.width, out: [...q("[data-role], [data-look], [data-awning], [data-table]")].filter((e) => { const k = __rect(e); return k.left < o.left - 1 || k.right > o.right + 1; }).length }; });
    assert.deepEqual(r.n, [1, 1, 2]);
    assert.ok(r.w <= 140, `${r.w}`);
    assert.equal(r.out, 0, "figures and umbrellas inside the box");
  }, { mode: "window", query: { stack: "0" }, cfg: cfg({ condition: "rainy", phase: "afternoon", rising: false }), timeout: 90000 });

  for (const [phase, id] of [["night", "kf-kabar"], ["afternoon", "kf-stalls"]]) {
    h.test(`on tiles of about 95 px, ${phase}: no card has room, one walker comes instead`, async (p) => {
      await install(p);
      await until(p, () => __seen("walker").length === 1, null, 30000);
      assert.equal(await p.evaluate((id) => T.decor(id).length, id), 0);
      assert.equal(await p.evaluate(() => __seen("drummer").length), 0);
    }, { mode: "window", query: { stack: "0", cols: "3" }, cfg: cfg({ condition: "partlycloudy", phase, rising: false }), timeout: 90000 });
  }

  // The card the scene stands on is scrolled out of view: the scene goes on on another one.
  for (const [what, id, role, wx] of [["the kabar", "kf-kabar", "singer", NIGHT], ["the stalls", "kf-stalls", "cook", { condition: "partlycloudy", phase: "afternoon", rising: false }]]) {
    h.test(`${what} after a scroll: again on a card that can be seen, and it plays`, async (p) => {
      await install(p);
      await until(p, (id) => __inView(id).length === 1, id, 30000);
      for (let round = 0; round < 2; round++) {
        await p.evaluate(() => { window.__old = [...document.querySelectorAll('[data-sf-decor^="kf-"] .db')]; window.scrollBy(0, innerHeight); });
        await until(p, (id) => __inView(id).length === 1 && !__old.some((b) => b.isConnected), id, 15000);
      }
      const n = await p.evaluate(async ([id, role]) => {
        const seen = new Set();
        for (let t = 0; t < 6000; t += 150) { const b = __inView(id)[0]; if (b) for (const e of b.querySelectorAll(role === "cook" ? '[data-role="taster"]' : `[data-role="${role}"]`)) seen.add(__frame(e)); await __sleep(150); }
        return seen.size;
      }, [id, role]);
      assert.ok(n >= 2, `it plays on: ${n} frames`);
    }, { mode: "window", viewport: PHONE, cfg: cfg(wx), timeout: 120000 });
  }

  h.test("rain at night: umbrellas at the back of the ring, none over the singer, the players or the dancers", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    const r = await p.evaluate(() => T.decor("kf-kabar").map((b) => ({ u: b.querySelectorAll('[data-look="umbrella"]').length, inside: b.querySelectorAll('[data-role] [data-look="umbrella"]').length })));
    assert.equal(r[0].u, 4);
    assert.equal(r[0].inside, 0);
    // each hangs over one of the ring, its shaft beside the head
    assert.ok(await p.evaluate(() => T.decor("kf-kabar")[0].querySelectorAll('[data-look="umbrella"]').length === [...T.decor("kf-kabar")[0].querySelectorAll('[data-look="umbrella"]')].filter((u) => u.nextElementSibling.dataset.role === "ring" && Math.abs(__rect(u).left + 19 - (__rect(u.nextElementSibling).left + 17)) >= 8).length));
  }, { mode: "window", cfg: cfg({ ...NIGHT, condition: "rainy", temperature: 22 }), timeout: 90000 });

  h.test("snow at night: snow on the heads and on the drum", async (p) => {
    await install(p);
    await until(p, () => __figs("drum").length === 1, null, 20000);
    assert.ok(await p.evaluate(() => ["drum", "singer", "drummer"].every((r) => __figs(r)[0].querySelector('[data-look="snow"]'))));
  }, { mode: "window", cfg: cfg({ ...NIGHT, condition: "snowy", temperature: -2 }), timeout: 90000 });

  h.test("storm at dusk: umbrellas, the ring still answers", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("kf-kabar")[0].querySelectorAll('[data-look="umbrella"]').length), 4);
    const seen = await watch(p, 6000), n = 11; // the frames blown by the wind follow the eleven others
    assert.ok(seen.ring.some((f) => f % n === 8) && seen.ring.some((f) => f % n === 7), `they sing under them: ${seen.ring}`);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "dusk", rising: false, temperature: 22 }), timeout: 90000 });

  h.test("hot at night: hand fans in the ring, nothing over anybody's eyes", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    const seen = await watch(p, 5000);
    assert.ok([5, 6, 9, 10].every((f) => seen.ring.includes(f)), `they fan themselves: ${seen.ring}`);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look="shades"]').length), 0);
  }, { mode: "window", cfg: cfg({ ...NIGHT, temperature: 34, humidity: 60 }), timeout: 90000 });

  h.test("hot on a phone: a fan stays in its hand through every call and answer", async (p) => {
    await install(p);
    await until(p, () => __figs("ring").some((el) => [5, 6].includes(__frame(el))), null, 30000);
    const r = await p.evaluate(async () => {
      const fans = new Set(), others = new Set();
      for (let t = 0; t < 9000; t += 100) {
        __figs("ring").forEach((el, i) => (i % 2 ? others : fans).add(__frame(el) % 11));
        await __sleep(100);
      }
      return { fans: [...fans].sort((a, b) => a - b), others: [...others].sort((a, b) => a - b) };
    });
    assert.deepEqual(r.fans, [5, 6, 9, 10], "a fan in every moment");
    assert.ok(r.others.includes(1) && r.others.includes(2), `the others clap: ${r.others}`);
  }, { mode: "window", query: { demo: "home" }, viewport: PHONE, cfg: cfg({ ...NIGHT, temperature: 34, humidity: 60 }), timeout: 90000 });

  h.test("hot at dawn: the walker with a fan", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").some((a) => "kfFan" in a.dataset), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look="shades"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true, temperature: 34 }), timeout: 90000 });

  h.test("windy at dusk: skirts and hair blow, then hang again", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    const seen = await watch(p, 5000);
    assert.ok(seen.singer.some((f) => f >= 9) && seen.singer.some((f) => f < 9), `${seen.singer}`);
    assert.ok(seen.dancer.some((f) => f >= 4) && seen.dancer.some((f) => f < 4), `${seen.dancer}`);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "dusk", rising: false, temperature: 24 }), timeout: 90000 });

  h.test("morning: the parade, a drummer first, then the flat rattles; no kabar", async (p) => {
    await install(p);
    // when each kind first stands on the screen (those still to come wait off it)
    const first = await p.evaluate(async () => {
      const at = {}, on = (e) => { const r = __rect(e); return r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top > 0; };
      for (let t = 0; t < 40000 && Object.keys(at).length < 3; t += 100) {
        for (const k of ["drummer", "rattle", "walker"]) if (!(k in at) && __seen(k).some(on)) at[k] = performance.now();
        await __sleep(100);
      }
      return at;
    });
    assert.ok(first.drummer < first.rattle && first.rattle < first.walker, JSON.stringify(first));
    assert.equal(await p.evaluate(() => T.decor("kf-kabar").length + T.decor("kf-stalls").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  // Over ms: the least distance between two people of the parade in the
  // picture (of those whose feet are on a card), the most of them seen at
  // once, and how many frames of beating and shaking on the spot were seen.
  const apart = (p, ms) => p.evaluate(async (ms) => {
    const kinds = ["drummer", "rattle", "walker"], on = (r) => r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top > 0, r = { min: 1e9, most: 0, still: 0, at: "" }, old = new Map();
    for (let t = 0; t < ms; t += 100) {
      const all = kinds.flatMap((k) => __seen(k).map((el) => ({ k, el, r: __rect(el) }))).filter((a) => on(a.r)).map((a) => ({ ...a, x: (a.r.left + a.r.right) / 2, y: a.r.bottom }));
      r.most = Math.max(r.most, all.length);
      for (const a of all) for (const b of all) if (a !== b) { const d = Math.hypot(a.x - b.x, a.y - b.y); if (d < r.min) { r.min = d; r.at = `${a.k} and ${b.k} at ${t} ms, x ${Math.round(a.x)} and ${Math.round(b.x)}`; } }
      // everybody in the picture standing still, two or more
      if (all.length > 1 && all.every((a) => { const q = old.get(a.el); return q && Math.abs(q.x - a.x) < 1 && Math.abs(q.y - a.y) < 1; })) r.still++;
      old.clear(); all.forEach((a) => old.set(a.el, a));
      await __sleep(100);
    }
    return r;
  }, ms);
  for (const [what, query, wx, most, stop] of [
    ["tiles of about 95 px", { stack: "0", cols: "3" }, { condition: "sunny" }, 3, null],
    ["tiles of about 146 px", { stack: "0" }, { condition: "sunny" }, 3, null],
    ["a single wide card among tiles", { cols: "4" }, { condition: "sunny" }, 3, null],
    ["wide cards", { demo: "home" }, { condition: "sunny" }, 6, true],
    ["wide cards in exceptional weather", { demo: "home" }, { condition: "exceptional" }, 4, false],
    ["wide cards in a storm", { demo: "home" }, { condition: "lightning-rainy" }, 4, false],
  ]) h.test(`morning, ${what}: nobody of the parade stands on another${stop ? "; they stop and play on the spot" : stop === false ? "; they hurry on without a stop" : ""}`, async (p) => {
    await install(p);
    await until(p, () => __seen("drummer").length > 0, null, 30000);
    const r = await apart(p, 34000);
    assert.ok(r.min >= 20, `${Math.round(r.min)} px: ${r.at}`);
    assert.ok(r.most >= most, `${r.most} seen at once`);
    if (stop) assert.ok(r.still >= 15, `standing for ${r.still} looks`);
    if (stop === false) assert.ok(r.still < 5, `standing for ${r.still} looks`);
  }, { mode: "window", query, viewport: { width: 1280, height: 800 }, cfg: cfg({ phase: "morning", rising: true, ...wx }), timeout: 120000 });

  h.test("afternoon: the stalls with their cooks, and people tasting", async (p) => {
    await install(p);
    await until(p, () => T.decor("kf-stalls").length === 1, null, 20000);
    const r = await p.evaluate(async () => {
      const b = T.decor("kf-stalls")[0], tasters = [...b.querySelectorAll('[data-role="taster"]')], frames = new Set();
      for (let t = 0; t < 6000; t += 200) { tasters.forEach((e) => frames.add(__frame(e))); await __sleep(200); }
      return { stalls: b.querySelectorAll("[data-table]").length, cooks: b.querySelectorAll('[data-role="cook"]').length, tasters: tasters.length, frames: [...frames].sort() };
    });
    assert.deepEqual([r.stalls, r.cooks, r.tasters], [2, 2, 3]);
    assert.ok(r.frames.includes(1), `a spoonful: ${r.frames}`);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("dawn: one person walks, nothing set out", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("kf-kabar").length + T.decor("kf-stalls").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true, temperature: 22 }), timeout: 90000 });

  h.test("small hours: one person walks with a glow, no kabar", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length === 1 && __seen("walker")[0].querySelector(".glow"), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("kf-kabar").length + T.decor("kf-stalls").length + __seen("drummer").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("fog in the afternoon: a steady glow at the stalls", async (p) => {
    await install(p);
    await until(p, () => T.decor("kf-stalls").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("kf-stalls")[0].querySelectorAll("[data-glow]").length), 2);
  }, { mode: "window", cfg: cfg({ condition: "fog", phase: "afternoon", rising: false, temperature: 14 }), timeout: 90000 });

  h.test("freezing at night: breath as the ring answers", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    const n = await p.evaluate(async () => {
      let n = 0;
      const seen = new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach((e) => { if (e.nodeType === 1 && !e.dataset.role && e.closest('[data-sf-decor="kf-kabar"]')) n++; })));
      seen.observe(document.body, { childList: true, subtree: true });
      for (let t = 0; t < 8000 && n < 6; t += 100) await __sleep(100);
      return n;
    });
    assert.ok(n >= 6, `${n} puffs`);
  }, { mode: "window", cfg: cfg({ ...NIGHT, temperature: -4 }), timeout: 90000 });

  h.test("on its real date: 20 December 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-20", condition: "sunny", phase: "night" } }, timeout: 60000 });
});
