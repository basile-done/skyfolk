// The wolf in the nightgown on the mock dashboard: the joke in its order, the
// rare ending with the old lady, the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const NIGHT = { date: "2026-07-01", condition: "cloudy", phase: "night", temperature: 18 };
const cfg = { ...only("granny-wolf"), preview: NIGHT };
const W = { PAT1: 6, PROUD: 7, WAGUP: 8, GRAB: 11, HID0: 13, BOW: 15, CARRY0: 16, RUN0: 18 };
const firstOf = (l, f) => l.findIndex((s) => s.f === f);

describe("granny-wolf", () => {
  h.test("it pats its cap, the tail wags, it is stuffed away, comes out again, and the wolf leaves at the far end", async (p) => {
    const act = await watchAct(p), w = act.actors.wolf;
    const order = [W.PAT1, W.PROUD, W.WAGUP, W.GRAB, W.HID0].map((f) => firstOf(w, f));
    assert.ok(order.every((i, k) => i >= 0 && (!k || i > order[k - 1])), `${order}`);
    assert.ok(w.slice(w.findLastIndex((s) => s.f === W.HID0) + 1).some((s) => s.f === 0), "the tail is out again");
    assert.ok(Math.abs(w[w.length - 1].x - w[0].x) > act.r - act.l - 10, "in at one end, out at the other");
    assert.ok(!act.actors.lady, "alone");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while an old lady follows, and the wolf bows and carries her basket out beside her", async (p) => {
    const act = await watchAct(p, { rare: true }), w = act.actors.wolf, l = act.actors.lady;
    assert.ok(l, "she comes");
    assert.ok(firstOf(w, W.BOW) >= 0 && firstOf(w, W.CARRY0) > firstOf(w, W.BOW), "bows, then carries");
    const a = w[w.length - 1], b = l[l.length - 1], gap = Math.abs(a.x - b.x);
    assert.ok(gap > 30 && gap < 60, `side by side: ${gap} px`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it lifts its hem and runs", async (p) => {
    const act = await watchAct(p, { stop: { ...NIGHT, condition: "sunny" } });
    assert.ok(act.actors.wolf.some((s) => s.f === W.RUN0), "it runs");
    assert.ok(act.left < 4500, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
