// Gävlebocken: the first Sunday of Advent; which scene plays in which time of
// day, the weather's choices, the stage on a card, the sprite rules and no
// source of light or smoke.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "gavlebocken-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 1, phase: "morning", rising: true, ...extra });

describe("Gävlebocken on the calendar", () => {
  test("2027 to 2031: the first Sunday of Advent alone", () => {
    for (const [y, m, d] of [[2027, 11, 28], [2028, 12, 3], [2029, 12, 2], [2030, 12, 1], [2031, 11, 30]]) {
      const n = T.DAY.num(y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(at(-1), null);
      assert.equal(at(1), null);
    }
  });
  test("one day, Gästrikland, Sweden", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.region, S.cultures], [["Gästrikland"], ["sweden"]]);
    assert.equal(S.name, "Gävlebocken");
  });
});

describe("the story", () => {
  test("which scene plays when", () => {
    const of = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
    assert.deepEqual(of("night", true), ["watch"]);
    assert.deepEqual(of("dawn", true), ["last-straw"]);
    assert.deepEqual(of("morning", true), ["gather"]);
    assert.deepEqual(of("afternoon", false), ["gather", "girl"]);
    assert.deepEqual(of("dusk", false), ["gather"]);
    assert.deepEqual(of("night", false), ["watch"]);
  });
  test("the weather's choices", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).wet, p({}).wind, p({}).hot, p({}).snow], [false, 0, false, false]);
    assert.deepEqual([p({ family: "storm", condition: "lightning-rainy" }).wet, p({ family: "storm", condition: "lightning-rainy" }).wind], [true, 2]);
    assert.equal(p({ condition: "windy" }).wind, 1);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(p({ band: "freezing" }).cold, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(p({ phase: "night", rising: true }).smallHours, true);
  });
  test("the wind blows one way whatever way a figure looks", () => {
    const P = (o) => I.planOf(ctx(o));
    assert.deepEqual([1, -1].map((d) => I.gvVariant(P({ condition: "windy" }), d)), ["windB", "windF"]);
    assert.deepEqual([1, -1].map((d) => I.gvVariant(P({ family: "storm", condition: "lightning-rainy" }), d)), ["stormB", "stormF"]);
    assert.equal(I.gvVariant(P({ family: "rain", condition: "rainy" }), 1), "wet");
    assert.equal(I.gvVariant(P({ temperature: 27 }), 1), "hot");
  });
  test("the stage: three times a person at least, three people on a narrow card, none under 200 px", () => {
    assert.equal(I.stageOf(199, 400), null);
    assert.equal(I.stageOf(400, 100), null);
    const narrow = I.stageOf(230, 400), wide = I.stageOf(400, 400), low = I.stageOf(400, 140);
    assert.deepEqual([narrow.few, narrow.n, narrow.at.she, wide.few, wide.n], [true, 62, undefined, false, 92]);
    assert.equal(I.stageOf(200, 400).n, 62);
    assert.equal(low.n, 62);
    for (const [w, st] of [[230, narrow], [400, wide], [260, I.stageOf(260, 400)]]) {
      assert.ok(st.left >= 0 && st.left + st.w <= w, "the goat is whole");
      for (const k of Object.keys(st.at)) assert.ok(st.at[k] > 4 && st.at[k] < w - 4, `${k} on the card`);
      for (const k of ["girl", "mother", "she", "he"]) if (st.at[k] != null) assert.ok(st.at[k] < st.fl, `${k} outside the fence`);
      assert.ok(st.at.man > st.fr);
    }
    // the person is 20 rows: even the smallest goat is three of them
    assert.ok(Math.min(...I.GV_SIZES) >= 60);
  });
  test("the chin: each step up raises the nose by several px", () => {
    for (const n of I.GV_SIZES) {
      const y = (p) => I.gvSpots(n, p).nose[1];
      assert.ok(y(I.GV.level) - y(I.GV.up) >= 3 && y(I.GV.up) - y(I.GV.high) >= 1.5);
      assert.ok(y(I.GV.sink) - y(I.GV.level) >= 6);
    }
  });
  test("no light source and no smoke of any kind", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/gavlebocken-se.js", import.meta.url), "utf8");
    for (const word of ["run.glow", "glowHtml", "steadyGlowHtml", "lampGlow", "fwRocket", "fwVolley", "emberFire", "emberSmoke", "firefly", "LOOKS.of(ctx).glow"]) assert.ok(!src.includes(word), word);
    assert.ok(!/glow\s*:/.test(src));
  });
});

describe("what was drawn for him and by him", () => {
  test("the beard hangs under the nose whatever the chin does", () => {
    for (const pose of [I.GV.level, I.GV.up, I.GV.high, I.GV.low, I.GV.sink]) {
      const s = I.gvSpots(92, pose);
      assert.ok(s.tip[1] - s.nose[1] > 10 && s.tip[0] < s.nose[0], `pose ${pose}: ${s.tip} ${s.nose}`);
    }
  });
  test("good night is a pale moon, nothing yellow", () => {
    assert.match(I.GV_ART.say.frames[0].join(""), /^[.nN]+$/);
  });
});
