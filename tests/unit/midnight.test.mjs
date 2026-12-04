// The midnight helper family (src/helpers/midnight.js): the clock's frames
// and colours, the clock on one card (made once per window, its hands, its
// strike), the confetti's pieces (seeded, in the show's colours) and the
// swept part that stays swept through redraws, the paper popper held under
// the keep-clear line, and the beat around midnight (the evening of the eve
// is "before", the small hours of the next date "after", nothing in between
// or where no night comes). On a page: tests/browser/midnight.test.mjs. Runs
// on the fixtures build, whose test-only show names the family.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { writeTestBuilds, helperNames, HELPERS_SRC } from "../../dev/build.mjs";

process.env.SF_MODULE = writeTestBuilds().fixtures;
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
    for (const n of ["clockOn", "clockHands", "clockStrike", "confettiOn", "confettiSweep", "popperBurst", "eveBeat"]) {
      assert.ok(NAMES.includes(n), n);
      assert.equal(typeof K[n], "function", n);
    }
    for (const n of NAMES) assert.match(n, /^(MIDNIGHT_|midnight[A-Z]|clock[A-Z]|confetti[A-Z]|popper[A-Z]|eveBeat$)/, `${n}: prefixed, so a show does not shadow it by accident`);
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
  test("its frame by name; its colours the show's (cached by colour, a bad colour falls back)", () => {
    assert.deepEqual(["almost", "midnight", "past", undefined, 1, 9, "x"].map(K.clockFrame), [0, 1, 2, 0, 1, 2, 0]);
    const a = K.clockArt({ bells: "#c0392b" }), b = K.clockArt({ bells: "#c0392b" }), c = K.clockArt({ bells: "#2d5ea8" });
    assert.equal(a, b);
    assert.notEqual(a, c);
    assert.equal(K.clockArt({ bells: "red" }), K.clockArt(), "not #rrggbb: brass");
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
    assert.equal(K.eveBeat(c("day", 0, "dusk", false)), "before");
    assert.equal(K.eveBeat(c("day", 0, "night", false)), "before");
    assert.equal(K.eveBeat(c("day", 0, "night", null)), "before", "an unknown rising counts as the evening");
    assert.equal(K.eveBeat(c("day", 0, "night", true)), null, "the small hours of the eve's own date are the night before");
    for (const ph of ["dawn", "morning", "afternoon"]) assert.equal(K.eveBeat(c("day", 0, ph, true)), null, ph);
    assert.equal(K.eveBeat(c("day", 1, "night", true)), "after");
    assert.equal(K.eveBeat(c("day", 1, "dusk", false)), null, "the next evening");
    assert.equal(K.eveBeat(c("day", 1, "morning", true)), null);
    assert.equal(K.eveBeat(c("day", 2, "night", true)), null);
    assert.equal(K.eveBeat(c("after", 0, "night", true, { daysFromDay: 1 })), null);
    assert.equal(K.eveBeat(null), null);
  });
  test("an eve elsewhere in the window: the last lead-up day (-1), the third main day (2)", () => {
    assert.equal(K.eveBeat(c("lead", 1, "dusk", false), -1), "before");
    assert.equal(K.eveBeat(c("day", 0, "night", true), -1), "after");
    assert.equal(K.eveBeat(c("lead", 2, "dusk", false), -1), null);
    assert.equal(K.eveBeat(c("day", 2, "night", false), 2), "before");
    assert.equal(K.eveBeat(c("day", 3, "night", true), 2), "after");
  });
  test("polar day: no evening and no small hours come, so neither beat plays; polar night: both by the sun's rising", () => {
    for (const ph of ["dawn", "morning", "afternoon"]) for (const i of [0, 1]) assert.equal(K.eveBeat(c("day", i, ph, ph !== "afternoon")), null);
    assert.equal(K.eveBeat(c("day", 0, "night", false)), "before");
    assert.equal(K.eveBeat(c("day", 1, "night", true)), "after");
  });
});
