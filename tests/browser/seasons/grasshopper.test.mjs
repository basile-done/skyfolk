// The grasshopper on the mock dashboard: it winds up for a great jump and
// lands next to where it stood; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 24 };
const cfg = { ...only("grasshopper"), preview: FINE };
const F = { CROUCH: 2, LEAP: 4, BOW: 5, BACK: 7, TALL: 8 };

describe("grasshopper", () => {
  h.test("it walks in, winds up, lands a few pixels further on, bows and walks out at the far end", async (p) => {
    const act = await watchAct(p), g = act.actors.grasshopper;
    const crouch = g.filter((s) => s.f === F.CROUCH).pop(), bow = g.find((s) => s.f === F.BOW);
    assert.ok(crouch && bow, "it winds up, and bows");
    const after = g.slice(g.findLastIndex((s) => s.f === F.LEAP) + 1).map((s) => s.f).filter((v, i, l) => v >= F.BOW && v !== l[i - 1]);
    assert.deepEqual(after, [F.BACK, F.TALL, F.BOW, F.TALL, F.BOW, F.TALL], "it leaps, looks back, stands up tall and bows twice");
    const jump = Math.abs(bow.x - crouch.x);
    assert.ok(jump >= 2 && jump <= 8, `the great jump: ${jump} px`);
    assert.ok(g.every((s) => s.b <= act.y + 3), "never below the edge");
    const first = g[0].x, last = g[g.length - 1].x;
    assert.ok(Math.abs(last - first) > act.r - act.l - 10, "in at one end, out at the other");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the jump goes well, and it is not seen again", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.grasshopper;
    assert.ok(!g.some((s) => s.f === F.BOW), "no bow");
    assert.ok(Math.min(...g.map((s) => s.b)) < act.y - 25, "high up");
    const last = g[g.length - 1];
    assert.ok(last.x > act.r || last.x < act.l, "gone past the end");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
