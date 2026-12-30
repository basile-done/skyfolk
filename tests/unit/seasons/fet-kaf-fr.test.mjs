// Fèt Kaf (20 December, La Réunion): the date, which scene plays in which part
// of the day, what the date remembers, the weather's choices, the ring's
// places and the sprite rules (no umbrella, one colour of bulbs, no flag).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "fet-kaf-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", temperature: 24, phase: "night", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (i, extra) => ctx({ phase: CELLS[i][0], rising: CELLS[i][1], ...extra });

describe("Fèt Kaf on the calendar", () => {
  test("20 December every year, no day before or after", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.equal(beat(y, 12, 19), null);
      assert.deepEqual(beat(y, 12, 20), [ID, "day", 0]);
      assert.equal(beat(y, 12, 21), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.aka, S.since, S.version, S.cultures, S.region], ["Fèt Kaf", ["20 désanm", "Fête réunionnaise de la liberté"], "0.3.4", 3, ["france"], ["La Réunion"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the table of the day", () => {
    assert.deepEqual(CELLS.map((_, i) => I.sceneOf(at(i))), [["hush"], ["hush"], ["parade"], ["moringue", "taste"], ["gather", "kabar"], ["kabar"]]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.cellPlan(at(3), { n3: n }).scene), ["moringue", "taste", "moringue", "taste"]);
  });
  test("gather once, then the kabar; the second kabar has a line from the ring", () => {
    assert.equal(I.cellPlan(at(4), {}).scene, "gather");
    assert.equal(I.cellPlan(at(4), { gathered: true }).scene, "kabar");
    assert.equal(I.cellPlan(at(5), {}).scene, "kabar");
    assert.deepEqual([0, 1, 2].map((k) => I.cellPlan(at(5), { kabar: k }).second), [false, true, false]);
  });
  test("a storm: the pots instead of the moringue, under the canvas", () => {
    const p = I.cellPlan(at(3, { family: "storm", condition: "lightning-rainy" }), {});
    assert.deepEqual([p.scene, p.wet], ["taste", true]);
  });
  test("the weather's choices", () => {
    assert.equal(I.cellPlan(at(5, { family: "rain" })).wet, true);
    assert.equal(I.cellPlan(at(5, { condition: "windy", family: "cloudy" })).windy, true);
    assert.equal(I.cellPlan(at(5, { band: "freezing" })).cold, true);
    assert.equal(I.cellPlan(at(5, { band: "hot" })).hats, false, "no straw hats at night");
    assert.equal(I.cellPlan(at(2, { band: "hot" })).hats, true);
    assert.equal(I.cellPlan(at(5)).lit, true);
    assert.equal(I.cellPlan(at(3)).lit, false, "the bulbs are lit from dusk");
    assert.equal(I.cellPlan(at(0)).lit, false, "unlit before the day");
    const cape = (P) => I.variantOf(P, true).includes("R"), rain = I.cellPlan(at(2, { family: "rain" }));
    assert.ok(cape(rain), "clear capes in the parade");
    assert.ok(!I.variantOf(rain, false).includes("R"), "none under the canvas");
  });
  test("the ring: all from 260 px, six from 200, none under it; the near side open", () => {
    assert.equal(I.ringPlaces(199), null);
    assert.deepEqual(Object.keys(I.ringPlaces(230)).sort(), ["drummer", "girl", "grandpa", "mother", "shaker", "singer"]);
    const full = I.ringPlaces(370);
    assert.equal(Object.keys(full).length, 9);
    for (const [who, [x, lift]] of Object.entries(full)) if (who !== "singer" && Math.abs(x) < 100) assert.ok(lift >= 20, `${who} stands beyond`);
    assert.ok(I.ringPlaces(370, true).grandpa[0] < full.grandpa[0], "closer in a storm");
    assert.equal(I.paradeOrder(190).length, 0);
    assert.deepEqual(I.paradeOrder(370).slice(0, 2), ["drummer", "shaker"]);
  });
});

describe("the sprites", () => {
  test("every pose named exists, and every sheet of every weather has one size", () => {
    for (const [who, list] of Object.entries(I.FIG_POSES)) {
      for (const n of list) assert.ok(I.POSE[n], `${who}: ${n}`);
      for (const v of I.VARIANTS) {
        const frames = I.sheetFrames(who, v);
        assert.ok(frames.every((f) => f.length === frames[0].length && f.every((row) => row.length === frames[0][0].length)), who + v);
      }
    }
  });
  test("moringue: under her leg there is clear air between her foot and his head, which is upright or upside down", () => {
    // in figure cells: she stands 9 left of the middle, he dips 10 right of it, 2 higher up the ground, facing her
    const her = -9, him = 10, up = 2;
    for (const n of ["kickA", "kick2", "kickB"]) {
      const foot = I.POSE[n].f[1], head = I.POSE.dip.head;
      const footLow = foot[1], headTop = head[1] + 3 + up;
      assert.ok(footLow - headTop >= 4, `${n}: ${footLow} over ${headTop}`);
      assert.ok(Math.abs(her + foot[0] - (him - head[0])) <= 9, `${n}: over him`);
    }
    assert.ok(I.POSE.turn.upside && !I.POSE.dip.upside);
  });
  test("the drummer's two hands are on the skin in every pose at the drum, and strike in turn", () => {
    for (const n of ["drum", "beatA", "beatB"]) for (const [x, y] of I.POSE[n].h) assert.ok(x >= 2 && x <= 7 && y >= 1 && y <= 6, `${n}: ${x},${y}`);
    assert.ok(I.POSE.beatA.h[0][1] > I.POSE.beatA.h[1][1] && I.POSE.beatB.h[0][1] < I.POSE.beatB.h[1][1]);
  });
  test("in the heat three of the ring hold a fan, in every sheet of that kind", () => {
    for (const who of ["youthw", "mother", "grandpa"]) assert.equal(I.variantOf(I.cellPlan(at(5, { band: "hot" })), false, true), "F", who);
    assert.notDeepEqual(I.sheetFrames("grandpa", "F"), I.sheetFrames("grandpa", ""));
  });
  test("no umbrella anywhere, no flag, no bottle, no historical figure", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/fet-kaf-fr.js", import.meta.url), "utf8");
    const code = src.replace(/^\s*\/\/.*$/gm, "");
    assert.match(code, /umbrella: null/);
    assert.doesNotMatch(code, /umbrella: \[|UMBRELLA|flag|bottle|chain|cane/);
  });
});
