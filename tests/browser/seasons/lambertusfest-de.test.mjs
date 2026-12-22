// Lambertusfest on the mock dashboard: the ring round the lantern pyramid at
// dusk and in the evening, the farmer alone in the small hours, the group
// without cards (kept from one sequence to the next), and no child on another
// at three card sizes.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lambertusfest-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 12, condition: "sunny", ...wx } });
const WINDY = cfg({ condition: "windy", phase: "night", rising: false });
const DUSK = cfg({ phase: "dusk", rising: false }), NIGHT = cfg({ condition: "clear-night", phase: "night", rising: false }), SMALL = cfg({ condition: "clear-night", phase: "night", rising: true });
const install = (p) => p.evaluate(() => {
  window.__group = () => document.querySelector('[data-lf="group"]');
  window.__all = (sel) => (__group() ? [...__group().querySelectorAll(sel)] : []);
  window.__x = (el) => el.getBoundingClientRect().left;
});
const count = (p, sel) => p.evaluate((s) => __all(s).length, sel);
const lit = (p) => p.evaluate(() => __all('[data-lf="lantern"][data-lit="1"]').length);

describe("Lambertusfest", () => {
  h.test("dusk: six children round the pyramid, four lanterns lit, then six; a child runs and calls", async (p) => {
    await install(p);
    await until(p, () => __all('[data-lf="kid"]').length >= 2, null, 20000);
    assert.equal(await count(p, '[data-lf="pyramid"]'), 1);
    assert.equal(await count(p, '[data-lf="farmer"]'), 0);
    assert.equal(await lit(p), 4);
    // the song's notes rise from the singers' heads, within the group's own height
    await until(p, () => [...document.querySelectorAll(".lf-note")].some((n) => __group().parentNode.contains(n)), null, 20000);
    const nt = await p.evaluate(() => {
      const g = __group().getBoundingClientRect(), n = [...document.querySelectorAll(".lf-note")].find((e) => __group().parentNode.contains(e)).getBoundingClientRect();
      return { g: [g.top, g.bottom], n: [n.top, n.bottom] };
    });
    assert.ok(nt.n[1] <= nt.g[1] - 20 && nt.n[0] >= nt.g[0] - 30, JSON.stringify(nt));
    await until(p, () => !!document.querySelector('[data-sf-actor="caller"]'), null, 20000);
    await until(p, () => __all('[data-lf="lantern"][data-lit="1"]').length === 6, null, 40000);
  }, { mode: "window", cfg: DUSK, timeout: 90000 });

  h.test("the evening: the farmer beckons, a child follows and comes back, then everyone has an apple", async (p) => {
    await install(p);
    await until(p, () => __all('[data-lf="farmer"]').length === 1, null, 20000);
    assert.equal(await lit(p), 6);
    const home = await p.evaluate(() => __all('[data-lf="kid"]').map((k) => Math.round(__x(k) - __x(__group()))));
    // one child well out of its place, then every child back in it
    await until(p, (home) => __all('[data-lf="kid"]').some((k, i) => Math.abs(__x(k) - __x(__group()) - home[i]) > 20), home, 30000);
    await until(p, () => __all('[data-lf="apple"]').length > 0 && __all('[data-lf="apple"]').every((a) => a.style.opacity === "1"), null, 40000);
    const off = await p.evaluate((home) => Math.max(...__all('[data-lf="kid"]').map((k, i) => Math.abs(__x(k) - __x(__group()) - home[i]))), home);
    assert.ok(off <= 6, `back in the ring: ${off}`);
  }, { mode: "window", cfg: NIGHT, timeout: 100000 });

  h.test("the small hours: the farmer alone by the unlit pyramid", async (p) => {
    await install(p);
    await until(p, () => __all('[data-lf="farmer"]').length === 1, null, 20000);
    assert.equal(await count(p, '[data-lf="kid"]'), 0);
    assert.equal(await lit(p), 0);
    assert.equal(await count(p, '[data-lf="lantern"]'), 0, "no lanterns before the date's dusk");
    const x = await p.evaluate(() => __x(__all('[data-lf="farmer"]')[0]));
    await until(p, (x) => Math.abs(__x(__all('[data-lf="farmer"]')[0]) - x) > 40, x, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-actor="caller"]').length), 0);
  }, { mode: "window", cfg: SMALL, timeout: 60000 });

  h.test("no cards: the same group stands at the bottom of the screen and stays there from one sequence to the next", async (p) => {
    await install(p);
    await until(p, () => __all('[data-lf="kid"]').length >= 2, null, 20000);
    const r = await p.evaluate(() => { const b = __group().getBoundingClientRect(); return { bottom: b.bottom, h: innerHeight, left: b.left, right: b.right, w: innerWidth }; });
    assert.ok(Math.abs(r.bottom - r.h) <= 6 && r.left >= 0 && r.right <= r.w, JSON.stringify(r));
    await until(p, () => +getComputedStyle(__group().closest("[data-sf-actor]")).opacity > 0.99, null, 10000);
    // the caller comes once a sequence: watch every frame until the second
    // one comes, and the group must never leave or fade meanwhile
    const k = await p.evaluate(() => new Promise((res) => {
      const stage = __group().closest("[data-sf-actor]"), end = performance.now() + 80000;
      let gone = 0, faded = 0, calls = 0, was = !!document.querySelector('[data-sf-actor="caller"]');
      const tick = () => {
        const g = __group();
        if (!g || g.closest("[data-sf-actor]") !== stage || !stage.isConnected) gone++;
        else if (+getComputedStyle(stage).opacity < 0.99) faded++;
        const c = !!document.querySelector('[data-sf-actor="caller"]');
        if (c && !was) calls++;
        was = c;
        if (calls >= 2 || performance.now() > end) res({ gone, faded, calls });
        else requestAnimationFrame(tick);
      };
      tick();
    }));
    assert.ok(k.calls >= 2, `two sequences: ${JSON.stringify(k)}`);
    assert.deepEqual([k.gone, k.faded], [0, 0], JSON.stringify(k));
  }, { mode: "window", cfg: DUSK, query: { tiles: 0 }, timeout: 120000 });

  h.test("wind: the ring leans in towards the pyramid and the lanterns sway at the wind's level", async (p) => {
    await install(p);
    await until(p, () => __all('[data-lf="kid"]').length >= 2, null, 20000);
    const r = await p.evaluate(() => {
      const g = __group().getBoundingClientRect(), mid = (g.left + g.right) / 2;
      const kids = __all('[data-lf="kid"]').map((k) => {
        const lean = k.querySelector('[data-lf="lean"]'), m = lean && new DOMMatrixReadOnly(getComputedStyle(lean).transform);
        const deg = m ? (Math.atan2(m.b, m.a) * 180) / Math.PI : 0, b = k.getBoundingClientRect();
        return { left: (b.left + b.right) / 2 < mid, deg };
      });
      const turnOf = (f) => { const m = /rotate\((-?[\d.]+)deg/.exec(f.transform || ""); return m ? Math.abs(parseFloat(m[1])) : 0; };
      const turns = __all('[data-lf="lantern"]').map((l) => Math.max(0, ...l.getAnimations().flatMap((a) => a.effect.getKeyframes().map(turnOf))));
      const pyr = __all('[data-lf="pyramid"]')[0].getAnimations().length;
      return { kids, turns, pyr };
    });
    // leaning in: the left side's tops turn right (clockwise), the right side's left
    for (const k of r.kids) assert.ok(k.left ? k.deg >= 5 : k.deg <= -5, JSON.stringify(r.kids));
    assert.ok(r.turns.length === 6 && r.turns.every((d) => d >= 8), JSON.stringify(r.turns));
    assert.ok(r.pyr >= 1, "the pyramid sways");
  }, { mode: "window", cfg: WINDY, timeout: 60000 });

  for (const [n, name, viewport, query] of [[3, "a phone's card", { width: 390, height: 844 }, { cols: 1 }], [2, "a narrower card", { width: 1280, height: 800 }, { cols: 2 }], [1, "the smallest size", { width: 220, height: 700 }, { tiles: 0 }]]) {
    h.test(`${name}, ${n} a side: no child's box on a neighbour's at any step`, async (p) => {
      await install(p);
      await until(p, () => __all('[data-lf="kid"]').length >= 2, null, 20000);
      assert.equal(await count(p, '[data-lf="kid"]'), 2 * n);
      const r = await p.evaluate(() => new Promise((res) => {
        let over = -99, moved = 0;
        const first = __all('[data-lf="kid"]')[0], x0 = __x(first), end = performance.now() + 9000;
        const tick = () => {
          const b = __all('[data-lf="kid"]').map((k) => k.getBoundingClientRect()).sort((m, o) => m.left - o.left);
          for (let i = 1; i < b.length; i++) over = Math.max(over, b[i - 1].right - b[i].left);
          moved = Math.max(moved, Math.abs(__x(__all('[data-lf="kid"]')[0]) - x0));
          if (performance.now() < end) requestAnimationFrame(tick);
          else res({ over, moved });
        };
        tick();
      }));
      assert.ok(r.over <= 1, `overlap ${r.over}`);
      assert.ok(r.moved >= 1, "the ring steps");
    }, { mode: "window", cfg: NIGHT, viewport, query, timeout: 60000 });
  }
});
