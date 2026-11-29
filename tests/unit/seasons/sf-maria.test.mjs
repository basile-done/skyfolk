// Sfânta Maria and Ziua Marinei (15 August): the five-day window on the
// calendar, the story's choices per part and weather (pilgrims, sailors, the
// ship), the card picks, and the sprite rules (sizes, frames, no crosses).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("sf-maria");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Sfânta Maria on the calendar: lead-up 13–14 Aug, the day 15 Aug, afterglow 16–17 Aug", () => {
  test("every date from 11 to 19 Aug", () => {
    assert.equal(beat(2026, 8, 12), null);
    assert.deepEqual(beat(2026, 8, 13), ["sf-maria", "lead", 0]);
    assert.deepEqual(beat(2026, 8, 14), ["sf-maria", "lead", 1]);
    assert.deepEqual(beat(2026, 8, 15), ["sf-maria", "day", 0]);
    assert.deepEqual(beat(2026, 8, 16), ["sf-maria", "after", 0]);
    assert.deepEqual(beat(2026, 8, 17), ["sf-maria", "after", 1]);
    assert.equal(beat(2026, 8, 18), null);
    assert.equal(beat(2026, 8, 11), null);
  });
  test("every year 2026–2040: the day is 15 Aug", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.deepEqual(beat(y, 8, 15), ["sf-maria", "day", 0], `${y}`);
      assert.equal(beat(y, 8, 18), null);
    }
  });
  test("the countdown and the count from the day", () => {
    const l = T.resolveDate(T.DAY.num(2026, 8, 13), [S]), a = T.resolveDate(T.DAY.num(2026, 8, 17), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [2, 2]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("seasonal_preview picks each beat; snow caps whenever it snows (southern winter)", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-03-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("sf-maria:lead:1"), ["lead", 1]);
    assert.deepEqual(pick("sf-maria:after:1"), ["after", 1]);
    assert.deepEqual(pick("sf-maria"), ["day", 0]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Sfânta Maria");
    assert.deepEqual([S.selftest.part, S.selftest.weather.condition, S.selftest.caps], ["day", "snowy", true]);
  });
});

