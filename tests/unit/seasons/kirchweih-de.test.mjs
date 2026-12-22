// Kirchweih (Bavaria): the third Sunday of October and the Monday, the
// Saturday before; one scene per part and time of day; the tree only ever
// rises; where people stand beside the floor.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "kirchweih-de";
const S = T.season(ID);
const I = S.internals;
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (extra, st) => CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising, ...extra }), st).scene);
const LEAD = { part: "lead" };
const SUNDAYS = { 2027: [10, 17], 2028: [10, 15], 2029: [10, 21], 2030: [10, 20], 2031: [10, 19] };

describe("Kirchweih on the calendar", () => {
  test("the sample Sundays 2027 to 2031: Saturday lead, Sunday and Monday the fair, nothing around", () => {
    for (const [y, [m, d]] of Object.entries(SUNDAYS)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part]; };
      assert.equal(T.DAY.weekday(n), 0);
      assert.equal(at(-2), null, `${y}: nothing on Friday`);
      assert.deepEqual(at(-1), [ID, "lead"], `${y}`);
      assert.deepEqual(at(0), [ID, "day"], `${y}`);
      assert.deepEqual(at(1), [ID, "day"], `${y}: Monday`);
      assert.equal(at(2), null, `${y}: nothing on Tuesday`);
    }
  });
  test("its facts", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["nthWeekday", 10, 0, 3, 2]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.equal(S.since, "0.3.3");
  });
  test("seasonal_preview picks the Saturday and the fair", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  test("a scene for each time of day on each day", () => {
    assert.deepEqual(scenes(LEAD), ["watch", "tie", "raiseHalf", "raiseUp", "admire", "admire"]);
    assert.deepEqual(scenes({}), ["watch", "sweep", "gather", "ring", "ringLamp", "ringLamp"]);
    assert.deepEqual(scenes({ dayIndex: 1 }), ["watch", "sweep", "monRing", "monRing", "sorrow", "burial"]);
  });
  test("the tree only rises, and a raised tree is never lowered", () => {
    const angles = CELLS.map(([phase, rising]) => I.plan(ctx({ ...LEAD, phase, rising })).angle);
    assert.deepEqual(angles, [0, 0, 0, 45, 90, 90]);
    for (const [phase, rising] of CELLS) {
      const p = I.plan(ctx({ ...LEAD, phase, rising }), { angle: 90 });
      assert.deepEqual([p.angle, p.target], [90, 90]);
    }
  });
  test("a later morning sequence goes on pushing a few degrees, from where the last push got to, never past 69", () => {
    const morning = ctx({ ...LEAD, phase: "morning", rising: true });
    let st = {};
    const seen = [];
    for (let i = 0; i < 6; i++) { const p = I.plan(morning, st); seen.push([p.angle, p.target]); st = { angle: p.target }; }
    assert.deepEqual(seen, [[0, 45], [45, 53], [53, 61], [61, 69], [69, 69], [69, 69]]);
    assert.equal(I.plan(ctx({ ...LEAD, phase: "afternoon" }), { angle: 61 }).target, 90);
  });
  test("the wreath is tied from the morning, or once it was seen tied", () => {
    const small = ctx({ ...LEAD, phase: "night", rising: true });
    assert.equal(I.plan(small).wreath, false);
    assert.equal(I.plan(small, { tied: true }).wreath, true);
    assert.equal(I.plan(ctx({ ...LEAD, phase: "morning" })).wreath, true);
  });
  test("once the fair was buried that evening, it stays so", () => {
    const eve = ctx({ dayIndex: 1, phase: "night" });
    assert.equal(I.plan(eve).buried, false);
    assert.equal(I.plan(eve, { buried: true }).buried, true);
    assert.equal(I.plan(ctx({ dayIndex: 1, phase: "morning", rising: true }), { buried: true }).buried, false);
  });
  test("the tower belongs to the Sunday; rain asks for the roof, wind for leaves", () => {
    assert.equal(I.plan(ctx()).tower, true);
    assert.equal(I.plan(ctx({ dayIndex: 1 })).tower, false);
    assert.equal(I.plan(ctx(LEAD)).tower, false);
    assert.equal(I.plan(ctx({ family: "rain" })).wet, true);
    assert.equal(I.plan(ctx({ family: "partly", condition: "windy" })).leaves, true);
    assert.equal(I.plan(ctx()).leaves, false);
  });
});

describe("the dance floor", () => {
  test("a couple is two whole people in every frame, and the clock has its face", () => {
    const filled = (rows) => rows.join("").replace(/\./g, "").length;
    for (let k = 0; k < 4; k++) for (const f of I.ART[`couple${k}`].frames) assert.ok(filled(f) > 150, `couple ${k}: ${filled(f)}`);
    assert.ok(filled(I.ART.clock.frames[0]) > 60);
  });
  test("couples stand clear of the trunk and of each other", () => {
    for (const w of [232, 132]) {
      const at = I.stations(w);
      assert.equal(at.length, w === 232 ? 4 : 2);
      for (const s of at) assert.ok(Math.abs(s) - 24 >= 16 && Math.abs(s) + 24 <= w / 2);
      for (let i = 1; i < at.length; i++) assert.ok(at[i] - at[i - 1] >= 48);
    }
  });
  test("people stand beside the floor: left, middle and right end of a card", () => {
    const lo = 20, hi = 500, w = 232;
    for (const cx of [lo + 120, 260, hi - 120]) {
      const list = I.spotsBeside(cx, w, lo, hi);
      assert.ok(list.length >= 1, `someone fits beside it at ${cx}`);
      for (const p of list) {
        assert.ok(p.x >= lo && p.x <= hi, "on the card");
        assert.ok(Math.abs(p.x - cx) >= w / 2 + 16, "off the floor");
        assert.equal(Math.sign(p.x - cx), p.side);
      }
      for (const a of list) for (const b of list) if (a !== b) assert.ok(Math.abs(a.x - b.x) >= 32);
    }
  });
  test("the tree fits the room it is given: every height under the floor's half width", () => {
    for (const h of I.TREE_H) assert.ok((h + 2) * 2 <= 232 / 2 + 4);
    assert.ok((I.TREE_H[2] + 2) * 2 <= 132 / 2 + 4);
  });
});
