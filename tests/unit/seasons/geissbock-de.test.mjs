// Geißbockversteigerung: the Tuesday after Whitsun; the scene per time of
// day, the weather's touches, the boxes and the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "geissbock-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, partDays: 1, family: "clear", band: "mild", phase: "morning", rising: true, ...o });

describe("Geißbockversteigerung on the calendar", () => {
  test("the Tuesday after Whitsun, one day, the sample years", () => {
    for (const [y, m, d] of [[2027, 5, 18], [2028, 6, 6], [2029, 5, 22], [2030, 6, 11], [2031, 6, 3]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, m, d - 1), null, `${y} the day before`);
      assert.equal(beat(y, m, d + 1), null, `${y} the day after`);
    }
  });
  test("facts: Germany, Rhineland-Palatinate, one day, no phase limits, snow caps", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Rhineland-Palatinate"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.parts.day.phases, undefined);
    assert.equal(S.snowCaps, true);
  });
  test("through the card, with the others switched off", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-05-18"), [ID, "day"]);
    assert.equal(at("2027-05-17"), null);
    assert.equal(at("2027-05-19"), null);
  });
});

describe("Geißbockversteigerung: the plan", () => {
  test("a scene for every time of day, in the day's order", () => {
    const sc = (phase, rising) => I.plan(ctx({ phase, rising })).scene;
    assert.deepEqual(
      [sc("night", true), sc("dawn", true), sc("morning", true), sc("afternoon", false), sc("dusk", false), sc("night", false)],
      ["setout", "handover", "road", "arrive", "auction", "supper"],
    );
  });
  test("the weather changes the walk and never drops a scene", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) {
      for (const phase of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.ok(I.plan(ctx({ family, phase })).scene, `${family} ${phase}`);
    }
    assert.equal(I.plan(ctx({ family: "rain" })).shelter, true);
    assert.equal(I.plan(ctx({ band: "hot" })).shelter, true);
    assert.equal(I.plan(ctx()).shelter, false);
    assert.ok(I.plan(ctx({ family: "storm" })).speed > I.plan(ctx()).speed);
    assert.ok(I.plan(ctx({ family: "fog" })).gap < I.plan(ctx()).gap);
  });
  test("the warden and the soldier are there at dawn only; no child before dawn", () => {
    const names = (scene, narrow) => I.layout(scene, narrow).map((e) => e[1]);
    for (const scene of ["setout", "road", "arrive", "auction", "supper"]) {
      assert.ok(!names(scene).includes("warden") && !names(scene).includes("soldier"), scene);
    }
    assert.ok(names("handover").includes("warden") && names("handover").includes("soldier"));
    assert.ok(!names("setout").includes("child"));
    assert.ok(names("auction").includes("child"));
  });
  test("the crowd and the bidder who wins stand on the floor clear of the flights, and nobody on another", () => {
    for (const narrow of [false, true]) {
      const c = I.gbC(narrow), crowd = I.layout("auction", narrow).filter((e) => ["a", "b", "child", "winner"].includes(e[0]));
      assert.ok(crowd.some((e) => e[0] === "winner"), `the winner is in the crowd (narrow ${narrow})`);
      for (const e of crowd) {
        assert.ok(e[2] + (e[1] === "child" ? 9 : 12) <= c, `${e[0]} clear of the flight (narrow ${narrow})`);
        assert.equal(e[3], 0, `${e[0]} on the floor (narrow ${narrow})`);
      }
      for (let i = 1; i < crowd.length; i++) assert.ok(crowd[i][2] - crowd[i - 1][2] >= 24, `${crowd[i][0]} beside ${crowd[i - 1][0]}`);
    }
  });
  test("the winner's way up ends on the landing, where the auctioneer stands", () => {
    for (const narrow of [false, true]) {
      const L = I.layout("auction", narrow), w = L.find((e) => e[0] === "winner"), au = L.find((e) => e[0] === "auctioneer"), [x, up] = I.WINNER_PATH.at(-1);
      assert.equal(up, au[3], "on the landing's floor");
      assert.ok(au[2] - (w[2] + x) >= 24, "beside the auctioneer, not on him");
    }
  });
  test("the bell's swing ends still, and its last stroke comes after the bids", () => {
    const kf = I.SWING_KF, rot = (k) => +/rotate\((-?\d+)deg\)/.exec(k.transform)[1];
    assert.equal(rot(kf[0]), 0);
    assert.equal(rot(kf.at(-1)), 0);
    assert.ok(kf.every((k, i) => i === 0 || k.offset > kf[i - 1].offset));
    assert.ok(I.SWING_LAST > 700 + 3 * 1000 + 2 * 300 + 400, "after the three bids and the raised hammer");
  });
});

describe("Geißbockversteigerung: the sprites", () => {
  test("every sprite's frames are of one size; people and goat have the frames posed", () => {
    for (const [name, a] of Object.entries(S.art)) {
      const [f0] = a.frames;
      for (const f of a.frames) {
        assert.equal(f.length, f0.length, name);
        for (const row of f) assert.equal(row.length, f0[0].length, `${name}: ${row}`);
      }
    }
    for (const k of ["husband", "wife", "auctioneer", "owner", "townsman", "townswoman", "warden", "soldier"]) assert.equal(S.art[k].frames.length, 9, k);
    assert.equal(I.GOAT.length, 11);
  });
  test("a raised arm reaches above the head", () => {
    const top = (f) => f[0].slice(10);
    assert.notEqual(top(I.GB_MAN[7]), "..");
    assert.equal(top(I.GB_MAN[6]), "..");
  });
});
