// The troll under the gap on the mock dashboard: the goat steps over on its
// head and thanks it; the rare ending with the sign; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = { ...only("gap-troll"), preview: FINE };
const G = { BOW: 7 }, TR = { FIERCE: 2, WONDER: 4, WAVE: 8, SIGN: 10, MUNCH: 11 };
const mid = (l) => l.reduce((s, v) => s + v, 0) / l.length;

describe("gap-troll", () => {
  h.test("the troll rises, the goat goes over on its head, bows back to it, and it waves", async (p) => {
    const act = await watchAct(p), { goat, troll, bridge } = act.actors;
    const at = mid(bridge.map((s) => s.x)), fierce = troll.find((s) => s.f === TR.FIERCE);
    assert.ok(fierce && fierce.up > 20, "it rises, very fierce");
    const onHead = goat.filter((s) => Math.abs(s.x - at) < 6);
    assert.ok(onHead.length && Math.min(...onHead.map((s) => s.b)) < act.y - 18, "the goat goes over high, on the head");
    const bow = goat.find((s) => s.f === G.BOW), from = goat[0].x;
    assert.ok(bow && Math.sign(bow.x - at) === -Math.sign(from - at), "it bows from the other side");
    assert.ok(bow.t > fierce.t);
    const wonder = troll.find((s) => s.f === TR.WONDER), wave = troll.find((s) => s.f === TR.WAVE);
    assert.ok(wonder && wave && wonder.t > bow.t && wave.t > wonder.t, "it wonders, then waves");
    assert.ok(!troll.some((s) => s.f === TR.SIGN), "no sign");
    assert.ok(Math.sign(goat[goat.length - 1].x - at) !== Math.sign(from - at), "out at the other end");
    assert.ok(goat.every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while there is a price: a sign with a biscuit, and one is given", async (p) => {
    const act = await watchAct(p, { rare: true }), { goat, troll, biscuit } = act.actors;
    const sign = troll.find((s) => s.f === TR.SIGN), munch = troll.find((s) => s.f === TR.MUNCH);
    assert.ok(sign && biscuit && munch && biscuit[0].t > sign.t && munch.t > biscuit[0].t, "sign, biscuit, munch");
    assert.ok(goat.some((s) => s.f === G.BOW && s.t > munch.t), "then it crosses and bows");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: both are gone soon, the troll under its leaf", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after: 8500 });
    assert.ok(act.left < 6000, `${act.left} ms`);
    const { troll, leaf } = act.actors;
    assert.ok(Math.max(...leaf.map((s) => act.y - s.b)) > 10, "the leaf goes up over it");
    assert.ok(troll[troll.length - 1].up < 6, "and it sinks");
  }, { mode: "window", cfg, timeout: 90000 });
});
