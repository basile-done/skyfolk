// Mummers Parade (United States, Pennsylvania): 1 January; the scene by the
// time of day; what rain, wind and snow change; the route test and the
// stop's place; the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "mummers-us";
const S = T.season(ID);
const I = S.internals;
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", phase: "morning", rising: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };

describe("Mummers Parade on the calendar", () => {
  test("1 January 2027 to 2031, nothing the day before or after", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(beat(y, 1, 1), [ID, "day"], `${y}`);
      assert.equal(beat(y - 1, 12, 31), null, `${y} eve`);
      assert.equal(beat(y, 1, 2), null, `${y} after`);
    }
  });
  test("the facts: the United States, Pennsylvania, 0.3.4, no lead or after, no other name", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Pennsylvania"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.ok(!S.aka || !S.aka.length);
    const b = T.seasonFor(card({ shows: { cultures: ["usa"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  const row = (extra, key) => CELLS.map(([phase, rising]) => I.plan(ctx({ ...extra, phase, rising }))[key]);
  test("the scene by the time of day", () => {
    assert.deepEqual(row({}, "scene"), ["gather", "setoff", "march", "strut", "last", "last"]);
  });
  test("the tall feather pieces go on at dawn; the rack empties; the comic walks in the afternoon; no child early", () => {
    assert.deepEqual(row({}, "packs"), [false, true, true, true, true, true]);
    assert.deepEqual(row({}, "rack"), [2, 1, 0, 0, 0, 0]);
    assert.deepEqual(row({}, "comic"), [false, false, false, true, false, false]);
    assert.deepEqual(row({}, "child"), [false, false, true, true, true, true]);
  });
  test("rain, storm and exceptional weather: under the roof; wind: no tall pieces, no huge costume", () => {
    for (const family of ["rain", "storm", "exceptional"]) assert.ok(I.plan(ctx({ family })).under, family);
    for (const family of ["clear", "partly", "cloudy", "snow", "fog"]) assert.ok(!I.plan(ctx({ family })).under, family);
    const windy = I.plan(ctx({ family: "partly", condition: "windy", phase: "afternoon" }));
    assert.deepEqual([windy.windy, windy.packs, windy.far, windy.comic], [true, false, false, true]);
  });
  test("the huge costume: the afternoon, dry and calm, once in the day", () => {
    const a = ctx({ phase: "afternoon" });
    assert.ok(I.plan(a).far);
    assert.ok(!I.plan(a, { far: true }).far);
    assert.ok(!I.plan(ctx({ phase: "afternoon", family: "snow" })).far);
    assert.ok(!I.plan(ctx()).far);
  });
  test("who stands under the roof: three players always, the rack early, the comic in the afternoon", () => {
    const names = (extra) => I.underRoof(I.plan(ctx({ family: "rain", ...extra }))).map(([n]) => n);
    assert.deepEqual(names({}), ["banjo", "sax", "accordion"]);
    assert.deepEqual(names({ phase: "night", rising: true }), ["rack", "banjo", "sax", "accordion"]);
    assert.deepEqual(names({ phase: "afternoon" }), ["banjo", "sax", "accordion", "comic"]);
  });
  test("a route is refused where a leg, a jump, the drop in or the jump off would cross the box", () => {
    const leg = (x0, x1, y) => ({ x0, x1, y });
    const legs = [leg(100, 300, 300), leg(400, 600, 300)];
    assert.equal(I.hits(legs, { x: 800, y: 700, w: 96, h: 52 }), false);
    assert.equal(I.hits(legs, { x: 150, y: 260, w: 96, h: 52 }), true, "on a leg");
    assert.equal(I.hits(legs, { x: 340, y: 240, w: 20, h: 20 }), true, "under the jump");
    assert.equal(I.hits(legs, { x: 60, y: 100, w: 96, h: 52 }), true, "under the drop in");
    assert.equal(I.hits(legs, { x: 650, y: 320, w: 96, h: 52 }), true, "under the jump off");
    assert.equal(I.hits(legs, { x: 1100, y: 320, w: 96, h: 52 }, 80, 1280), true, "under the leap off, on its way to the screen's edge");
    assert.equal(I.hits([leg(600, 400, 300), leg(300, 100, 300)], { x: 1100, y: 320, w: 96, h: 52 }, 80, 1280), false, "behind a leap off to the left edge");
  });
  test("the roof is only as tall as who stands under it: lower without the comic", () => {
    assert.ok(I.coverH(false) < I.coverH(true));
    assert.equal(I.ART.awningLow.frames[0].length, 36);
    assert.equal(I.ART.awning.frames[0].length, 46);
  });
  test("the stop: at least as far along as the last walker needs", () => {
    const legs = [{ x0: 0, x1: 100 }, { x0: 500, x1: 300 }];
    assert.deepEqual(I.stopSpot(legs, 80), { leg: 0, x: 80 });
    assert.deepEqual(I.stopSpot(legs, 170), { leg: 1, x: 400 });
    assert.equal(I.stopSpot(legs, 900), null);
  });
  test("with no blank spot, a standing thing takes the card whose least bad spot hides least, not the first in order", () => {
    const at = (name, top, ink) => ({ name, top, left: 0, l: 0, r: 400, width: 400, room: 200, ink });
    const text = (t, b, k) => ({ l: 0, r: 400, t, b, k }), spot = { w: 220, up: 94 };
    const tiles = at("under two tiles and a heading", 235, [text(150, 235, 1)]), graph = at("under a graph", 747, [text(700, 747, 0.3)]), blank = at("blank", 900, []);
    assert.deepEqual(I.leastFirst([tiles, graph], spot).map((c) => c.name), [graph.name, tiles.name]);
    assert.deepEqual(I.leastFirst([tiles, graph, blank], spot).map((c) => c.name), [blank.name, graph.name, tiles.name]);
  });
});

describe("the sprites", () => {
  test("every frame of a sprite is one size; players have 8, the comic 6", () => {
    for (const [k, d] of Object.entries(I.ART)) for (const f of d.frames) assert.deepEqual([f.length, f[0].length], [d.frames[0].length, d.frames[0][0].length], k);
    for (const k of I.PLAYERS) assert.equal(I.ART[k].frames.length, 8, k);
    for (const k of ["comic", "comicLow"]) assert.equal(I.ART[k].frames.length, 6, k);
  });
  test("a face is one natural skin tone with two eyes and a short mouth, the same in every frame", () => {
    for (const k of I.PLAYERS) {
      const skin = I.PLAYER_SKIN[k];
      assert.ok(I.SKINS.includes(skin), k);
      for (const f of I.ART[k].frames) {
        assert.equal(f[4].slice(5, 11), `${skin}k${skin}${skin}k${skin}`, k);
        assert.equal(f[5].slice(5, 11), `${skin}${skin}MM${skin}${skin}`, k);
      }
    }
  });
  test("snow on the tall feather piece lies on its coloured rays, where white shows", () => {
    let n = 0;
    I.FAN_SNOW.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === "n") { n++; assert.ok("mi".includes(I.FAN[y - 1][x - 1]), `${x},${y}`); } }));
    assert.ok(n >= 10, `${n} flakes`);
  });
  test("the comic sweats and breathes from his own face, behind his middle and under the canopies", () => {
    const f = I.ART.comic.frames[0], w = (f[0].length + 2) * 2, at = ([dx, dy]) => [Math.floor((w / 2 + dx) / 2) - 1, Math.floor(dy / 2) - 1];
    const [bx, by] = at(I.COMIC_FACE.brow), [mx, my] = at(I.COMIC_FACE.mouth);
    assert.equal(f[by][bx], "s", "the brow is skin");
    assert.ok("sM".includes(f[my][mx]), "the mouth is on the face");
  });
  test("the instruments are in the players' frames", () => {
    const has = (k, ch) => I.ART[k].frames.every((f) => f.join("").includes(ch));
    assert.ok(has("banjo", "CCCC"), "the banjo's round face");
    assert.ok(has("sax", "GGGG"), "the saxophone's bell");
    assert.ok(has("accordion", "d"), "the bellows");
  });
});
