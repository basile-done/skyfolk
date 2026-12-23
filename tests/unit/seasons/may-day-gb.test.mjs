// May Day (England, 1 May): the calendar, one scene for each time of day, the
// plait that only grows, the answer to the weather, where the figures stand
// beside the maypole, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "may-day-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}, st) => CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising, ...extra }), st));
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];

describe("May Day on the calendar", () => {
  test("1 May 2027 to 2031, the day only", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 30), null, `${y}`);
      assert.deepEqual(beat(y, 5, 1), [ID, "day", 0]);
      assert.equal(beat(y, 5, 2), null, `${y}`);
    }
  });
  test("the facts: the United Kingdom calendar, England, no other name, the lengths from one constant", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 5, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [I.PARTS.lead.days, I.PARTS.after.days]);
    assert.deepEqual([I.PARTS.lead.days, I.PARTS.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["England"]);
    assert.equal(S.name, "May Day");
    assert.equal(S.aka, undefined);
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("one scene for each time of day", () => {
    assert.deepEqual(cells().map((p) => p.scene), ["wait", "choir", "crown", "dance", "dusk", "home"]);
  });
  test("no children in the small hours or at dawn, in any weather", () => {
    for (const family of FAMILIES) for (const p of cells({ family }).slice(0, 2)) assert.deepEqual([p.children, p.jack, p.tower], [false, false, true], family);
  });
  test("the plait is loose before the dance, grows from what was seen, and is whole at dusk and in the evening", () => {
    assert.deepEqual(cells().map((p) => p.stage), [0, 0, 0, 0, 4, 4]);
    for (let k = 0; k <= 4; k++) {
      const st = { plait: k, crowned: true };
      assert.deepEqual(cells({}, st).slice(2).map((p) => p.stage), [k, k, 4, 4]);
    }
  });
  test("the crown is set once a date: a morning seen already keeps it, and it is worn from then on", () => {
    const at = (phase, st) => I.plan(ctx({ phase, rising: phase === "morning" }), st);
    assert.deepEqual([at("morning", {}).crown, at("morning", {}).crowned], [true, false]);
    assert.deepEqual([at("morning", { crowned: true }).crown, at("morning", { crowned: true }).crowned], [false, true]);
    assert.equal(at("afternoon", {}).crowned, true);
    assert.equal(at("dusk", {}).crowned, true);
  });
  test("the weather: hoods and heavy ribbons in rain, blown in wind, quicker in storm, slower in heat; no weather stops the dance", () => {
    const at = (extra) => I.plan(ctx(extra));
    assert.deepEqual([at({}).hang, at({}).hoods], [1, false]);
    for (const family of ["rain", "storm"]) assert.deepEqual([at({ family }).hang, at({ family }).hoods], [3, true]);
    assert.equal(at({ condition: "windy", family: "partly" }).hang, 2);
    assert.ok(at({ family: "storm" }).turn < at({}).turn);
    assert.ok(at({ band: "hot" }).turn > at({}).turn);
    assert.equal(at({ family: "snow" }).snow, true);
    assert.equal(at({ family: "fog" }).lamp, true);
    for (const family of FAMILIES) assert.deepEqual([at({ family }).scene, at({ family }).children], ["dance", true], family);
  });
});

describe("where the figures stand", () => {
  const GROUP = I.GROUP;
  test("pole at the left end, the middle and the right end: nobody is put on the pole's side that has no room", () => {
    const at = (x0) => I.sides(0, 400, x0, x0 + I.BOX_W, GROUP, true);
    assert.deepEqual([at(2).queen, at(2).jack, at(2).jackAt], [1, 1, GROUP]);
    assert.deepEqual([at(140).queen, at(140).jack], [1, -1]);
    assert.deepEqual([at(278).queen, at(278).jack, at(278).jackAt], [-1, -1, GROUP]);
  });
  test("a card with no room beside the pole sends them to the next card", () => {
    const s = I.sides(0, 130, 5, 125, GROUP, true);
    assert.deepEqual([s.queen, s.jack], [0, 0]);
  });
});

describe("the pictures", () => {
  const sameSize = (f) => f.every((x) => x.length === f[0].length && x.every((r) => r.length === f[0][0].length));
  test("every figure has eight frames of one size; the Jack two, with the same leaves", () => {
    for (const [k, f] of Object.entries(I.FRAMES)) assert.ok(f.length === 8 && sameSize(f), k);
    assert.ok(I.JACK.length === 2 && sameSize(I.JACK));
    assert.deepEqual(I.JACK[0].slice(0, -3), I.JACK[1].slice(0, -3), "only the feet step");
    assert.notDeepEqual(I.JACK[0], I.JACK[1]);
  });
  test("the plait builds downward: each stage covers more of the trunk and keeps what was there", () => {
    const rows = [0, 1, 2, 3, 4].map((k) => I.poleRows(I.TALL, 0, k, false));
    for (let k = 1; k <= 4; k++) {
      const end = I.plaitRow(I.TALL, k), was = I.plaitRow(I.TALL, k - 1);
      assert.ok(end > was);
      assert.deepEqual(rows[k].slice(0, was), rows[k - 1].slice(0, was));
      assert.notDeepEqual(rows[k][end - 1], rows[k - 1][end - 1]);
    }
  });
  test("the tower's bells swing and the singers come and go", () => {
    const f = (s) => I.towerRows(I.TALL, s, 0, false).join("");
    assert.notEqual(f(0), f(1));
    assert.notEqual(f(3), f(5));
  });
});
