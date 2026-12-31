// The leaf pile on the mock dashboard: raked, admired, finished, sneezed
// apart; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const BLOWY = { date: "2026-07-01", condition: "windy", phase: "afternoon", temperature: 8 };
const cfg = { ...only("leaf-pile"), preview: BLOWY };
const F = { PROUD: 2, BEND: 4, LAY: 5, GASP: 6, SIGH: 7 };

describe("leaf-pile", () => {
  h.test("raked, admired, one leaf laid on top, a hedgehog out of the pile, and home with the rake", async (p) => {
    const act = await watchAct(p), k = act.actors.child, hog = act.actors.hedgehog;
    const first = (f) => k.find((s) => s.f === f);
    const order = [F.PROUD, F.BEND, F.LAY, F.GASP, F.SIGH].map((f) => first(f)?.t);
    assert.ok(order.every((t, i) => t != null && (!i || t > order[i - 1])), `in order: ${order}`);
    assert.ok(hog && hog[0].t > first(F.LAY).t, "the hedgehog comes out after the last leaf is on top");
    assert.ok(Math.abs(hog[0].x - first(F.LAY).x) < 60, "out of the pile");
    const then = hog.find((s) => s.t >= first(F.SIGH).t);
    assert.ok(!then || then.x < act.l || then.x > act.r, "it has trotted off first");
    assert.ok(!act.actors.hat, "no hat this time");
    const way = Math.sign(k[k.length - 1].x - k[0].x);
    assert.ok(way && (hog[hog.length - 1].x - hog[0].x) * way > 0, "all leave the same way");
    assert.ok(k.every((s) => s.b <= act.y + 3), "never below the edge");
    assert.ok(act.ms < 30000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while two more hedgehogs and a hat come out after it", async (p) => {
    const act = await watchAct(p, { rare: true }), a = act.actors;
    const came = ["hedgehog", "second hedgehog", "third hedgehog", "hat"].map((n) => a[n]?.[0].t);
    assert.ok(came.every((t, i) => t != null && (!i || t > came[i - 1])), `one after another: ${came}`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the child goes home with the rake", async (p) => {
    const act = await watchAct(p, { stop: { ...BLOWY, condition: "rainy" }, after: 4000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
    assert.ok([F.PROUD, F.PROUD + 1].includes(act.actors.child.at(-1).f), "walking, the rake upright");
  }, { mode: "window", cfg, timeout: 90000 });
});
