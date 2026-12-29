// Kirchweih: the third Sunday of October and the Monday, with the Saturday
// before; which scene plays in which time of day, what the date remembers,
// the tree's state from the part of the day alone, the stage on a card, the
// sprite rules (the flowers always in a hand, no umbrella).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "kirchweih-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 11, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const column = (part, dayIndex, st) => CELLS.map(([phase, rising]) => { const p = I.plan(ctx({ part, dayIndex, phase, rising }), st); return p.opener ? `${p.opener}>${p.scene}` : p.scene; });

describe("Kirchweih on the calendar", () => {
  test("2027 to 2031: the Saturday before, the third Sunday of October, the Monday", () => {
    for (const [y, d] of [[2027, 17], [2028, 15], [2029, 21], [2030, 20], [2031, 19]]) {
      assert.equal(beat(y, 10, d - 2), null);
      assert.deepEqual(beat(y, 10, d - 1), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 10, d), [ID, "day", 0]);
      assert.deepEqual(beat(y, 10, d + 1), [ID, "day", 1]);
      assert.equal(beat(y, 10, d + 2), null);
    }
  });
  test("Bavaria, the other names", () => {
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.deepEqual(S.aka, ["Kirta", "Kirwa", "Kerwa", "Kerwe", "Kirmes"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
  });
});

describe("the story", () => {
  test("the table of the three days, first sequences and after", () => {
    assert.deepEqual(column("lead", 0, {}), ["watch", "tie>rest", "raise-half>rest", "raise-up>admire", "admire", "admire"]);
    assert.deepEqual(column("lead", 0, { tie: true, half: true, up: true }), ["watch", "rest", "rest", "admire", "admire", "admire"]);
    assert.deepEqual(column("day", 0, {}), ["watch", "sweep", "gather", "ring>ring-slow", "ring-slow", "ring-slow"]);
    assert.deepEqual(column("day", 0, { rang: true })[3], "ring-slow");
    assert.deepEqual(column("day", 1, {}), ["watch", "sweep", "mon-ring", "mon-ring", "sorrow", "burial>heap"]);
    assert.deepEqual(column("day", 1, { buried: true })[5], "heap");
  });
  test("the tree on Saturday comes from the part of the day, not from what was seen before", () => {
    const tree = (i, st) => { const [phase, rising] = CELLS[i]; const t = I.plan(ctx({ part: "lead", phase, rising }), st).tree; return [t.ang, t.wreath]; };
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => tree(i, {})), [[90, false], [90, false], [90, true], [45, true], [0, true], [0, true]]);
    assert.deepEqual([tree(1, { tie: true }), tree(2, { half: true }), tree(3, { up: true })], [[90, true], [45, true], [0, true]]);
    for (let i = 0; i < 6; i++) { const [phase, rising] = CELLS[i]; assert.deepEqual(I.plan(ctx({ phase, rising })).tree, { ang: 0, wreath: true }); }
  });
  test("lamps at dusk, night and in fog, not in a clear afternoon; the tower on Sunday and Monday", () => {
    const p = (o) => I.plan(ctx(o));
    assert.equal(p({}).lamps, false);
    assert.equal(p({ phase: "dusk" }).lamps, true);
    assert.equal(p({ phase: "night" }).lamps, true);
    assert.equal(p({ family: "fog", condition: "fog" }).lamps, true);
    assert.deepEqual([p({}).tower, p({ part: "lead" }).tower], [true, false]);
  });
  test("the weather's choices", () => {
    const p = (o) => I.plan(ctx(o));
    assert.deepEqual([p({ family: "rain" }).wet, p({ family: "storm" }).wet, p({ family: "storm" }).storm, p({ family: "snow" }).snow], [true, true, true, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.deepEqual([p({ temperature: 19 }).warm, p({ temperature: 20 }).warm], [false, true]);
    assert.deepEqual([p({}).heap, p({ family: "rain" }).heap, p({ family: "snow" }).heap, p({ band: "freezing", temperature: -3 }).heap], ["leaf", "wet", "snow", "leaf"]);
  });
  test("the stage: a third of the way along, two couples under 240 px, none under 170 px or without the height", () => {
    assert.equal(I.stageOn(169, 400), null);
    assert.equal(I.stageOn(374, 120), null);
    assert.equal(I.stageOn(175, 300).pairs, 2);
    assert.equal(I.stageOn(374, 180).pairs, 4);
    for (const [w, room] of [[175, 160], [374, 180], [374, 308], [600, 500]]) {
      const at = I.stageOn(w, room);
      assert.equal(at.fx, Math.round(w / 3));
      assert.ok(at.h >= 3 * 46 && at.h <= 5 * 46 && at.h <= room - 14, `${w} ${room}: ${at.h}`);
    }
  });
  test("the ring stays on its card; under the roof beside the tree when it is wet", () => {
    for (const w of [175, 200, 240, 374, 600]) {
      const at = I.stageOn(w, 308);
      for (const wet of [false, true]) {
        const ring = I.ringOn(w, at, wet);
        for (let i = 0; i < ring.pairs; i++) {
          const s = I.ringSpot(ring, i, 0);
          assert.ok(s.x >= 0 && s.x <= w, `${w} ${wet}: ${s.x}`);
          assert.ok(s.lift >= 0 && s.lift <= 18);
        }
        if (wet) assert.ok(ring.roof[0] > at.fx && ring.roof[1] <= w && ring.cx > at.fx);
        else assert.equal(ring.roof, null);
      }
    }
    const ring = I.ringOn(374, I.stageOn(374, 308), false);
    const xs = [0, 1, 2, 3].map((i) => I.ringSpot(ring, i, 0).x).sort((a, b) => a - b);
    assert.ok(xs.every((x, i) => !i || x - xs[i - 1] >= 40), `four couples apart: ${xs}`);
  });
});

describe("the sprites", () => {
  test("four dresses, the red one first", () => {
    assert.equal(new Set(I.DRESS).size, 4);
    assert.equal(I.DRESS[0], "R");
  });
  test("the bunch is drawn where a hand of the couple's pose is", () => {
    I.BUNCH_AT.forEach((at, i) => {
      if (!at) return assert.ok([5, 7, 8, 9].includes(i), `${i}: only a clapping or fanning couple has no bunch`);
      const [x, y] = at, pose = I.PAIR[i];
      // the man stands at column 5 facing right, the woman at 14 facing left
      const hands = [["f", pose.m, (v) => v - 3], ["b", pose.m, (v) => v - 3], ["f", pose.w, (v) => 21 - v], ["b", pose.w, (v) => 21 - v]].map(([k, p, at]) => [at(p[k][0]), p[k][1]]);
      assert.ok(hands.some(([hx, hy]) => Math.abs(hx - (x + 2)) <= 3 && Math.abs(hy - (y + 3)) <= 3), `${i}: ${JSON.stringify(hands)} ${x},${y}`);
    });
  });
  test("clapping and fanning turn outwards, hands together and apart", () => {
    assert.ok([5, 7, 8, 9].every((i) => I.PAIR[i].away));
    assert.deepEqual(I.POSE.clapA.f, I.POSE.clapA.b);
    assert.ok(Math.abs(I.POSE.clapB.f[1] - I.POSE.clapB.b[1]) >= 4);
  });
  test("the tower carries the plain cross", () => {
    const [rows] = I.ART.tower.frames;
    assert.deepEqual(rows.slice(0, 3).map((r) => r.slice(7, 10)), [".Y.", "YYY", ".Y."]);
  });
  test("snow handfuls are white; the heap of four stages covers the crate and has an uneven outline", () => {
    assert.match(I.ART.leavesSnow.frames.join(""), /^[.nV,]+$/);
    for (const k of ["leaf", "wet", "snow"]) {
      const full = I.ART[`heap-${k}`].frames[4];
      for (let y = 7; y < 15; y++) assert.doesNotMatch(full[y].slice(4, 20), /\./, `${k} row ${y}`);
      assert.ok(new Set(full.map((r) => r.search(/[^.]/))).size > 4, k);
    }
  });
  test("snow lies on every head in every pose, the child's too", () => {
    const hair = new Set(["H", "D", "q", "k"]);
    // the crown: every column whose topmost pixel is hair, in the head's two top rows, is white there
    const covered = (frames, snow, name) => frames.forEach((f, i) => {
      const crown = f.findIndex((r) => [...r].some((c) => hair.has(c) && c !== "k"));
      for (let x = 0; x < f[0].length; x++) {
        const y = f.findIndex((r) => r[x] !== ".");
        if (y >= 0 && y <= crown + 1 && hair.has(f[y][x]) && f[y][x] !== "k") assert.equal(snow[i][y + 1][x + 1], "n", `${name} frame ${i} column ${x}`);
      }
    });
    for (const k of ["man0", "man1", "man2", "man3", "girl0", "girl1", "woman0"]) covered(I.ART[k].frames, I.ART.snowPerson.frames, k);
    for (let i = 0; i < 4; i++) covered(I.ART[`pair${i}`].frames, I.ART.snowPair.frames, `pair${i}`);
    covered(I.ART.kid.frames, I.ART.snowKid.frames, "kid");
    for (const f of I.ART.snowPerson.frames) assert.match(f.join(""), /n/);
  });
  test("no umbrella anywhere: every figure is dressed without a place for one", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/kirchweih-de.js", import.meta.url), "utf8");
    const dressed = src.match(/LOOKS\.dress\(/g).length;
    assert.equal(src.match(/umbrella: null/g).length, dressed);
  });
});
