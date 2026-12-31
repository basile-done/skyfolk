// The runaway hat on the mock dashboard: the hat flies off, hops away from
// every reach and comes back by itself; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const WIND = { date: "2026-07-01", condition: "windy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("runaway-hat"), preview: WIND };
const F = { HOLD: 8, FLOW: 12, BEND: 16, DIVE: 21, PAT: 25, FEEL: 27 };

describe("runaway-hat", () => {
  h.test("the hat flies off, hops a step further at every bend, hops back on and is carried out", async (p) => {
    const act = await watchAct(p), { walker: w, hat } = act.actors;
    const d = Math.sign(w[w.length - 1].x - w[0].x);
    const bends = w.filter((s, i) => s.f === F.BEND && w[i - 1].f !== F.BEND);
    assert.equal(bends.length, 2, "two reaches");
    const hatAt = (t) => hat.reduce((a, s) => (Math.abs(s.t - t) < Math.abs(a.t - t) ? s : a)).x;
    const first = hatAt(bends[0].t), second = hatAt(bends[1].t);
    assert.ok((second - first) * d > 12, `one step further: ${(second - first) * d} px`);
    for (const b of bends) assert.ok((hatAt(b.t) - b.x) * d > 10, "the hat stays ahead of the walker");
    const dive = w.findIndex((s) => s.f === F.DIVE);
    assert.ok(dive > 0 && w.slice(dive).some((s) => s.f === F.HOLD), "it dives, and leaves holding the hat");
    const pats = w.filter((s) => s.f === F.PAT), feel = w.find((s) => s.f === F.FEEL), on = hat[hat.length - 1];
    assert.ok(pats.length && feel && on.t < pats[0].t && pats[pats.length - 1].t < feel.t, "the hat is on, it pats the ground, then feels the hat");
    assert.ok(hat.some((s) => s.t > w[dive].t && s.b < act.y - 24), "the hat comes down onto the head from above");
    assert.ok(hat[hat.length - 1].t < w[w.length - 1].t - 3000, "the hat is on its head long before the end");
    assert.ok(w.every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the wind keeps the hat and a dog brings a flowery one", async (p) => {
    const act = await watchAct(p, { rare: true }), { walker: w, dog, flowers } = act.actors;
    assert.ok(dog && flowers, "the dog and its hat");
    assert.ok(w.some((s) => s.f === F.FLOW) && !w.some((s) => s.f === F.HOLD), "the walker puts the flowery one on");
    for (const who of [w, dog]) { const x = who[who.length - 1].x; assert.ok(x < act.l + 4 || x > act.r - 4, "out past the end"); }
    assert.ok(flowers[flowers.length - 1].t < w.find((s) => s.f === F.FLOW).t + 500, "one hat, not two");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the walker catches the hat and hurries off", async (p) => {
    const act = await watchAct(p, { stop: { ...WIND, condition: "rainy" }, after: 5500 }), w = act.actors.walker;
    assert.ok(w.some((s) => s.f === F.HOLD), "with the hat on");
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
