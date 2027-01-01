// Dan primirja: 10 and 11 November, which scene plays in which time of day and
// in what order, the plant's states, the weather's choices, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "dan-primirja-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 8, phase: "morning", rising: true, lastPhase: "night", ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (part, extra) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ part, phase, rising, ...extra })).join(" "));

describe("Dan primirja on the calendar", () => {
  test("2027 to 2031: the day before and the day", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 9), null);
      assert.deepEqual(beat(y, 11, 10), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 11, 11), [ID, "day", 0]);
      assert.equal(beat(y, 11, 12), null);
    }
  });
  test("the fields", () => {
    assert.deepEqual([S.name, S.since, S.version, S.region], ["Dan primirja", "0.3.4", 2, ["nationwide"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
  });
});

describe("the story", () => {
  test("the table of section 6", () => {
    assert.deepEqual(scenes("lead"), ["ledge", "ledge", "pin", "find", "lamp", "lamp ledge"]);
    assert.deepEqual(scenes("day"), ["ledge", "ledge", "water wait", "green street", "down", "lamp ledge"]);
    assert.deepEqual([scenes("lead", { lastPhase: "dusk" })[4], scenes("day", { lastPhase: "dusk" })[4]], ["lamp ledge", "down lamp"]);
  });
  test("the first scene once, the last from then on", () => {
    assert.equal(I.planOf(ctx(), {}).scene, "water");
    assert.equal(I.planOf(ctx(), { n2: 1 }).scene, "wait");
    assert.equal(I.planOf(ctx(), { n2: 5 }).scene, "wait");
  });
  test("the plant: dried, opening leaf by leaf, buds at green, in flower after; no flower before the afternoon of the 11th", () => {
    for (const part of ["lead", "day"]) for (const [phase, rising] of CELLS) {
      const c = ctx({ part, phase, rising }), small = phase === "night" && rising;
      for (const sc of I.sceneOf(c)) {
        const p = I.plantState(c, sc, 0);
        if (part === "lead" || small || phase === "dawn" || sc === "water") assert.equal(p, 0, `${part} ${phase} ${sc}`);
        else if (sc === "wait") assert.equal(p, 3);
        else if (sc !== "pin" && sc !== "street") assert.equal(p, sc === "green" ? 15 : 18, `${part} ${phase} ${sc}`);
      }
    }
    assert.deepEqual([0, 1, 2, 3, 9].map((n) => I.plantState(ctx(), "wait", n)), [3, 4, 5, 5, 5]);
  });
  test("weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).hood, p({}).hot, p({}).wind], [false, false, false]);
    assert.equal(p({ family: "rain", condition: "rainy" }).hood, true);
    assert.equal(p({ family: "snow", condition: "snowy" }).hood, true);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).wind, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.deepEqual([p({ temperature: 24 }).hot, p({ temperature: 25 }).hot], [false, true]);
    assert.equal(p({ band: "freezing", temperature: -3 }).freezing, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("narrow cards: the same two sides, closer", () => {
    const wide = I.stageOn(360), narrow = I.stageOn(220);
    for (const s of [wide, narrow]) assert.ok(s.gp < s.plant && s.plant < s.girl);
    assert.ok(narrow.girl - narrow.gp < wide.girl - wide.gp);
    assert.ok(narrow.rock < wide.rock);
  });
});

describe("sprites", () => {
  test("purple only on the plant, the flower and the drawing", () => {
    for (const name of ["rock", "rockSnow", "bird", "door", "table", "chair", "tree", "wall", "stone", "jumper"]) {
      assert.ok(I.ART[name].frames.every((f) => f.every((r) => !r.includes("P"))), name);
    }
  });
  test("the badge is at least 8 px and in every overlay frame", () => {
    assert.ok(I.FLOWER.length * 2 >= 8 && I.FLOWER[1].length * 2 >= 8);
    for (const who of ["girl", "gp", "mom", "oldw", "young"]) assert.ok(I.ART[`${who}Badge`].frames.every((f) => f.some((r) => r.includes("P"))), who);
  });
  test("each figure's sheet has every pose, twice in the wind", () => {
    for (const who of ["girl", "gp", "mom"]) {
      assert.equal(I.ART[who].frames.length, I.POSES[who].length);
      assert.equal(I.ART[`${who}W`].frames.length, 2 * I.POSES[who].length);
    }
  });
  test("the dried plant is 24 px wide at least, the rosette half as wide again", () => {
    const width = (f) => { const cols = f.flatMap((r) => [...r].map((c, i) => (c === "." ? null : i)).filter((i) => i != null)); return (Math.max(...cols) - Math.min(...cols) + 1) * 2; };
    const dried = width(I.ART.plant.frames[0]), open = width(I.ART.plant.frames[7]);
    assert.ok(dried >= 24, `${dried}`);
    assert.ok(open >= dried * 1.5, `${open} ${dried}`);
  });
});

describe("quiet drawing", () => {
  const P = (who) => Object.fromEntries(I.POSES[who]);
  test("the flower is in the hand in every step of the way to the coat", () => {
    for (const who of ["gp", "mom"]) for (let i = 0; i < 4; i++) assert.deepEqual(P(who)[`c${i}`].held, [["flower", "f"]], `${who} ${i}`);
  });
  test("the hand lies on the crown of the cap, seen from the front, the elbow below the shoulder", () => {
    const p = P("gp").capTouch;
    assert.deepEqual([p.head, p.onCap], ["front", true]);
    assert.ok(p.f[0][1] > 0 && p.f[1][1] < p.f[0][1]);
  });
  test("the old woman bows on straight legs", () => {
    const p = P("oldw").bowFold;
    assert.equal(p.legs, undefined);
    assert.ok(p.drop <= 1 && p.lean <= 1);
  });
  test("a drop is small and round", () => {
    const [f] = I.ART.drop.frames;
    assert.ok(f.length <= 2 && f[0].length <= 2);
  });
});
