// 'Obby 'Oss: 1 May (2 May after a Sunday), which scene plays when, what the
// date remembers, the room each scene needs, and the sprite rules (white
// without a sash, faces in every pose, only the dancer's own legs under the
// frame).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "obby-oss-gb";
const S = T.season(ID);
const I = S.internals;
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", temperature: 13, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("'Obby 'Oss on the calendar", () => {
  test("1 May, the 2nd when the 1st is a Sunday; no days around it", () => {
    for (const [y, m, d] of [[2027, 5, 1], [2028, 5, 1], [2029, 5, 1], [2030, 5, 1], [2031, 5, 1], [2033, 5, 2]]) {
      const n = T.DAY.num(y, m, d);
      const b = (k) => { const r = T.resolveDate(n + k, [S]); return r && [r.id, r.part]; };
      assert.deepEqual(b(0), [ID, "day"], `${y}`);
      assert.equal(b(-1), null, `${y} before`);
      assert.equal(b(1), null, `${y} after`);
    }
  });
  test("the facts", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Cornwall"]);
    assert.equal(S.version, 2);
  });
});

describe("the story", () => {
  test("the scenes of each part of the day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["singing"], ["dressing"], ["out", "dance", "sink"], ["dance", "sink"], ["home", "quiet"], ["home", "quiet"]]);
  });
  test("morning: out first, then dance and sink in turn; afternoon: dance and sink", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.planOf(ctx(), {}, n)), ["out", "dance", "sink", "dance", "sink"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx({ phase: "afternoon", rising: false }), {}, n)), ["dance", "sink", "dance", "sink"]);
  });
  test("home once a date, and the 'Oss never out after it", () => {
    for (const [phase, rising] of CELLS.slice(2)) {
      for (const n of [0, 1, 2]) assert.equal(I.planOf(ctx({ phase, rising }), { home: true }, n), "quiet", `${phase} ${n}`);
    }
    assert.equal(I.planOf(ctx({ phase: "dusk", rising: false }), {}), "home");
    assert.equal(I.planOf(ctx({ phase: "night", rising: false }), {}), "home");
    assert.equal(I.planOf(ctx({ phase: "night", rising: true }), { home: true }), "singing");
  });
  test("the room a scene needs", () => {
    assert.deepEqual([600, 360, 359, 300, 299, 180, 179].map(I.roomFor), ["door", "door", "all", "all", "three", "three", "bottom"]);
    assert.equal(I.playedAs("out", "all"), "dance");
    assert.equal(I.playedAs("out", "door"), "out");
    assert.equal(I.playedAs("sink", "three"), "sink");
  });
  test("weather: what is worn, and which 'Oss", () => {
    assert.equal(I.lookKey(ctx({ family: "rain" })), "r");
    assert.equal(I.lookKey(ctx({ family: "snow" })), "c");
    assert.equal(I.lookKey(ctx({ temperature: 25 })), "h");
    assert.equal(I.lookKey(ctx({ temperature: 24 })), "w");
    assert.match(I.ossKey(ctx({ family: "storm", condition: "lightning-rainy" }), 1), /^ossStorm/);
    assert.match(I.ossKey(ctx({ condition: "windy" }), 1), /^ossWind/);
    assert.equal(I.ossKey(ctx({ family: "rain", condition: "rainy" }), 1), "ossWet");
    // one wind: the sheet for the other facing is the mirrored one
    assert.notEqual(I.ossKey(ctx({ condition: "windy" }), 1), I.ossKey(ctx({ condition: "windy" }), -1));
  });
});

