// Christmas looks by weather, observed on the real sprites: accessory, lantern
// glow, hurrying in storms and exceptional weather, the slip on ice, the
// sleigh's glow and trail; the carollers (no sunglasses) sweat in the heat.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { only, rhythm } from "./lib/helpers.mjs";

const h = harness();
// A day outside Crăciun, so nothing but the forced part plays, whatever the
// date the tests run on (#143). In the show Moș Crăciun comes only at night;
// here his own scene is played by day too, for every look he can have.
const NOV = "2026-11-28T10:00:00";
const CASES = [
  ["rainy afternoon", { condition: "rainy", phase: "afternoon", band: "cool" }, { acc: "umbrella", glow: false, hurry: false, slip: 0 }],
  ["pouring", { condition: "pouring", phase: "afternoon", band: "cool" }, { acc: "umbrella", glow: false, hurry: false, slip: 0 }],
  ["storm", { condition: "lightning-rainy", phase: "afternoon", band: "mild" }, { acc: "umbrella", glow: false, hurry: true, slip: 0 }],
  ["lightning", { condition: "lightning", phase: "afternoon", band: "mild" }, { acc: "umbrella", glow: false, hurry: true, slip: 0 }],
  ["exceptional", { condition: "exceptional", phase: "afternoon", band: "warm" }, { acc: null, glow: false, hurry: true, slip: 0 }],
  ["snow", { condition: "snowy", phase: "afternoon", band: "cold" }, { acc: "snow", glow: false, hurry: false, slip: 0 }],
  ["hot sunny", { condition: "sunny", phase: "afternoon", band: "hot" }, { acc: "shades", glow: false, hurry: false, slip: 0 }],
  ["hot snow (snow wins)", { condition: "snowy", phase: "afternoon", band: "hot" }, { acc: "snow", glow: false, hurry: false, slip: 0 }],
  ["hot rain (umbrella wins)", { condition: "rainy", phase: "afternoon", band: "hot" }, { acc: "umbrella", glow: false, hurry: false, slip: 0 }],
  ["clear night", { condition: "clear-night", phase: "night", band: "cool" }, { acc: null, glow: true, hurry: false, slip: 0, sleighGlow: true, trail: true }],
  ["fog", { condition: "fog", phase: "morning", band: "cool" }, { acc: null, glow: true, hurry: false, slip: 0, sleighGlow: true, trail: false }],
  ["rain at night", { condition: "rainy", phase: "night", band: "cool" }, { acc: "umbrella", glow: true, hurry: false, slip: 0 }],
  ["plain day", { condition: "sunny", phase: "afternoon", band: "cool" }, { acc: null, glow: false, hurry: false, slip: 0, sleighGlow: false, trail: false }],
  ["snow day", { condition: "snowy", phase: "afternoon", band: "cool" }, { acc: "snow", glow: false, hurry: false, slip: 0, sleighGlow: false, trail: true }],
  ["freezing clear", { condition: "sunny", phase: "afternoon", band: "freezing" }, { acc: null, glow: false, hurry: false, slip: 1 }],
  ["freezing cloudy", { condition: "cloudy", phase: "afternoon", band: "freezing" }, { acc: null, glow: false, hurry: false, slip: 1 }],
  ["freezing snow (no slip)", { condition: "snowy", phase: "afternoon", band: "freezing" }, { acc: "snow", glow: false, hurry: false, slip: 0 }],
];

