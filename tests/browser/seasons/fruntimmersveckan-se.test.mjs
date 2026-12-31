// Fruntimmersveckan on the mock dashboard: the leaf, the look at the sky and
// each woman's own way, the watering, each weather's change, the window at
// night, a narrow card, the walk along the bottom, and a scene stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";
import { T } from "../../unit/env.mjs";

const h = harness();
const ID = "fruntimmersveckan-se";
const I = T.season(ID).internals;
const F = I.F, HF = I.HF;
const cfg = (day, wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: `2027-07-${19 + day}`, temperature: 20, condition: "sunny", phase: "afternoon", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// A recorder, every 50 ms: what is on screen, as one state per sample.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (box) => { const img = box && box.querySelector("img"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / box.offsetWidth) : -1; };
    const actor = (n) => { const a = root.querySelector(`[data-sf-actor="${n}"]`); return a && +getComputedStyle(a).opacity > 0.5 ? a : null; };
    const woman = actor("woman"), hen = actor("hen");
    const part = (k) => document.querySelector(`[data-sf-decor="fv-garden"] [data-k="${k}"]`);
    const shown = (k) => !!part(k) && part(k).style.display !== "none";
    const r = woman && woman.getBoundingClientRect(), q = hen && hen.getBoundingClientRect();
    window.__rec.push({
      f: woman ? frame(woman) : -1, who: woman ? woman.dataset.who : null, x: r ? Math.round(r.left + r.width / 2) : null, y: r ? Math.round(r.bottom) : null,
      hen: hen ? frame(hen) : -1, hx: q ? Math.round(q.left + q.width / 2) : null, hy: q ? Math.round(q.bottom) : null,
      alm: part("alm") ? frame(part("alm")) : -1, strokes: part("strokes") ? frame(part("strokes")) : -1, barrel: part("barrel") ? frame(part("barrel")) : -1,
      win: part("window") ? frame(part("window")) : -1, door: part("door") ? frame(part("door")) : -1,
      flowers: [0, 1, 2, 3, 4].filter((i) => part(`flower${i}`)).map((i) => frame(part(`flower${i}`))),
      sock: shown("sock"), can: shown("can"), puddle: shown("puddle"),
      drops: root.querySelectorAll('[data-fall="drop"]').length, flakes: root.querySelectorAll('[data-fall="flake"]').length,
      umbrella: !!(woman && woman.querySelector('[data-look="umbrella"]')),
    });
  }, 50);
});
const rec = (p) => p.evaluate(() => window.__rec);
const gone = (p) => until(p, () => {
  const r = window.__rec, seen = r.some((s) => s.f >= 0 || s.hen >= 0);
  return seen && r.slice(-20).every((s) => s.f < 0 && s.hen < 0);
}, null, 90000);
const play = async (p) => { await install(p); await gone(p); return rec(p); };
const has = (r, ...names) => names.forEach((n) => assert.ok(r.some((s) => s.f === F[n]), `her pose ${n}`));
const stands = (f) => !!(f & 2);
const test = (name, day, wx, fn, more = {}) => h.test(name, fn, { ...view, cfg: cfg(day, wx), ...more });

