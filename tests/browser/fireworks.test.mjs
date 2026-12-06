// The fireworks helper family (src/helpers/fireworks.js) on a real page,
// through the test-only show that uses it
// (tests/fixtures/seasons/test-midnight-fireworks.js, the fixtures build):
// while a volley plays, everything of it (the bloom, the sparks and their
// tails, the fog glow, the rocket and its trail, a fizzle's puff) is fixed
// to the screen and under the keep-clear line, at most two rockets or
// bursts are alive, and no burst, rocket or trail is over the watchers; a scroll leaves
// the sky where it is while the card-tied things fade; the weather's rule
// (glows in fog, fizzles in rain, nothing in a storm); nothing is left when
// the window ends; and a screenshot at a burst's peak shows its sparks on a
// white card and on the night sky (not only elements in the DOM).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, decodePng } from "./lib/browser.mjs";
import { SRC } from "./lib/conformance.mjs";
import { LATER, until } from "./lib/helpers.mjs";

const h = harness();
const ID = "test-midnight-fireworks";
const O = { query: { src: SRC }, mode: "inner", timeout: 150000 };
const NIGHT = { condition: "clear-night", phase: "night" };

// In the page: no automatic windows; the weather w; then one window of the
// part (ms long: one sequence with 1); page helpers for the checks below.
const play = (p, part, w, ms = 600000) => p.evaluate(async ([id, part, w, ms]) => {
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  sfTest.SHOW.runMs = () => ms;
  wb.setPreview(w);
  await T.until(T.decorSettled, 30000, 50);
  const s = wb.shadowRoot.querySelector("ha-card");
  // the zone measured independently of the card's own (the strip at the top)
  T.line = () => Math.max(56, __rect(s).bottom);
  T.zoneHits = () => {
    const r = __rect(s);
    return sfTest.zoneHits(sfTest.showRects(__rect), { bottom: T.line(), under: Infinity, strip: { left: r.left, top: r.top, right: r.right, bottom: r.bottom } }, innerWidth).map((x) => `${x.why}:${x.kind}:${x.name}`);
  };
  T.fw = () => [...document.querySelectorAll("#skyfolk-show [data-fw]")];
  // the dashboard's tiles (not the card's own strip), with their elements and bottoms
  T.tiles = () => {
    const out = [], walk = (root) => { for (const n of root.querySelectorAll("*")) { if (n.localName === "ha-card" && !/^skyfolk/.test((n.getRootNode().host || {}).localName || "")) out.push(n); if (n.shadowRoot) walk(n.shadowRoot); } };
    walk(document);
    return out.map((el) => { const r = __rect(el); return { el, l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width }; }).filter((k) => k.w >= 80);
  };
  // One sample: the kinds on view, the burst ids alive, every offence.
  T.sample = (seen) => {
    const bad = [], ids = new Set(), boxes = T.decor("tmf-watchers").map((b) => __rect(b.querySelector("img") || b));
    for (const e of T.fw()) {
      const r = __rect(e), op = +getComputedStyle(e).opacity;
      if (op < 0.02 || !r.width) continue;
      seen.kinds.add(e.dataset.fw);
      ids.add(e.dataset.fwId);
      if (!("sfFixed" in e.dataset)) bad.push(`${e.dataset.fw}: not fixed`);
      if (r.top < T.line() + 2 - 0.5) bad.push(`${e.dataset.fw} at ${Math.round(r.top)}, the line ${T.line()}`);
      if (/^(bloom|spark|tail|glow|rocket|trail)$/.test(e.dataset.fw)) for (const q of boxes) if (r.right > q.left && r.left < q.right && r.bottom > q.top && r.top < q.bottom) bad.push(`${e.dataset.fw} over the watchers`);
    }
    seen.alive = Math.max(seen.alive, ids.size, sfTest.SHOW.run ? sfTest.SHOW.run.fwAlive || 0 : 0);
    bad.push(...T.zoneHits());
    return bad;
  };
  T.done = false;
  wb.playSeasonal(`${id}:${part}`).then(() => { T.done = true; });
}, [ID, part, w, ms]);
// Sample every 100 ms until the sequence ends (or ms): { kinds, alive, bad }.
const watch = (p, ms) => p.evaluate(async (ms) => {
  const seen = { kinds: new Set(), alive: 0 }, bad = [], t0 = performance.now();
  while (performance.now() - t0 < ms && !T.done) { bad.push(...T.sample(seen)); await T.sleep(100); }
  return { kinds: [...seen.kinds].sort(), alive: seen.alive, bad: [...new Set(bad)] };
}, ms);
// One screenshot of rect r → count(ok): its pixels that pass ok([r, g, b]).
async function shot(p, r) {
  const img = decodePng(await p.screenshot({ clip: { x: Math.max(0, r.left), y: Math.max(0, r.top), width: Math.ceil(r.width), height: Math.ceil(r.height) } }));
  return (ok) => { let n = 0; for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) if (ok(img.px(x, y))) n++; return n; };
}
const pixels = async (p, r, ok) => (await shot(p, r))(ok);
const near = (c, d = 40) => ([r, g, b]) => Math.abs(r - c[0]) + Math.abs(g - c[1]) + Math.abs(b - c[2]) < d;
const PINK = [0xff, 0x7a, 0xa8], GREEN = [0x6f, 0xdc, 0x9a];
const rimDark = ([r, g, b]) => r + g + b < 3 * 150;
// A burst of the family's at (x, y) in the window playing now; resolves
// inside its peak (the ring is open and full from 400 to 900 ms: the shot
// is taken at about 650).
const burstAt = (p, x, y) => p.evaluate(async ([x, y]) => {
  sfTest.TOOLKIT.fwBurst(sfTest.SHOW.run, x, y, { colours: ["#ff7aa8", "#6fdc9a"], r: 50, sparks: 20 });
  await T.sleep(650);
}, [x, y]);

