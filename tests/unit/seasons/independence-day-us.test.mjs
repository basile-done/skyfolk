// Independence Day (United States): the two-day window on the calendar, the
// story's scene per part, phase and weather (the fireworks only on a dry
// evening night; the porch in rain and storms), and the sprite rules (the
// flag drawn plainly and upright).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "independence-day-us";
const S = T.season(ID);
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Independence Day on the calendar: lead-up 3 Jul, the day 4 Jul, no afterglow", () => {
  test("every date from 1 to 6 July 2026", () => {
    assert.equal(beat(2026, 7, 1), null);
    assert.equal(beat(2026, 7, 2), null);
    assert.deepEqual(beat(2026, 7, 3), [ID, "lead", 0]);
    assert.deepEqual(beat(2026, 7, 4), [ID, "day", 0]);
    assert.equal(beat(2026, 7, 5), null);
    assert.equal(beat(2026, 7, 6), null);
  });
  test("every year 2026–2040: 4 July whatever the weekday (the observed day off is not the show's)", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.deepEqual(beat(y, 7, 4), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 7, 3), [ID, "lead", 0], `${y}`);
      assert.equal(beat(y, 7, 5), null, `${y}`);
      assert.equal(beat(y, 7, 2), null, `${y}`);
    }
  });
  test("one lead-up day, the countdown says tomorrow", () => {
    const l = T.resolveDate(T.DAY.num(2027, 7, 3), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [1, 1]);
  });
  test("calendar facts: the usa calendar, nationwide, snow caps, a plain name", () => {
    assert.deepEqual([...S.cultures], ["usa"]);
    assert.deepEqual([...S.region], ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Independence Day");
  });
  test("seasonal_preview picks each beat; through the card on its date", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-01-15" } })); return b && [b.id, b.part]; };
    assert.deepEqual(pick(`${ID}:lead`), [ID, "lead"]);
    assert.deepEqual(pick(ID), [ID, "day"]);
    const real = T.seasonFor(card({ ...only(ID), shows: { cultures: ["usa"] }, preview: { date: "2028-07-04" } }));
    assert.deepEqual(real && [real.id, real.part], [ID, "day"]);
  });
});

