// The washing line on the mock dashboard: the shirts take hands, the
// underpants try, go over the line and join them; the socks; the weather
// turning. Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = { ...only("washing-line"), preview: FINE };
const S_ = { HANG: 0, RIGHT: 2, LEFT: 3, BOTH: 4 }, P = { HANG: 0, LEG: 1, TAKE: 2, WOUND: 3, KICK: 5 };
const first = (list, f) => list.find((s) => s.f === f);

describe("washing-line", () => {
  h.test("the shirts take hands; the leg does not reach; wound over the line; then all three; at the end the line sinks", async (p) => {
    const act = await watchAct(p), { blue, red, pants } = act.actors;
    const hands = first(red, S_.LEFT), leg = first(pants, P.LEG), wound = first(pants, P.WOUND), free = first(red, S_.BOTH), take = first(pants, P.TAKE), kick = first(pants, P.KICK);
    assert.ok(first(blue, S_.RIGHT) && hands && leg && wound && free && take && kick, "every gesture");
    const order = [first(blue, S_.RIGHT), hands, leg, wound, free, take, kick].map((s) => s.t);
    assert.deepEqual(order, [...order].sort((a, b) => a - b), "in this order");
    assert.ok(blue[0].x < red[0].x && red[0].x < pants[0].x, "the underpants at the end");
    assert.ok(!act.actors.socks, "no socks");
    assert.ok(pants[pants.length - 1].b > act.y + 20 && pants[pants.length - 1].f === P.HANG, "they hang still, and sink into the card");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a pair of socks walks along the top of the line", async (p) => {
    const act = await watchAct(p, { rare: true }), { socks, pants } = act.actors;
    assert.ok(socks, "the socks come");
    const up = socks.filter((s) => Math.abs(s.b - (act.y - 32)) < 3);
    assert.ok(Math.abs(up[up.length - 1].x - up[0].x) > 100, "from one end of the line to the other");
    assert.ok(up[0].t > first(pants, P.TAKE).t, "after all three have joined");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
