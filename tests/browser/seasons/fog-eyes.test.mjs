// Eyes in the fog on the mock dashboard: eyes first, then two snails; the
// third, small one; the weather turning. Scrolling, dialogs and teardown:
// the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FOG = { date: "2026-07-01", condition: "fog", phase: "afternoon", temperature: 18 };
const cfg = { ...only("fog-eyes"), preview: FOG };
const F = { BLINK: 2, LOOK: 3, BACK: 4, NOD: 5 };

// how much of the whole snail shows, over the act (0 while it is only eyes)
const bodies = (p) => p.evaluate(async () => {
  const box = () => document.querySelector("#skyfolk-show [data-skit]"), out = [];
  while (!box()) await T.sleep(20);
  const el = box(), t0 = performance.now();
  while (el.isConnected) {
    const img = el.querySelector('[data-sf-actor="snail"] [data-look="body"]');
    out.push({ t: performance.now() - t0, o: img ? +getComputedStyle(img).opacity : 0 });
    await T.sleep(50);
  }
  return out;
});

describe("fog-eyes", () => {
  h.test("two pairs of eyes look about and blink one after the other, then they are two snails: a look, a nod, and on", async (p) => {
    const [act, body] = await Promise.all([watchAct(p), bodies(p)]);
    const { snail, snail2 } = act.actors;
    assert.deepEqual(Object.keys(act.actors).sort(), ["snail", "snail2"]);
    const when = (s, f, from = 0) => s.find((q) => q.f === f && q.t >= from).t, shows = body.find((q) => q.o > 0.05).t;
    assert.ok(shows > 5000, `only eyes for a long while: ${shows} ms`);
    assert.ok(body.some((q) => q.o > 0.99), "the whole snail");
    assert.ok(body.filter((q) => q.o > 0.05 && q.o < 0.95).length > 10, "by a slow fade");
    assert.ok(when(snail2, F.BLINK) < when(snail, F.BLINK) && when(snail, F.BLINK) < shows, "blinks, one pair then the other, still only eyes");
    for (const s of [snail, snail2]) assert.ok(when(s, F.BACK) < when(s, F.LOOK) && when(s, F.LOOK) < when(s, F.BLINK), "a look one way and the other before the blink");
    assert.ok(when(snail, F.NOD) > when(snail2, F.BACK, shows), "a look at each other, then a nod");
    const gone = snail[snail.length - 1].x - snail[0].x;
    assert.ok(Math.abs(gone) > 40 && Math.abs(gone) < 80, `a snail's pace: ${gone} px`);
    assert.ok(snail.every((q, i) => Math.abs(q.x - snail2[i].x) > 42), "side by side, never inside each other");
    assert.ok(act.ms < 26000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while there is a third pair, on a much smaller snail", async (p) => {
    const act = await watchAct(p, { rare: true });
    const { little, snail } = act.actors;
    assert.ok(little && little.length > 100, "a third");
    assert.ok(little[0].up < snail[0].up, "much smaller");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the fog lifts: they fade", async (p) => {
    const act = await watchAct(p, { stop: { ...FOG, condition: "sunny" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
