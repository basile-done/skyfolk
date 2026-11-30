// Santa's pass on the cards: route on card tops (through nested shadow roots,
// innermost cards, below the header), alternating sides, footprints and
// puffs in the snow, and only transform/opacity animations.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "./lib/browser.mjs";
import { XMAS, LATER, until } from "./lib/helpers.mjs";

const h = harness();
// Record one full Santa pass (every frame): feet position and whether the step cycle runs.
const recordPass = (p, timeout = 30000) => p.evaluate(async (timeout) => {
  await T.until(() => T.santa(), 25000, 10);
  const log = [], cards = T.cards();
  const t0 = performance.now();
  await new Promise((done) => (function f() {
    const s = T.santa();
    if (!s || performance.now() - t0 > timeout) return done();
    const r = T.rect(s), st = s.querySelector("img.st");
    log.push({ x: r.x, b: r.b, top: r.t, walking: st.getAnimations().length > 0, flip: s.querySelector(".fl").style.transform });
    requestAnimationFrame(f);
  })());
  return { log, cards };
}, timeout);

describe("Santa on the cards", () => {
  for (const [mode, viewport] of [["inner", DESKTOP], ["window", PHONE]]) {
    h.test(`${mode} ${viewport.width} px: while walking his feet are on a card top, over that card, below the header`, async (p) => {
      const { log, cards } = await recordPass(p);
      const walking = log.filter((l) => l.walking && l.b > 0 && l.b < viewport.height);
      assert.ok(walking.length > 30, `${walking.length} walking frames`);
      const off = walking.filter((l) => !cards.some((c) => l.b >= c.t - 1 && l.b <= c.t + 3 && l.x >= c.l - 1 && l.x <= c.r + 1));
      assert.equal(off.length, 0, `frames off the cards: ${JSON.stringify(off.slice(0, 3))}`);
      assert.ok(walking.every((l) => l.top >= 56), "never under the app header");
      const tops = new Set(walking.map((l) => Math.round(l.b)));
      assert.ok(tops.size >= 2 || new Set(walking.map((l) => Math.round(l.x / 50))).size > 4, "he moves across cards");
    }, { mode, viewport, cfg: XMAS, timeout: 60000 });
  }

  h.test("passes alternate the side he enters from", async (p) => {
    const first = await recordPass(p);
    const second = await recordPass(p, 30000);
    const dir = (log) => { const w = log.filter((l) => l.walking); return Math.sign(w[Math.min(5, w.length - 1)].x - w[0].x) || (w[0].flip ? -1 : 1); };
    assert.equal(dir(first.log), 1, "first pass enters from the left, walking right");
    assert.equal(dir(second.log), -1, "second pass enters from the right");
  }, { mode: "window", cfg: XMAS, timeout: 90000 });

  h.test("in snow: footprint dents under where he walked, one per step, and puffs where he lands", async (p) => {
    await p.evaluate(() => T.rec(() => { const s = T.santa(), st = T.stage(); return { s: s ? T.rect(s) : null, pt: st ? st.querySelectorAll(".pt").length : 0 }; }));
    await until(p, () => T.santa(), null, LATER);
    await until(p, () => !T.santa(), null, 30000);
    const r = await p.evaluate(() => {
      T.stopRec();
      const caps = T.caps(), log = T.log.filter((l) => l.s), res = { dents: 0, bad: 0, spacing: [], puffs: Math.max(...T.log.map((l) => l.pt)) };
      for (const c of caps) {
        if (!c.dents.length) continue;
        const on = log.filter((l) => Math.abs(l.s.b - (c.b - 3)) <= 1.2 && l.s.x >= c.l - 4 && l.s.x <= c.l + c.w + 4).map((l) => l.s.x);
        res.dents += c.dents.length;
        for (const x of c.dents) if (!on.length || x < Math.min(...on) - 6 || x > Math.max(...on) + 6) res.bad++;
        const xs = c.dents.slice().sort((a, b) => a - b);
        for (let i = 1; i < xs.length; i++) res.spacing.push(xs[i] - xs[i - 1]);
      }
      return res;
    });
    assert.ok(r.dents >= 5, `${r.dents} dents`);
    assert.equal(r.bad, 0, "every dent lies under his path on that cap");
    assert.ok(r.spacing.every((d) => Math.abs(d - 16.8) <= 3), `step spacing ~16.8 px: ${r.spacing.map(Math.round)}`);
    assert.ok(r.puffs > 0, "landing puffs");
  }, { mode: "inner", cfg: XMAS, timeout: 60000 });

  h.test("the show animates only transform and opacity", async (p) => {
    const props = await p.evaluate(async () => {
      const seen = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 14000 && !(seen.has("sleigh") && seen.size > 2)) {
        for (const a of document.getAnimations()) {
          const t = a.effect && a.effect.target;
          if (!t || !t.closest || !t.closest("#skyfolk-show,#skyfolk-decor")) continue;
          for (const k of a.effect.getKeyframes()) for (const key of Object.keys(k)) if (!["offset", "easing", "composite", "computedOffset"].includes(key)) seen.add(key);
        }
        if (T.sleigh()) seen.add("sleigh");
        await T.sleep(50);
      }
      seen.delete("sleigh");
      return [...seen].sort();
    });
    assert.deepEqual(props.filter((k) => k !== "transform" && k !== "opacity"), []);
    assert.ok(props.includes("transform"));
  }, { mode: "window", cfg: XMAS, timeout: 60000 });

  h.test("the stage is fixed, above the caps, below dialogs' top layer, and lets taps through", async (p) => {
    await until(p, () => T.santa(), null, LATER);
    const r = await p.evaluate(() => {
      const st = T.stage(), cs = getComputedStyle(st), s = T.rect(T.santa()), hit = document.elementFromPoint(s.x, s.b - 10);
      return { pos: cs.position, z: cs.zIndex, pe: cs.pointerEvents, through: !(hit && hit.closest && hit.closest("#skyfolk-show")) };
    });
    assert.deepEqual(r, { pos: "fixed", z: "6", pe: "none", through: true });
  }, { mode: "window", cfg: XMAS });
});
