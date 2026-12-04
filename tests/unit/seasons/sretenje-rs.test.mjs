// Sretenje: the window on the calendar (two main days, 15 and 16 February,
// no lead-up or afterglow), the verdict and the shadow from the sky alone
// (plan), what the second day changes, the bear's looks (no umbrella, shades
// or glow) and the sprite rules (the cottage has no blue, the shadow's colour
// is the shadow's only).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("sretenje-rs");
const I = S.internals;
// Its own beat on a local date, this season alone (other holidays must not change this test).
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const RISING = { night: false, dawn: true, morning: true, afternoon: false, dusk: false };
const ctx = (o = {}) => ({ family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, part: "day", dayIndex: 0, dark: false, ...o });
const every = function* () {
  for (const [family, condition] of Object.entries(FAMILIES)) for (const phase of PHASES) for (const band of BANDS) for (const dayIndex of [0, 1]) yield ctx({ family, condition, phase, band, dayIndex, rising: RISING[phase] });
};

describe("Sretenje on the calendar", () => {
  test("15 and 16 February are its two main days; nothing on 14 or 17 February (2027–2031)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 2, 14), null, `${y}-02-14`);
      assert.deepEqual(beat(y, 2, 15), ["sretenje-rs", "day", 0], `${y}-02-15`);
      assert.deepEqual(beat(y, 2, 16), ["sretenje-rs", "day", 1], `${y}-02-16`);
      assert.equal(beat(y, 2, 17), null, `${y}-02-17`);
    }
  });
  test("the facts: a fixed rule 15–16 Feb, no lead-up or afterglow, no phase limits, Serbia, nationwide, snow caps on", () => {
    assert.deepEqual([...S.date.how], ["fixed", 2, 15, 2, 16]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
  });
  test("on with the Serbian calendar, off on a card that keeps the Romanian set; seasonal_preview picks each main day", () => {
    const on = (cfg) => { const b = T.seasonFor(card({ ...cfg, preview: { date: "2027-02-15" } })); return b ? b.id : null; };
    assert.equal(on({ shows: { cultures: ["serbia"] } }), "sretenje-rs");
    assert.equal(on({ seasons: { "sretenje-rs": true } }), "sretenje-rs");
    assert.notEqual(on({}), "sretenje-rs");
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick("sretenje-rs"), ["sretenje-rs", "day", 0]);
    assert.deepEqual(pick("sretenje-rs:day:1"), ["sretenje-rs", "day", 1]);
  });
  test("through the card on its real dates (this show alone)", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only("sretenje-rs"), preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2027-02-15"), ["sretenje-rs", "day", 0]);
    assert.deepEqual(at("2027-02-16"), ["sretenje-rs", "day", 1]);
    assert.equal(at("2027-02-14"), null);
    assert.equal(at("2027-02-17"), null);
  });
  test("the self-test looks for the bear on a sunny morning and for the den", () => {
    assert.equal(S.selftest.part, "day");
    assert.deepEqual(S.selftest.weather, { condition: "sunny", phase: "morning" });
    assert.equal(S.selftest.actor.select, '[data-sf-actor="bear"]');
    assert.deepEqual([S.selftest.decor.id, S.selftest.decor.min], ["den", 1]);
  });
});

