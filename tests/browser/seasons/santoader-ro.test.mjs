// Sântoader on the mock dashboard: each review link's scene (tools/links).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "santoader-ro";
const PHONE = { width: 390, height: 844 };
const cfg = (part, condition, phase, temperature = 8, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature, ...o } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// the frame an actor shows now (-1: not there, or not to be seen)
const FRAME = (name) => `(() => { const e = document.querySelector('${actor(name)}'); if (!e || +getComputedStyle(e).opacity < 0.5) return -1; const i = e.querySelector("img.st"), m = /translateX\\((-?[\\d.]+)px\\)/.exec(i.style.transform || ""); return m ? Math.round(-parseFloat(m[1]) / parseFloat(e.style.width)) : 0; })()`;
const frame = (p, name, f, timeout = 60000) => until(p, ([s, f]) => { const v = (0, eval)(s); return Array.isArray(f) ? f.includes(v) : v === f; }, [FRAME(name), f], timeout);
const there = (p, name, timeout = 30000) => until(p, (s) => { const e = document.querySelector(s); return e && +getComputedStyle(e).opacity > 0.9; }, actor(name), timeout);
const worn = (p, name, look, timeout = 60000) => until(p, (s) => !!document.querySelector(s), `${actor(name)} [data-look="${look}"]`, timeout);
const count = (p, name) => p.evaluate((s) => document.querySelectorAll(s).length, actor(name));

// the scene is over and its actors are gone, then the next one starts
const again = async (p, name, timeout = 120000) => {
  await until(p, (s) => !document.querySelector(s), actor(name), timeout);
  await there(p, name, timeout);
};

describe("santoader-ro", () => {
  // what has been on screen, noted in the page: the wash's beats are short,
  // and a loaded machine can miss one between two looks from here
  const record = (p) => p.evaluate(() => {
    const seen = (window.__seen = new Set());
    setInterval(() => {
      for (const e of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
        if (+getComputedStyle(e).opacity < 0.5) continue;
        const n = e.dataset.sfActor, i = e.querySelector("img.st"), m = /translateX\((-?[\d.]+)px\)/.exec((i && i.style.transform) || "");
        seen.add(n);
        seen.add(`${n}:${m ? Math.round(-parseFloat(m[1]) / parseFloat(e.style.width)) : 0}`);
      }
    }, 100);
  });
  const saw = (p, keys, timeout = 120000) => until(p, (keys) => keys.every((k) => window.__seen.has(k)), keys, timeout);

  h.test("Saturday morning: the wash with its beats, then the parade", async (p) => {
    await record(p);
    // pouring, thrown back, the end held out
    await saw(p, ["basin", "fence", "wall", "horse", "owner", "girl:7", "girl:11", "girl:12"]);
    await saw(p, ["cart", "grey", "pony", "owner2"]);
    await there(p, "girl", 120000); // the next wash
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "sunny", "morning"), timeout: 390000 });

  h.test("Saturday afternoon: the parade, then the parting with comb, plaits and ribbon", async (p) => {
    await there(p, "pony", 40000);
    await frame(p, "parting", 1, 90000);
    await frame(p, "parting", 5);
    await frame(p, "parting", 7);
    await there(p, "pony", 120000); // the next parade
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "sunny", "afternoon", 8, { rising: false }), timeout: 300000 });

  h.test("Saturday dusk: the wash, then three horses and the rosette on the brown", async (p) => {
    await there(p, "girl");
    await worn(p, "horse", "rosette", 120000);
    for (const n of ["horse", "grey", "pony"]) assert.equal(await count(p, n), 1, n);
    await again(p, "horse");
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "partlycloudy", "dusk"), timeout: 300000 });

  h.test("Saturday night: two sisters at the fence by the stable", async (p) => {
    for (const n of ["fence", "stable", "girl", "young"]) await there(p, n);
    await frame(p, "stable", [2, 3], 30000);
    await again(p, "fence");
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "clear-night", "night", 8, { rising: false }), timeout: 210000 });

  h.test("Friday dawn: she kneels and lifts the root", async (p) => {
    await frame(p, "girl", [5, 6]);
    await frame(p, "girl", 8);
    await again(p, "girl");
  }, { mode: "window", viewport: PHONE, cfg: cfg("lead", "sunny", "dawn"), timeout: 210000 });

  h.test("Friday morning: the root into the jug, then the cloth over it", async (p) => {
    await frame(p, "jug", 1);
    await frame(p, "jug", 2);
    assert.equal(await count(p, "young"), 1);
    await again(p, "jug");
  }, { mode: "window", viewport: PHONE, cfg: cfg("lead", "sunny", "morning"), timeout: 210000 });

  h.test("Friday afternoon: one brushes, one plaits and ties the tassel", async (p) => {
    await frame(p, "owner", [10, 11, 12]);
    await frame(p, "owner2", [13, 14]);
    await worn(p, "grey", "tassel");
    await again(p, "grey");
  }, { mode: "window", viewport: PHONE, cfg: cfg("lead", "sunny", "afternoon", 8, { rising: false }), timeout: 210000 });

  h.test("rain: under the eaves, the owner hooded, no umbrella", async (p) => {
    await frame(p, "girl", [7, 8]);
    await there(p, "wall");
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    await again(p, "girl");
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "rainy", "morning"), timeout: 210000 });

  h.test("frost: steam from the basin and the jug, breath", async (p) => {
    await frame(p, "girl", [7, 8]);
    const has = (k) => until(p, (k) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.src === sfTest.season("santoader-ro").internals.sprites()[k].url), k, 20000);
    await has("steam");
    await has("breath");
    await again(p, "girl");
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "sunny", "morning", -4), timeout: 210000 });

  h.test("a 200 px card: the basin and the elder sister only", async (p) => {
    await frame(p, "girl", [7, 8]);
    await there(p, "basin");
    for (const n of ["horse", "owner", "fence"]) assert.equal(await count(p, n), 0, n);
    await again(p, "basin");
  }, { mode: "window", viewport: { width: 440, height: 800 }, query: { cols: "2", stack: "0" }, cfg: cfg("day", "sunny", "morning"), timeout: 210000 });

  h.test("no wide card: a led horse along the bottom, the girl measures her hair", async (p) => {
    for (const n of ["horse", "owner", "girl"]) await there(p, n);
    await frame(p, "girl", 19, 90000);
    await again(p, "horse");
  }, { mode: "window", viewport: { width: 390, height: 844 }, query: { cols: "4", stack: "0" }, cfg: cfg("day", "sunny", "morning"), timeout: 270000 });

  h.test("storm at dusk: the horses at the open stable door", async (p) => {
    await there(p, "door", 150000);
    for (const n of ["horse", "grey", "pony"]) await there(p, n, 60000);
    await again(p, "door");
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "lightning-rainy", "dusk"), timeout: 300000 });

  h.test("fog: the horse comes out of it head first and is then whole", async (p) => {
    const masked = ([s, want]) => { const e = document.querySelector(s); return !!e && [...e.querySelectorAll("*")].some((c) => c.style.maskImage) === want; };
    await until(p, masked, [actor("horse"), true], 60000);
    // the lantern glow is never inside the mask: it would be cut square
    assert.equal(await p.evaluate((s) => { let e = document.querySelector(`${s} .glow`); while (e && !e.style.maskImage) e = e.parentElement; return !!e; }, actor("horse")), false);
    await until(p, masked, [actor("horse"), false], 20000);
    await there(p, "horse");
    await there(p, "girl", 120000); // the next wash (this card has no room for its horse)
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "fog", "morning"), timeout: 270000 });
});
