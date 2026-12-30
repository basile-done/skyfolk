// Edinburgh Fringe: the first Friday of August to the last Monday, two days
// before and one after; the scene per part and time of day and the turns;
// the seats that fill; the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "edinburgh-fringe-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (n) => { const b = T.resolveDate(n, [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...extra });
const row = (part, dayIndex, st) => CELLS.map(([phase, rising]) => I.plan(ctx({ part, dayIndex, phase, rising }), st).now);

describe("the Fringe on the calendar", () => {
  const YEARS = { 2027: [6, 30], 2028: [4, 28], 2029: [3, 27], 2030: [2, 26], 2031: [1, 25] };
  test("2027 to 2031: the first Friday, the last Monday, two days before and one after", () => {
    for (const [y, [first, last]] of Object.entries(YEARS)) {
      const a = T.DAY.num(+y, 8, first), z = T.DAY.num(+y, 8, last);
      assert.equal(T.DAY.weekday(a), 5, `${y}`);
      assert.equal(T.DAY.weekday(z), 1, `${y}`);
      assert.equal(z - a, 24, `${y}`);
      assert.deepEqual(beat(a), [ID, "day", 0], `${y} first`);
      assert.deepEqual(beat(z), [ID, "day", 24], `${y} last`);
      assert.deepEqual(beat(a - 2), [ID, "lead", 0], `${y} Wednesday`);
      assert.deepEqual(beat(a - 1), [ID, "lead", 1], `${y} Thursday`);
      assert.deepEqual(beat(z + 1), [ID, "after", 0], `${y} Tuesday`);
      assert.equal(beat(a - 3), null);
      assert.equal(beat(z + 2), null);
    }
  });
  test("the facts: the United Kingdom, Scotland, 0.3.6", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Scotland"]);
    assert.equal(S.since, "0.3.6");
  });
});

