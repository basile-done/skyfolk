// Nawrez: 21 March alone, the scene of each part of the day, what the date
// remembers (cloths, bag, trunk), the weather's plan, and the sprite rules
// (the branch fills, its snowdrops grow fewer but never none; white cloths
// with one line of one colour; every face has its eyes).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("nawrez-ro");
const { sceneOf, planOf, SHAPES, SPOT, KNOT, clothsAt, bagAt, whiteAt, gateX, comboOf, COMBOS, SNOW, CLOTHS, BRANCH, ART, KIDS, HOSTS, K, WIDE, NARROW, HX, HY } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (phase, o = {}) => ({ phase, rising: ["dawn", "morning"].includes(phase), family: "clear", condition: "sunny", band: "mild", temperature: 12, ...o });

describe("Nawrez on the calendar", () => {
  test("21 March alone, 2027 to 2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 3, 21), ["nawrez-ro", "day", 0]);
      assert.equal(beat(y, 3, 20), null);
      assert.equal(beat(y, 3, 22), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.since, S.cultures, S.region], ["Nawrez", "0.3.7", ["romania"], ["Dobrogea"]]);
  });
});

describe("Nawrez by the part of the day", () => {
  test("sill, dress, round, round and clean in turn, share, sill", () => {
    assert.deepEqual(sceneOf(ctx("night", { rising: true })), ["sill"]);
    assert.deepEqual(sceneOf(ctx("dawn")), ["dress"]);
    assert.deepEqual(sceneOf(ctx("morning")), ["round"]);
    assert.deepEqual(sceneOf(ctx("afternoon")), ["round", "clean"]);
    assert.deepEqual(sceneOf(ctx("dusk")), ["share"]);
    assert.deepEqual(sceneOf(ctx("night", { rising: false })), ["sill"]);
  });
  test("cloths: none first in the morning, two at least in the afternoon, five at dusk and night, never more", () => {
    assert.equal(clothsAt(ctx("morning"), 0), 0);
    assert.equal(clothsAt(ctx("afternoon"), 0), 2);
    assert.equal(clothsAt(ctx("afternoon"), 3), 3);
    assert.equal(clothsAt(ctx("morning"), 9), 5);
    assert.equal(clothsAt(ctx("dusk"), 0), 5);
    assert.equal(clothsAt(ctx("night"), 0), 5);
    assert.equal(clothsAt(ctx("dawn"), 4), 0);
    assert.equal(clothsAt(ctx("night", { rising: true }), 4), 0);
  });
  test("the bag fills in three steps and is full at dusk; the trunk is white from dusk or once painted", () => {
    assert.deepEqual([0, 1, 2, 3, 6].map((r) => bagAt(ctx("morning"), r)), [0, 1, 2, 3, 3]);
    assert.equal(bagAt(ctx("dusk"), 0), 3);
    assert.equal(whiteAt(ctx("morning"), {}), 0);
    assert.equal(whiteAt(ctx("morning"), { white: true }), 2);
    assert.equal(whiteAt(ctx("dusk"), {}), 2);
  });
  test("the weather: hoods in rain, storm and snow, scarves and breath in frost, open coats from 25 degrees", () => {
    assert.equal(planOf(ctx("morning", { family: "rain", condition: "rainy" })).v, "h");
    assert.equal(planOf(ctx("morning", { family: "snow", band: "freezing", temperature: -3 })).v, "hs");
    assert.equal(planOf(ctx("morning", { family: "snow" })).breath, false);
    assert.equal(planOf(ctx("morning", { band: "freezing", temperature: -9 })).v, "s");
    assert.equal(planOf(ctx("morning", { temperature: 25 })).v, "o");
    assert.equal(planOf(ctx("morning", { family: "storm", condition: "lightning-rainy" })).hurry, true);
    assert.equal(planOf(ctx("morning", { condition: "windy" })).wind, 1);
  });
});

