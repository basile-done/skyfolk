// Viernes de Dolores on the mock dashboard, one assertion for each review
// line: the altar and the glass handed up, the quiet beat, the hand on the
// cheek, the old man, the child, the frame, the flags, the sill, the taper,
// the night, heat, rain, a narrow card, and no card wide enough. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "viernes-de-dolores-mx";
const ON = { ...only(ID), shows: { cultures: ["mexico"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-03-19", temperature: 20, ...wx } });
const HOME = { mode: "window", viewport: { width: 390, height: 844 }, query: { demo: "home" } };
const AFTERNOON = { condition: "sunny", phase: "afternoon", rising: false };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__has = (name, look) => __seen(name).some((a) => a.querySelector(`[data-look="${look}"]:not([data-sf-leaving])`));
  window.__p = (name) => { const a = __seen(name)[0]; return a ? a.dataset.p : null; };
  window.__room = () => T.decor("vd-room").pop();
  window.__n = (sel) => { const r = __room(); return r ? r.querySelectorAll(sel).length : 0; };
});
const W = 60000;
// one long window of play, so that the later sequences follow without the break
const long = (p) => p.evaluate(() => { window.sfTest.SHOW.MINUTE = 900000; });

describe("Viernes de Dolores", () => {
  h.test("lines 1 to 5: the altar and the glass of red, the quiet beat, the cheek, the old man, the child", async (p) => {
    await install(p);
    await long(p);
    // 2: she stands quietly before the altar
    await until(p, () => __p("neighbour") === "fold" && __p("gran") === "fold", null, W);
    // 1: the altar complete, a glass of red handed up
    await until(p, () => __has("girl", "glass") && __p("neighbour") === "one", null, W);
    assert.deepEqual(await p.evaluate(() => ['[data-vd="jar"]', '[data-vd="pot"]', '[data-vd="orange"]', '[data-vd="image"]', '[data-vd="cloth"]', '[data-vd="steps"]', '[data-vd="flowers"]'].map(__n)), [4, 6, 4, 1, 1, 1, 2]);
    assert.deepEqual(await p.evaluate(() => [...__room().querySelectorAll('[data-vd="jar"]')].map((j) => +j.dataset.j)), [0, 1, 2, 3]);
    // 3: a hand on the girl's cheek, the two close together
    await until(p, () => __p("neighbour") === "cheek", null, W);
    const gap = await p.evaluate(() => { const c = (n) => { const b = __seen(n)[0].getBoundingClientRect(); return b.x + b.width / 2; }; return c("neighbour") - c("girl"); });
    assert.ok(gap > 22 && gap < 40, `gap ${gap}`);
    // 4: the old man, his hat in his frames, a glass of white
    await until(p, () => __seen("oldman").length === 1 && __has("oldman", "glass"), null, 150000);
    // 5: the child holds the small glass
    await until(p, () => __seen("child").length === 1 && __has("child", "small") && __p("child") === "carry", null, 300000);
  }, { ...HOME, cfg: cfg(AFTERNOON), timeout: 600000 });

  h.test("lines 6 and 7: the frame set at the top by both hands on bare steps; a flag into an orange", async (p) => {
    await install(p);
    await until(p, () => __p("gran") === "both" && __has("gran", "image") && __has("gran", "hands"), null, W);
    assert.deepEqual(await p.evaluate(() => ['[data-vd="steps"]', '[data-vd="jar"]', '[data-vd="pot"]', '[data-vd="orange"]', '[data-vd="flowers"]'].map(__n)), [1, 0, 0, 0, 0]);
    await until(p, () => __p("girl") === "tpush" && __has("girl", "flag") && __n('[data-vd="table-orange"]') === 1, null, 150000);
    // the flag in her hand stands where it will stay, and the hand is on it
    const off = await p.evaluate(() => {
      const r = (e) => e.getBoundingClientRect(), f = r(__seen("girl")[0].querySelector('[data-look="flag"]')), o = r(__room().querySelector('[data-vd="table-orange"]'));
      return [f.x - o.x, f.y - o.y];
    });
    assert.ok(off.every((v) => Math.abs(v) <= 2), `flag ${off} from its orange`);
    // and the next turn of the building starts, with its two pots
    await until(p, () => __has("girl", "pot1") && __n('[data-vd="orange"]') === 1, null, 300000);
  }, { ...HOME, cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 600000 });

  h.test("line 8: dawn, six pots on the sill and the small can", async (p) => {
    await install(p);
    await until(p, () => __has("girl", "can"), null, W);
    const got = await p.evaluate(() => { const b = T.decor("vd-sill").pop(); return [b.querySelectorAll('[data-vd="sillpot"]').length, b.querySelectorAll('[data-vd="cat"]').length, T.decor("vd-room").length]; });
    assert.deepEqual(got, [6, 1, 0]);
    // then the altar is begun
    await until(p, () => __has("gran", "image"), null, 120000);
  }, { ...HOME, cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 200000 });

  h.test("line 9: dusk, the taper at the third candle", async (p) => {
    await install(p);
    await until(p, () => __has("gran", "taper") && __n('[data-vd="candle"][data-lit="1"]') === 3, null, 150000);
    assert.equal(await p.evaluate(() => __n('[data-vd="candle"]')), 4);
  }, { ...HOME, cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 200000 });

  h.test("line 10: night, four candles, four jars glowing, the red half empty, grandmother asleep", async (p) => {
    await install(p);
    await until(p, () => __n('[data-vd="asleep"]') === 1, null, W);
    const got = await p.evaluate(() => [__n('[data-vd="candle"][data-lit="1"]'), __n('[data-vd="jarglow"]'), +__room().querySelector('[data-vd="jar"][data-j="3"]').dataset.level, __n('[data-vd="chair"]')]);
    assert.deepEqual(got, [4, 4, 3, 1]);
  }, { ...HOME, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("line 11: heat, beads on the jars, a second glass", async (p) => {
    await install(p);
    await until(p, () => __p("neighbour") === "fanA", null, W);
    assert.ok(await p.evaluate(() => [...__room().querySelectorAll('[data-vd="jar"]')].every((j) => +j.dataset.f >= 20)));
    await until(p, () => __has("neighbour", "glass"), null, W);
    await until(p, () => +__room().querySelector('[data-vd="jar"][data-j="3"]').dataset.level === 4 && __has("girl", "glass"), null, 120000);
  }, { ...HOME, cfg: cfg({ ...AFTERNOON, temperature: 30 }), timeout: 260000 });

  h.test("line 12: rain on the window, a shawl shaken at the door; no umbrella", async (p) => {
    await install(p);
    await until(p, () => __has("neighbour", "shake"), null, W);
    assert.equal(await p.evaluate(() => +__room().querySelector('[data-vd="window"]').dataset.f % 4), 1);
    await until(p, () => __has("neighbour", "shawl") && !__has("neighbour", "shake"), null, W);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
  }, { ...HOME, cfg: cfg({ condition: "rainy", phase: "afternoon", rising: false }), timeout: 120000 });

  h.test("wind: the cut paper, the flags and the flames move", async (p) => {
    await install(p);
    await until(p, () => __n('[data-vd="paper"]') === 1, null, W);
    for (const name of ["paper", "orange"]) {
      const places = await p.evaluate(async (n) => {
        const set = new Set();
        for (let i = 0; i < 30; i++) { const m = __room()?.querySelector(`[data-vd="${n}"] img`); if (m) set.add(getComputedStyle(m).transform); await new Promise((f) => setTimeout(f, 80)); }
        return set.size;
      }, name);
      assert.equal(places, 2, name);
    }
  }, { ...HOME, cfg: cfg({ condition: "windy", phase: "afternoon", rising: false }), timeout: 120000 });

  h.test("lines 13 and 14: a narrow card, the altar and the girl with the ladle; one image, no face drawn on it", async (p) => {
    await install(p);
    await until(p, () => __has("girl", "ladle"), null, W);
    const got = await p.evaluate(() => [__room().getBoundingClientRect().width, __n('[data-vd="image"]'), __n('[data-vd="jar"]'), __seen("gran").length]);
    assert.ok(got[0] < 300, `room ${got[0]}`);
    assert.deepEqual(got.slice(1), [1, 4, 0]);
  }, { mode: "window", viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" }, cfg: cfg(AFTERNOON), timeout: 120000 });

  h.test("a narrow card, the third visit: mother and child stand in the room; whoever comes in is solid", async (p) => {
    await install(p);
    await long(p);
    await p.evaluate(() => { window.__pale = 0; setInterval(() => { for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) { const o = +getComputedStyle(a).opacity; if (o > 0.02 && o < 0.98) __pale++; } }, 60); });
    await until(p, () => __seen("child").length === 1 && __p("child") === "stand" && __p("mother") === "fold" && __has("girl", "ladle"), null, 240000);
    const got = await p.evaluate(() => { const mid = (n) => { const b = __seen(n)[0].getBoundingClientRect(); return b.x + b.width / 2; }, r = __room().getBoundingClientRect(); return [r.right - mid("child"), mid("child") - mid("mother"), __pale]; });
    assert.ok(got[0] >= 12, `the child ${got[0]} px from the wall's end`);
    assert.ok(got[1] >= 24, `${got[1]} px between mother and child`);
    assert.equal(got[2], 0, "nobody half seen");
    await until(p, () => __has("child", "small"), null, W);
    await until(p, () => __seen("gran").length === 1 && __has("gran", "chair"), null, 90000);
  }, { mode: "window", viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" }, cfg: cfg(AFTERNOON), timeout: 500000 });

  h.test("line 15: no card wide enough, four jars on the bottom edge, a glass to a passer-by", async (p) => {
    await install(p);
    await until(p, () => __seen("jar").length === 4 && __has("neighbour", "glass"), null, W);
    const feet = await p.evaluate(() => innerHeight - __seen("jar")[0].getBoundingClientRect().bottom);
    assert.ok(Math.abs(feet) <= 4, `jars ${feet}px over the edge`);
    // the next to come by is another visitor
    await until(p, () => __seen("oldman").length === 1 && __seen("neighbour").length === 0, null, 120000);
  }, { mode: "window", viewport: { width: 390, height: 844 }, query: { cols: 4, stack: "0" }, cfg: cfg(AFTERNOON), timeout: 240000 });
});
