// Mid-Autumn Festival: the 15th of the eighth Chinese month alone, which
// scene plays in which part of the day, the weather's choices and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "mid-autumn-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 17, phase: "night", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Mid-Autumn Festival on the calendar", () => {
  test("2026 to 2030: the one day, no lead and no afterglow", () => {
    for (const [y, m, d] of [[2026, 9, 25], [2027, 9, 15], [2028, 10, 3], [2029, 9, 22], [2030, 9, 12]]) {
      const n = T.DAY.num(y, m, d);
      assert.deepEqual(beat(y, m, d), [ID, "day"]);
      assert.equal(T.resolveDate(n - 1, [S]), null);
      assert.equal(T.resolveDate(n + 1, [S]), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version], ["Mid-Autumn Festival", "0.3.4", 2]);
    assert.deepEqual(S.aka, ["Moon Festival", "Tết Trung Thu"]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Chinese American communities", "Vietnamese American communities"]);
  });
});

describe("which scene plays when", () => {
  test("the six parts of the day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["early"], ["early"], ["paper"], ["lion", "guard"], ["lanterns"], ["moon", "lanterns"]]);
  });
  test("a storm: no lion and no walk", () => {
    const storm = (phase) => I.sceneOf(ctx({ phase, family: "storm", condition: "lightning-rainy" }));
    assert.deepEqual(storm("afternoon"), ["guard"]);
    assert.deepEqual(storm("night"), ["moon"]);
  });
  test("the weather's choices", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).wet, p({}).wear, p({}).walkWear, p({}).snow, p({}).wind], [false, "plain", "plain", false, 0]);
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).walkWear, p({ family: "rain", condition: "rainy" }).wear], ["cape", "plain"]);
    assert.deepEqual([p({ band: "freezing" }).wear, p({ band: "freezing" }).snow], ["coat", true]);
    assert.equal(p({ band: "hot" }).wear, "short");
    assert.equal(p({ condition: "windy" }).wind, 1);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(p({ phase: "morning" }).lit, false);
    assert.equal(p({ phase: "dusk" }).lit, true);
  });
});

describe("sprite rules", () => {
  test("six of the family, each pose with two hands, a face and feet on the ground", () => {
    assert.equal(Object.keys(I.WHO).length, 6);
    for (const who of Object.keys(I.WHO)) for (const pose of Object.keys(I.POSES)) {
      if (I.POSES[pose].ride && who !== "little") continue; // only the smallest rides
      if (I.POSES[pose].for && I.POSES[pose].for !== who) continue; // a step of one person's way
      const g = I.person(who, pose).map((r) => r.join(""));
      assert.ok(g.join("").includes("K"), `${who} ${pose}: eyes or shoes`);
      assert.ok(g.join("").includes("D") || g.join("").includes("q"), `${who} ${pose}: a mouth`);
      assert.ok((g.join("").match(/S/g) || []).length >= 2, `${who} ${pose}: hands`);
    }
  });
  test("no arm longer than its owner", () => {
    for (const who of Object.keys(I.WHO)) for (const pose of Object.keys(I.POSES)) for (const side of ["l", "r"]) {
      if (I.POSES[pose].for && I.POSES[pose].for !== who) continue;
      const [x, y] = I.handAt(who, pose, side), m = I.measure(who);
      assert.ok(Math.hypot(x - (18 + (side === "l" ? -4 : 4)), y - m.sy) <= I.WHO[who].h * 0.62, `${who} ${pose} ${side}`);
    }
  });
  test("what a hand carries goes its way in small steps", () => {
    for (const [name, way] of Object.entries(I.PATHS)) for (const [i, p] of way.entries()) {
      if (!i) continue;
      const who = I.POSES[p].for;
      for (const side of ["l", "r"]) {
        const [a, b] = I.handAt(who, way[i - 1], side), [c, d] = I.handAt(who, p, side);
        assert.ok(Math.abs(a - c) <= 2 && Math.abs(b - d) <= 2, `${name} ${i}`);
      }
    }
  });
  test("the teapot is no fish's colour, and the blanket is one piece", () => {
    assert.equal(I.ART.blanket.frames.length, 2);
    assert.ok(!/[Oe]/.test(I.ART.teapot.frames[0].join("")));
  });
  test("the star lacks its top point until the red paper is on it", () => {
    const rows = (k) => I.ART[k].frames[0].map((r) => [...r]);
    const gap = rows("star1"), whole = rows("star3");
    const added = whole.flatMap((r, y) => r.flatMap((c, x) => (c === "M" && gap[y][x] !== "M" ? [[x, y]] : [])));
    assert.equal(added.length, 8);
    assert.ok(added.every(([x, y]) => gap[y][x] !== "V"), "nothing of the star there before");
    assert.equal(rows("paper").flat().filter((c) => c === "M").length, 8);
  });
  test("a star, a rabbit and a fish, and no umbrella anywhere", () => {
    assert.deepEqual(I.KIDS.map((k) => k.lamp), ["star", "rabbit", "fish"]);
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella|moon/i.test(k)));
  });
});
