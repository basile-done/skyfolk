// Christmas (United Kingdom): 24 to 26 December, which scene plays in which
// time of day, what the date remembers, the weather's choices, the things that
// change hands, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "christmas-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 1, family: "clear", condition: "sunny", band: "cold", temperature: 5, phase: "afternoon", rising: false, lastPhase: "night", ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const table = (dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })).join(" "));
const at = (scene, t, mode = "big", wx = {}, mem = {}) => I.frameOf(scene, t, mode, wx, mem);

describe("Christmas on the calendar", () => {
  test("2027 to 2031: the three days and nothing either side", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 23), null);
      for (const [d, i] of [[24, 0], [25, 1], [26, 2]]) assert.deepEqual(beat(y, 12, d), [ID, "day", i]);
      assert.equal(beat(y, 12, 27), null);
    }
  });
  test("the card's facts", () => {
    assert.deepEqual([S.name, S.since, S.version], ["Christmas (United Kingdom)", "0.3.4", 3]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the table of section 6", () => {
    assert.deepEqual(table(0), ["tree", "tree", "pies", "pies tree", "hang listen", "hang listen"]);
    assert.deepEqual(table(1), ["visit", "stockings", "stockings tree", "crackers joke", "pudding", "coin crowns"]);
    assert.deepEqual(table(2), ["tree", "tree", "football", "football walk", "walk", "crowns"]);
  });
  test("A then B: the first sequence is A, every later one B", () => {
    assert.deepEqual([0, 1, 2, 3].map((k) => I.planOf(ctx(), k)), ["crackers", "joke", "joke", "joke"]);
  });
  test("the stockings are hung once: after dusk has shown it, the night only listens", () => {
    const night = ctx({ dayIndex: 0, phase: "night" });
    assert.equal(I.planOf(night, 0, {}), "hang");
    assert.equal(I.planOf(night, 0, { hung: true }), "listen");
  });
  test("no night: the last light plays pudding, coin, then crowns", () => {
    const c = ctx({ phase: "dusk", lastPhase: "dusk" });
    assert.deepEqual([0, 1, 2, 3].map((k) => I.planOf(c, k)), ["pudding", "coin", "crowns", "crowns"]);
  });
  test("along the bottom of the screen, by day and hour", () => {
    const w = (dayIndex) => CELLS.map(([phase, rising]) => I.walkerOf(ctx({ dayIndex, phase, rising })));
    assert.deepEqual(w(0), ["children", "children", "children", "children", "children", "gown"]);
    assert.deepEqual(w(1), ["gown", "cracker", "cracker", "cracker", "pudding", "pudding"]);
    assert.deepEqual(w(2), Array(6).fill("ball"));
  });
  test("the room's widths", () => {
    assert.deepEqual([90, 200, 371, 372, 439, 440].map(I.xmModeOf), ["walk", "mid", "mid", "wide", "wide", "big"]);
  });
});

