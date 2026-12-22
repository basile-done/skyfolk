// Arbor Day: the day alone on the last Friday in April (the sample dates the
// research gives, the days around them), a scene for every time of day, what
// each weather changes, and the sprite rules (the young tree as tall as a
// child, the spade taller than the smallest, ordinary people, no words).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "arbor-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const at = (o = {}) => ({ part: "day", phase: "morning", condition: "sunny", family: "clear", band: "mild", rising: true, ...o });

describe("Arbor Day on the calendar", () => {
  const SAMPLES = [[2027, 30], [2028, 28], [2029, 27], [2030, 26], [2031, 25]];
  test("the last Friday in April: the day only, no lead-up, no afterglow", () => {
    for (const [y, d] of SAMPLES) {
      assert.deepEqual(beat(y, 4, d), [ID, "day", 0], `${y}-04-${d}`);
      assert.equal(beat(y, 4, d - 1), null, `${y}: the day before`);
      assert.equal(beat(y, d === 30 ? 5 : 4, d === 30 ? 1 : d + 1), null, `${y}: the day after`);
      assert.equal(new Date(Date.UTC(y, 3, d)).getUTCDay(), 5, `${y}: a Friday`);
    }
    const b = T.resolveDate(T.DAY.num(2027, 4, 30), [S]);
    assert.deepEqual([b.partDays, b.daysToDay, b.daysFromDay], [1, 0, 0]);
  });
  test("one day in each year from 2026 to 2040", () => {
    for (let y = 2026; y <= 2040; y++) {
      let n = 0;
      for (let d = 1; d <= 30; d++) if (beat(y, 4, d)) n++;
      assert.equal(n, 1, `${y}`);
    }
  });
  test("the United States calendar, nationwide, also National Arbor Day", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
  });
  test("through the card with the others switched off; seasons: { 'arbor-day-us': false } turns it off", () => {
    const go = (cfg) => { const b = T.seasonFor(card({ ...cfg, preview: { date: "2027-04-30" } })); return b && [b.id, b.part]; };
    assert.deepEqual(go(only(ID)), [ID, "day"]);
    assert.equal(go({ seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("snow caps in snow", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
  });
});

describe("Arbor Day: a scene for every time of day", () => {
  const scene = (phase, rising) => I.plan(at({ phase, rising })).scene;
  test("the schoolyard in the morning, the town in the afternoon, the doorstep at dusk, the new tree alone otherwise", () => {
    assert.equal(scene("morning", true), "school");
    assert.equal(scene("afternoon", false), "town");
    assert.equal(scene("dusk", false), "doorstep");
    assert.equal(scene("dawn", true), "alone");
    assert.equal(scene("night", false), "alone");
    assert.equal(scene("night", true), "alone");
    assert.equal(scene("night", null), "alone");
  });
});

describe("Arbor Day: the tree is planted in every weather", () => {
  test("a mild dry day: one watering, no hoods, no blanket, no stake", () => {
    const p = I.plan(at());
    assert.deepEqual([p.water, p.hoods, p.leaves, p.tie, p.strokes], [1, false, false, false, 2]);
  });
  test("rain and storm: hoods, nobody waters", () => {
    for (const family of ["rain", "storm"]) {
      const p = I.plan(at({ family }));
      assert.deepEqual([p.hoods, p.water], [true, 0], family);
    }
  });
  test("wind: the sapling is held and tied; a calm day is not", () => {
    assert.equal(I.plan(at({ family: "partly", condition: "windy" })).tie, true);
    assert.equal(I.plan(at()).tie, false);
  });
  test("snow or a late frost: harder earth, a blanket of leaves, no watering", () => {
    for (const o of [{ family: "snow" }, { band: "freezing" }]) {
      const p = I.plan(at(o));
      assert.deepEqual([p.strokes, p.leaves, p.water], [3, true, 0]);
    }
  });
  test("heat: the can comes twice, but not in the rain", () => {
    assert.equal(I.plan(at({ band: "hot" })).water, 2);
    assert.equal(I.plan(at({ band: "hot", family: "rain" })).water, 0);
  });
  test("steadier by evening: the sapling swings less at dusk and at night than while it is planted", () => {
    const w = (phase) => I.plan(at({ phase })).wobble;
    assert.ok(w("morning") > w("afternoon"));
    assert.ok(w("afternoon") > w("night"));
  });
});

describe("Arbor Day: the sprites", () => {
  const h = (ht) => I.HT[ht];
  test("the young tree is about as tall as a child", () => {
    const rows = I.SAPLING[0].length;
    assert.ok(rows >= h("tall") && rows <= h("adult") + 2, `${rows}`);
    assert.equal(I.SAPLING.length, 4);
  });
  test("the spade is taller than the smallest child, shorter than a grown-up", () => {
    const spade = I.ART.spade.frames[0].filter((r) => /[^.o]/.test(r)).length;
    assert.ok(spade > h("small"), `${spade}`);
    assert.ok(spade < h("adult"), `${spade}`);
  });
  test("every person has every pose, on one grid", () => {
    for (const k of Object.keys(I.PEOPLE)) {
      assert.equal(I.ART[k].frames.length, I.POSES.length, k);
      assert.equal(I.ART[`${k}Hood`].frames.length, I.POSES.length, k);
    }
  });
});
