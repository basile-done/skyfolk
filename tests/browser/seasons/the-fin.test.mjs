// The fin on the mock dashboard: it cuts to the middle, a goldfish rises and
// sinks, the fin goes on; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const WET = { date: "2026-07-01", condition: "rainy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("the-fin"), preview: WET };
const F = { SWIM: 0, LOOK: 1, BLINK: 2, SHY: 3 };
const FIN_PX = 16; // the most of the fish that shows while only the fin does

describe("the fin", () => {
  h.test("the fin comes alone, stops in the middle, the goldfish rises and looks, sinks, and the fin goes on", async (p) => {
    const act = await watchAct(p), g = act.actors.goldfish, mid = (act.l + act.r) / 2;
    const up = g.filter((s) => s.up > FIN_PX + 4);
    assert.ok(up.length, "the goldfish rises");
    assert.ok(up.every((s) => Math.abs(s.x - mid) < 8), "in the middle");
    const seq = g.map((s) => s.f);
    assert.ok(seq.indexOf(F.LOOK) < seq.indexOf(F.BLINK) && seq.indexOf(F.BLINK) < seq.indexOf(F.SHY), "it looks, blinks, is embarrassed");
    const before = g.filter((s) => s.t < up[0].t), after = g.filter((s) => s.t > up[up.length - 1].t);
    assert.ok(before.length && before.every((s) => s.up <= FIN_PX + 4), "only the fin before");
    assert.ok(after.some((s) => s.up <= FIN_PX), "only the fin after");
    assert.ok(Math.abs(g[g.length - 1].x - g[0].x) > act.r - act.l - 10, "in at one end, out at the other");
    assert.ok(act.actors.ripples.length && act.marks > 0, "ripples and bubbles");
    assert.ok(!act.actors.duck, "no duck");
    assert.ok(act.ms < 25000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a bigger fin follows, and a duck wears it", async (p) => {
    const act = await watchAct(p, { rare: true }), { goldfish: g, bigfin, duck } = act.actors;
    assert.ok(bigfin && duck, "a second fin, and a duck");
    const sunk = g.filter((s) => s.up > FIN_PX + 4).pop();
    assert.ok(bigfin[0].t > sunk.t, "behind the goldfish");
    const risen = duck.filter((s) => s.up > 18);
    assert.ok(risen.length, "it rises");
    const glance = duck.filter((s) => s.f === 1);
    assert.ok(glance.length && glance.every((s) => s.up >= risen[0].up), "up there it glances at the viewer");
    assert.ok(duck[duck.length - 1].f === 0, "and looks ahead again");
    const top = Math.min(...bigfin.map((s) => s.b));
    assert.ok(top < bigfin[0].b - 3, "the fin rises on its back");
    assert.ok(act.ms < 30000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it dips behind the edge and is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...WET, condition: "sunny" }, after: 4500 }), g = act.actors.goldfish;
    assert.ok(g[g.length - 1].up < 4, "out of sight");
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
