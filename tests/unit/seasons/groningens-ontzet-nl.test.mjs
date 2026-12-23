// Groningens Ontzet (28 August; the 27th when the 28th is a Sunday): the date
// on the calendar, morning and afternoon only, what each phase and weather
// changes, and the sprite rules (the tower's cross, the frame counts, four
// different horses each with a halter that shows, the turn about with the
// groom in front of the horse, the riders' faces, the sprites there are).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("groningens-ontzet-nl");
const I = S.internals;
const ID = "groningens-ontzet-nl";
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Groningens Ontzet on the calendar", () => {
  test("2027–2032 on 28 August, nothing the day before or after", () => {
    for (let y = 2027; y <= 2032; y++) {
      assert.deepEqual(beat(y, 8, 28), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 8, 27), null, `${y}`);
      assert.equal(beat(y, 8, 29), null, `${y}`);
    }
  });
  test("2033: the 28th is a Sunday, so the 27th", () => {
    assert.deepEqual(beat(2033, 8, 27), [ID, "day", 0]);
    assert.equal(beat(2033, 8, 28), null);
    assert.equal(beat(2033, 8, 26), null);
  });
  test("never a Sunday, one day a year (1950–2100)", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.start, o.end, `${y}`);
      assert.notEqual(T.DAY.weekday(o.start), 0, `${y}`);
    }
  });
  test("the rule and the facts", () => {
    assert.deepEqual([...S.date.how], ["fixedMoved", 8, 28, 0, -1, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([...S.parts.day.phases], ["morning", "afternoon"]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Groningen"]);
    assert.equal(S.name, "Groningens Ontzet");
    const b = T.seasonFor(card({ seasonal_preview: ID, preview: { date: "2027-01-10" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

const ctx = (o) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...o });
describe("the story", () => {
  test("the bells in the morning, the horses in the afternoon, the fair in both", () => {
    assert.deepEqual([I.plan(ctx({})).opener, I.plan(ctx({})).scene], ["bells", "fair"]);
    const p = I.plan(ctx({ phase: "afternoon", rising: false }));
    assert.deepEqual([p.opener, p.scene], ["horses", "fair"]);
    assert.deepEqual([...I.SCENES].sort(), ["bells", "fair", "horses"]);
  });
  test("the weather: the merry-go-round, umbrellas, manes, snow, lamps, crowd, horses", () => {
    const F = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
    for (const [family, condition] of Object.entries(F)) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      const p = I.plan(ctx({ family, condition, band })), at = `${family} ${band}`;
      const wild = family === "storm" || family === "exceptional";
      assert.equal(p.turning, !wild, at);
      assert.equal(p.horses, wild ? 1 : 2, at);
      assert.equal(p.umbrellas, family === "rain" || family === "storm", at);
      assert.equal(p.snow, family === "snow", at);
      assert.equal(p.lit, family === "fog", at);
      assert.equal(p.cold, band === "freezing", at);
      assert.equal(p.crowd, family === "rain" || family === "storm" ? 1 : family === "snow" ? 2 : 0, at);
    }
    assert.equal(I.plan(ctx({ family: "partly", condition: "windy" })).wind, 1);
    assert.equal(I.plan(ctx({ family: "storm", condition: "lightning-rainy" })).wind, 1);
    assert.equal(I.plan(ctx({})).wind, 0);
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes and frame counts (the loops read exactly these)", () => {
    assert.deepEqual(size("tower"), [42, 54, 10]); // ringing 0–3, at rest 4; then lit
    assert.deepEqual(size("carousel"), [46, 42, 48]); // 12 turns, × riders, × lit
    assert.deepEqual(size("squareWide"), [148, 22, 3]);
    assert.deepEqual(size("squareMid"), [104, 22, 3]);
    assert.deepEqual(size("squareNarrow"), [82, 22, 3]);
    assert.deepEqual(size("squareSmall"), [68, 22, 3]);
    for (const n of ["judgeA", "judgeB", "grown", "parent"]) assert.deepEqual(size(n), [10, 19, 9], n);
    assert.deepEqual(size("child"), [8, 14, 9]);
    for (let i = 0; i < 4; i++) for (const k of [`rig${i}0`, `rig${i}1`, `rig${i}0Wet`, `rig${i}1Wet`]) assert.deepEqual(size(k), [41, 22, 14], k);
  });
  const chroma = (a, b) => Math.hypot(...[1, 3, 5].map((k) => parseInt(I.GO_PAL[a].slice(k, k + 2), 16) - parseInt(I.GO_PAL[b].slice(k, k + 2), 16)));
  test("four different horses, each with a halter that stands out from its coat and a rope that ends in the groom's hand; the tail streams in the wind", () => {
    assert.equal(new Set([0, 1, 2, 3].map((i) => A[`rig${i}0`].frames[5].join("\n"))).size, 4);
    I.HORSES.forEach(([coat, , , halter], i) => {
      assert.ok(chroma(coat, halter) > 120, `halter on horse ${i}: ${chroma(coat, halter)}`);
      for (const f of [A[`rig${i}0`].frames[5], A[`rig${i}0Wet`].frames[5]]) assert.ok(f.some((r) => r.slice(27).includes(`${halter}ss`)), `rope to the hand, horse ${i}`);
    });
    assert.notEqual(A.rig00.frames[5].join(), A.rig01.frames[5].join());
  });
  test("four hooves to be seen on every step", () => {
    for (let k = 0; k < 6; k++) assert.equal([...A.rig00.frames[k][21].slice(0, 27)].filter((c) => c === "k").length, 8, `frame ${k}`);
  });
  test("the turn about: the groom goes round in front of the horse a step a frame, whole on every one, and ends where the mirrored rig has him", () => {
    I.GROOMS.forEach((o, i) => {
      const at = (rows) => { const xs = rows.flatMap((r) => [...r].flatMap((ch, x) => (ch === o.coat ? [x] : []))); return { n: xs.length, x: xs.reduce((a, b) => a + b, 0) / xs.length }; };
      const f = A[`rig${i}0`].frames, path = [f[5], ...f.slice(9), f[5].map((r) => [...r].reverse().join(""))].map(at);
      assert.equal(path.length, I.TURN.length + 2);
      for (let k = 1; k < path.length; k++) {
        const step = path[k - 1].x - path[k].x;
        assert.ok(step > 0 && step <= 7, `groom ${i}, step ${k}: ${step} px`);
        assert.ok(path[k].n >= path[0].n - 2, `groom ${i} not behind the horse, step ${k}: ${path[k].n} of ${path[0].n}`);
      }
    });
  });
  test("the walk frames differ, the standing frames do not", () => {
    const f = A.rig00.frames;
    assert.notEqual(f[0].join(), f[2].join());
    assert.equal(new Set([5, 6, 7, 8].map((i) => f[i].join())).size, 1);
  });
  test("the merry-go-round carries children only when it may turn", () => {
    const skin = (f) => A.carousel.frames[f].join("").split("s").length - 1;
    for (let r = 0; r < 12; r++) {
      assert.equal(skin(r), 0, `empty, turn ${r}`);
      assert.ok(skin(12 + r) > 0, `ridden, turn ${r}`);
      const faces = A.carousel.frames[12 + r].join("\n").split("sks").length - 1;
      assert.ok(faces >= 2, `at least two of the three faces clear, turn ${r}: ${faces}`);
    }
  });
  test("the tower carries the plain cross, also under snow", () => {
    for (const f of A.tower.frames) assert.ok(f.slice(0, 3).join("").includes("C"), "the cross");
    const snow = A.towerSnow.frames[0]; // one pixel more each side
    assert.ok(!snow.slice(0, 3).join("").includes("n"), "the cross stays bare");
  });
  test("nothing is drawn but the tower, the merry-go-round, the square, its people and the horses", () => {
    const base = (n) => n.replace(/(Snow|Shades|Um|Wet|Wide|Mid|Narrow|Small)$/, "").replace(/^rig.*/, "rig");
    assert.deepEqual([...new Set(Object.keys(A).map(base))].sort(), ["carousel", "child", "grown", "hand", "judgeA", "judgeB", "parent", "rig", "square", "tower"]);
  });
});
