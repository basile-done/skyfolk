// Too hot, too cold on the mock dashboard: the bear's four tries in order; the
// rare ending; the weather turning. Scrolling, dialogs and teardown: the
// conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const CHILL = { date: "2026-07-01", condition: "cloudy", phase: "dawn", temperature: -5 };
const cfg = { ...only("too-hot-too-cold"), preview: CHILL };
const F = { SET: 4, SIT: 5, TASTE: 6, HOT: 7, BLOW: 10, COLD: 11, WARM: 13, LOOK: 15, WOW: 16, DRINK: 17, HAT: 18, HOME: 19 };
// the gestures in the order they were seen
const story = (g) => g.map((s) => s.f).filter((f) => [F.TASTE, F.HOT, F.BLOW, F.COLD, F.WARM, F.LOOK, F.WOW].includes(f)).filter((f, i, l) => f !== l[i - 1]);

describe("too-hot-too-cold", () => {
  h.test("too hot, three blows, too cold, it warms the bowl, too hot, and home it goes", async (p) => {
    const act = await watchAct(p), g = act.actors.bear;
    assert.deepEqual(story(g), [F.TASTE, F.HOT, F.BLOW, F.BLOW, F.BLOW, F.TASTE, F.COLD, F.WARM, F.TASTE, F.HOT, F.LOOK].filter((f, i, l) => f !== l[i - 1]));
    assert.equal(g.filter((s, i) => s.f === F.BLOW && g[i - 1]?.f !== F.BLOW).length, 3, "it blows three times");
    const sat = g.filter((s) => s.f === F.SIT);
    assert.ok(Math.max(...sat.map((s) => s.x)) - Math.min(...sat.map((s) => s.x)) < 3, "it stays with its bowl");
    assert.ok(act.marks > 8, "steam rises");
    assert.ok(g.every((s) => s.b <= act.y + 3), "never below the edge");
    const first = g[0].x, last = g[g.length - 1].x, seat = sat[0].x;
    assert.ok((first - seat) * (last - seat) > 0, "it goes home the way it came");
    assert.ok(act.ms < 30000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the third spoonful is just right: it eats it all and goes home with the bowl on its head", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.bear;
    assert.ok(!story(g).includes(F.LOOK), "no third complaint");
    const order = [F.WOW, F.DRINK, F.HAT, F.HOME].map((f) => (g.find((s) => s.f === f) || {}).t);
    assert.deepEqual(order, [...order].sort((a, b) => a - b), "just right, the last drop, the hat, and home");
    const seat = g.find((s) => s.f === F.HAT);
    assert.ok(g.filter((s) => s.t > seat.t + 1600).every((s) => s.f >= F.HOME), "the hat stays on");
    assert.ok((g.at(-1).x - seat.x) * (g[0].x - seat.x) > 0, "home the way it came");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it takes its bowl home, soon", async (p) => {
    const act = await watchAct(p, { stop: { ...CHILL, condition: "rainy" }, after: 6000 });
    assert.ok(act.left < 5000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
