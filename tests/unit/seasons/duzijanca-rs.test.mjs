// Dužijanca: its dates (15 August, two lead-up days, no afterglow), the
// scene each part and phase plays, the weather's flags and the sprite and
// content rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "duzijanca-rs";
const S = T.season(ID);
const I = S.internals;
const { ART, DZ_PAL, CAST, KOLO, KF, KN, DANCERS, FR, SCENES, DAY_SCENES, KEEPS, LOAF, plan, sceneOf } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
const ctx = (part, phase, o = {}) => ({ part, phase, rising: phase === "night" ? false : null, dayIndex: 0, daysToDay: part === "lead" ? 2 : 0, family: "clear", condition: "sunny", band: "mild", ...o });

describe("duzijanca-rs on the calendar", () => {
  test("13 and 14 August the lead-up, 15 August the day, nothing on the 12th or 16th, 2027–2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 8, 12), null, `${y}-08-12`);
      assert.deepEqual(beat(y, 8, 13), [ID, "lead", 0], `${y}-08-13`);
      assert.deepEqual(beat(y, 8, 14), [ID, "lead", 1], `${y}-08-14`);
      assert.deepEqual(beat(y, 8, 15), [ID, "day", 0], `${y}-08-15`);
      assert.equal(beat(y, 8, 16), null, `${y}-08-16`);
    }
  });
  test("the facts", () => {
    assert.deepEqual([...S.date.how], ["fixed", 8, 15, 8, 15]);
    assert.equal(S.parts.lead.days, 2);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Northern Bačka"]);
    assert.equal(S.name, "Dužijanca");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Дужијанца", "Dan Dužijance"]);
  });
  test("through the card, on its own dates only", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-08-13"), [ID, "lead"]);
    assert.deepEqual(at("2027-08-15"), [ID, "day"]);
    assert.equal(at("2027-08-12"), null);
    assert.equal(at("2027-08-16"), null);
  });
});

describe("duzijanca-rs: the story", () => {
  test("each lead day has its own scene in every phase", () => {
    for (const ph of PHASES) for (const rising of [true, false, null]) {
      assert.equal(sceneOf(ctx("lead", ph, { rising, daysToDay: 2 })), "plait");
      assert.equal(sceneOf(ctx("lead", ph, { rising, daysToDay: 1 })), "cooling");
    }
  });
  test("the day: every phase and the small hours their own scene", () => {
    const at = (ph, rising) => sceneOf(ctx("day", ph, { rising }));
    assert.deepEqual([at("night", true), at("dawn"), at("morning"), at("afternoon"), at("dusk"), at("night", false)], DAY_SCENES);
    assert.deepEqual(DAY_SCENES, ["stable", "peg", "wreath", "procession", "handing", "kolo"]);
    assert.equal(new Set(SCENES).size, 8);
    assert.equal(at("night", null), "kolo");
  });
  test("the weather never changes the scene, and the plan never throws", () => {
    for (const part of ["lead", "day"]) for (const ph of PHASES) for (const family of FAMILIES) for (const band of BANDS) {
      const p = plan(ctx(part, ph, { family, band }));
      assert.equal(p.scene, sceneOf(ctx(part, ph)));
      assert.ok(KEEPS[p.scene]);
    }
  });
  test("the weather's flags: covered in rain and storm, hats held in wind, the shade and the glint in heat, lamps in fog", () => {
    assert.equal(plan(ctx("day", "dusk", { family: "rain" })).wet, true);
    assert.equal(plan(ctx("day", "dusk", { family: "storm", condition: "lightning-rainy" })).wet, true);
    assert.equal(plan(ctx("day", "dusk")).wet, false);
    assert.equal(plan(ctx("day", "dusk", { condition: "windy", family: "partly" })).windy, true);
    assert.equal(plan(ctx("day", "dusk", { condition: "windy", family: "partly" })).lean, 1);
    assert.equal(plan(ctx("day", "dusk")).lean, 0);
    assert.equal(plan(ctx("day", "dusk", { band: "hot" })).hot, true);
    assert.equal(plan(ctx("day", "morning", { family: "fog" })).lit, true);
    assert.equal(plan(ctx("day", "morning")).lit, false);
  });
});

describe("duzijanca-rs: the art and the content rules", () => {
  test("every frame of a sprite the same size; every palette letter known", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || (v.pal || DZ_PAL)[ch], `${k}: ${ch}`);
    }
  });
  test("the costume: the girl in white with a little gold, bareheaded; the wreath and the straw ornaments only where set", () => {
    const n = (g, re) => (g.join("").match(re) || []).length;
    for (const f of CAST.bandasica) assert.ok(n(f, /G/g) > 3 && n(f, /G/g) < 40, "a little gold stitching");
    for (const f of CAST.bandas) assert.equal(n(f, /H/g), 0, "no wreath, no ornament yet");
    for (const f of CAST.bandasWreath) assert.ok(n(f, /[GH]/g) >= 20, "the wreath of ears");
    assert.ok(n(CAST.bandasBoth[FR.stand], /H/g) > n(CAST.bandasWreath[FR.stand], /H/g), "the ornament on his waistcoat");
    assert.ok(n(CAST.bandasicaStraw[FR.stand], /H/g) >= 3, "the matching one in her hair");
  });
  test("the loaf: a round golden loaf on a white napkin, covered or not; no knife, no cut", () => {
    assert.equal(LOAF.length, 2);
    assert.equal(LOAF[0].length, LOAF[1].length);
    const n = (g, re) => (g.join("").match(re) || []).length;
    assert.ok(n(LOAF[0], /[MNOP]/g) > 90, "crust");
    assert.ok(n(LOAF[0], /n/g) > 20, "napkin");
    assert.ok(n(LOAF[1], /[MNOP]/g) > 40 && n(LOAF[1], /n/g) > n(LOAF[0], /n/g), "under a cloth, the crust still showing");
  });
  test("the ring turns a full round, seven dancers, the bandašica among them", () => {
    assert.equal(KOLO.length, KF);
    assert.equal(KN, DANCERS.length);
    assert.equal(DANCERS[0].straw, true);
    assert.notDeepEqual(KOLO[0], KOLO[KF / 2]);
  });
  test("no flag, coat of arms or cross: the art names none", () => {
    assert.ok(!Object.keys(ART).some((k) => /flag|arms|cross|bust|priest|mayor/i.test(k)));
  });
});