describe("the story", () => {
  const ctx = (o) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", ...o });
  test("wind: still in rain, a breeze, windy, storm", () => {
    assert.equal(I.windOf(ctx({ family: "rain", condition: "rainy" })), 0);
    assert.equal(I.windOf(ctx()), 1);
    assert.equal(I.windOf(ctx({ family: "partly", condition: "windy" })), 2);
    assert.equal(I.windOf(ctx({ family: "partly", condition: "windy-variant" })), 2);
    assert.equal(I.windOf(ctx({ family: "storm", condition: "lightning-rainy" })), 3);
    assert.equal(I.windOf(null), 1);
  });
  test("sails: reefed in a storm, full in the wind, slack in calm heat (towed), else normal; the ship's speed follows", () => {
    assert.equal(I.sailsOf(ctx({ family: "storm", condition: "lightning-rainy", band: "hot" })), "reef");
    assert.equal(I.sailsOf(ctx({ family: "partly", condition: "windy", band: "hot" })), "full");
    assert.equal(I.sailsOf(ctx({ band: "hot" })), "slack");
    assert.equal(I.sailsOf(ctx({ band: "hot", family: "cloudy", condition: "cloudy" })), "normal", "hot under clouds: not the calm of a blazing day");
    assert.equal(I.sailsOf(ctx({ band: "warm" })), "normal");
    const M = I.SHIP_MS;
    assert.ok(M.full < M.reef && M.reef < M.normal && M.normal < M.slack && M.slack <= M.far, "faster in the wind, slowest when towed or far off");
    for (const ms of Object.values(M)) assert.ok(ms >= 10000 && ms <= 25000, "a sequence of 10–25 s");
  });
  test("daylight: lanterns from dusk and in fog; the quiet beat of the day at dusk and night only", () => {
    for (const phase of ["dusk", "night"]) { assert.equal(I.lampOn(ctx({ phase })), true); assert.equal(I.quiet(ctx({ phase })), true); }
    for (const phase of ["dawn", "morning", "afternoon"]) { assert.equal(I.lampOn(ctx({ phase })), false); assert.equal(I.quiet(ctx({ phase })), false); }
    assert.equal(I.lampOn(ctx({ family: "fog", condition: "fog" })), true);
    assert.equal(I.quiet(ctx({ part: "lead", phase: "night" })), false, "only the day has the quiet beat");
  });
  test("the sailors' clothes: oilskins in rain and storm, pea coats in the cold, else stripes", () => {
    assert.equal(I.dressOf(ctx({ family: "rain" })), "oilskin");
    assert.equal(I.dressOf(ctx({ family: "storm", band: "cold" })), "oilskin");
    assert.equal(I.dressOf(ctx({ band: "cold" })), "peacoat");
    assert.equal(I.dressOf(ctx({ band: "freezing", family: "snow" })), "peacoat");
    for (const band of ["cool", "mild", "warm", "hot"]) assert.equal(I.dressOf(ctx({ band })), "stripes", band);
  });
  test("the bunting goes up (2, then 4 cards), is on 6 on the day, comes down the day after and is gone on the last day", () => {
    assert.deepEqual(I.flagPlan(ctx({ part: "lead", dayIndex: 0 })), { max: 2, down: false });
    assert.deepEqual(I.flagPlan(ctx({ part: "lead", dayIndex: 1 })), { max: 4, down: false });
    assert.deepEqual(I.flagPlan(ctx({ part: "day" })), { max: 6, down: false });
    assert.deepEqual(I.flagPlan(ctx({ part: "after", dayIndex: 0 })), { max: 4, down: true });
    assert.equal(I.flagPlan(ctx({ part: "after", dayIndex: 1 })).max, 0);
  });
  test("the walkers: always left to right on the way there, home right to left; more of them as the day nears; the woman walks last", () => {
    assert.equal(I.walkDir(ctx({ part: "lead" })), 1);
    assert.equal(I.walkDir(ctx({ part: "day" })), 1);
    assert.equal(I.walkDir(ctx({ part: "after" })), -1);
    const n = (o, pass) => I.walkersFor(ctx(o), pass);
    assert.deepEqual([n({ part: "lead", dayIndex: 0 }, 1).length, n({ part: "lead", dayIndex: 0 }, 2).length], [1, 2], "one, then two");
    assert.deepEqual([n({ part: "lead", dayIndex: 1 }, 1).length, n({ part: "lead", dayIndex: 1 }, 2).length], [3, 2], "two or three");
    assert.equal(n({ part: "day", phase: "night" }, 1).length, 3);
    for (const [o, p] of [[{ part: "lead", dayIndex: 1 }, 1], [{ part: "day" }, 2], [{ part: "lead", dayIndex: 0 }, 2]]) assert.equal(n(o, p).at(-1), "woman", "she lays the flowers: last in line");
    for (const p of [1, 2]) assert.ok(n({ part: "after", dayIndex: 1 }, p).every((k) => k.endsWith("0")), "going home: the hat is put away, the flowers laid");
  });
  test("the day's scenes rotate (climb, tug-of-war, wave); no tug-of-war in a storm", () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6].map((p) => I.dayScene(ctx(), p)), ["climb", "tug", "wave", "climb", "tug", "wave"]);
    const storm = ctx({ family: "storm", condition: "lightning-rainy" });
    assert.ok([1, 2, 3].every((p) => I.dayScene(storm, p) !== "tug"));
  });
  test("the swallows gather on the wire after the day: a few, then more, and on the last day they take off together", () => {
    assert.equal(I.swallowsFor(ctx({ part: "day" })), null);
    const a = I.swallowsFor(ctx({ part: "after", dayIndex: 0 })), b = I.swallowsFor(ctx({ part: "after", dayIndex: 1 }));
    assert.ok(a.start < a.max && a.max <= b.start + 1 && b.start < b.max, JSON.stringify([a, b]));
    assert.deepEqual([a.fly, b.fly], [false, true]);
  });
  test("flags along a string: spaced, inside, the patterns mixed; they stream harder in the wind", () => {
    const f = I.flagsAlong(300, 0);
    assert.equal(f.length, Math.floor(288 / 14));
    for (let i = 1; i < f.length; i++) { assert.ok(f[i].x - f[i - 1].x >= 13); assert.notEqual(f[i].k, f[i - 1].k); }
    assert.ok(f[0].x > 2 && f.at(-1).x < 298);
    assert.ok(I.flagsAlong(40).length >= 2);
    assert.notEqual(I.flagsAlong(300, 0)[0].k, I.flagsAlong(300, 1)[0].k, "cards differ");
    for (let i = 1; i < I.FLAP.length; i++) assert.ok(I.FLAP[i].ms < I.FLAP[i - 1].ms && I.FLAP[i].base >= I.FLAP[i - 1].base);
    assert.equal(I.FLAP[0].base, 0, "limp in the rain");
  });
});

