// The scrolling rule: card-tied things (caps, Santa's pass) fade or hop off
// on scroll, with no layout reads while scrolling, and come back re-measured
// when it stops. Inner (shadow-root) and window scrollers, desktop and phone.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "./lib/browser.mjs";
import { XMAS, until, capsSettled, santaOnCard, only, rhythm } from "./lib/helpers.mjs";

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
        let maxOp = 0, first = 0, last = 0, gap = 0, seen = null, worst = null, events = 0, tlFirst = 0, hiddenAt = null;
        // What the card did, for the failure message: its decoration calls
        // (relative to the first scroll event) and the overlay element.
        const D = sfTest.DECOR, log = [], el0 = T.capsEl(), at = () => Math.round(performance.now() - (first || performance.now()));
        const spy = (k) => { const f = D[k]; D[k] = function (...a) { log.push(`${at()} ${k} ${D.state}`); return f.apply(this, a); }; return () => { D[k] = f; }; };
        const unspy = ["moved", "settle", "build", "start", "stop", "fade"].map(spy);
        const tl = () => document.timeline.currentTime;
        const on = () => { const t = performance.now(); events++; if (last) gap = Math.max(gap, t - last); else { first = t; tlFirst = tl(); } last = t; if (seen) { seen(); seen = null; } };
        target.addEventListener("scroll", on);
        for (let i = 0; i < 40; i++) {
          // Each step waits for its scroll event to be delivered (a busy
          // machine delivers it late), then 16 ms, so "last" is always the
          // latest event when the opacity is sampled.
          const delivered = new Promise((res) => { seen = res; });
          sc.scrollTop += 12;
          await Promise.race([delivered, T.sleep(1000)]);
          await T.sleep(16);
          // The rule: hidden from ~150 ms after the first scroll event until
          // 280 ms after the last. Two parts, each on its own clock:
          // - it fades at once: hidden within 300 ms of the first event (wall
          //   clock, as in the single-scroll test above). The fade is an
          //   animation, which starts on a later frame and runs on the frame
          //   clock (document.timeline); on a slow runner that clock trails
          //   the wall clock, so a sample at a fixed wall-clock offset could
          //   land in the last frames of the fade;
          // - once hidden it stays hidden, every sample, until 250 ms after
          //   the latest event (the card's quiet timer is 280 ms).
          const t = performance.now();
          if (first && hiddenAt === null && T.capOpacity() < 0.05) hiddenAt = Math.round(t - first);
          if (hiddenAt !== null && t - last < 250) {
            const op = T.capOpacity();
            if (op > maxOp) {
              maxOp = op;
              const c = T.capsEl();
              worst = { atMs: Math.round(t - first), frameClockMs: Math.round(tl() - tlFirst), sinceLast: Math.round(t - last), events, sameEl: c === el0, state: D.state,
                anims: c ? c.getAnimations().map((a) => `${a.playState} ${Math.round(a.currentTime)}/${a.effect.getTiming().duration} → ${JSON.stringify(a.effect.getKeyframes().map((k) => k.opacity))}`) : [] };
            }
          }
        }
        const reads = __R - r0;
        await T.sleep(50); // let the last scroll event arrive
        target.removeEventListener("scroll", on);
        unspy.forEach((f) => f());
        await T.until(() => T.capOpacity() > 0.99, 2000, 10);
        return { reads, maxOp, gap, hiddenAt, backMs: performance.now() - last, m: T.match(), worst, log: log.slice(0, 30) };
      });
      assert.equal(f.reads, 0);
      assert.ok(f.hiddenAt !== null && f.hiddenAt <= 300, `hidden within 300 ms of the first scroll event (${f.hiddenAt} ms; card calls: ${f.log.join(", ")})`);
      assert.ok(f.maxOp < 0.05, `stays hidden during the fling (max opacity ${f.maxOp}, longest gap between scroll events ${Math.round(f.gap)} ms; worst sample ${JSON.stringify(f.worst)}; card calls, ms from the first scroll event: ${f.log.join(", ")})`);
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
    }, { mode, viewport, cfg: { ...XMAS, breaks: true, play_minutes: 1 }, timeout: 90000 });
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
  }, { mode: "inner", cfg: { ...XMAS, ...rhythm(0.5) }, timeout: 60000 });

  // #77: drawing with a GPU, a fade's start can wait on the compositor; the
  // re-measure 280 ms after the scroll must not cut the fade out short.
  h.test("a fade out that starts late still reaches nothing before the caps come back", async (p) => {
    await capsSettled(p);
    const r = await p.evaluate(async () => {
      const A = Element.prototype.animate;
      Element.prototype.animate = function (k, o) {
        const a = A.call(this, k, o);
        if (this.id === "skyfolk-decor" && k.length === 1 && k[0].opacity === 0) { a.pause(); setTimeout(() => a.play(), 160); }
        return a;
      };
      try {
        const t0 = await T.scrollBy(150);
        let min = 1, back = null;
        while (performance.now() - t0 < 1500) {
          const op = T.capOpacity();
          min = Math.min(min, op);
          if (min < 0.05 && op > 0.99) { back = performance.now() - t0; break; }
          await T.sleep(5);
        }
        return { min, back };
      } finally { Element.prototype.animate = A; }
    });
    assert.ok(r.min < 0.05, `the caps faded out fully (lowest opacity ${r.min})`);
    assert.ok(r.back !== null, "and came back afterwards");
  }, { cfg: XMAS });

  h.test("a fade out that never starts: the caps still come back, about 1 s after it was asked for", async (p) => {
    await capsSettled(p);
    const r = await p.evaluate(async () => {
      const A = Element.prototype.animate;
      Element.prototype.animate = function (k, o) {
        const a = A.call(this, k, o);
        if (this.id === "skyfolk-decor" && k.length === 1 && k[0].opacity === 0) a.pause();
        return a;
      };
      try {
        const t0 = await T.scrollBy(150);
        const back = await T.until(() => sfTest.DECOR.state === "shown", 3000, 10);
        return { back: back ? performance.now() - t0 : null };
      } finally { Element.prototype.animate = A; }
    });
    assert.ok(r.back !== null && r.back >= 900 && r.back < 2000, `back after ${Math.round(r.back)} ms (the wait for the fade ends 1 s after it)`);
  }, { cfg: XMAS });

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

  // A scene of several actors (castPass): a scroll ends it at once, also in
  // the middle of a long pause, and its actors hop out and are removed then,
  // not when the pause would have ended.
  for (const viewport of [DESKTOP, PHONE]) h.test(`castPass, ${viewport.width} px: a scroll ends the scene at once, a long wait included; the actors are removed`, async (p) => {
    const r = await p.evaluate(async () => {
      const K = sfTest.TOOLKIT, run = new sfTest.ShowRun(wb, null), sp = K.sharedArt().umbrella;
      run.watch();
      await T.sleep(400); // quiet
      let waited = null, legs = null;
      const pass = K.castPass(run, { side: 1 }, async (C, g) => {
        legs = !!g;
        const a = C.actor(sp, "probe");
        if (g) await C.drop(a, g[0], g[0].x0, 1);
        waited = await C.wait(20000);
      });
      await T.until(() => document.querySelector('[data-sf-actor="probe"]') && run.tied, 3000);
      await T.sleep(1500); // landed, waiting
      const t0 = performance.now();
      scroller().scrollTop += 120;
      const ok = await pass, ms = performance.now() - t0, left = !!document.querySelector('[data-sf-actor="probe"]');
      run.kill();
      return { legs, ok, waited, ms, left };
    });
    assert.equal(r.legs, true, "the mock has cards to play on");
    assert.deepEqual([r.ok, r.waited, r.left], [false, false, false], "halted, the wait cut short, the actor gone");
    assert.ok(r.ms < 2000, `ended ${Math.round(r.ms)} ms after the scroll`);
  }, { mode: "window", viewport, cfg: only() });

  // A flyby is fixed to the screen: a scroll that halts the card-tied scene
  // running with it leaves the flight going (run.halt() cancels only
  // card-tied moves; met in Paparuda, whose cast moves through run.fx).
  h.test("a flyby during a card-tied scene: a scroll ends the scene, the flyby flies on to the end", async (p) => {
    const r = await p.evaluate(async () => {
      const K = sfTest.TOOLKIT, run = new sfTest.ShowRun(wb, null), sp = K.sharedArt().umbrella;
      run.watch();
      await T.sleep(400); // quiet
      let legs = null;
      const pass = K.castPass(run, { side: 1 }, async (C, g) => {
        legs = !!g;
        const a = C.actor(sp, "probe");
        if (g) await C.drop(a, g[0], g[0].x0, 1);
        await C.wait(20000);
      });
      await T.until(() => document.querySelector('[data-sf-actor="probe"]') && run.tied, 3000);
      await T.sleep(1200); // landed, waiting
      const flight = K.flyby(run, { sprite: sp, name: "flyer", ms: 5000 });
      await T.sleep(600);
      scroller().scrollTop += 120;
      const ended = await pass, flyerAfter = !!document.querySelector('[data-sf-actor="flyer"]'), halted = run.halted;
      const flew = await flight;
      run.kill();
      return { legs, ended, halted, flyerAfter, flew };
    });
    assert.equal(r.legs, true, "the mock has cards to play on");
    assert.deepEqual([r.ended, r.halted], [false, true], "the scene is halted");
    assert.deepEqual([r.flyerAfter, r.flew], [true, true], "the flyby was still flying after the scene ended, and finished its flight");
  }, { mode: "window", cfg: only() });

  // Followers (followTrail): the run stays card-tied from the moment the
  // leader leaves until the last follower is done, so a scroll then still
  // ends it; their moves do not pile up in the run.
  h.test("followTrail: card-tied without a gap when the leader leaves; a scroll then ends it; no pile-up of animations", async (p) => {
    const r = await p.evaluate(async () => {
      const K = sfTest.TOOLKIT, run = new sfTest.ShowRun(wb, null), sp = K.sharedArt().umbrella;
      run.watch();
      await T.sleep(400); // quiet
      const pass = K.cardPass(run, { sprite: sp, name: "probe", side: 1, speed: 160 });
      const lead = K.actorNamed(run, "probe"), list = [{ el: run.actor(sp, "probe-f"), lag: 2500 }];
      const out = { tiedAtExit: null, maxAnims: 0, legs: "sfTied" in lead.dataset };
      new MutationObserver((recs, mo) => {
        if (lead.isConnected) return;
        out.tiedAtExit = !!(run.tied || run.holds > 0); // what a scroll at this moment would see
        mo.disconnect();
      }).observe(run.stage, { childList: true });
      const trail = K.followTrail(run, lead, list);
      while (lead.isConnected) { out.maxAnims = Math.max(out.maxAnims, run._a.size); await T.sleep(100); }
      await pass;
      for (let t = 0; t < 12; t++) { out.maxAnims = Math.max(out.maxAnims, run._a.size); await T.sleep(100); }
      out.following = list[0].el.isConnected;
      const t0 = performance.now();
      scroller().scrollTop += 120;
      out.ok = await trail;
      out.ms = performance.now() - t0;
      out.gone = !!(await T.until(() => !list[0].el.isConnected, 3000)); // after a short fade
      out.held = run.holds;
      out.none = await K.followTrail(run, null, [{ el: run.actor(sp, "probe-n"), lag: 0 }]);
      out.noneGone = !document.querySelector('[data-sf-actor="probe-n"]');
      run.kill();
      return out;
    });
    assert.equal(r.legs, true, "the leader walked on the cards");
    assert.equal(r.tiedAtExit, true, "card-tied as the leader left");
    assert.ok(r.maxAnims < 40, `the run's animations stay few (${r.maxAnims})`);
    assert.equal(r.following, true, "the follower still on its way");
    assert.deepEqual([r.ok, r.gone, r.held], [false, true, 0], "the scroll ended the trail; the follower removed; the run let go");
    assert.ok(r.ms < 2000, `ended ${Math.round(r.ms)} ms after the scroll`);
    assert.deepEqual([r.none, r.noneGone], [false, true], "no leader: false at once, the followers removed");
  }, { mode: "window", cfg: only() });
});
