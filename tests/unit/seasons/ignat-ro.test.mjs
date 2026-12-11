// Ignat: the dates (lead-up 18–19 Dec, the day 20 Dec, afterglow 21–22 Dec),
// which beat of the story plays when, the weather choices, the card choices
// and the sprite data.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("ignat-ro");
const I = S.internals;
// Ignat alone: other holidays (Christmas's lead-up cuts the afterglow in
// practice) must not change these tests; the overlaps are the conformance suite's.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Ignat on the calendar", () => {
  test("lead-up 18–19 Dec, the day 20 Dec, afterglow 21–22 Dec", () => {
    assert.equal(beat(2026, 12, 17), null);
    assert.deepEqual(beat(2026, 12, 18), ["ignat-ro", "lead", 0]);
    assert.deepEqual(beat(2026, 12, 19), ["ignat-ro", "lead", 1]);
    assert.deepEqual(beat(2026, 12, 20), ["ignat-ro", "day", 0]);
    assert.deepEqual(beat(2026, 12, 21), ["ignat-ro", "after", 0]);
    assert.deepEqual(beat(2026, 12, 22), ["ignat-ro", "after", 1]);
    assert.equal(beat(2026, 12, 23), null);
  });
  test("every year the same (2026–2045)", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.deepEqual(beat(y, 12, 20), ["ignat-ro", "day", 0], `${y}`);
      assert.equal(beat(y, 12, 17), null, `${y}`);
      assert.equal(beat(y, 12, 23), null, `${y}`);
    }
  });
  test("countdown and count-up; seasonal_preview picks each beat", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-07-01" } })); return [b.part, b.dayIndex, b.daysToDay, b.daysFromDay]; };
    assert.deepEqual(pick("ignat-ro:lead"), ["lead", 0, 2, 0]);
    assert.deepEqual(pick("ignat-ro:lead:1"), ["lead", 1, 1, 0]);
    assert.deepEqual(pick("ignat-ro:day"), ["day", 0, 0, 0]);
    assert.deepEqual(pick("ignat-ro:after"), ["after", 0, 0, 1]);
    assert.deepEqual(pick("ignat-ro:after:1"), ["after", 1, 0, 2]);
  });
  test("snow caps in snow only", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    for (const f of ["clear", "rain", "fog", "cloudy"]) assert.equal(S.caps({ family: f }), false, f);
  });
});

describe("Ignat: the story's beats", () => {
  test("lead-up: the dream two days before, the wake-up and packing on the eve", () => {
    assert.equal(I.eveBeat({ daysToDay: 2 }), "dream");
    assert.equal(I.eveBeat({ daysToDay: 1 }), "wake");
  });
  test("the sleeping pig dresses for the weather", () => {
    assert.equal(I.napKind({ family: "clear", band: "cool" }), "nap");
    assert.equal(I.napKind({ family: "snow", band: "freezing" }), "napSnow", "snow on his back beats the blanket");
    assert.equal(I.napKind({ family: "clear", band: "freezing" }), "napBlanket");
    assert.equal(I.napKind({ family: "clear", band: "hot" }), "napShades");
    assert.equal(I.napKind({ family: "snow", band: "cold" }, true), "napPacked", "once packed, the bundle is by his side");
  });
  test("the day: the four tricks take turns; fog is the tiptoe gag; on ice the farmer slips every other pass", () => {
    const cool = { family: "clear", band: "cool" };
    assert.deepEqual([1, 2, 3, 4, 5].map((p) => I.trickFor(p, cool)), ["slip", "wrong", "leap", "tired", "slip"]);
    for (let p = 1; p <= 6; p++) assert.equal(I.trickFor(p, { family: "fog", band: "freezing" }), "fog");
    const ice = { family: "clear", band: "freezing" };
    assert.deepEqual([1, 2, 3].map((p) => I.trickFor(p, ice)), ["slip", "wrong", "slip"]);
  });
  test("the victory lap is a headline moment: there and back, 8–12 s in all, the way back higher or livelier", () => {
    for (const kind of ["sled", "skate", "leaf", "lantern", "shades", "plain"]) for (const d of [1, -1]) {
      const legs = I.lapLegs(kind, d);
      assert.equal(legs.length, 2, kind);
      assert.deepEqual(legs.map((l) => l.dir), [d, -d], `${kind}: there and back`);
      const total = legs.reduce((a, l) => a + l.ms, 0) + I.LAP_GAP * (legs.length - 1);
      assert.ok(total >= 8000 && total <= 12000, `${kind}: ${total} ms`);
      for (const l of legs) for (let t = 0; t <= 1; t += 0.05) { const y = l.yv(t); assert.ok(y > 15 && y < 80, `${kind} at ${t}: ${y} vh`); }
      const swing = (l) => { const ys = Array.from({ length: 41 }, (_, k) => l.yv(k / 40)); return Math.max(...ys) - Math.min(...ys); };
      if (kind !== "sled") assert.ok(swing(legs[1]) > swing(legs[0]), `${kind}: the lap of honour moves more`);
    }
  });
  test("the victory lap: sled in snow, skates on ice, leaf in rain, lantern after dark, shades in the heat", () => {
    const lap = (family, band, phase = "afternoon") => I.lapKind({ family, band, phase });
    assert.equal(lap("snow", "freezing", "night"), "sled");
    assert.equal(lap("clear", "freezing", "night"), "skate");
    assert.equal(lap("rain", "cool", "night"), "leaf");
    assert.equal(lap("storm", "mild"), "leaf");
    assert.equal(lap("clear", "cool", "night"), "lantern");
    assert.equal(lap("cloudy", "cold", "dusk"), "lantern");
    assert.equal(lap("clear", "hot"), "shades");
    assert.equal(lap("partly", "mild"), "plain");
    assert.equal(lap("fog", "cool"), "plain");
  });
  test("afterglow: an apple the first day; corn from the farmer, as friends, the second", () => {
    assert.deepEqual([I.afterFood({ daysFromDay: 1 }), I.friends({ daysFromDay: 1 })], ["apple", false]);
    assert.deepEqual([I.afterFood({ daysFromDay: 2 }), I.friends({ daysFromDay: 2 })], ["corn", true]);
  });
});

