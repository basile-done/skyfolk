// Materice, the three Sundays of the tied feet: the dates (Detinjci, Materice
// and Oci, the third, second and first Sunday before 7 January, one day each,
// nothing between, no lead-up or afterglow) with which one each is; the
// scene each plays by the phase of the day; the neighbour's snow and
// umbrella; and the sprite rules (every frame of a sprite the same size,
// known palette letters, the cord only on the tied frames, the tied one
// holding the gift).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "materice-rs";
const S = T.season(ID);
const { ART, F, K, SCENES, plan } = S.internals;
const iso = (s) => T.DAY.num(...s.split("-").map(Number));
const beat = (s) => { const b = T.resolveDate(iso(s), [S]); return b && [b.id, b.part, b.which]; };
const plus = (s, n) => { const [y, m, d] = T.DAY.ymd(iso(s) + n); return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`; };
const ctx = (which, phase, o = {}) => ({ part: "day", which, phase, rising: phase === "night" ? false : null, family: "clear", condition: "sunny", band: "cool", ...o });

// Detinjci, Materice, Oci, by the year the first falls in.
const DATES = [
  ["2027-12-19", "2027-12-26", "2028-01-02"],
  ["2028-12-17", "2028-12-24", "2028-12-31"],
  ["2029-12-23", "2029-12-30", "2030-01-06"],
  ["2030-12-22", "2030-12-29", "2031-01-05"],
  ["2031-12-21", "2031-12-28", "2032-01-04"],
];

describe("materice-rs on the calendar", () => {
  test("the sample dates: three one-day plays a week apart, nothing the days before, between and after", () => {
    for (const [det, mat, oci] of DATES) {
      for (const [d, which] of [[det, 3], [mat, 2], [oci, 1]]) {
        assert.deepEqual(beat(d), [ID, "day", which], d);
        for (const k of [-6, -2, -1, 1, 2, 6]) assert.equal(beat(plus(d, k)), null, plus(d, k));
      }
      assert.equal(mat, plus(det, 7));
      assert.equal(oci, plus(det, 14));
    }
  });
  test("every year 2026–2060 has exactly the three, all Sundays before 7 January", () => {
    for (let y = 2026; y <= 2060; y++) {
      const found = [];
      for (let n = T.DAY.num(y, 12, 1); n < T.DAY.num(y + 1, 1, 10); n++) {
        const b = T.resolveDate(n, [S]);
        if (b) found.push([T.DAY.weekday(n), b.which, b.partDays, n < T.DAY.num(y + 1, 1, 7)]);
      }
      assert.deepEqual(found, [[0, 3, 1, true], [0, 2, 1, true], [0, 1, 1, true]], String(y));
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Materice");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.aka, ["Материце", "Detinjci", "Детињци", "Oci", "Оци", "Očevi"]);
  });
  test("through the card, on its own dates only", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.which]; };
    assert.deepEqual(at("2027-12-26"), [ID, 2]);
    assert.equal(at("2027-12-25"), null);
  });
});

describe("materice-rs: the story", () => {
  const sceneAt = (which, phase, o) => plan(ctx(which, phase, o)).scene;
  test("the small hours lay out, dawn creeps, the morning plays its Sunday's game", () => {
    for (const which of [3, 2, 1]) {
      assert.equal(sceneAt(which, "night", { rising: true }), "ready", `${which}`);
      assert.equal(sceneAt(which, "dawn"), "creep", `${which}`);
    }
    assert.deepEqual([3, 2, 1].map((w) => sceneAt(w, "morning")), ["children", "mother", "father"]);
  });
  test("afternoon, dusk and evening rest; Materice's afternoon is the meatless lunch", () => {
    assert.deepEqual([3, 2, 1].map((w) => sceneAt(w, "afternoon")), ["rest", "lunch", "rest"]);
    for (const w of [3, 2, 1]) for (const ph of ["dusk", "night"]) assert.equal(sceneAt(w, ph), "rest", `${w} ${ph}`);
  });
  test("the lamp is lit at dusk and night; the children doze only in the evening", () => {
    const at = (ph, o) => { const p = plan(ctx(2, ph, o)); return [p.lamp, p.asleep]; };
    assert.deepEqual(at("afternoon"), [false, false]);
    assert.deepEqual(at("dusk"), [true, false]);
    assert.deepEqual(at("night", { rising: false }), [true, true]);
    assert.deepEqual(at("night", { rising: true }), [true, false]);
  });
  test("weather never changes a scene; the neighbour brings snow in snow or frost, an umbrella in rain and storm", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      const p = plan(ctx(2, "morning", { family, band })), snow = family === "snow" || band === "freezing";
      assert.equal(p.scene, "mother", `${family} ${band}`);
      assert.equal(p.snow, snow, `${family} ${band}`);
      assert.equal(p.umbrella, !snow && (family === "rain" || family === "storm"), `${family} ${band}`);
      assert.ok(SCENES.includes(p.scene));
    }
  });
});

describe("materice-rs: the art", () => {
  test("every frame of a sprite has the same size and known colours", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || v.pal[ch], `${k}: ${ch}`);
    }
  });
  const red = (g) => g.join("").includes("c");
  test("the cord is on the tied frames only", () => {
    for (const who of ["mother", "father"]) {
      const tied = [F.surprised, F.offer, F.offer2, F.freeLaugh, F.door, F.door2, F.scold];
      ART[who].frames.forEach((f, i) => assert.equal(red(f), tied.includes(i), `${who} ${i}`));
    }
    for (const who of ["girl", "boy"]) ART[who].frames.forEach((f, i) => assert.equal(red(f), [K.tied, K.offer, K.offer2].includes(i), `${who} ${i}`));
  });
  test("the one about to be tied already holds the gift, and holds it out once tied", () => {
    const apple = (g) => g.join("").includes("r");
    for (const i of [F.sit, F.away, F.surprised, F.offer, F.offer2]) assert.ok(apple(ART.mother.frames[i]), `the plate ${i}`);
    for (const i of [F.sit, F.away, F.surprised, F.offer, F.offer2]) assert.ok(ART.father.frames[i].join("").includes("y"), `the parcel ${i}`);
    for (const i of [K.sit, K.tied, K.offer, K.offer2]) assert.ok(ART.girl.frames[i].join("").includes("p"), `the treat ${i}`);
  });
  test("the lunch is meatless and no glass: bread, a pot, plain bowls", () => {
    const used = new Set(ART.lunch.frames[0].join(""));
    for (const ch of ["m", "i", "n"]) assert.ok(used.has(ch), ch);
  });
});
