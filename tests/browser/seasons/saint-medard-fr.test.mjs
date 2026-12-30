// La Saint-Médard on the mock dashboard: the look at the sky, the neighbour's
// visit, the chalk strokes, the second look, the night's snail, each weather's
// change, the walk along the bottom, and a scene stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";
import { T } from "../../unit/env.mjs";

const h = harness();
const ID = "saint-medard-fr";
const I = T.season(ID).internals;
const F = I.F, W = I.W;
const cfg = (date, wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${date === D8 ? "day" : `after:${date.slice(-2) - 9}`}`, preview: { date, temperature: 18, condition: "sunny", phase: "morning", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
const D8 = "2027-06-08", D9 = "2027-06-09", D10 = "2027-06-10", D11 = "2027-06-11";
// A recorder, every 50 ms: what is on screen, as one state per sample.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (box) => { const img = box && box.querySelector("img"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / box.offsetWidth) : -1; };
    const seen = (a) => !!a && +getComputedStyle(a).opacity > 0.5;
    const actor = (n) => { const a = root.querySelector(`[data-sf-actor="${n}"]`); return seen(a) ? a : null; };
    const man = actor("watcher"), woman = actor("neighbour"), snail = actor("snail");
    const part = (k) => document.querySelector(`[data-sf-decor="sm-house"] [data-k="${k}"]`);
    const shown = (k) => !!part(k) && part(k).style.display !== "none";
    const at = (a) => (a ? Math.round(a.getBoundingClientRect().left + a.offsetWidth / 2) : null);
    window.__rec.push({
      m: man ? frame(man) : -1, w: woman ? frame(woman) : -1, mx: at(man), wx: at(woman), my: man ? Math.round(man.getBoundingClientRect().bottom) : null,
      snail: snail ? frame(snail) : -1, sy: snail ? Math.round(snail.getBoundingClientRect().top) : null,
      tally: part("tally") ? frame(part("tally")) : -1, umb: shown("umb"), coat: shown("coat"), door: part("door") ? frame(part("door")) : -1,
      house: part("house") ? frame(part("house")) : -1,
      drops: root.querySelectorAll('[data-fall="drop"]').length, flakes: root.querySelectorAll('[data-fall="flake"]').length,
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 50);
});
const rec = (p) => p.evaluate(() => window.__rec);
const seenPose = (p, who, i, ms = 60000) => until(p, ([who, i]) => window.__rec.some((s) => s[who] === i), [who, i], ms);
const gone = (p, ms = 60000) => until(p, () => { const r = window.__rec, i = r.findIndex((s) => s.m >= 0); return i >= 0 && r.length > i + 20 && r.slice(-10).every((s) => s.m < 0 && s.w < 0); }, null, ms);
const poses = (r, who = "m") => new Set(r.map((s) => s[who]));
const has = (r, ...names) => names.forEach((n) => assert.ok(poses(r).has(F[n]), `the watcher's pose ${n}`));
// The next scene has started: somebody is there again after sample n.
const next = (p, n) => until(p, (n) => window.__rec.slice(n).some((s) => s.m >= 0 || s.snail >= 0), n, 60000);
// The sequence, once through, from a fresh page; then the next one begins.
const play = async (p, last = null) => {
  await install(p);
  if (last) await seenPose(p, "m", F[last]);
  await gone(p);
  const r = await rec(p);
  await next(p, r.length);
  return r;
};
// The next scene, to its end.
const again = async (p, n) => {
  await until(p, (n) => { const r = window.__rec.slice(n), i = r.findIndex((s) => s.m >= 0); return i >= 0 && r.length > i + 20 && r.slice(-10).every((s) => s.m < 0 && s.w < 0); }, n, 60000);
  return (await rec(p)).slice(n);
};
const test = (name, date, wx, fn, more = {}) => h.test(name, fn, { ...view, cfg: cfg(date, wx), ...more });

describe("La Saint-Médard", () => {
  test("8 June, dry: face up, a flat palm, a dance step, the umbrella by the door", D8, {}, async (p) => {
    const r = await play(p, "dance1");
    has(r, "upU", "palmU", "turnU", "backU", "beamU", "dance1", "dance2", "smell");
    assert.ok(!r[0].umb && r.some((s) => s.umb), "it stands by the door after the dance");
    assert.ok(r.every((s) => s.drops === 0 && s.flakes === 0 && s.tally <= 0 && !s.umbrella));
  });
  test("8 June, rain: drops on the palm, the big umbrella, four fingers", D8, { condition: "rainy" }, async (p) => {
    const r = await play(p, "four2");
    has(r, "droopU", "shake1U", "shake2U", "sighU", "half", "open", "four1", "four2");
    assert.ok(r.some((s) => s.drops > 0));
    assert.ok(!poses(r).has(F.dance1) && r.every((s) => !s.umb));
  });
  test("8 June, storm: on the step, the arm held out; no neighbour", D8, { condition: "lightning-rainy", phase: "afternoon" }, async (p) => {
    const r = await play(p, "shake1U");
    const palm = r.filter((s) => s.m === F.palmU), door = r.find((s) => s.m >= 0);
    assert.ok(palm.length && palm.every((s) => s.mx === door.mx && s.door === 2), "he holds it out from the doorway");
    assert.ok(!poses(r).has(F.open) && !poses(r).has(F.two));
    assert.ok(r.every((s) => s.w < 0));
  });
  test("8 June, snow: a flake on the palm, then the reader, eyebrows up", D8, { condition: "snowy", temperature: -2 }, async (p) => {
    const r = await play(p, "browsU");
    has(r, "stareU", "palmUpU", "browsU");
    assert.ok(r.some((s) => s.flakes === 1) && r.some((s) => s.house === I.HOUSE_KEYS.indexOf("snow")));
  });
  test("8 June, fog: the palm held out twice", D8, { condition: "fog" }, async (p) => {
    const r = await play(p, "smell");
    has(r, "wave1U", "wave2U");
    const runs = r.map((s) => s.m === F.palmU || s.m === F.palmUpU).filter((v, i, a) => v && !a[i - 1]).length;
    assert.equal(runs, 2);
  });
  test("8 June, wind: both arms round the umbrella, never stood by the door", D8, { condition: "windy" }, async (p) => {
    const r = await play(p, "hugDance");
    has(r, "hugUp", "hugPalm");
    assert.ok(!poses(r).has(F.shrug));
    assert.ok(r.every((s) => !s.umb) && r.some((s) => s.house === I.HOUSE_KEYS.indexOf("wind")));
  });
  const twice = async (p) => { await install(p); await seenPose(p, "w", W.point, 90000); await until(p, () => window.__rec.slice(-10).every((s) => s.m < 0 && s.w < 0), null, 60000); return rec(p); };
  // afternoon: the second sequence is itself the next scene's start (the preview ends after it)
  test("8 June, afternoon, rain: the second sequence, two under one umbrella", D8, { condition: "rainy", phase: "afternoon" }, async (p) => {
    const r = await twice(p);
    has(r, "two1", "two2", "two3", "twoLaugh");
    const under = r.filter((s) => s.m === F.two2 && s.w >= 0);
    assert.ok(under.length && under.every((s) => s.wx - s.mx >= 24 && s.wx - s.mx <= 40), "shoulder to shoulder");
    assert.ok([W.head1, W.laugh1].every((i) => poses(r, "w").has(i)));
  });
  test("8 June, afternoon, 31 degrees: the umbrella as a sunshade over both", D8, { phase: "afternoon", temperature: 31 }, async (p) => {
    const r = await twice(p);
    assert.ok(r.some((s) => (s.m === F.two || s.m === F.twoUp) && s.w >= 0 && s.wx - s.mx <= 40));
    assert.ok(poses(r, "w").has(W.low1) && !poses(r, "w").has(W.wag1), "close by him the finger wags low");
  });
  test("dusk, dry: he shrugs, she wags a finger", D8, { phase: "dusk" }, async (p) => {
    const r = await twice(p);
    has(r, "shrug");
    assert.ok(poses(r, "w").has(W.wag1) && poses(r, "w").has(W.wag2));
    await next(p, r.length);
  });
  test("9 June: one stroke, drawn by hand; it stays when the scene plays again", D9, {}, async (p) => {
    const r = await play(p, "scratch1");
    has(r, "above", "pocket", "chalk", "draw1", "draw2", "draw3", "scratch2");
    const drawn = r.findIndex((s) => s.tally === 3);
    assert.ok(drawn > 0 && r.slice(0, drawn).some((s) => s.tally === 0) && r.slice(drawn).every((s) => s.tally === 3));
    const two = await again(p, r.length);
    has(two, "trace1", "trace2");
    assert.ok(two.every((s) => s.tally === 3) && !poses(two).has(F.chalk));
  });
  test("10 June, afternoon, rain: two strokes and the brown coat", D10, { phase: "afternoon", condition: "rainy" }, async (p) => {
    const r = await play(p, "nod1");
    has(r, "hook", "coatHold", "coat", "nod1", "nod2");
    has(r, "trace1", "trace2");
    assert.ok(r.every((s) => s.tally === 6 || s.tally < 0) && !poses(r).has(F.chalk));
    const h = r.filter((s) => s.house >= 0), off = h.findIndex((s) => !s.coat), back = h.findIndex((s, i) => i > off && s.coat);
    assert.ok(off > 0 && back > off && h[back].m === F.hook, "the coat goes back in his hands");
  });
  test("11 June, dry: wiped off, a handshake, the umbrella carried in", D11, {}, async (p) => {
    const r = await play(p, "heel");
    has(r, "wipe1", "wipe2", "holdUp", "holdDown", "reachVert", "heel");
    assert.ok(r.some((s) => s.tally === 6) && r.at(-1).tally === 0 && r.some((s) => s.umb) && !r.at(-1).umb);
    const palms = r.filter((s) => s.m === F.palm && s.w === W.palm);
    assert.ok(palms.length && palms.every((s) => s.wx - s.mx >= 56), "side by side, not into each other");
    const two = await again(p, r.length);
    assert.ok(two.every((s) => s.tally <= 0 && !s.umb) && !poses(two).has(F.wipe1), "it starts from its end");
  });
  test("11 June, rain: drops on two palms, crossed strokes, both under it", D11, { condition: "rainy" }, async (p) => {
    const r = await play(p, "twoLaugh");
    assert.ok(r.some((s) => s.drops >= 6) && r.some((s) => s.tally === 10) && r.some((s) => s.m === F.two && s.w >= 0));
    const two = await again(p, r.length);
    has(two, "shrug");
    assert.ok(two.every((s) => s.tally === 10 && !s.umb && s.drops === 0), "crossed once");
  });
  test("11 June, dusk, unplayed: no strokes, no umbrella by the door", D11, { phase: "dusk" }, async (p) => {
    const r = await twice(p);
    assert.ok(r.every((s) => s.tally <= 0 && !s.umb));
    await next(p, r.length);
  });
  test("small hours: a dim window and the snail going up", D8, { phase: "night", rising: true, condition: "clear-night" }, async (p) => {
    await install(p);
    await seenPose(p, "snail", 3);
    await until(p, () => window.__rec.slice(-4).every((s) => s.snail < 0), null, 60000);
    const r = await rec(p), snail = r.filter((s) => s.snail >= 0);
    await next(p, r.length);
    assert.ok(snail[0].sy - snail.at(-1).sy >= 12, "it has crept up");
    assert.ok(r.some((s) => s.house === I.HOUSE_KEYS.indexOf("lit")) && r.every((s) => s.m < 0));
  });
  test("no card wide enough: along the bottom, the palm held out", D8, {}, async (p) => {
    const r = await play(p, "palmU");
    has(r, "upU", "palmU");
    assert.ok(r.every((s) => s.house === -1) && r.some((s) => s.mx > 150) && r.some((s) => s.mx !== null && s.mx < 80));
  }, { query: { cols: "4", stack: "0" } });
  test("stopped halfway: nothing is left and no error", D11, { condition: "rainy" }, async (p) => {
    await install(p);
    await until(p, () => window.__rec.some((s) => s.drops > 0), null, 60000);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor], #skyfolk-show [data-fall]'), null, 20000);
    await p.waitForTimeout(2500);
  });
});
