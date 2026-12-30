// Mummers Parade: 1 January alone, which scene plays in which part of the day
// and weather, the stage on a card, the sprite rules (bare faces, a feather fan
// above the head, nobody with an umbrella but the comic's tiered one).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "mummers-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cold", temperature: 3, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (i, extra) => ({ ...extra, phase: CELLS[i][0], rising: CELLS[i][1] });
const scenes = (i, extra = {}, n = 3) => Array.from({ length: n }, (_, k) => I.planOf(ctx(at(i, extra)), k).scene);

describe("Mummers Parade on the calendar", () => {
  test("2027 to 2031: 1 January alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y - 1, 12, 31), null);
      assert.deepEqual(beat(y, 1, 1), [ID, "day", 0]);
      assert.equal(beat(y, 1, 2), null);
    }
  });
  test("one day, Pennsylvania", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Pennsylvania"]);
    assert.deepEqual(S.cultures, ["usa"]);
  });
});

describe("the story", () => {
  test("the table of the day, with the turns of the afternoon and dusk", () => {
    assert.deepEqual([0, 1, 2, 5].map((i) => scenes(i)[0]), ["ready", "fans", "band", "party"]);
    assert.deepEqual(scenes(3), ["comic", "fancy", "band"]);
    assert.deepEqual(scenes(4), ["band", "comic", "band"]);
  });
  test("rain and storm: the parade waits; the night and the small hours keep their scene", () => {
    for (const family of ["rain", "storm"]) {
      for (const i of [1, 2, 3, 4]) assert.ok(scenes(i, { family }).every((s) => s === "wait"), `${family} ${i}`);
      assert.deepEqual([scenes(0, { family })[0], scenes(5, { family })[0]], ["ready", "party"]);
    }
  });
  test("strong wind: the band in place of the fancy and of the fans", () => {
    const wind = { condition: "windy", family: "clear" };
    assert.deepEqual(scenes(3, wind), ["comic", "band", "band"]);
    assert.equal(scenes(1, wind)[0], "band");
  });
  test("rows: freezing, snow, fog, hot from 25 degrees", () => {
    assert.equal(I.planOf(ctx({ band: "freezing", temperature: -3 })).cold, true);
    assert.equal(I.planOf(ctx({ family: "snow" })).snow, true);
    assert.equal(I.planOf(ctx({ family: "fog" })).fog, true);
    assert.equal(I.planOf(ctx({ temperature: 24 })).hot, false);
    assert.equal(I.planOf(ctx({ temperature: 25 })).hot, true);
  });
  test("the boy is clumsy until a comic has played", () => {
    assert.equal(I.planOf(ctx(), 0, {}).clumsy, true);
    assert.equal(I.planOf(ctx(), 0, { comic: true }).clumsy, false);
  });
  test("rain: no drop is painted on the hand held out; they fall, one at a time", () => {
    assert.ok(I.ART.comic.frames[9].every((row) => !row.includes("v")));
    assert.equal(I.ART.drop.frames.length, 1);
  });
  test("the clubhouse: three fans in the small hours and at night, the banjo player's there at dawn, the awning in the wet only", () => {
    const P = (i, extra) => I.planOf(ctx(at(i, extra)));
    assert.equal(I.houseFor("ready", P(0), false).rack.length, 3);
    assert.equal(I.houseFor("party", P(5), false).rack.length, 3);
    assert.equal(I.houseFor("fans", P(1), false).rack.length, 2);
    assert.equal(I.houseFor("party", P(5), false).awn, -1);
    assert.equal(I.houseFor("wait", P(2, { family: "rain" }), false).awn, 0);
  });
  test("the stage: none under 200 px, two players on a narrow card, three on a wide one, the onlookers at the near end", () => {
    assert.equal(I.stageOn(199), null);
    assert.deepEqual([I.stageOn(230).n, I.stageOn(230).gran, I.stageOn(370).n], [2, null, 3]);
    for (const w of [370, 500, 800]) {
      const s = I.stageOn(w);
      assert.ok(s.gran < s.boy && s.boy < s.out && s.out < s.stops[0] && s.stops[2] < s.in && s.in <= w - 24, `${w}`);
      assert.ok(s.stops[1] - s.stops[0] >= 72, "a body of free road between two fans");
      assert.ok(s.out - s.boy >= 56, "the last fan clear of the boy's raised hand");
    }
    for (const len of [200, 800, 3000]) assert.ok(len / I.speedFor(len, 11, 24) <= 11, "a long road is walked faster: never over a minute");
  });
});

