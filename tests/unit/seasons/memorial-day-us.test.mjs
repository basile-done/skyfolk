// Memorial Day (United States): the one day on the calendar, what each phase
// plays, where the pole's flag stands as the date goes on (half-staff before
// noon, the top from noon, never dropped again), and the sprite rules (the
// flag is independence-day-us's, never on the ground; nothing on a stone).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "memorial-day-us";
const S = T.season(ID);
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const ctx = (phase, o = {}) => ({ phase, noon: false, rising: phase === "dawn" || phase === "morning", part: "day", dayIndex: 0, family: "clear", band: "mild", ...o });

describe("Memorial Day on the calendar: the last Monday in May, one day", () => {
  test("the research's sample dates 2027–2031; nothing the day before or after", () => {
    for (const [y, d] of [[2027, 31], [2028, 29], [2029, 28], [2030, 27], [2031, 26]]) {
      assert.deepEqual(beat(y, 5, d), [ID, "day", 0], `${y}-05-${d}`);
      assert.equal(beat(y, 5, d - 1), null, `the day before, ${y}`);
      const next = new Date(Date.UTC(y, 4, d + 1));
      assert.equal(beat(y, next.getUTCMonth() + 1, next.getUTCDate()), null, `the day after, ${y}`);
    }
  });
  test("no other US show on the day or beside it in those years (pascha-us included)", () => {
    const us = T.SEASONS.filter((s) => (s.cultures || []).includes("usa"));
    assert.ok(us.some((s) => s.id === "pascha-us"));
    for (const [y, d] of [[2027, 31], [2028, 29], [2029, 28], [2030, 27], [2031, 26]]) {
      for (const off of [-1, 0, 1]) assert.deepEqual(T.resolveAll(T.DAY.num(y, 5, d) + off, us).map((b) => b.id).filter((id) => id !== ID), [], `${y} ${off}`);
    }
  });
  test("calendar facts: the usa calendar, nationwide, the older name", () => {
    assert.deepEqual([...S.cultures], ["usa"]);
    assert.deepEqual([...S.region], ["nationwide"]);
    assert.equal(S.name, "Memorial Day");
    assert.deepEqual([...S.aka], ["Decoration Day"]);
    assert.equal(S.since, "0.3.4");
  });
  test("through the card on its date", () => {
    const b = T.seasonFor(card({ ...only(ID), shows: { cultures: ["usa"] }, preview: { date: "2028-05-29" } }));
    assert.deepEqual(b && [b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("what each phase plays", () => {
    assert.deepEqual(I.plan(ctx("night")), { scene: "flowers" });
    assert.deepEqual(I.plan(ctx("dawn")), { opener: "lowering", scene: "visit" });
    assert.deepEqual(I.plan(ctx("morning")), { opener: "tend", scene: "visit" });
    assert.deepEqual(I.plan(ctx("afternoon")), { opener: "raise", scene: "pause" });
    assert.deepEqual(I.plan(ctx("dusk")), { opener: "lower", scene: "visit" });
    for (const ph of ["morning", "afternoon"]) {
      assert.deepEqual(I.plan(ctx(ph, { noon: true })), { scene: "visit" }, `${ph}, noon: a page opened then plays visits, the flag already at the top`);
      assert.deepEqual(I.plan(ctx(ph, { noon: true }), { at: "top" }), { scene: "visit" }, `${ph}, noon: raised already`);
      assert.deepEqual(I.plan(ctx(ph, { noon: true }), { at: "half" }), { opener: "raise", scene: "visit" }, `${ph}, noon: seen at half-staff, then raised`);
    }
    for (const fam of ["rain", "storm", "snow", "fog"]) for (const ph of PHASES) assert.deepEqual(I.plan(ctx(ph, { family: fam })), I.plan(ctx(ph)), `${ph} ${fam}`);
  });
  test("a page opened at any moment: half-staff all morning, the top in the afternoon, no flag at night", () => {
    assert.equal(I.flagAt(ctx("night"), undefined), "none");
    assert.equal(I.flagAt(ctx("night", { rising: true }), undefined), "none");
    assert.equal(I.flagAt(ctx("morning"), undefined), "half");
    assert.equal(I.flagAt(ctx("morning", { noon: null }), undefined), "half", "no noon known");
    assert.equal(I.flagAt(ctx("afternoon"), undefined), "top", "opened after the noon hour: already at the top");
    assert.equal(I.flagAt(ctx("afternoon", { noon: null }), "half"), "top", "the noon hour was missed: at the top, no late raising");
    assert.equal(I.flagAt(ctx("dusk"), undefined), "top");
    assert.equal(I.flagAt(ctx("dusk"), "gone"), "none");
  });
  test("dawn: the flag is run up once a date, then stands at half", () => {
    assert.equal(I.flagAt(ctx("dawn"), undefined), "none", "carried to the pole first");
    assert.equal(I.beatOf(ctx("dawn"), {}, false), "lowering");
    assert.equal(I.beatOf(ctx("dawn"), { at: "half" }, false), "visit");
    assert.equal(I.flagAt(ctx("dawn"), "half"), "half");
  });
  test("noon: from half to the top once, and a repeated sequence never drops it", () => {
    for (const ph of ["morning", "afternoon"]) {
      const noon = ctx(ph, { noon: true });
      assert.equal(I.flagAt(noon, "half"), "half", "where the raising starts");
      assert.equal(I.beatOf(noon, { at: "half" }, true), "raise");
      assert.equal(I.flagAt(noon, undefined), "top", "a page opened in the noon hour: at the top from the first frame");
      assert.equal(I.beatOf(noon, {}, true), "visit", "a page opened in the noon hour: no raising from half-staff");
      assert.equal(I.flagAt(noon, "none"), "top");
      assert.equal(I.beatOf(noon, { at: "none" }, true), "visit");
      assert.equal(I.flagAt(noon, "top"), "top");
      assert.equal(I.beatOf(noon, { at: "top" }, true), "visit", "once");
    }
    assert.notEqual(I.beatOf(ctx("afternoon"), { at: "half" }, true), "raise", "never later than the noon hour");
  });
  test("the scenes that play are the ones plan names (the about text is held against plan)", () => {
    const seen = new Set();
    for (const ph of PHASES) for (const noon of [false, true, null]) for (const rising of [false, true]) {
      const c = ctx(ph, { noon, rising });
      for (const at of [undefined, "none", "half", "top", "gone"]) {
        const p = I.plan(c, { at }), named = [p.opener, p.scene, ...(ph === "afternoon" ? ["visit"] : [])]; // the pause is once a date, then visits
        const first = new Set();
        for (const paused of [undefined, true]) for (const tended of [false, true]) {
          const b = I.beatOf(c, { at, paused }, tended);
          assert.ok(named.includes(b), `${ph}, noon ${noon}, ${at}: ${b} is not in ${named}`);
          first.add(b);
          seen.add(b);
        }
        // the date's openers play where the date has not seen them yet
        if (p.opener && noon === true) assert.ok(first.has(p.opener), `${ph}, noon, ${at}: ${p.opener} never plays`);
        if (p.opener && noon !== true && ph !== "afternoon" && at === undefined) assert.ok(first.has(p.opener), `${ph}, noon ${noon}: ${p.opener} never plays`);
      }
    }
    assert.deepEqual([...seen].sort(), ["flowers", "lower", "lowering", "pause", "raise", "tend", "visit"]);
  });
  test("the about text says what follows the two scenes that play once in an afternoon", () => {
    const about = JSON.parse(readFileSync(new URL(`../../../src/about/${ID}.json`, import.meta.url), "utf8"));
    assert.equal(I.beatOf(ctx("afternoon", { noon: true }), { at: "top" }, true), "visit");
    assert.match(about.scenes.raise, /visitors come to the graves one at a time until the hour is over/);
    assert.equal(I.beatOf(ctx("afternoon"), { at: "top", paused: true }, true), "visit");
    assert.match(about.scenes.pause, /For the rest of the afternoon visitors come/);
  });
  test("what was laid stays: the graves are dressed one after another, one a window, and never emptied", () => {
    for (const [w, bare] of [[160, 1], [230, 1], [240, 2], [600, 2]]) {
      const L = I.layout(w), graves = Array.from({ length: L.stones }, (_, i) => i);
      assert.equal(I.bareOf(L), bare, `${w}`);
      assert.equal(I.graveState(L, 0, L.stones - 1), 2, "one grave has its flag and flowers from the start");
      let laid = 0, was = graves.map((i) => I.graveState(L, laid, i));
      assert.equal(was.filter((g) => g === 0).length, bare);
      for (let k = 0; k < bare; k++) { // a window each
        assert.equal(I.toTend(L, laid, false), k, "the next bare grave");
        for (let n = 0; n < 2; n++) {
          laid++;
          if (n === 0) assert.equal(I.toTend(L, laid, true), k, "a grave begun is finished, also in the same window");
          const now = graves.map((i) => I.graveState(L, laid, i));
          assert.ok(now.every((g, i) => g >= was[i]), "nothing is taken away");
          was = now;
        }
        assert.equal(I.toTend(L, laid, true), -1, "then a quiet visit for the rest of the window");
      }
      assert.equal(I.toTend(L, laid, false), -1, "nothing left: only visits, in later windows too");
      assert.ok(graves.every((i) => I.graveState(L, laid, i) === 2 && I.graveState(L, I.ALL, i) === 2));
    }
  });
  test("morning tends when a grave is to be dressed; the afternoon pauses once a date, not in the noon hour; dusk takes the flag down once", () => {
    assert.equal(I.beatOf(ctx("morning"), { at: "half" }, false), "tend");
    assert.equal(I.beatOf(ctx("morning"), { at: "half" }, true), "visit");
    assert.equal(I.beatOf(ctx("afternoon"), { at: "top" }, true), "pause");
    assert.equal(I.beatOf(ctx("afternoon"), { at: "top", paused: true }, true), "visit");
    assert.equal(I.beatOf(ctx("dusk"), { at: "top" }, true), "lower");
    assert.equal(I.beatOf(ctx("dusk"), { at: "gone" }, true), "visit");
    assert.equal(I.beatOf(ctx("night"), { at: "top" }, true), "flowers");
  });
  test("the layout on narrow and wide cards: the visitor's places never reach the flag or a stone, nor does the umbrella", () => {
    assert.equal(I.layout(159), null);
    for (let w = 160; w <= 640; w++) {
      const L = I.layout(w);
      assert.ok(L.w + 8 <= w, `${w}`);
      assert.equal(L.stones, w >= 240 ? 3 : 2);
      const umb = I.ART.umbUp.frames[0][0].length + 2; // half its width in px, with the outline
      assert.equal(I.FLAG_R, I.POLE_X + 2 * (I.FLAG[0].length + 2));
      for (let i = 0; i < I.bareOf(L); i++) {
        const { at, rest, from } = I.graveSpots(L, i), before = i ? I.stickX(L, i - 1) + 34 : I.FLAG_R;
        assert.ok(from <= rest && rest < at, `${w}`);
        assert.ok(from - umb >= I.FLAG_R, `${w}: an umbrella held up is clear of the pole's flag`);
        assert.ok(from - 14 >= before, `${w}: the visitor is clear of the stone behind them`);
        assert.ok(rest + 12 <= I.stickX(L, i), `${w}: and, standing back, of the grave flag`);
      }
      assert.ok(I.stickX(L, L.stones - 1) + 34 <= L.w, `${w}: the last stone is inside the box`);
    }
  });
  test("the card it stands on: the one the date knows while it fits, a blank spot for the whole scene first", () => {
    const text = (l, r) => ({ l, r, t: 260, b: 290, k: 1 });
    const card = (el, left, o = {}) => ({ el, left, top: 300, width: 300, height: 80, l: left, r: left + 300, room: 200, free: 200, ink: [], ...o });
    const at = (cards, kept, rnd = 0) => { const p = I.placeOn(cards, kept, { rnd: () => rnd }); return p && [p.c.el, p.L.stones]; };
    const all = ["a", "b", "c", "d"].map((el, i) => card(el, 10 + 320 * i));
    for (const el of ["a", "b", "c", "d"]) for (const rnd of [0, 0.5, 0.99]) assert.deepEqual(at(all, el, rnd), [el, 3], "the kept card, whatever chance says");
    assert.deepEqual(at(all, "gone", 0.99), ["d", 3], "a kept card that is gone: any other");
    assert.deepEqual(at(all, undefined, 0), ["a", 3], "none kept yet");
    // the kept card no longer fits: too narrow, no room under the line, or something drawn above it now
    for (const o of [{ width: 150, r: 160 }, { room: 40 }, { ink: [text(10, 310)] }]) assert.deepEqual(at([card("a", 10, o), all[1]], "a"), ["b", 3], JSON.stringify(o));
    const full = (el, left) => card(el, left, { ink: [text(left, left + 300)] });
    assert.deepEqual(at([full("a", 10), full("b", 330)], "b"), ["b", 3], "nothing blank anywhere: it stays where it is");
    const tight = all.map((c) => ({ ...c, room: 40 }));
    for (const rnd of [0, 0.99]) assert.deepEqual(at(tight, "b", rnd), ["b", 3], "no room anywhere: the same");
    // 190 px blank: not enough for three stones, so a card blank all along comes first, else two stones stand there
    const part = card("a", 10, { ink: [text(200, 310)] });
    assert.deepEqual(at([part, all[1]], undefined), ["b", 3]);
    assert.deepEqual(at([part, full("b", 330)], undefined, 0.99), ["a", 2]);
    assert.ok(I.layout(I.TWO_STONES).w + 8 <= 192, "which fit");
    assert.equal(at([card("a", 10, { width: 159 })], "a"), null, "no card wide enough: the bottom of the screen");
    assert.equal(at([], "a"), null);
  });
});

describe("the sprites", () => {
  const P = (name) => I.ART[name].frames;
  test("every frame of a sprite is one size", () => {
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, k);
      for (const r of f) assert.equal(r.length, a.frames[0][0].length, k);
    }
  });
  test("the flag is the one independence-day-us draws, upright, and never reaches the ground", () => {
    const ID_FLAG = T.season("independence-day-us").internals;
    assert.deepEqual([...I.FLAG], [...ID_FLAG.FLAG]);
    assert.deepEqual([...I.HAND_FLAG], [...ID_FLAG.HAND_FLAG]);
    assert.deepEqual([I.MD_PAL.R, I.MD_PAL.B, I.MD_PAL.W], ["#b22234", "#3c3b6e", "#f2f2f2"]);
    assert.ok(I.AT.down - 2 * I.FLAG.length > 0, "its lowest place is over the ground");
    assert.ok(I.AT.top > I.AT.half && I.AT.half > I.AT.down);
    const pole = 2 * P("pole")[0].length;
    assert.ok(Math.abs(I.AT.half - I.FLAG.length - pole / 2) <= 2, "half-staff: its middle halfway up the pole");
  });
  test("a headstone carries nothing: stone, its shade and grass", () => {
    assert.match(I.STONE.join(""), /^[.Hhe]+$/);
    assert.equal(I.ART.stone.frames.length, 1);
  });
  test("the walk never bobs, so what is pinned on stays in the hand", () => {
    const head = (f) => f.findIndex((r) => r.includes("b"));
    for (let i = 0; i < 6; i++) assert.equal(head(I.VISITOR[i]), 0, `frame ${i}`);
    assert.ok(head(I.VISITOR[I.F.BOW]) > 1, "the bowed head is lower");
  });
});
