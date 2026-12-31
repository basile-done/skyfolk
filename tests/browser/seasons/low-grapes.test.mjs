// The fox and the low grapes on the mock dashboard: it cannot reach them,
// jumps over them and walks off; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 24 };
const cfg = { ...only("low-grapes"), preview: FINE };
const F = { LICK: 6, TOES: 7, RAKE: 9, LEAP: 10, PROUD: 11, PEEK: 13 };

describe("low-grapes", () => {
  h.test("it licks, stretches, goes far back, sails over the grapes and walks out nose in the air", async (p) => {
    const act = await watchAct(p), g = act.actors.fox, grapes = act.actors.grapes;
    const hang = Math.min(...grapes.map((s) => s.b)), G = grapes[0].x;
    const d = Math.sign(g[g.length - 1].x - g[0].x);
    const order = [F.LICK, F.TOES, F.RAKE, F.LEAP, F.PROUD].map((f) => g.findIndex((s) => s.f === f || (f === F.PROUD && s.f === f + 1)));
    assert.deepEqual([...order].sort((x, y) => x - y), order, "in this order");
    assert.ok(order.every((i) => i >= 0), "every step seen");
    const toes = g.find((s) => s.f === F.TOES), rake = g.find((s) => s.f === F.RAKE);
    assert.ok((G - toes.x) * d > 0 && toes.b - 28 > hang, "on its toes it is still under the grapes");
    assert.ok((toes.x - rake.x) * d > 90, "a long way back");
    const over = g.filter((s) => (s.f === F.LEAP || s.f === F.PEEK) && Math.abs(s.x - G) < 30);
    assert.ok(over.length && over.every((s) => s.b < hang - 12), "far over the bunch and the vine");
    assert.ok(over.some((s) => s.f === F.PEEK), "it sees them from above");
    const after = g.slice(order[4]);
    assert.ok(after.every((s) => (s.x - G) * d > 30), "it walks on, on the other side");
    assert.ok(Math.abs(g[g.length - 1].x - g[0].x) > act.r - act.l - 10, "in at one end, out at the other");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the bunch drops off behind it", async (p) => {
    const act = await watchAct(p, { rare: true }), grapes = act.actors.grapes;
    assert.ok(grapes.some((s) => Math.abs(s.b - act.y) < 3), "on the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