describe("the verdict comes from the sky only", () => {
  // condition × phase → [verdict, shadow], for every band and both days
  const N = ["none", "none"], W = ["winter", "now"], S = ["spring", "none"];
  const TABLE = {
    //                 night  dawn                morning          afternoon        dusk
    sunny:            [N,     ["winter", "grow"], W,               W,               W],
    partlycloudy:     [N,     ["winter", "late"], ["winter", "late"], ["winter", "late"], ["winter", "late"]],
    cloudy:           [N,     S,                  S,               S,               S],
    rainy:            [N,     S,                  S,               S,               S],
    "lightning-rainy": [N,    S,                  S,               S,               S],
    snowy:            [N,     S,                  S,               S,               S],
    fog:              [N,     S,                  S,               S,               S],
    exceptional:      [N,     S,                  S,               S,               S],
  };
  test("the verdict and the shadow by condition and phase (a literal table); the band and the day never change them", () => {
    assert.deepEqual(Object.keys(TABLE).sort(), Object.values(FAMILIES).sort());
    for (const c of every()) {
      const p = I.plan(c), want = TABLE[c.condition][PHASES.indexOf(c.phase)];
      assert.deepEqual([p.verdict, p.shadow], want, JSON.stringify(c));
    }
    assert.equal(I.plan(ctx({ phase: "dawn" })).len, "long");
    assert.equal(I.plan(ctx({ phase: "dusk", rising: false })).len, "long");
    assert.equal(I.plan(ctx({ phase: "morning" })).len, "mid");
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false })).len, "mid");
  });
  test("the sun is on the left while it rises, on the right while it sets; the shadow points away from it", () => {
    assert.equal(I.plan(ctx({ rising: true })).sunSide, -1);
    assert.equal(I.plan(ctx({ rising: false })).sunSide, 1);
    assert.equal(I.plan(ctx({ rising: true })).shadowWorld, 1);
    assert.equal(I.plan(ctx({ rising: false, phase: "dusk" })).shadowWorld, -1);
    // without a sun entity (rising unknown): from the phase
    assert.equal(I.plan(ctx({ rising: null, phase: "dawn" })).sunSide, -1);
    assert.equal(I.plan(ctx({ rising: null, phase: "afternoon" })).sunSide, 1);
  });
  test("the den's end: on the sun's side by day (the bear walks out the way its shadow points), either end at night", () => {
    assert.equal(I.plan(ctx({ phase: "morning", rising: true })).denLeft, true);
    assert.equal(I.plan(ctx({ phase: "dawn", rising: true, family: "cloudy" })).denLeft, true);
    assert.equal(I.plan(ctx({ phase: "dusk", rising: false })).denLeft, false);
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false, family: "fog" })).denLeft, false);
    assert.equal(I.plan(ctx({ phase: "night", rising: false })).denLeft, null);
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).denLeft, null);
    for (const c of every()) { const p = I.plan(c); if (p.denLeft != null) assert.equal(p.shadowWorld, p.denLeft ? 1 : -1, JSON.stringify(c)); }
  });
  test("no clock: the plan reads no time of day other than the phase and the sun's way", () => {
    const a = I.plan(ctx({ date: new Date(2027, 1, 15, 3) })), b = I.plan(ctx({ date: new Date(2027, 1, 15, 15) }));
    assert.deepEqual(a, b);
  });
});

