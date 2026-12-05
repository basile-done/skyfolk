// Romaria da Senhora d'Agonia on the mock dashboard: the giants and drums
// on the 18th (no carpet yet, the troupe spaced out at its stop), a giant
// got up at dawn and a scroll in the middle of it, the giants at rest and
// a head carried home; the eve: sacks carried in, the carpet laid, motifs
// rising by night, the wet sheet and the umbrella over the tile; the day:
// every tile a motif before dawn, nobody on the carpet in the morning, the
// wind's repair, the litter crossing once with nothing else moving and no
// weather look on it, the women's heads lifted after it, the carpet
// scuffed and the boats going out; a scroll during the crossing; the show
// with the LITTER switch off; in a storm no crossing and the boats moored;
// at dusk the boats home with lamps; the evening; a 390 px page; no cards:
// the bottom edge; and its real dates, switched on. Dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "senhora-da-agonia-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (beat, wx) => ({ ...ON, seasonal_preview: `${ID}:${beat}`, preview: { date: "2026-12-01", temperature: 20, ...wx } });
const install = (p, litter = true) => p.evaluate((litter) => {
  sfTest.season("senhora-da-agonia-pt").internals.SW.litter = litter;
  window.__frame = (a) => { const img = a && a.querySelector("img.st"), m = img && new DOMMatrixReadOnly(getComputedStyle(img).transform); return m ? Math.round(-m.m41 / img.parentElement.offsetWidth) : null; };
  window.__url = (name) => sfTest.season("senhora-da-agonia-pt").internals.sprites()[name].url;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__tiles = () => [...document.querySelectorAll('[data-sf-decor="carpet"] [data-f]')].map((t) => +t.dataset.f);
  window.__log = { litter: 0, litterNow: false, others: [], looks: false, scuffed: false, boats: [], boom: false };
  setInterval(() => {
    const L = __log, lit = __seen("litter");
    if (lit.length && !L.litterNow) L.litter++;
    L.litterNow = lit.length > 0;
    if (lit.length) {
      for (const n of ["drummer", "giant", "cabecudo", "boat"]) if (__seen(n).length && !L.others.includes(n)) L.others.push(n);
      if (lit.some((a) => a.querySelector(".glow, [data-look]") || a.querySelectorAll("img").length > 1)) L.looks = true;
    }
    if (__tiles().some((f) => f >= 5 && f <= 7)) L.scuffed = true;
    for (const b of __seen("boat")) L.boats.push([b.dataset.k || (b.dataset.k = String(Math.random())), __rect(b).left, !!b.querySelector(".glow")]);
    const u = sfTest.season("senhora-da-agonia-pt").internals.sprites().boom.url;
    if ([...document.querySelectorAll("#skyfolk-show > div:not([data-sf-actor]) img")].some((i) => i.getAttribute("src") === u)) L.boom = true;
  }, 100);
}, litter);
const log = (p) => p.evaluate(() => __log);
// Sample fn() in the page every ms for t ms; → the results.
const sample = (p, t, ms, fn) => p.evaluate(async ([t, ms, src]) => {
  const f = eval(src), out = [];
  for (let k = 0; k < t; k += ms) { out.push(f()); await new Promise((r) => setTimeout(r, ms)); }
  return out;
}, [t, ms, fn.toString()]);
const motifs = (p) => p.evaluate(() => __tiles().filter((f) => f >= 2 && f <= 4).length);
// Each boat's travel: the way it moved, from its first and last sightings.
const ways = (boats) => {
  const by = new Map();
  for (const [k, x, glow] of boats) { const b = by.get(k) || { x0: x, x1: x, glow }; b.x1 = x; by.set(k, b); }
  return [...by.values()].filter((b) => Math.abs(b.x1 - b.x0) > 20).map((b) => [Math.sign(b.x1 - b.x0), b.glow]);
};

