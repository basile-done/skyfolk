// Oud en Nieuw, New Year in the Netherlands: the window on the calendar
// (31 Dec – 1 Jan across the year, no lead-up, 2 Jan as the afterglow), the
// scene each day and phase plays (the stall and the plate by day on the
// 31st, the oliebol and the midnight only in its evening, in the order of
// what the date has seen; the dive on the 1st; the trees on the 2nd),
// polar day and night, nothing undone on a repeat, and the sprite and
// content rules (the glass only in the grown-ups' toast, the plate's
// counts, the heap's trees, no fireworks, no popper, no confetti, no text).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "oud-en-nieuw-nl";
const S = T.season(ID);
const I = S.internals;
const { ART, KID, ADULT, SWIM, PLATE, HEAP, SEA, DRAG, WANT, EVE, STAND, REACH, TOAST, CHEER, WADE, SPLASH, TOWEL, TALL, plan, marks, marked, corners, rough } = I;
const SRC = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const EVENING = [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }];
const ctxOf = (part, dayIndex, phase, o = {}) => ({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex, daysToDay: 0, daysFromDay: part === "after" ? 1 : 0, partDays: part === "after" ? 1 : 2, ...o });
const day = (dayIndex, phase, o = {}, st = {}) => plan(ctxOf("day", dayIndex, phase, o), st);
const after = (phase, o = {}, st = {}) => plan(ctxOf("after", 0, phase, o), st);
const PROPS = (p) => [p.stall, p.plate, p.clock, p.sea, p.heap];