describe("what the day and the weather change", () => {
  test("day 1 the first time out, day 2 the second look: the candle burned lower, old tracks (not under new snow)", () => {
    assert.equal(I.plan(ctx({ dayIndex: 0 })).entry, "first");
    assert.equal(I.plan(ctx({ dayIndex: 1 })).entry, "second");
    assert.equal(I.plan(ctx({ dayIndex: 0 })).candle, 1);
    assert.equal(I.plan(ctx({ dayIndex: 1 })).candle, 2);
    for (const c of every()) assert.equal(I.plan(c).tracks, c.dayIndex === 1 && c.family !== "snow", JSON.stringify(c));
  });
  test("the shoot (spring only): frame 0 to 1 on day 1, 1 to 2 on day 2, the frosted one when freezing", () => {
    const sp = (o) => I.plan(ctx({ family: "cloudy", condition: "cloudy", ...o })).sprout;
    assert.deepEqual(sp({ dayIndex: 0 }), { from: 0, to: 1 });
    assert.deepEqual(sp({ dayIndex: 1 }), { from: 1, to: 2 });
    assert.deepEqual(sp({ dayIndex: 0, band: "freezing" }), { from: 0, to: 3 });
    assert.deepEqual(sp({ dayIndex: 1, band: "freezing" }), { from: 1, to: 3 });
    assert.equal(I.plan(ctx()).sprout, null, "no shoot in winter");
    assert.equal(I.plan(ctx({ phase: "night", rising: false, family: "cloudy" })).sprout, null, "nor at night");
  });
  test("flakes only for winter in the freezing, cold and cool bands; chimney smoke in those bands; icicles when freezing", () => {
    for (const c of every()) {
      const p = I.plan(c), coldish = ["freezing", "cold", "cool"].includes(c.band);
      assert.equal(p.flakes, p.verdict === "winter" && coldish, JSON.stringify(c));
      assert.equal(p.smoke, coldish);
      assert.equal(p.icicles, c.band === "freezing");
    }
  });
  test("the candle's glow: 44 px by day, 52 at dusk, 60 at night, in fog, in a storm and in exceptional weather", () => {
    assert.equal(I.plan(ctx()).glow, 44);
    assert.equal(I.plan(ctx({ phase: "dusk", rising: false })).glow, 52);
    assert.equal(I.plan(ctx({ phase: "night", rising: false })).glow, 60);
    for (const family of ["fog", "storm", "exceptional"]) assert.equal(I.plan(ctx({ family })).glow, 60, family);
    assert.ok(I.plan(ctx({ family: "storm" })).glow > I.plan(ctx()).glow, "larger in a storm than on a sunny morning");
  });
  test("the heat: it pants instead of standing and goes back unhurried; warm: a little slower", () => {
    assert.equal(I.plan(ctx({ band: "hot" })).stand, I.F.PANT);
    assert.equal(I.plan(ctx({ band: "mild" })).stand, I.F.STAND);
    assert.ok(I.plan(ctx({ band: "hot" })).back < I.plan(ctx()).back);
    assert.ok(I.plan(ctx({ band: "warm" })).speed < I.plan(ctx()).speed);
    assert.ok(I.plan(ctx({ dayIndex: 1 })).speed > I.plan(ctx()).speed, "day 2 comes out briskly");
  });
  test("the walk off: a storm or exceptional weather one card, fog one or two, else two or four; the dusk visit to the cottage in spring only", () => {
    const max = (o) => I.plan(ctx({ family: "cloudy", ...o })).max;
    assert.equal(max({ family: "storm" }), 1);
    assert.equal(max({ family: "exceptional" }), 1);
    assert.equal(max({ family: "fog" }), 2);
    assert.equal(max({ family: "fog", dayIndex: 1 }), 3);
    assert.equal(max({}), 2);
    assert.equal(max({ dayIndex: 1 }), 4);
    assert.equal(I.plan(ctx({ family: "cloudy", phase: "dusk", rising: false })).visit, true);
    assert.equal(I.plan(ctx({ phase: "dusk", rising: false })).visit, false);
  });
  test("the bear's looks: never an umbrella, shades or glow (no option for them), no sweat; breath in the cold", () => {
    for (const k of ["umbrella", "glow", "shades", "brow", "strips"]) assert.equal(k in I.DRESS, false, k);
    assert.equal(I.DRESS.sweat, false);
    assert.ok(Array.isArray(I.DRESS.mouth));
    assert.equal(I.plan(ctx({ band: "cold" })).breath, true);
    assert.equal(I.plan(ctx({ band: "mild" })).breath, false);
  });
});

