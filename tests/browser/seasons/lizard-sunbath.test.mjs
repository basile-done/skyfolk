// The sunbathing lizard on the mock dashboard: flat, the hot card, up it
// hops, two feet at a time, over in sunglasses, the fly, off on tiptoe; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 28 };
const cfg = { ...only("lizard-sunbath"), preview: FINE };
const F = { TIP: 2, TIP2: 3, FLAT: 5, PEEK: 6, PANT: 7, HOT_A: 8, HOT_B: 9, BACK: 10, SHADES: 12, OVER: 13, OUCH: 14 };
const steps = (list) => list.map((s) => s.f).filter((v, i, l) => v !== l[i - 1]);

describe("lizard-sunbath", () => {
  h.test("flat, ouch, hot feet in turns, on its back in sunglasses, a fly on its toe, off on tiptoe; the fly finds it hot too", async (p) => {
    const act = await watchAct(p), a = act.actors.lizard, seq = steps(a);
    const order = [F.FLAT, F.PEEK, F.OUCH, F.HOT_A, F.HOT_B, F.PANT, F.BACK, F.SHADES, F.OVER];
    const first = order.map((f) => seq.indexOf(f));
    assert.ok(first.every((v, i) => v >= 0 && (!i || v > first[i - 1])), `in order: ${seq}`);
    assert.ok(seq.filter((f) => f === F.HOT_A).length >= 4, "faster and faster");
    const over = a.find((s) => s.f === F.OVER), fly = act.actors.fly.filter((s) => s.t >= over.t && s.t < over.t + 1200);
    assert.ok(fly.every((s) => Math.abs(s.x - over.x) < 34 && Math.abs(s.b - (act.y - 21)) < 4), "the fly sits on a toe");
    const ouch = a.filter((s) => s.f === F.OUCH);
    assert.ok(Math.min(...ouch.map((s) => s.b)) < act.y - 10, "up it hops");
    assert.ok(act.marks > 20, `hot air all the time: ${act.marks}`);
    const last = act.actors.fly.slice(-60), low = last.findIndex((s) => Math.abs(s.b - act.y) < 3);
    assert.ok(low >= 0 && last.slice(low).some((s) => s.b < act.y - 30), "the fly sits down there and shoots up");
    assert.ok(a.filter((s) => s.x > act.l && s.x < act.r).slice(-6).every((s) => s.f === F.TIP || s.f === F.TIP2), "on tiptoe");
    assert.ok(a.every((s) => s.b <= act.y + 3), "never below the edge");
    assert.ok(!act.actors.friend, "alone");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a neighbour comes with a towel and lies on it", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.friend;
    assert.ok(act.actors.towel && g, "a neighbour and a towel");
    const lying = g.find((s) => s.f === F.FLAT), me = act.actors.lizard.find((s) => s.t >= lying.t);
    assert.ok(Math.abs(me.x - lying.x) >= 60, "beside, not in it");
    assert.ok(g.filter((s) => s.t > lying.t).every((s) => s.f === F.FLAT), "no trouble at all");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it goes still and slips away", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
