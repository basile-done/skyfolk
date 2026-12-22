// Festa dos Rapazes on the mock dashboard: one test for each time of day,
// the standing places and paths round the house and the embers, rain, no
// cards and a phone.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "festa-dos-rapazes-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 9, condition: "sunny", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__actorFrame = (a) => { const m = new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform); return Math.round(-m.m41 / parseFloat(a.style.width)); };
  window.__things = (id) => [...document.querySelectorAll(`[data-sf-decor="${id}"]`)].length ? T.decor(id) : [];
});
// Watch one scene for ms: every frame, no figure on a card top is over the
// thing (the decoration `id`'s boxes, or with no cards the thing along the
// bottom of the screen, `prop`, and then over it in the air too), no two
// figures stand on each other, and nobody on a neighbour's ground or in the
// air over it comes within 42 px (centre to centre) of the neighbour. → the faults, and how many frames had a
// figure.
const watch = (p, id, ms, prop) => p.evaluate(async ([id, ms, prop]) => {
  const faults = [], t0 = performance.now();
  let frames = 0;
  while (performance.now() - t0 < ms) {
    await new Promise((r) => requestAnimationFrame(r));
    const things = prop ? [...document.querySelectorAll(`#skyfolk-show [data-fd-prop="${prop}"]`)].map((e) => __rect(e))
      : [...document.querySelectorAll(`[data-sf-decor="${id}"] .db`)].map((e) => __rect(e));
    const who = ["careto", "vara", "gaiteiro", "vizinho"].flatMap((n) => __seen(n).map((a) => ({ n, r: __rect(a) })));
    if (who.length) frames++;
    for (const { r } of who) for (const t of things) {
      // on the thing's card top (not in the air above it); along the bottom of the screen not over it at all
      if ((prop || Math.abs(r.bottom - t.bottom) < 8) && Math.min(r.right, t.right) - Math.max(r.left, t.left) > 0) faults.push(["thing", Math.round(r.left), Math.round(t.left)]);
    }
    for (let i = 0; i < who.length; i++) for (let j = i + 1; j < who.length; j++) {
      const a = who[i].r, b = who[j].r, apart = Math.abs((a.left + a.right - b.left - b.right) / 2);
      if (Math.abs(a.bottom - b.bottom) < 4 && apart < 24) faults.push(["pair", Math.round(a.left), Math.round(b.left)]);
      // on the neighbour's ground, or in the air above it (a bound)
      const [nb, o] = who[i].n === "vizinho" ? [a, b] : [b, a];
      if ((who[i].n === "vizinho" || who[j].n === "vizinho") && o.bottom <= nb.bottom + 4 && o.bottom >= nb.bottom - 34 && apart < 42) faults.push(["neighbour", who[i].n, Math.round(a.left), who[j].n, Math.round(b.left)]);
    }
    if (faults.length > 3) break;
  }
  return { faults: faults.slice(0, 4), frames };
}, [id, ms, prop]);

