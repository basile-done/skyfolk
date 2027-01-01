// Mårtensafton: 10 November alone; which scene plays in which time of day,
// the turns, the weather's choices, the stage on a card, and that no scene
// holds a live goose and the roast.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T } from "../env.mjs";

const ID = "martensafton-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 5, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Mårtensafton on the calendar", () => {
  test("2027 to 2031: 10 November alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 9), null);
      assert.deepEqual(beat(y, 11, 10), [ID, "day", 0]);
      assert.equal(beat(y, 11, 11), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.since, S.aka, S.cultures, S.region], ["Mårtensafton", "0.3.7", ["Mårtensgås", "Mårten gås"], ["sweden"], ["Skåne"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the table of section 6", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["sleep"], ["flock"], ["hide", "flock"], ["hide", "flock"], ["soup"], ["goose", "cake"]]);
  });
  test("by day the two take turns, at night the roast comes first and the cake ever after", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.sceneAt(ctx(), n)), ["hide", "flock", "hide", "flock"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.sceneAt(ctx({ phase: "night", rising: false }), n)), ["goose", "cake", "cake", "cake"]);
  });
  test("the weather's choices: heat from 25 degrees, never in the rain", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ temperature: 27, family: "rain", condition: "rainy" }).hot, false);
    assert.deepEqual([p({ family: "storm", condition: "lightning-rainy" }).storm, p({ family: "storm", condition: "lightning-rainy" }).wet], [true, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
  });
  test("the stage: none under 200 px, three geese to 260, then four; the second hiding only with room", () => {
    assert.equal(I.stageOn(190), null);
    assert.equal(I.stageOn(230).geese.length, 3);
    assert.equal(I.stageOn(260).geese.length, 4);
    assert.deepEqual([I.stageOn(280).fenceVariant, I.stageOn(360).fenceVariant], [false, true]);
  });
});

describe("the sprites", () => {
  test("no umbrellas; frames of one size each", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const [w, h] = [a.frames[0][0].length, a.frames[0].length];
      for (const f of a.frames) assert.ok(f.length === h && f.every((r) => r.length === w), name);
    }
  });
  test("a shaded finger before the lips; the cross mouth short, with skin below it", () => {
    const boy = I.PEOPLE.boy;
    for (const f of [I.FR.finger, I.FR.peek]) assert.ok(boy[f].some((r) => r.includes("RjR")), "lips on both sides of the finger");
    const rows = boy[I.FR.spread], y = rows.findIndex((r) => r.includes("RR"));
    assert.ok(y > 0 && !rows[y].includes("RRR"));
    assert.match(rows[y + 1].slice(rows[y].indexOf("RR"), rows[y].indexOf("RR") + 2), /^ss$/);
  });
  test("no scene holds a live goose and the roast", () => {
    const src = readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
    const room = src.slice(src.indexOf("// ---- the room's scenes"), src.indexOf("// ---- one sequence"));
    assert.ok(room.includes("S.roast"));
    assert.ok(!/goose\(X|S\.goose|S\.lead/.test(room), "no goose indoors or with the dish");
    const yard = src.slice(src.indexOf("// ---- the yard's scenes"), src.indexOf("// ---- the room's scenes"));
    assert.ok(!yard.includes("roast"), "no roast in the yard");
  });
});
