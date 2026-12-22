// Pfingstritt (Germany, Bavaria): Whit Monday, no lead-up or afterglow; the
// scene per time of day; the file's order (the cross, the lantern, the
// priest); only men ride; the wreath of gold and silver wire; the weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "pfingstritt-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (c, extra, step) => I.plan(ctx({ phase: CELLS[c][0], rising: CELLS[c][1], ...extra }), step);
const has = (rows, ch) => rows.some((r) => r.includes(ch));

describe("Pfingstritt on the calendar", () => {
  test("2027 to 2031: Whit Monday alone, nothing on the Sunday or the Tuesday", () => {
    for (const [y, m, d] of [[2027, 5, 17], [2028, 6, 5], [2029, 5, 21], [2030, 6, 10], [2031, 6, 2]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      const n = T.DAY.num(y, m, d);
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y}: Whit Sunday`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y}: the Tuesday`);
    }
  });
  test("the facts: Germany, Bavaria, 0.3.4, no lead-up and no afterglow", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Kötztinger Pfingstritt", "Pfingsthochzeit"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
  });
});

describe("the story", () => {
  test("the scene table: the dozing horse, the ribbons, the ride, the wreath then the walk, the window", () => {
    assert.deepEqual(CELLS.map((_, c) => at(c).scene), ["rest", "deck", "ride", "walk", "window", "window"]);
    assert.deepEqual(CELLS.map((_, c) => at(c).opener), [undefined, undefined, undefined, "wreath", undefined, undefined]);
  });
  test("the morning's file rides out and comes back in turn", () => {
    assert.deepEqual([0, 1, 2, 3].map((s) => at(2, {}, s).home), [false, true, false, true]);
  });
  test("the file: the cross at its head, then the lantern, then the priest, then riders", () => {
    assert.deepEqual(I.fileOf(6), ["cross", "lantern", "priest", "rider", "rider", "rider"]);
  });
  test("a long file: at least four, five on a phone, more on a longer road, and road left to walk", () => {
    assert.equal(I.ridersFor(370, 54), 5);
    assert.equal(I.ridersFor(300, 54), 4);
    assert.equal(I.ridersFor(640, 62), 7);
    assert.equal(I.ridersFor(2000, 62), 8);
    for (const len of [640, 900]) assert.ok(len - (I.ridersFor(len, 62) - 1) * 62 >= 180, `${len}`);
  });
  test("the pennants stand from the morning on, never before", () => {
    assert.deepEqual(CELLS.map((_, c) => at(c).pennants), [false, false, true, true, true, true]);
  });
});

describe("the weather", () => {
  test("capes in rain, storm, snow and exceptional weather; the ride goes on in all of them", () => {
    for (const family of ["rain", "storm", "snow", "exceptional"]) {
      assert.equal(at(2, { family }).cape, true, family);
      assert.equal(at(2, { family }).scene, "ride", family);
    }
    for (const family of ["clear", "partly", "cloudy", "fog"]) assert.equal(at(2, { family }).cape, false, family);
  });
  test("fog closes the file up; heat slows it and brings the shade; cold shows breath", () => {
    assert.ok(at(2, { family: "fog" }).gap < at(2).gap);
    assert.ok(at(2, { band: "hot" }).speed < at(2).speed);
    assert.equal(at(2, { band: "hot" }).shade, true);
    assert.equal(at(2).shade, false);
    assert.equal(at(5, { band: "hot" }).shade, false);
    assert.equal(at(2, { band: "cold" }).breath, true);
    assert.equal(at(2, { band: "freezing" }).breath, true);
    assert.equal(at(2).breath, false);
  });
  test("the pennants: flutter in a breeze, stream in wind and storm, hang in rain", () => {
    assert.equal(at(3).pennant, -1);
    assert.equal(at(3, { condition: "windy", family: "cloudy" }).pennant, 2);
    assert.equal(at(3, { condition: "lightning", family: "storm" }).pennant, 2);
    assert.equal(at(3, { condition: "rainy", family: "rain" }).pennant, 3);
  });
});

describe("the pictures", () => {
  test("only men ride: no rider picture has the bride's colours; the couple has them and a young man's", () => {
    for (const k of I.RIDER_KINDS) for (const f of I.ART[`r_${k}_c`].frames) assert.ok(!has(f, "B") && !has(f, "D"), k);
    for (const f of I.ART.couple.frames) assert.ok(has(f, "B") && has(f, "J"));
  });
  test("the cross bearer carries a plain cross above everyone's hats; the priest wears white with a cross", () => {
    const top = (rows) => rows.findIndex((r) => /[^.]/.test(r));
    const cross = I.ART.r_cross_c.frames[0], rider = I.ART.r_rider_c.frames[0];
    assert.ok(top(cross) < top(rider), "the cross stands higher than a rider");
    assert.ok(has(I.ART.r_priest_z.frames[0], "w") && has(I.ART.r_priest_z.frames[0], "y"));
    assert.ok(!has(rider, "w"));
  });
  test("the wreath is tiny in the hand and of both gold and silver wire, also in the close view and the window", () => {
    const w = I.ART.wreath.frames[0];
    assert.ok(w.length <= 9 && w[0].length <= 9);
    for (const name of ["wreath", "close", "window"]) {
      const f = I.ART[name].frames[0];
      assert.ok(has(f, "G") && has(f, "S"), name);
    }
    assert.equal(I.ART.close.scale, 3);
  });
  test("the pennants are plain and of many colours, no two or three state colours", () => {
    for (const f of I.ART.pennants.frames) assert.ok(["r", "y", "e", "v", "n"].every((c) => has(f, c)));
  });
});

describe("the horse at rest", () => {
  test("dozing, it lets its head down: nothing of it on the four top rows, unlike standing", () => {
    const empty = (rows) => rows.slice(0, 4).every((r) => !/[^.]/.test(r));
    assert.equal(empty(I.horseRows({ pose: 2 })), true);
    assert.equal(empty(I.horseRows({ pose: 0 })), false);
  });
});

describe("the road", () => {
  const card = (l, r, top) => ({ l, r, top, width: r - l, el: {} });
  const cards = [card(32, 220, 173), card(228, 416, 173), card(448, 636, 173), card(32, 416, 600)];
  test("cards side by side make one road; cards far apart or lower do not", () => {
    const rows = I.rowsOfCards(cards);
    assert.equal(rows.length, 2);
    assert.deepEqual([rows[0].l, rows[0].r, rows[0].top], [32, 636, 173]);
    assert.equal(I.rowsOfCards([card(0, 100, 50), card(200, 300, 50)]).length, 2);
  });
  test("the road is the widest row with the room asked for, at most 640 px of it", () => {
    const road = I.roadOf(cards, 52, 117, 800);
    assert.deepEqual([road.x0, road.x1, road.y], [36, 632, 173]);
    assert.equal(I.roadOf(cards, 118, 117, 800).y, 600, "the wreath needs more room above");
    assert.equal(I.roadOf([card(0, 2000, 300)], 52, 100, 800).x1 - 4, I.ROAD_MAX);
    assert.equal(I.roadOf([], 52, 100, 800), null);
  });
});