describe("weather looks", { concurrency: 4 }, () => {
  for (const [name, pv, want] of CASES) h.test(`look: ${name}`, async (p) => {
    const r = await p.evaluate(async (pv) => {
      wb.setPreview(pv);
      const s0 = sfTest.season("craciun-ro");
      s0.play = (run, ctx) => s0.internals.santaShow(run, ctx, { show: "santa" }, {});
      wb.playSeasonal("craciun-ro:day:0");
      await T.until(() => T.santa(), 10000, 10);
      const s = T.santa(), looks = [...s.querySelectorAll("img")].map((i) => i.dataset.look).filter(Boolean), glow = !!s.querySelector(".glow");
      const st = s.querySelector("img.st"), pos = [];
      let slip = 0, prevSlip = false, rot = 0;
      while (T.santa()) {
        const f = st.style.transform === "translateX(-160px)" && !st.getAnimations().length; // frame 5 = slip
        if (f && !prevSlip) slip++;
        prevSlip = f;
        const m = new DOMMatrix(getComputedStyle(s.querySelector(".sq")).transform);
        rot = Math.max(rot, Math.abs(Math.atan2(m.b, m.a) * 180 / Math.PI));
        const q = __rect(s);
        pos.push([performance.now(), q.left, q.bottom, st.getAnimations().length > 0]);
        await T.sleep(30);
      }
      const v = [];
      for (let i = 1; i < pos.length; i++) { const [t0, x0, y0, w0] = pos[i - 1], [t1, x1, y1, w1] = pos[i]; if (w0 && w1 && Math.abs(y1 - y0) < 0.5 && Math.abs(x1 - x0) > 0.5) v.push(Math.abs(x1 - x0) / ((t1 - t0) / 1000)); }
      v.sort((a, b) => a - b);
      await T.until(() => T.sleigh(), 10000, 20);
      const sl = T.sleigh(), sleighGlow = !!sl.querySelector(".glow");
      let pts = 0;
      while (T.sleigh()) { pts = Math.max(pts, T.stage().querySelectorAll(":scope > .pt").length); await T.sleep(50); }
      return { looks, glow, slip, rot: Math.round(rot), speed: Math.round(v[Math.floor(v.length / 2)] || 0), sleighGlow, trail: pts > 0 };
    }, pv);
    assert.ok(r.looks.length <= 1, "one accessory at most");
    assert.equal(r.looks[0] || null, want.acc, "accessory");
    assert.equal(r.glow, want.glow, "lantern glow");
    assert.equal(r.speed > 90, want.hurry, `walking speed ${r.speed} px/s (70 normal, 105 hurrying)`);
    assert.equal(r.slip, want.slip, "slips");
    if (want.slip) assert.ok(r.rot >= 4, `wobble ${r.rot}°`);
    if (want.sleighGlow !== undefined) assert.equal(r.sleighGlow, want.sleighGlow, "sleigh glow");
    if (want.trail !== undefined) assert.equal(r.trail, want.trail, "sleigh trail");
  }, { clock: NOV, mode: "window", cfg: { ...rhythm(0.25), ...only("craciun-ro") }, query: { cols: "1" }, timeout: 90000 }); // full-width tiles: long enough legs to slip on

  // a character with no sunglasses of its own (LOOKS.dress) sweats in the hot
  // band: small blue drops from the brow while it is shown; none when cool
  for (const [band, want] of [["hot", true], ["cool", false]]) h.test(`look: the carollers ${want ? "sweat" : "do not sweat"} (${band})`, async (p) => {
    const r = await p.evaluate(async (band) => {
      wb.setPreview({ condition: "sunny", phase: "afternoon", band });
      wb.playSeasonal("craciun-ro:day:0");
      const shown = () => [...T.stage().querySelectorAll('[data-sf-actor="caroller"],[data-sf-actor="steaua"]')].some((a) => +getComputedStyle(a).opacity > 0.5);
      if (!(await T.until(shown, 20000, 50))) return { shown: false };
      const drop = () => [...T.stage().querySelectorAll(":scope > .pt")].some((e) => getComputedStyle(e).backgroundColor === "rgb(154, 208, 255)");
      return { shown: true, drops: await T.until(drop, 9000, 30) };
    }, band);
    assert.ok(r.shown, "the carollers came");
    assert.equal(!!r.drops, want, "drops of sweat");
  }, { clock: NOV, mode: "window", cfg: { ...rhythm(0.5), ...only("craciun-ro") }, timeout: 90000 });
});
