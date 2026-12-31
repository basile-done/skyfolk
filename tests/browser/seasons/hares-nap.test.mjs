// The hare's nap on the mock dashboard: the hare dashes and sleeps, the
// tortoise covers it and passes it; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = { ...only("hares-nap"), preview: FINE };
const H = { LIE: 5 };
const TOR = { BACK: 8, FRONT: 9, LAY: 10, BARE: 4, PAT: 12, UP: 14, SLEEP: 15 };
const inside = (act, s) => s.x > act.l && s.x < act.r;

describe("hares-nap", () => {
  h.test("the hare is asleep before the tortoise comes; it lays the blanket, pats it and goes past", async (p) => {
    const act = await watchAct(p), { hare, tortoise: t } = act.actors;
    const asleep = hare.find((s) => s.f === H.LIE), comes = t.find((s) => inside(act, s));
    assert.ok(asleep && comes && asleep.t < comes.t, "the hare sleeps first");
    const d = Math.sign(asleep.x - hare[0].x), along = (s) => (d > 0 ? s.x - act.l : act.r - s.x) / (act.r - act.l);
    assert.ok(along(asleep) > 0.55 && along(asleep) < 0.8, `two thirds along: ${along(asleep)}`);
    const order = [TOR.BACK, TOR.FRONT, TOR.LAY, TOR.PAT, TOR.UP].map((f) => t.find((s) => s.f === f)?.t);
    assert.ok(order.every((v, i) => v !== undefined && (!i || v > order[i - 1])), `back, round, down, pat, up at the flag: ${order}`);
    assert.ok(t.filter((s) => s.t < order[0]).every((s) => s.f < TOR.BARE), "loaded all the way there");
    assert.ok(along(t[t.length - 1]) > 0.9, "out at the far end");
    assert.ok(hare.filter((s) => s.t > asleep.t).every((s) => s.f === H.LIE && Math.abs(s.x - asleep.x) < 2), "the hare sleeps on");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the tortoise naps too, and a snail passes both", async (p) => {
    const act = await watchAct(p, { rare: true }), { hare, tortoise: t, snail } = act.actors;
    assert.ok(t.some((s) => s.f === TOR.SLEEP), "the tortoise sleeps");
    assert.ok(inside(act, t[t.length - 1]), "and stays");
    const end = snail[snail.length - 1], d = Math.sign(end.x - snail[0].x);
    for (const other of [hare, t]) assert.ok(d * (end.x - other[other.length - 1].x) > 30, "the snail is ahead");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the hare wakes and bolts, and all is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after: 9000 });
    const { hare } = act.actors, asleep = hare.find((s) => s.f === H.LIE), last = hare[hare.length - 1];
    assert.ok(Math.abs(last.x - asleep.x) > 40, "it ran off");
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
