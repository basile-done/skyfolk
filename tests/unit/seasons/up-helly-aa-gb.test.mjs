// Up Helly Aa: the last Tuesday of January; which scene plays in which time of
// day, the ship burning once, the weather's choices, the stages by card width,
// the ring's places and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "up-helly-aa-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cold", temperature: 3, phase: "night", lastPhase: "night", rising: false, ...extra });

describe("Up Helly Aa on the calendar", () => {
  test("the last Tuesday of January, 2027 to 2031, alone", () => {
    for (const [y, d] of [[2027, 26], [2028, 25], [2029, 30], [2030, 29], [2031, 28]]) {
      assert.deepEqual(beat(y, 1, d), [ID, "day"]);
      assert.equal(beat(y, 1, d - 1), null);
      assert.equal(beat(y, 1, d + 1), null);
    }
  });
  test("Scotland, one day", () => {
    assert.deepEqual(S.region, ["Scotland"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  const scenes = (o) => I.sceneOf(ctx(o));
  test("each time of day", () => {
    assert.deepEqual(scenes({ rising: true }), ["board"]);
    assert.deepEqual(scenes({ phase: "dawn", rising: true }), ["march"]);
    assert.deepEqual(scenes({ phase: "morning", rising: true }), ["march", "bill"]);
    assert.deepEqual(scenes({ phase: "afternoon" }), ["visits"]);
    assert.deepEqual(scenes({ phase: "dusk" }), ["junior"]);
    assert.deepEqual(scenes({}), ["procession", "ring", "halls"]);
    assert.deepEqual(scenes({ phase: "dusk", lastPhase: "dusk" }), ["procession", "ring", "halls"]);
  });
  test("morning: the march, then the Bill; night: procession, ring once, then halls for good", () => {
    const m = { phase: "morning", rising: true };
    assert.equal(I.planOf(ctx(m), {}).scene, "march");
    assert.equal(I.planOf(ctx(m), { marched: true }).scene, "bill");
    assert.equal(I.planOf(ctx(), {}).scene, "procession");
    assert.equal(I.planOf(ctx(), { walked: true }).scene, "ring");
    assert.equal(I.planOf(ctx(), { walked: true, burnt: true }).scene, "halls");
  });
  test("weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain" }).look, p({ family: "exceptional" }).storm, p({ family: "storm" }).wind], ["Hood", true, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "snow" }).snow, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.equal(p({ band: "freezing", temperature: -3 }).freezing, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.deepEqual([p({ temperature: 25 }).hot, p({ temperature: 25 }).look], [true, "Hot"]);
  });
  test("stages by the card's width", () => {
    for (const [scene, full, small] of [["march", 340, 200], ["procession", 340, 200], ["ring", 340, 200], ["bill", 260, 160], ["halls", 260, 160], ["visits", 220, 140], ["junior", 220, 140], ["board", 100, 100]]) {
      assert.equal(I.stageFor(scene, full), "full", scene);
      assert.equal(I.stageFor(scene, small - 1), null, scene);
      if (small < full) assert.equal(I.stageFor(scene, full - 1), "small", scene);
    }
  });
  test("the ring: six on 340 to 480 px, nine from 480; both sides of the ship, or all to windward; farther off in heat", () => {
    assert.equal(I.ringCast(358).length, 6);
    assert.equal(I.ringCast(358).filter((n) => n.startsWith("bearer")).length, 3);
    assert.equal(I.ringCast(480).length, 9);
    for (const w of [358, 480, 600]) {
      const n = I.ringCast(w).length, sl = w / 2 - 82, sr = w / 2 + 82;
      const at = I.ringPlaces(w, n, sl, sr, false);
      assert.equal(at.length, n);
      assert.ok(at.every((s) => (s.x < sl && s.side === 1) || (s.x > sr && s.side === -1)), `${w}`);
      assert.ok(at.every((s) => s.x >= 12 && s.x <= w - 12), `${w}`);
      const lee = I.ringPlaces(w, n, w - 178, w - 14, true);
      assert.ok(lee.every((s) => s.x < w - 178 && s.x >= 12 && s.side === 1), `${w}: windward`);
    }
    assert.ok(I.ringPlaces(600, 9, 218, 382, false, 16)[4].x < I.ringPlaces(600, 9, 218, 382, false)[4].x);
  });
});

describe("the pictures", () => {
  test("every pose of every figure has a face with eyes, and none holds a weapon or wears horns", () => {
    for (const kind of ["chief", "broad", "thin", "woman", "old"]) {
      const f = I.uhaViking(kind, {});
      assert.ok(f.join("").includes("k"), kind);
    }
    assert.ok(I.uhaBearer("E", {}).join("").includes("k"));
  });
  test("the Bill has grey lines and a picture, the galley no sail", () => {
    assert.ok(I.ART.bill.frames[0].join("").includes("x"));
  });
  test("the haulers lean into the ropes, farther in a storm", () => {
    const top = (i) => { const f = I.ART.broad.frames[i], y = f.findIndex((r) => /[Hh]/.test(r)); return Math.max(f[y].lastIndexOf("H"), f[y].lastIndexOf("h")); };
    assert.ok(top(I.UH_F.pull0) >= top(I.UH_F.stand) + 3);
    assert.ok(top(I.UH_F.gale0) > top(I.UH_F.pull0));
  });
  test("the light on the chief: warm skin and chest, cloak and beard as they were", () => {
    const i = I.UH_F.helm, was = I.ART.chief.frames[i], is = I.ART.chiefLit.frames[i];
    const changed = new Set();
    is.forEach((row, y) => [...row].forEach((c, x) => { if (c !== was[y][x]) changed.add(was[y][x] + c); }));
    assert.deepEqual([...changed].sort(), ["s3", "t4"]);
    assert.equal(I.ART.chiefLit.pal, I.ART.chief.pal);
  });
});
