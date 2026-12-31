// The frost morning on the mock dashboard: the robin puffs up, rolls to a
// fern and hops off; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FROSTY = { date: "2026-01-20", condition: "sunny", phase: "dawn", temperature: -5 };
const cfg = { ...only("hoarfrost"), preview: FROSTY };
const F = { SLIM: 0, PUFF: 2, PLUMP: 3, BALL: 4, BACK: 6, SLEEP: 8, LOOK: 9 };

describe("hoarfrost", () => {
  h.test("it puffs up three times, rolls face and back to a fern, sleeps, slims and goes on", async (p) => {
    const act = await watchAct(p), g = act.actors.robin;
    const first = (f) => g.findIndex((s) => s.f === f);
    const order = [F.PUFF, F.PLUMP, F.BALL, F.BACK, F.SLEEP].map(first);
    assert.ok(order.every((v, i) => v >= 0 && (!i || v > order[i - 1])), `puffed, rolled, asleep: ${order}`);
    const ball = g[first(F.BALL)], sleep = g[first(F.SLEEP)];
    assert.ok(Math.abs(sleep.x - ball.x) > 60, "it rolled along the card");
    const ferns = act.actors.fern.map((s) => s.x);
    const gap = Math.min(...ferns.map((x) => Math.abs(x - sleep.x)));
    assert.ok(gap > 14 && gap < 34, `against a fern: ${gap}`);
    assert.ok(g.slice(first(F.SLEEP)).some((s) => s.f === F.SLIM), "slim again");
    assert.ok(Math.abs(g[g.length - 1].x - g[0].x) > act.r - act.l - 30, "in at one end, out at the other");
    assert.ok(!act.actors.robin2, "one robin");
    assert.ok(act.ms < 30000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a second ball rolls in, and the two look at each other", async (p) => {
    const act = await watchAct(p, { rare: true }), a = act.actors.robin, b = act.actors.robin2;
    const la = a.find((s) => s.f === F.LOOK), lb = b.find((s) => s.f === F.LOOK);
    assert.ok(la && lb, "both look");
    assert.ok(Math.abs(la.x - lb.x) > 30 && Math.abs(la.x - lb.x) < 38, `side by side: ${la.x - lb.x}`);
    assert.ok((a[a.length - 1].x - la.x) * (b[b.length - 1].x - lb.x) < 0, "they leave apart");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it hops off and is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FROSTY, condition: "rainy" }, after: 6000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
