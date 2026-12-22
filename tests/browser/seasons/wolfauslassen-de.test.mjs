// Wolfauslassen on the mock dashboard: the ringing to the farmhouse, the
// stick up and the silence, the coin, the ringing again; the small hours; a
// phone; no cards; dawn; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "wolfauslassen-de";
const ON = { ...only(ID), shows: { cultures: ["germany"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 4, ...wx } });
const DUSK = { condition: "sunny", phase: "dusk", rising: false };
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("wolfauslassen-de").internals;
  const shown = (e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter(shown);
  window.__marks = () => document.querySelectorAll("#skyfolk-show [data-mark]").length;
  window.__frame = (a) => { const img = a.querySelector("img"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) + 0; };
  window.__house = () => { const b = T.decor("haus")[0]; if (!b) return null; const img = b.querySelector("img[src='" + I.sprites().haus.url + "']"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / I.sprites().haus.w) + 0 : null; };
  // every figure on the screen and the decorations, as boxes: the pairs that overlap
  window.__overlaps = () => {
    const boxes = [...__seen("hirte"), ...__seen("ringers")].map((e) => __rect(e)).concat(T.decor("haus").map((b) => __rect(b)));
    let n = 0;
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2) n++;
    }
    return n;
  };
  // the most farmhouse boxes seen at once while the herdsman is out (a box
  // counts from 15 % opacity, its group's fade included)
  const op = (e) => { let o = 1; for (let x = e; x && x !== document.body; x = x.parentElement) o *= +getComputedStyle(x).opacity; return o; };
  window.__houses = 0;
  setInterval(() => { if (__seen("hirte").length) window.__houses = Math.max(window.__houses, T.decor("haus").filter((b) => op(b) > 0.15).length); }, 50);
});
// the silence: the stick up (frame 6), the herdsman speaking (8) or reaching for the coin (9)
const silent = () => { const a = __seen("hirte")[0]; return !!a && [6, 8, 9].includes(__frame(a)); };
// the walk frames (0-3) of the pairs walking now, sampled every 90 ms for a second
const walkSteps = (p) => p.evaluate(async () => {
  const out = [];
  for (let i = 0; i < 12; i++) { out.push(__seen("ringers").map(__frame).filter((f) => f <= 3)); await new Promise((r) => setTimeout(r, 90)); }
  return out;
});

describe("Wolfauslassen", () => {
  h.test("dusk: they ring to the farmhouse, the pairs walking in step; at the raised stick the marks go and the bells hang still; the coin; then the ringing again", async (p) => {
    await install(p);
    await until(p, () => __seen("hirte").length === 1 && __seen("ringers").length >= 2 && __marks() > 0, null, 20000);
    await until(p, () => __seen("ringers").filter((a) => __frame(a) <= 3).length >= 2, null, 20000);
    const steps = await walkSteps(p);
    assert.ok(steps.some((s) => s.length >= 2), `never two pairs walking: ${JSON.stringify(steps)}`);
    assert.ok(steps.every((s) => s.every((f) => f === s[0])), `walking pairs on different frames: ${JSON.stringify(steps)}`);
    await until(p, silent, null, 30000);
    // sampled through the whole silence until the stick comes down: no
    // marks, the bells hanging, nobody on the house or on another (the
    // first 250 ms are the marks' fade)
    const quiet = await p.evaluate(async () => {
      const out = [], t0 = performance.now();
      for (;;) {
        const a = __seen("hirte")[0];
        if (!a || ![6, 8, 9].includes(__frame(a)) || performance.now() - t0 > 20000) break;
        if (performance.now() - t0 > 250) out.push({ house: __house(), marks: __marks(), frames: __seen("ringers").map(__frame), over: __overlaps() });
        await new Promise((r) => setTimeout(r, 100));
      }
      return { ms: performance.now() - t0, out };
    });
    assert.ok(quiet.ms > 1500, `the silence lasted ${quiet.ms} ms`);
    for (const s of quiet.out) {
      assert.equal(s.marks, 0);
      assert.ok(s.frames.length >= 2 && s.frames.every((f) => f === 7), JSON.stringify(s.frames));
      assert.equal(s.over, 0, "nobody on the house or on another");
    }
    assert.ok(quiet.out.some((s) => s.house === 4), "the coin at the door in the silence");
    await until(p, () => __marks() > 0 && __seen("ringers").some((a) => __frame(a) !== 7), null, 15000);
  }, { mode: "window", cfg: cfg(DUSK), timeout: 90000 });

  h.test("only the farmhouse the scene uses is ever drawn: never two at once, over two sequences", async (p) => {
    await install(p);
    await until(p, () => __seen("hirte").length === 1, null, 20000);
    await until(p, () => !__seen("hirte").length, null, 40000);
    await until(p, () => __seen("hirte").length === 1, null, 20000);
    await until(p, silent, null, 30000);
    assert.equal(await p.evaluate(() => window.__houses), 1);
  }, { mode: "window", cfg: cfg(DUSK), timeout: 120000 });

  h.test("the small hours: the dark house, the bells standing beside it, the herdsman alone, no ringing", async (p) => {
    await install(p);
    await until(p, () => __house() === 0 && !!T.decor("haus")[0].querySelector("[data-bells]") && __seen("hirte").length === 1, null, 20000);
    // sampled until the herdsman has gone again: never a ringer or a mark
    const seen = await p.evaluate(async () => {
      const out = new Set(), t0 = performance.now();
      while (__seen("hirte").length && performance.now() - t0 < 30000) {
        out.add(JSON.stringify([__seen("ringers").length, __marks(), __overlaps()]));
        await new Promise((r) => setTimeout(r, 100));
      }
      return [...out];
    });
    assert.deepEqual(seen, ["[0,0,0]"]);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("a phone: the herdsman and at least one pair beside the house, apart", async (p) => {
    await install(p);
    await until(p, silent, null, 40000);
    const s = await p.evaluate(() => [__seen("ringers").length, __overlaps()]);
    assert.ok(s[0] >= 1 && s[0] <= 2, `${s[0]}`);
    assert.equal(s[1], 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg(DUSK), timeout: 90000 });

  h.test("no cards: along the bottom of the screen, apart from each other, no decorations", async (p) => {
    await install(p);
    await until(p, silent, null, 40000);
    const s = await p.evaluate(() => [__seen("ringers").length, T.decor("haus").length, __overlaps(), __seen("hirte").every((a) => __rect(a).bottom > innerHeight - 20)]);
    assert.ok(s[0] >= 2, `${s[0]}`);
    assert.deepEqual(s.slice(1), [0, 0, true]);
    // at the end of the sequence the house fades out, never cut
    await p.evaluate(() => { window.__mid = false; });
    await until(p, () => {
      const e = document.querySelector("#skyfolk-show [data-haus]"), o = e ? +getComputedStyle(e).opacity : 0;
      if (o > 0.05 && o < 0.95) window.__mid = true;
      return !e;
    }, null, 30000);
    assert.equal(await p.evaluate(() => window.__mid), true, "the house went without fading");
  }, { mode: "window", cfg: cfg(DUSK), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on 10 November, switched on, at night: the round plays", async (p) => {
    await install(p);
    await until(p, () => __seen("hirte").length === 1 && __seen("ringers").length >= 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-11-10", condition: "cloudy", phase: "night", rising: false } }, timeout: 60000 });

  h.test("on 10 November in the morning nothing of it plays", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        if (document.querySelector('#skyfolk-show [data-sf-actor="hirte"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-11-10", condition: "cloudy", phase: "morning", rising: true } }, timeout: 60000 });
});
