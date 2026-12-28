// Martinisingen on the mock dashboard: the lit door and the three with their
// lanterns, the song, the smallest nudged, the takings, the bag looked into;
// night, the small hours, each weather, and a phone without a wide card.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "martinisingen-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-11-10", temperature: 8, condition: "sunny", phase: "dusk", rising: false, ...wx } });
// A recorder, every 40 ms: the states seen together.
const install = (p) => p.evaluate(() => {
  const frame = (el) => { const i = el && el.querySelector("img.st, img"); if (!i) return -1; return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / i.parentElement.offsetWidth) || 0; };
  const kid = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
  const house = () => { const el = document.querySelector('[data-sf-decor="ms-house"] [data-spot], #skyfolk-show .ms-edge'); return el ? frame(el) : -1; };
  const R = (window.__r = { sing: false, nudge: false, reach: false, over: 0, peek: false, slip: false, ring: false, note: false, breath: false, ajarFirst: false, shutAt: 0, singAt: 0, bag0: null, lamps: 0, width: 0, looks: {}, edge: 0, mouths: 0, gap: 999 });
  setInterval(() => {
    const g = kid("tall-girl"), b = kid("boy"), s = kid("small-child"), d = house();
    const f = [g, b, s].map((a) => (a ? frame(a) : -1));
    if (d === 1 && f[0] !== 13) R.ajarFirst = R.ajarFirst || !R.ring;
    if (f[0] === 13) R.ring = true;
    if (g && b && s) {
      if (R.bag0 === null) R.bag0 = [g, b, s].map((a) => +a.dataset.sfBag);
      const lamps = [g, b, s].map((a) => a.querySelector("[data-lamp]")).filter(Boolean);
      R.lamps = Math.max(R.lamps, lamps.length);
      R.width = Math.max(R.width, ...lamps.map((l) => parseFloat(l.style.width)));
      for (const [n, a] of [["girl", g], ["boy", b], ["small", s]]) for (const w of a.querySelectorAll("[data-look]")) (R.looks[n] = R.looks[n] || {})[w.dataset.look] = true;
      if (document.querySelector("#skyfolk-show .ms-edge")) R.edge = 3;
    }
    if (d === 2 && f.every((x) => x === 7 || x === 8)) { R.sing = true; R.singAt = R.singAt || performance.now(); }
    if (f[2] === 9 && f[1] === 10 && d === 2) R.nudge = true;
    if (d >= 3 && d <= 5 && f.includes(11)) R.reach = true;
    // the thing over the open bag: how long it is held
    if (f.includes(18)) { R.overAt = R.overAt || performance.now(); R.over = Math.max(R.over, performance.now() - R.overAt); R.open = R.open || [g, b, s][f.indexOf(18)].querySelector('[data-look="bag"]').style.left === "24px"; } else R.overAt = 0;
    if (d === 0 && f[2] === 14) { R.peek = true; }
    if (R.singAt && d === 0 && !R.shutAt) R.shutAt = performance.now();
    if (f[0] === 5 && f[1] === 15) { R.slip = true; R.caughtAt = R.caughtAt || performance.now(); R.held = performance.now() - R.caughtAt; }
    if (R.shutAt && g && b && s) { const x = [g, b, s].filter((a) => +getComputedStyle(a).opacity > 0.9).map((a) => a.getBoundingClientRect().left).sort((m, n) => m - n); for (let i = 1; i < x.length; i++) R.gap = Math.min(R.gap, x[i] - x[i - 1]); }
    R.note = R.note || !!document.querySelector("#skyfolk-show .ms-note");
  }, 40);
});
const run = async (p, done, ms = 40000) => { await install(p); await until(p, done, null, ms); return p.evaluate(() => window.__r); };
const scene = (name, wx, done, check, o = {}) => h.test(name, async (p) => check(await run(p, done), p), { mode: "window", cfg: cfg(wx), timeout: 90000, ...o });

describe("Martinisingen", () => {
  scene("dusk: the song, the nudge, the takings, the door shut and the bag looked into", {}, () => __r.peek, (r) => {
    assert.ok(r.ring && r.sing && r.note && r.nudge && r.reach, JSON.stringify(r));
    assert.equal(r.lamps, 3);
    assert.ok(r.over >= 500 && r.open, `${r.over}`);
    assert.deepEqual(r.bag0, [0, 0, 0]);
  });
  scene("the way off: nobody passes or covers another", {}, () => __r.shutAt > 0 && !document.querySelector("#skyfolk-show [data-sf-actor]"), (r) => {
    assert.ok(r.gap >= 20 && r.gap < 999, `${r.gap}`);
  });
  scene("night: brighter lamps, bags a little filled on arrival", { condition: "clear-night", phase: "night" }, () => __r.lamps === 3, (r) => {
    assert.deepEqual(r.bag0, [1, 1, 1]);
    assert.ok(r.width >= 40, `${r.width}`);
  });
  h.test("the small hours: a dark door, the beet and the cat, no child", async (p) => {
    await until(p, () => !!document.querySelector('[data-sf-decor="ms-house"] [data-spot] img'), null, 20000);
    await p.waitForTimeout(2000);
    const r = await p.evaluate(() => { const i = document.querySelector('[data-sf-decor="ms-house"] [data-spot] img'); return [Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / i.parentElement.offsetWidth), document.querySelectorAll("#skyfolk-show [data-sf-actor]").length]; });
    assert.ok(r[0] === 6 || r[0] === 7, `${r}`);
    assert.equal(r[1], 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });
  scene("wind: lanterns cupped, scarves out", { condition: "windy" }, () => __r.sing, (r) => {
    assert.equal(r.lamps, 3);
    for (const n of ["girl", "boy", "small"]) assert.ok(r.looks[n].scarf, n);
  });
  scene("rain: two umbrellas, the smallest hooded and none of his own", { condition: "rainy" }, () => __r.sing, (r) => {
    assert.ok(r.looks.girl.umbrella && r.looks.boy.umbrella && r.looks.small.hood && !r.looks.small.umbrella, JSON.stringify(r.looks));
  });
  scene("storm: a quick visit", { condition: "lightning-rainy" }, () => __r.shutAt > 0, (r) => {
    assert.ok(r.reach && r.shutAt - r.singAt < 7000, `${r.shutAt - r.singAt}`);
  });
  scene("snow: snow on the caps", { condition: "snowy", temperature: -2 }, () => __r.sing, (r) => {
    for (const n of ["girl", "boy", "small"]) assert.ok(r.looks[n].snow, n);
  });
  scene("frost: a slip on the step, caught by the arm and held", { temperature: -4 }, () => __r.sing, (r) => assert.ok(r.slip && r.held >= 1500, `${r.held}`));
  scene("fog: wider halos", { condition: "fog" }, () => __r.sing, (r) => assert.ok(r.width >= 48, `${r.width}`));
  scene("15 degrees: the door ajar before the bell, coats open", { temperature: 15 }, () => __r.sing, (r) => {
    assert.ok(r.ajarFirst && r.looks.girl.open, JSON.stringify(r));
  });
  scene("a phone with no wide card: the doorway at the bottom of the screen", {}, () => __r.sing && __r.edge === 3, async (r, p) => {
    const b = await p.evaluate(() => [document.querySelector("#skyfolk-show .ms-edge").getBoundingClientRect().bottom, innerHeight]);
    assert.ok(Math.abs(b[0] - b[1]) < 4, `${b}`);
  }, { viewport: PHONE, query: { cols: "4", stack: "0" } });
});
