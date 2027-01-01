// Surströmmingspremiär: the third Thursday of August; which scene plays when;
// the weather's choices; the stage on a card; sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "surstromming-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "dusk", rising: false, lastPhase: "night", ...extra });

describe("Surströmmingspremiär on the calendar", () => {
  test("the third Thursday of August, 2027 to 2031, that day alone", () => {
    for (const [y, d] of [[2027, 19], [2028, 17], [2029, 16], [2030, 15], [2031, 21]]) {
      assert.deepEqual(beat(y, 8, d), [ID, "day"], `${y}`);
      assert.equal(beat(y, 8, d - 1) || null, null);
      assert.equal(beat(y, 8, d + 1) || null, null);
    }
  });
  test("regional in Sweden, with its other name", () => {
    assert.deepEqual(S.region, ["Ångermanland", "Medelpad", "Hälsingland", "Västerbotten", "Norrbotten", "Jämtland"]);
    assert.deepEqual(S.aka, ["Surströmmingsskiva"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scene of each time of day", () => {
    const of = (o) => I.sceneOf(ctx(o));
    assert.deepEqual(of({ phase: "night", rising: true }), ["still"]);
    assert.deepEqual(of({ phase: "dawn", rising: true }), ["still"]);
    assert.deepEqual(of({ phase: "morning", rising: true }), ["fetch"]);
    assert.deepEqual(of({ phase: "afternoon" }), ["lay"]);
    assert.deepEqual(of({ phase: "dusk" }), ["open", "eat"]);
    assert.deepEqual(of({ phase: "night" }), ["eat", "late"]);
  });
  test("dusk opens once and then eats; the night eats three times before the last one", () => {
    const at = (o) => [0, 1, 2, 3, 4].map((n) => I.sceneAt(ctx(o), n));
    assert.deepEqual(at({ phase: "dusk" }), ["open", "eat", "eat", "eat", "eat"]);
    assert.deepEqual(at({ phase: "night" }), ["eat", "eat", "eat", "late", "late"]);
    assert.deepEqual(at({ phase: "afternoon", lastPhase: "afternoon" }), ["lay", "open", "eat", "eat", "eat"]);
  });
  test("weather: the canopy, coats, breath, heat from 25 degrees, the larger cloud", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).canopy, p({}).outfit, p({}).cloud], [false, "plain", "cloud"]);
    assert.equal(p({ family: "rain", condition: "rainy" }).canopy, true);
    assert.equal(p({ family: "rain", condition: "rainy" }).walk, "rain");
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.deepEqual([p({ family: "snow", condition: "snowy" }).canopy, p({ family: "snow", condition: "snowy" }).outfit], [true, "snow"]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "fog", condition: "fog" }).cloud, "cloudFog");
    assert.deepEqual([p({ band: "freezing", temperature: -2 }).cold, p({ band: "freezing", temperature: -2 }).outfit], [true, "coat"]);
    assert.deepEqual([p({ temperature: 24 }).cloud, p({ temperature: 25 }).cloud, p({ temperature: 25 }).outfit], ["cloud", "cloudBig", "hot"]);
  });
  test("the stage: no child on 200 to 320 px, none below 200", () => {
    assert.equal(I.stageOn(199), null);
    for (const w of [200, 230, 319]) assert.equal(I.stageOn(w).child, undefined);
    assert.equal(typeof I.stageOn(358).child, "number");
    for (const w of [230, 358]) {
      const a = I.stageOn(w);
      assert.ok(a.host < a.old && a.old < a.guest && a.guest < a.empty);
      assert.ok(a.guest - a.give >= 30 && a.guest - a.old >= 30);
    }
  });
});

describe("the pictures", () => {
  test("one size per sheet; no umbrella, fly or bulging tin", () => {
    for (const [name, { frames }] of Object.entries(I.ART)) for (const f of frames) assert.deepEqual([f.length, f[0].length], [frames[0].length, frames[0][0].length], name);
    assert.ok(Object.keys(I.ART).every((n) => !/umbrella|fly|glass/i.test(n)));
  });
  test("every letter of every picture is a colour of the palette", () => {
    for (const [name, { frames, pal }] of Object.entries(I.ART)) for (const f of frames) for (const r of f) for (const c of r) assert.ok(c === "." || c === "o" || pal[c], `${name}: ${c}`);
  });
  test("the tin: flat, about three times as wide as high shut, yellow and red", () => {
    for (const t of [I.TIN_SHUT, I.TIN_OPEN, I.TIN_EMPTY]) {
      assert.ok(t.length <= 5 && t[0].length === 9);
      assert.ok(t.join("").includes("y") && t.join("").includes("r"));
    }
    assert.equal(I.TIN_SHUT.filter((r) => /[^.]/.test(r)).length, 3);
  });
  test("the roof is see-through, and the cloud for under it is shorter", () => {
    assert.ok(I.ROOF <= 0.45);
    for (const n of ["cloud", "cloudBig", "cloudFog"]) assert.ok(I.ART[`${n}Low`].frames[0].length < I.ART[n].frames[0].length);
  });
  test("closed eyes are a thin line in a skin shade with a gap between; the child's nose has a hand on it", () => {
    const face = I.ssFigure("child", I.POSES.child.nose);
    assert.ok(face.some((r) => /YY.+YY/.test(r)));
    assert.ok(face.some((r) => r.includes("UUYUU")));
  });
  test("the old woman is the smallest, the guest the tallest; each pose of a walk exists for everyone", () => {
    const tall = (who) => I.FOLK[who].hip - I.FOLK[who].sh + I.FOLK[who].head + (33 - I.FOLK[who].hip);
    assert.ok(tall("guest") > tall("host") && tall("host") > tall("old"));
    for (const who of Object.keys(I.POSES)) for (let i = 0; i < 4; i++) assert.ok(I.NAMES[who].includes(`walk${i}`));
  });
  test("no name reads as hidden or a key", () => {
    assert.ok(Object.values(I.NAMES).flat().every((n) => !/secret|token|password/i.test(n)));
  });
});
