// Le 14 juillet: the eve (13 July) and the day (14 July) on the calendar,
// the scene per part and phase, the bunting plan, the fireworks per weather
// and their colours, the waltz's speed, and the sprite rules (the three
// colours only in the bunting, no helmets, no flag).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "quatorze-juillet-fr";
const S = T.season(ID);
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, phase, extra = {}) => ({ part, phase, rising: null, family: "clear", condition: "sunny", band: "mild", ...extra });

describe("Le 14 juillet on the calendar", () => {
  test("2027–2031: the eve 13 July, the day 14 July, nothing on the 12th or the 15th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 7, 12), null, `${y}-07-12`);
      assert.deepEqual(beat(y, 7, 13), [ID, "lead", 0], `${y}-07-13`);
      assert.deepEqual(beat(y, 7, 14), [ID, "day", 0], `${y}-07-14`);
      assert.equal(beat(y, 7, 15), null, `${y}-07-15`);
    }
  });
  test("the facts: France, nationwide, one day of lead-up, none after, snow caps, the fixed date", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Le 14 juillet");
    assert.deepEqual(S.date.occ(2027)[0].start, T.DAY.num(2027, 7, 14));
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part]; };
    assert.deepEqual(pick(`${ID}:lead`), [ID, "lead"]);
    assert.deepEqual(pick(`${ID}:day`), [ID, "day"]);
  });
});

describe("the story", () => {
  test("a scene for each of the twelve cells: part × phase, the small hours and the evening apart", () => {
    const want = {
      lead: { small: "watch", dawn: "polish", morning: "bunting", afternoon: "lanterns", dusk: "lighting", evening: "ball" },
      day: { small: "lastWaltz", dawn: "sweep", morning: "band", afternoon: "feast", dusk: "torches", evening: "fireworks" },
    };
    for (const part of ["lead", "day"]) {
      for (const phase of ["dawn", "morning", "afternoon", "dusk"]) for (const rising of [true, false, null]) assert.equal(I.scene(ctx(part, phase, { rising })), want[part][phase], `${part} ${phase}`);
      assert.equal(I.scene(ctx(part, "night", { rising: true })), want[part].small);
      assert.equal(I.scene(ctx(part, "night", { rising: false })), want[part].evening);
      assert.equal(I.scene(ctx(part, "night", { rising: null })), want[part].evening, "unknown: the evening");
    }
  });
  test("the bunting: none before morning on the eve, tied live on three cards, then six; eight from the start on the day", () => {
    const plan = (part, phase, rising = null) => { const p = I.buntingPlan(ctx(part, phase, { rising })); return [p.max, p.pre, p.live]; };
    assert.deepEqual(plan("lead", "night", true), [0, 0, false]);
    assert.deepEqual(plan("lead", "dawn"), [0, 0, false]);
    assert.deepEqual(plan("lead", "morning"), [3, 0, true]);
    assert.deepEqual(plan("lead", "afternoon"), [6, 2, true]);
    assert.deepEqual(plan("lead", "dusk"), [6, 6, false]);
    assert.deepEqual(plan("lead", "night", false), [6, 6, false]);
    for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [true, false]) assert.deepEqual(plan("day", phase, rising), [8, 8, false]);
  });
  test("the fireworks for every family and band: none in a storm or exceptional weather, glows in fog, fizzles in rain", () => {
    const want = { storm: "none", exceptional: "none", fog: "glow", rain: "fizzle" };
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) {
      assert.equal(I.skyPlan(ctx("day", "night", { family, condition, band })), want[family] || "burst", `${family} ${band}`);
    }
  });
  test("the waltz: faster in the cold (shorter frames), a hurry and no waltz in a storm", () => {
    const at = (extra) => I.danceSpeed(ctx("lead", "night", extra));
    assert.ok(at({ band: "cold" }).speed > at({ band: "mild" }).speed);
    assert.ok(at({ band: "cold" }).frame < at({ band: "mild" }).frame);
    assert.equal(at({ family: "storm", condition: "lightning-rainy" }).hurry, true);
    assert.equal(at({ family: "exceptional", condition: "exceptional" }).hurry, true);
    assert.equal(at({}).hurry, false);
  });
  test("the bunting's look follows the wind: limp in rain, streaming when windy, snowy, still in a dry frost", () => {
    const look = (extra) => I.buntingLook(ctx("day", "morning", extra))[0];
    assert.equal(look({}), 0);
    assert.equal(look({ family: "rain", condition: "rainy" }), 2);
    assert.equal(look({ family: "partly", condition: "windy" }), 3);
    assert.equal(look({ family: "snow", condition: "snowy" }), 5);
    assert.deepEqual(I.buntingLook(ctx("day", "morning", { band: "freezing" })).slice(0, 2), [0, 1]);
  });
  test("burst colours: two different ones from the soft six; never pale blue with warm white (in one burst or two neighbours) or with rose; warm white never first", () => {
    const PALE = "#8fc8ff", WARM = "#fff1c9", ROSE = "#ff7aa8";
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const bunting = [I.ART.bunting.pal.B, I.ART.bunting.pal.Q, I.ART.bunting.pal.R].map((c) => c.toLowerCase());
    let prev = null;
    for (let i = 0; i < 1000; i++) {
      const c = I.burstColours(i, rnd);
      assert.equal(c.length, 2);
      assert.notEqual(c[0], c[1]);
      for (const x of c) { assert.ok(I.FW.includes(x), x); assert.ok(!bunting.includes(x.toLowerCase()), x); }
      assert.ok(!(c.includes(PALE) && c.includes(WARM)), `burst ${i}`);
      assert.ok(!(c.includes(PALE) && c.includes(ROSE)), `burst ${i}: pale blue with rose`);
      assert.notEqual(c[0], WARM, `burst ${i}: warm white is never the bloom or the glow's core`);
      if (prev) assert.ok(!((prev.includes(PALE) && c.includes(WARM)) || (prev.includes(WARM) && c.includes(PALE))), `bursts ${i - 1}, ${i}`);
      prev = c;
    }
  });
});

