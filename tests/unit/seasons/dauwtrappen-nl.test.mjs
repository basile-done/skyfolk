// Dauwtrappen (dew-treading on Ascension Day): one main day, Western Easter
// + 39, no lead-up or afterglow, played at dawn and in the morning only; the
// story's choices per phase and weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card, hass, only } from "../env.mjs";

const S = T.season("dauwtrappen-nl");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "dawn", dark: false, ...extra });
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const SRC = readFileSync(new URL("../../../src/seasons/dauwtrappen-nl.js", import.meta.url), "utf8");

describe("Dauwtrappen on the calendar: Ascension Thursday, one day, dawn and morning only", () => {
  test("2027 to 2031: the main day on Ascension Thursday, nothing the day before or after", () => {
    for (const [y, m, d] of [[2027, 5, 6], [2028, 5, 25], [2029, 5, 10], [2030, 5, 30], [2031, 5, 22]]) {
      assert.deepEqual(beat(y, m, d), ["dauwtrappen-nl", "day", 0], `${y}-${m}-${d}`);
      const n = T.DAY.num(y, m, d);
      for (const k of [n - 1, n + 1]) assert.equal(T.resolveDate(k, [S]), null, T.DAY.iso(k));
    }
  });
  test("1950–2100: always a Thursday between 30 April and 3 June; 4 May 2062 is a main day", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.start, o.end, `${y}: one day`);
      const iso = T.DAY.iso(o.start), dt = new Date(`${iso}T12:00:00Z`);
      assert.equal(dt.getUTCDay(), 4, `${iso} is a Thursday`);
      assert.ok(iso.slice(5) >= "04-30" && iso.slice(5) <= "06-03", iso);
    }
    assert.deepEqual(beat(2062, 5, 4), ["dauwtrappen-nl", "day", 0]);
  });
  test("the facts: no lead-up, no afterglow, dawn and morning; snow caps; the Netherlands, nationwide; Easter + 39", () => {
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.parts.day.phases, ["dawn", "morning"]);
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Dauwtrappen");
    const ref = T.DATE.westernEaster(39);
    for (const y of [2027, 2040, 2062]) assert.deepEqual(S.date.occ(y), ref.occ(y), `${y}`);
  });
  test("4 May 2062: nothing in the afternoon, at dusk or at night; the show at dawn and in the morning", () => {
    const ELEV = { night: -20, dawn: 2, morning: 30, afternoon: 30, dusk: 2 };
    const at = (phase, rising) => {
      const sun = { state: ELEV[phase] < 0 ? "below_horizon" : "above_horizon", attributes: { elevation: ELEV[phase], rising } };
      const b = T.beatNow(card({ ...only("dauwtrappen-nl"), preview: { date: "2062-05-04" } }, hass("sunny", { temperature: 12 }, sun)));
      return b ? `${b.id}:${b.part}` : null;
    };
    assert.equal(at("dusk", false), null);
    assert.equal(at("night", false), null);
    assert.equal(at("night", true), null);
    assert.equal(at("afternoon", false), null);
    assert.equal(at("dawn", true), "dauwtrappen-nl:day");
    assert.equal(at("morning", true), "dauwtrappen-nl:day");
  });
});