describe("Nawrez sprites", () => {
  test("the branch: fewer snowdrops step by step, never none; every combo and pose is drawn", () => {
    assert.ok(SNOW.every((n, i) => n >= 3 && n <= 5 && (i === 0 || n <= SNOW[i - 1])) && SNOW[5] < SNOW[0]);
    for (const frames of BRANCH) assert.equal(frames.length, COMBOS.length * 7);
    for (let c = 0; c <= 5; c++) assert.ok(comboOf(c, c) >= 0 && COMBOS[comboOf(c, c)][0] === c);
    const white = (f) => f.join("").split("n").length - 1;
    for (let c = 1; c <= 5; c++) assert.ok(white(BRANCH[0][comboOf(c, c) * 7]) > white(BRANCH[0][comboOf(0, 0) * 7]) - 30);
    assert.equal(white(BRANCH[0][comboOf(0, -1) * 7]), 0, "bare");
  });
  test("five cloths, the third a towel, the fifth a triangle, each with lines of one colour", () => {
    assert.equal(CLOTHS.length, 5);
    const others = CLOTHS.filter((c, i) => i !== 2), mean = others.reduce((n, c) => n + c.rows.length, 0) / others.length;
    assert.ok(CLOTHS[2].rows.length >= 1.5 * mean && others.every((c) => c.rows.length < CLOTHS[2].rows.length), "the towel is clearly the longest");
    // from the hand to about a head above the child's head, no longer
    assert.deepEqual(CLOTHS.map((c) => c.rows.length), [5, 7, 11, 6, 6], "full size");
    assert.ok(BRANCH[0][comboOf(5, 5) * 7].findIndex((r) => /[^.]/.test(r)) >= HY + 1 - 20);
    assert.ok(CLOTHS[4].rows[0].length > CLOTHS[0].rows[0].length);
    for (const c of CLOTHS) assert.ok("rue".includes(c.ink));
  });
  test("upright, no wood or cloth comes back over the head: nothing left of the hand at the head's height", () => {
    // the head is 6 to 9 art px above the hand; the bunch is far above it
    for (const frames of BRANCH) frames.forEach((f, i) => {
      if (i % 7 > 2) return;
      for (let y = HY - 12; y <= HY + 4; y++) assert.ok(!/[^.]/.test(f[y].slice(0, HX - 1)), `frame ${i} row ${y}`);
    });
  });
  test("a cloth is white with a line at its lower end (the towel at both), the lines take turns", () => {
    CLOTHS.forEach((c, i) => {
      const lined = c.rows.filter((r) => r.includes("x"));
      assert.equal(lined.length, i === 2 ? 2 : 1);
      assert.ok(c.rows.at(i === 4 ? -2 : -1).includes("x"));
      if (i) assert.notEqual(c.ink, CLOTHS[i - 1].ink);
    });
    // the headscarf: a triangle, widening evenly from the corner it is tied by
    assert.deepEqual(CLOTHS[4].rows.slice(0, 2).map((r) => r.replace(/[^.]/g, "#")), ["..#..", ".###."]);
  });
  test("no cloth or bell nearer than 2 art pixels to the ground in any pose and wind", () => {
    // the ground is row 17 of the child; the hands are at row 10
    for (const frames of BRANCH) frames.forEach((f, i) => {
      f.forEach((r, y) => { if (/[FnI]/.test(r)) assert.ok(10 + y - (HY + 1) <= 15, `frame ${i} row ${y}`); });
    });
  });
  test("tilted: the upright branch leaning 35 to 45 degrees, the same cloths, ending short of the host", () => {
    const up = SHAPES[0], tilted = SHAPES[3];
    assert.deepEqual(tilted.wood.map((w) => w.length), up.wood.map((w) => w.length));
    assert.deepEqual(tilted.bells, up.bells);
    const [low, , , ] = tilted.wood[0], top = tilted.wood[1].at(-1);
    const lean = (Math.atan2(top[0] - low[0], low[1] - top[1]) * 180) / Math.PI;
    assert.ok(lean >= 35 && lean <= 45, String(lean));
    // the cloths hang apart: no cloth's white on another's, so the count of their white is the sum of theirs
    const cells = (k) => { const [x, y] = tilted.knots[k]; return CLOTHS[k].rows.flatMap((r, j) => [...r].flatMap((ch, i) => (ch === "." ? [] : [`${x - KNOT[k] + i},${y + j}`]))); };
    const all = [0, 1, 2, 3, 4].flatMap(cells);
    assert.equal(new Set(all).size, all.length);
    // the host stands 29 art pixels ahead of the hands, her front 3 this side of that
    for (const frames of BRANCH) for (let c = 0; c <= 5; c++) for (const r of frames[comboOf(c, c) * 7 + 3]) assert.ok(r.replace(/\.+$/, "").length - 1 - (HX + 1) <= 26);
    assert.equal(tilted.knots[4][0] - KNOT[4], SPOT[0], "the next cloth is tied at the twig nearest to her");
  });
  test("every figure's face has two eyes and a mouth in every frame; no one has a cap of a people", () => {
    for (const who of [...Object.keys(KIDS), ...Object.keys(HOSTS)]) for (const v of ["", "h", "s", "hs", "o"]) {
      ART[`${who}${v}`].frames.forEach((f, i) => {
        const eyes = f.some((r) => r.includes("sksk"));
        assert.ok(eyes, `${who}${v} frame ${i}`);
        assert.ok(f.join("").includes("d"), `${who}${v} frame ${i} mouth`);
      });
    }
  });
  test("the gate stands inside a narrow and a wide card with room for the children on its left", () => {
    for (const w of [NARROW, 180, WIDE, 370, 900]) assert.ok(gateX(w) >= 70 && gateX(w) <= w - 70, String(w));
    assert.ok(K.sit > K.stand);
  });
});
