// Mother's Day (USA): the second Sunday of May; which scene plays when; the
// weather's choices; the dresses and poses; no white flower.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "mothers-day-us";
const S = T.season(ID);
const I = S.internals;
// small hours, dawn, morning, afternoon, dusk, night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (k, more) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[k][0], rising: CELLS[k][1], ...more });

describe("Mother's Day on the calendar", () => {
  test("the second Sunday of May, one day", () => {
    const want = { 2027: 9, 2028: 14, 2029: 13, 2030: 12, 2031: 11 };
    for (const [y, d] of Object.entries(want)) {
      const days = [];
      for (let n = T.DAY.num(+y, 4, 25); n <= T.DAY.num(+y, 5, 31); n++) {
        const [b] = T.resolveAll(n, [S]);
        if (b) days.push([T.DAY.ymd(n)[1], T.DAY.ymd(n)[2], b.part]);
      }
      assert.deepEqual(days, [[5, d, "day"]], y);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Mother's Day");
    assert.equal(S.since, "0.3.4");
    assert.equal(S.version, 2);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the plan", () => {
  test("a scene for every part of the day", () => {
    assert.deepEqual(CELLS.map((_, k) => I.planOf(ctx(k)).scene), ["heart", "tray", "give", "meal", "shelf", "shelf"]);
  });
  test("the scenes in their order", () => {
    assert.deepEqual(CELLS.map((_, k) => I.sceneOf(ctx(k))), [["heart"], ["tray"], ["give"], ["meal", "bunch"], ["shelf"], ["shelf"]]);
  });
  test("the afternoon's two in turn; after the first bunch, the second is the arm in arm one", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx(3), { n }).scene), ["meal", "bunch", "meal", "bunch"]);
    assert.equal(I.planOf(ctx(3), { n: 1 }).seen, false);
    assert.deepEqual([I.planOf(ctx(3), { n: 3, bunch: true }).seen, I.planOf(ctx(3), { n: 2, bunch: true }).gran], [true, true]);
  });
});

describe("the weather", () => {
  const wx = (more) => I.weatherOf(ctx(3, more));
  test("the grandmother's coat: rain and storm a hood, snow a coat and hat, frost a coat, else none", () => {
    assert.equal(I.granOut(wx({ family: "rain" })), "granRain");
    assert.equal(I.granOut(wx({ family: "storm" })), "granRain");
    assert.equal(I.granOut(wx({ family: "snow", band: "freezing" })), "granSnow");
    assert.equal(I.granOut(wx({ band: "freezing" })), "granCoat");
    assert.equal(I.granOut(wx({})), null);
  });
  test("short sleeves in the heat, thick jumpers and slippers in the frost", () => {
    assert.equal(I.dressOf("mother", wx({ band: "hot" }), "pin"), "motherPinShort");
    assert.equal(I.dressOf("boy", wx({ band: "freezing" }), "pj"), "boyPjKnit");
    for (const name of ["mother", "boy", "sister", "father", "gran"]) for (const band of ["mild", "hot", "freezing"]) assert.ok(I.DRESSES[I.dressOf(name, wx({ band }))], `${name} ${band}`);
  });
  test("the window: rain, snow, fog, a lamp by day in a storm, stars at night", () => {
    assert.deepEqual([wx({ family: "rain" }).fall, wx({ family: "snow" }).fall, wx({}).fall], [0, 1, -1]);
    assert.equal(wx({ family: "fog" }).fog, true);
    assert.deepEqual([wx({ family: "storm" }).lamp, wx({}).lamp], [true, false]);
    assert.equal(I.weatherOf(ctx(0)).stars, true);
  });
});

describe("the pictures", () => {
  test("every pose of every dress is drawn, all frames of a sheet one size", () => {
    for (const [key, [name]] of Object.entries(I.DRESSES)) {
      const frames = S.art[key].frames;
      assert.equal(frames.length, I.NAMES[name].length + (name === "mother" ? 3 : 0), key);
      for (const f of frames) assert.deepEqual([f.length, f[0].length], [I.WHO[name].H, I.WHO[name].W], key);
    }
  });
  test("the dressing gown is striped on the sleeves too, two cells wide", () => {
    const up = S.art.motherGown.frames[I.frameOf("mother", "wow")].join("");
    assert.ok(up.includes("GG") && up.includes("gg"));
  });
  test("in the frost each keeps the own jumper in the two hugs", () => {
    const has = (pose, c) => S.art.motherKnit.frames[I.frameOf("mother", pose)].join("").includes(c);
    assert.ok(has("hug", "V") && has("embrace", "V"));
    assert.ok(!has("embrace", "Y"));
  });
  test("a plate can be heaped, half eaten and empty", () => {
    const food = S.art.plate.frames.map((f) => (f.join("").match(/[WTeR]/g) || []).length);
    assert.ok(food[0] < food[1] && food[1] < food[2]);
  });
  test("steam: soft wisps in four frames, with no dark edge", () => {
    assert.equal(S.art.wisps.frames.length, 4);
    assert.equal(S.art.wisps.ring, false);
    assert.deepEqual([...new Set(S.art.wisps.frames.flat().join(""))].sort(), [".", "N", "a"]);
  });
  test("every flower is pink or red, none white", () => {
    const petals = new Set(["p", "d", "z", "M"]);
    for (const k of ["carnation", "bunch", "hidden"]) {
      const letters = new Set(S.art[k].frames.flat().join(""));
      assert.ok([...petals].some((c) => letters.has(c)), k);
    }
    assert.ok(!S.art.carnation.frames.flat().join("").match(/[nwNH]/), "no white in the carnation");
  });
  test("the card: a heart, more of it each step", () => {
    const red = S.art.card.frames.map((f) => (f.join("").match(/z/g) || []).length);
    assert.equal(red[0], 0);
    assert.ok(red[1] < red[2] && red[2] < red[3]);
  });
  test("the room's widths: the whole family from 260 px, two from 200", () => {
    assert.deepEqual([I.ROOM.wide * 2, I.ROOM.narrow * 2], [260, 200]);
    assert.equal(I.roomFor("give", false), null);
    assert.equal(I.roomFor("shelf", false).flower, true);
    assert.equal(I.roomFor("meal", false).flower, false);
  });
});