describe("Romaria da Senhora d'Agonia", () => {
  h.test("18 August, afternoon: drummers and both giants on the cards, a drum's boom, no carpet", async (p) => {
    await install(p);
    await until(p, () => __seen("drummer").length >= 1 && __seen("giant").length === 2, null, 30000);
    await until(p, () => __log.boom, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("carpet").length), 0);
  }, { mode: "window", cfg: cfg("lead:0", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("the eve, afternoon: the carpet goes down, tiles as outlines and white base first", async (p) => {
    await install(p);
    await until(p, () => T.decor("carpet").length >= 1, null, 15000);
    await until(p, () => __tiles().some((f) => f === 0 || f === 1), null, 15000);
    await until(p, () => __seen("maker").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg("lead:1", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("the day, afternoon: the litter crosses once, alone and without any weather look; the carpet is scuffed; then the boats go out, all one way", async (p) => {
    await install(p);
    await until(p, () => __log.litter === 1, null, 20000);
    await until(p, () => __log.litter === 1 && !__log.litterNow, null, 60000);
    await until(p, () => __seen("boat").length >= 1, null, 30000);
    await p.waitForTimeout(20000);
    const L = await log(p);
    assert.equal(L.litter, 1, "it crosses once");
    assert.deepEqual(L.others, [], "nothing else moves while it crosses");
    assert.equal(L.looks, false, "no glow, umbrella or strip on it");
    assert.ok(L.scuffed, "the carpet is scuffed after it");
    const w = ways(L.boats);
    assert.ok(w.length >= 1 && w.every(([d]) => d === w[0][0]), JSON.stringify(w));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 150000 });

  h.test("18 August, afternoon: at the stop no two of the troupe stand on one spot", async (p) => {
    await install(p);
    await until(p, () => __seen("giant").length === 2, null, 30000);
    // the stop: both giants shown and standing still for a while
    const s = await sample(p, 16000, 150, () => {
      const r = ["drummer", "giant", "mordoma"].flatMap((n) => __seen(n)).map((a) => { const b = __rect(a); return [(b.left + b.right) / 2, b.bottom]; });
      let close = 0;
      for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) if (Math.abs(r[i][0] - r[j][0]) < 10 && Math.abs(r[i][1] - r[j][1]) < 6) close++;
      return [JSON.stringify(r), close];
    });
    const groups = new Map();
    for (const [k, close] of s) groups.set(k, (groups.get(k) || 0) + (close ? 1 : 0));
    const piled = [...groups.entries()].filter(([, n]) => n >= 3);
    assert.deepEqual(piled, [], "members standing on one spot");
  }, { mode: "window", cfg: cfg("lead:0", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("18 August, dawn: a giant got up from the rest; a scroll in the middle ends only the scene, the window goes on", async (p) => {
    // (the rest may leave with its card: a scroll can carry the card under the strip)
    await install(p);
    await until(p, () => T.decor("rest").length >= 1, null, 20000);
    await until(p, () => __seen("giant").length >= 1, null, 30000);
    const run = await p.evaluate(() => { window.__run = sfTest.SHOW.run; T.scrollBy(120); return true; });
    assert.ok(run);
    await until(p, () => __seen("giant").length === 0 && __seen("fisher").length === 0, null, 5000);
    await p.waitForTimeout(2500);
    assert.deepEqual(await p.evaluate(() => [sfTest.SHOW.run === __run, !__run.dead]), [true, true], "the window goes on");
    await until(p, () => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length > 0, null, 30000);
  }, { mode: "window", cfg: cfg("lead:0", { condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("18 August, small hours: the giants at rest; a big-head's bearer walks home with the head under his arm", async (p) => {
    await install(p);
    await until(p, () => T.decor("rest").length >= 1, null, 20000);
    await until(p, () => __seen("cabecudo").some((a) => a.querySelector("img.st").getAttribute("src") === __url("bearer")), null, 30000);
  }, { mode: "window", cfg: cfg("lead:0", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the eve, morning: the stack of sacks grows", async (p) => {
    await install(p);
    await p.evaluate(() => { window.__spot = () => { const b = T.decor("sacks")[0], img = b && b.querySelector("[data-spot] img"); if (!img) return -1; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth); }; });
    await until(p, () => __spot() >= 0, null, 20000);
    const start = await p.evaluate(() => __spot());
    await until(p, (s) => __spot() > s, start, 45000);
  }, { mode: "window", cfg: cfg("lead:1", { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the eve, night: the motifs rise along the carpet under lit lamps", async (p) => {
    await install(p);
    await until(p, () => T.decor("carpet").length >= 1 && T.decor("lamps").length >= 1, null, 20000);
    await until(p, () => __tiles().length > 0, null, 10000);
    const n0 = await motifs(p);
    await until(p, (n) => __tiles().filter((f) => f >= 2 && f <= 4).length > n, n0, 45000);
  }, { mode: "window", cfg: cfg("lead:1", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the eve, rain: the carpet is the wet sheet; the kneeling maker holds the umbrella ahead over the tile", async (p) => {
    await install(p);
    await until(p, () => T.decor("carpet").length >= 1, null, 20000);
    assert.ok(await p.evaluate(() => [...T.decor("carpet")[0].querySelectorAll("img")].every((i) => i.getAttribute("src") === __url("carpetWet"))));
    await until(p, () => __seen("maker").some((a) => { const u = a.querySelector('[data-look="umbrella"]'); return u && u.style.translate; }), null, 40000);
  }, { mode: "window", cfg: cfg("lead:1", { condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("the day, small hours: every tile ends on a motif", async (p) => {
    await install(p);
    await until(p, () => T.decor("carpet").length >= 1 && __tiles().length > 0, null, 20000);
    await until(p, () => { const t = __tiles(); return t.length > 0 && t.every((f) => f >= 2 && f <= 4); }, null, 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the day, morning: nobody walks on the carpet; the big-head comes to look and is waved back", async (p) => {
    await install(p);
    await until(p, () => T.decor("carpet").length >= 1, null, 20000);
    await until(p, () => __seen("maker").length >= 1, null, 20000);
    const on = await sample(p, 20000, 200, () => {
      const boxes = T.decor("carpet").map((b) => __rect(b)), hit = [];
      for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
        if (+getComputedStyle(a).opacity <= 0.5) continue;
        const r = __rect(a), cx = (r.left + r.right) / 2;
        if (boxes.some((b) => cx > b.left + 2 && cx < b.right - 2 && Math.abs(r.bottom - b.top) < 12)) hit.push(a.dataset.sfActor);
      }
      return hit;
    });
    assert.deepEqual(on.flat(), [], "feet on the carpet");
    assert.ok(await p.evaluate(() => __log.litter === 0));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the day, wind: a finished tile blows and is mended", async (p) => {
    await install(p);
    await until(p, () => T.decor("carpet").length >= 1, null, 20000);
    await until(p, () => __tiles().some((f) => f >= 8), null, 40000);
    await until(p, () => __tiles().length > 0 && !__tiles().some((f) => f >= 8), null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the day, afternoon: after the crossing the women lift their heads, nobody kneels", async (p) => {
    await install(p);
    await until(p, () => __log.litter === 1, null, 20000);
    await until(p, () => !__log.litterNow, null, 60000);
    const fr = await sample(p, 2000, 100, () => __seen("mordoma").map((a) => __frame(a)));
    const seen = fr.flat();
    assert.ok(seen.length > 0, "the woman in parish dress is there");
    assert.ok(seen.every((f) => f !== 6 && f !== 7 && f !== 8), JSON.stringify([...new Set(seen)]));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the day, afternoon: a scroll during the crossing ends it; the window goes on with the boats and no second litter", async (p) => {
    await install(p);
    await until(p, () => __log.litter === 1, null, 20000);
    await p.waitForTimeout(3000);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, () => __seen("boat").length >= 1, null, 40000);
    await p.waitForTimeout(15000);
    assert.equal((await log(p)).litter, 1);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("LITTER off, the day, afternoon: no litter; the boats in the first sequence; the carpet stays whole", async (p) => {
    await install(p, false);
    await until(p, () => __seen("boat").length >= 1, null, 20000);
    await p.waitForTimeout(15000);
    const L = await log(p);
    assert.equal(L.litter, 0);
    assert.equal(L.scuffed, false);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("LITTER off, the day, dusk: no tile is scuffed", async (p) => {
    await install(p, false);
    await until(p, () => T.decor("carpet").length >= 1 && __tiles().length > 0, null, 20000);
    await until(p, () => __seen("boat").length >= 1, null, 30000);
    const L = await log(p);
    assert.equal(L.scuffed, false);
    assert.equal(L.litter, 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the day, evening: lamps lit, no litter and no drum's boom", async (p) => {
    await install(p);
    await until(p, () => T.decor("lamps").length >= 1, null, 20000);
    await until(p, () => __seen("drummer").length >= 1 || __seen("cabecudo").length >= 1, null, 40000);
    await p.waitForTimeout(8000);
    const L = await log(p);
    assert.equal(L.litter, 0);
    assert.equal(L.boom, false);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("a 390 px page, the day, afternoon: the carpet on at most two cards, the litter crosses, then the boats", async (p) => {
    await install(p);
    await until(p, () => __log.litter === 1, null, 20000);
    assert.ok(await p.evaluate(() => T.decor("carpet").length <= 2));
    await until(p, () => __seen("boat").length >= 1, null, 60000);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the day, afternoon in a storm: no crossing; the boats ride moored", async (p) => {
    await install(p);
    await until(p, () => __seen("boat").length >= 1, null, 30000);
    await p.waitForTimeout(6000);
    const L = await log(p);
    assert.equal(L.litter, 0);
    const by = new Map();
    for (const [k, x] of L.boats) { const b = by.get(k) || [x, x]; by.set(k, [Math.min(b[0], x), Math.max(b[1], x)]); }
    for (const [a, b] of by.values()) assert.ok(b - a <= 4, `a moored boat moved ${b - a} px`);
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day, dusk: the boats come home the other way, each with a lamp", async (p) => {
    await install(p);
    await until(p, () => __seen("boat").length >= 1, null, 30000);
    await p.waitForTimeout(8000);
    const w = ways((await log(p)).boats);
    assert.ok(w.length >= 1 && w.every(([d, glow]) => d === -1 && glow), JSON.stringify(w));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("no cards: the litter walks the bottom edge, no carpet", async (p) => {
    await install(p);
    await until(p, () => __seen("litter").length === 1, null, 20000);
    const r = await p.evaluate(() => { const a = __seen("litter")[0]; return { b: __rect(a).bottom, h: innerHeight }; });
    assert.ok(r.b >= r.h - 4, JSON.stringify(r));
    assert.equal(await p.evaluate(() => T.decor("carpet").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [date, want] of [["2027-08-18", ["lead", 0]], ["2027-08-19", ["lead", 1]], ["2027-08-20", ["day", 0]]]) h.test(`on its real dates, switched on: ${date}`, async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "senhora-da-agonia-pt"); }, null, 15000);
    const c = await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });
    assert.deepEqual(c, want);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("21 August 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "senhora-da-agonia-pt") || document.querySelector("#skyfolk-show [data-sf-actor]")) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-08-21", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
