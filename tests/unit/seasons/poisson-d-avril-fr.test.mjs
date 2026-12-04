// Poisson d'avril (1 April, France): one day, no lead-up or afterglow; the
// scene of each phase, the weather and temperature choices, the card fish
// counts and places, the sides of the afternoon and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("poisson-d-avril-fr");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", phase: "morning", rising: true, ...extra });

describe("Poisson d'avril on the calendar", () => {
  test("1 April 2027–2031 is the day; 31 March and 2 April are nothing", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(beat(y, 4, 1), ["poisson-d-avril-fr", "day", 0], `${y}`);
      assert.equal(beat(y, 3, 31), null, `${y}-03-31`);
      assert.equal(beat(y, 4, 2), null, `${y}-04-02`);
    }
  });
  test("the rule is 1 April, one day, every year", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.start, T.DAY.num(y, 4, 1), `${y}`);
      assert.equal(o.end, o.start, `${y}: one day`);
    }
  });
  test("facts: France, nationwide, no lead-up, no afterglow, snow caps on; the preview plays the day", () => {
    assert.equal(S.name, "Poisson d'avril");
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.snowCaps, true);
    const b = T.seasonFor(card({ seasonal_preview: "poisson-d-avril-fr:day", preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], ["poisson-d-avril-fr", "day"]);
  });
});

describe("the story", () => {
  test("a scene for every phase: traps in the small hours, the keepsake in the evening, cutting at dawn, the reader in the morning, the postie and found! in turn in the afternoon, over by evening at dusk", () => {
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).scene, "traps");
    assert.equal(I.plan(ctx({ phase: "night", rising: false })).scene, "keepsake");
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "keepsake");
    assert.equal(I.plan(ctx({ phase: "dawn" })).scene, "cutting");
    assert.equal(I.plan(ctx({ phase: "morning" })).scene, "reader");
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false }), 0).scene, "postie");
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false }), 1).scene, "found");
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false }), 2).scene, "postie");
    assert.equal(I.plan(ctx({ phase: "dusk", rising: false })).scene, "over");
  });
  test("every weather and band: umbrella in rain and storm, stops but in storm and exceptional, glance but in fog, storm and exceptional, the shoal only in rain, soggy fish in the wet and snowy ones in snow, a fan in the heat", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) {
      const at = `${family} ${band}`;
      const p = I.plan(ctx({ family, condition, band }), 0);
      assert.equal(p.stick, family === "rain" || family === "storm" ? "umbrella" : "back", at);
      assert.equal(p.stops, !(family === "storm" || family === "exceptional"), at);
      assert.equal(p.glance, !["fog", "storm", "exceptional"].includes(family), at);
      assert.equal(p.shoal, family === "rain", at);
      assert.equal(I.plan(ctx({ family, condition, band }), 1).shoal, false, `${at}: every other sequence`);
      assert.equal(p.fishFrame, family === "rain" || family === "storm" ? 2 : family === "snow" ? 4 : 0, at);
      if (band === "hot") assert.equal(p.fan, true, at);
      if (["freezing", "cold", "cool", "mild"].includes(band)) assert.equal(p.fan, false, at);
      assert.equal("breath" in p, false, `${at}: breath is the shared look's (LOOKS, freezing only)`);
    }
    assert.equal(I.plan(ctx({ band: "warm" }), 0, () => 0.1).fan, true, "warm: one sequence in three");
    assert.equal(I.plan(ctx({ band: "warm" }), 0, () => 0.9).fan, false);
  });
  test("wind: the card fish flutter and one may blow away in windy weather; limp in rain; never tumbling in a storm", () => {
    const windy = I.plan(ctx({ family: "partly", condition: "windy" }));
    assert.deepEqual([windy.fishFrame, windy.wind, windy.tumble], [1, 2, true]);
    assert.deepEqual([I.plan(ctx({ family: "rain", condition: "rainy" })).wind, I.plan(ctx({ family: "rain", condition: "rainy" })).tumble], [0, false]);
    assert.deepEqual([I.plan(ctx({ family: "storm", condition: "lightning-rainy" })).wind, I.plan(ctx({ family: "storm", condition: "lightning-rainy" })).tumble], [3, false]);
  });
  test("fish on the cards at a window's start follow the phase; at most 6, 3 on a narrow screen", () => {
    assert.equal(I.fishAt("night", true), 0);
    assert.equal(I.fishAt("night", false), 0);
    assert.equal(I.fishAt("night", null), 0);
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk"].map((p) => I.fishAt(p, false)), [0, 1, 3, 4]);
    assert.equal(I.capOf(1280), 6);
    assert.equal(I.capOf(599), 3);
  });
  test("a taped fish hangs on the right half of its card wherever the child stands, never over the icon or title", () => {
    const c = { left: 100, width: 200 };
    for (let x = 60; x <= 340; x += 5) {
      const f = I.fracOf(x, c, 24);
      assert.ok(f >= I.FRAC[0] && f <= I.FRAC[1], `x ${x}: ${f}`);
    }
    assert.ok(I.FRAC[0] >= 0.5);
  });
  test("the afternoon: the postie and found! each come from both sides; other phases alternate by sequence", () => {
    for (const scene of ["postie", "found"]) {
      const sides = new Set([0, 1, 2, 3, 4, 5, 6, 7].filter((t) => I.sceneOf("afternoon", false, t) === scene).map((t) => I.sideOf(scene, t)));
      assert.deepEqual([...sides].sort(), [-1, 1], scene);
    }
    assert.deepEqual([0, 1, 2].map((t) => I.sideOf("reader", t)), [1, -1, 1]);
  });
});

