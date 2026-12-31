// The private cloud on the mock dashboard: the cloud does what the snail
// does; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = { ...only("private-cloud"), preview: FINE };
const F = { BRAKE: 7, DROOP: 8, REAR: 9 };
// the cloud's middle where the snail was seen, forward of it
const gap = (act, s, d) => { const c = act.actors.cloud.find((q) => q.t === s.t); return (c.x - s.x) * d; };

describe("private-cloud", () => {
  h.test("the cloud follows: overshoots as the snail stops, steps back with it, and goes out over it", async (p) => {
    const act = await watchAct(p), s = act.actors.snail, c = act.actors.cloud;
    const d = Math.sign(s[s.length - 1].x - s[0].x);
    const brake = s.findIndex((q) => q.f === F.BRAKE);
    assert.ok(brake > 0, "it stops short");
    assert.ok(Math.max(...s.slice(brake, brake + 30).map((q) => gap(act, q, d))) > 10, "the cloud overshoots");
    const back = s.findIndex((q, i) => i > brake && (q.x - s[brake].x) * d < -8);
    assert.ok(back > 0, "a step back");
    const droop = s.findIndex((q) => q.f === F.DROOP);
    assert.ok(droop > back, "then it gives up");
    assert.ok(Math.abs(gap(act, s[droop], d)) < 3, "the cloud is over it again");
    assert.ok(c.every((q) => q.b < act.y - 30), "the cloud stays up");
    assert.ok(Math.abs(s[s.length - 1].x - s[0].x) > act.r - act.l - 10, "in at one end, out at the other");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while it puts up a leaf, and the cloud comes down to aim under it", async (p) => {
    const act = await watchAct(p, { rare: true }), s = act.actors.snail, c = act.actors.cloud;
    assert.ok(s.some((q) => q.f >= F.REAR), "it rears up");
    assert.ok(!s.some((q) => q.f === F.DROOP), "it does not give up");
    assert.ok(Math.max(...c.map((q) => q.b)) > act.y - 8, "the cloud comes down");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the cloud drifts off and the act is soon over", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