describe("the story", () => {
  const ctx = (part, phase, family = "clear", o = {}) => ({ part, phase, family, band: "mild", rising: null, ...o });
  const scene = (...a) => I.plan(ctx(...a)).scene;
  test("lead-up: small hours before dawn, nothing strung yet (a parent's lantern walk); dawn to dusk the child strings; at night the bunting is up and checked", () => {
    const small = I.plan(ctx("lead", "night", "clear", { rising: true }));
    assert.equal(small.scene, "check");
    assert.equal(small.bunting.auto, false, "the small hours come before the day's stringing: no bunting yet");
    for (const ph of ["dawn", "morning", "afternoon", "dusk"]) {
      assert.equal(scene("lead", ph), "string", ph);
      assert.equal(I.plan(ctx("lead", ph)).bunting.auto, false, `${ph}: strung by the child, card by card`);
    }
    for (const rising of [false, null]) {
      const eve = I.plan(ctx("lead", "night", "clear", { rising }));
      assert.equal(eve.scene, "check", `evening (rising ${rising})`);
      assert.deepEqual(eve.bunting, { auto: true, max: 4 }, "up after the day's stringing");
    }
  });
  test("the day: the quiet check in the small hours, parade at dawn and in the morning, cookout in the afternoon, the blanket at dusk, fireworks at night", () => {
    assert.equal(scene("day", "dawn"), "parade");
    assert.deepEqual(I.plan(ctx("day", "dawn")).band, ["drummer", "bike"]);
    assert.equal(scene("day", "morning"), "parade");
    assert.deepEqual(I.plan(ctx("day", "morning")).band, ["drummer", "horn", "flag", "bike"]);
    assert.equal(scene("day", "afternoon"), "cookout");
    assert.equal(scene("day", "dusk"), "wait");
    assert.equal(scene("day", "night"), "fireworks");
    assert.equal(I.plan(ctx("day", "night", "clear", { rising: false })).scene, "fireworks", "the evening");
    const small = I.plan(ctx("day", "night", "clear", { rising: true }));
    assert.equal(small.scene, "check", "the small hours before the parade: the bunting is checked, no fireworks");
    assert.equal(small.bunting.auto, true);
    assert.deepEqual(small.decor, [], "no blanket before the day has happened");
    for (const fam of ["rain", "storm", "fog", "snow"]) assert.equal(I.plan(ctx("day", "night", fam, { rising: true })).scene, "check", fam);
    for (const ph of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.equal(I.plan(ctx("day", ph)).bunting.auto, true, ph);
  });
  test("rain and storms put the fireworks off: the porch, no rockets", () => {
    for (const fam of ["rain", "storm"]) {
      assert.equal(scene("day", "night", fam), "porch", fam);
      assert.equal(scene("day", "dusk", fam), "porch", fam);
      assert.deepEqual(I.plan(ctx("day", "night", fam)).decor, ["porch"]);
    }
    assert.equal(I.plan(ctx("day", "afternoon", "rain")).umbrella, true, "the cook grills under an umbrella");
    assert.equal(scene("day", "afternoon", "storm"), "porch", "a storm moves the cookout under the porch");
    assert.equal(scene("day", "morning", "rain"), "parade", "the parade goes on under umbrellas");
  });
  test("snow, fog, frost and heat keep the fireworks; fog turns them into soft glows", () => {
    for (const fam of ["clear", "partly", "cloudy", "snow", "exceptional"]) assert.equal(I.plan(ctx("day", "night", fam)).burst, "burst", fam);
    assert.equal(I.plan(ctx("day", "night", "fog")).burst, "glow");
    for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) assert.equal(I.plan(ctx("day", "night", "clear", { band })).scene, "fireworks", band);
  });
  test("every part, phase and weather has a scene with a character or a decoration", () => {
    const fams = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
    for (const part of ["lead", "day"]) for (const phase of ["dawn", "morning", "afternoon", "dusk", "night"]) for (const family of fams) for (const rising of [null, false, true]) {
      const p = I.plan({ part, phase, family, band: "mild", rising });
      assert.ok(["string", "check", "parade", "cookout", "wait", "fireworks", "porch"].includes(p.scene), `${part} ${phase} ${family}`);
      if (p.scene === "fireworks") assert.ok(!I.wet({ family }) && !(phase === "night" && rising === true));
    }
  });
  test("the fireworks: red, white and blue one at a time (white never a bloom), then red and blue; small, under the strip, above a lower strip", () => {
    assert.deepEqual(I.BURSTS.map((b) => b.colours), [["R", "R"], ["R", "W"], ["B", "B"], ["R", "B"]]);
    assert.deepEqual(I.BURSTS.map((b) => b.shape || "double"), ["double", "double", "double", "ring"], "two rings, then one ring of two colours");
    const used = new Set(I.BURSTS.flatMap((b) => b.colours));
    for (const c of ["R", "W", "B"]) assert.ok(used.has(c), `${c} in a burst`);
    assert.ok(I.BURSTS.every((b) => b.colours[0] !== "W"), "white is never a burst's first colour (the family's bloom)");
    assert.ok(I.BURSTS.every((b) => b.colours.every((c) => /^#[0-9a-f]{6}$/i.test(I.SPARK[c]))), "every colour is #rrggbb for the family");
    assert.ok(I.RADIUS <= 62 && I.REACH <= 90, "a small burst, inside the family's radius");
    assert.equal(I.burstRadius(1280), I.RADIUS, "full size on a desktop");
    assert.ok(I.burstRadius(390) < 55, "smaller on a phone");
    const wide = I.burstBand({ y: 60, floor: Infinity }, 800, I.REACH);
    assert.ok(wide[1] - wide[0] >= 800 * 0.3, "a tall band: bursts open at different heights");
    const b = I.burstBand({ y: 80, floor: Infinity }, 800, I.REACH);
    assert.ok(b[0] >= 80 + I.REACH && b[1] <= 800 * 0.6 && b[1] > b[0]);
    const lower = I.burstBand({ y: 50, floor: 400 }, 800, I.REACH);
    assert.ok(lower[0] >= 50 + I.REACH && lower[1] <= 400 - I.REACH);
    assert.equal(I.burstBand({ y: 300, floor: 380 }, 800, I.REACH), null, "no room: no bursts");
  });
  test("the parade is spread out: about a second between marchers, the bikes last with more room", () => {
    const band = ["horn", "flag", "bike", "bike"], lags = band.map((_, i) => I.marchLag(band, i));
    assert.ok(lags[0] >= 850, "the first follower clear of the drummer");
    for (let i = 1; i < lags.length; i++) assert.ok(lags[i] - lags[i - 1] >= I.MARCH_GAP, `${band[i]}: ${lags[i] - lags[i - 1]} ms`);
    assert.ok(lags[2] - lags[1] > I.MARCH_GAP, "room before the first bike");
    // at the drummer's 50 px/s the gap is wider than the widest marcher (bike: 44 px)
    assert.ok((I.MARCH_GAP / 1000) * 50 > I.ART.bike.frames[0][0].length * 2 + 4);
  });
  test("bunting: pennants red, white, blue from the left, spaced; the flapping grows with the wind", () => {
    const all = I.pennants(300);
    assert.deepEqual(all.slice(0, 6).map((p) => p.c), ["R", "W", "B", "R", "W", "B"]);
    for (let i = 1; i < all.length; i++) assert.ok(all[i].x - all[i - 1].x >= 14);
    assert.ok(I.pennants(40).length >= 2);
    for (let i = 1; i < I.FLAP.length; i++) assert.ok(I.FLAP[i].deg > I.FLAP[i - 1].deg && I.FLAP[i].ms < I.FLAP[i - 1].ms);
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("sizes: every frame of a sprite the same size; walkers have six frames", () => {
    for (const [k, a] of Object.entries(I.ART)) {
      const [w, h] = size(a.frames);
      for (const f of a.frames) { assert.equal(f.length, h, k); for (const r of f) assert.equal(r.length, w, k); }
    }
    for (const k of ["kid", "kid2", "drummer", "horn", "bike", "adult"]) assert.equal(I.ART[k].frames.length, 6, k);
    assert.deepEqual(size(I.KID1), [11, 15]);
    assert.deepEqual(size(I.DRUMMER), [14, 15]);
    assert.deepEqual(size(I.BIKE), [20, 15]);
    assert.deepEqual(size(I.ADULT), [12, 20]);
    assert.notDeepEqual(I.BIKE[0], I.BIKE[1], "the wheels turn");
  });
  test("the flag: a blue canton with white stars at the hoist, red and white stripes, red at top and bottom; upright on its stick", () => {
    assert.equal(I.FLAG.length, 7);
    for (const r of I.FLAG.slice(0, 4)) assert.match(r, /^[Bn]{4}[RW]{4}$/);
    for (const r of I.FLAG.slice(4)) assert.match(r, /^(R{8}|W{8})$/);
    assert.equal(I.FLAG[0].slice(4), "RRRR");
    assert.equal(I.FLAG[6], "RRRRRRRR");
    assert.ok(I.FLAG.slice(0, 4).join("").includes("n"), "stars");
    for (let i = 1; i < 7; i++) assert.notEqual(I.FLAG[i].slice(-1), I.FLAG[i - 1].slice(-1), "stripes alternate");
    // the stick down the left side, the flag at its top
    assert.ok(I.HAND_FLAG.every((r) => r[0] === "k"));
    assert.deepEqual(I.HAND_FLAG.slice(0, 7).map((r) => r.slice(1)), I.FLAG);
    assert.ok(I.HAND_FLAG.slice(7).every((r) => r.slice(1) === "........"));
  });
  test("the flag palette; the flag appears only where FLAG is stamped (the hand flag and the porch), nowhere else in the art", () => {
    assert.deepEqual([I.ID_PAL.R, I.ID_PAL.B, I.ID_PAL.W].map((c) => c.toLowerCase()), ["#b22234", "#3c3b6e", "#f2f2f2"]);
    assert.ok(I.pennant("R", true)[0][0].startsWith("n"), "snow on top");
    // a canton next to stripes: a blue cell with red or white to its right on the same row
    const flagLike = (f) => f.some((r) => /B[RW]/.test(r) && /B{2}/.test(r));
    const withFlag = new Set(["handFlag", "porch"]);
    for (const [k, a] of Object.entries(I.ART)) {
      if (a.ring === false) continue; // overlays
      for (const f of a.frames) assert.equal(flagLike(f), withFlag.has(k), k);
    }
    // where it is, it is the FLAG itself
    for (const f of I.PORCH) assert.ok(I.FLAG.every((row) => f.some((r) => r.includes(row))), "the porch carries FLAG unchanged");
  });
  test("overlays: snow and sunglasses on the outlined grid of their walker", () => {
    for (const k of ["kid", "kid2", "drummer", "horn", "bike", "adult"]) {
      const b = I.ART[k].frames;
      for (const o of ["Snow", "Shades"]) {
        const s = I.ART[k + o].frames;
        assert.equal(I.ART[k + o].ring, false);
        assert.equal(s.length, b.length);
        assert.deepEqual(size(s), [b[0][0].length + 2, b[0].length + 2], k + o);
      }
      for (const f of I.ART[k + "Shades"].frames) assert.ok(f.some((r) => r.includes("k")), `${k}: glasses on every frame`);
    }
  });
  test("the scenes: the porch has its flag upright on a pole under the roof, the family under the roof; snow on heads and the roof", () => {
    for (const f of I.PORCH) {
      const rows = f.filter((r) => r.includes("BBBB"));
      assert.equal(rows.length, 2);
      assert.ok(f.slice(5, 12).every((r) => r[25] === "k"), "the pole");
      const flagCols = f.slice(5, 12).flatMap((r) => [...r].map((c, x) => ("RWBn".includes(c) ? x : -1)).filter((x) => x >= 0));
      assert.ok(flagCols.every((x) => f[2][x] === "d"), "the roof reaches over the flag");
    }
    for (const k of ["cook", "blanket", "porch"]) {
      const snow = I.ART[k + "Snow"];
      assert.equal(snow.ring, false, k);
      assert.equal(snow.frames.length, I.ART[k].frames.length, k);
      assert.ok(snow.frames.every((f) => f.join("").includes("n")), `${k}: snow on every frame`);
    }
    // the porch's snow is on the roof only (rows 0–4 of its outlined grid), the people under it stay dry
    for (const f of I.ART.porchSnow.frames) assert.ok(f.slice(5).every((r) => !r.includes("n")));
    // the blanket: snow on both heads (the adult on the left, the child on the right)
    const bs = I.ART.blanketSnow.frames[0];
    assert.ok(bs.some((r) => r.slice(0, 16).includes("n")) && bs.some((r) => r.slice(16).includes("n")));
    for (const k of ["cook", "blanket", "porch"]) assert.ok(I.MOUTHS[k].length >= 1, `${k}: breath in a frost`);
    assert.notDeepEqual(I.PORCH[0], I.PORCH[1], "a hand out to the rain");
    assert.notDeepEqual(I.BLANKET[0], I.BLANKET[1], "the child points up");
    assert.notDeepEqual(I.COOK[0], I.COOK[1], "the spatula moves");
  });
});
