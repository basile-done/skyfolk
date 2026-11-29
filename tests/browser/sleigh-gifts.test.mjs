// The sleigh (fixed to the screen: ignores scroll and resize) and the gifts
// it drops onto cards (card-tied: fade on scroll for good).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, until } from "./lib/helpers.mjs";

const h = harness();
// Wait for gifts that have landed (stopped moving); returns their feet positions.
const landedGifts = (p) => p.evaluate(async () => {
  const t0 = performance.now();
  while (performance.now() - t0 < 30000) {
    const gs = T.gifts();
    if (gs.length) {
      const a = gs.map((g) => __rect(g).bottom);
      await T.sleep(700);
      const now = T.gifts(), b = now.map((g) => __rect(g).bottom);
      if (b.length && a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 0.5)) return { gifts: now.map((g) => T.rect(g)), cards: T.cards() };
    }
    await T.sleep(50);
  }
  return null;
});

describe("sleigh", () => {
  for (const mode of ["inner", "window"]) h.test(`${mode}: scrolling does not stop the sleigh or move it off its path`, async (p) => {
    await until(p, () => T.sleigh(), null, 30000);
    const r = await p.evaluate(async () => {
      const s = T.sleigh(), a = s.getAnimations()[0], samples = [];
      for (let i = 0; i < 12 && s.isConnected; i++) {
        scroller().scrollTop += i % 2 ? -40 : 60;
        samples.push({ x: __rect(s).left / innerWidth, t: a.currentTime });
        await T.sleep(60);
      }
      return { alive: s.isConnected || samples.length >= 6, samples, state: a.playState };
    });
    assert.ok(r.alive, "the sleigh kept flying through the scroll");
    const xs = r.samples.map((s) => s.x);
    // Under load Chrome can skip a frame, so two samples 60 ms apart may be
    // equal: require progress overall and in most steps, never a step back.
    const dir = Math.sign(xs[xs.length - 1] - xs[0]);
    const steps = xs.slice(1).map((x, i) => Math.sign(x - xs[i]));
    assert.ok(dir !== 0 && steps.filter((d) => d === dir).length >= Math.ceil(steps.length / 2), "it keeps moving");
    assert.ok(steps.every((d) => d === dir || d === 0), "monotonic across the screen");
  }, { mode, cfg: XMAS, timeout: 60000 });

  h.test("a viewport resize mid-flight keeps the flight going (path in vw/vh)", async (p) => {
    await until(p, () => T.sleigh(), null, 30000);
    const before = await p.evaluate(() => { const s = T.sleigh(); T.sl = s; return { a: s.getAnimations()[0].currentTime, f: __rect(s).left / innerWidth }; });
    await p.setViewportSize({ width: 800, height: 600 });
    const after = await p.evaluate(() => ({ running: T.sl.isConnected && T.sl.getAnimations().some((a) => a.playState === "running"), a: T.sl.getAnimations()[0] && T.sl.getAnimations()[0].currentTime, f: __rect(T.sl).left / innerWidth }));
    assert.ok(after.running, "still flying after the resize");
    assert.ok(after.a >= before.a, "the same flight continues");
    assert.ok(Math.abs(after.f - before.f) < 0.2, `same place on screen in vw (${before.f.toFixed(2)} -> ${after.f.toFixed(2)})`);
  }, { mode: "window", cfg: XMAS, timeout: 60000 });
});

describe("gifts", () => {
  for (const mode of ["inner", "window"]) h.test(`${mode}: gifts land on card tops; a scroll fades them at once (< 0.4 s) for good`, async (p) => {
    const l = await landedGifts(p);
    assert.ok(l && l.gifts.length >= 1, "at least one gift landed");
    for (const g of l.gifts) assert.ok(l.cards.some((c) => Math.abs(c.t - g.b) <= 2.5 && g.x >= c.l && g.x <= c.r), `gift at ${JSON.stringify(g)} on a card top`);
    const r = await p.evaluate(async () => {
      const t1 = await T.scrollBy(120);
      await T.until(() => !T.gifts().length, 1500, 5);
      const gone = performance.now() - t1;
      let back = false;
      for (let i = 0; i < 20; i++) { await T.sleep(60); if (T.gifts().length) back = true; }
      return { gone, back };
    });
    assert.ok(r.gone < 400, `faded in ${Math.round(r.gone)} ms`);
    assert.equal(r.back, false, "they do not come back");
  }, { mode, cfg: XMAS, timeout: 60000 });
});
