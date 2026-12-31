// The hamster ball on the mock dashboard: it rolls to the end, is rolled
// back inside its ball and runs off; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = { ...only("hamster-ball"), preview: FINE };
const F = { TUMBLE: 8, BUMP: 16, DIZZY: 18, SHAKE: 20, EMPTY: 22, FOOT: 30 };

describe("hamster-ball", () => {
  h.test("it rolls to the far end, is rolled back inside, shakes its head and runs off", async (p) => {
    const act = await watchAct(p), a = act.actors.hamster;
    const bump = a.findIndex((s) => s.f === F.BUMP), tumble = a.findIndex((s) => s.f >= F.TUMBLE && s.f < F.BUMP);
    const dizzy = a.findIndex((s) => s.f === F.DIZZY || s.f === F.DIZZY + 1), shake = a.findIndex((s) => s.f === F.SHAKE || s.f === F.SHAKE + 1);
    assert.ok(bump > 0 && bump < tumble && tumble < dizzy && dizzy < shake, `bump ${bump}, tumble ${tumble}, dizzy ${dizzy}, shake ${shake}`);
    assert.ok(a.every((s) => s.f < F.EMPTY), "always inside its ball");
    const d = Math.sign(a[bump].x - a[0].x), far = d > 0 ? act.r - a[bump].x : a[bump].x - act.l;
    assert.ok(far < 50, `it bumps the far end: ${far} px off`);
    assert.ok((a[bump].x - a[dizzy].x) * d > 80, "all the way back");
    assert.ok([0, 4].every((q) => a.some((s) => s.f === F.TUMBLE + q || s.f === F.TUMBLE + q + 1)), "upright and upside down");
    assert.ok((a[a.length - 1].x - a[dizzy].x) * d < -20, "off again");
    assert.ok(a.every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("once in a while the ball comes past empty, and the hamster runs after it", async (p) => {
    const act = await watchAct(p, { rare: true }), ball = act.actors.ball, own = act.actors.hamster;
    assert.ok(ball.every((s) => s.f >= F.EMPTY && s.f < F.FOOT), "the ball is empty");
    assert.ok(own.every((s) => s.f >= F.FOOT), "on foot");
    const d = Math.sign(ball[ball.length - 1].x - ball[0].x);
    assert.ok(ball.every((s, i) => !own[i] || (s.x - own[i].x) * d > 40), "the ball ahead");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it rolls out of view soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } }), a = act.actors.hamster;
    assert.ok(act.left < 6000, `${act.left} ms`);
    const last = a[a.length - 1];
    assert.ok(last.x > act.r - 16 || last.x < act.l + 16, "at an end");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns in the rare act: both leave the same way, the hamster after its ball", async (p) => {
    const act = await watchAct(p, { rare: true, stop: { ...FINE, condition: "rainy" } }), { ball, hamster: own } = act.actors;
    assert.ok(act.left < 6000, `${act.left} ms`);
    const d = Math.sign(ball[ball.length - 1].x - ball[0].x), last = own[own.length - 1];
    assert.ok(d > 0 ? last.x > act.r - 16 : last.x < act.l + 16, "the hamster out at the ball's end");
    assert.ok(own.every((s, i) => !i || (s.x - own[i - 1].x) * d > -1), "it never turns round");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("on a wide screen it bounces off the real end, in about the same time", async (p) => {
    const act = await watchAct(p), a = act.actors.hamster;
    assert.ok(act.l < 1 && act.r > 1279, `${act.l} to ${act.r}`);
    assert.ok(a.some((s) => s.f === F.BUMP) && act.ms < 40000, `${act.ms} ms`);
  }, { mode: "window", cfg, viewport: { width: 1280, height: 800 }, query: { cols: 3, stack: "0" }, timeout: 120000 });
});