describe("the sprites", () => {
  test("blue, white and red (B, Q, R) only in the bunting and the rolled string", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const has = d.frames.some((f) => f.some((row) => /[BQR]/.test(row)));
      if (name === "bunting" || name === "roll") assert.ok(has, name);
      else assert.equal(has, false, `${name} uses a bunting colour`);
    }
  });
  test("no other sprite holds a blue, a white and a red in one frame (the engine, the crowd, the child's shirt)", () => {
    const BLUE = /[uvgB]/, WHITE = /[nwQ]/, RED = /[rFR]/;
    for (const [name, d] of Object.entries(I.ART)) {
      if (name === "bunting" || name === "roll") continue;
      d.frames.forEach((f, i) => {
        const all = f.join("");
        assert.ok(!(BLUE.test(all) && WHITE.test(all) && RED.test(all)), `${name} frame ${i}`);
      });
    }
  });
  test("the engine is plain red with a dark trim (no white band); the umbrellas in its locker are not blue", () => {
    for (const f of I.ART.engine.frames) assert.doesNotMatch(f.join(""), /[nwQuvB]/);
  });
  test("nothing is named for a flag; the firefighters and the band are bare-headed (only hair on top of the head)", () => {
    for (const name of Object.keys(I.ART)) assert.doesNotMatch(name, /flag|drapeau|cockade|marianne/i);
    for (const name of ["pompier", "trumpeter", "tuba", "drummer"]) {
      for (const f of I.ART[name].frames.slice(0, 4)) for (const row of f.slice(0, 2)) {
        assert.match(row.slice(5, 11), /^[kabcm.]+$/, `${name}: ${row}`);
        // No wider than the head (columns 5–10): no brim, no helmet; only the brass of the trumpet and the tuba may reach up there.
        assert.match(row.slice(0, 5) + row.slice(11), /^[.m]*$/, `${name}: ${row}`);
      }
    }
  });
  test("every character sheet has its snow overlay, frame for frame, one pixel more each side", () => {
    for (const name of ["pompier", "man", "woman", "child", "accordionist", "trumpeter", "tuba", "drummer", "coupleA", "coupleB"]) {
      const body = I.ART[name], snow = I.ART[`${name}Snow`];
      assert.equal(snow.frames.length, body.frames.length, name);
      assert.equal(snow.frames[0][0].length, body.frames[0][0].length + 2, name);
      assert.equal(snow.ring, false);
    }
  });
});
