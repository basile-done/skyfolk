// The midnight helper family (src/helpers/midnight.js): the clock's frames
// and colours, the clock on one card (made once per window, its hands, its
// strike), the confetti's pieces (seeded, in the show's colours) and the
// swept part that stays swept through redraws, confetti falling (slow, in
// a band under the line, card-tied or fixed), the paper popper held under
// the keep-clear line, and the beat around midnight (the evening of the eve
// is "before", the small hours of the next date "after", nothing in between
// or where no night comes). On a page: tests/browser/midnight.test.mjs. Runs
// on the fixtures build, whose test-only show names the family.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { testBuilds, helperNames, HELPERS_SRC } from "../../dev/build.mjs";

process.env.SF_MODULE = testBuilds().fixtures;
const { T } = await import("./env.mjs");
const K = T.TOOLKIT, { DECOR } = T;
const NAMES = helperNames().midnight;

const realCreate = document.createElement;
let painted = 0;
before(() => {
  document.createElement = (t) => (t === "canvas"
    ? { width: 0, height: 0, getContext: () => ({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }), toDataURL: () => `data:image/png;base64,${++painted}` }
    : realCreate(t));
});
after(() => { document.createElement = realCreate; });

// A run that records its decorations and effects, on these cards.
function fakeRun(cards) {
  const run = { owner: {}, specs: [], fxs: [], sleeps: 0, dead: false, stage: realCreate("div") };
  run.stage.appendChild = (el) => { (run.stage.kids = run.stage.kids || []).push(el); return el; };
  run.decorate = (spec) => { const d = Object.assign(spec, { dead: false, boxes: new Map(), data: spec.data || {}, g: { appendChild: (el) => el } }); run.specs.push(d); return d; };
  run.fx = (el, kf, o) => { run.fxs.push({ el, kf, o }); return { finished: Promise.resolve() }; };
  run.sleep = async () => { run.sleeps++; return !run.dead; };
  DECOR.forDecor = () => cards;
  DECOR.redraw = (d) => { for (const box of d.boxes.values()) d.draw(box); };
  return run;
}
const card = (el, top, left, width) => ({ el, top, left, width, l: left, r: left + width, room: 200 });
const CARDS = [card("a", 120, 0, 300), card("b", 120, 320, 300), card("c", 300, 0, 300)];
// A box as DECOR gives one to draw: its element parses the rects it is given.
const boxOf = (d, c, ctx) => {
  const el = {
    set innerHTML(v) { this.html = v; this.rects = [...v.matchAll(/<rect x="(\d+)" y="(-?\d+)" width="(\d+)"/g)].map((m) => ({ a: { x: m[1], width: m[3] }, getAttribute(k) { return this.a[k]; }, style: {} })); },
    get innerHTML() { return this.html; },
    querySelectorAll() { return this.rects || []; },
    style: {},
  };
  const box = { el, card: c, x: c.left + 4, y: c.top - 10, w: c.width - 8, h: d.h, i: 0, ctx, data: d.data };
  d.boxes.set(c.el, box);
  return box;
};
const realRedraw = DECOR.redraw, realForDecor = DECOR.forDecor;
after(() => { DECOR.redraw = realRedraw; DECOR.forDecor = realForDecor; });