describe("oud-en-nieuw-nl on the calendar", () => {
  test("31 Dec and 1 Jan, across the year, 2 Jan the afterglow; nothing on 30 Dec or 3 Jan, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 30), null, `${y} 30`);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0]);
      assert.deepEqual(beat(y + 1, 1, 1), [ID, "day", 1]);
      assert.deepEqual(beat(y + 1, 1, 2), [ID, "after", 0]);
      assert.equal(beat(y + 1, 1, 3), null, `${y + 1} 3 Jan`);
    }
  });
  test("a Dutch show, nationwide, named Oud en Nieuw, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Oud en Nieuw");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2026-12-31"), [ID, "day", 0]);
    assert.deepEqual(at("2027-01-01"), [ID, "day", 1]);
    assert.deepEqual(at("2027-01-02"), [ID, "after", 0]);
    assert.equal(at("2026-12-30"), null);
    assert.equal(at("2027-01-03"), null);
    assert.equal(at("2026-12-31", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("oud-en-nieuw-nl: the scene per day and phase", () => {
  test("31 Dec: quiet in the small hours, the stall early, the plate filled in the afternoon", () => {
    assert.deepEqual([day(0, "night", { rising: true }).scene, ...PROPS(day(0, "night", { rising: true }))], ["quiet", null, null, null, null, null], "nothing is out yet");
    for (const phase of ["dawn", "morning"]) assert.deepEqual([day(0, phase).scene, ...PROPS(day(0, phase))], ["stall", 0, null, null, null, null]);
    assert.deepEqual([day(0, "afternoon").scene, day(0, "afternoon").again, ...PROPS(day(0, "afternoon"))], ["plate", false, 0, 0, null, null, null], "the empty plate waits");
  });
  // A scene seen to the end: its change's mark, then the round.
  const played = (st, sc) => marked(marks(st, sc), sc);
  // Windows of n evening sequences each, the round kept on the card across them → the scenes, window by window.
  const windows = (o, n, count, st0 = {}) => {
    let st = st0;
    return Array.from({ length: count }, () => Array.from({ length: n }, () => { const p = day(0, o.phase, o, st); st = played(st, p.scene); return p.scene; }));
  };
  test("31 Dec in the evening (the midnight family's \"before\"): at dusk the oliebol first, at night the midnight first; each once a round", () => {
    assert.deepEqual(windows({ phase: "dusk" }, 4, 1)[0], ["oliebollen", "midnight", "oliebollen", "midnight"]);
    for (const o of EVENING.slice(1)) assert.deepEqual(windows(o, 4, 1)[0], ["midnight", "oliebollen", "midnight", "oliebollen"]);
    for (const o of EVENING) {
      assert.deepEqual(PROPS(day(0, o.phase, o)), [null, 1, "almost", null, null], "the stall gone, the plate on the table, the clock near twelve");
      assert.equal(day(0, o.phase, o, { struck: true }).clock, "past", "the clock stays past twelve for the date");
      assert.equal(day(0, o.phase, o, { eaten: true }).plate, 2, "four left once one is taken");
    }
  });
  test("later windows: the order follows what the date has seen, not how many sequences a window has played: the scenes alternate, the midnight never more than one scene away", () => {
    for (const o of EVENING) for (const n of [1, 2, 3]) {
      const flat = windows(o, n, 6).flat();
      assert.deepEqual([...new Set(flat.slice(0, 2))].sort(), ["midnight", "oliebollen"], `${o.phase} ${n}: ${flat}`);
      flat.forEach((sc, i) => { if (i) assert.notEqual(sc, flat[i - 1], `${o.phase} ${n}: ${flat}`); });
    }
    assert.doesNotMatch(SRC, /\bk\b: W\.k|st\.k\b/, "no counter of sequences");
  });
  test("a mark is set the moment the change is seen: the plate filled, an oliebol taken, the clock struck, a tree on the heap; the round only when a scene played to the end", () => {
    assert.deepEqual(marks({}, "plate"), { served: true });
    assert.deepEqual(marks({}, "oliebollen"), { served: true, eaten: true });
    assert.deepEqual(marks({}, "midnight"), { struck: true });
    assert.deepEqual([marks({}, "trees").heap, marks({ heap: 3 }, "trees").heap], [1, 3]);
    for (const sc of ["plate", "oliebollen", "midnight", "trees"]) assert.ok(!("round" in marks({}, sc)), sc);
    assert.deepEqual(marked({ eaten: true }, "oliebollen"), { eaten: true, round: ["oliebollen"] }, "marked: the round alone");
    assert.deepEqual(marked({}, "plate"), {});
    // a scroll just after the plate is filled: the next sequence finds it full
    assert.deepEqual([day(0, "afternoon", {}, marks({}, "plate")).again, day(0, "afternoon", {}, marks({}, "plate")).plate], [true, 1]);
    // the window ends during the toast: the clock stays past twelve, the next midnight is a quiet toast
    const st = marks({}, "midnight");
    for (const o of EVENING.slice(1)) assert.deepEqual([day(0, o.phase, o, st).scene, day(0, o.phase, o, st).again, day(0, o.phase, o, st).clock], ["midnight", true, "past"]);
    const code = SRC.split("\n").filter((l) => !/^\s*\/\//.test(l)).join("\n");
    for (const [what, re] of [["the plate", /propSet\(run, d, 1\); see\(D, "plate"\)/], ["the oliebol", /propSet\(run, d, 2\); see\(D, "oliebollen"\)/], ["the heap", /propSet\(run, d, n\); see\(D, "trees"\)/], ["the strike", /if \(rang !== false && !run\.dead\) see\(D, "midnight"\)/]])
      assert.match(code, re, what);
    assert.match(code, /clockHands\(run, propLive\(clock\), "past"\)/, "the hands past twelve after the toast");
  });
  test("a scene seen again is a quiet look, and nothing is undone: the state only grows", () => {
    const st = ["stall", "plate", "oliebollen", "midnight"].reduce(played, {});
    assert.deepEqual(st, { served: true, eaten: true, struck: true, round: [] });
    assert.deepEqual([day(0, "afternoon", {}, st).again, day(0, "afternoon", {}, st).plate], [true, 2]);
    assert.equal(day(0, "morning", {}, st).plate, 2, "the plate stays where it was");
    for (const o of EVENING) for (const round of [[], ["midnight"], ["oliebollen"]]) {
      const p = day(0, o.phase, o, { ...st, round });
      assert.deepEqual([p.again, p.plate, p.clock], [true, 2, "past"], p.scene);
    }
    assert.equal(played({}, "oliebollen").served, true, "the plate stood full before one was taken");
    let s = {};
    for (let i = 0; i < 5; i++) {
      const p = after("afternoon", {}, s);
      assert.deepEqual([p.scene, p.heap, p.again], ["trees", Math.min(3, i), i >= 3]);
      s = played(s, p.scene);
    }
    assert.equal(s.heap, 3, "the heap stops at three trees");
    for (const sc of ["quiet", "home", "dive", "stroll", "stall"]) assert.deepEqual(Object.keys(played({}, sc)), [], sc);
  });
  test("1 Jan: the guest walks home in the small hours past the clock, the dive by day, a walk home in the evening", () => {
    assert.deepEqual([day(1, "night", { rising: true }).scene, ...PROPS(day(1, "night", { rising: true }))], ["home", null, null, "past", null, null]);
    for (const phase of ["dawn", "morning", "afternoon"]) assert.deepEqual([day(1, phase).scene, ...PROPS(day(1, phase))], ["dive", null, null, null, 0, null]);
    for (const o of EVENING) assert.deepEqual([day(1, o.phase, o).scene, ...PROPS(day(1, o.phase, o))], ["stroll", null, null, null, null, null]);
  });
  test("2 Jan: a walk past in the small hours (the heap as the date has it), the trees in every other phase", () => {
    assert.deepEqual([after("night", { rising: true }).scene, after("night", { rising: true }).heap], ["quiet", null]);
    assert.equal(after("night", { rising: true }, { heap: 2 }).heap, 2);
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(after(phase).scene, "trees");
    assert.equal(after("night", { rising: false }).scene, "trees");
  });
  test("no fireworks, popper or confetti anywhere: the midnight only in the evening of the 31st", () => {
    for (const d of [0, 1]) for (const phase of ["dawn", "morning", "afternoon"]) assert.notEqual(day(d, phase).scene, "midnight");
    for (const d of [0, 1]) assert.notEqual(day(d, "night", { rising: true }).scene, "midnight");
    for (const o of EVENING) assert.notEqual(day(1, o.phase, o).scene, "midnight");
    const code = SRC.split("\n").filter((l) => !/^\s*\/\//.test(l)).join("\n");
    assert.doesNotMatch(code, /\bfw[A-Z]\w*\(|popperBurst|confettiOn|confettiFall/, "nothing of the fireworks family, no popper, no confetti");
    assert.match(code, /clockStrike\(run, clock, \{ sparks: false \}\)/, "the strike without sparks");
  });
  test("every part plays something in every phase, by the sun alone (polar day and night included)", () => {
    const scenes = ["quiet", "stall", "plate", "oliebollen", "midnight", "home", "dive", "stroll", "trees"];
    for (const [part, d] of [["day", 0], ["day", 1], ["after", 0]]) for (const phase of PHASES) for (const rising of [null, true, false])
      for (const st of [{}, { served: true, eaten: true, struck: true, heap: 3, round: ["midnight"] }]) {
        const p = plan(ctxOf(part, d, phase, { rising }), st);
        assert.ok(scenes.includes(p.scene), `${part} ${d} ${phase} ${rising}: ${p.scene}`);
      }
  });
  test("polar day (no night, no dusk): no midnight; polar night: no stall, no dive", () => {
    const polarDay = ["dawn", "morning", "afternoon"].flatMap((phase) => [day(0, phase), day(1, phase), after(phase)]).map((p) => p.scene);
    assert.ok(!polarDay.includes("midnight") && !polarDay.includes("oliebollen"));
    assert.deepEqual([...new Set(polarDay)].sort(), ["dive", "plate", "stall", "trees"]);
    const polarNight = [[0, true], [0, false], [1, true], [1, false]].map(([d, rising]) => day(d, "night", { rising }).scene);
    assert.deepEqual(polarNight, ["quiet", "midnight", "home", "stroll"]);
    assert.deepEqual([after("night", { rising: true }).scene, after("night", { rising: false }).scene], ["quiet", "trees"]);
  });
  test("the weather does not change the plan (LOOKS and the sea's frame carry it); the sea is rough in wind and storm", () => {
    for (const family of ["clear", "rain", "storm", "snow", "fog", "exceptional"]) for (const o of [...EVENING, { phase: "morning" }]) {
      assert.equal(day(0, o.phase, { ...o, family }).scene, day(0, o.phase, o).scene);
      assert.equal(day(1, o.phase, { ...o, family }).scene, day(1, o.phase, o).scene);
    }
    assert.deepEqual([rough({ family: "storm", condition: "lightning-rainy" }), rough({ family: "partly", condition: "windy-variant" }), rough({ family: "rain", condition: "rainy" }), rough({ family: "clear", condition: "sunny" })], [true, true, false, false]);
  });
  test("the corners: the stall, then the plate, then the clock on the 31st; the sea on the 1st; the heap on the 2nd; the tall stall and the clock top-right (a tile's right half is usually empty)", () => {
    assert.deepEqual(WANT, { eve: ["stall", "plate", "clock"], newYear: ["sea", "clock"], after: ["heap"] });
    assert.deepEqual(TALL, ["stall", "clock"]);
    const at = corners([{ el: "a", width: 300 }, { el: "b", width: 150 }], WANT.eve);
    assert.deepEqual(at, { stall: { el: "a", zone: "top-right" }, plate: { el: "a", zone: "top-left" }, clock: { el: "b", zone: "top-right" } });
    assert.deepEqual(corners([{ el: "one", width: 150 }], WANT.eve), { stall: { el: "one", zone: "top-right" }, plate: null, clock: null }, "one corner: the stall only, on the right");
    assert.deepEqual(corners([{ el: "a", width: 150 }, { el: "b", width: 290 }, { el: "c", width: 150 }], WANT.newYear),
      { sea: { el: "b", zone: "top-left" }, clock: { el: "a", zone: "top-right" } }, "the sea on the widest card, for the swimmers' run");
    assert.deepEqual(corners([{ el: "a", width: 150 }, { el: "b", width: 150 }], WANT.after), { heap: { el: "a", zone: "top-left" } });
    assert.deepEqual(Object.keys(EVE), ["dusk", "night"]);
  });
});

describe("oud-en-nieuw-nl: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const count = (g, ch) => (g.join("").match(new RegExp(ch, "g")) || []).length;
  test("sizes and frame counts: every frame of a sprite the same size", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
    }
    assert.deepEqual([size(KID), KID.length], [[10, 14], 9]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 17], 9]);
    assert.deepEqual([size(SWIM), SWIM.length], [[12, 17], 10]);
    assert.deepEqual([STAND, REACH, TOAST, CHEER, WADE, SPLASH, TOWEL], [6, 7, 8, 8, 7, 8, 9]);
    assert.deepEqual([size([I.STALL]), size(PLATE), PLATE.length, size(SEA), SEA.length, size(HEAP), HEAP.length, size([DRAG])], [[28, 22], [16, 7], 3, [34, 6], 2, [28, 12], 4, [30, 8]]);
  });
  test("the glass only in the grown-ups' toast frame; the child cheers with empty hands", () => {
    ADULT.forEach((g, f) => assert.equal(count(g, "q") > 0, f === TOAST, `frame ${f}`));
    assert.ok(KID.every((g) => count(g, "q") === 0) && SWIM.every((g) => count(g, "q") === 0));
    assert.ok(KID[CHEER][3].startsWith("s") && KID[CHEER][3].endsWith("s"), "both arms up");
  });
  test("the swimmers: waist-deep in the waves when wading and splashing, wrapped in a towel after, no umbrella", () => {
    const water = (g) => g.slice(13).join("");
    for (const f of [WADE, SPLASH]) assert.ok(/^[vgnu]+$/.test(water(SWIM[f])), `frame ${f}`);
    assert.ok(!/[vgu]/.test(water(SWIM[STAND])));
    const towel = I.people("parentSwim")[TOWEL].slice(7, 12).join("");
    assert.ok(count([towel], "y") > 10 && count([towel], "n") > 10, "a striped towel");
    assert.match(SRC, /umbrella: swim \? null/);
  });
  test("the plate: empty, five dusted with sugar, then four", () => {
    assert.equal(count(PLATE[0], "c"), 0);
    assert.ok(count(PLATE[1], "c") > count(PLATE[2], "c") && count(PLATE[2], "c") > 0, "one fewer");
    assert.ok(count(PLATE[1], "n") > count(PLATE[2], "n") && count(PLATE[2], "n") > 0, "sugar on them");
  });
  test("the heap: the marked place with its tape, then one, two, three trees", () => {
    const fir = (g) => count(g, "[e7]");
    assert.equal(fir(HEAP[0]), 0);
    for (let n = 1; n <= 3; n++) assert.ok(fir(HEAP[n]) > fir(HEAP[n - 1]), `${n}`);
    assert.ok(HEAP.every((g) => g[6].includes("r") && g[6].includes("n")), "the tape");
    assert.ok(DRAG.join("").includes("b") && DRAG.join("").includes("7"), "a bare tree with its rope");
  });
  test("the sea: sand, then waves; higher waves when rough", () => {
    const top = (g) => g.findIndex((r) => /[vn]/.test(r.slice(6)));
    assert.deepEqual([top(SEA[0]), top(SEA[1])], [3, 1]);
    assert.ok(SEA.every((g) => g[5].startsWith("llllll")));
  });
  test("every palette letter used is defined; no text, no fire", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in I.ON_PAL, `${k}: ${ch}`);
    assert.doesNotMatch(SRC, /Gelukkig|textContent|fillText/);
  });
});
