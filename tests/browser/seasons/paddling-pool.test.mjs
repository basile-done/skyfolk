// The paddling pool on the mock dashboard: the pool is filled, the dog jumps
// in and walks off wearing it; the rare duck; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 25 };
const cfg = { ...only("paddling-pool"), preview: FINE };
const F = { POUR: 4, SIT: 8, DRIP: 9 }, D = { RUN: 4, SHAKE: 6 };
const near = (a, b, px = 4) => Math.abs(a - b) <= px;

describe("paddling-pool", () => {
  h.test("the child fills it and sits in it, the dog jumps in, and walks off wearing it", async (p) => {
    const act = await watchAct(p), { child, dog, pool } = act.actors;
    const P = pool[Math.floor(pool.length / 3)].x;
    const sat = child.find((s) => s.f === F.SIT), leap = dog.find((s) => s.f === D.RUN);
    assert.ok(sat && near(sat.x, P, 40), "into the pool");
    assert.ok(child.some((s) => s.f === F.POUR && s.t < sat.t) && sat.t < leap.t, "it pours, sits, then the dog jumps");
    const beside = child.find((s) => s.f === F.DRIP && s.t > leap.t && near(s.x, P - Math.sign(P - child[0].x) * 66, 6));
    assert.ok(beside, "the child ends up beside the pool");
    const shake = dog.find((s) => s.f === D.SHAKE);
    assert.ok(shake && near(shake.x, P), "the dog shakes in the pool");
    assert.ok(child.some((s) => s.f === F.POUR && s.t > shake.t), "and the child begins again");
    const last = dog[dog.length - 1], pl = pool[pool.length - 1];
    assert.ok((last.x > act.r || last.x < act.l) && near(last.x, pl.x, 30), "dog and pool are gone together");
    assert.ok(Math.min(...dog.map((s) => s.b)) > act.y - 45, "nothing high up");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("once in a while a duck comes, and the dog makes room", async (p) => {
    const act = await watchAct(p, { rare: true }), { duck, dog, pool } = act.actors;
    const P = pool[Math.floor(pool.length / 3)].x, shake = dog.find((s) => s.f === D.SHAKE);
    const there = duck.filter((s) => near(s.x, P, 18) && s.b < act.y - 3);
    assert.ok(there.length, "the duck gets into the pool");
    assert.ok(Math.abs(shake.x - P) > 8, "the dog has moved over");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("the weather turns early: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns with the dog in the pool: the dog takes it along", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after: 17000 }), { dog, pool } = act.actors;
    assert.ok(act.left < 6000, `${act.left} ms`);
    const last = dog[dog.length - 1];
    assert.ok(last.x > act.r || last.x < act.l, "the dog walked out");
    assert.ok(near(last.x, pool[pool.length - 1].x, 30), "with the pool");
  }, { mode: "window", cfg, timeout: 120000 });
});
