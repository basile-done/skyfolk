// Bogojavljenje on the mock dashboard: the eve (the winds wrestle over the
// bare hill; in a wind one wins and the trees stay leaning, else stillness;
// water carried home) and the day (the child at the window, the swim to the
// cross of ice or of wood, the cross held still, water carried home, the
// empty river). Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ALONE = only("bogojavljenje-rs");
const day = (date, o) => ({ ...ALONE, preview: { date, ...o } });
const EVE = "2027-01-18", DAY = "2027-01-19";

// What the scene shows now: its name, its time and every picture in it.
const look = (p) => p.evaluate(() => {
  const box = T.decor("bg-scene")[0], root = box && box.querySelector(".bg-scene");
  if (!root) return null;
  const items = {};
  for (const e of root.children) items[e.dataset.k] = { s: e.dataset.s, t: e.style.transform, op: +e.style.opacity };
  return { scene: root.dataset.scene, at: +root.dataset.t, items };
});
const scene = (p, name, at = 0, ms = 60000) => until(p, ([name, at]) => {
  const r = T.decor("bg-scene")[0] && T.decor("bg-scene")[0].querySelector(".bg-scene");
  return r && r.dataset.scene === name && +r.dataset.t >= at;
}, [name, at], ms);
const lean = (t) => +((/rotate\((-?\d+)deg\)/.exec(t) || [0, 0])[1]);
const winds = (v) => Object.keys(v.items).filter((k) => k.startsWith("wind")).length;

describe("bogojavljenje-rs", () => {
  h.test("18 Jan, windy: the winds wrestle over a bare hill, water is carried home, one wind wins and the trees stay leaning", async (p) => {
    await scene(p, "wrestle", 8);
    const mid = await look(p);
    assert.equal(winds(mid), 4, "four winds");
    assert.match(mid.items.hill.s, /^hill/);
    assert.ok(mid.items.tree0 && mid.items.tree1, "bare trees");
    assert.match(mid.items.w0.s, /^carry/, "a bottle carried home");
    await scene(p, "wrestle", 17);
    const end = await look(p);
    assert.equal(winds(end), 1, "one wind has won");
    assert.ok(lean(end.items.tree0.t) > 15 && lean(end.items.tree1.t) > 12, `${end.items.tree0.t} ${end.items.tree1.t}`);
  }, { mode: "window", cfg: day(EVE, { condition: "windy", phase: "afternoon" }), timeout: 120000 });

  h.test("18 Jan at night, calm: the wrestle ends in stillness, the trees upright", async (p) => {
    await scene(p, "settle", 14.5);
    const end = await look(p);
    assert.equal(winds(end), 0);
    assert.equal(lean(end.items.tree0.t), 0);
    assert.equal(lean(end.items.tree1.t), 0);
  }, { mode: "window", cfg: day(EVE, { condition: "cloudy", phase: "night" }), timeout: 120000 });

  h.test("19 Jan, snow: swimmers race to the cross of ice; the first holds it still in both hands, then all stand in blankets on the white bank", async (p) => {
    await scene(p, "swim", 1);
    const start = await look(p);
    assert.equal(start.items.cross.s, "crossIce", "on the water");
    assert.equal(start.items.bank.s, "bankSnow");
    await scene(p, "swim", 6);
    const race = await look(p);
    for (const k of ["s0", "s1", "s2"]) assert.match(race.items[k].s, /^swim/, k);
    await scene(p, "swim", 12);
    const a = await look(p);
    await p.waitForTimeout(2500);
    const b = await look(p);
    assert.equal(a.items.s0.s, "holdIce");
    assert.equal(b.items.s0.t, a.items.s0.t, "held still");
    assert.ok(!a.items.cross && !b.items.cross, "not on the water as well");
    await scene(p, "swim", 23);
    const out = await look(p);
    assert.equal(out.items.s0.s, "holdWrapIce", "the cross still in his hands");
    assert.match(out.items.s1.s, /^wrap/);
    assert.match(out.items.s2.s, /^wrap/);
  }, { mode: "window", cfg: day(DAY, { condition: "snowy", temperature: -6, phase: "morning" }), timeout: 120000 });

  h.test("19 Jan in a thaw with rain: the cross is wood, the bank earth, umbrellas, the swim goes on", async (p) => {
    await scene(p, "swim", 6);
    const v = await look(p);
    assert.equal(v.items.cross.s, "crossWood");
    assert.equal(v.items.bank.s, "bankEarth");
    assert.equal(v.items["h0-u"].s, "umbrella");
    assert.match(v.items.s0.s, /^swim/);
  }, { mode: "window", cfg: day(DAY, { condition: "rainy", temperature: 8, phase: "morning" }), timeout: 120000 });

  h.test("19 Jan before dawn: a child at a lit window, stars, a wish rises", async (p) => {
    await scene(p, "window", 8);
    const v = await look(p);
    assert.match(v.items.house.s, /^houseLit/);
    assert.equal(v.items.child.s, "looker");
    assert.ok(v.items.wish && v.items.st0 && v.items.sky);
  }, { mode: "window", cfg: day(DAY, { condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("19 Jan in the afternoon: people carry bottles of water home, on a card, inside its width", async (p) => {
    await scene(p, "water", 6);
    const v = await look(p);
    assert.match(v.items.house.s, /^house/);
    assert.ok(Object.values(v.items).filter((i) => /^carry|^child/.test(i.s)).length >= 2);
    const fit = await p.evaluate(() => {
      const b = __rect(T.decor("bg-scene")[0]), c = T.cards().find((k) => Math.abs(k.t + 3 - b.bottom) < 2 && b.left >= k.l && b.right <= k.r + 1);
      return { card: !!c, w: b.width, vw: innerWidth };
    });
    assert.ok(fit.card && fit.w <= fit.vw, JSON.stringify(fit));
  }, { mode: "window", cfg: day(DAY, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("19 Jan at dusk, on a phone: the river empty and the bank trodden, inside the screen", async (p) => {
    await scene(p, "empty", 3);
    const v = await look(p);
    assert.match(v.items.bank.s, /Trod$/);
    assert.ok(!v.items.cross && !v.items.s0);
    const r = await p.evaluate(() => { const b = __rect(T.decor("bg-scene")[0].querySelector(".bg-scene")); return { l: b.left, r: b.right, vw: innerWidth }; });
    assert.ok(r.l >= 0 && r.r <= r.vw + 0.5, JSON.stringify(r));
  }, { mode: "window", viewport: PHONE, cfg: day(DAY, { condition: "cloudy", phase: "dusk" }), timeout: 120000 });
});
