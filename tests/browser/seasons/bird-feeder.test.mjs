// The bird feeder on the mock dashboard: the squirrel climbs, slides, hangs,
// falls and takes the ladder; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const COLD = { date: "2026-01-20", condition: "sunny", phase: "afternoon", temperature: -5 };
const cfg = { ...only("bird-feeder"), preview: COLD };
const F = { CLIMB: 5, HANG: 8, FALLEN: 11, SIT: 12, REACH: 10 };

describe("bird-feeder", () => {
  h.test("it climbs and slides down, hangs from the roof, falls, climbs the ladder and sits by the tit", async (p) => {
    const act = await watchAct(p), s = act.actors.squirrel, t = act.actors.tit, l = act.actors.ladder;
    const first = (f) => s.findIndex((v) => v.f === f);
    const order = [F.CLIMB, F.HANG, F.FALLEN, F.SIT].map(first);
    assert.ok(order.every((i, k) => i >= 0 && (!k || i > order[k - 1])), `in order: ${order}`);
    assert.ok(act.y - s[first(F.HANG)].b > 25, "high at the roof");
    assert.ok(Math.abs(s[first(F.FALLEN)].b - act.y) <= 4, "down on the edge");
    assert.ok(l && l[0].t > s[first(F.FALLEN)].t, "the ladder comes after the fall");
    const sit = s[first(F.SIT)], bird = t.filter((v) => v.t <= sit.t).pop();
    assert.ok(Math.abs(sit.b - bird.b) <= 6 && Math.abs(sit.x - bird.x) < 60, "side by side");
    assert.ok(s.every((v) => v.b <= act.y + 3), "never below the edge");
    const end = s[s.length - 1];
    assert.ok(end.x > act.r - 40 || end.x < act.l + 40, "out at an end");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("once in a while it comes by balloon, reaches out in vain and drifts past under the feeder, out at the other end", async (p) => {
    const act = await watchAct(p, { rare: true }), s = act.actors.squirrel;
    assert.ok(act.actors.balloon, "a balloon");
    assert.ok(s.some((v) => v.f === F.REACH), "it reaches out");
    assert.ok(!s.some((v) => v.f === F.SIT || v.f === F.CLIMB), "it never gets in");
    assert.ok(Math.min(...s.map((v) => v.b)) < act.y - 25, "up in the air");
    const x = act.actors.feeder[0].x, side = Math.sign(s[0].x - x), end = s[s.length - 1];
    assert.ok(s.filter((v) => Math.abs(v.x - x) < 14).every((v) => v.b > act.y - 14), "low under the feeder as it passes");
    assert.ok((side > 0 ? end.x < act.l + 10 : end.x > act.r - 10), "out at the other end");
    assert.ok(s.some((v) => v.f === F.REACH && (v.x - x) * side < 0), "still reaching back");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("the weather turns: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...COLD, condition: "rainy" }, after: 9000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 120000 });
});
