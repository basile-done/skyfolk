// Wolfauslassen: 10 November only, at dusk and after; which scene plays in
// which time of day, the weather's choices, the stage on a card, the sprite
// rules (every mark gone when the bells stand still).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "wolfauslassen-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 7, phase: "dusk", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Wolfauslassen on the calendar", () => {
  test("2027 to 2031: 10 November alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 9), null);
      assert.deepEqual(beat(y, 11, 10), [ID, "day", 0]);
      assert.equal(beat(y, 11, 11), null);
    }
  });
  test("one day at dusk and night, Bavaria, the Wolfausläuten name", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.deepEqual(S.region, ["Bavaria"]);
  });
});

describe("the story", () => {
  test("small hours: the bells at rest; dusk and night: the round; other times: nothing", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })).scene), ["wait", "none", "none", "none", "round", "round"]);
    assert.equal(I.plan(ctx()).light, "dusk");
    assert.equal(I.plan(ctx({ phase: "night" })).light, "night");
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).light, "off");
  });
  test("weather: two pairs and a short silence in a storm, a slip on ice, mild from 12 degrees", () => {
    const p = (o) => I.plan(ctx(o));
    assert.deepEqual([p({}).pairs, p({}).silence, p({}).shutFast], [3, 2000, false]);
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.pairs, storm.silence, storm.shutFast, storm.wet, storm.wind], [2, 1000, true, true, true]);
    assert.ok(storm.speed > p({}).speed);
    assert.equal(p({ family: "rain", condition: "rainy" }).wet, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(p({ band: "freezing", temperature: -3 }).slip, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(p({ temperature: 11 }).mild, false);
    assert.equal(p({ temperature: 12 }).mild, true);
  });
  test("the stage: the door a third of the way along, the group beyond the Hirte, two pairs on a narrow card, none below 170 px", () => {
    assert.equal(I.stageOn(169, 3), null);
    for (const [w, n] of [[170, 4], [200, 4], [239, 4], [240, 6], [358, 6], [600, 6]]) {
      const at = I.stageOn(w, 3);
      assert.equal(at.xs.length, n, `${w}`);
      assert.ok(at.back.every((b, i) => b === (i % 2 === 0)), "each pair: the far partner, then the near one");
      assert.ok(at.left >= 0 && at.hirte >= at.door + 32 && at.xs[0] > at.hirte, `${w}`);
      assert.ok(at.xs.every((x, i) => (!i || x > at.xs[i - 1]) && x <= w - 12), `${w}: ${at.xs}`);
      assert.ok(at.back.filter(Boolean).length === n / 2);
    }
    assert.ok(Math.abs(I.stageOn(358, 3).door - 358 / 3) <= 3);
    assert.equal(I.stageOn(358, 2).xs.length, 4);
  });
});

describe("the sprites", () => {
  const empty = (f) => f.every((r) => /^\.*$/.test(r));
  test("a standing or looking ringer has no sound mark and no drop; every ringing frame has a mark", () => {
    I.markSheet.forEach((f, i) => assert.equal(empty(f), i === 4 || i === I.RF.stand || i === I.RF.look, `marks ${i}`));
    for (const i of [I.RF.stand, I.RF.look]) assert.ok(empty(I.dropSheet[i].map((r) => r.replace(/o/g, "."))));
  });
  test("the verse is marks on the two talking frames only", () => {
    I.talkSheet.forEach((f, i) => assert.equal(empty(f.map((r) => r.replace(/o/g, "."))), !I.HF.talk.includes(i), `talk ${i}`));
  });
  test("six ringers, each in every dress of the weather; two with a round bell", () => {
    assert.equal(Object.keys(I.RINGERS).length, 24);
    const bell = (n) => I.RINGERS[n][6].slice(16, 20).map((r) => r.slice(17, 19));
    assert.notDeepEqual(bell("r1"), bell("r0"));
    assert.deepEqual(bell("r1"), bell("r4"));
  });
  test("one march mark for everybody, a bigger one and a wider swing at the door", () => {
    const size = (f) => I.markSheet[f].join("").replace(/[^y]/g, "").length;
    assert.equal(new Set([0, 1, 2, 3].map(size)).size, 1);
    assert.ok(size(7) === size(8) && size(7) > size(0));
    const reach = (f) => Math.max(...I.RINGERS.r0[f].slice(16, 20).map((r) => r.search(/[^.]\.*$/)));
    assert.ok(reach(8) - reach(7) > reach(1) - reach(3), "swing");
  });
  test("the Hirte's stick stands straight over his hat when raised, and hangs at his side else", () => {
    const top = (f) => I.HIRTE[f].findIndex((r) => r.includes("q"));
    assert.ok(top(8) < 4);
    assert.ok(top(6) > 18);
  });
});
