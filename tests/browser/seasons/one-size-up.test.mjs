// One size up on the mock dashboard: who moves when, the cap, the rare
// ending; the weather turning. Scrolling, dialogs and teardown: the
// conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 25 };
const cfg = { ...only("one-size-up"), preview: FINE };
const F = { OUT: 2, LOOK: 3, FRONT: 2 };

describe("one-size-up", () => {
  h.test("biggest first, everyone moves up one, the smallest takes the cap and is delighted", async (p) => {
    const act = await watchAct(p), A = act.actors;
    const out = (n) => A[n].find((s) => s.f === F.OUT);
    const order = ["crab4", "crab3", "crab2", "crab1"].map((n) => out(n).t);
    assert.deepEqual(order, [...order].sort((a, b) => a - b), "one after the other, by size");
    const way = Math.sign(A.crab4[A.crab4.length - 1].x - A.crab4[0].x);
    const still = A.cap.find((s) => s.t > order[0]).x;
    const at = (n, t) => A[n].find((s) => s.t >= t).x;
    for (const [n, i] of [["crab4", 4], ["crab3", 3], ["crab2", 2]]) {
      const moved = (at(n, order[3]) - at(n, order[0] - 500)) * way;
      assert.ok(moved > 25, `${n} moved up into shell ${i + 1}: ${moved} px`);
    }
    assert.ok((still - at("crab1", order[3])) * way > 0, "the cap lies ahead of the smallest");
    const spin = A.crab1.filter((s) => s.f === F.FRONT && s.t > order[3] + 1500);
    assert.ok(spin.length > 3, "it turns on the spot");
    assert.ok(Math.max(...spin.map((s) => s.x)) - Math.min(...spin.map((s) => s.x)) < 4, "on the spot");
    assert.ok(act.marks >= 3, "ask, bang, heart");
    for (const n of ["crab1", "crab4", "tenant"]) { const l = A[n][A[n].length - 1].x; assert.ok(way > 0 ? l > act.r - 40 : l < act.l + 40, `${n} walks out`); }
    assert.ok(Object.values(A).flat().every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the empty shell walks off first, they look after it, and only the smallest moves, into the cap", async (p) => {
    const act = await watchAct(p, { rare: true }), A = act.actors;
    assert.ok(!["crab2", "crab3", "crab4"].some((n) => A[n].some((s) => s.f === F.OUT)), "no big one moves house");
    const cap = A.crab1.findIndex((s) => s.f === F.OUT), last = A.crab1[A.crab1.length - 1].x;
    assert.ok(cap > 0 && A.cap[A.cap.length - 1].t < A.crab1[A.crab1.length - 1].t + 60, "the smallest takes the cap");
    assert.ok(last > act.r - 40 || last < act.l + 40, "and walks out in it");
    assert.ok(A.tenant.some((s) => s.f === 1) && A.tenant.some((s) => s.f === 2), "on its own legs");
    assert.ok(A.crab4.some((s) => s.f === F.LOOK), "the biggest looks after it");
    const gone = A.tenant[A.tenant.length - 1].x;
    assert.ok(gone > act.r - 20 || gone < act.l + 20, "out at the far end");
  }, { mode: "window", cfg, timeout: 90000 });

  for (const after of [2000, 7500, 12500]) {
    h.test(`the weather turns after ${after} ms: all pull in and are gone soon`, async (p) => {
      const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after });
      assert.ok(act.left < 5000, `${act.left} ms`);
    }, { mode: "window", cfg, timeout: 90000 });
  }
});