describe("the story", () => {
  test("the scenes: dawn walk, ride, guided; morning breakfast, walk, guided; storm a hurry, exceptional a careful crossing", () => {
    for (let step = 0; step < 9; step++) {
      assert.equal(I.plan(ctx({ phase: "dawn" }), { step }).scene, ["walk", "ride", "guided"][step % 3], `dawn ${step}`);
      assert.equal(I.plan(ctx({ phase: "morning" }), { step }).scene, ["breakfast", "walk", "guided"][step % 3], `morning ${step}`);
      for (const phase of PHASES) {
        assert.equal(I.plan(ctx({ phase, family: "storm" }), { step }).scene, "hurry");
        assert.equal(I.plan(ctx({ phase, family: "exceptional" }), { step }).scene, "careful");
        for (const family of FAMILIES) {
          const p = I.plan(ctx({ phase: "morning", family }), { step });
          assert.notEqual(p.scene, "ride", `no ride in the morning (${family})`);
          assert.notEqual(I.plan(ctx({ phase: "dawn", family }), { step }).scene, "breakfast", `no breakfast at dawn (${family})`);
        }
      }
    }
  });
  test("the child walks every second sequence; always in the guided walk and at breakfast; never with the cyclists", () => {
    assert.deepEqual([0, 1, 2, 3].map((step) => I.plan(ctx({ phase: "morning" }), { step: step * 3 + 1 }).child), [false, true, false, true]);
    assert.equal(I.plan(ctx({ phase: "morning" }), { step: 0 }).child, true);
    assert.equal(I.plan(ctx(), { step: 2 }).child, true);
    assert.equal(I.plan(ctx(), { step: 1 }).child, false);
  });
  test("the grass for every family and band: snow none, then frost, wet, dry, mist, damp, dew", () => {
    for (const family of FAMILIES) for (const band of BANDS) {
      const want = family === "snow" ? null : band === "freezing" ? "frost" : family === "rain" || family === "storm" ? "wet" : band === "hot" ? "dry" : family === "fog" ? "mist" : family === "cloudy" ? "damp" : "dew";
      assert.equal(I.grassOf(ctx({ family, band })), want, `${family}/${band}`);
      assert.equal(I.plan(ctx({ family, band })).grass, want);
    }
  });
  test("the weather's choices: barefoot, cloth, steam, lamps, hunched riders, sparkles, the sunrise look", () => {
    for (const family of FAMILIES) for (const band of BANDS) for (const phase of ["dawn", "morning"]) for (const r of [0, 0.1, 0.2, 0.5, 0.99]) {
      const c = ctx({ family, band, phase }), p = I.plan(c, { step: 0, r }), w = `${family}/${band}/${phase}/${r}`;
      if (["rain", "storm", "snow", "exceptional"].includes(family) || ["freezing", "cold", "cool"].includes(band)) assert.equal(p.barefoot, false, w);
      if (family === "rain" || family === "snow") assert.equal(p.cloth, null, w);
      assert.equal(p.steam, ["freezing", "cold", "cool"].includes(band), w);
      assert.equal(p.lamp, phase === "dawn" || family === "fog", w);
      assert.equal(p.hunched, family === "rain" || family === "snow", w);
      assert.equal(p.glint, phase === "dawn" && (p.grass === "dew" || p.grass === "frost") && (family === "clear" || family === "partly"), w);
      assert.equal(I.glintOf(c), p.glint, w); // the sparkles' keep: they go if rain starts mid-window
      assert.equal(p.sunrise, phase === "dawn" && (family === "clear" || family === "partly"), w);
    }
    assert.equal(I.plan(ctx({ band: "mild" }), { step: 0, r: 0.1 }).barefoot, true, "now and then, mild and dry");
    assert.equal(I.plan(ctx({ band: "mild" }), { step: 0, r: 0.2 }).barefoot, false);
    assert.equal(I.plan(ctx({ band: "warm" }), { step: 0, r: 0.25 }).barefoot, true);
    assert.equal(I.plan(ctx({ phase: "dawn" })).glint, true, "a clear dewy dawn sparkles");
    assert.equal(I.plan(ctx({ phase: "morning" })).glint, false);
    assert.equal(I.glintOf(ctx({ phase: "dawn", family: "rain" })), false, "rain at dawn: no sparkles");
    assert.equal(I.glintOf(ctx({ phase: "dawn", family: "cloudy" })), false);
    assert.equal(I.plan(ctx({ family: "rain" })).stoop, "tilt", "a face turned up into the rain");
    assert.equal(I.plan(ctx({ family: "snow" })).stoop, "shake");
    assert.equal(I.plan(ctx({ band: "freezing" })).stoop, "shake");
    assert.equal(I.plan(ctx()).stoop, "dab", "dew patted on a cheek");
    assert.ok(I.plan(ctx({ family: "rain" })).rideMs < I.plan(ctx()).rideMs, "faster in the rain");
  });
  test("plan works without a step or chance", () => {
    assert.equal(I.plan(ctx()).scene, "walk");
    assert.equal(I.plan(ctx(), null).scene, "walk");
  });
});