describe("Festa dos Rapazes", () => {
  h.test("morning: the house, the piper, the pole and the lads; a gift goes onto the pole; nobody on the house or on each other", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length > 0, null, 20000);
    const seen = watch(p, "portas", 14000);
    await until(p, () => __seen("gaiteiro").length > 0 && __seen("vara").length > 0, null, 30000);
    const bare = await p.evaluate(() => __seen("vara")[0].querySelector("img.st").src);
    await until(p, () => !!document.querySelector('[data-fd="gift"]'), null, 30000);
    await until(p, (src) => __seen("vara").some((a) => a.querySelector("img.st").src !== src), bare, 15000);
    const r = await seen;
    assert.ok(r.frames > 0);
    assert.deepEqual(r.faults, []);
  }, { mode: "window", cfg: cfg({ phase: "morning" }), timeout: 90000 });

  h.test("small hours: two lads arrive by the house and put the masks on, then the piper", async (p) => {
    await install(p);
    await until(p, () => __seen("careto").length === 2, null, 30000);
    const first = await p.evaluate(() => __seen("careto").map((a) => a.querySelector("img.st").src));
    assert.equal(await p.evaluate(() => __seen("gaiteiro").length), 0, "the piper is not there yet");
    await until(p, (s) => __seen("careto").every((a, i) => a.querySelector("img.st").src !== s[i]), first, 30000);
    await until(p, () => __seen("gaiteiro").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }), timeout: 90000 });

  h.test("dawn: a leap, then the piper leads out with the pole", async (p) => {
    await install(p);
    await until(p, () => __seen("careto").some((a) => __actorFrame(a) === 4), null, 30000);
    await until(p, () => __seen("gaiteiro").length === 1 && __seen("vara").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "dawn" }), timeout: 60000 });

  h.test("afternoon: the leap, two neighbours, a lad raises an arm; nobody on the house or on each other", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length > 0, null, 20000);
    const seen = watch(p, "portas", 14000);
    await until(p, () => __seen("careto").some((a) => __actorFrame(a) === 4), null, 30000);
    await until(p, () => __seen("vizinho").length === 2, null, 30000);
    await until(p, () => [...__seen("careto")].some((a) => __actorFrame(a) === 7), null, 30000);
    assert.deepEqual((await seen).faults, []);
  }, { mode: "window", cfg: cfg({ phase: "afternoon" }), timeout: 90000 });

  h.test("dusk: the embers, no house; the piper comes; nobody on the embers or on each other", async (p) => {
    await install(p);
    await until(p, () => T.decor("lume").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("portas").length), 0);
    const seen = watch(p, "lume", 12000);
    await until(p, () => __seen("gaiteiro").length === 1 && __seen("vizinho").length === 1, null, 30000);
    assert.deepEqual((await seen).faults, []);
  }, { mode: "window", cfg: cfg({ phase: "dusk", condition: "cloudy" }), timeout: 90000 });

  h.test("evening: figures stand clear of the embers while the piper plays, and a lad leaps", async (p) => {
    await install(p);
    await until(p, () => __seen("gaiteiro").length === 1 && __seen("vizinho").length === 2, null, 30000);
    const gap = await p.evaluate(() => {
      const f = __rect(document.querySelector('[data-sf-decor="lume"] .db'));
      return Math.min(...["careto", "vara", "gaiteiro", "vizinho"].flatMap((n) => __seen(n)).map((a) => __rect(a)).filter((r) => Math.abs(r.bottom - f.bottom) < 8).map((r) => Math.max(f.left - r.right, r.left - f.right)));
    });
    assert.ok(gap >= 32, `${gap}`);
    await until(p, () => __seen("careto").some((a) => __actorFrame(a) === 4), null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }), timeout: 90000 });

  h.test("rain: the neighbours under umbrellas, the lads without", async (p) => {
    await install(p);
    await until(p, () => __seen("vizinho").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-actor="careto"] [data-look="umbrella"]').length), 0);
  }, { mode: "window", cfg: cfg({ phase: "afternoon", condition: "rainy" }), timeout: 60000 });

  h.test("no cards: the house and the lads along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-fd-prop="house"]'), null, 20000);
    await until(p, () => __seen("gaiteiro").length === 1 && __seen("careto").length > 0, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("portas").length), 0);
  }, { mode: "window", cfg: cfg({ phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("no cards in the evening: along the bottom of the screen nobody walks or leaps over the embers or comes near a neighbour", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-fd-prop="fire"]'), null, 20000);
    const seen = watch(p, "lume", 26000, "fire");
    await until(p, () => __seen("vizinho").length === 2, null, 30000);
    await until(p, () => __seen("careto").some((a) => __actorFrame(a) === 4), null, 30000);
    const r = await seen;
    assert.ok(r.frames > 0);
    assert.deepEqual(r.faults, []);
    assert.equal(await p.evaluate(() => T.decor("lume").length), 0);
  }, { mode: "window", cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("a 390 px phone: the round on a card top, nobody on the house", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length > 0, null, 20000);
    const seen = watch(p, "portas", 14000);
    await until(p, () => __seen("gaiteiro").length === 1, null, 30000);
    assert.deepEqual((await seen).faults, []);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ phase: "morning" }), timeout: 90000 });
});
