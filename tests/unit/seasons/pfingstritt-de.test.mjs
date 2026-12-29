// Pfingstritt: Whit Monday; which scene plays when and what the date's record
// changes; the file's spacing and pace; the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "pfingstritt-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 15, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cell = (i, o = {}) => ctx({ phase: CELLS[i][0], rising: CELLS[i][1], ...o });

describe("Pfingstritt on the calendar", () => {
  test("Whit Monday 2027 to 2031, that day alone", () => {
    for (const [y, m, d] of [[2027, 5, 17], [2028, 6, 5], [2029, 5, 21], [2030, 6, 10], [2031, 6, 2]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("one day in Bavaria", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Bavaria"]);
  });
});

describe("the story", () => {
  test("a scene for every part of the day", () => {
    assert.deepEqual(CELLS.map((_, i) => I.sceneOf(cell(i))), ["doze", "deck", "ride", "wreath", "window", "window"]);
  });
  test("deck and wreath once for each record; ride and back take turns, ride first", () => {
    assert.equal(I.sceneOf(cell(1), { deck: true }), "ready");
    assert.equal(I.sceneOf(cell(3), { wreath: true }), "walk");
    assert.deepEqual([0, 1, 2, 3].map((rides) => I.sceneOf(cell(2), { rides })), ["ride", "back", "ride", "back"]);
  });
  test("the bridle: bare until deck was seen at dawn, decked on every horse of the morning", () => {
    assert.equal(I.plan(cell(1)).decked, false);
    assert.equal(I.plan(cell(1), { deck: true }).decked, true);
    assert.equal(I.plan(cell(2)).decked, true);
    assert.equal(I.plan(cell(0), { deck: true }).decked, false);
  });
  test("weather: capes, the storm without the stop, breath, fog, heat", () => {
    const p = (o) => I.plan(cell(3, o));
    assert.deepEqual([p({}).cape, p({}).stops], [false, true]);
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).cape, p({ family: "snow" }).cape, p({ family: "storm" }).cape], [true, true, true]);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).stops, false);
    assert.equal(p({ band: "freezing" }).breath, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.equal(p({ band: "hot" }).hot, true);
  });
  test("the file: cross, lantern, trumpet, then the riders, a horse's length apart, half that in fog", () => {
    const F = I.file(5, false), fog = I.file(5, true);
    assert.deepEqual(F.kinds, ["cross", "lantern", "trumpet", "rider", "rider", "rider", "rider", "rider"]);
    assert.equal(F.gap, 120);
    assert.equal(fog.gap, 90);
    assert.deepEqual(I.file(2, false, false).kinds, ["cross", "lantern", "rider", "rider"]);
  });
  test("a long way is crossed in about a minute, slower in heat", () => {
    for (const len of [500, 1800, 3200]) {
      assert.ok(len / I.speedOf(len, false) <= 63, `${len}`);
      assert.ok(len / I.speedOf(len, true) <= 73, `${len} hot`);
      assert.ok(I.speedOf(len, true) <= I.speedOf(len, false));
    }
  });
  test("the walk: the couple, then two or four lads in pairs, nobody inside another", () => {
    for (const n of [2, 4]) {
      const x = I.train(n).map((t) => t[1]).sort((a, b) => a - b);
      assert.equal(x.length, n + 2);
      assert.ok(x.every((v, i) => !i || v - x[i - 1] >= 22), `${x}`);
    }
  });
});

describe("the sprites", () => {
  test("the priest's robe reaches the ankles and bears a cross; no one holds an umbrella", () => {
    const rows = I.personFrame(I.PEOPLE.priest, I.PF.stand);
    assert.ok(rows[17].includes("R"));
    assert.ok(rows.slice(8, 14).some((r) => r.includes("Z")), "cross");
    assert.ok(!rows.join("").includes("T"), "no trousers");
  });
  test("the horse asleep lowers its head", () => {
    const top = (f) => I.horseRows(f, 0).findIndex((r) => r.slice(20).includes("X"));
    assert.ok(top(I.HF.doze) > top(I.HF.stand) + 4);
  });
  test("a shake of the head is seen: the head goes down by four sprite pixels or more", () => {
    const top = (f) => I.horseRows(f, 0).findIndex((r) => r.slice(24).includes("X"));
    assert.ok(top(I.HF.shake[1]) - top(I.HF.shake[0]) >= 4);
  });
});
