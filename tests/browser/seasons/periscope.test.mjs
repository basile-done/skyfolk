// The periscope on the mock dashboard: it looks round, sinks, and a duck
// surfaces in its place; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const GREY = { date: "2026-07-01", condition: "rainy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("periscope"), preview: GREY };
const P = { SIDE: 0, QUARTER: 1, FRONT: 2 }, D = { BLUSH: 0, BOB: 1, FACE: 2, LOOK: 3 };
const seen = (list) => list.filter((s) => s.up > 4);

describe("periscope", () => {
  h.test("it looks both ways, then at you, sinks at once, and the duck surfaces there, looks away and goes", async (p) => {
    const act = await watchAct(p), tube = seen(act.actors.periscope), duck = seen(act.actors.duck);
    const front = tube.find((s) => s.f === P.FRONT && tube.filter((o) => o.f === P.FRONT && Math.abs(o.t - s.t) < 500).length > 6);
    assert.ok(front, "it freezes, facing you");
    assert.ok(tube.some((s) => s.f === P.SIDE && s.t < front.t), "from the side first");
    const down = tube[tube.length - 1].t;
    assert.ok(down - front.t < 2000, "gone soon after");
    assert.ok(duck[0].t > down, "the duck only after the periscope is gone");
    assert.ok(Math.abs(duck[0].x - tube[0].x) < 4, "at the same place");
    const order = [D.FACE, D.LOOK, D.BLUSH].map((f) => duck.findIndex((s) => s.f === f));
    assert.ok(order[0] === 0 && order[1] > order[0] && order[2] > order[1], `looks, looks away, blushes: ${order}`);
    assert.ok(Math.abs(duck[duck.length - 1].x - duck[0].x) > 60, "it bobs off");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a second periscope comes up, and no duck", async (p) => {
    const act = await watchAct(p, { rare: true }), one = seen(act.actors.periscope), two = seen(act.actors.periscope2);
    assert.ok(!act.actors.duck, "no duck");
    assert.ok(two[0].t > one[0].t, "the second comes later");
    assert.ok(Math.abs(two[0].x - one[0].x - 36) < 4, "beside the first");
    assert.ok(Math.abs(two[two.length - 1].t - one[one.length - 1].t) < 300, "both go down together");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it dives and is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...GREY, condition: "sunny" } });
    assert.ok(act.left < 4000, `${act.left} ms`);
    const last = act.actors.periscope.at(-1);
    assert.ok(last.up < 4, `under the edge: ${last.up} px up`);
  }, { mode: "window", cfg, timeout: 90000 });
});
