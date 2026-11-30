// The scrolling rule: card-tied things (caps, Santa's pass) fade or hop off
// on scroll, with no layout reads while scrolling, and come back re-measured
// when it stops. Inner (shadow-root) and window scrollers, desktop and phone.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "./lib/browser.mjs";
import { XMAS, until, capsSettled, santaOnCard } from "./lib/helpers.mjs";

const h = harness();

describe("scrolling rule", () => {
  for (const mode of ["inner", "window"]) for (const viewport of [DESKTOP, PHONE]) {
    const tag = `${mode} ${viewport.width} px`;
    h.test(`${tag}: each scroll fades the caps at once, no layout reads while scrolling, back re-measured`, async (p) => {
      await capsSettled(p);
      for (const dist of [150, 400, -300]) {
        const r = await p.evaluate(async (dist) => {
          const r0 = __R, sc = scroller(), target = sc === document.scrollingElement ? window : sc;
          let first = 0;
          const on = () => { first = first || performance.now(); };
          target.addEventListener("scroll", on);
          sc.scrollTop += dist;
          const gone = await T.until(() => T.capOpacity() < 0.05, 1000, 5);
          target.removeEventListener("scroll", on);
          // timed from the scroll event (its dispatch waits for a frame, which a busy machine delays)
          const fadeMs = performance.now() - first, reads = __R - r0;
          return { fadeMs, reads, gone: !!gone && !!first };
        }, dist);
        assert.ok(r.gone && r.fadeMs < 300, `scroll ${dist}: faded ${Math.round(r.fadeMs)} ms after the scroll event (fade is 150 ms)`);
        assert.equal(r.reads, 0, `scroll ${dist}: no layout reads before the scroll settles`);
        await capsSettled(p, 2000);
      }
    }, { mode, viewport, cfg: XMAS });

    h.test(`${tag}: a fling of 40 scroll events: no layout reads during it, back within 0.6 s at the right tops`, async (p) => {
      await capsSettled(p);
      const room = await p.evaluate(() => scroller().scrollHeight - scroller().clientHeight - scroller().scrollTop);
      assert.ok(room >= 520, `the mock must scroll at least 520 px from here (${room})`);
      const f = await p.evaluate(async () => {
        const r0 = __R, sc = scroller(), target = sc === document.scrollingElement ? window : sc;
        let maxOp = 0, first = 0, last = 0, gap = 0, seen = null;
        const on = () => { const t = performance.now(); if (last) gap = Math.max(gap, t - last); else first = t; last = t; if (seen) { seen(); seen = null; } };
        target.addEventListener("scroll", on);
        for (let i = 0; i < 40; i++) {
          // Each step waits for its scroll event to be delivered (a busy
          // machine delivers it late), then 16 ms, so "last" is always the
          // latest event when the opacity is sampled.
          const delivered = new Promise((res) => { seen = res; });
          sc.scrollTop += 12;
          await Promise.race([delivered, T.sleep(1000)]);
          await T.sleep(16);
          // the rule: hidden from ~150 ms after the first scroll event until 280 ms after the last
          const t = performance.now();
          if (first && t - first > 200 && t - last < 250) maxOp = Math.max(maxOp, T.capOpacity());
        }
        const reads = __R - r0;
        await T.sleep(50); // let the last scroll event arrive
        target.removeEventListener("scroll", on);
        await T.until(() => T.capOpacity() > 0.99, 2000, 10);
        return { reads, maxOp, gap, backMs: performance.now() - last, m: T.match() };
      });
      assert.equal(f.reads, 0);
      assert.ok(f.maxOp < 0.05, `stays hidden during the fling (max opacity ${f.maxOp}, longest gap between scroll events ${Math.round(f.gap)} ms)`);
      assert.ok(f.backMs <= 700, `back ${Math.round(f.backMs)} ms after the last scroll event (280 ms quiet + 200 ms fade)`);
      assert.ok(f.m.ok, JSON.stringify(f.m));
    }, { mode, viewport, cfg: XMAS });

    h.test(`${tag}: scrolling out and back to the same offset puts the caps where they were`, async (p) => {
      await capsSettled(p);
      const s = await p.evaluate(async () => {
        const before = JSON.stringify(T.caps().map((c) => [Math.round(c.l), Math.round(c.b), c.d]));
        scroller().scrollTop += 200; await T.sleep(40); scroller().scrollTop -= 200;
        await T.until(() => T.capOpacity() < 0.05, 1000);
        await T.until(() => T.capOpacity() > 0.99, 2000);
        return { same: JSON.stringify(T.caps().map((c) => [Math.round(c.l), Math.round(c.b), c.d])) === before, m: T.match() };
      });
      assert.ok(s.same && s.m.ok, JSON.stringify(s.m));
    }, { mode, viewport, cfg: XMAS });

    h.test(`${tag}: Santa hops off on a scroll; the sleigh still flies; he returns in the same window`, async (p) => {
      await santaOnCard(p);
      const r = await p.evaluate(async () => {
        const t0 = await T.scrollBy(120);
        await T.until(() => !T.santa(), 2000, 5);
        const gone = performance.now() - t0;
        const sleigh = await T.until(() => T.sleigh(), 10000);
        const back = await T.until(() => T.santa(), 40000);
        return { gone, sleigh: !!sleigh, back: !!back };
      });
      assert.ok(r.gone < 600, `hop-off took ${Math.round(r.gone)} ms`);
      assert.ok(r.sleigh, "sleigh after the hop-off");
      assert.ok(r.back, "Santa back for another pass");
      await santaOnCard(p, 15000);
    }, { mode, viewport, cfg: { ...XMAS, seasonal_run: 1 }, timeout: 90000 });
  }

  h.test("continuous scrolling: no Santa pass starts, the sleigh still flies", async (p) => {
    const r = await p.evaluate(async () => {
      let dir = 1, santa = 0, sleighs = 0, prevS = false, prevL = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 25000) {
        scroller().scrollTop += 6 * dir; dir = -dir;
        await T.sleep(90);
        const s = !!T.santa(), l = !!T.sleigh();
        if (s && !prevS) santa++;
        if (l && !prevL) sleighs++;
        prevS = s; prevL = l;
        if (sleighs >= 2) break;
      }
      return { santa, sleighs };
    });
    assert.equal(r.santa, 0);
    assert.ok(r.sleighs >= 1);
  }, { mode: "inner", cfg: { ...XMAS, seasonal_run: 0.5 }, timeout: 60000 });

  h.test("a side-panel scroller (not an ancestor of the card) is ignored", async (p) => {
    await capsSettled(p);
    await santaOnCard(p);
    const r = await p.evaluate(async () => {
      const side = mock.side();
      let minOp = 1;
      for (let i = 0; i < 20; i++) { side.scrollTop += 20; await T.sleep(16); minOp = Math.min(minOp, T.capOpacity()); }
      await T.sleep(300);
      return { scrolled: side.scrollTop > 0, minOp, halted: sfTest.SHOW.run.halted };
    });
    assert.ok(r.scrolled, "the side panel did scroll");
    assert.equal(r.minOp, 1, "caps never faded");
    assert.equal(r.halted, false, "Santa's pass was not ended");
  }, { mode: "inner", cfg: XMAS, query: { side: "1" } });
});
