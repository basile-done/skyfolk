// Martensmann on the mock dashboard: the loading on the 9th, the children on
// the 10th, the handing over on the 11th, the coach swapped in place at both
// ends and the middle of its card, the weather, the phone and a dashboard
// without cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "martensmann-de";
const cfg = (day, wx) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: "2026-12-01", temperature: 12, ...wx } });
const install = (p) => p.evaluate(() => {
  const root = () => document.querySelector("#skyfolk-show");
  window.__actors = (name) => [...(root() ? root().querySelectorAll(`[data-sf-actor="${name}"]`) : [])].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__frame = (el) => {
    if (!el) return null;
    const img = el.querySelector("img"), m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  // a layer of the coach as it is shown: the actor's while it plays, else the decoration's
  window.__layer = (name) => {
    const a = __actors("coach")[0], d = T.decor("mm-rig")[0];
    return (a || d)?.querySelector(`[data-l="${name}"]`) || null;
  };
  // the worst overlap (px) of any person with another or with the coach, over time
  window.__watch = () => {
    window.__worst = { pair: 0, coach: 0, seen: new Set() };
    const tick = () => {
      const people = ["martensmann", "driver", "townsman", "townswoman", "child"].flatMap((n) => __actors(n).map((el) => ({ n, el, r: __rect(el) }))).filter((q) => q.r.right > 0 && q.r.left < innerWidth); // on the screen
      const cart = __layer("cart"), c = cart && __rect(cart);
      for (const q of people) __worst.seen.add(q.n);
      people.forEach((a, i) => {
        // the art sits inside a clear margin: 6 px of each box's edge
        if (c && __actors("coach").length) __worst.coach = Math.max(__worst.coach, Math.min(a.r.right - 6, c.right - 4) - Math.max(a.r.left + 6, c.left + 4));
        for (const b of people.slice(i + 1)) {
          const by = Math.abs(a.r.bottom - b.r.bottom) < 8 ? Math.min(a.r.right - 6, b.r.right - 6) - Math.max(a.r.left + 6, b.r.left + 6) : 0;
          if (by > __worst.pair) { __worst.pair = by; __worst.who = [a.n, Math.round(a.r.left), Math.round(a.r.bottom), b.n, Math.round(b.r.left), Math.round(b.r.bottom)]; }
        }
      });
      requestAnimationFrame(tick);
    };
    tick();
  };
});

describe("Martensmann", () => {
  h.test("9 November, morning: the barrel waits on the ground, two townspeople roll it up, the coach sets out with it", async (p) => {
    await install(p);
    await until(p, () => __frame(__layer("tail")) === 2, null, 20000);
    assert.equal(await p.evaluate(() => __frame(__layer("load"))), 0, "nothing aboard yet");
    await until(p, () => __actors("barrel").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __actors("townsman").length + __actors("townswoman").length), 2);
    await until(p, () => __frame(__layer("load")) === 1 && __frame(__layer("tail")) === 0, null, 30000);
    const x0 = await p.evaluate(() => __rect(__actors("coach")[0]).left);
    await until(p, (x) => __actors("coach").length && Math.abs(__rect(__actors("coach")[0]).left - x) > 40, x0, 30000);
    // the next sequence does not load again: once the coach has driven on
    // and stands as the decoration again
    await until(p, () => !__actors("coach").length && __frame(__layer("load")) != null, null, 40000);
    assert.equal(await p.evaluate(() => __frame(__layer("load"))), 1);
    assert.equal(await p.evaluate(() => __frame(__layer("tail"))), 0);
  }, { mode: "window", cfg: cfg(0, { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("10 November, morning: two children trot after the coach and stop behind it, nobody on anybody", async (p) => {
    await install(p);
    await p.evaluate(() => __watch());
    await until(p, () => __actors("child").length === 2, null, 40000);
    await until(p, () => __actors("child").every((k) => __frame(k) === 7), null, 30000);
    const w = await p.evaluate(() => ({ pair: __worst.pair, coach: __worst.coach, child: __actors("child").map((k) => __rect(k).left), coachAt: __rect(__layer("cart")), dir: __layer("cart").closest("[data-rig]").style.transform }));
    assert.ok(w.pair <= 0, `people ${w.pair}`);
    assert.ok(w.coach <= 0, `on the coach ${w.coach}`);
    for (const x of w.child) assert.ok(w.dir ? x > w.coachAt.right - 8 : x < w.coachAt.left, "behind the coach");
  }, { mode: "window", cfg: cfg(1, { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("11 November, afternoon: handshakes, the barrel comes down and is rolled away, the coach stands empty", async (p) => {
    await install(p);
    await p.evaluate(() => __watch());
    await until(p, () => __frame(__layer("load")) === 1, null, 20000);
    await until(p, () => __actors("martensmann").some((m) => __frame(m) === 7), null, 30000);
    await until(p, () => __actors("barrel").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __frame(__layer("load"))), 0);
    await until(p, () => !__actors("coach").length && __frame(__layer("load")) === 0, null, 40000);
    const w = await p.evaluate(() => ({ pair: __worst.pair, who: __worst.who, coach: __worst.coach, seen: [...__worst.seen] }));
    assert.ok(w.pair <= 0 && w.coach <= 0, JSON.stringify(w));
    assert.ok(["martensmann", "townsman", "townswoman"].every((n) => w.seen.includes(n)), `${w.seen}`);
  }, { mode: "window", cfg: cfg(2, { condition: "sunny", phase: "afternoon" }), timeout: 150000 });

  for (const at of [0, 0.5, 1]) for (const side of [1, -1]) {
    h.test(`the coach swapped in place with its card spot at ${at}, asked to face ${side}`, async (p) => {
      await install(p);
      await p.evaluate(([at, side]) => Object.assign(sfTest.season("martensmann-de").internals.SPOT, { at, side }), [at, side]);
      await p.evaluate(() => {
        const snap = (root) => [...root.querySelectorAll("[data-l]")].map((e) => { const r = e.getBoundingClientRect(), i = e.querySelector("img"); return [e.dataset.l, Math.round(r.left), Math.round(r.top), i.style.transform, e.closest("[data-rig]").style.transform]; });
        window.__swaps = [];
        let last = null;
        const tick = () => {
          const a = __actors("coach")[0], d = T.decor("mm-rig")[0];
          const deco = d && d.querySelector("[data-rig]");
          if (a && last && last.kind === "deco") __swaps.push([last.pic, snap(a)]);
          if (!a && deco && last && last.kind === "actor") __swaps.push([last.pic, snap(d)]);
          last = a ? { kind: "actor", pic: snap(a) } : deco ? { kind: "deco", pic: snap(d) } : null;
          requestAnimationFrame(tick);
        };
        tick();
      });
      await until(p, () => __swaps.length >= 2, null, 60000);
      const swaps = await p.evaluate(() => __swaps.slice(0, 2));
      for (const [was, now] of swaps) assert.deepEqual(now.map((q) => q.slice(0, 3)), was.map((q) => q.slice(0, 3)), "same place");
      for (const [was, now] of swaps) assert.deepEqual(now.map((q) => q[4]), was.map((q) => q[4]), "same way");
    }, { mode: "window", cfg: cfg(2, { condition: "sunny", phase: "morning" }), timeout: 90000 });
  }

  h.test("rain on the 10th: a cloth on the barrel and umbrellas", async (p) => {
    await install(p);
    await until(p, () => __frame(__layer("load")) === 2, null, 20000);
    await until(p, () => __actors("child").some((k) => k.querySelector('[data-look="umbrella"]')), null, 40000);
  }, { mode: "window", cfg: cfg(1, { condition: "rainy", phase: "morning" }), timeout: 90000 });

  h.test("the evening of the 9th: the lantern lit on the box and in the Martensmann's hand, its glow held still", async (p) => {
    await install(p);
    await until(p, () => __actors("martensmann").length === 1, null, 30000);
    const g = await p.evaluate(() => [...__actors("martensmann")[0].querySelectorAll(".glow")].map((e) => getComputedStyle(e).animationName));
    assert.deepEqual(g, ["none"]);
    // back on the box, the lantern there glows too, as still
    await until(p, () => {
      const a = __actors("coach")[0], d = T.decor("mm-rig")[0], e = (a || d)?.querySelector("[data-rig] .glow");
      return !!e && __actors("martensmann").length === 0 && getComputedStyle(e).animationName === "none";
    }, null, 40000);
  }, { mode: "window", cfg: cfg(0, { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("on a phone the people stay on the screen, apart", async (p) => {
    await install(p);
    await p.evaluate(() => __watch());
    await until(p, () => __actors("townsman").length >= 1 && __actors("townswoman").length >= 1, null, 40000);
    await until(p, () => __actors("townswoman").some((k) => __frame(k) === 8), null, 30000);
    const w = await p.evaluate(() => ({ pair: __worst.pair, off: ["townsman", "townswoman"].flatMap((n) => __actors(n).map((e) => __rect(e))).filter((r) => r.left < -1 || r.right > innerWidth + 1).length }));
    assert.ok(w.pair <= 0, `${w.pair}`);
    assert.equal(w.off, 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg(1, { condition: "cloudy", phase: "dusk" }), timeout: 90000 });

  h.test("without cards the children come after the coach along the bottom edge, never under it", async (p) => {
    await install(p);
    await p.evaluate(() => __watch());
    await until(p, () => __actors("child").length >= 1 && __actors("child").every((k) => __frame(k) === 7), null, 40000);
    const w = await p.evaluate(() => ({ coach: __worst.coach, pair: __worst.pair, h: innerHeight, kid: __rect(__actors("child")[0]).bottom }));
    assert.ok(w.coach <= 0 && w.pair <= 0, JSON.stringify(w));
    assert.ok(w.h - w.kid < 12, JSON.stringify(w));
  }, { mode: "window", query: { tiles: 0 }, cfg: cfg(1, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("without cards the coach and the people pass along the bottom edge", async (p) => {
    await install(p);
    await p.evaluate(() => __watch());
    await until(p, () => __actors("coach").length === 1 && __actors("townsman").length === 1, null, 40000);
    const r = await p.evaluate(() => ({ coach: __rect(__actors("coach")[0]).bottom, man: __rect(__actors("townsman")[0]).bottom, h: innerHeight, decor: T.decor("mm-rig").length }));
    assert.ok(r.h - r.coach < 12 && r.h - r.man < 12, JSON.stringify(r));
    assert.equal(r.decor, 0);
    await until(p, () => __actors("townswoman").some((k) => __frame(k) === 8), null, 30000);
    assert.ok((await p.evaluate(() => __worst.pair)) <= 0);
  }, { mode: "window", query: { tiles: 0 }, cfg: cfg(1, { condition: "cloudy", phase: "dusk" }), timeout: 90000 });
});
