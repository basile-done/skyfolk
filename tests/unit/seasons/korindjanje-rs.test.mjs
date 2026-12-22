// Korinđanje: 6 January 2027 to 2031 and nothing on the days beside it, the
// scene of every time of day (no children in the small hours, one householder
// at one gate), the bag that only fills, the evening's way home to the other
// gate, the places beside a gate at the left end, the middle and the
// right end of a card, wherever a gate slides on the narrowest card, the
// bowl that stays full, the weather's plan and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "korindjanje-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", phase: "dusk", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const all = FAMILIES.flatMap((family) => BANDS.flatMap((band) => CELLS.map(([phase, rising]) => ctx({ family, band, phase, rising }))));

describe("Korinđanje on the calendar", () => {
  test("6 January 2027 to 2031, and nothing on the 5th or the 7th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 5), null, `${y}`);
      assert.deepEqual(beat(y, 1, 6), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 1, 7), null, `${y}`);
    }
  });
  test("the facts: Serbia, Vojvodina, no lead-up or afterglow, the day from the afternoon on", () => {
    assert.deepEqual(S.date.how, ["fixed", 1, 6, 1, 6]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["afternoon", "dusk", "night"]);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Vojvodina"]);
    assert.equal(S.name, "Korinđanje");
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story by time of day", () => {
  test("a scene for the small hours, the afternoon, dusk and the evening; none at dawn or in the morning", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })).scene), ["ready", null, null, "setout", "gate", "next"]);
  });
  test("no children in the small hours, in any weather", () => {
    for (const c of all.filter((c) => c.phase === "night" && c.rising)) {
      const p = I.plan(c);
      assert.deepEqual([p.scene, p.kids], ["ready", 0]);
    }
    assert.equal(I.plan(ctx({ phase: "afternoon" })).kids, 4);
  });
  test("the bag only fills: from one time of day to the next, and never below what the date has seen", () => {
    const seq = ["afternoon", "dusk", "night"].map((phase) => I.plan(ctx({ phase })));
    assert.deepEqual(seq.map((p) => [p.from, p.to]), [[0, 1], [1, 2], [2, 3]]);
    for (const phase of ["afternoon", "dusk", "night"]) for (let fill = 0; fill <= 3; fill++) {
      const p = I.plan(ctx({ phase }), { fill });
      assert.ok(p.from >= fill && p.to >= p.from && p.to <= 3, `${phase} ${fill}`);
    }
  });
  test("the evening: home is the other gate, as many as it holds; with no second gate, no homecoming", () => {
    assert.deepEqual(I.eveningRoute([4, 3]), { home: 1, n: 3 });
    assert.deepEqual(I.eveningRoute([3, 4]), { home: 1, n: 3 });
    assert.deepEqual(I.eveningRoute([4, 1]), { home: 1, n: 1 });
    assert.deepEqual(I.eveningRoute([4, 0]), { home: null, n: 4 });
    assert.deepEqual(I.eveningRoute([4]), { home: null, n: 4 });
  });
  test("the small hours: only the first gate shows the householder, every other one is shut and empty, in every band", () => {
    for (const c of all) {
      const p = I.plan(c);
      if (p.scene === "ready") assert.deepEqual([I.gateRest(p, 0), I.gateRest(p, 1)], [I.READY[0], 0], `${c.family} ${c.band}`);
      else if (p.scene) assert.deepEqual([I.gateRest(p, 0), I.gateRest(p, 1)], p.open ? [I.YARD, I.YARD] : [0, 0], `${c.family} ${c.band} ${c.phase}`);
    }
  });
  test("the small hours: the bowl only fills, a walnut at a time, up to the full bowl", () => {
    const inBowl = (f) => [...I.GATE[f][17].slice(44, 51)].filter((c) => c === "b" || c === "f").length;
    const n = [...I.READY, I.LOOK_UP].map(inBowl);
    assert.deepEqual(n, [4, 5, 5, 6, 6, 7, 7]);
    assert.equal(inBowl(I.FULL), 7);
  });
  test("the small hours: once the date has seen the bowl full, every later repeat starts from the full bowl", () => {
    for (const c of all.filter((c) => c.phase === "night" && c.rising)) {
      assert.equal(I.gateRest(I.plan(c), 0), I.READY[0]);
      const p = I.plan(c, { bowl: true });
      assert.deepEqual([I.gateRest(p, 0), I.gateRest(p, 1)], [I.FULL, 0], `${c.family} ${c.band}`);
    }
  });
});

