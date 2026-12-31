// Våffeldagen on the mock dashboard: one test per moment of the review links
// (the kitchen's beats, the window in each weather, the narrow card, the boy
// along the bottom of the screen), and a stop in the middle.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vaffeldagen-se";
// The items of the kitchen now: key → { f, sp, x (the box's left) }; a watch
// from before the card starts keeps every state seen, so no moment is missed.
const INIT = () => {
  window.__seen = [];
  setInterval(() => {
    const now = {};
    for (const e of document.querySelectorAll('[data-sf-decor="kitchen"] [data-k]:not([data-gone])')) now[e.dataset.k] = { f: +e.dataset.f, sp: e.dataset.sp, x: parseInt(e.style.left, 10), dim: !!e.style.filter };
    if (Object.keys(now).length) window.__seen.push(now);
    if (window.__seen.length > 3000) window.__seen.shift();
  }, 100);
};
const opts = (wx, extra = {}) => ({ mode: "window", timeout: 120000, init: INIT, cfg: { ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-25", condition: "sunny", temperature: 6, phase: "afternoon", ...wx } }, ...extra });
// Wait for a state the test names (a function of one state, evaluated in the page).
const seen = (p, fn, ms = 90000) => until(p, (src) => { const f = new Function(`return (${src})`)(); return window.__seen.find(f) || false; }, String(fn), ms).then((r) => r.jsonValue());

// The sequence ends (the figures leave, the table stays) and the next one starts.
// The minute's window may be over by then, and this harness opens no second
// one by itself: then it is asked for.
const nextStarts = async (p, ms = 120000) => {
  await p.evaluate(() => { window.__mark = window.__seen.at(-1); });
  await until(p, () => {
    if (!sfTest.SHOW.run) sfTest.SHOW.play();
    const at = window.__seen.indexOf(window.__mark), gone = window.__seen.findIndex((s, i) => i > at && s.table && !s.boy);
    return gone > 0 && window.__seen.slice(gone).some((s) => s.boy);
  }, null, ms);
};

describe(ID, () => {
  h.test("bake: the wait with the boy's ear on the table, then the open iron with a golden waffle and three faces; the stack grows", async (p) => {
    const wait = await seen(p, (s) => s.iron && s.iron.f === 0 && s.steam && s.boy && s.dad && s.gran);
    assert.ok(wait.boy);
    const open = await seen(p, (s) => s.iron && s.iron.f === 3 && s.dad && s.boy && s.gran);
    assert.equal(open.stack.f, 3);
    const out = await seen(p, (s) => s.fork && s["fork-hand"]);
    assert.ok(out["fork-hand"]);
    await seen(p, (s) => s.stack && s.stack.f === 4);
    const gone = await p.evaluate(() => {
      const a = window.__seen.findIndex((s) => s.iron && s.iron.f === 3), z = window.__seen.findIndex((s) => s.stack && s.stack.f === 4);
      return window.__seen.slice(a, z).filter((s) => !s.boy || !s.dad).length;
    });
    assert.equal(gone, 0, "nobody vanishes on the way to the stack");
    assert.equal(await p.evaluate(() => window.__seen.some((s) => s.umbrella)), false);
    await nextStarts(p);
    assert.deepEqual(p.errs, []);
  }, opts({}, { timeout: 200000 }));

  h.test("eat, the second sequence: cream and jam on a waffle, then the cream on the table", async (p) => {
    await seen(p, (s) => s.plate && s.plate.f === 3, 110000);
    await seen(p, (s) => s.blob && s.blob.f === 0 && s.boy);
    await nextStarts(p);
  }, opts({}, { timeout: 240000 }));

  h.test("dawn: the batter, the boy on his stool at the bowl, the whisk held", async (p) => {
    const s = await seen(p, (s) => s.stool && s.boy && s.whisk && s["whisk-hand"] && s.bowl && s.bowl.f === 0);
    assert.ok(Math.abs(s.boy.x - s.bowl.x) < 30, "the boy at the bowl");
    await nextStarts(p);
  }, opts({ phase: "dawn" }, { timeout: 200000 }));

  h.test("dusk: a stack of five", async (p) => {
    await seen(p, (s) => s.stack && s.stack.f === 5 && s.boy && s.gran);
    await nextStarts(p);
  }, opts({ phase: "dusk" }, { timeout: 200000 }));

  h.test("night, the second sequence: the father chewing in the dark, the boy in pyjamas", async (p) => {
    const s = await seen(p, (s) => s.dad && s.dad.dim && s.boy && s.boy.sp.startsWith("boyPj"), 110000);
    assert.ok(s.stack);
    assert.equal(await p.evaluate(() => window.__seen.some((s) => s.boy && s.boy.sp.startsWith("boyPj") && !s.dad)), false, "the father is there all along");
    await seen(p, (s) => s.half0 && s.half1);
    await nextStarts(p);
  }, opts({ phase: "night" }, { timeout: 240000 }));

  h.test("snow: a white roof, the boy points and shows how deep", async (p) => {
    const s = await seen(p, (s) => s.pane && s.flakes);
    assert.equal(s.pane.f % 4, 2, "the snow roof");
    const boy = await p.evaluate(() => sfTest.season("vaffeldagen-se").internals.NAMES.boy);
    await seen(p, `(s) => s.boy && s.boy.f === ${boy.indexOf("point")}`, 110000);
  }, opts({ condition: "snowy", temperature: -1 }));

  h.test("rain: a wet roof and drops, nobody has an umbrella", async (p) => {
    const s = await seen(p, (s) => s.pane && s.wet);
    assert.equal(s.pane.f % 4, 1);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-decor [data-look="umbrella"], #skyfolk-show [data-look="umbrella"]').length), 0);
  }, opts({ condition: "rainy" }));

  h.test("storm: a branch behind the panes", async (p) => {
    await seen(p, (s) => s.branch && s.wet);
  }, opts({ condition: "lightning-rainy" }));

  h.test("frost: a bare roof, frost flowers, no breath", async (p) => {
    const s = await seen(p, (s) => s.frost && s.boy);
    assert.equal(s.pane.f % 4, 0);
    assert.equal(s.boy.sp, "boyCold");
  }, opts({ temperature: -5 }));

  h.test("27 degrees: the window open, the cream leaning, short sleeves", async (p) => {
    await seen(p, (s) => s.casement && s.dad && s.dad.sp === "dadHot");
    await seen(p, (s) => s.cream && s.cream.f === 1, 110000);
    await seen(p, (s) => s.plate && s.plate.f === 5, 110000);
  }, opts({ temperature: 27 }));

  h.test("a 230 px card: the father and the boy, no grandmother, no window", async (p) => {
    const s = await seen(p, (s) => s.dad && s.boy && s.iron && s.stack);
    assert.equal(s.gran, undefined);
    assert.equal(s.pane, undefined);
  }, opts({}, { query: { cols: 2, stack: "0" }, viewport: { width: 500, height: 800 } }));

  h.test("a 230 px card: the father does the grandmother's part to the end", async (p) => {
    await seen(p, (s) => s.blob && s.blob.f === 1, 110000);
    await seen(p, (s) => s.corner && s.dad, 30000);
    assert.deepEqual(p.errs, []);
  }, opts({}, { query: { cols: 2, stack: "0" }, viewport: { width: 500, height: 800 } }));

  h.test("no card wide enough: the boy walks along the bottom with his plate", async (p) => {
    await until(p, () => { const a = document.querySelector('#skyfolk-show [data-sf-actor="walker"]'); if (!a) return false; const r = __rect(a); return r.bottom > innerHeight - 40 && r.right > 0 && r.left < innerWidth; }, null, 60000);
  }, opts({}, { query: { cols: 4, stack: "0" }, viewport: PHONE }));

  h.test("a tab hidden in the middle leaves no error", async (p) => {
    await seen(p, (s) => s.boy);
    await p.evaluate(() => T.hide(true));
    await p.waitForTimeout(2000);
    assert.deepEqual(p.errs, []);
  }, opts({}));
});
