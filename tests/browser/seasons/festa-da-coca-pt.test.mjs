// Festa da Coca on the mock dashboard: the fight on one card (a dry sky: the
// lance reaches the ear, the paper tongue falls, grapes rise; rain: the
// horse will not go near and the Coca holds the field; a storm at dusk with
// the pole lamps; fog: the easy win, lamps by day; snow: no grass), the ox
// dressed at dawn, the ox and the herb cart in the morning, the roll-out by
// lantern in the small hours and the walk home in the evening, the edge of
// the screen without a wide card or without cards, and its real dates.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "festa-da-coca-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 16, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => sfTest.season("festa-da-coca-pt").internals.sprites()[name].url;
  window.__sheet = (a) => a && a.querySelector("img.st").getAttribute("src");
  window.__tongue = () => document.querySelector('#skyfolk-show [data-fc="tongue"]');
  window.__frame = (img) => { const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth); };
  window.__crowd = () => { const b = T.decor("crowd")[0], i = b && b.querySelector("img"); return i ? __frame(i) : null; };
  // a log of what happens, sampled every 100 ms
  window.__log = { tongue: false, bare: false, grapes: false, strayed: null, knightGone: null, cocaAfter: false, umbrella: false, crowd: new Set(), seen: [], frames: { knight: new Set(), coca: new Set() }, both: null, end: null, tx: [] };
  setInterval(() => {
    const L = __log, k = __seen("knight"), c = __seen("coca"), t = __tongue();
    if (t) { L.tongue = true; const r = __rect(t); L.tx.push(r.left + r.width / 2); }
    for (const [n, as] of [["knight", k], ["coca", c]]) for (const a of as) L.frames[n].add(__frame(a.querySelector("img.st")));
    if (k.length && c.length && L.both == null) L.both = performance.now();
    if (L.both != null && L.end == null && !document.querySelector("#skyfolk-show [data-sf-actor]")) L.end = performance.now();
    if (c.some((a) => __sheet(a) === __url("cocaBare"))) L.bare = L.bare || (k.length ? "knight" : "after");
    for (const g of document.querySelectorAll("#skyfolk-decor .fc-grapes")) {
      L.grapes = true;
      const q = __rect(g), b = __rect(T.decor("crowd")[0]);
      if (q.left < b.left - 0.5 || q.right > b.right + 0.5) L.strayed = `${q.left}–${q.right} off ${b.left}–${b.right}`;
    }
    if (k.some((a) => a.querySelector('[data-look="umbrella"]'))) L.umbrella = true;
    const f = __crowd(); if (f != null) L.crowd.add(f);
    if (k.length && c.length && !L.seen.includes("both")) L.seen.push("both");
    for (const n of ["coca", "knight", "man", "ox", "cart"]) if (__seen(n).length && !L.seen.includes(n)) L.seen.push(n);
    if (L.seen.includes("both") && !k.length && L.knightGone == null) L.knightGone = performance.now();
    if (L.knightGone != null && c.length && performance.now() - L.knightGone > 2000) L.cocaAfter = true;
  }, 100);
});
const log = (p) => p.evaluate(() => ({ ...__log, crowd: [...__log.crowd], frames: { knight: [...__log.frames.knight], coca: [...__log.frames.coca] } }));
// the fight from both on stage to the last actor gone: within the 25 s of a sequence
const ends = async (p, ms = 25000) => {
  await until(p, () => __log.end != null, null, 60000);
  const L = await log(p);
  assert.ok(L.end - L.both <= ms, `the fight took ${Math.round(L.end - L.both)} ms`);
  return L;
};
const sameCard = (p) => until(p, () => {
  const [k] = __seen("knight"), [c] = __seen("coca");
  return k && c && Math.abs(__rect(k).bottom - __rect(c).bottom) < 4;
}, null, 20000);

