// Húsvét: Western Easter Sunday and Monday; which scene plays in which part of
// the day, the weather's choices, the stage on a card and the sprite rules
// (the eggs, the bucket that is never tilted, nothing of the jug taken).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "husvet-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 1, family: "clear", condition: "sunny", band: "cool", temperature: 11, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Húsvét on the calendar", () => {
  test("Western Easter Sunday and Monday, 2027 to 2031", () => {
    for (const [y, m, d] of [[2027, 3, 28], [2028, 4, 16], [2029, 4, 1], [2030, 4, 21], [2031, 4, 13]]) {
      const n = T.DAY.num(y, m, d), of = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.part, b.dayIndex]; };
      assert.deepEqual([of(-1), of(0), of(1), of(2)], [null, ["day", 0], ["day", 1], null], `${y}`);
    }
    assert.deepEqual(beat(2027, 3, 29), [ID, "day", 1]);
  });
  test("the facts of the show", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days, S.name, S.since], [0, 0, "Húsvét", "0.3.7"]);
    assert.deepEqual([S.aka, S.region, S.cultures], [["Paștele catolic"], ["Transilvania", "Crișana"], ["romania"]]);
  });
});

describe("the story", () => {
  test("Sunday and Monday by the part of the day", () => {
    const of = (dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })));
    assert.deepEqual(of(0), [["gate"], ["gate"], ["dye"], ["plate"], ["plate"], ["gate"]]);
    assert.deepEqual(of(1), [["gate"], ["set-out"], ["sprinkle"], ["sprinkle", "count"], ["count"], ["scent"]]);
  });
  test("the walk without a wide card, and the second household", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({}).walk, "round");
    assert.equal(p({ dayIndex: 0 }).walk, "plate");
    assert.equal(p({ phase: "dawn" }).walk, "bird");
    assert.equal(p({ phase: "night", rising: false, dayIndex: 0 }).walk, "bird");
    assert.deepEqual([p({}).second, p({ phase: "afternoon", rising: false }).second], [false, true]);
  });
  test("weather and warmth", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain" }).rain, p({ family: "storm" }).rain, p({ family: "storm" }).speed > 1], [true, true, true]);
    assert.equal(p({ condition: "windy" }).windy, true);
    assert.equal(p({ family: "snow" }).snow, true);
    assert.equal(p({ band: "freezing", temperature: -3 }).ice, true);
    assert.deepEqual([p({ temperature: 24 }).hot, p({ temperature: 25 }).hot], [false, true]);
  });
  test("the stage: all three boys from 240 px, the tall one alone from 170 px", () => {
    assert.equal(I.stageOn(160), null);
    const narrow = I.stageOn(230), full = I.stageOn(370);
    assert.deepEqual([narrow.full, narrow.mid, full.full], [false, null, true]);
    assert.ok(narrow.pail > narrow.tall && narrow.pail + 12 <= 230);
    for (const w of [240, 300, 370, 900]) { const s = I.stageOn(w); assert.ok(s.small + 14 <= w && s.mid - s.tall >= 40, `${w}`); }
  });
  test("no card whose names or values the stage would hide", () => {
    const card = (ink) => ({ left: 0, top: 300, width: 370, free: 8, room: 200, ink });
    const text = { l: 60, r: 130, t: 250, b: 268, k: 1 };
    assert.equal(I.hides(card([text]), 30), true);
    assert.equal(I.hides(card([{ ...text, l: 300, r: 340 }]), 30), true, "where the boys walk");
    assert.equal(I.hides(card([{ ...text, t: 205, b: 222 }]), 30), false, "higher than anything drawn");
    assert.equal(I.hides(card([{ l: 10, r: 290, t: 240, b: 282, k: 1 }, { l: 0, r: 370, t: 240, b: 246, k: 1 }]), 30), false, "a slider and a card's edge");
    for (const w of [170, 240, 370]) { const s = I.stageOn(w); assert.ok(s.tall - s.girl >= 50, "room for the arc"); }
  });
  test("sprites: eight eggs and fewer on the plate, the bucket upright, no umbrella", () => {
    const red = (rows) => rows.join("").split("E").length - 1;
    assert.equal(I.PLATES.length, 10);
    assert.ok(red(I.PLATES[8]) > red(I.PLATES[5]) && red(I.PLATES[0]) === 0);
    assert.equal(I.PAILS.length, 7);
    assert.ok(I.BOY_F.includes("tip") && I.GIRL_F.includes("wagA"));
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k)));
  });
});