describe("cards for the scenes", () => {
  const c = (l, top, w = 150, h = 100) => ({ l, r: l + w, left: l, top, width: w, height: h, el: {} });
  test("tug-of-war: two cards side by side with a gap; the upper pair; none if they are far apart or at different heights", () => {
    const a = c(20, 120), b = c(180, 122), d = c(20, 300), e = c(180, 300), far = c(500, 120);
    assert.deepEqual(I.tugPair([d, e, a, b, far]), { A: a, B: b });
    assert.equal(I.tugPair([a, c(180, 170)]), null, "different heights");
    assert.equal(I.tugPair([a, far]), null, "too far apart");
    assert.equal(I.tugPair([a, c(172, 120)]), null, "no gap: they touch");
    assert.equal(I.tugPair([c(20, 120, 50), b]), null, "too narrow to stand on");
  });
  test("climbing: a tall card whose edge is on screen; the top-most", () => {
    const low = c(100, 720), short = c(100, 100, 150, 40), top = c(300, 150), edge = c(0, 120);
    assert.equal(I.climbable([low, short, top, edge], 1, 1280, 800), top, "the card at the screen edge cannot be climbed from the left");
    assert.equal(I.climbable([edge], -1, 1280, 800), edge, "but from the right");
    assert.equal(I.climbable([low, short], 1, 1280, 800), null);
  });
  test("the walkers never turn round: the route is cut at the first leg the other way", () => {
    const g = (x0, x1) => ({ x0, x1, y: 100 });
    assert.deepEqual(I.sameWay([g(10, 100), g(130, 200), g(180, 90), g(240, 300)], 1), [g(10, 100), g(130, 200)]);
    assert.deepEqual(I.sameWay([g(300, 200), g(170, 60)], -1), [g(300, 200), g(170, 60)]);
    assert.equal(I.sameWay([g(10, 100)], -1), null);
    assert.equal(I.sameWay(null, 1), null);
  });
  test("keepChoice: the chosen cards stay, topped up with the top-most ones that fit", () => {
    const a = c(0, 100), b = c(0, 200), d = c(300, 150), chosen = new Set();
    assert.deepEqual(I.keepChoice([b, a, d], chosen, 2), [a, d]);
    assert.deepEqual(I.keepChoice([b, a, d], chosen, 2, (x) => x !== a), [a, d], "kept once chosen");
    assert.deepEqual(I.keepChoice([b], new Set(), 2, (x) => x !== b), []);
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("characters at Santa's scale: walkers 12 × 20 (the child 10 × 16), six frames for the walk", () => {
    for (const k of ["WOMAN", "WOMAN0", "MAN", "MAN0"]) { assert.deepEqual(size(I[k]), [12, 20], k); assert.equal(I[k].length, 6, k); }
    assert.deepEqual(size(I.KID), [10, 16]);
    assert.notDeepEqual(I.WOMAN[0], I.WOMAN0[0], "the flowers are laid down");
    assert.ok(I.WOMAN[0].join("").includes("p") && !I.WOMAN0[0].join("").includes("p"));
    assert.ok(I.MAN[0].join("").includes("t") && !I.MAN0[0].join("").includes("t"), "the hat is put away");
  });
  test("the sailor: 12 × 20, walk, jump, slip, wave, climb, pull and hold-on frames; oilskins and the pea coat only recolour him", () => {
    assert.deepEqual(size(I.SAILOR), [12, 20]);
    assert.equal(I.SAILOR.length, 13);
    assert.deepEqual(I.SF, { walk: 4, jump: 4, slip: 5, wave: 6, climb: 8, pull: 10, hold: 12 });
    assert.notDeepEqual(I.SAILOR[I.SF.wave], I.SAILOR[I.SF.wave + 1], "the wave moves");
    assert.notDeepEqual(I.SAILOR[I.SF.pull], I.SAILOR[I.SF.pull + 1]);
    for (const k of Object.keys(I.SM_PAL)) if (I.OILSKIN[k] !== I.SM_PAL[k] || I.PEACOAT[k] !== I.SM_PAL[k]) assert.ok("cmxNG".includes(k), `only the clothes change (${k})`);
    assert.equal(I.ART.sailorRain.frames, I.ART.sailor.frames);
    assert.notEqual(I.OILSKIN.m, I.SM_PAL.m);
    assert.notEqual(I.PEACOAT.G, I.SM_PAL.G, "gold buttons on the pea coat");
  });
  test("the brig: 46 × 30, two frames (the flags flutter) for each sail plan; dressed with flags; the night palette lights the portholes", () => {
    for (const k of ["full", "normal", "slack", "reef"]) {
      assert.equal(I.SHIP[k].length, 2, k);
      assert.deepEqual(size(I.SHIP[k]), [I.SHIP_W, I.SHIP_H], k);
    }
    assert.notDeepEqual(I.SHIP.full[0], I.SHIP.full[1], "flags flutter");
    const sail = (f) => f.join("").split("").filter((ch) => ch === "c" || ch === "C").length;
    assert.ok(sail(I.SHIP.reef[0]) < sail(I.SHIP.normal[0]) / 2, "reefed: much less sail");
    assert.ok(sail(I.SHIP.full[0]) > sail(I.SHIP.normal[0]), "full: bellied");
    assert.ok(I.SHIP.normal[0].join("").split("j").length - 1 >= 7, "a row of portholes");
    assert.notEqual(I.NIGHT.j, I.SM_PAL.j);
    assert.equal(I.ART.shipFar.scale, 1, "far off: small");
  });
  test("signal flags: patterns without crosses (Oscar, Papa, November, Uniform, Yankee, Bravo), 5 × 4", () => {
    assert.deepEqual(I.SIGNAL_KEYS, ["O", "P", "N", "U", "Y", "B"]);
    for (const k of ["M", "V", "X"]) assert.ok(!(k in I.SIGNALS), `no cross flag ${k}`);
    for (const [k, f] of Object.entries(I.SIGNALS)) {
      assert.deepEqual(size([f]), [5, 4], k);
      // no row and column both filled with one colour through the middle (a cross)
      const mid = f[1][2];
      assert.ok(!(f.every((r) => r[2] === mid) && f[1] === mid.repeat(5)), `${k}: a cross`);
    }
  });
  test("small things fit on a card: 5–16 px wide", () => {
    for (const k of ["PAPER_BOAT", "BASKET", "BOUQUET", "BASIL", "HAT", "LANTERN", "SWALLOW"]) {
      const [w, h] = size([I[k]]);
      assert.ok(w >= 4 && w <= 16 && h >= 4 && h <= 10, `${k}: ${w} × ${h}`);
    }
    assert.deepEqual(size([I.LIGHTHOUSE]), [8, 17]);
    assert.deepEqual(size([I.WAVES]), [16, 8]);
  });
  test("snow overlays: on the outlined grid of their character, only white, only near the top", () => {
    for (const [base, snow] of [["woman", "womanSnow"], ["man", "manSnow"], ["man0", "man0Snow"], ["kid", "kidSnow"], ["sailor", "sailorSnow"]]) {
      const b = I.ART[base].frames, s = I.ART[snow].frames;
      assert.equal(s.length, b.length, snow);
      assert.deepEqual(size(s), [b[0][0].length + 2, b[0].length + 2], snow);
      for (const f of s) for (const [y, r] of f.entries()) { assert.match(r, /^[.n]*$/); if (r.includes("n")) assert.ok(y <= 8, `${snow}: row ${y}`); }
    }
  });
});