describe("Festa da Coca", () => {
  h.test("a dry afternoon: the Coca and the knight on one card, the paper tongue falls, the sheet goes bare, grapes rise; the Souto's grass", async (p) => {
    await install(p);
    await until(p, () => T.decor("souto").length === 1, null, 15000);
    await sameCard(p);
    await until(p, () => __log.tongue && __log.bare && __log.grapes, null, 40000);
    await until(p, () => !document.querySelector("#skyfolk-decor .fc-grapes"), null, 10000);
    assert.equal((await log(p)).strayed, null, "the grapes stay over the crowd's own width (#224)");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("rain: the horse will not go near; no tongue, no bare sheet while the knight is there; the Coca holds the field; no umbrella for the knight; the crowd under umbrellas", async (p) => {
    await install(p);
    await sameCard(p);
    await until(p, () => __log.cocaAfter, null, 45000);
    const L = await log(p);
    assert.equal(L.tongue, false);
    assert.notEqual(L.bare, "knight");
    assert.equal(L.umbrella, false);
    assert.ok(L.crowd.length && L.crowd.every((f) => f === 3 || f === 4), `crowd ${L.crowd}`);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("a storm at dusk: the Coca holds the field; two pole lamps", async (p) => {
    await install(p);
    await until(p, () => T.decor("lamps").length === 2, null, 15000);
    await until(p, () => __log.cocaAfter, null, 45000);
    assert.equal((await log(p)).tongue, false);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "dusk" }), timeout: 90000 });

  h.test("fog by day: the lamps are lit and the tongue falls", async (p) => {
    await install(p);
    await until(p, () => T.decor("lamps").length === 2, null, 15000);
    await until(p, () => __log.tongue, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "fog", phase: "afternoon" }), timeout: 90000 });

  h.test("snow: no grass on the caps, and the tongue falls", async (p) => {
    await install(p);
    await sameCard(p);
    await until(p, () => __log.tongue, null, 40000);
    assert.equal(await p.evaluate(() => T.decor("souto").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "afternoon", temperature: -2 }), timeout: 90000 });

  h.test("heat: the face looks out from under the hem; the fight ends within 25 s", async (p) => {
    await install(p);
    await sameCard(p);
    const L = await ends(p);
    assert.ok(L.tongue, "the tongue fell");
    assert.ok(L.frames.coca.includes(11), `coca frames ${L.frames.coca}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", temperature: 34 }), timeout: 90000 });

  h.test("a dry frost: the slow approach, the fore hoof slides once, the tongue falls; within 25 s", async (p) => {
    await install(p);
    await sameCard(p);
    const L = await ends(p);
    assert.ok(L.tongue, "the tongue fell");
    assert.ok(L.frames.knight.includes(5), `knight frames ${L.frames.knight}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", temperature: -4 }), timeout: 90000 });

  h.test("wind: the paper tongue is carried downwind as it falls", async (p) => {
    await install(p);
    await until(p, () => __log.tx.length >= 12, null, 40000);
    await p.waitForTimeout(800);
    const { tx } = await log(p);
    assert.ok(Math.abs(tx[tx.length - 1] - tx[0]) >= 20, `drift ${tx[0]} to ${tx[tx.length - 1]}`);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "afternoon" }), timeout: 90000 });

  h.test("exceptional weather: one hurried shy, the tongue falls; within 25 s", async (p) => {
    await install(p);
    await sameCard(p);
    assert.ok((await ends(p)).tongue);
  }, { mode: "window", cfg: cfg({ condition: "exceptional", phase: "afternoon" }), timeout: 90000 });

  for (const cond of ["sunny", "rainy"]) h.test(`a wide arena card, ${cond}: the fight keeps its length (within 25 s)`, async (p) => {
    await install(p);
    await sameCard(p);
    await ends(p);
  }, { mode: "window", cfg: cfg({ condition: cond, phase: "afternoon" }), query: { sections: "1", cols: "1" }, timeout: 90000 });

  h.test("a halt while the tongue falls: no page error, everything away", async (p) => {
    await install(p);
    await until(p, () => !!__tongue(), null, 40000);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, () => !__tongue(), null, 5000);
    await p.waitForTimeout(1500);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("a phone with cards: the fight on one card, the tongue falls", async (p) => {
    await install(p);
    await sameCard(p);
    await until(p, () => __log.tongue, null, 40000);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("the morning: the ox and the herb cart, no Coca, no knight", async (p) => {
    await install(p);
    await until(p, () => __log.seen.includes("ox") && __log.seen.includes("cart"), null, 30000);
    const L = await log(p);
    assert.ok(!L.seen.includes("coca") && !L.seen.includes("knight"));
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "morning", rising: true }), timeout: 60000 });

  h.test("dawn: the ox's sheet changes to the garlanded one; on a card with room the herb cart waits", async (p) => {
    await install(p);
    await until(p, () => __seen("ox").some((a) => __sheet(a) === __url("ox")), null, 20000);
    await until(p, () => __seen("ox").some((a) => __sheet(a) === __url("oxDressed")), null, 20000);
    await until(p, () => __log.seen.includes("cart"), null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), query: { cols: "1" }, timeout: 60000 }); // tiles wide enough for both

  h.test("the small hours: the lantern man and the Coca, a glow, no knight", async (p) => {
    await install(p);
    await until(p, () => __seen("man").length && __seen("coca").length && document.querySelector('#skyfolk-show [data-sf-actor="man"] .glow'), null, 30000);
    await p.waitForTimeout(4000);
    assert.ok(!(await log(p)).seen.includes("knight"));
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the evening: the fight, then the lantern man comes for the Coca", async (p) => {
    await install(p);
    await until(p, () => __log.seen.includes("both"), null, 20000);
    await until(p, () => __log.seen.includes("man"), null, 45000);
    assert.ok(await p.evaluate(() => __seen("coca").length >= 1));
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  for (const [what, query] of [["narrow cards", { cols: "8", stack: "0" }], ["no cards", { tiles: "0", stack: "0" }]]) for (const cond of ["sunny", "rainy"]) h.test(`${what}, ${cond}: the fight along the bottom edge, fixed to the screen, to the end${cond === "rainy" ? "; the knight leaves by the side he came from" : ""}`, async (p) => {
    await install(p);
    await until(p, () => __seen("knight").length && __seen("knight").every((a) => "sfFixed" in a.dataset), null, 20000);
    const x0 = await p.evaluate(() => { const r = __rect(__seen("knight")[0]); return r.left + r.width / 2; });
    await p.evaluate(() => { window.__kx = null; setInterval(() => { const k = __seen("knight")[0]; if (k) { const r = __rect(k); __kx = r.left + r.width / 2; } }, 50); });
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 30000);
    const [x1, w] = await p.evaluate(() => [__kx, innerWidth]);
    if (cond === "rainy") assert.equal(x1 < w / 2, x0 < w / 2, `came in at ${x0}, left at ${x1}`);
    else assert.notEqual(x1 < w / 2, x0 < w / 2, `crossed: ${x0} to ${x1}`);
  }, { mode: "window", cfg: cfg({ condition: cond, phase: "afternoon" }), query, timeout: 90000 });

  h.test("on its real date, switched on: 27 May 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "festa-da-coca-pt"); }, null, 15000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-05-27", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });

  for (const date of ["2027-05-26", "2027-05-28"]) h.test(`${date} plays nothing of it`, async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "festa-da-coca-pt") || document.querySelector('#skyfolk-show [data-sf-actor="coca"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
});
