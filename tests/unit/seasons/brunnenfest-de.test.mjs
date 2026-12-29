// Brunnenfest: the Saturday before 24 June and the Sunday; which scene plays in
// which part of the day, the fountain's state by the part of the day and the
// record, the stage on a card, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "brunnenfest-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Brunnenfest on the calendar", () => {
  test("2027 to 2031: the Saturday before St John's Day, then the Sunday", () => {
    for (const [y, d] of [[2027, 19], [2028, 17], [2029, 23], [2030, 22], [2031, 21]]) {
      assert.equal(beat(y, 6, d - 1), null);
      assert.deepEqual(beat(y, 6, d), [ID, "day", 0]);
      assert.deepEqual(beat(y, 6, d + 1), [ID, "after", 0]);
      assert.equal(beat(y, 6, d + 2), null);
    }
  });
  test("Bavaria, the other name", () => {
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.deepEqual(S.aka, ["Wunsiedler Brunnenfest"]);
  });
});

describe("the story", () => {
  const CELLS = [0, 1, 2, 3, 4, 5];
  const DONE = { greens: true, flowers: true, lamps: true, lighting: true, snuff: true };
  test("the first sequence of a part of the day, by the table", () => {
    assert.deepEqual(CELLS.map((c) => I.sceneOf("day", c, {})), ["bring", "greens", "flowers", "lamps", "lighting", "serenade"]);
    assert.deepEqual(CELLS.map((c) => I.sceneOf("after", c, {})), ["homeward", "snuff", "fresh", "visit", "stroll", "quiet"]);
  });
  test("each dressing scene plays once for a record, then tend or serenade", () => {
    assert.deepEqual(CELLS.map((c) => I.sceneOf("day", c, DONE)), ["bring", "tend", "tend", "tend", "serenade", "serenade"]);
    assert.equal(I.sceneOf("after", 1, DONE), "tend");
  });
  const look = (part, c, st) => { const s = I.stateAt(part, c, st); return [s.green, s.flowers, s.wreath, s.lamps, s.tubs]; };
  test("Saturday: each part of the day starts from the state of the parts before it, played or not", () => {
    assert.deepEqual(CELLS.map((c) => look("day", c, {})), [
      [0, 0, false, 0, true], [0, 0, false, 0, true], [8, 0, false, 0, true],
      [8, 8, false, 0, true], [8, 8, true, 1, false], [8, 8, true, 2, false],
    ]);
    assert.deepEqual(CELLS.map((c) => look("day", c, DONE)), [
      [0, 0, false, 0, true], [8, 0, false, 0, true], [8, 8, false, 0, true],
      [8, 8, true, 1, false], [8, 8, true, 2, false], [8, 8, true, 2, false],
    ]);
  });
  test("Sunday: dressed all day; lit in the small hours, at dawn until snuffed", () => {
    assert.deepEqual(CELLS.map((c) => look("after", c, {})[3]), [2, 2, 1, 1, 1, 1]);
    assert.equal(look("after", 1, DONE)[3], 1);
    assert.ok(CELLS.every((c) => look("after", c, {}).join() === [8, 8, true, look("after", c, {})[3], false].join()));
  });
  test("a fresh date: the plan names its scene, at dusk the lighting and then the serenade", () => {
    const p = (phase) => I.plan({ part: "day", family: "clear", band: "mild", phase, rising: false });
    assert.deepEqual([p("dusk").opener, p("dusk").scene], ["lighting", "serenade"]);
    assert.deepEqual([p("night").opener, p("night").scene], [undefined, "serenade"]);
  });
  test("in a storm the playing is half as long", () => {
    assert.deepEqual(I.playMs({ storm: true }), I.playMs({ storm: false }).map((v) => v / 2));
  });
  test("the weather", () => {
    const p = (o) => I.plan({ part: "day", family: "clear", band: "mild", phase: "night", rising: false, ...o });
    assert.equal(p({ family: "rain" }).wet, true);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.ok(p({ family: "storm", condition: "lightning-rainy" }).speed > p({}).speed);
    assert.equal(p({ family: "snow" }).snow, true);
    assert.equal(p({ band: "freezing" }).frost, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.equal(p({ band: "hot" }).hot, true);
  });
});

describe("the stage and the pictures", () => {
  test("a third of the way along a card of 220 px; narrow from 170; none below", () => {
    assert.equal(I.stageOn(169), null);
    assert.equal(I.stageOn(200).narrow, true);
    assert.equal(I.stageOn(358).f, 119);
    assert.equal(I.stageOn(358, -1).f, 239);
    assert.equal(I.stageOn(358).arch, true);
    for (let w = 220; w <= 600; w += 10) {
      const g = I.stageOn(w);
      assert.ok(g.f - 70 >= 0 && g.f + 126 <= w, `${w}: the tubs and the three stand on the card`);
    }
  });
  test("eight flowers in four colours, six lamps along the rim", () => {
    assert.equal(I.FLOWERS.length, 8);
    assert.equal(new Set(I.FLOWERS.map((f) => f[2])).size, 4);
    assert.equal(I.LAMP_X.length, 6);
  });
  test("a clear gap between the lamps, and a dark glass that is not the water's colour", () => {
    for (let i = 1; i < 6; i++) assert.ok(I.LAMP_X[i] - I.LAMP_X[i - 1] - I.ART.lampDark.frames[0][0].length * 2 >= 5);
    const glass = I.ART.lampDark.frames[0][3];
    assert.ok(!/[gVn]/.test(glass), glass);
  });
  test("every sprite uses its palette only, and every row of a frame is as wide", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const pal = d.pal || I.BF_PAL;
      for (const f of d.frames) {
        assert.equal(new Set(f.map((r) => r.length)).size, 1, name);
        for (const ch of f.join("")) assert.ok(ch === "." || pal[ch], `${name}: ${ch}`);
      }
    }
  });
});