describe("the sprites", () => {
  const top = (f, ch) => f.findIndex((r) => [...r].some((c) => ch.includes(c)));
  test("a feather fan stands at least a head above the player and is twice the shoulders wide", () => {
    const fan = I.ART.banjoFanPlay.frames[4], bare = I.ART.banjoPlay.frames[4];
    assert.ok(top(bare, "BD") - top(fan, "WF") >= 9, "a head with its cap above the cap");
    const width = (f) => Math.max(...f.map((r) => { const a = r.search(/[^.]/), b = r.length - [...r].reverse().join("").search(/[^.]/); return a < 0 ? 0 : b - a; }));
    assert.ok(width(I.ART.fan.frames[0]) >= 20);
  });
  test("the saxophonist stands visibly taller than the other two", () => {
    const head = (n) => top(I.ART[n].frames[4], "BD");
    assert.ok(head("banjoPlay") - head("saxPlay") >= 4 && head("accPlay") === head("banjoPlay"));
  });
  test("the banjo has a round white head in a rim", () => {
    const chest = I.ART.banjoPlay.frames[4].join("");
    assert.ok(chest.split("n").length - 1 >= 35 && chest.split("c").length - 1 >= 20, "a white disc and its rim");
  });
  test("freezing: a scarf on the comic too", () => {
    for (const a of ["comic", "comicBare", "comicLow"]) assert.ok(I.ART[a + "Scarf"].frames[4].join("").includes("R"), a);
  });
  test("snow: an edged white heap on every hat, and the knock takes off the top canopy's only", () => {
    const n = (f) => f.join("").split("n").length - 1;
    for (const a of ["comic", "gran", "boy"]) { const s = I.SNOW_ART[a + "Snow"].frames[0].join(""); assert.ok(s.includes("n") && s.includes("c"), a); }
    const full = n(I.SNOW_ART.comicSnow.frames[4]), after = n(I.SNOW_ART.comicKnockedSnow.frames[4]);
    assert.ok(full > after && after > 0);
  });
  test("the dance at night: heads in profile, turned to the partner", () => {
    for (const [a, stand, dance] of [["gran", 0, 3], ["comicBare", 4, 12]]) {
      const nose = (f) => I.ART[a].frames[f].slice(8, 22).join("\n");
      assert.notEqual(nose(stand), nose(dance), a);
    }
  });
  test("the fancy is twice as wide as the boy's stretched arms reach", () => {
    assert.ok(I.FANCY_SIZES.wide.w > I.ART.boy.frames[5][0].length * 1.7);
    assert.ok(I.FANCY_SIZES.small.w < I.FANCY_SIZES.wide.w);
  });
  test("every front face has two eyes and a mouth", () => {
    for (const [name, f] of [["banjo", 4], ["sax", 4], ["acc", 4]]) {
      const frame = I.ART[`${name}FanPlay`].frames[f];
      assert.ok(frame.join("").includes("M"), name);
    }
    for (const a of ["comic", "gran", "boy", "fancy"]) assert.ok(I.ART[a].frames[a === "fancy" ? 2 : 0].join("").match(/k.*k/) && I.ART[a].frames[a === "fancy" ? 2 : 0].join("").includes("M"), a);
  });
  test("no painted face: no white or red round the mouths", () => {
    for (const a of ["banjoFanPlay", "comic", "boy", "gran"]) for (const row of I.ART[a].frames[0]) assert.ok(!/M{4}/.test(row), a);
  });
});
