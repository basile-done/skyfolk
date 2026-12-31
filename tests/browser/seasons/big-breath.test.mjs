// The big bad breath on the mock dashboard: the straw house sails away and
// the brick one stays; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const WINDY = { date: "2026-07-01", condition: "windy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("big-breath"), preview: WINDY };
const F = { WAVE: 3, HOLD: 5, CUP: 6, SIP: 7, EMPTY: 8 };
const span = (l) => Math.max(...l.map((s) => s.x)) - Math.min(...l.map((s) => s.x));
const first = (l, f) => l.find((s) => s.f === f);

describe("big-breath", () => {
  h.test("the straw house sails away with the pig waving, the stick pig holds on, the brick pig drinks, then all nod and the houses sink", async (p) => {
    const act = await watchAct(p), a = act.actors;
    assert.ok(span(a.brick) < 2, "the brick house does not move");
    assert.ok(span(a.straw) > 80, "the straw house sails");
    assert.ok(Math.min(...a.straw.map((s) => s.b)) < act.y - 30, "high up");
    const gone = a.straw[a.straw.length - 1];
    assert.ok(gone.x > act.r - 20 || gone.x < act.l + 20, "out at an end");
    assert.ok(first(a.straw, F.WAVE).t < first(a.sticks, F.HOLD).t && first(a.sticks, F.HOLD).t < first(a.brick, F.SIP).t, "in order");
    assert.ok(a["pig-sticks"] && a["pig-brick"] && !a["pig-straw"], "two pigs come out");
    assert.ok(first(a.brick, F.SIP).t < a["pig-brick"][0].t, "after the drink");
    const nod = first(a["pig-brick"], 3);
    assert.ok(Math.abs(nod.x - a.brick[0].x) > 24, "the pig stands beside its house");
    assert.ok(a.brick[a.brick.length - 1].up < 8, "the house sinks");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the straw house comes back to its place", async (p) => {
    const act = await watchAct(p, { rare: true }), a = act.actors;
    const home = a.straw.find((s) => s.f === F.WAVE).x, back = a["pig-straw"];
    assert.ok(back, "three pigs come out");
    const landed = a.straw.filter((s) => s.f === F.EMPTY)[0];
    assert.ok(Math.abs(landed.x - home) < 8, "in its place");
    assert.ok(Math.max(...a.straw.map((s) => Math.abs(s.x - home))) > 80, "after it was gone");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the pigs come out and it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...WINDY, condition: "sunny" } });
    assert.ok(act.left < 9000, `${act.left} ms`);
    assert.ok(act.actors["pig-brick"], "they come out first");
  }, { mode: "window", cfg, timeout: 90000 });
});
