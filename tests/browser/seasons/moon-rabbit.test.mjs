// The rabbit from the moon on the mock dashboard: it pounds, the dough sticks
// and lifts it; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const NIGHT = { date: "2026-07-01", condition: "clear-night", phase: "night", temperature: 18 };
const cfg = { ...only("moon-rabbit"), preview: NIGHT };
const F = { UP: 5, DOWN: 6, HEAVE: 7, HANG: 8, LOOK: 10, FLOP: 11, HALF: 12, PEER: 13, CAKE: 15 };

describe("moon-rabbit", () => {
  h.test("three blows, the fourth sticks, it dangles and looks, lands, pounds on and walks out the way it faces", async (p) => {
    const act = await watchAct(p), g = act.actors.rabbit;
    const order = g.map((s) => s.f).filter((f, i, a) => f !== a[i - 1]);
    const first = order.indexOf(F.HEAVE);
    assert.equal(order.slice(0, first).filter((f) => f === F.DOWN).length, 4, "four blows before it sticks");
    const at = (f) => order.indexOf(f);
    assert.ok(first < at(F.HANG) && at(F.HANG) < at(F.LOOK) && at(F.LOOK) < at(F.FLOP) && at(F.FLOP) < at(F.HALF) && at(F.HALF) < at(F.PEER), order.join());
    assert.ok(order.slice(at(F.FLOP)).includes(F.DOWN), "it goes on pounding");
    assert.ok(order.slice(at(F.CAKE)).every((f) => f >= F.CAKE), "and off with a rice cake");
    assert.ok(at(F.PEER) < at(F.CAKE), "after a look into the dough");
    assert.ok(Math.min(...g.filter((s) => s.f === F.LOOK).map((s) => s.b)) < act.y - 10, "feet off the ground");
    assert.ok(g.filter((s) => s.f === F.FLOP).every((s) => Math.abs(s.b - act.y) < 4), "lands on the edge");
    assert.ok(!act.actors.kit, "no second rabbit");
    const stood = g.find((s) => s.f === F.DOWN).x, m = act.actors.mortar[0].x, last = g[g.length - 1].x;
    assert.ok((last - stood) * (stood - m) > 0, "out on its own side of the mortar");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a second rabbit climbs out of the dough, shakes itself and hops off", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.rabbit, k = act.actors.kit;
    assert.ok(k, "a second rabbit");
    assert.ok(!g.some((s) => s.f === F.HANG), "nothing sticks");
    assert.ok(Math.abs(k[0].x - act.actors.mortar[0].x) < 4, "out of the mortar");
    assert.ok(k.every((s) => s.f === 0 || s.f === 1), "in sight all the way: it has two frames");
    assert.ok(Math.abs(k[k.length - 1].x - k[0].x) > 80, "and away, on the other side");
    assert.ok((k[k.length - 1].x - k[0].x) * (g.find((s) => s.f === F.DOWN).x - k[0].x) < 0);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it shoulders the mallet and is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...NIGHT, condition: "rainy" }, after: 6500 });
    assert.ok(act.left < 6000, `${act.left} ms`);
    const g = act.actors.rabbit;
    assert.ok(g.slice(-25).some((s) => s.f < 4), "walking, the mallet on its shoulder");
    assert.ok(Math.abs(g[g.length - 1].b - act.y) < 4, "on its feet");
  }, { mode: "window", cfg, timeout: 90000 });
});
