// The kettle with a tail on the mock dashboard: it comes to life, tiptoes,
// is a kettle when spotted, and goes on; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const GREY = { date: "2026-02-10", condition: "cloudy", phase: "afternoon", temperature: 3 };
const cfg = { ...only("tail-kettle"), preview: GREY };
const F = { STAND: 4, KETTLE: 5, TAIL: 6, WAG: 7, FEET: 8, FACE: 9, HALF: 11, ONE: 12, GRAB: 13, TUG: 14 };
const story = (list) => list.map((s) => (s.f < 4 ? "walk" : s.f)).filter((v, i, l) => v !== l[i - 1]);

describe("tail-kettle", () => {
  h.test("tail, paws, face; it tiptoes, turns kettle, and tiptoes out at the far end", async (p) => {
    const act = await watchAct(p), k = act.actors.kettle, seen = story(k);
    const order = [F.KETTLE, F.TAIL, F.FEET, F.FACE, "walk", F.KETTLE, F.ONE, F.FEET, "walk"];
    let i = 0;
    for (const v of seen) if (v === order[i]) i++;
    assert.equal(i, order.length, `${seen}`);
    assert.ok(!seen.includes(F.GRAB), "no tail left out");
    assert.equal(act.marks > 0, true, "somebody looks");
    const spot = k.filter((s) => s.f === F.KETTLE && s.t > k.find((q) => q.f < 4).t);
    assert.ok(Math.max(...spot.map((s) => s.x)) - Math.min(...spot.map((s) => s.x)) < 2, "the kettle does not move");
    assert.ok(k.every((s) => s.b <= act.y + 4), "never below the edge");
    const last = k[k.length - 1].x;
    assert.ok(last > act.r - 12 || last < act.l + 12, "out at an end");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the tail stays out, wags, and is pulled in", async (p) => {
    const act = await watchAct(p, { rare: true }), seen = story(act.actors.kettle);
    const from = seen.indexOf(F.HALF);
    assert.deepEqual(seen.slice(from, from + 7), [F.HALF, F.TAIL, F.WAG, F.TAIL, F.GRAB, F.TUG, F.KETTLE]);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it is just a kettle, and gone", async (p) => {
    const act = await watchAct(p, { stop: { ...GREY, condition: "sunny" }, after: 4500 });
    assert.ok(act.left < 6000, `${act.left} ms`);
    assert.equal(act.actors.kettle.pop().f, F.KETTLE);
  }, { mode: "window", cfg, timeout: 90000 });
});