describe("the sprites", () => {
  test("all frames of a sprite the same size; the child has 17 frames, the grown-ups 15", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const h = d.frames[0].length, w = d.frames[0][0].length;
      d.frames.forEach((f, i) => { assert.equal(f.length, h, `${name} ${i}`); f.forEach((r) => assert.equal(r.length, w, `${name} ${i}`)); });
    }
    assert.equal(I.KID.length, 17);
    assert.deepEqual([I.KID[0].length, I.KID[0][0].length], [16, 12]);
    assert.equal(I.READER.length, 15);
    assert.equal(I.POSTIE.length, 15);
    assert.deepEqual([I.READER[0].length, I.READER[0][0].length], [20, 14]);
    assert.equal(I.KID_TIP.length, 17, "the tiptoe sheet matches the child's");
    assert.equal(I.ART.cardFish0.frames.length, 5);
    assert.equal(I.ART.backFish0.frames.length, 4);
  });
  test("the shoal: every fish faces right (flyby mirrors it for the way back), the two followers never touch", () => {
    for (const f of I.ART.shoal.frames) {
      f.forEach((r, y) => [...r].forEach((ch, x) => {
        if (ch !== "k") return;
        const near = (dx) => [-1, 0, 1].some((dy) => f[y + dy] && f[y + dy][x + dx] === "f");
        assert.ok([...Array(7)].some((_, i) => near(-(i + 1))) && ![...Array(3)].some((_, i) => near(i + 1)), `the eye at ${x},${y} is ahead of its tail`);
      }));
      const rows = (c) => f.map((r, y) => (r.includes(c) ? y : -1)).filter((y) => y >= 0);
      assert.ok(Math.min(...rows("y")) - Math.max(...rows("B")) >= 3, "a clear gap between the blue and the yellow fish");
    }
  });
  test("the reader keeps a head behind the paper; the zed has no ring; the paper pile is off-white", () => {
    assert.ok(I.READER[13].slice(0, 2).some((r) => r.includes("h")), "hair over the paper");
    assert.ok(!I.READER[13].some((r) => r.includes("s") && r.indexOf("s") < 5), "no face");
    assert.equal(I.ART.zed.ring, false);
    assert.equal(I.ART.zedLight.ring, false);
    assert.ok(I.ART.pile.frames.every((f) => f.some((r) => r.includes("t")) && !f.some((r) => r.slice(0, 7).includes("n"))), "the sheet in t, not white");
  });
  test("the five fish palettes differ only in F and f", () => {
    assert.equal(I.FISH_PALS.length, 5);
    for (const pal of I.FISH_PALS) for (const k of Object.keys(pal)) if (k !== "F" && k !== "f") assert.equal(pal[k], I.PDA_PAL[k], k);
    assert.equal(new Set(I.FISH_PALS.map((p) => p.F)).size, 5);
    assert.equal(new Set(I.FISH_PALS.map((p) => p.f)).size, 5);
  });
  test("every character's skin is the shared skin colour", () => {
    assert.equal(I.PDA_PAL.s, T.PAL.s);
    for (const name of ["kid", "reader", "postie"]) {
      assert.equal(I.ART[name].pal.s, T.PAL.s, name);
      assert.ok(I.ART[name].frames.some((f) => f.some((r) => r.includes("s"))), name);
    }
  });
});
