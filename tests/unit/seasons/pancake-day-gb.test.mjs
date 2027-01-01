// Pancake Day: Shrove Tuesday alone, which scene plays when, the weather's choices, the stage on a card, the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "pancake-day-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 6, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const turns = (phase, rising, n) => Array.from({ length: n }, (_, i) => I.turnOf(ctx({ phase, rising }), i));
const card = (width, room = 200) => ({ width, room, top: 300 });

describe("Pancake Day on the calendar", () => {
  test("Shrove Tuesday 2027 to 2031, that day alone", () => {
    for (const [y, m, d] of [[2027, 2, 9], [2028, 2, 29], [2029, 2, 13], [2030, 3, 5], [2031, 2, 25]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      const n = T.DAY.num(y, m, d);
      for (const near of [n - 1, n + 1]) assert.equal(T.resolveDate(near, [S]), null);
    }
  });
  test("its names and region", () => {
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("each part of the day, the first scene and those after it", () => {
    assert.deepEqual(CELLS.map(([p, r]) => I.sceneOf(ctx({ phase: p, rising: r }))), [["eggs"], ["batter"], ["bell", "batter", "rope"], ["race", "rope"], ["toss"], ["toss", "last"]]);
    assert.deepEqual(turns("morning", true, 5), ["bell", "batter", "rope", "batter", "rope"]);
    assert.deepEqual(turns("afternoon", false, 4), ["race", "rope", "race", "rope"]);
    assert.deepEqual(turns("night", false, 4), ["toss", "last", "toss", "last"]);
  });
  test("weather: coats and hoods, a low pancake and a slow rope in a storm, wind to one side, heat from 25 degrees", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).kind, p({ family: "rain" }).kind, p({ family: "snow" }).kind, p({ temperature: 25 }).kind], ["dry", "rain", "snow", "hot"]);
    assert.equal(p({ temperature: 24, band: "hot" }).kind, "dry");
    assert.equal(p({ family: "rain", temperature: 26 }).kind, "hot");
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.ok(storm.lift < p({}).lift && storm.lean && storm.turn > p({}).turn && storm.seaHigh);
    assert.equal(p({ family: "exceptional" }).storm, true);
    assert.ok(p({ condition: "windy" }).wind < 0);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.equal(p({ band: "freezing", temperature: -2 }).freeze, true);
  });
  test("the stage: rope from 360 px else the race, the bell under an empty band else batter, narrow kitchens, the bottom without a card", () => {
    const s = (scene, cards) => { const r = I.stageOf(scene, cards); return [r.scene, r.card && r.card.width]; };
    assert.deepEqual(s("rope", [card(360)]), ["rope", 360]);
    assert.deepEqual(s("rope", [card(359)]), ["race", 359]);
    assert.deepEqual(s("bell", [card(180, 104)]), ["bell", 180]);
    assert.deepEqual(s("bell", [card(300, 90)]), ["batter", 300]);
    assert.deepEqual(s("toss", [card(180)]), ["toss", 180]);
    assert.deepEqual(s("toss", [card(90)]), ["race", null]);
    assert.deepEqual(s("race", [card(90)]), ["race", null]);
    assert.equal(I.kitchenOn(230).small, true);
    assert.equal(I.kitchenOn(280).win, null);
    assert.ok(I.kitchenOn(360).win > 0);
    for (const w of [360, 366, 400, 800]) { const n = I.skippersOn(w); assert.ok(n >= 4 && n <= 10); }
    assert.equal(I.skippersOn(366), 10);
  });
});

describe("the sprites", () => {
  test("every person's frames share one size; nobody has an umbrella", () => {
    for (const [n, a] of Object.entries(I.ART)) {
      const f = a.frames;
      assert.ok(f.every((x) => x.length === f[0].length && x.every((r) => r.length === f[0][0].length)), n);
      assert.ok(!/umbrella/.test(n));
    }
  });
  test("the pancake is thin and as wide as the pan; the last one is as small as a biscuit", () => {
    const span = (rows) => { const cols = rows.join("").split("").map((c, i) => [c, i % rows[0].length]).filter(([c]) => c !== "."); const x = cols.map(([, i]) => i); return [Math.max(...x) - Math.min(...x) + 1, rows.filter((r) => /[^.]/.test(r)).length]; };
    const [w, h] = span(I.CAKE[0]);
    assert.ok(w >= 10 && h <= 3, `${w} x ${h}`);
    assert.ok(span(I.CAKE[11])[0] <= 6);
  });
  test("the sea: a level horizon with a pale line of foam; in a storm long waves with white tops, never peaks", () => {
    const [calm] = I.ART.sea.frames;
    assert.ok(/^z+$/.test(calm[0]), "the horizon is level");
    assert.ok(calm[4].split("").filter((c) => c === "w").length > 24, "the line of foam");
    for (const f of I.ART.seaHigh.frames) {
      const crest = f.findIndex((r) => /[^.]/.test(r));
      // the highest water or foam is at least 4 art px (8 px on screen) long, so no point stands up
      assert.ok(/[^.]{4}/.test(f[crest] + f[crest]), f[crest]);
    }
  });
  test("the drops are single drops of 8 px or more; the runners' rain coats differ", () => {
    assert.ok(I.ART.drop.frames[0].length >= 4);
    const at = (n) => I.ART[`${n}_rain_0`].frames[0].join("");
    const count = (s, c) => s.split(c).length - 1;
    for (const [n, c] of [["runner0", "d"], ["runner1", "u"], ["runner2", "j"]]) assert.ok(count(at(n), c) > 20, n);
  });
});
