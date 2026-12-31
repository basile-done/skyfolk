// The palm in the heatwave on the mock dashboard: the chair follows the shade,
// the palm is carried over and then walks by itself; the rare ending; the
// weather turning. Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const HOT = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 33 };
const cfg = { ...only("palm-heatwave"), preview: HOT };
const P = { FEET: 2 }, C = { LIE: 3, FAN: 6 }, M = { CARRY: 4 };

describe("palm-heatwave", () => {
  h.test("the chair moves three times, the palm is carried over, then walks on its own feet", async (p) => {
    const act = await watchAct(p), { palm, man, chair } = act.actors;
    const lies = [];
    chair.forEach((s, i) => { if (s.f === C.LIE && chair[i - 1].f === 0) lies.push(s); });
    assert.equal(lies.length, 4, "it lies down four times");
    assert.ok(Math.abs(lies[1].x - lies[0].x) > 30 && Math.abs(lies[2].x - lies[1].x) > 30, "dragged twice");
    assert.ok(Math.abs(lies[3].x - lies[2].x) < 3, "then the chair stays");
    const carried = man.filter((s) => s.f >= M.CARRY && s.f <= M.CARRY + 1 && s.t < lies[3].t), walks = palm.find((s) => s.f === P.FEET);
    assert.ok(carried.length && walks, "carried, and on its feet");
    assert.ok(walks.t > lies[3].t, "it walks after it was carried");
    const after = palm.filter((s) => s.f === 0 && s.t > walks.t)[0];
    assert.ok(Math.abs(after.x - lies[3].x) < Math.abs(walks.x - lies[3].x), "a step towards the chair");
    assert.ok(!act.actors.camel, "no camel this time");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("once in a while a camel comes for the shade and is fanned", async (p) => {
    const act = await watchAct(p, { rare: true }), { camel, chair } = act.actors;
    assert.ok(camel && chair.some((s) => s.f === C.FAN), "a camel, and a fan");
    const fan = chair.find((s) => s.f === C.FAN), there = camel.find((s) => s.t >= fan.t);
    assert.ok(Math.abs(there.x - fan.x) < 58, "in the shade by the chair");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("the weather turns: chair and palm are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...HOT, condition: "rainy" }, after: 6000 });
    assert.ok(act.left < 7000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 120000 });
});
