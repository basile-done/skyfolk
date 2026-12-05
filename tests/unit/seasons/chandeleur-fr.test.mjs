// La Chandeleur (France, 2 February, the day only): the date, the sky
// reading for every weather (the punchline), each scene's starting state,
// the toss's chances and heights, the child's umbrella, the steam by band,
// and the sprite rules (the coin only where Mamie raises it).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("chandeleur-fr");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", phase: "afternoon", rising: false, ...o });
const fam = (f, o = {}) => ctx({ family: f, condition: FAMILIES[f], ...o });

describe("La Chandeleur on the calendar", () => {
  test("the day on 2 February 2027–2031, nothing on the 1st or the 3rd; no lead-up, no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 2, 2), ["chandeleur-fr", "day", 0], `${y}`);
      assert.equal(beat(y, 2, 1), null);
      assert.equal(beat(y, 2, 3), null);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
  test("the rule is DATE.fixed(2, 2); France, nationwide; snow caps on", () => {
    for (let y = 1950; y <= 2100; y += 7) {
      const [o] = S.date.occ(y);
      assert.equal(o.end, o.start);
      assert.equal(T.DAY.iso(o.start), `${y}-02-02`);
    }
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "La Chandeleur");
    const b = T.seasonFor(card({ seasonal_preview: "chandeleur-fr", preview: { date: "2026-08-15" } }));
    assert.deepEqual([b.id, b.part], ["chandeleur-fr", "day"]);
  });
});

describe("the sky reading (the punchline)", () => {
  const WANT = { clear: "sun", partly: "either", cloudy: "either", rain: "rain", storm: "rain", snow: "snow", fog: "dew", exceptional: "none" };
  test("every family × phase × band: the saying's omen; a clear night reads the stars", () => {
    for (const f of Object.keys(FAMILIES)) for (const phase of PHASES) for (const band of BANDS) {
      const want = f === "clear" && phase === "night" ? "stars" : WANT[f];
      assert.equal(I.omen(fam(f, { phase, band })), want, `${f} ${phase} ${band}`);
    }
    assert.equal(I.omen(fam("partly", { condition: "windy" })), "either");
  });
  test("the sign settles on the snowflake for sun and snow, the bud for rain and dew, nothing undecided", () => {
    assert.deepEqual([I.FACE.sun, I.FACE.snow, I.FACE.rain, I.FACE.dew], [0, 0, 1, 1]);
    assert.equal(I.FACE.either, undefined);
    assert.equal(I.FACE.stars, undefined);
  });
  test("the reading follows every toss, but not in exceptional weather or the small hours", () => {
    assert.equal(I.plan(fam("clear")).reading, true);
    assert.equal(I.plan(fam("cloudy", { phase: "night" })).reading, true);
    assert.equal(I.plan(fam("exceptional")).reading, false);
    assert.equal(I.plan(fam("fog", { phase: "night", rising: true })).reading, false);
  });
  test("a sunny 35 °C reads the same as a sunny frost: the sky, not the date or the heat", () => {
    assert.equal(I.plan(fam("clear", { band: "hot" })).omen, "sun");
    assert.equal(I.plan(fam("clear", { band: "freezing" })).omen, "sun");
  });
});

