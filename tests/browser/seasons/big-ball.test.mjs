// The beetle's big ball on the mock dashboard: pushed in backwards, climbed,
// danced on, rolled away; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 25 };
const cfg = { ...only("big-ball"), preview: FINE };
const F = { PUSH: 4, FRONT: 8, FALL: 10, SIT: 11 };

describe("big-ball", () => {
  h.test("backwards in behind the ball, up on it, a dance, rolled off behind, and after it", async (p) => {
    const act = await watchAct(p), b = act.actors.beetle, ball = act.actors.ball;
    const d = Math.sign(ball[ball.length - 1].x - ball[0].x);
    const push = b.findIndex((s) => s.f === F.PUSH), dance = b.findIndex((s) => s.f === F.FRONT);
    const fall = b.findIndex((s, i) => i > dance && s.f === F.FALL), sit = b.findIndex((s, i) => i > fall && s.f === F.SIT);
    assert.ok(push >= 0 && dance > push && fall > dance && sit > fall, `push ${push}, dance ${dance}, fall ${fall}, sit ${sit}`);
    const near = (s) => ball.reduce((a, c) => (Math.abs(c.t - s.t) < Math.abs(a.t - s.t) ? c : a));
    assert.ok((near(b[push + 4]).x - b[push + 4].x) * d > 15, "the ball goes first, the beetle behind it");
    assert.ok(b[dance].b < act.y - 20, "dancing on top");
    assert.ok(Math.abs(near(b[dance]).x - b[dance].x) < 4, "over the ball");
    assert.ok((near(b[sit]).x - b[sit].x) * d > 15, "it sits behind the ball");
    assert.ok(Math.abs(b[sit].b - act.y) <= 3, "on the edge");
    assert.ok(!act.actors["green-beetle"]);
    const last = b[b.length - 1];
    assert.ok((last.x - (d > 0 ? act.r : act.l)) * d > -20, "out at the far end");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the ball comes back with a green beetle dancing on it", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors["green-beetle"], b = act.actors.beetle;
    assert.ok(g && g.some((s) => s.f === F.FRONT), "it dances");
    assert.ok(g.every((s) => s.b < act.y - 20), "on top of the ball all along");
    assert.ok(Math.min(...g.map((s) => Math.abs(s.x - b.reduce((a, c) => (Math.abs(c.t - s.t) < Math.abs(a.t - s.t) ? c : a)).x))) < 80, "close by the first");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it rolls the ball off, soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after: 3000 });
    assert.ok(act.left < 4500, `${act.left} ms`);
    assert.ok(act.actors.beetle.slice(-20).some((s) => s.f === F.PUSH || s.f === F.PUSH + 1), "pushing");
  }, { mode: "window", cfg, timeout: 90000 });
});
