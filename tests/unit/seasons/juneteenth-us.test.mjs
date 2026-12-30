// Juneteenth: 19 June only; which scene plays at which time of day, what each
// weather changes, the stage on a card, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "juneteenth-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 20, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Juneteenth on the calendar", () => {
  test("2027 to 2031: 19 June alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 18), null);
      assert.deepEqual(beat(y, 6, 19), [ID, "day", 0]);
      assert.equal(beat(y, 6, 20), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version, S.region, S.cultures], ["Juneteenth", "0.3.4", 2, ["nationwide"], ["usa"]]);
    assert.deepEqual(S.aka, ["Juneteenth National Independence Day", "Jubilee Day", "Emancipation Day"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("a scene for every time of day; the table and the game take turns", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["embers"], ["lay"], ["stones"], ["table", "game"], ["reading"], ["dance"]]);
  });
  test("rain, storm and snow leave the game out; a storm reads at night too", () => {
    for (const o of [{ family: "rain" }, { family: "storm" }, { family: "snow" }, { band: "freezing", temperature: -5 }]) assert.deepEqual(I.sceneOf(ctx(o)), ["table"]);
    assert.deepEqual(I.sceneOf(ctx({ family: "storm", phase: "night" })), ["reading"]);
    assert.deepEqual(I.sceneOf(ctx({ family: "rain", phase: "night" })), ["dance"]);
  });
  test("weather: clothes, roof, covers, lamps, heat", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).v, p({}).roof, p({}).hot, p({}).lit], ["", false, false, false]);
    assert.deepEqual([p({ family: "rain" }).v, p({ family: "rain" }).roof], ["Rain", true]);
    assert.deepEqual([p({ family: "snow" }).v, p({ band: "freezing" }).v], ["Snow", "Coat"]);
    assert.equal(p({ condition: "windy", family: "clear" }).v, "Wind");
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({ family: "fog", condition: "fog" }).lit, true);
    assert.equal(p({ phase: "dusk" }).lit, true);
  });
  test("the table: bare in the small hours and at dawn, full from the afternoon, half eaten from dusk", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).table), ["bare", "bare", "away", "full", "half", "half"]);
  });
});

describe("the stage", () => {
  test("no stage under 200 px, a short table up to 260, the whole garden from there", () => {
    assert.equal(I.stageOn(199), null);
    assert.equal(I.stageOn(230).small, true);
    for (const w of [260, 300, 374, 600]) {
      const L = I.stageOn(w);
      assert.ok(!L.small && L.T0 >= 30 && L.T1 <= L.W - 20 && L.tw >= 60, `${w}`);
    }
  });
  test("the game stands clear of the table's end, on a narrow card the table is drawn shorter", () => {
    for (let w = 260; w <= 640; w += 2) {
      const L = I.stageOn(w), g = I.gameOn(L);
      assert.ok(g.gx >= L.T0 + g.tw - (g.short ? 4 : -7), `${w}: ${g.gx} ${g.tw}`);
      assert.ok(g.tw >= 36 && g.tw <= L.tw, `${w}`);
    }
    assert.equal(I.gameOn(I.stageOn(374)).short, false);
  });
  test("there is room for the neighbour's pot only once the dishes are moved up", () => {
    const L = I.stageOn(374), names = Object.keys(I.DISHES).filter((n) => n !== "pot");
    for (const n of names) assert.ok(I.dishX(L, n, true) <= I.dishX(L, n, false), n);
    assert.ok(I.dishX(L, "pot", true) > I.dishX(L, "pie", true));
  });
});

describe("the sprites", () => {
  test("every person has the four walking frames first", () => {
    for (const names of Object.values(I.NAMES)) assert.deepEqual(names.slice(0, 5), ["walk0", "walk1", "walk2", "walk3", "stand"]);
  });
  test("the tumbler the girl carries is empty, as it stands on the table", () => {
    const glass = (rows) => rows.join("").includes("I");
    for (const n of ["walk0", "walk1", "walk2", "walk3", "stand", "cup"]) assert.ok(glass(I.ART.girlGlass.frames[I.NAMES.girl.indexOf(n)]), n);
    assert.ok(glass(I.ART.girl.frames[I.NAMES.girl.indexOf("cup")]) && !glass(I.ART.girl.frames[I.NAMES.girl.indexOf("walk0")]));
  });
  test("three browns of skin, and every face has eyes and a mouth", () => {
    assert.equal(new Set(Object.values(I.WHO).map((q) => q.sk)).size, 3);
    for (const id of Object.keys(I.WHO)) for (const v of ["", "Rain", "Snow", "Coat"]) for (const rows of I.ART[`${id}${v}`].frames) {
      const all = rows.join("");
      assert.ok(all.includes("0") && all.includes("m"), `${id}${v}`);
    }
  });
});