describe("Ignat: cards", () => {
  const c = (left, top, width, el = {}) => ({ left, top, width, el, l: left, r: left + width });
  test("wrongCard: the nearest card off the route, within a jump", () => {
    const on = c(0, 200, 200), next = c(220, 200, 200), off = c(220, 330, 200), far = c(900, 700, 200);
    for (const k of [on, next, off, far]) k.top = k.top || 0;
    const legs = [{ c: on, x0: 26, x1: 174, y: 200 }, { c: next, x0: 246, x1: 394, y: 200 }];
    const w = I.wrongCard([on, next, off, far], legs, { x: 174, y: 200, d: 1 });
    assert.equal(w.c, off);
    assert.equal(w.y, 330);
    assert.ok(w.x0 >= off.l + 26 && w.x0 <= off.r - 26);
    assert.equal(I.wrongCard([on, next, far], legs, { x: 174, y: 200, d: 1 }), null);
  });
});

describe("Ignat: sprites", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length, frames.length];
  test("the pig (with his bundle) 18 × 17, the farmer 15 × 19: same scale as Santa", () => {
    assert.deepEqual(size(I.PIG_RUN), [18, 17, 6]);
    assert.deepEqual(size(I.PIG), [18, 13, 6]);
    assert.deepEqual(size(I.FARMER), [15, 19, 10]);
    assert.deepEqual(size(I.FARMER_LAMP), [15, 19, 10], "the lantern farmer has the same frame layout");
    assert.deepEqual(I.F, { walk: 4, jump: 4, slip: 5, tired: 6, shrug: 7, feed: 8, stand: 9 });
  });
  test("passing frames ride 1 px higher (walk 2 and 4)", () => {
    for (const fs of [I.PIG, I.FARMER]) {
      const empty = (f) => !/[^.]/.test(f[0]);
      assert.deepEqual(fs.slice(0, 4).map(empty), [true, false, true, false]);
    }
  });
  test("the dream shows a rope and a running piglet, nothing sharp: no steel colours", () => {
    for (const f of I.DREAM) {
      const s = f.join("");
      assert.ok(s.includes("b") && s.includes("p"), "rope and piglet");
      assert.doesNotMatch(s, /[gvzu]/, "no grey or blue-steel pixels");
    }
  });
  test("the farmer in the dream is a soft light shape, not a dark silhouette", () => {
    const lum = (hex) => { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
    const pal = I.ART.dream.pal;
    for (const f of I.DREAM) {
      const left = f.map((row) => row.slice(0, 13)).join(""); // the farmer's half (the piglet keeps its dark eye)
      assert.doesNotMatch(left, /k/, "no near-black pixels in the farmer");
      assert.ok(left.includes("c"), "the farmer is drawn");
    }
    const ratio = (lum(pal.n) + 0.05) / (lum(pal.c) + 0.05);
    assert.ok(ratio > 1.5 && ratio < 3, `seen on the white cloud, but soft (contrast ${ratio.toFixed(2)})`);
  });
  test("every sprite uses the season's palette and has same-size frames", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const ok = new Set([".", ...Object.keys(d.pal)]), [w, h] = size(d.frames);
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const row of f) { assert.equal(row.length, w, name); for (const ch of row) assert.ok(ok.has(ch), `${name}: ${ch}`); }
      }
    }
  });
});
