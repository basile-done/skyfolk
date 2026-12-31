// The biscuit bath on the mock dashboard: the soak, the soft one and the
// climb out; the rare ending with the spoon; the weather turning. Scrolling,
// dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const GREY = { date: "2026-07-01", condition: "rainy", phase: "afternoon", temperature: 5 };
const cfg = { ...only("biscuit-bath"), preview: GREY };
const F = { LEAN: 1, NOD: 2, LOOK: 3, PUFF: 4, SAG1: 5, SAG3: 7, REACH: 8, PULL: 9, OUT: 10, SOGGY: 12, DIVE: 14, HELD3: 15, HELD: 17 };
const first = (list, f) => list.findIndex((s) => s.f === f);

describe("biscuit-bath", () => {
  h.test("they soak, one goes soft and is pulled up, droops again, and both climb out to the left", async (p) => {
    const act = await watchAct(p), firm = act.actors.biscuit, soft = act.actors["soft-biscuit"], mug = act.actors.mug;
    assert.ok(first(soft, F.NOD) > first(soft, F.LEAN), "lean back, a nod");
    const t = (list, f) => list[first(list, f)].t;
    assert.ok(t(soft, F.SAG1) < t(firm, F.LOOK) && t(firm, F.LOOK) < t(soft, F.SAG3), "it goes soft, the other notices, it droops more");
    assert.ok(t(soft, F.SAG3) < t(firm, F.REACH) && t(firm, F.REACH) < t(firm, F.PULL), "under the arm, and up");
    assert.ok(t(soft, F.HELD3) < t(soft, F.HELD), "bit by bit");
    assert.ok(soft.some((s) => s.t > t(firm, F.PULL) && s.f === F.SAG3), "down again");
    assert.equal(first(firm, F.PUFF), -1, "no dive");
    assert.ok(!act.actors.spoon, "no spoon");
    const mid = mug[mug.length >> 1].x;
    for (const [list, f] of [[firm, F.OUT], [soft, F.SOGGY]]) {
      assert.ok(list.some((s) => s.f >= f && s.f < f + 2), "on its legs");
      assert.ok(list[list.length - 1].x < act.l + 30 && list[list.length - 1].x < mid, "off at the left end");
    }
    assert.ok(Math.min(...[...firm, ...soft].map((s) => s.b - 30)) > act.y - 85, "low enough");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a spoon looks in, and both dive until it has gone", async (p) => {
    const act = await watchAct(p, { rare: true }), firm = act.actors.biscuit, soft = act.actors["soft-biscuit"], spoon = act.actors.spoon;
    assert.ok(spoon, "the spoon");
    for (const list of [firm, soft]) {
      assert.ok(first(list, F.PUFF) >= 0, "a deep breath");
      assert.ok(first(list, F.DIVE) > first(list, F.PUFF), "arms in");
      const low = list.filter((s) => s.t > spoon[0].t && s.t < spoon[spoon.length - 1].t);
      assert.ok(low.some((s) => s.b > act.y + 8), "under");
      assert.ok(list.some((s) => s.t > spoon[spoon.length - 1].t && s.b < act.y), "up again");
    }
    assert.ok(soft.some((s) => s.t > spoon[spoon.length - 1].t && s.f === F.SAG3), "and on with the bath");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("the weather turns: they climb out and are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...GREY, condition: "sunny" } });
    assert.ok(act.left < 5000, `${act.left} ms`);
    assert.ok(act.actors.biscuit.some((s) => s.f >= F.OUT), "on their legs");
  }, { mode: "window", cfg, timeout: 90000 });
});