describe("the scenes", () => {
  test("crackers: five at the table, four pulled, two halves of each, the crowns after", () => {
    assert.equal(Object.keys(at("crackers", 1).people).length, 5);
    assert.deepEqual([at("crackers", 12).says.crackers, at("crackers", 12).says.crossed], [4, 5]);
    assert.deepEqual([at("crackers", 18).says.halves, at("crackers", 18).says.bang, at("crackers", 18).people.son.eyes], [8, 1, "t"]);
    assert.equal(at("crackers", 4).says.crowns, "");
    assert.equal(at("crackers", 30).says.crowns, "father:tiny mother:on son:low daughter:on grandmother:on");
    assert.equal(at("crackers", 12, "mid").says.crackers, 2);
  });
  test("dinner: no hand goes near the turkey's dish, and the slip stays in the hand", () => {
    for (const mode of ["wide", "big", "mid"]) {
      for (let t = 0; t <= 13; t += 0.5) {
        const people = at("crackers", t, mode).people, x = people.son.x;
        for (const [who, p] of Object.entries(people)) {
          if (who === "son") continue; // behind the dish
          for (const h of [p.l, p.r]) assert.ok(h[0] + 1 < x - 13 || h[0] > x + 12 || h[1] < 44, `${mode} ${t} s: ${who} at ${h}`);
        }
      }
      assert.equal(at("joke", 16, mode).says.slip, "held");
    }
  });
  test("visit: the stockings go from flat to full, and he is green", () => {
    assert.deepEqual([at("visit", 0).says.striped, at("visit", 0).says.large], [0, 0]);
    assert.deepEqual([at("visit", 33).says.striped, at("visit", 33).says.large], [2, 2]);
    assert.equal(at("visit", 14).says.gown, "green");
    assert.deepEqual([at("visit", 25.5).says.hush, at("visit", 25.5).says.cat], [1, "sit"]);
    assert.equal(at("visit", 1).fire, false);
  });
  test("pudding: the lamp is turned down, the flames go out on the table", () => {
    assert.equal(at("pudding", 10).says.pudding, "carried");
    assert.equal(at("pudding", 23).says.flames, "1.00");
    assert.equal(at("pudding", 30).says.flames, "0.00");
    assert.equal(at("pudding", 10).says.lamp, "low");
  });
  test("pies: the plate is emptied and looked under", () => {
    assert.equal(at("pies", 4).says.pies, 4);
    assert.equal(at("pies", 14).says.pies, 0);
    assert.equal(at("pies", 21).says.plate, "under");
  });
  test("football: the ball rolls between his feet before he throws himself after it", () => {
    const some = (from, to) => { for (let t = from; t < to; t += 0.25) if (at("football", t).says.between) return t; return null; };
    assert.ok(some(14, 20.6) != null);
    assert.equal(at("football", 24).says.dive, 1);
  });
  test("heat: no fire, no coat; snow and storm out of doors", () => {
    assert.equal(at("joke", 3, "big", { hot: true }).fire, false);
    assert.equal(at("walk", 12, "wide", { hot: true }).says.coats, 0);
    assert.equal(at("walk", 12, "wide", { rain: true }).says.hoods, 6);
    const p = at("walk", 12, "wide", { storm: true, rain: true }).people.grandmother;
    assert.ok(p.l && p.r, "both hands on the crown");
  });
  test("the fire is lit from dawn on Christmas Day, in the tree scene too", () => {
    assert.equal(at("tree", 3, "big", {}, { fire: true }).fire, true);
    assert.equal(at("tree", 3).fire, false);
    assert.equal(at("tree", 3, "big", { hot: true }, { fire: true }).fire, false);
  });
  test("pies come in on their plate", () => {
    assert.equal(at("pies", 1).says.pies, 4);
  });
  test("a row of cards: level tops side by side; the longest, then the lower", () => {
    const c = (left, top, width) => ({ el: {}, left, top, width });
    const row = I.xmRowOf([c(864, 558, 188), c(32, 238, 384), c(448, 238, 384), c(32, 558, 384), c(448, 558, 188), c(644, 558, 188), c(1060, 558, 188)]);
    assert.deepEqual([row.left, row.top, row.span], [32, 558, 1216]);
    assert.equal(I.xmRowOf([c(8, 238, 374), c(8, 366, 374)]), null);
  });
  test("along a row the ball and the boy come from its first end to the goal at the other", () => {
    const mem = { W: 608 }, boy = (t) => at("football", t, "wide", {}, mem).people.son.x;
    assert.ok(boy(1) < 60);
    assert.ok(boy(30) > 450);
    assert.ok(at("football", 27, "wide", {}, mem).says.ball > 400);
    assert.equal(I.xmSeconds("football", 190), I.XM_SECONDS.football);
    assert.equal(I.xmSeconds("football", 608), I.XM_SECONDS.football + 14);
  });
  test("along a row the two parties come from the two ends and meet on a card between", () => {
    const mem = { W: 608, meet: 353 }, T = I.xmSeconds("walk", 608, 353) - I.XM_SECONDS.walk + 9;
    const start = at("walk", 1, "wide", {}, mem).people, end = at("walk", T + 2, "wide", {}, mem).people;
    assert.ok(start.grandmother.x < 60 && start.stranger.x > 540);
    assert.deepEqual([end.grandmother.x, end.stranger.x], [339, 367]);
    assert.ok([0.5, 1, 1.5, 2].some((a) => at("walk", T + a, "wide", {}, mem).says.nod === 1));
  });
  test("every scene draws on every width it plays on", () => {
    for (const scene of Object.keys(I.XM_SECONDS)) for (const mode of ["big", "wide", "mid"]) {
      for (let t = 0; t < I.XM_SECONDS[scene]; t += 0.5) {
        const s = at(scene, t, mode);
        assert.ok(s.people && s.things, `${scene} ${mode} ${t}`);
      }
    }
  });
});

describe("sprites", () => {
  test("every sheet: frames of one size, every colour in the palette", () => {
    for (const [name, a] of Object.entries(I.XM_ART)) {
      const [first] = a.frames;
      for (const f of a.frames) {
        assert.equal(f.length, first.length, name);
        for (const row of f) { assert.equal(row.length, first[0].length, name); for (const ch of row) assert.ok(ch === "." || I.XM_PAL[ch], `${name} ${ch}`); }
      }
    }
  });
});