describe("the figures", () => {
  const people = Object.keys(I.WHO);
  const count = (rows, set) => rows.join("").split("").filter((c) => set.includes(c)).length;
  test("every pose of every person has its frame on every sheet", () => {
    for (const who of people) {
      for (const v of ["w", "r", "c", "h", "n"]) assert.equal(I.ART[`${who}_${v}`].frames.length, Object.keys(I.POSES[who]).length, `${who} ${v}`);
      for (const k of ["sing0", "sing1", "stand", "jump"]) assert.ok(k in I.POSES[who], `${who} ${k}`);
    }
  });
  test("the drum: skin on top, a hoop above and below, no stick across the skin's middle", () => {
    for (const k of ["stand", "hit", "still"]) {
      const f = I.personRows("drummer", I.POSES.drummer[k]);
      const y = f.findIndex((r) => r.includes("QQQQQQQQQ")), x = f[y].indexOf("QQQQQQQQQ");
      assert.ok(f.slice(y + 1).some((r) => r.includes("QQQQQQQQQ")), `${k} lower hoop`);
      assert.equal(f[y - 2][x + 4] + f[y - 1][x + 4], "mm", `${k} pale skin`);
    }
  });
  test("a face in every pose: eyes and a mouth", () => {
    for (const who of people) {
      I.ART[`${who}_w`].frames.forEach((f, i) => {
        assert.ok(count(f, "kb") >= 2, `${who} eyes ${Object.keys(I.POSES[who])[i]}`);
        assert.ok(count(f, "dq") >= 1, `${who} mouth ${Object.keys(I.POSES[who])[i]}`);
      });
    }
  });
  test("all in white: no red or blue on anybody (the girl's flowers aside)", () => {
    for (const who of people) {
      for (const v of ["w", "r", "c", "h"]) {
        I.ART[`${who}_${v}`].frames.forEach((f, i) => {
          if (!/^(f|bunch|give|gave|took|place)/.test(Object.keys(I.POSES[who])[i])) assert.equal(count(f, "rRuvU"), 0, `${who} ${v} ${i}`);
        });
      }
    }
  });
  const top = (rows, set) => rows.findIndex((r) => [...r].some((c) => set.includes(c)));
  const frame = (who, v, pose) => I.ART[`${who}_${v}`].frames[I.IDX[who][pose]];
  test("dancing and leaping, the followers' hands are above their heads", () => {
    for (const [who, hair] of [["elder", "X"], ["girl", "L"]]) {
      for (const k of ["up0", "up1", "jump"]) assert.ok(top(frame(who, "w", k), "s") < top(frame(who, "w", k), hair), `${who} ${k}`);
    }
  });
  test("walking home the girl's head tips from side to side", () => {
    const head = (k) => { const f = frame("girl", "w", k), r = f[top(f, "L") + 1]; return r.indexOf("L"); };
    assert.ok(head("q2") - head("q0") >= 4, `${head("q0")} ${head("q2")}`);
  });
  test("in the snow a scarf and a jumper in shades of their own", () => {
    for (const who of people) {
      assert.ok(count(frame(who, "c", "stand"), "Z") >= 8, `${who} scarf`);
      assert.ok(count(frame(who, "c", "stand"), "Ih") >= 8, `${who} jumper`);
    }
  });
  test("the 'Oss carries a painted mask; the head alone shows none of it", () => {
    const sheet = I.ART.oss.frames;
    assert.ok(count(sheet[I.OSS.stand], "R") > 20 && count(sheet[I.OSS.stand], "M") > 4, "mask and mane");
    assert.ok(count(sheet[I.OSS.peek], "R") < 6, "no mask yet");
    assert.ok(count(sheet[I.OSS.peek], "HM") > 20);
  });
  test("under the frame only the dancer's own two legs; flat, nothing", () => {
    const sheet = I.ART.oss.frames;
    const feet = (f) => f[f.length - 1].split(/\.+/).filter(Boolean).length;
    for (const k of [I.OSS.stand, I.OSS.leap]) assert.equal(feet(sheet[k]), 2);
    assert.equal(count(sheet[I.OSS.flat], "Ta"), 0);
    assert.equal(count(sheet[I.OSS.stand], "sW"), 0, "no person's colours in it");
  });
});
