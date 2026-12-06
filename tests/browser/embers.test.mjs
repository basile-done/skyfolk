// The ember fire (helper family embers, src/helpers/embers.js) in a real
// page: emberSet's cross-fade half way (two frames, both part shown), two
// calls in a row (each frame's opacity only ever goes one way: never back to
// full), a scroll during a fade (the box comes back on the new frame, no cut
// after it), and the glow of a box of the sprite's own size kept under the
// keep-clear line.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, until } from "./lib/helpers.mjs";

const h = harness();

// In the page: the embers family loaded, a 3-frame fire (laid, embers, ash)
// on the first card, shown. → nothing; window.__fire holds { run, d, K }.
const lay = (p, o = {}) => p.evaluate(async (o) => {
  await sfTest.LOADER.helper("embers");
  const K = sfTest.TOOLKIT, run = sfTest.SHOW.run;
  const rows = (ch) => Array.from({ length: 6 }, () => ch.repeat(10));
  const sp = K.paint([rows("a"), rows("E"), rows("A")], 2, true, { ...K.PAL, ...K.EMBER });
  const d = K.emberFire(run, null, { id: "probe-fire", sprite: sp, frames: { laid: 0, embers: 1, ash: 2 }, lit: [rows("a"), rows("E"), rows("A")], state: "laid",
    glow: o.glow || 0, smoke: false, zone: "top", pick: (cards) => cards.slice(0, 1) });
  window.__fire = { run, d, K, sp };
  await T.until(() => d.boxes.size && sfTest.DECOR.state === "shown", 5000);
}, o);
// Every stacked frame now: [frame, opacity], in page order.
const sample = () => [...document.querySelectorAll('[data-sf-decor="probe-fire"] .ember-f')].map((el) => {
  const img = el.querySelector("img"), m = /translateX\((-?[\d.]+)px\)/.exec(img.style.transform);
  return [Math.round(-(m ? +m[1] : 0) / __fire.sp.w), +getComputedStyle(el).opacity];
});

describe("an ember fire (family embers)", () => {
  h.test("emberSet: half way two frames show in part; two calls in a row never bring a fading frame back; data.f is the new frame from the start", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    await lay(p);
    const r = await p.evaluate(async (sampleSrc) => {
      const sample = eval(sampleSrc), { run, d, K } = __fire, out = {};
      const p1 = K.emberSet(run, d, "embers", 1000);
      out.early = d.data.f;
      await T.sleep(500);
      out.half = sample();
      const p2 = K.emberSet(run, d, "ash", 1000), seen = new Map();
      let back = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 2600) {
        for (const el of document.querySelectorAll('[data-sf-decor="probe-fire"] .ember-f')) {
          const op = +getComputedStyle(el).opacity, s = seen.get(el) || { min: op, max: op, dir: 0 };
          if (op < s.min - 0.01 && s.max - op > 0.05) s.dir = s.dir || -1;
          if (s.dir < 0 && op > s.min + 0.15) back++;
          s.min = Math.min(s.min, op); s.max = Math.max(s.max, op);
          seen.set(el, s);
        }
        await T.sleep(30);
      }
      out.oks = [await p1, await p2];
      out.end = sample();
      out.back = back;
      sfTest.DECOR.remove(d, false);
      return out;
    }, `(${sample})`);
    assert.equal(r.early, 1, "data.f is set when the fade starts");
    assert.equal(r.half.length, 2, "two frames stacked half way");
    for (const [, op] of r.half) assert.ok(op > 0.05 && op < 0.95, `half way: ${JSON.stringify(r.half)}`);
    assert.equal(r.back, 0, "no frame comes back after it began to fade");
    assert.deepEqual(r.oks, [true, true]);
    assert.deepEqual(r.end, [[2, 1]], "the last state alone at the end");
  }, { mode: "window", cfg: XMAS });

  h.test("emberSet: a scroll during the fade; the box comes back on the new frame, and no redraw changes the frame after it", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    await lay(p);
    const r = await p.evaluate(async (sampleSrc) => {
      const sample = eval(sampleSrc), { run, d, K } = __fire, layer = document.getElementById(sfTest.ids.DECOR_ID);
      const fade = K.emberSet(run, d, "embers", 1500);
      await T.sleep(400);
      scroller().scrollTop += 60;
      const shownOld = [];
      let faded = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 3500) {
        faded = faded || +getComputedStyle(layer).opacity < 0.5 || sfTest.DECOR.state !== "shown";
        if (faded && +getComputedStyle(layer).opacity > 0.5 && sfTest.DECOR.state === "shown") for (const [f, op] of sample()) if (f === 0 && op > 0.5) shownOld.push(Math.round(performance.now() - t0));
        await T.sleep(30);
      }
      const ok = await fade, end = sample();
      scroller().scrollTop -= 60;
      sfTest.DECOR.remove(d, false);
      return { ok, end, shownOld, faded };
    }, `(${sample})`);
    assert.equal(r.faded, true, "the scroll faded the decorations");
    assert.equal(r.ok, true);
    assert.deepEqual(r.end, [[1, 1]], "the new frame alone");
    assert.deepEqual(r.shownOld, [], "once faded by the scroll, the old frame is never shown again");
  }, { mode: "window", cfg: XMAS });

  h.test("emberFire: a box of the sprite's own size is raised to hold its glow; nothing of the glow in the keep-clear zone", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    await lay(p, { glow: 90 });
    const r = await p.evaluate(async () => {
      const { d } = __fire, zone = sfTest.keepClear(wb);
      const hits = sfTest.zoneHits(sfTest.showRects(), zone, innerWidth).filter((x) => String(x.name).startsWith("probe-fire"));
      const out = { h: d.h, hits: hits.map((x) => `${x.name}:${x.why}`) };
      sfTest.DECOR.remove(d, false);
      return out;
    });
    assert.ok(r.h > 14, `the box raised over the sprite's 14 px (${r.h})`);
    assert.deepEqual(r.hits, []);
  }, { mode: "window", cfg: XMAS });
});
