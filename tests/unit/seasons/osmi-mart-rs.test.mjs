// Osmi mart (Serbia): the one day on the calendar, the scene and the stall
// for each time of day, where the figures stand, and the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("osmi-mart-rs");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const DAY = [{ phase: "night", rising: true }, { phase: "dawn" }, { phase: "morning" }, { phase: "afternoon" }, { phase: "dusk" }, { phase: "night", rising: false }];

describe("Osmi mart on the calendar", () => {
  test("8 March from 2027 to 2031, and nothing around it", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 3, 8), ["osmi-mart-rs", "day", 0], `${y}`);
      for (const d of [6, 7, 9, 10]) assert.equal(beat(y, 3, d), null, `${y} ${d}`);
    }
  });
  test("its facts", () => {
    assert.equal(S.name, "Osmi mart");
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("a scene for each time of day", () => {
    assert.deepEqual(DAY.map((d) => I.plan(ctx(d)).scene), ["setup", "open", "buy", "home", "last", "close"]);
  });
  test("the stall fills, stands full, sells down and shuts", () => {
    assert.deepEqual(DAY.map((d) => I.plan(ctx(d)).level), [1, 2, 3, 3, 2, 0]);
  });
  test("what the date has seen keeps the stall from emptying before the morning, and only then", () => {
    assert.equal(I.plan(ctx(DAY[0]), { level: 2 }).level, 2);
    assert.equal(I.plan(ctx(DAY[1]), { level: 3 }).level, 3);
    assert.equal(I.plan(ctx(DAY[4]), { level: 3 }).level, 2);
    assert.equal(I.plan(ctx(DAY[5]), { level: 3 }).level, 0);
  });
  test("the seller who left in the evening stays gone for the rest of it", () => {
    assert.equal(I.plan(ctx(DAY[5])).gone, false);
    assert.equal(I.plan(ctx(DAY[5]), { level: 3, gone: true }).gone, true);
    assert.equal(I.plan(ctx(DAY[0]), { gone: true }).gone, false);
  });
  test("the lamp is lit from dusk and in fog", () => {
    assert.deepEqual(DAY.map((d) => I.plan(ctx(d)).lamp), [true, false, false, false, true, true]);
    assert.equal(I.plan(ctx({ family: "fog" })).lamp, true);
  });
  test("figures stand on the roomier side of the stall, clear of it and of each other, at either end and in the middle", () => {
    const card = { left: 100, width: 400 };
    for (const [x, open] of [[108, 1], [240, 1], [260, -1], [372, -1]]) {
      const box = { x, w: I.BOX_W }, p = I.places(card, box);
      assert.equal(p.open, open, `box at ${x}`);
      // the seller inside the box on that side, the buyer and a friend beyond it, 32 px wide each
      const out = (v) => (open > 0 ? v - (x + I.BOX_W) : x - v);
      assert.equal(out(p.seller), -16, "the seller at the box's end");
      assert.ok(out(p.buyer) >= 16, "the buyer past the box");
      assert.ok(out(p.friend) - out(p.buyer) >= 32, "the friend past the buyer");
      assert.ok(Math.abs(p.buyer - p.seller) >= 32);
      assert.ok(p.far >= card.left && p.far <= card.left + card.width);
      assert.ok((p.far - p.buyer) * open > -50);
    }
  });
  test("the walk home lands out on the stall's open side, with the stall at either end and in the middle", () => {
    const card = { left: 32, width: 384 };
    const lower = [{ l: 0, r: 200 }, { l: 120, r: 330 }, { l: 448, r: 619 }, { l: 32, r: 416 }, { l: 300, r: 700 }];
    for (const x of [40, 204, 296]) {
      const box = { x, w: I.BOX_W }, P = I.places(card, box);
      let ways = 0;
      for (const c of lower) {
        if (!I.homeSide(c, P)) continue;
        ways++;
        const at = I.landAt(c, P), a = Math.min(P.far, at), b = Math.max(P.far, at);
        assert.ok(b <= box.x || a >= box.x + box.w, `box at ${x}, card ${c.l}..${c.r}: the hop passes over the stall`);
      }
      assert.ok(ways > 0, `a way home with the box at ${x}`);
    }
    // open to the left: a lower card off to the right is no way home
    assert.equal(I.homeSide({ l: 448, r: 619 }, I.places(card, { x: 204, w: I.BOX_W })), false);
  });
});

describe("the sprites", () => {
  test("every figure has the frames the story poses, each 14 by 20", () => {
    for (const [who, frames] of Object.entries(I.PEOPLE)) {
      assert.equal(frames.length, Math.max(...Object.values(I.F)) + 1, who);
      for (const f of frames) assert.deepEqual([f.length, f[0].length], [20, 14], who);
    }
  });
  test("the stall has a frame for each level, weather and flap", () => {
    const seen = new Set();
    for (const v of [0, 1, 2]) for (let l = 0; l <= 3; l++) for (const flap of [false, true]) seen.add(I.stallFrame(l, v, flap));
    assert.deepEqual([...seen].sort((a, b) => a - b), I.STALL.map((_, i) => i));
  });
  test("the awning is striped green and cream only", () => {
    const top = I.STALL[I.stallFrame(3, 0, false)].slice(0, 7).join("");
    assert.ok(top.includes("G") && top.includes("C"));
    assert.ok(!/[uvRDw]/.test(top));
  });
});