describe("the scenes", () => {
  const start = (c) => { const p = I.plan(c, () => 0.9); return [p.scene, p.stack0, p.wardrobe0, p.candles, p.lit]; };
  test("each phase starts from its own state; the night splits into the evening and the small hours", () => {
    assert.deepEqual(start(ctx({ phase: "dawn" })), ["dawn", 0, 0, 1, "k"]);
    assert.deepEqual(start(ctx({ phase: "morning" })), ["morning", 2, 0, 1, "k"]);
    assert.deepEqual(start(ctx({ phase: "afternoon" })), ["afternoon", 3, 1, 1, "k"]);
    assert.deepEqual(start(ctx({ phase: "dusk" })), ["dusk", 4, 1, 3, "none"]);
    assert.deepEqual(start(ctx({ phase: "night", rising: false })), ["evening", 5, 2, 3, "all"]);
    assert.deepEqual(start(ctx({ phase: "night", rising: null })), ["evening", 5, 2, 3, "all"]);
    assert.deepEqual(start(ctx({ phase: "night", rising: true })), ["small", 6, 2, 3, "k"]);
  });
  test("the beats: the batter at dawn, the box in the morning, the candles at dusk, no toss in the small hours", () => {
    const p = (o, r = 0.9) => I.plan(ctx(o), () => r);
    assert.equal(p({ phase: "dawn" }).stir, true);
    assert.equal(p({ phase: "morning" }).box, true);
    assert.equal(p({ phase: "dusk" }).light, true);
    assert.equal(p({ phase: "dusk" }).toWardrobe, true, "the first crêpe goes up at dusk every time");
    assert.equal(p({ phase: "afternoon" }, 0.9).toWardrobe, false);
    assert.equal(p({ phase: "afternoon" }, 0.1).toWardrobe, true);
    assert.equal(p({ phase: "afternoon" }, 0.9).eat, true);
    assert.equal(p({ phase: "afternoon" }, 0.9).again, true, "the stack comes back to its count");
    assert.equal(p({ phase: "night" }).eat, true);
    const small = p({ phase: "night", rising: true });
    assert.equal(small.toss, false);
    assert.equal(small.miss, false);
  });
  test("a storm and exceptional weather: one low toss, no wardrobe and no box", () => {
    for (const f of ["storm", "exceptional"]) for (const phase of ["morning", "afternoon", "dusk"]) {
      const p = I.plan(fam(f, { phase }), () => 0.1);
      assert.equal(p.toss, true);
      assert.equal(p.toWardrobe, false, `${f} ${phase}`);
      assert.equal(p.box, false);
      assert.equal(p.lift, 16);
      assert.equal(p.miss, false);
      assert.equal(p.gap, 16);
    }
  });
});

describe("the toss and the weather", () => {
  test("a miss: never in rain, storm or exceptional weather; at 0.3 one in the wind and none in the sun", () => {
    for (const f of ["rain", "storm", "exceptional"]) for (const r of [0, 0.1, 0.3]) assert.equal(I.plan(fam(f), () => r).miss, false, f);
    assert.equal(I.plan(fam("partly", { condition: "windy" }), () => 0.3).miss, true);
    assert.equal(I.plan(fam("partly", { condition: "windy-variant" }), () => 0.3).miss, true);
    assert.equal(I.plan(fam("clear"), () => 0.3).miss, false);
    assert.equal(I.plan(fam("clear"), () => 0.1).miss, true);
  });
  test("the wind carries the crêpe 14 px (the shared windOf: windy and storm); no drift otherwise", () => {
    assert.equal(Math.abs(I.plan(fam("partly", { condition: "windy" })).drift), 14);
    assert.equal(Math.abs(I.plan(fam("storm")).drift), 14);
    assert.equal(I.plan(fam("rain")).drift, 0);
    assert.equal(I.plan(fam("clear")).drift, 0);
    assert.equal(I.plan(fam("partly")).drift, 0);
  });
  test("a miss lands 14 to 22 px behind Mamie, from the plan's chance", () => {
    assert.equal(I.plan(fam("clear"), () => 0).missAt, 14);
    assert.equal(I.plan(fam("clear"), () => 0.5).missAt, 18);
    assert.equal(I.plan(fam("clear"), () => 0.999).missAt, 22);
  });
  test("the toss is low under the umbrella (× 0.4) and in exceptional weather; the card's room caps it", () => {
    assert.equal(I.plan(fam("clear")).lift, 40);
    for (const f of ["rain", "storm", "exceptional"]) assert.equal(I.plan(fam(f)).lift, 16);
    const P = I.plan(fam("clear")), wet = I.plan(fam("rain"));
    assert.equal(I.liftOf({ c: { room: 200 } }, P), 40);
    assert.equal(I.liftOf({ c: { room: 64 } }, P), 32);
    assert.equal(I.liftOf({ c: { room: 30 } }, P), 12);
    assert.equal(I.liftOf({ c: null }, P), 40);
    assert.equal(I.liftOf({ c: { room: 200 } }, wet), 16);
  });
  test("the umbrella is the child's in rain and storm, held forward; Mamie never gets one", () => {
    for (const f of Object.keys(FAMILIES)) {
      const p = I.plan(fam(f));
      assert.deepEqual(p.umbrella, f === "rain" || f === "storm" ? [4, -32] : null, f); // the canopy above Mamie's head
      assert.equal(p.gap, f === "rain" || f === "storm" || f === "exceptional" ? 16 : 22);
    }
  });
  test("steam by band: freezing 4, cold 3, cool 2 at dawn, dusk and night only, none from mild up", () => {
    for (const phase of PHASES) {
      const st = (band) => I.plan(ctx({ band, phase })).steam;
      assert.equal(st("freezing"), 4);
      assert.equal(st("cold"), 3);
      assert.equal(st("cool"), phase === "morning" || phase === "afternoon" ? 0 : 2, phase);
      for (const b of ["mild", "warm", "hot"]) assert.equal(st(b), 0);
    }
  });
  test("the candle's flame: still in rain, leaning in the wind and far in a storm, two shapes otherwise; its glow by night, at dusk, in fog and storm", () => {
    assert.equal(I.plan(fam("rain")).flame, 1);
    assert.equal(I.plan(fam("partly", { condition: "windy" })).flame, 3);
    assert.equal(I.plan(fam("storm")).flame, 4);
    assert.equal(I.plan(fam("clear")).flame, null);
    assert.equal(I.plan(fam("clear", { phase: "night" })).glow, 0.7);
    assert.equal(I.plan(fam("clear", { phase: "dusk" })).glow, 0.7);
    assert.equal(I.plan(fam("fog")).glow, 0.5);
    assert.equal(I.plan(fam("storm")).glow, 0.5);
    assert.equal(I.plan(fam("clear")).glow, 0);
  });
});

