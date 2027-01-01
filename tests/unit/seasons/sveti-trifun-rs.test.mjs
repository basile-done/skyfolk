// Sveti Trifun: 14 February only; which scene comes when, what the weather
// changes, the first vine's state, the stage on a card and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "sveti-trifun-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cold", temperature: 5, phase: "morning", rising: true, lastPhase: "night", ...o });
const order = (o, n) => Array.from({ length: n }, (_, i) => I.sceneAt(ctx(o), i));

describe("Sveti Trifun on the calendar", () => {
  test("2027 to 2031: 14 February alone, no lead-up and no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 2, 13), null);
      assert.deepEqual(beat(y, 2, 14), [ID, "day", 0]);
      assert.equal(beat(y, 2, 15), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version, S.region], ["Sveti Trifun", "0.3.4", 2, ["Wine-growing districts"]]);
  });
});

describe("the sequences", () => {
  test("each part of the day, A then B and in turn", () => {
    assert.deepEqual(order({ phase: "night", rising: true }, 2), ["fox", "fox"]);
    assert.deepEqual(order({ phase: "dawn" }, 2), ["music", "music"]);
    assert.deepEqual(order({}, 5), ["bread", "cut", "wine", "cut", "wine"]);
    assert.deepEqual(order({ phase: "afternoon", rising: false }, 4), ["glass", "door", "glass", "door"]);
    assert.deepEqual(order({ phase: "dusk", rising: false }, 3), ["nextyear", "nextyear", "nextyear"]);
    assert.deepEqual(order({ phase: "night", rising: false }, 5), ["table", "goodnight", "table", "goodnight", "table"]);
    assert.deepEqual(order({ phase: "dusk", rising: false, lastPhase: "dusk" }, 4), ["nextyear", "table", "goodnight", "goodnight"]);
  });
  test("the first vine by scene; the bread's table", () => {
    assert.deepEqual(["fox", "bread", "cut"].map((s) => I.stateOf(s).cut), [false, false, false]);
    for (const s of ["wine", "glass", "nextyear", "goodnight"]) assert.equal(I.stateOf(s).cut, true, s);
    assert.deepEqual(["wine", "glass", "nextyear", "goodnight"].map((s) => I.stateOf(s).patch), [false, true, true, true]);
    assert.deepEqual(["bread", "cut", "wine", "nextyear"].map((s) => I.stateOf(s).table), ["empty", "", "", "cloth"]);
  });
  test("weather: the upper row wins, freezing and hot add to it", () => {
    const w = (o) => I.wxOf(ctx(o));
    assert.equal(w({}).sky, "clear");
    assert.equal(w({ family: "rain", condition: "rainy" }).sky, "rain");
    assert.equal(w({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(w({ family: "snow", condition: "snowy", band: "freezing" }).sky, "snow");
    assert.equal(w({ condition: "windy" }).sky, "other");
    assert.equal(w({ family: "cloudy", condition: "cloudy" }).sky, "other");
    assert.deepEqual([w({ temperature: 25 }).hot, w({ temperature: 24 }).hot, w({ temperature: 26 }).sky], [true, false, "clear"]);
  });
  test("the stage: two vines under 300 px, five or so on a wide card, none under 180", () => {
    assert.equal(I.stageOn(179), null);
    for (const w of [180, 220, 299]) assert.equal(I.stageOn(w).row.length, 1, `${w}`);
    for (const w of [300, 366, 700]) {
      const at = I.stageOn(w);
      assert.equal(at.row.length, 4);
      assert.ok(at.row.every((x, i) => x > (i ? at.row[i - 1] : at.V) + 30 && x <= w - 20), `${w}: ${at.row}`);
    }
  });
});

describe("the sprites", () => {
  test("a glass or the jug never at a mouth or before a face", () => {
    for (const [who, frames] of Object.entries(I.FRAMES)) for (const name of frames) {
      const p = I.POSES[name];
      if (!p || !["glass", "jug"].includes(p.thing || name)) continue;
      const hand = I.handAt(who, name), mouth = 2 * (40 - I.WHO[who].lh - I.WHO[who].th - 1), up = 80 - mouth;
      assert.ok(hand.up < up - 4 || (hand.up > up + 6 && hand.dx >= 10), `${who} ${name}: ${JSON.stringify(hand)} mouth ${up}`);
    }
  });
  test("one cane less and a pale stump after the cut; the stake has no bar", () => {
    const [a] = I.ART.vineC.frames, [b] = I.ART.vineCX.frames;
    const count = (rows, ch) => rows.join("").split(ch).length - 1;
    assert.ok(count(a, "x") > count(b, "x"));
    assert.ok(count(b, "I") > count(a, "I"));
  });
  test("the girl's hands stay off the ground when she stands or walks", () => {
    for (const name of ["stand", "w0", "w1", "w2", "w3", "rope"]) for (const which of ["f", "b"]) assert.ok(I.handAt("girl", name, which).up >= 6, `${name} ${which}`);
  });
  test("the folding halves the cloth: each sheet smaller than the one before", () => {
    const white = (p) => I.figure("host", p).join("").split("W").length - I.figure("host", "stand").join("").split("W").length;
    const [a, b, c] = ["fold1", "fold2", "fold3"].map(white);
    assert.ok(a > b && b > c && c > white("cloth"), `${a} ${b} ${c} ${white("cloth")}`);
  });
  test("both of them hold the cloth at one height when it is handed over", () => {
    assert.equal(I.handAt("host", "give").up, I.handAt("next", "reach2").up);
  });
  test("faces keep two eyes and a mouth in every look", () => {
    for (const who of Object.keys(I.WHO)) for (const look of [{}, { hood: true }, { snow: true }, { hot: true }]) {
      const rows = I.figure(who, "stand", look).join("");
      assert.ok(rows.split("k").length > 2 && rows.includes("m"), `${who} ${JSON.stringify(look)}`);
    }
  });
});
