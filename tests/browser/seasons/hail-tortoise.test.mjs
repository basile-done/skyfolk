// The tortoise and the hail on the mock dashboard: it draws in, a beetle
// knocks and moves in, they walk on; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const HAIL = { date: "2026-07-01", condition: "hail", phase: "afternoon", temperature: 18 };
const cfg = { ...only("hail-tortoise"), preview: HAIL };
const F = { BLINK: 2, SHUT: 4, FOOT: 7, LOOK: 8, TWO: 9, RIDE: 10, STEP: 11, CUP: 14, FULL: 15, GLAD: 16 };
const steps = (list) => list.map((s) => s.f).filter((v, i, l) => v !== l[i - 1]);
const inOrder = (seen, want) => { let i = 0; for (const f of seen) if (f === want[i]) i++; return i === want.length; };

describe("hail-tortoise", () => {
  h.test("it draws in, peeps out, a beetle knocks and moves in, and they walk out together", async (p) => {
    const act = await watchAct(p), t = act.actors.tortoise, b = act.actors.beetle;
    assert.ok(inOrder(steps(t), [F.BLINK, F.SHUT, F.FOOT, F.SHUT, F.LOOK, F.TWO, F.RIDE]), steps(t).join());
    assert.ok(!t.some((s) => s.f === F.CUP), "no teacup");
    assert.ok(act.marks > 8, "hailstones");
    const shut = t.find((s) => s.f === F.SHUT), knock = b.find((s) => s.f === 2), lodged = t.find((s) => s.f === F.TWO);
    assert.ok(knock && knock.t > shut.t && lodged.t > knock.t, "shut, then the knock, then two in the door");
    assert.ok(b[b.length - 1].t <= lodged.t + 500 && Math.abs(b[b.length - 1].x - lodged.x) < 45, "the beetle ends at the door");
    const first = t[0].x, last = t[t.length - 1].x;
    assert.ok(Math.abs(last - first) > act.r - act.l - 10, "in at one end, out at the other");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while it holds out a teacup and has iced tea", async (p) => {
    const act = await watchAct(p, { rare: true });
    assert.ok(inOrder(steps(act.actors.tortoise), [F.TWO, F.CUP, F.FULL, F.GLAD, F.TWO, F.RIDE]), steps(act.actors.tortoise).join());
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it looks up and is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...HAIL, condition: "sunny" } });
    assert.ok(act.left < 9000, `${act.left} ms`);
    assert.ok(act.actors.tortoise.some((s) => s.f === 12), "it looks up");
  }, { mode: "window", cfg, timeout: 90000 });
});