describe("the story", () => {
  test("the scene per part and time of day, a fresh date", () => {
    assert.deepEqual(row("lead", 0), ["arrive", "arrive", "poster", "poster", "try-out", "try-out"]);
    assert.deepEqual(row("lead", 1), ["sweep", "sweep", "flyers", "flyers", "try-out", "try-out"]);
    assert.deepEqual(row("day", 0), ["late", "sweep", "draw", "circle", "flyers", "stand-up"]);
    assert.deepEqual(row("day", 24), row("day", 3));
    assert.deepEqual(row("after", 0), ["sweep", "sweep", "take-down", "take-down", "leave", "leave"]);
  });
  test("the draw is once; the afternoon and dusk take turns", () => {
    const at = (phase, st) => I.plan(ctx({ phase, rising: phase === "morning" }), st).now;
    assert.equal(at("morning", { drawn: true }), "flyers");
    assert.equal(at("afternoon", { aft: "circle" }), "statue");
    assert.equal(at("afternoon", { aft: "statue" }), "circle");
    assert.equal(at("dusk", { dusk: "flyers" }), "statue");
    assert.equal(at("dusk", { dusk: "statue" }), "flyers");
  });
  test("the seats: three on the first day (two of three), all from day 18, never fewer", () => {
    for (const seats of [3, 4, 7]) {
      let last = 0;
      for (let d = 0; d <= 24; d++) {
        const n = I.crowdOf(d, seats);
        assert.ok(n >= last && n <= seats, `${seats} seats, day ${d}: ${n}`);
        last = n;
      }
      assert.equal(I.crowdOf(0, seats), seats === 3 ? 2 : 3);
      assert.equal(I.crowdOf(18, seats), seats);
    }
  });
  test("the seats a room has: 3 on a narrow card, 7 on a phone's card and wider", () => {
    assert.deepEqual([200, 230, 260, 358, 374, 600].map((w) => I.seatsFor(w)), [3, 4, 5, 7, 7, 7]);
  });
  test("the room's row has every chair on every day; who came stays in place as it fills, on a phone too", () => {
    for (const n of [3, 5, I.seatsFor(358)]) {
      let before = [];
      for (let d = 0; d <= 24; d++) {
        const row = I.seatsOf("stand-up", ctx({ dayIndex: d }), n);
        assert.equal(row.length, n, `day ${d}: all ${n} chairs`);
        assert.equal(row.filter(Boolean).length, I.crowdOf(d, n), `day ${d}`);
        before.forEach((s, i) => { if (s) assert.equal(row[i].who, s.who, `day ${d}, chair ${i}`); });
        before = row;
      }
      assert.ok(before.every(Boolean), `${n} chairs full at the end`);
    }
    const people = (d) => I.seatsOf("stand-up", ctx({ dayIndex: d }), I.seatsFor(358)).filter(Boolean).length;
    assert.deepEqual([0, 12, 18, 24].map(people), [3, 5, 7, 7]);
  });
  test("who sits: two people and a dog at the try-out; late, the statue's performer among three", () => {
    const who = (scene, n) => I.seatsOf(scene, ctx(), n).map((s) => s && s.who);
    assert.deepEqual(who("try-out", 7), ["ada", "tom", null, "dog", null, null, null]);
    assert.deepEqual(who("try-out", 3), ["ada", "tom", "dog"]);
    assert.deepEqual(who("late", 4), ["stat", "raj", "ada", null]);
    assert.deepEqual(I.seatsOf("take-down", ctx(), 7), []);
  });
  test("the unicycle: over the onlookers' heads close under another card too, tall with empty room, low only close under the keep-clear line", () => {
    assert.deepEqual([[8, 400], [125, 400], [126, 400], [113, 113], [114, 114]].map(([free, room]) => I.postFor(free, room)), [1, 1, 2, 0, 1]);
    const h = (k) => I.ART[k].frames[0].length * 2;
    assert.ok(h("uni1") <= 114 && h("uni2") <= 126, `each fits where it is chosen: ${h("uni1")}, ${h("uni2")}`);
    // the seat of the default one is over a standing head (21 rows with the feet)
    assert.ok(I.ART.wheel1.frames[0].findIndex((r) => r.includes("k")) <= I.ART.wheel1.frames[0].length - 21 - 8);
  });
  test("the lamp goes out last: the bare stage has a dark one", () => {
    const lit = I.ART.stage.frames.map((f) => /[Ly]/.test(f.join("")));
    assert.deepEqual(lit, [true, true, true, true, true, false]);
  });
  test("without a card: the juggler by day, the comedian after dark", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.passerOf(ctx({ phase, rising }))), ["comedian", "juggler", "juggler", "juggler", "comedian", "comedian"]);
  });
  test("the sprites: every frame of a sheet has one size; all her sheets are one size", () => {
    for (const [name, a] of Object.entries(I.ART)) for (const f of a.frames) assert.deepEqual([f.length, f[0].length], [a.frames[0].length, a.frames[0][0].length], name);
    const size = (k) => [I.ART[k].frames[0].length, I.ART[k].frames[0][0].length];
    for (const k of ["free", "mic", "lugWet", "freeWet"]) assert.deepEqual(size(k), size("lug"), k);
    // C.swap shows one sheet in the other's width: as many frames too
    for (const k of ["pull", "free", "lugWet", "pullWet", "freeWet"]) assert.equal(I.ART[k].frames.length, I.ART.lug.frames.length, k);
    for (const k of Object.keys(I.ART).filter((k) => /Wet$/.test(k))) assert.equal(I.ART[k].frames.length, I.ART[k.slice(0, -3)].frames.length, k);
    for (const k of Object.keys(I.ART).filter((k) => /(Snow|Shades)$/.test(k))) assert.equal(I.ART[k].frames.length, I.ART[k.replace(/(Snow|Shades)$/, "")].frames.length, k);
    for (let t = 0; t < 3; t++) assert.equal(I.ART[`uni${t}`].frames.length, 12);
  });
  test("the hat on the ground is the hat from his head upside down, of one size", () => {
    const [on] = I.ART.hat.frames, [down] = I.ART.money.frames;
    assert.deepEqual(down.slice(1), on.slice(0, 4).reverse());
    assert.match(down[0], /^k.*k$/); // the brim on top
    for (const k of ["money", "stonePot"]) assert.deepEqual([I.ART[k].frames[0].length, I.ART[k].frames[0][0].length], [on.length, on[0].length], k);
  });
  test("under an umbrella one hand is free: cheering and starting back, nothing on the umbrella's side", () => {
    const front = (f, x, skin) => f.slice(0, 12).some((r) => [...r].slice(x).some((ch) => skin.includes(ch)));
    for (const [k, skin] of [["ada", "s"], ["raj", "x"], ["gus", "x"], ["lee", "s"], ["nia", "z"], ["tom", "s"]]) for (const f of [5, 10, 12]) {
      assert.ok(front(I.ART[k].frames[f], 11, skin), `${k} ${f}: a front hand in the dry`);
      assert.ok(!front(I.ART[`${k}Wet`].frames[f], 11, skin), `${k} ${f}: none in the rain`);
    }
    for (const f of [6, 10]) assert.ok(front(I.ART.kid.frames[f].slice(0, 9), 9, "x") && !front(I.ART.kidWet.frames[f].slice(0, 9), 9, "x"), `child ${f}`);
  });
  test("snow stays on the juggler's head while he juggles", () => {
    const top = (f) => f.findIndex((r) => r.includes("n"));
    for (const k of ["uni0", "uni1", "uni2"]) for (let f = 4; f < 10; f++) assert.equal(top(I.ART[`${k}Snow`].frames[f]), top(I.ART[`${k}Snow`].frames[0]), `${k} ${f}`);
    for (let f = 7; f < 13; f++) assert.equal(top(I.ART.footSnow.frames[f]), top(I.ART.footSnow.frames[4]), `on foot ${f}`);
  });
  test("the statue is pale stone: no dark skin colour and no plain skin on it", () => {
    for (const f of I.ART.statue.frames) assert.doesNotMatch(f.join(""), /[sxza]/);
  });
});
