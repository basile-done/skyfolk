// La Braderie de Lille: the weekend of the first Sunday of September and the
// Friday before; which scene plays when, the heap's height, what is bargained
// for, where the two places stand, the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "braderie-de-lille-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const row = (o) => CELLS.map(([phase, rising]) => I.planOf(ctx({ ...o, phase, rising })));

describe("Braderie de Lille on the calendar", () => {
  test("the Saturday before the first Sunday of September, two days, the Friday before; 2030 keeps the first Sunday's weekend", () => {
    for (const [y, m, d] of [[2027, 9, 4], [2028, 9, 2], [2029, 9, 1], [2030, 8, 31], [2031, 9, 6]]) {
      const at = (k) => { const x = new Date(Date.UTC(y, m - 1, d + k)); return beat(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()); };
      assert.equal(at(-2), null, `${y}`);
      assert.deepEqual(at(-1), [ID, "lead", 0], `${y}`);
      assert.deepEqual(at(0), [ID, "day", 0], `${y}`);
      assert.deepEqual(at(1), [ID, "day", 1], `${y}`);
      assert.equal(at(2), null, `${y}`);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.aka, S.since, S.version, S.cultures, S.region], ["Braderie de Lille", ["la Grande Braderie"], "0.3.4", 2, ["france"], ["Hauts-de-France"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
  });
});

describe("the story", () => {
  test("the scenario's table of scenes", () => {
    assert.deepEqual(row({ part: "lead" }).map((p) => p.scenes), [["pavement"], ["pavement"], ["chalk"], ["chalk"], ["early"], ["early"]]);
    assert.deepEqual(row({ dayIndex: 0 }).map((p) => p.scenes), [["early"], ["early"], ["bargain"], ["mussels", "bargain"], ["lamps"], ["lamps"]]);
    assert.deepEqual(row({ dayIndex: 1 }).map((p) => p.scenes), [["lamps"], ["lamps"], ["cage"], ["heap", "cage"], ["pack"], ["homeward"]]);
  });
  test("the heap: ankle on Saturday afternoon, knee at night, hip on Sunday morning, over the diners after", () => {
    assert.deepEqual(row({ dayIndex: 0 }).map((p) => p.heap), [0, 0, 0, 1, 2, 2]);
    assert.deepEqual(row({ dayIndex: 1 }).map((p) => p.heap), [3, 3, 3, 4, 4, 4]);
    assert.ok(row({ part: "lead" }).every((p) => p.heap === 0));
    assert.deepEqual(I.HEAP_SIZE.map((s) => s[0]), [0, 4, 8, 13, 29]);
    const seatedTop = 34 - (34 - 4 - 7 + 1 - 8); // the grandmother's head over the ground, seated
    assert.ok(I.HEAP_SIZE[4][0] > seatedTop, `${I.HEAP_SIZE[4][0]} over ${seatedTop}`);
  });
  test("the lamp stands until it is bought and is gone from Saturday dusk; then the chair, then the clock", () => {
    const p = I.planOf(ctx());
    assert.equal(p.lampBy, true);
    assert.equal(I.planOf(ctx({ phase: "dusk", rising: false })).lampBy, false);
    assert.equal(I.planOf(ctx({ dayIndex: 1 })).lampBy, false);
    assert.equal(I.bargainFor(p, {}), "lamp");
    assert.equal(I.bargainFor(p, { lamp: true }), "chair");
    assert.equal(I.bargainFor(p, { lamp: true, chairGone: p.key }), "clock");
    assert.equal(I.bargainFor(p, { lamp: true, chairGone: "another" }), "chair");
    assert.equal(I.bargainFor(p, { lamp: true, chairGone: p.key, clockGone: p.key }), null); // three things, no fourth
  });
  test("weather: hoods, a storm's table, wind, snow, frost, fog, the heat (the bargain first then)", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).look, p({ family: "rain" }).rain], ["rain", true]);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "snow", condition: "snowy", band: "freezing", temperature: -3 }).look, "snowcold");
    assert.equal(p({ family: "fog", condition: "fog" }).lit, true);
    const hot = p({ temperature: 31, band: "hot", phase: "afternoon", rising: false });
    assert.deepEqual([hot.look, hot.scenes[0]], ["hot", "bargain"]);
  });
  test("the places: one wide card for both, two of 200 px, one in turns, none under 200 px", () => {
    const c = (width, el) => ({ el, width });
    assert.deepEqual(I.stageCards([c(600, 1)]), [{ el: 1, parts: ["stall", "food"] }]);
    assert.deepEqual(I.stageCards([c(230, 1), c(230, 2)]), [{ el: 1, parts: ["stall"] }, { el: 2, parts: ["food"] }]);
    assert.equal(I.stageCards([c(230, 1)])[0].turns, true);
    assert.deepEqual(I.stageCards([c(190, 1)]), []);
    for (const storm of [false, true]) {
      const at = I.foodAt(storm);
      assert.ok(at.door < at.heap && Math.abs(at.gran - at.boy) >= 40, `${storm}`);
    }
    assert.ok(I.foodAt(true).table - I.foodAt(true).door < I.foodAt(false).table - I.foodAt(false).door);
  });
});

describe("the sprites", () => {
  test("every person in every weather's clothes, one grid; a face with eyes and a mouth in every pose", () => {
    for (const key of I.LOOK_KEYS) {
      for (const [who, d] of Object.entries(I.BL_PEOPLE_DEFS[key])) {
        assert.equal(d.frames.length, I.POSE_LIST.length, `${key} ${who}`);
        for (const [i, f] of d.frames.entries()) {
          const all = f.join("");
          assert.ok(all.includes("k") && all.includes("r"), `${key} ${who} ${I.POSE_LIST[i][0]}`);
        }
      }
    }
  });
  test("the things beside a person: the lamp as high, the cage a head and a half, stall lamps a hand", () => {
    const h = (n) => I.BL_ART[n].frames[0].length;
    assert.ok(h("lamp") >= 22 && h("lamp") <= 27);
    assert.ok(h("cage") >= 11 && h("cage") <= 16);
    assert.ok(h("lantern") <= 12);
  });
  test("the bucket makes the heap higher at every level", () => {
    for (const lv of [1, 2, 3, 4]) for (const k of ["heap", "heapSnow", "heapFog"]) assert.ok(I.BL_ART[`${k}${lv}m`].frames[0].length >= I.BL_ART[`${k}${lv}`].frames[0].length + 3, `${k}${lv}`);
  });
  test("the lamp is tapped, the pot reached over the table, the pocket lamp held up: poses with a face", () => {
    for (const n of ["tap", "dip", "sitput", "shine", "shinetip", "serve", "put", "pay"]) assert.ok(I.POSE_LIST.some((p) => p[0] === n), n);
    const hand = (who, pose) => I.BL_WHO[who] && 70 - 2 * I.bodyAt(who, pose).near[1];
    assert.ok(hand("gran", "dip") > 14 + 12 && hand("boy", "dip") > 14 + 10, "a diner's hand is over the pot's rim");
    assert.ok(hand("hunter", "tap") >= 34, "her hand is up at the shade");
  });
  test("heap: black shells with blue-grey inside, white on top in snow", () => {
    const art = I.heapRows(29, 16).join(""), snow = I.heapRows(29, 16, { snow: true }).join("");
    assert.ok(art.includes("K") && art.includes("B") && !art.includes("n"));
    assert.ok(snow.includes("n"));
  });
});
