// Breakfast escapes on the mock dashboard: the toast runs, the egg follows
// and spreads, the toast waits for it, both leave; the rare fall; the weather
// turning. Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DAWN = { date: "2026-07-01", condition: "sunny", phase: "dawn", temperature: 18 };
const cfg = { ...only("breakfast"), preview: DAWN };
const F = { PANT: [5, 6], TAP: 7, DOWN: 11 };
const PUDDLE = 6;

describe("breakfast", () => {
  h.test("the toast comes first, the egg spreads, the toast waits, both leave at the far end, the toast first", async (p) => {
    const act = await watchAct(p), t = act.actors.toast, e = act.actors.egg;
    const d = Math.sign(t[t.length - 1].x - t[0].x), inside = (s) => s.x > act.l && s.x < act.r;
    const past = (s) => (d > 0 ? s.x > act.r : s.x < act.l);
    assert.ok(t.find(inside).t < e.find(inside).t, "the toast is in first");
    const puddle = e.find((s) => s.f === PUDDLE), pant = t.find((s) => F.PANT.includes(s.f));
    assert.ok(puddle && pant, "the egg spreads all over, the toast pants");
    for (const [a, b] of [[0, 2], [2, 4], [4, PUDDLE]]) assert.ok(e.find((s) => s.f === a).t < e.find((s) => s.f === b).t, `${a} before ${b}`);
    const tap = t.find((s) => s.f === F.TAP);
    assert.ok(tap && tap.t > puddle.t - 1500, "it waits for the egg");
    assert.ok(e.some((s) => s.t > tap.t && s.f < 2), "the egg pulls itself together");
    assert.ok(past(t[t.length - 1]) && past(e[e.length - 1]), "both gone at the far end");
    assert.ok(t.find(past).t < e.find(past).t, "the toast first");
    assert.ok([...t, ...e].every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while it trips, lands on its butter, and the egg stops beside it, then sits on top", async (p) => {
    const act = await watchAct(p, { rare: true }), t = act.actors.toast, e = act.actors.egg;
    const down = t.filter((s) => s.f === F.DOWN);
    assert.ok(down.length, "it falls");
    const last = down[down.length - 1], egg = e.filter((s) => s.b > act.y - 2).pop(), gap = Math.abs(last.x - egg.x), end = e[e.length - 1];
    assert.ok(last.x > act.l && last.x < act.r, "it stays where it fell");
    assert.ok(gap >= 36 && gap <= 60, `beside it: ${gap} px`);
    assert.ok(Math.abs(end.x - last.x) < 9 && Math.abs(act.y - end.b - 10) < 3, `egg on toast: ${end.x - last.x}, ${act.y - end.b} px`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the toast walks off and it is over soon", async (p) => {
    const act = await watchAct(p, { stop: { ...DAWN, phase: "morning" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
