// Lucia: 13 December only; which scene each part of the day plays (A then B);
// the tray's count; the weather's rows; and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "lucia-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", temperature: 8, phase: "morning", rising: true, dark: false, ...extra });
const small = ctx({ phase: "night", rising: true }), night = ctx({ phase: "night", rising: false });

describe("Lucia on the calendar", () => {
  test("2027 to 2031: 13 December alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 12), null);
      assert.deepEqual(beat(y, 12, 13), [ID, "day", 0]);
      assert.equal(beat(y, 12, 14), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version ?? 1], ["Lucia", "0.3.7", 1]);
    assert.deepEqual(S.aka, ["Luciadagen", "Sankta Lucia"]);
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("which scene plays", () => {
  test("the table of section 6", () => {
    assert.deepEqual(I.sceneOf(small), ["wait", "procession"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "dawn" })), ["procession"]);
    assert.deepEqual(I.sceneOf(ctx()), ["procession"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "afternoon", rising: false })), ["fika"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "dusk", rising: false })), ["fika"]);
    assert.deepEqual(I.sceneOf(night), ["fika", "lights"]);
  });
  test("A then B", () => {
    assert.equal(I.turnOf(small, {}), "wait");
    assert.equal(I.turnOf(small, { small: true }), "procession");
    assert.equal(I.turnOf(night, { small: true }), "fika");
    assert.equal(I.turnOf(night, { night: true }), "lights");
  });
  test("a small card: procession for wait, fika for lights", () => {
    assert.deepEqual(["wait", "lights", "procession", "fika"].map(I.onSmall), ["procession", "fika", "procession", "fika"]);
  });
  test("the tray at the start of a fika", () => {
    const at = (phase, seen) => I.fikaBuns(ctx({ phase, rising: false }), seen);
    assert.deepEqual([at("afternoon", {}), at("dusk", {}), at("night", {})], [4, 4, 2]);
    assert.deepEqual([at("afternoon", { "fika-afternoon": true }), at("dusk", { "fika-dusk": true })], [2, 2]);
    assert.equal(at("dusk", { "fika-afternoon": true }), 4);
  });
});

describe("the stage", () => {
  test("five in the line on a wide card, three on a small one, Lucia nearest the table", () => {
    assert.deepEqual(I.lineOf(true).map((p) => p[0]), ["lucia", "girl", "boy", "star", "small"]);
    assert.deepEqual(I.lineOf(false).map((p) => p[0]), ["lucia", "girl", "small"]);
  });
  test("nobody stands before the door or the table", () => {
    for (const W of [194, 234, 340]) {
      const L = I.layoutOf(W), stops = I.placesOf(L.full, L.tx);
      assert.ok(stops[0].x + 14 <= L.tx, `Lucia before the table at ${W}`);
      assert.ok(stops[stops.length - 1].x - 12 >= 44, `the child before the door at ${W}`);
      stops.slice(1).forEach((s, i) => assert.ok(stops[i].x - s.x >= 22, `room between them at ${W}`));
    }
  });
});

describe("the weather's rows", () => {
  const p = (o) => I.planOf(ctx(o));
  test("the window and the clothes", () => {
    assert.equal(p({ family: "rain", condition: "rainy" }).pane, "rain");
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).branch, true);
    assert.equal(p({ condition: "windy" }).branch, true);
    assert.equal(p({ family: "snow", condition: "snowy" }).pane, "snow");
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.deepEqual([p({ band: "freezing", temperature: -5 }).frost, p({ band: "freezing" }).indoor], [true, "cold"]);
    assert.deepEqual([p({ temperature: 25 }).open, p({ temperature: 25 }).indoor], [true, "hot"]);
    assert.equal(p({ temperature: 24, band: "warm" }).open, false);
  });
  test("a shawl outdoors when it is wet, windy or cold", () => {
    for (const o of [{ family: "rain" }, { condition: "windy" }, { band: "cold" }]) assert.equal(p(o).outdoor, "w");
    assert.equal(p({ band: "freezing" }).outdoor, "coldw");
    assert.equal(p({}).outdoor, "");
  });
});

describe("the sprites", () => {
  test("every frame of every figure is one size", () => {
    for (const [name, frames] of Object.entries(I.SHEETS)) {
      for (const f of frames) assert.deepEqual([f.length, f[0].length], [frames[0].length, frames[0][0].length], name);
    }
  });
  test("five candles stand on the crown, a third of the head tall", () => {
    const f = I.person("lucia", "", I.POSES.lucia.stand), tip = f[4];
    assert.equal([...tip].filter((c) => c === "O").length, 5);
    assert.equal(I.WHO.lucia.pad - 4, 3, "three rows from the flame's tip to the head");
  });
  test("a bun is two hands wide, and every bun lies on the tray", () => {
    assert.ok(I.BUNS.every((b) => b.length === 5 && b[0].length === 4));
    for (const n of [1, 2, 3, 4, 5, 6]) {
      const r = I.trayRows(n);
      assert.equal(r.length, 6);
      assert.ok([...r[4]].some((c) => c !== "." && c !== "k"), "a bun sits right on the tray");
      assert.equal(r[5], "G".repeat(30));
    }
  });
  test("the old man's two eyes are seen in every pose", () => {
    const w = I.WHO.old;
    for (const [name, p] of Object.entries(I.POSES.old)) {
      const y = w.pad + (p.sit ? 6 : 0) + (p.hy || 0) + 4, row = I.person("old", "", p)[y];
      for (const x of [15, 18]) assert.match(row[x + (p.hx || 0)], /[Ka]/, name);
    }
  });
  test("the tray holds six buns, then fewer", () => {
    const raisins = (n) => I.trayRows(n).join("").split("K").length - 1;
    assert.ok(raisins(6) > raisins(4) && raisins(4) > raisins(2) && raisins(0) === 0);
  });
});