describe("the places beside a gate", () => {
  const card0 = { l: 20, r: 400 }, gw = 116;
  test("at the left end, the middle and the right end: on the roomier side, facing the gate, clear of it and of each other", () => {
    const want = [[26, 1, -1], [152, -1, 1], [278, -1, 1]]; // gate x, side, walking direction
    for (const [gx, side, dir] of want) {
      for (const gap of [30, 38]) {
        const p = I.standing(card0.l, card0.r, gx, gw, gap);
        assert.deepEqual([p.side, p.dir], [side, dir], `${gx}`);
        assert.ok(p.xs.length >= 2, `${gx} ${gap}: ${p.xs.length}`);
        for (let i = 0; i < p.xs.length; i++) {
          const x = p.xs[i];
          assert.ok(x + 14 <= gx || x - 14 >= gx + gw, `${gx}: ${x} stands on the gate`);
          assert.ok(x + side * I.STEP >= card0.l && x + side * I.STEP <= card0.r, `${gx}: ${x} drops in off the card`);
          if (i) assert.equal(Math.abs(x - p.xs[i - 1]), gap);
        }
      }
    }
  });
  test("the narrowest card takes all four with the gate at its end, in the rain too", () => {
    for (const gap of [30, 38]) assert.equal(I.standing(0, I.MIN_W, I.MIN_W - 122, gw, gap).xs.length, 4, `${gap}`);
  });
  test("wherever the core slides a gate on the narrowest card, two children or more stand beside it, in the rain too", () => {
    // the gate's picture slides inside the card's box, 6 px in from each side
    for (const gap of [30, 38]) for (let gx = 6; gx <= I.MIN_W - 6 - gw; gx++) {
      const p = I.standing(0, I.MIN_W, gx, gw, gap);
      assert.ok(p.xs.length >= 2, `${gx} ${gap}: ${p.xs.length}`);
      for (const x of p.xs) assert.ok(x + p.side * I.STEP >= I.END && x + p.side * I.STEP <= I.MIN_W - I.END, `${gx}: ${x} drops in off the card`);
    }
    const mid = Math.round((I.MIN_W - gw) / 2);
    assert.ok(I.standing(0, I.MIN_W, mid, gw, 38).xs.length >= 2);
  });
});

describe("the weather", () => {
  test("rain and storm: wider places and a shorter song", () => {
    const dry = I.plan(ctx()), wet = I.plan(ctx({ family: "rain" }));
    assert.ok(wet.gap > dry.gap && wet.song < dry.song && wet.wet);
    assert.ok(I.plan(ctx({ family: "storm" })).hurry);
  });
  test("exceptional weather: one gate and a short song, the gifts still given", () => {
    const p = I.plan(ctx({ family: "exceptional" }));
    assert.equal(p.gates, 1);
    assert.ok(p.song < I.plan(ctx()).song);
    assert.equal(p.gifts.length, 4);
  });
  test("the window is lit at dusk and in fog, not on a clear afternoon or in the small hours (the householder stands before it)", () => {
    assert.ok(I.plan(ctx()).lit);
    assert.ok(I.plan(ctx({ phase: "afternoon", family: "fog" })).lit);
    assert.ok(!I.plan(ctx({ phase: "afternoon" })).lit);
    for (const family of FAMILIES) assert.ok(!I.plan(ctx({ family, phase: "night", rising: true })).lit, family);
  });
  test("the wind: scarf ends stream and notes drift from windy weather on", () => {
    assert.deepEqual(["sunny", "windy", "lightning-rainy"].map((condition, i) => I.plan(ctx({ condition, family: ["clear", "cloudy", "storm"][i] })).drift > 0), [false, true, true]);
  });
  test("a shawl over the householder's head in rain, storm and snow", () => {
    assert.deepEqual(FAMILIES.map((family) => I.plan(ctx({ family, phase: "night", rising: true })).shawl), [false, false, false, true, true, true, false, false]);
  });
  test("the gate is left open when warm; hands are rubbed in the cold", () => {
    assert.deepEqual(BANDS.map((band) => I.plan(ctx({ band })).open), [false, false, false, false, true, true]);
    assert.deepEqual(BANDS.map((band) => I.plan(ctx({ band })).cold), [true, true, false, false, false, false]);
  });
});

describe("the pictures", () => {
  test("every child has the same frames, and every pose the scene names exists", () => {
    for (const frames of Object.values(I.BODY)) assert.ok(frames.length > Math.max(...Object.values(I.FR)));
  });
  test("the bag hangs from the hand and is held out on it, its foot never below the boots", () => {
    const css = (rows) => 2 * rows.length + 4, kid = css(I.BODY.bearer[0]), bag = css(I.BAG[0]);
    for (const [k, [x, y]] of Object.entries(I.BAG_AT)) assert.ok(y + bag <= kid, `${k}: ${y + bag} > ${kid}`);
    // the neck (the bag's middle column, rows 0-1) at the hand of the pose
    const hand = (arm) => I.ARMS[arm].find((p) => p[2] === "s");
    for (const [k, arm] of [["hold", "hold"], ["give", "give"]]) {
      const [hx, hy] = hand(arm), [x, y] = I.BAG_AT[k];
      assert.ok(Math.abs(x + 2 + 8 - (2 + 2 * hx)) <= 4 && Math.abs(y + 2 + 2 - (2 + 2 * hy)) <= 6, k);
    }
  });
  test("eight bags (shut and held open), thirteen gates, each different from the next", () => {
    for (const [list, n] of [[I.BAG, 8], [I.GATE, 13]]) {
      assert.equal(list.length, n);
      assert.equal(new Set(list.map((f) => f.join("\n"))).size, n);
    }
  });
});