describe("the sprites", () => {
  const size = (fr) => [fr[0][0].length, fr[0].length, fr.length];
  test("sizes and frame counts; every frame of a sprite the same size", () => {
    assert.deepEqual(size(I.COOK), [16, 20, 14]);
    assert.deepEqual(size(I.CHILD), [12, 15, 17]);
    assert.deepEqual(size(I.CHILD_CARRY), [12, 15, 17]);
    assert.deepEqual(size(I.CREPE), [10, 4, 5]);
    assert.deepEqual(size(I.HELD), [6, 3, 4]);
    assert.deepEqual(size([I.BOX]), [8, 6, 1]);
    assert.deepEqual(size(I.PACKBOX), [8, 6, 6]);
    assert.deepEqual(size(I.SANTON), [8, 10, 6]);
    assert.deepEqual(size([I.SPARKLE]), [5, 5, 1]);
    assert.deepEqual(size(I.SIGN), [9, 9, 3]);
    assert.deepEqual(size(I.KITCHEN), [22, 11, 7]);
    assert.deepEqual(size(I.ARMOIRE), [22, 28, 4]);
    assert.deepEqual(size(I.CANDLE), [5, 12, 5]);
    for (const [k, d] of Object.entries(I.ART)) for (const f of d.frames) {
      assert.equal(f.length, d.frames[0].length, k);
      for (const r of f) assert.equal(r.length, d.frames[0][0].length, k);
    }
  });
  test("the overlays sit on the outlined grid of the body", () => {
    for (const [o, b] of [["cookSnow", "cook"], ["cookShades", "cook"], ["childSnow", "child"], ["childShades", "child"]]) {
      const O = I.ART[o].frames, B = I.ART[b].frames;
      assert.equal(O.length, B.length, o);
      assert.deepEqual([O[0][0].length, O[0].length], [B[0][0].length + 2, B[0].length + 2], o);
      assert.equal(I.ART[o].ring, false);
    }
  });
  test("the coin shows in Mamie's frames 6, 7, 8 and 11 only", () => {
    I.COOK.forEach((f, i) => assert.equal(f.join("").includes("c"), [6, 7, 8, 11].includes(i), `frame ${i}`));
  });
  test("the kitchen's stack grows by one crêpe a frame; the wardrobe's top holds the box and the crêpe", () => {
    const count = (f) => f.filter((r) => /p/.test(r.slice(10))).length;
    I.KITCHEN.forEach((f, n) => assert.equal(count(f), n));
    const top = (f) => f.slice(0, 4).join("");
    assert.deepEqual(I.ARMOIRE.map((f) => [/x/.test(top(f)), /p/.test(top(f))]), [[false, false], [true, false], [true, true], [false, true]]);
  });
  test("the candle's two lit shapes have the same pixels and colours (a flame never flickers in brightness)", () => {
    const tally = (f) => [...f.join("")].filter((c) => c === "f" || c === "F").sort().join("");
    assert.equal(tally(I.CANDLE[1]), tally(I.CANDLE[2]));
    assert.equal(tally(I.CANDLE[0]), "");
  });
  test("no sprite uses a colour outside its palette", () => {
    for (const [k, d] of Object.entries(I.ART)) {
      assert.equal(d.pal, I.CH_PAL, k);
      for (const f of d.frames) for (const r of f) for (const c of r) assert.ok(c === "." || c in I.CH_PAL, `${k}: ${c}`);
    }
  });
  test("the dark glasses stay on when they look up (frame 10: the eye row one higher)", () => {
    for (const k of ["cookShades", "childShades"]) I.ART[k].frames.forEach((f, i) => assert.ok(/[^.]/.test(f.join("")), `${k} ${i}`));
  });
  test("the crib put away: four santons (a shepherd, a miller, the ox, the donkey), each wrapped in paper; the box fills one by one and closes", () => {
    assert.deepEqual(I.SANTONS, [0, 1, 2, 3]);
    assert.deepEqual(I.WRAPPED, [4, 4, 5, 5], "the figures wrapped standing, the animals low");
    for (const k of I.WRAPPED) assert.ok(/q/.test(I.SANTON[k].join("")) && !/[sbnDu]/.test(I.SANTON[k].join("")), `wrapped ${k}: paper only`);
    for (const k of I.SANTONS) assert.ok(!/q/.test(I.SANTON[k].join("")), `santon ${k}: no paper`);
    // each santon is about as tall as the child's waist, and stands on the bottom row
    for (const f of I.SANTON) assert.ok(/[^.]/.test(f[f.length - 1]), "on the bottom row");
    const paper = (f) => [...f.join("")].filter((c) => c === "q" || c === "Q").length;
    for (let k = 1; k <= 4; k++) assert.ok(paper(I.PACKBOX[k]) > paper(I.PACKBOX[k - 1]), `box ${k}`);
    assert.deepEqual(I.PACKBOX[5], I.BOX, "the closed box is the box that goes up");
    assert.equal(I.WRAP, 14);
    assert.deepEqual(I.PAT, [15, 16]);
    assert.deepEqual(size(I.HELD.slice(2)), [6, 3, 2], "a wrapped figure and a wrapped animal in the child's hands");
  });
  test("the crib's row fits right of the wardrobe and its chair, and Mamie past it on a card of PACK.card px", () => {
    const S = { armoire: (I.ARMOIRE[0][0].length + 2) * 2, santon: (I.SANTON[0][0].length + 2) * 2, box: (I.PACKBOX[0][0].length + 2) * 2 };
    assert.ok(I.PACK.at >= 8 + S.armoire, "after the wardrobe's box");
    assert.equal(I.PACK.box, S.box);
    assert.ok(I.PACK.work - 14 >= I.PACK.box - 4 && I.PACK.work + 14 <= I.PACK.first + 4, "the child's place between the box and the first santon");
    assert.equal(I.PACK.w, I.PACK.first + I.PACK.step * (I.SANTONS.length - 1) + S.santon);
    assert.ok(I.PACK.step >= S.santon, "the santons do not overlap");
    assert.ok(I.PACK.at + I.PACK.w + 22 + 18 + 26 <= I.PACK.card, "Mamie past the row, inside the card");
    assert.ok(I.PACK_WAIT >= 20000, "the child is held at the stop for the whole packing act (about 15 s), past groupPass's default 12 s");
  });
  test("the sign's faces: a blue snowflake, a seedling on cream; the edge-on frame neither face's colour", () => {
    assert.ok(/u/.test(I.SIGN[0].join("")) && !/[gw]/.test(I.SIGN[0].join("")));
    assert.ok(/e/.test(I.SIGN[1].join("")) && /E/.test(I.SIGN[1].join("")));
    assert.ok(!/[ugvE]/.test(I.SIGN[2].join("")));
  });
});