describe("the sprites", () => {
  const size = (frames) => { const h = frames[0].length, w = frames[0][0].length; for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, JSON.stringify(f)); } return [w, h, frames.length]; };
  test("sizes and frame counts", () => {
    assert.deepEqual(size(I.WALKER), [14, 20, 12]);
    assert.deepEqual(size(I.WALKER_BARE), [14, 20, 12]);
    assert.deepEqual(size(I.CHILD), [12, 16, 11]);
    assert.deepEqual(size(I.GUIDE), [14, 20, 8]);
    assert.deepEqual(size(I.CYCLIST_A), [26, 18, 4]);
    assert.deepEqual(size(I.CYCLIST_B), [26, 18, 4]);
    assert.deepEqual(size(I.GRASS), [8, 6, 6]);
    // frost: whole blades rimed (no green left), so the dark prints show
    assert.ok(I.GRASS[I.GRASS_OF.frost].every((row) => !/[EG]/.test(row)), "the frost tile has no green");
    assert.ok(I.PRINT[I.PRINT_OF.frost].some((row) => /G/.test(row)), "a frost print is dark");
    assert.deepEqual(size(I.PRINT), [4, 6, 4]);
    assert.deepEqual(size([I.GLINT]), [3, 3, 1]);
    assert.deepEqual(size(I.CLOTH), [26, 7, 2]);
    assert.deepEqual(size([I.STEAM]), [3, 5, 1]);
    assert.deepEqual(size([I.NOTE]), [4, 6, 1]);
    assert.deepEqual(size([I.SHOES]), [6, 3, 1]);
  });
  test("overlays on their figures' outlined grids; the print as tall as the grass", () => {
    for (const [fig, ov] of [["walker", "walkerSnow"], ["walker", "walkerShades"], ["child", "childSnow"], ["child", "childShades"], ["guide", "guideSnow"], ["guide", "guideShades"], ["walker", "walkerBare"]]) {
      const a = I.ART[fig].frames, b = I.ART[ov].frames, pad = I.ART[ov].ring === false ? 2 : 0;
      assert.equal(b.length, a.length, ov);
      assert.deepEqual([b[0][0].length, b[0].length], [a[0][0].length + pad, a[0].length + pad], ov);
    }
    assert.equal(I.PRINT[0].length, I.GRASS[0].length);
    assert.equal(I.ART.grass.ring, false);
    assert.equal(I.ART.print.ring, false);
  });
  test("every colour is in the palette", () => {
    for (const [name, d] of Object.entries(I.ART)) for (const f of d.frames) for (const r of f) for (const ch of r) assert.ok(ch === "." || ch in I.DW_PAL, `${name}: ${ch}`);
  });
  test("the barefoot walker: the same top, bare shins and feet", () => {
    for (let i = 0; i < 12; i++) {
      assert.deepEqual(I.WALKER_BARE[i].slice(0, 16), I.WALKER[i].slice(0, 16), `frame ${i}`);
      assert.ok(!I.WALKER_BARE[i].slice(17).join("").includes("k"), `frame ${i}: no shoes`);
    }
  });
  test("the source: no name of the feast, no song text, no clock", () => {
    assert.doesNotMatch(SRC, /Hemelvaart/i);
    assert.doesNotMatch(SRC, /getHours|getMinutes|Date\.now|new Date/);
    assert.doesNotMatch(SRC, /lyrics|♪/);
  });
});
