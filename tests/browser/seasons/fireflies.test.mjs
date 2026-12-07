// The fireflies on the mock dashboard: on a clear, mild night with no
// holiday the swarm fades in, fixed to the screen and under the strip, and the
// cat climbs onto a card top; the lamps are slow (no ramp under 2 s, never
// out); the story of a window; the heat, the small hours, cloud, a phone; the
// lights fade out before the window ends and when the weather goes; nothing in
// other weather or on a holiday; without cards the cat sits on the bottom
// edge. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, rhythm } from "../lib/helpers.mjs";

const h = harness();
const PREVIEW = { date: "2026-07-10", condition: "clear-night", phase: "night", band: "mild" };
const NIGHT = { ...only("fireflies"), preview: PREVIEW };
const night = (o, cfg = {}) => ({ ...NIGHT, ...cfg, preview: { ...PREVIEW, ...o } });
const FLIES = '#skyfolk-show [data-sf-actor="firefly"]';
const flies = (p) => p.evaluate((s) => document.querySelectorAll(s).length, FLIES);
const catUp = (p, timeout = 20000) => until(p, () => T.decor("fireflies-cat").length === 1, null, timeout);
// Poll the story in the page (every 50 ms) until stop(state) or ms: the beats
// in order, the cat's frames by beat as drawn (the [data-cat] picture's
// window, in its decoration box or on the bottom edge), whether a visitor
// was in the cat's box during each beat, the fireflies counted, and the
// visitor's lamp: every animation of its two lamp layers (both alike, no
// ramp under 2 s, never under 0.1) and the largest step of its halo's
// opacity between two samples.
const story = (p, stop, ms) => p.evaluate(async ({ stop, ms }) => {
  const done = new Function("s", `return (${stop})(s);`), s = { beats: [], frames: {}, visitor: {}, flies: 0, lampBad: [], lampAnims: 0, haloStep: 0, haloSamples: 0 };
  const seen = new WeakSet();
  let halo = null, last = null;
  const t0 = performance.now();
  const frameNow = () => {
    const cat = T.decor("fireflies-cat")[0] || document.querySelector("#skyfolk-show [data-ff-cat]"), img = cat && cat.querySelector("[data-cat] img");
    const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform);
    return m ? Math.round(-parseFloat(m[1]) / 36) : null;
  };
  const opacityAnims = (e) => e.getAnimations().filter((a) => a.effect.getKeyframes().some((k) => k.opacity != null));
  while (performance.now() - t0 < ms) {
    const r = sfTest.SHOW.run, ff = r && r.ff;
    if (ff && ff.beat) {
      if (s.beats[s.beats.length - 1] !== ff.beat) s.beats.push(ff.beat);
      (s.frames[ff.beat] = s.frames[ff.beat] || []);
      const f = frameNow();
      if (f != null && !s.frames[ff.beat].includes(f)) s.frames[ff.beat].push(f);
      const box = T.decor("fireflies-cat")[0], v = box && box.querySelector("[data-firefly]");
      if (v) {
        s.visitor[ff.beat] = true;
        const layers = [v.firstChild.children[0], v.firstChild.children[2]], an = layers.map(opacityAnims);
        if (an[0].length && !seen.has(an[0][0])) {
          seen.add(an[0][0]);
          s.lampAnims++;
          const [a, b] = [an[0][0], an[1][0]];
          if (!b || JSON.stringify(a.effect.getKeyframes()) !== JSON.stringify(b.effect.getKeyframes()) || a.effect.getComputedTiming().duration !== b.effect.getComputedTiming().duration) s.lampBad.push("halo and lamp differ");
          const kf = a.effect.getKeyframes(), d = a.effect.getComputedTiming().duration;
          for (const k of kf) if (!(+k.opacity >= 0.1)) s.lampBad.push(`opacity ${k.opacity}`);
          for (let i = 1; i < kf.length; i++) if (kf[i].opacity !== kf[i - 1].opacity && (kf[i].computedOffset - kf[i - 1].computedOffset) * d < 1999) s.lampBad.push(`${kf[i - 1].opacity} → ${kf[i].opacity} in ${Math.round((kf[i].computedOffset - kf[i - 1].computedOffset) * d)} ms`);
        }
        const o = +getComputedStyle(layers[0]).opacity;
        if (halo === layers[0] && last != null) { s.haloStep = Math.max(s.haloStep, Math.abs(o - last)); s.haloSamples++; }
        halo = layers[0];
        last = o;
      } else halo = null;
      s.zed = s.zed || !!(box && box.querySelector(".zed"));
      s.flies = Math.max(s.flies, document.querySelectorAll('#skyfolk-show [data-sf-actor="firefly"]').length);
    }
    if (done(s)) break;
    await T.sleep(50);
  }
  return s;
}, { stop: stop.toString(), ms });