describe("Fruntimmersveckan", () => {
  test("19 July, dry: a flat palm, a hen looking up; the can, and the flowers lift one after another", 0, {}, async (p) => {
    const r = await play(p);
    has(r, "up", "palmUp", "palm", "showSky", "canDip", "pour");
    assert.ok(r.every((s) => !s.who || s.who === "Sara"));
    assert.ok(r.some((s) => s.f === F.palm && s.hen === HF.up) && r.some((s) => s.hen === HF.upB));
    const counts = r.filter((s) => s.flowers.length === 5).map((s) => s.flowers.filter(stands).length);
    assert.ok([0, 1, 2, 3, 4, 5].every((n) => counts.includes(n)), "one flower after another");
    assert.ok(r.some((s) => !s.can) && r[r.length - 1].can, "the can is taken up and set back");
    assert.ok(r.every((s) => !s.umbrella));
    assert.ok(r.some((s) => s.hen === HF.shake1), "the hen shakes itself");
  });
  test("19 July, morning, leaf: yesterday's leaf off, a yellow spot, a finger at it", 0, { phase: "morning" }, async (p) => {
    const r = await play(p);
    has(r, "reachLeaf", "tear", "pointLeaf", "self", "pocket", "up");
    assert.ok(r.find((s) => s.alm >= 0).alm === 0 && r.some((s) => s.f === F.pointLeaf && s.alm === 1));
  });
  test("20 July, dry: the sock off the line and into her pocket", 1, {}, async (p) => {
    const r = await play(p);
    has(r, "reachSock", "sock", "sockPocket", "pour");
    assert.ok(r.find((s) => s.can).sock && r.some((s) => !s.sock));
  });
  test("20 July, rain: an old woman under the umbrella, nodding; the barrel fills", 1, { condition: "rainy" }, async (p) => {
    const r = await play(p);
    has(r, "nodUp", "nodDown", "smug");
    assert.ok(r.filter((s) => s.f >= 0).every((s) => s.umbrella));
    assert.ok(Math.max(...r.map((s) => s.barrel)) === 2 && r.some((s) => s.drops > 0));
  });
  test("21 July, dry: a knock, then her ear at the barrel", 2, {}, async (p) => {
    const r = await play(p);
    has(r, "knock1", "knock2", "ear");
  });
  test("21 July, rain: boots in a puddle", 2, { condition: "rainy" }, async (p) => {
    const r = await play(p);
    assert.ok(r.some((s) => s.puddle && s.umbrella && (s.f === F.walk1 || s.f === F.walk3)));
  });
  test("22 July, dry: hands on hips, waiting", 3, {}, async (p) => {
    const r = await play(p);
    has(r, "hips", "hipsUp");
    assert.ok(r.filter((s) => s.f === F.hips).length > 40);
  });
  test("22 July, storm: a rain coat, no umbrella, the hen at her feet in the doorway", 3, { condition: "lightning-rainy" }, async (p) => {
    const r = await play(p);
    has(r, "door", "doorNod");
    assert.ok(r.every((s) => !s.umbrella));
    const both = r.filter((s) => s.f >= 0 && s.hen >= 0);
    assert.ok(both.length && both.every((s) => Math.abs(s.x - s.hx) <= 4), "between her boots");
  });
  test("23 July, dry: a girl in a hop", 4, {}, async (p) => {
    const r = await play(p);
    has(r, "hopA", "hopB");
    const floor = Math.max(...r.filter((s) => s.f === F.up).map((s) => s.y));
    assert.ok(r.some((s) => s.f === F.hopA && s.y <= floor - 6), "off the ground");
  });
  test("23 July, snow: a flake on the palm, the hen lifts its feet", 4, { condition: "snowy", temperature: -2 }, async (p) => {
    const r = await play(p);
    assert.ok(r.some((s) => s.flakes === 1 && (s.f === F.palm || s.f === F.palmUp)) && r.some((s) => s.hen === HF.lift));
    assert.ok(r.every((s) => !s.umbrella));
  });
  test("24 July, dry: a sixth stroke on the wall", 5, {}, async (p) => {
    const r = await play(p);
    has(r, "draw1", "draw2");
    assert.ok(r.find((s) => s.strokes >= 0).strokes === 1 && r.some((s) => s.strokes === 3));
  });
  test("24 July, 30 degrees: water over her wrists, the hen no farther than the barrel", 5, { temperature: 30 }, async (p) => {
    const r = await play(p);
    has(r, "wrists");
    const woman = Math.max(...r.filter((s) => s.f === F.palm).map((s) => s.x));
    assert.ok(r.filter((s) => s.hen >= 0).every((s) => s.hx < woman - 30));
  });
  test("24 July, night: a head in the lit window, a sleeping hen on the sill, taps", 5, { condition: "clear-night", phase: "night" }, async (p) => {
    await install(p);
    await until(p, () => window.__rec.some((s) => s.win === 13), null, 60000);
    await gone(p);
    const r = await rec(p);
    assert.ok(r.some((s) => s.win === 12 && s.hen === HF.sleep));
    assert.ok(r.every((s) => s.f < 0 && (s.hen < 0 || s.hen === HF.sleep)), "it does not wake");
  });
  const small = { ...view, query: { cols: 2, stack: "0" }, viewport: { width: 500, height: 800 } };
  h.test("19 July, cards of 230 px: the door, the barrel, three flowers, no window", async (p) => {
    const r = await play(p);
    const seen = r.filter((s) => s.barrel >= 0);
    assert.ok(seen.length && seen.every((s) => s.flowers.length === 3 && s.win < 0));
  }, { ...small, cfg: cfg(0) });
  h.test("19 July, no wide card: she and the hen along the bottom", async (p) => {
    const r = await play(p);
    has(r, "palm", "showSky");
    assert.ok(r.every((s) => s.barrel < 0));
    assert.ok(r.filter((s) => s.f >= 0).every((s) => s.y > 700) && r.some((s) => s.hen >= 0 && s.x - s.hx > 20));
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg(0) });
  test("a scene stopped halfway leaves no error", 0, {}, async (p) => {
    await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor='woman']"), null, 60000);
    await p.waitForTimeout(3000);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(2000);
  });
});
