// The crow and the pitcher on the mock dashboard: the water rises with every
// pebble, the sparrow drinks it; the straw of the rare ending; the weather
// turning. Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 25 };
const cfg = { ...only("crow-pitcher"), preview: FINE };
const F = { SHAKE: 4, PICK: 7, PROUD: 10, FLY: 12 };
const steps = (s) => s.map((v) => v.f || 0).filter((v, i, l) => v !== l[i - 1]);

describe("crow-pitcher", () => {
  h.test("four pebbles fill the pitcher, a sparrow drinks it behind the crow's back, the crow flies off", async (p) => {
    const act = await watchAct(p), { crow, jug, sparrow, straw } = act.actors;
    assert.deepEqual(steps(jug), [1, 2, 3, 4, 5, 4, 3, 2, 1, 0]);
    const full = jug.find((s) => s.f === 5).t, drunk = jug.find((s) => s.f === 0).t;
    assert.ok(sparrow[0].t > full, "the sparrow comes once it is full");
    assert.ok(crow.some((s) => s.f === F.PROUD && s.t > full && s.t < drunk), "the crow is proud while it drinks");
    const again = crow.find((s) => s.f === F.PICK && s.t > drunk);
    assert.ok(again && crow.some((s) => s.f === F.SHAKE && s.t > again.t), "one more pebble, and it shakes its head");
    assert.ok(!straw, "no straw");
    assert.ok(crow[crow.length - 1].f >= F.FLY, "it flies off");
    for (const s of [...crow, ...sparrow]) assert.ok(s.b <= act.y + 3 && s.b > act.y - 60, `${s.b - act.y}`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the crow takes a straw after the first pebble", async (p) => {
    const act = await watchAct(p, { rare: true }), { crow, jug, sparrow, straw } = act.actors;
    assert.ok(straw, "a straw");
    assert.deepEqual(steps(jug), [1, 2, 8, 7, 6]);
    assert.ok(!sparrow, "no sparrow");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the crow flies off and all is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after: 4000 });
    assert.ok(act.left < 4500, `${act.left} ms`);
    const c = act.actors.crow;
    assert.ok(c[c.length - 1].f >= F.FLY, "it flies");
  }, { mode: "window", cfg, timeout: 90000 });
});