describe("fireflies", () => {
  h.test("a clear, mild night on a plain date: 8 fireflies fixed to the screen under the strip; the cat climbs onto a card top", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 8, FLIES, 15000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.pick.id), "fireflies");
    await catUp(p);
    await p.waitForTimeout(2500);
    const r = await p.evaluate((s) => {
      const strip = __rect(wb.shadowRoot.querySelector("ha-card")), all = [...document.querySelectorAll(s)];
      const box = T.decor("fireflies-cat")[0], b = __rect(box), x = b.left + b.width / 2;
      return {
        fixed: all.every((e) => e.hasAttribute("data-sf-fixed")),
        out: all.map((e) => __rect(e)).filter((q) => q.left < 0 || q.right > innerWidth || q.top < strip.bottom + 6 || q.bottom > innerHeight).map((q) => `${q.left},${q.top}`),
        size: [...new Set(all.map((e) => `${e.offsetWidth}×${e.offsetHeight}`))],
        onCard: T.cards().some((c) => Math.abs(c.t + 2 - b.bottom) < 1.5 && x >= c.l && x <= c.r),
        img: !!box.querySelector("[data-cat] img"),
      };
    }, FLIES);
    assert.equal(r.fixed, true, "fixed to the screen");
    assert.deepEqual(r.out, [], "inside the screen, under the strip");
    assert.deepEqual(r.size, ["14×8"]);
    assert.deepEqual([r.onCard, r.img], [true, true], "the cat on a card top (2 px into it)");
  }, { mode: "window", cfg: NIGHT, timeout: 60000 });

  h.test("the light is slow: every lamp ramp at least 2 s, never out, halo and lamp in step; each firefly fades in over 2 s; nothing wider than 40 px but the cat's box", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 8, FLIES, 15000);
    await catUp(p);
    await p.waitForTimeout(800);
    const r = await p.evaluate((s) => {
      const bad = [], fades = [];
      const ramps = (a) => {
        const kf = a.effect.getKeyframes(), d = a.effect.getComputedTiming().duration;
        return kf.slice(1).map((k, i) => [kf[i].opacity, k.opacity, (k.computedOffset - kf[i].computedOffset) * d]).filter(([x, y]) => x !== y);
      };
      const opacityAnims = (e) => e.getAnimations().filter((a) => a.effect.getKeyframes().some((k) => k.opacity != null));
      for (const el of document.querySelectorAll(s)) {
        const layers = [el.firstChild.children[0], el.firstChild.children[2]], an = layers.map(opacityAnims);
        if (an.some((x) => x.length !== 1)) { bad.push(`layers ${an.map((x) => x.length)}`); continue; }
        const [h, l] = an.map((x) => x[0]);
        if (JSON.stringify(h.effect.getKeyframes()) !== JSON.stringify(l.effect.getKeyframes()) || h.effect.getComputedTiming().duration !== l.effect.getComputedTiming().duration) bad.push("halo and lamp differ");
        for (const k of h.effect.getKeyframes()) if (!(+k.opacity >= 0.1)) bad.push(`opacity ${k.opacity}`);
        for (const [a, b, ms] of ramps(h)) if (ms < 1999) bad.push(`${a} → ${b} in ${Math.round(ms)} ms`);
        const fade = opacityAnims(el).find((a) => +a.effect.getKeyframes()[0].opacity === 0);
        fades.push(fade ? fade.effect.getComputedTiming().duration : null);
      }
      const wide = [...T.stage().querySelectorAll("div,img")].filter((e) => !e.closest("[data-sf-actor]") || e.matches("img,[data-sf-actor] > div > div")).map((e) => __rect(e).width).filter((w) => w > 40);
      const box = T.decor("fireflies-cat")[0], inBox = [...box.querySelectorAll("*")].filter((e) => e.localName !== "img" || !e.closest("[data-cat]")).map((e) => __rect(e).width).filter((w) => w > 40);
      return { bad, fades: [...new Set(fades)], wide, inBox, box: __rect(box).width };
    }, FLIES);
    assert.deepEqual(r.bad, []);
    assert.deepEqual(r.fades, [2000], "each fades in over 2 s");
    assert.deepEqual(r.wide, [], "nothing on the stage wider than 40 px");
    assert.deepEqual(r.inBox, [], "nothing in the cat's box wider than 40 px");
    assert.equal(r.box, 96);
  }, { mode: "window", cfg: NIGHT, timeout: 60000 });

  h.test("the story of a window: arrive, watch, swipe, nose; a paw up and cross eyes; a visitor in the cat's box from watch on", async (p) => {
    await catUp(p);
    const s = await story(p, (x) => x.beats.includes("nose") && x.beats[x.beats.length - 1] !== "nose", 115000);
    assert.deepEqual(s.beats.slice(0, 5), ["arrive", "watch", "swipe", "nose", "rest"]);
    assert.ok(s.frames.swipe.includes(5), `a paw up in the swipe: ${s.frames.swipe}`);
    assert.ok(s.frames.nose.includes(2), `cross-eyed in the nose: ${s.frames.nose}`);
    assert.deepEqual([s.visitor.watch, s.visitor.swipe, s.visitor.nose], [true, true, true], "the visitor in the cat's box");
    assert.ok(!s.visitor.arrive, "not before the watch");
    assert.ok(s.lampAnims >= 3, `the visitor's lamp seen: its cycle, the glow on the nose and the cycle again (${s.lampAnims})`);
    assert.deepEqual(s.lampBad, [], "the visitor's lamp is slow, never out, halo and lamp alike");
    assert.ok(s.haloSamples > 100 && s.haloStep <= 0.1, `no jump in the visitor's halo (largest step ${s.haloStep.toFixed(3)} in ${s.haloSamples} samples)`);
  }, { mode: "window", cfg: night({}, { breaks: true, play_minutes: 3 }), timeout: 150000 });

  h.test("a hot night: 10 fireflies; the cat sprawls after it arrives and never swipes", async (p) => {
    await catUp(p);
    const s = await story(p, (x) => x.beats.includes("rest"), 90000);
    assert.equal(s.flies, 10);
    assert.deepEqual(s.beats.slice(0, 4), ["arrive", "watch", "nose", "rest"]);
    const after = s.beats.filter((b) => b !== "arrive").flatMap((b) => s.frames[b]);
    assert.ok(after.length && after.every((f) => f >= 9), `sprawled: ${after}`);
    assert.ok(!Object.values(s.frames).flat().includes(5), "no paw up");
  }, { mode: "window", cfg: night({ band: "hot" }, { breaks: true, play_minutes: 3 }), timeout: 120000 });

  h.test("the small hours: 4 fireflies; the cat goes to sleep; a z rises", async (p) => {
    await catUp(p);
    const s = await story(p, (x) => x.zed && x.beats.includes("sleep"), 60000);
    assert.equal(s.flies, 4);
    assert.ok(Object.values(s.frames).flat().includes(8), "asleep");
    assert.equal(s.zed, true, "a z rises");
  }, { mode: "window", cfg: night({ rising: true }, { breaks: true, play_minutes: 2 }), timeout: 90000 });

  h.test("partly cloudy: 6 fireflies", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 6, FLIES, 15000);
    await p.waitForTimeout(1500);
    assert.equal(await flies(p), 6);
  }, { mode: "window", cfg: night({ condition: "partlycloudy" }) });

  h.test("a phone: 5 fireflies, all inside the screen", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 5, FLIES, 15000);
    await p.waitForTimeout(2500);
    const r = await p.evaluate((s) => [...document.querySelectorAll(s)].map((e) => __rect(e)).filter((q) => q.left < 0 || q.right > innerWidth || q.top < 0 || q.bottom > innerHeight).length, FLIES);
    assert.equal(await flies(p), 5);
    assert.equal(r, 0);
  }, { mode: "window", viewport: PHONE, cfg: NIGHT });

  for (const [what, change] of [["cloud comes", { condition: "cloudy" }], ["dawn", { phase: "dawn" }], ["the night cools", { band: "cool" }]]) {
    h.test(`${what}: every firefly fades out, the cat leaves, then nothing is left`, async (p) => {
      await catUp(p);
      await p.waitForTimeout(3000);
      const r = await p.evaluate(async ({ change, s }) => {
        const all = [...document.querySelectorAll(s)];
        wb.setPreview({ ...wb._preview, ...change });
        const fading = await T.until(() => all.every((e) => !e.isConnected || e.getAnimations().some((a) => { const k = a.effect.getKeyframes(); return k.length === 2 && +k[1].opacity === 0 && a.effect.getComputedTiming().duration === 2000; })), 3000, 50);
        const catGone = !!(await T.until(() => !T.decor("fireflies-cat").length, 6000));
        await T.until(() => !T.stage() && !T.capsEl(), 12000);
        return { n: all.length, fading: !!fading, catGone, stage: !!T.stage(), decor: !!T.capsEl(), run: __count_by("run") };
      }, { change, s: FLIES });
      assert.equal(r.n, 8);
      assert.deepEqual(r, { n: 8, fading: true, catGone: true, stage: false, decor: false, run: 0 });
    }, { mode: "window", cfg: NIGHT, timeout: 60000 });
  }

  h.test("the window ends: every firefly has faded out before the stage goes", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 8, FLIES, 15000);
    const r = await p.evaluate(async (s) => {
      const last = new Map();
      for (;;) {
        if (!T.stage()) break;
        for (const e of document.querySelectorAll(s)) last.set(e, +getComputedStyle(e).opacity);
        await T.sleep(50);
      }
      return [...last.values()];
    }, FLIES);
    assert.equal(r.length, 8);
    assert.ok(r.every((o) => o <= 0.1), `last opacities ${r.map((o) => o.toFixed(2))}`);
  }, { mode: "window", cfg: night({}, { ...rhythm(0.25) }), timeout: 60000 });

  for (const [what, o] of [["a cool clear night", { band: "cool" }], ["a windy mild night", { condition: "windy" }], ["a clear mild dusk", { phase: "dusk" }]]) {
    h.test(`not in other weather: ${what}`, async (p) => {
      await until(p, () => sfTest.SHOW.seen !== null, null, 15000);
      await p.waitForTimeout(3000);
      assert.deepEqual(await p.evaluate((s) => ({ stage: !!T.stage(), flies: document.querySelectorAll(s).length, run: !!sfTest.SHOW.run }), FLIES), { stage: false, flies: 0, run: false });
    }, { mode: "window", cfg: night(o) });
  }

  h.test("not while a holiday is on: on Sânziene's night Sânziene plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.pick.id), "sanziene-ro");
    assert.equal(await p.evaluate(() => T.decor("fireflies-cat").length), 0);
  }, { mode: "window", cfg: { ...only("fireflies", "sanziene-ro"), preview: { ...PREVIEW, date: "2027-06-24" } } });

  h.test("no cards: the swarm plays; the cat sits on the bottom edge, fixed to the screen, and stays through a scroll", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 8, FLIES, 15000);
    await until(p, () => document.querySelector("#skyfolk-show [data-ff-cat]"), null, 10000);
    await p.waitForTimeout(1000);
    const r = await p.evaluate(async () => {
      const cat = document.querySelector("#skyfolk-show [data-ff-cat]"), b0 = Math.round(__rect(cat).bottom);
      window.dispatchEvent(new Event("scroll"));
      await T.sleep(600);
      return { fixed: cat.hasAttribute("data-sf-fixed"), actor: cat.hasAttribute("data-sf-actor"), b0, vh: innerHeight, same: cat.isConnected && +getComputedStyle(cat).opacity > 0.9, decor: T.decor("fireflies-cat").length };
    });
    assert.deepEqual(r, { fixed: true, actor: false, b0: r.vh, vh: r.vh, same: true, decor: 0 });
  }, { mode: "window", cfg: NIGHT, query: { tiles: "0" } });

  h.test("no cards, the window ends: the cat on the bottom edge climbs down before the stage goes, and the fireflies fade", async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show [data-ff-cat]"), null, 15000);
    const r = await p.evaluate(async () => {
      let climbed = false, gone = false, flies = 0;
      while (T.stage()) {
        const cat = document.querySelector("#skyfolk-show [data-ff-cat]");
        if (cat) climbed = climbed || cat.querySelector("[data-climb]").getAnimations().some((a) => /translateY\(32px\)/.test(a.effect.getKeyframes().pop().transform || ""));
        else gone = true;
        flies = Math.max(flies, [...document.querySelectorAll('#skyfolk-show [data-sf-actor="firefly"]')].filter((e) => +getComputedStyle(e).opacity > 0.1).length);
        if (!document.querySelector('#skyfolk-show [data-sf-actor="firefly"]') && gone) break;
        await T.sleep(50);
      }
      await T.until(() => !T.stage(), 8000);
      return { climbed, gone, stage: !!T.stage(), flies };
    });
    assert.deepEqual(r, { climbed: true, gone: true, stage: false, flies: r.flies });
    assert.ok(r.flies > 0);
  }, { mode: "window", cfg: night({}, { ...rhythm(0.25) }), query: { tiles: "0" }, timeout: 60000 });

  h.test("the screen changes size: the fireflies keep clear of the strip where it is now (the band is measured again)", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 8, FLIES, 15000);
    await p.waitForTimeout(2500);
    await p.setViewportSize({ width: 1280, height: 420 });
    const r = await p.evaluate(async (s) => {
      const under = () => __rect(wb.shadowRoot.querySelector("ha-card")).bottom;
      const over = () => [...document.querySelectorAll(s)].filter((e) => +getComputedStyle(e).opacity > 0.02 && __rect(e).top < under() + 6).length;
      const before = over();
      const ok = await T.until(() => over() === 0 && document.querySelectorAll(s).length > 0, 12000, 100);
      return { before, ok: !!ok, n: document.querySelectorAll(s).length };
    }, FLIES);
    assert.equal(r.ok, true, "none over the strip after the swarm looks again");
  }, { mode: "window", cfg: night({}, { breaks: true, play_minutes: 3 }), timeout: 60000 });
});
