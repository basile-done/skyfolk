// Osmi mart: 8 March alone, which scene plays when and in which order, the
// weather's choices, and the sprite rules (every face has two eyes, the
// stall's table per state, no umbrella).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "osmi-mart-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 12, phase: "afternoon", rising: false, ...extra });

describe("Osmi mart on the calendar", () => {
  test("2027 to 2031: 8 March alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 3, 7), null);
      assert.deepEqual(beat(y, 3, 8), [ID, "day", 0]);
      assert.equal(beat(y, 3, 9), null);
    }
  });
  test("its facts", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days, S.region], [0, 0, ["nationwide"]]);
    assert.deepEqual([S.aka, S.since, S.version], [["Dan žena"], "0.3.4", 3]);
  });
});

describe("the story", () => {
  test("a scene list for every time of day", () => {
    const cells = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
    assert.deepEqual(cells.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["bucket"], ["setup"], ["choice", "friends"], ["street", "coins", "grandmother"], ["last"], ["home", "window"]]);
  });
  test("the order of the sequences", () => {
    const seq = (phase, n) => Array.from({ length: n }, (_, i) => I.sceneAt(ctx({ phase }), i));
    assert.deepEqual(seq("morning", 4), ["choice", "friends", "choice", "friends"]);
    assert.deepEqual(seq("afternoon", 5), ["street", "coins", "grandmother", "coins", "grandmother"]);
    assert.deepEqual(seq("night", 3), ["home", "window", "window"]);
    assert.deepEqual(seq("dusk", 2), ["last", "last"]);
  });
  test("weather and heat", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).variant, p({}).seller], ["n", "n"]);
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).variant, p({ family: "rain" }).seller], ["r", "n"]);
    assert.equal(p({ family: "storm" }).storm, true);
    assert.equal(p({ condition: "windy" }).variant, "w");
    assert.equal(p({ family: "snow", band: "freezing", temperature: -3 }).variant, "sg");
    assert.equal(p({ band: "freezing", temperature: -5 }).variant, "g");
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({ temperature: 25 }).variant, "h");
    assert.equal(p({ temperature: 27, family: "rain" }).variant, "r");
    assert.equal(p({ family: "fog" }).fog, true);
  });
  test("a full stall from 300 px, half from 180 px", () => {
    assert.deepEqual([179, 180, 299, 300].map(I.stallKind), [null, "half", "half", "full"]);
  });
});

describe("sprites", () => {
  test("every figure's every pose has two eyes", () => {
    for (const [who, o] of Object.entries(I.CHARS)) for (const name of I.POSE_NAMES) {
      const rows = I.person(o, name, {});
      const eyes = rows.join("").split("k").length - 1;
      assert.ok(eyes >= 2, `${who} ${name}`);
    }
  });
  test("a carnation on each side of the cat, one when one is left", () => {
    const red = (rows, from, to) => rows.some((r) => [...r].slice(from, to).includes("R"));
    const full = I.ring(0), one = I.ring(1), w = full[0].length;
    assert.ok(red(full, 0, 7) && red(full, w - 7, w));
    assert.ok(red(one, 0, 7) && !red(one, w - 7, w));
    assert.ok(!red(full, 9, w - 9), "the cat's face stays free");
  });
  test("the table has a sheet per state", () => {
    assert.equal(I.ART.table_full.frames.length, I.STATES.length);
    assert.equal(I.ART.table_half.frames.length, I.STATES.length);
  });
});

test("osmi-mart-rs: the cart's load shrinks with every bucket and is bare after the last", () => {
  for (const n of [5, 3]) {
    const size = Array.from({ length: n + 1 }, (_, taken) => I.ART.cart.frames[I.loadFrame(n, taken)].join("").replace(/[. ]/g, "").length);
    size.slice(1).forEach((s, i) => assert.ok(s < size[i], `${n} buckets, ${i + 1} taken`));
    assert.equal(I.loadFrame(n, n), 1);
  }
});
