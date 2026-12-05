// Romaria da Senhora d'Agonia on the mock dashboard: the giants and drums
// on the 18th (no carpet yet), the carpet laid on the eve, the litter
// crossing once on the afternoon of the 20th with nothing else moving and
// no weather look on it, the carpet scuffed after it and the boats going
// out; in a storm no crossing and the boats moored; at dusk the boats home
// with lamps; no cards: the bottom edge; and its real dates, switched on.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "senhora-da-agonia-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (beat, wx) => ({ ...ON, seasonal_preview: `${ID}:${beat}`, preview: { date: "2026-12-01", temperature: 20, ...wx } });
const install = (p) => p.evaluate(() => {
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
});
const log = (p) => p.evaluate(() => __log);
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