describe("midnight: the family", () => {
  test("loaded with the show that names it; its names in the toolkit; every name carries one of the family's prefixes", () => {
    assert.ok(T.LOADER.helpers.get("midnight"), "loaded");
    for (const n of ["clockOn", "clockHands", "clockStrike", "confettiOn", "confettiSweep", "confettiFall", "popperBurst", "midnightBeat"]) {
      assert.ok(NAMES.includes(n), n);
      assert.equal(typeof K[n], "function", n);
    }
    for (const n of NAMES) assert.match(n, /^(MIDNIGHT_|midnight[A-Z]|clock[A-Z]|confetti[A-Z]|popper[A-Z])/, `${n}: prefixed, so a show does not shadow it by accident`);
  });
  test("source rules: no top-level let, no clock reads (the beat comes from the sun: evening, smallHours), everything through the run", () => {
    const src = fs.readFileSync(`${HELPERS_SRC}/midnight.js`, "utf8");
    assert.doesNotMatch(src, /^let\s/m);
    assert.doesNotMatch(src, /\bgetHours\b|\bgetUTCHours\b|new Date\(|Date\.now/);
    assert.doesNotMatch(src, /\.animate\(|setTimeout|setInterval/);
    assert.match(src, /evening\(ctx\)/);
    assert.match(src, /smallHours\(ctx\)/);
  });
});

describe("midnight: the clock", () => {
  test("three frames of 11 × 12: before twelve, twelve, after; only the hands differ, and nothing is a figure (no skin)", () => {
    const f = K.MIDNIGHT_CLOCK;
    assert.equal(f.length, 3);
    for (const g of f) { assert.equal(g.length, 12); assert.ok(g.every((r) => r.length === 11)); assert.ok(g.every((r) => !r.includes("s"))); }
    for (const [a, b] of [[0, 1], [1, 2], [0, 2]]) for (let y = 0; y < 12; y++) if (f[a][y] !== f[b][y]) assert.ok(y >= 3 && y <= 5, `row ${y}`);
    const hand = (g) => [4, 5].map((y) => g[y].slice(1, 10).indexOf("k") + 1);
    assert.ok(hand(f[K.MIDNIGHT_ALMOST])[0] < 5, "before twelve: the hand to the left");
    assert.deepEqual(hand(f[K.MIDNIGHT_TWELVE]), [5, 5], "twelve: straight up");
    assert.ok(hand(f[K.MIDNIGHT_PAST])[0] > 5, "after: to the right");
  });
  test("its frame by name; its colours the show's (cached by colour; a bad colour throws, as everywhere in the family)", async () => {
    assert.deepEqual(["almost", "midnight", "past", undefined, 1, 9, "x"].map(K.clockFrame), [0, 1, 2, 0, 1, 2, 0]);
    const a = K.clockArt({ bells: "#c0392b" }), b = K.clockArt({ bells: "#c0392b" }), c = K.clockArt({ bells: "#2d5ea8" });
    assert.equal(a, b);
    assert.notEqual(a, c);
    assert.throws(() => K.clockArt({ bells: "red" }), /#rrggbb/);
    assert.throws(() => K.clockOn(fakeRun(CARDS), { face: "white" }), /#rrggbb/);
    assert.throws(() => K.confettiOn(fakeRun(CARDS), 1, ["#aa0000", "pink"]), /#rrggbb/);
    assert.throws(() => K.popperBurst(fakeRun(CARDS), 300, 300, ["gold"]), /#rrggbb/);
    assert.throws(() => K.confettiFall(fakeRun(CARDS), ["#aa0000", "x"]), /#rrggbb/);
    await assert.rejects(K.clockStrike(fakeRun(CARDS), null, { sparks: "orange" }), /#rrggbb/);
  });
  test("on a card: made once per window, on the first upper card not avoided (or the one asked for), in a top corner; null without a card", () => {
    let run = fakeRun(CARDS);
    const d = K.clockOn(run, { avoid: ["a"], frame: "almost" });
    assert.equal(d.data.el, "b");
    assert.equal(d.zone, "top-right");
    assert.equal(d.data.frame, K.MIDNIGHT_ALMOST);
    assert.equal(K.clockOn(run, {}), d, "once per window");
    assert.equal(run.specs.length, 1);
    run = fakeRun(CARDS);
    assert.equal(K.clockOn(run, { card: "c", zone: "top-left", frame: "past" }).data.el, "c");
    assert.equal(run.specs[0].zone, "top-left");
    assert.equal(K.clockOn(fakeRun([]), {}), null);
    assert.equal(K.clockOn(fakeRun([card("x", 120, 0, 80)]), { card: "x" }), null, "a card too narrow");
  });
  test("the clock settles in place from its foot, never above its box (a box lowered onto a stand-in card has its top on the keep-clear line)", async () => {
    const run = fakeRun(CARDS), d = K.clockOn(run, {}), box = boxOf(d, CARDS[0], { family: "clear" });
    const n = run.fxs.length;
    d.grow(box);
    const { el, kf } = run.fxs[n];
    assert.equal(el, box.el);
    assert.equal(el.style.transformOrigin, "50% 100%", "from its foot");
    const scaleY = (t) => { const m = t.match(/scale\(([\d.]+)(?:,\s*([\d.]+))?\)/); return !m ? 1 : +(m[2] || m[1]); };
    assert.ok(kf.every((k) => !/translate/.test(k.transform) && scaleY(k.transform) <= 1), `no lift, never taller than its box (${JSON.stringify(kf)})`);
    assert.deepEqual([kf[0].opacity, kf.at(-1).transform], [0, "scale(1,1)"], "fades in, ends at its size");
    await Promise.resolve();
    assert.equal(el.style.transformOrigin, "", "the origin put back once it has settled (the strike turns it round its middle)");
  });
  test("the hands move with a soft dip (not a pop); the strike puts them up and rings three times, each a wobble", async () => {
    const run = fakeRun(CARDS), d = K.clockOn(run, {});
    const box = boxOf(d, CARDS[0], { family: "clear" });
    d.draw(box);
    assert.match(box.el.innerHTML, /data-clock="0"/);
    K.clockHands(run, d, "past");
    assert.match(box.el.innerHTML, /data-clock="2"/);
    assert.deepEqual(run.fxs.pop().kf, [{ opacity: 0.3, offset: 0 }]);
    const n = run.fxs.length;
    K.clockHands(run, d, "past");
    assert.equal(run.fxs.length, n, "nothing when they are there already");
    assert.equal(await K.clockStrike(run, d), true);
    assert.match(box.el.innerHTML, /data-clock="1"/);
    assert.equal(run.fxs.filter((f) => f.el === box.el && /rotate/.test(f.kf[1].transform)).length, 3);
    assert.equal(run.sleeps, 3);
    run.dead = true;
    assert.equal(await K.clockStrike(run, d), false, "the window ended");
  });
  test("the strike's sparks: warm yellow, the show's colour, or none (o.sparks false)", async () => {
    const sparks = async (o) => {
      const run = fakeRun(CARDS), d = K.clockOn(run, {}), box = boxOf(d, CARDS[0], {});
      d.g = { appendChild: (el) => { (d.g.kids = d.g.kids || []).push(el); return el; } };
      d.draw(box);
      await K.clockStrike(run, d, { rings: 1, ...o });
      return (d.g.kids || []).map((p) => p.style.background);
    };
    const warm = await sparks({}), blue = await sparks({ sparks: "#2d5ea8" }), none = await sparks({ sparks: false });
    assert.ok(warm.length === 4 && warm.every((c) => /#ffe27a|255, 226, 122/.test(c)), warm.join());
    assert.ok(blue.length === 4 && blue.every((c) => /#2d5ea8|45, 94, 168/.test(c)), blue.join());
    assert.equal(none.length, 0, "a strike with nothing like fire");
  });
  test("the show's own clock picture (o.sprite) instead of the family's; with fewer frames, the last stands for the rest", () => {
    const sp = { url: "data:image/png;base64,own", w: 30, h: 34, n: 3 }, run = fakeRun(CARDS), d = K.clockOn(run, { sprite: sp, frame: "past" });
    const box = boxOf(d, CARDS[0], {});
    d.draw(box);
    assert.equal(d.w, 30);
    assert.equal(d.h, 34);
    assert.match(box.el.innerHTML, /base64,own/);
    assert.match(box.el.innerHTML, /data-clock="2"/);
    const one = { url: "data:image/png;base64,one", w: 20, h: 20, n: 1 }, r2 = fakeRun(CARDS), d2 = K.clockOn(r2, { sprite: one, frame: "midnight" }), b2 = boxOf(d2, CARDS[0], {});
    d2.draw(b2);
    assert.match(b2.el.innerHTML, /base64,one/);
    assert.doesNotMatch(b2.el.innerHTML, /translateX\(-/, "frame 0 of a one-frame picture");
  });
});

describe("midnight: confetti and the swept part", () => {
  test("the pieces: the same for one seed, in the show's colours, lying on the surface; as many as the density says", () => {
    const cs = ["#aa0000", "#00aa00"], a = K.confettiBits(300, 1, 42, cs);
    assert.deepEqual(K.confettiBits(300, 1, 42, cs), a);
    assert.notDeepEqual(K.confettiBits(300, 1, 43, cs), a);
    assert.ok(a.every((b) => cs.includes(b.c) && b.y <= 0 && b.x >= 0 && b.x + b.w <= 300));
    assert.equal(K.confettiBits(300, 0, 42, cs).length, 0);
    assert.ok(K.confettiBits(300, 0.5, 42, cs).length < a.length);
    assert.equal(K.confettiBits(300, 9, 42, cs).length, K.confettiBits(300, 1.5, 42, cs).length, "at most 1.5");
    const scraps = K.confettiBits(300, 1, 42, cs, { streamers: false });
    assert.equal(scraps.length, Math.round(300 / 7), "no streamers: scraps only");
    assert.ok(K.confettiBits(300, 1, 42).every((b) => K.MIDNIGHT_COLOURS.includes(b.c)), "no colours given: bright paper");
  });
  test("on every card (or up to max, none in avoid), once per window; raised onto the snow", () => {
    const run = fakeRun(CARDS), d = K.confettiOn(run, 1, ["#aa0000"], { avoid: ["b"], max: 1 });
    assert.equal(K.confettiOn(run, 0.2, []), d, "once per window");
    assert.deepEqual(d.pick(CARDS).map((c) => c.el), ["a"]);
    assert.equal(d.zone, "top");
    const dry = boxOf(d, CARDS[0], { family: "clear" });
    d.draw(dry);
    const y = (b) => Math.max(...[...b.el.html.matchAll(/ y="(-?\d+)"/g)].map((m) => +m[1]));
    const low = y(dry);
    const snowy = boxOf(d, CARDS[0], { family: "snow" });
    d.draw(snowy);
    assert.equal(y(snowy), low - 4, "4 px up on the snow");
  });
  test("asked again with another density (a window into the evening): redrawn with it, the swept part still swept", () => {
    const run = fakeRun(CARDS), d = K.confettiOn(run, 1, ["#aa0000", "#0000aa"]), a = boxOf(d, CARDS[0], {});
    d.draw(a);
    const full = a.el.rects.length;
    K.confettiSweep(d, "a", a.x + 40, a.x + 100);
    assert.equal(K.confettiOn(run, 0.35, ["#aa0000"]), d, "the same decoration");
    assert.equal(d.data.density, 0.35);
    assert.ok(a.el.rects.length < full * 0.5, `${a.el.rects.length} of ${full}`);
    assert.ok(a.el.rects.filter((r) => r.style.display === "none").every((r) => +r.a.x + +r.a.width > 40 && +r.a.x < 100));
    const n = run.fxs.length;
    K.confettiOn(run, 0.35, []);
    assert.equal(run.fxs.length, n, "the same density: nothing redrawn");
  });
  test("a sweep hides the pieces in its reach, and they stay gone through redraws; another card is not touched", () => {
    const run = fakeRun(CARDS), d = K.confettiOn(run, 1, ["#aa0000", "#0000aa"]);
    const a = boxOf(d, CARDS[0], {}), b = boxOf(d, CARDS[1], {});
    d.draw(a); d.draw(b);
    const gone = (box) => box.el.rects.filter((r) => r.style.display === "none").length;
    const n = K.confettiSweep(d, "a", a.x + 40, a.x + 100);
    assert.ok(n > 3 && gone(a) === n, `${n} swept`);
    assert.ok(a.el.rects.filter((r) => r.style.display === "none").every((r) => +r.a.x + +r.a.width > 40 && +r.a.x < 100));
    assert.equal(gone(b), 0);
    d.draw(a);
    assert.equal(gone(a), n, "still swept after a redraw");
    const more = K.confettiSweep(d, "a", a.x + 20, a.x + 60);
    assert.ok(more > 0 && gone(a) === n + more, "the swept part grows");
    assert.equal(K.confettiSweep(d, "nowhere", 0, 10), 0);
  });
});

describe("midnight: confetti falling", () => {
  const band = { l: 100, r: 500, top: 120, bottom: 520 };
  test("the plan: slow (MIDNIGHT_FALL_MAX px a second at most), in the band, the show's colours, fading in and out over 400 ms at least, once", () => {
    for (const o of [{}, { n: 999, ms: 1 }, { n: -4, ms: 1e9 }]) {
      const plan = K.confettiFallPlan(band, ["#aa0000", "#00aa00"], o);
      assert.ok(plan.length >= 4 && plan.length <= K.MIDNIGHT_FALL_N, `${plan.length}`);
      for (const s of plan) {
        assert.ok((s.y1 - s.y0) / (s.dur / 1000) <= K.MIDNIGHT_FALL_MAX + 1e-6, `${(s.y1 - s.y0) / (s.dur / 1000)} px/s`);
        assert.ok(s.x >= band.l && s.x <= band.r && s.y0 === band.top && s.y1 === band.bottom);
        assert.ok(["#aa0000", "#00aa00"].includes(s.c) && s.w <= 4 && s.h <= 4);
        assert.deepEqual([s.kf[0].opacity, s.kf[s.kf.length - 1].opacity], [0, 0]);
        assert.ok(s.kf[1].offset * s.dur >= K.MIDNIGHT_RAMP - 1e-6 && (1 - s.kf[3].offset) * s.dur >= K.MIDNIGHT_RAMP - 1e-6);
        for (const k of s.kf) { const [x, y] = /translate\((-?\d+)px,(-?\d+)px\)/.exec(k.transform).slice(1).map(Number); assert.ok(y >= band.top && y <= band.bottom && x >= band.l - 16 && x <= band.r + 16); }
      }
    }
  });
  test("on the stage: held under the keep-clear line however high the band; card-tied, or fixed to the screen when asked (decided once)", async () => {
    let run = fakeRun(CARDS);
    await K.confettiFall(run, ["#aa0000"], { n: 10, band: { l: 0, r: 400, top: -200, bottom: 600 } });
    let kids = run.stage.kids;
    assert.equal(kids.length, 10);
    assert.ok(kids.every((p) => "confettiFall" in p.dataset && !("sfFixed" in p.dataset)));
    const ys = run.fxs.flatMap((f) => f.kf.map((k) => +/translate\(-?\d+px,(-?\d+)px\)/.exec(k.transform)[1]));
    assert.ok(Math.min(...ys) >= T.KEEP.y, `${Math.min(...ys)}, the line ${T.KEEP.y}`);
    assert.ok(run.fxs.every((f) => !f.o.iterations && f.o.duration >= 800));
    run = fakeRun(CARDS);
    await K.confettiFall(run, [], { n: 6, fixed: true });
    kids = run.stage.kids;
    assert.ok(kids.length === 6 && kids.every((p) => "sfFixed" in p.dataset));
    assert.ok(kids.every((p) => K.MIDNIGHT_COLOURS.some((c) => p.style.cssText.includes(c))), "no colours: bright paper");
  });
});

describe("midnight: the paper popper", () => {
  test("paper pieces in the show's colours fly up and fall, card-tied, from under the keep-clear line however high it is asked", async () => {
    const run = fakeRun(CARDS);
    await K.popperBurst(run, 300, 0, ["#aa0000", "#00aa00"], { n: 10, up: 34 });
    const kids = run.stage.kids;
    assert.equal(kids.length, 10);
    assert.ok(kids.every((p) => "popper" in p.dataset && !("sfFixed" in p.dataset)));
    const ys = run.fxs.map((f) => +/translate\(-?[\d.]+px,(-?[\d.]+)px\)/.exec(f.kf[0].transform)[1]);
    assert.ok(ys.every((y) => y - 34 >= T.KEEP.y), `starts ${Math.min(...ys)}, line ${T.KEEP.y}`);
    assert.ok(run.fxs.every((f) => f.kf[f.kf.length - 1].opacity === 0 && !f.o.iterations));
    assert.ok(kids.every((p) => /#aa0000|#00aa00/.test(p.style.cssText)));
  });
});

describe("midnight: the beat around midnight", () => {
  const c = (part, i, phase, rising, o = {}) => ({ part, dayIndex: part === "day" ? i : 0, daysToDay: part === "lead" ? i : 0, phase, rising, ...o });
  test("the eve's evening is before, the next date's small hours after; nothing else", () => {
    assert.equal(K.midnightBeat(c("day", 0, "dusk", false)), "before");
    assert.equal(K.midnightBeat(c("day", 0, "night", false)), "before");
    assert.equal(K.midnightBeat(c("day", 0, "night", null)), "before", "an unknown rising counts as the evening");
    assert.equal(K.midnightBeat(c("day", 0, "night", true)), null, "the small hours of the eve's own date are the night before");
    for (const ph of ["dawn", "morning", "afternoon"]) assert.equal(K.midnightBeat(c("day", 0, ph, true)), null, ph);
    assert.equal(K.midnightBeat(c("day", 1, "night", true)), "after");
    assert.equal(K.midnightBeat(c("day", 1, "dusk", false)), null, "the next evening");
    assert.equal(K.midnightBeat(c("day", 1, "morning", true)), null);
    assert.equal(K.midnightBeat(c("day", 2, "night", true)), null);
    assert.equal(K.midnightBeat(c("after", 0, "night", true, { daysFromDay: 1 })), null);
    assert.equal(K.midnightBeat(null), null);
  });
  test("an eve elsewhere in the window: the last lead-up day (-1), the third main day (2)", () => {
    assert.equal(K.midnightBeat(c("lead", 1, "dusk", false), -1), "before");
    assert.equal(K.midnightBeat(c("day", 0, "night", true), -1), "after");
    assert.equal(K.midnightBeat(c("lead", 2, "dusk", false), -1), null);
    assert.equal(K.midnightBeat(c("day", 2, "night", false), 2), "before");
    assert.equal(K.midnightBeat(c("day", 3, "night", true), 2), "after");
  });
  test("polar day: no evening and no small hours come, so neither beat plays; polar night: both by the sun's rising", () => {
    for (const ph of ["dawn", "morning", "afternoon"]) for (const i of [0, 1]) assert.equal(K.midnightBeat(c("day", i, ph, ph !== "afternoon")), null);
    assert.equal(K.midnightBeat(c("day", 0, "night", false)), "before");
    assert.equal(K.midnightBeat(c("day", 1, "night", true)), "after");
  });
});
