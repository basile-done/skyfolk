// medeltidsveckan-se: eight days from the Sunday on or after 2 August; which
// sequence plays in which part of the day; the weather's clothes; the stage a
// card holds; the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "medeltidsveckan-se";
const S = T.season(ID);
const I = S.internals;
const beat = (n) => { const b = T.resolveDate(n, [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, temperature: 20, ...extra });

describe("Medeltidsveckan on the calendar", () => {
  test("2027 to 2031: eight days from the first Sunday on or after 2 August, nothing around them", () => {
    for (const [y, d] of [[2027, 8], [2028, 6], [2029, 5], [2030, 4], [2031, 3]]) {
      const first = T.DAY.num(y, 8, d);
      assert.equal(T.resolveDate(first - 1, [S]), null, `${y}: the day before`);
      for (let i = 0; i < 8; i++) assert.deepEqual(beat(first + i), [ID, "day", i], `${y}, day ${i}`);
      assert.equal(T.resolveDate(first + 8, [S]), null, `${y}: the day after`);
    }
  });
  test("the facts: Sweden, Gotland, 0.3.7, no lead-up or afterglow", () => {
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["Gotland"]);
    assert.equal(S.since, "0.3.7");
    assert.deepEqual(S.aka, ["Medeltidsveckan på Gotland"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    const b = T.seasonFor(card({ shows: { cultures: ["sweden"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  const scenes = (phase, rising) => [...I.sceneOf(ctx({ phase, rising }))];
  test("the sequences of each part of the day", () => {
    assert.deepEqual(scenes("night", true), ["wall"]);
    assert.deepEqual(scenes("dawn", true), ["set-up"]);
    assert.deepEqual(scenes("morning", true), ["market", "archery"]);
    assert.deepEqual(scenes("afternoon", false), ["joust", "market", "archery"]);
    assert.deepEqual(scenes("dusk", false), ["joust", "market"]);
    assert.deepEqual(scenes("night", false), ["wall"]);
  });
  test("they take turns", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.planOf(ctx(), {}, n).scene), ["joust", "market", "archery", "joust", "market"]);
  });
  test("the boy's hood: after the market, and in the afternoon and at dusk", () => {
    assert.equal(I.planOf(ctx({ phase: "morning", rising: true }), {}).hood, false);
    assert.equal(I.planOf(ctx({ phase: "morning", rising: true }), { hood: true }).hood, true);
    assert.equal(I.planOf(ctx({ phase: "dusk" }), {}).hood, true);
  });
  test("the weather: rain, storm, wind, snow, fog, freezing, heat from 25 degrees", () => {
    assert.equal(I.weatherOf(ctx({ family: "rain" })).wet, true);
    assert.equal(I.weatherOf(ctx({ family: "storm" })).storm, true);
    assert.equal(I.weatherOf(ctx({ condition: "windy", family: "cloudy" })).wind, true);
    assert.equal(I.weatherOf(ctx({ family: "snow" })).snow, true);
    assert.equal(I.weatherOf(ctx({ family: "fog" })).fog, true);
    assert.equal(I.weatherOf(ctx({ band: "freezing" })).breath, true);
    assert.equal(I.weatherOf(ctx({ temperature: 24 })).heat, false);
    assert.equal(I.weatherOf(ctx({ temperature: 25 })).heat, true);
  });
  test("hoods: up in the wet, down in the heat", () => {
    const d = (o) => I.dress(I.weatherOf(ctx(o)));
    assert.deepEqual([d({}).woman, d({}).elder, d({}).boy, d({}).archer], ["woman", "elder", "boy", "archer"]);
    assert.deepEqual([d({ family: "rain" }).woman, d({ family: "rain" }).elder, d({ family: "rain" }).host, d({ family: "rain" }).archer], ["womanUp", "elderUp", "hostUp", "archerUp"]);
    assert.equal(d({ temperature: 28 }).elder, "elder");
  });
  test("the stage: the joust from 360 px, archer or stall from 240 px, else the ride along the bottom", () => {
    assert.equal(I.sceneOn("joust", 374), "joust");
    assert.equal(I.sceneOn("joust", 300), "archery");
    assert.equal(I.sceneOn("market", 240), "market");
    for (const s of ["joust", "market", "archery", "wall", "set-up"]) assert.equal(I.sceneOn(s, 230), "ride");
  });
  test("the arrows: outer ring, middle ring, centre", () => {
    const r = I.HITS.map(([x, y]) => Math.hypot(x, y));
    assert.ok(r[0] > r[1] && r[1] > r[2] && r[2] === 0);
  });
  test("the wall: a faint tint, the tower at the emptier end", () => {
    assert.ok(I.WALL_TINT <= 0.45);
    assert.equal(I.towerSide(0, 5), "left");
    assert.equal(I.towerSide(5, 0), "right");
    assert.equal(I.towerSide(0, 0), "right");
  });
  test("no umbrella in any sheet's names, and every sheet's frames are of one size", () => {
    for (const [k, d] of Object.entries(S.art)) {
      const w = d.frames[0][0].length, h = d.frames[0].length;
      assert.ok(d.frames.every((f) => f.length === h && f.every((r) => r.length === w)), k);
      assert.doesNotMatch(k, /umbrella/i);
    }
  });
});