describe("fireworks", () => {
  h.test("a volley at night: the bloom, sparks, tails, rocket and trail all fixed to the screen and under the strip; at most two alive; never over the watchers", async (p) => {
    await play(p, "day:0", NIGHT, 1);
    await until(p, () => T.decor("tmf-watchers").length === 1, null, LATER);
    const r = await watch(p, 60000);
    assert.deepEqual(r.bad, [], "no offence while it played");
    for (const k of ["bloom", "spark", "tail", "rocket", "trail"]) assert.ok(r.kinds.includes(k), `${k} seen (${r.kinds})`);
    assert.ok(r.alive >= 1 && r.alive <= 2, `${r.alive} alive at most`);
    // the window ends: nothing of the family is left
    await until(p, () => T.done, null, 60000);
    const left = await p.evaluate(async () => {
      await T.until(() => !T.fw().length && !T.stage(), 10000);
      return { fw: T.fw().length, stage: !!T.stage(), run: __count_by("run"), alive: sfTest.SHOW.run ? sfTest.SHOW.run.fwAlive : 0 };
    });
    assert.deepEqual(left, { fw: 0, stage: false, run: 0, alive: 0 });
  }, O);

  h.test("the weather's rule: soft glows in fog (no sparks), every third rocket fizzles in rain (a grey puff), nothing in a storm; always clear of the strip", async (p) => {
    await play(p, "day:0", { condition: "fog", phase: "night" }, 1);
    const fog = await watch(p, 60000);
    assert.deepEqual(fog.bad, []);
    assert.ok(fog.kinds.includes("glow") && !fog.kinds.includes("spark") && !fog.kinds.includes("bloom"), `${fog.kinds}`);
    await until(p, () => T.done, null, 60000);
    await play(p, "day:0", { condition: "rainy", phase: "night" }, 1);
    const rain = await watch(p, 60000);
    assert.deepEqual(rain.bad, []);
    assert.ok(rain.kinds.includes("puff") && rain.kinds.includes("spark"), `${rain.kinds}`);
    await until(p, () => T.done, null, 60000);
    await play(p, "day:0", { condition: "lightning-rainy", phase: "night" }, 1);
    await until(p, () => T.decor("clock").length === 1, null, LATER);
    const storm = await watch(p, 15000);
    assert.deepEqual(storm.kinds, [], "no fireworks in a storm");
  }, { ...O, timeout: 240000 });

  h.test("a scroll: the sky's fireworks stay where they are on the screen while the card-tied watchers and clock fade", async (p) => {
    await play(p, "day:0", NIGHT);
    await until(p, () => T.fw().some((e) => e.dataset.fw === "spark" && +getComputedStyle(e).opacity > 0.5) && T.capOpacity() > 0.99, null, 60000);
    const r = await p.evaluate(async () => {
      const e = T.fw().find((x) => x.dataset.fw === "spark" && +getComputedStyle(x).opacity > 0.5), at = (x) => __rect(x).top;
      const id = e.dataset.fwId, before = T.fw().filter((x) => x.dataset.fwId === id).map((x) => ({ x, top: at(x) }));
      const t0 = await T.scrollBy(150);
      let low = 1, moved = 0;
      while (performance.now() - t0 < 250) {
        low = Math.min(low, T.capOpacity());
        for (const b of before) if (b.x.isConnected) moved = Math.max(moved, Math.abs(at(b.x) - b.top) - (performance.now() - t0) * 0.12); // its own drift is slow
        await T.sleep(20);
      }
      return { low, moved, fixed: before.every((b) => "sfFixed" in b.x.dataset) };
    });
    assert.ok(r.low < 0.05, `the card-tied things faded (${r.low})`);
    assert.ok(r.moved < 20, `the burst did not scroll with the page (${r.moved} px)`);
    assert.equal(r.fixed, true);
  }, O);

  h.test("the screenshot at a burst's peak: its sparks read on a white card by day and on the night sky", async (p) => {
    await play(p, "lead", { condition: "sunny", phase: "afternoon" });
    await until(p, () => sfTest.SHOW.run && T.capOpacity() > 0.99, null, LATER);
    // a tall white card well under the strip, the burst at its middle
    const c = await p.evaluate(() => T.tiles().filter((k) => k.t > T.line() + 90 && k.w >= 140 && k.b - k.t >= 110 && k.b < innerHeight).sort((a, b) => a.t - b.t)[0]);
    const day = { x: Math.round((c.l + c.r) / 2), y: Math.round((c.t + c.b) / 2) };
    const ground = await pixels(p, { left: day.x + 6, top: day.y - 4, width: 8, height: 8 }, ([r, g, b]) => r > 235 && g > 235 && b > 235);
    assert.ok(ground >= 60, `the card is white there (${ground} of 64)`);
    await burstAt(p, day.x, day.y);
    const clip = { left: day.x - 70, top: day.y - 70, width: 140, height: 140 };
    const at = await shot(p, clip), pd = at(near(PINK)), gd = at(near(GREEN)), rd = at(rimDark);
    assert.ok(pd > 40 && gd > 40, `pink ${pd}, green ${gd} on the white card`);
    assert.ok(rd > 60, `the dark rims (${rd})`);
    // the night sky: a point clear of every card
    await p.evaluate(() => { sfTest.SHOW.stop(); });
    await play(p, "lead", NIGHT);
    await until(p, () => sfTest.SHOW.run, null, LATER);
    // the night sky: every tile hidden for the shot, so that only the sky is behind the burst
    const sky = await p.evaluate(() => { for (const k of T.tiles()) k.el.style.visibility = "hidden"; return { x: Math.round(innerWidth / 2), y: Math.round(T.line() + 200) }; });
    const dark = await pixels(p, { left: sky.x - 4, top: sky.y - 4, width: 8, height: 8 }, ([r, g, b]) => r + g + b < 3 * 170);
    assert.ok(dark >= 60, `the night sky behind it (${dark} of 64 darker pixels)`);
    await burstAt(p, sky.x, sky.y);
    const clip2 = { left: sky.x - 70, top: sky.y - 70, width: 140, height: 140 };
    const night = await shot(p, clip2), pn = night(near(PINK)), gn = night(near(GREEN));
    assert.ok(pn > 40 && gn > 40, `pink ${pn}, green ${gn} on the night sky`);
  }, O);
});