describe("the art", () => {
  const colours = (frames) => new Set(frames.flat().join(""));
  test("the bear: 18 frames of 20 × 18; its snow and sunlight strips on its outlined grid; walk frames 0–3 keep the body", () => {
    assert.equal(I.BEAR.length, 18);
    for (const f of I.BEAR) { assert.equal(f.length, 18); for (const r of f) assert.equal(r.length, 20); }
    assert.equal(I.ART.bearSnow.frames.length, 18);
    assert.equal(I.ART.sunlit.frames, I.ART.bearSnow.frames);
    for (const f of I.ART.bearSnow.frames) { assert.equal(f.length, 20); assert.equal(f[0].length, 22); }
    assert.equal(I.ART.bearSnow.ring, false);
    assert.equal(I.ART.sunlit.ring, false);
    assert.equal(I.ART.sunlit.pal.n, "#ffe2a0", "sunlight, not snow");
    // a plain brown bear: brown, dark brown, the pale snout, a dark eye and nose (the pant's tongue the only red)
    for (const ch of colours(I.BEAR)) assert.ok("baklr.".includes(ch), ch);
    assert.ok(I.BEAR[I.F.PANT].join("").includes("r"));
    // the upright frame alone uses the rows above the back
    I.BEAR.forEach((f, i) => { if (i !== I.F.UP) assert.ok(f.slice(0, 3).every((r) => !/[^.]/.test(r)), `frame ${i}`); });
  });
  test("the shadow: 8 frames of 40 × 4, the long ones longer than the mid ones, frames 4–7 the mirrors of 0–3; its colour is used by nothing else", () => {
    assert.equal(I.SHADOW.length, 8);
    for (const f of I.SHADOW) { assert.equal(f.length, 4); for (const r of f) assert.equal(r.length, 40); }
    const len = (f) => Math.max(...f.map((r) => r.lastIndexOf("q") + 1));
    assert.ok(len(I.SHADOW[0]) > len(I.SHADOW[1]));
    for (let i = 0; i < 4; i++) assert.deepEqual(I.SHADOW[i + 4], I.SHADOW[i].map((r) => [...r].reverse().join("")));
    for (const [name, d] of Object.entries(I.ART)) if (name !== "shadow") assert.ok(!colours(d.frames).has("q"), name);
    assert.equal(I.ART.shadow.ring, false);
  });
  test("the den: 6 frames of 32 × 18, empty, asleep, stirring and the head out three ways; the mouth dark", () => {
    assert.equal(I.DEN.length, 6);
    for (const f of I.DEN) { assert.equal(f.length, 18); for (const r of f) assert.equal(r.length, 32); }
    const mouth = (f) => f.slice(9, 18).map((r) => r.slice(I.MOUTH.x0, I.MOUTH.x1 + 1)).join("");
    assert.ok(!/b/.test(mouth(I.DEN[I.D.EMPTY])), "empty");
    for (const k of ["ASLEEP", "STIR", "HEAD", "NOSE", "DOWN"]) assert.ok(/b/.test(mouth(I.DEN[I.D[k]])), k);
    assert.ok(/w/.test(I.DEN[I.D.STIR].join("")), "two eyes in the dark");
    assert.ok(/k/.test(mouth(I.DEN[0])));
  });
  test("the cottage: 3 frames of 24 × 22, nothing blue (no PAL u, v or g), the window dark, lit, lit lower", () => {
    assert.equal(I.COTTAGE.length, 3);
    for (const f of I.COTTAGE) { assert.equal(f.length, 22); for (const r of f) assert.equal(r.length, 24); }
    for (const f of I.COTTAGE) for (const ch of "uvg") assert.ok(!f.join("").includes(ch), ch);
    for (const ch of "uvg") assert.ok(!colours(I.ART.cottageSnow.frames).has(ch));
    assert.ok(!I.COTTAGE[0].join("").includes("L") && !I.COTTAGE[0].join("").includes("y"), "dark, unlit");
    for (const f of [1, 2]) assert.ok(I.COTTAGE[f].join("").includes("L") && I.COTTAGE[f].join("").includes("y"), `lit ${f}`);
    const col = (f) => I.COTTAGE[f].slice(14, 20).map((r) => r[15]).filter((c) => c === "w").length;
    assert.ok(col(0) > 0, "an unlit candle");
    assert.ok(col(1) > col(2), "the candle burned lower on day 2");
  });
  test("small pictures: the shoot 5 × 7 (4 frames), the tracks, the icicles (blue-white only), a Z", () => {
    assert.equal(I.SPROUT.length, 4);
    for (const f of I.SPROUT) { assert.equal(f.length, 7); for (const r of f) assert.equal(r.length, 5); }
    assert.ok(I.SPROUT[3].join("").includes("g"), "frost on the freezing shoot");
    assert.equal(I.TRACKS.length, 5);
    for (const r of I.TRACKS) assert.equal(r.length, 24);
    assert.ok(I.TRACKS.some((r) => /a\.a/.test(r)), "the prints have toes");
    for (const ch of colours([I.ICICLES])) assert.ok("gn.".includes(ch), ch);
    assert.deepEqual([I.ZED.length, I.ZED[0].length], [4, 4]);
    assert.deepEqual([...colours([I.ZED])].filter((c) => c !== ".").sort(), ["k"], "a dark Z: it reads on a white card");
    assert.equal(I.ART.zed.pal.o, "#f6f6f2", "with a pale rim: it reads on a dark card too");
  });
  test("the den's mouth: in the middle of the den's mouth columns, mirrored on the right end of a card", () => {
    assert.equal(I.mouthX(true), ((I.MOUTH.x0 + I.MOUTH.x1) / 2 + 1) * 2);
    assert.equal(I.mouthX(true) + I.mouthX(false), 120);
    assert.equal(I.atDen(true, 3, 10), 120 - (I.atDen(false, 3, 10) + 10));
  });
});
