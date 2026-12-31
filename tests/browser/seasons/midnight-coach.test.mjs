// The coach at midnight on the mock dashboard: it is pulled in, becomes a
// pumpkin and is pushed out; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const NIGHT = { date: "2026-07-01", condition: "clear-night", phase: "night", temperature: 18 };
const cfg = { ...only("midnight-coach"), preview: NIGHT };
const dir = (s) => Math.sign(s[s.length - 1].x - s[0].x);

describe("midnight-coach", () => {
  h.test("mice ahead pull it in, they look back, go behind and push it out at the far end", async (p) => {
    const act = await watchAct(p), { pumpkin, coach } = act.actors, front = act.actors["mouse-front"], rear = act.actors["mouse-rear"];
    const d = dir(pumpkin);
    assert.ok((front[0].x - pumpkin[0].x) * d > 40 && (rear[0].x - pumpkin[0].x) * d > 20, "the mice go ahead");
    assert.ok(coach[0].b >= act.y - 3 && pumpkin[0].b < act.y - 2, "on wheels");
    const push = rear.find((s) => s.f >= 4);
    assert.ok(push && act.marks >= 2, "they wonder, then push");
    const looked = front.find((s, i) => i > 20 && s.t < push.t && Math.abs(s.x - front[i - 20].x) < 1);
    assert.ok(looked, "they stop");
    assert.ok(Math.abs(looked.x - front[0].x) > act.r - act.l - 250 && !act.actors.slipper, "halfway");
    const at = pumpkin.find((s) => s.t >= push.t);
    assert.ok(Math.abs(at.b - act.y) <= 3, "the pumpkin sits on the card");
    assert.ok((at.x - push.x) * d > 15, "behind it");
    const last = pumpkin[pumpkin.length - 1];
    assert.ok(d > 0 ? last.x > act.r : last.x < act.l, "out at the far end");
    assert.ok(act.ms > 14000 && act.ms < 27000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a glass slipper overtakes them", async (p) => {
    const act = await watchAct(p, { rare: true }), s = act.actors.slipper, pumpkin = act.actors.pumpkin;
    assert.ok(s, "a slipper");
    const d = dir(pumpkin), lead = (q) => (q.x - pumpkin.reduce((a, b) => (Math.abs(b.t - q.t) < Math.abs(a.t - q.t) ? b : a)).x) * d;
    assert.ok(lead(s[0]) < -60, "it comes from behind");
    assert.ok(s.some((q) => q.x > act.l && q.x < act.r && lead(q) > 40), "and gets ahead of the pumpkin");
    assert.ok(Math.min(...s.map((q) => q.b)) > act.y - 85, "not too high");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the pumpkin rolls off and the mice run after it", async (p) => {
    const act = await watchAct(p, { stop: { ...NIGHT, condition: "rainy" } });
    assert.ok(act.left < 5000, `${act.left} ms`);
    for (const k of ["pumpkin", "mouse-front", "mouse-rear"]) {
      const last = act.actors[k][act.actors[k].length - 1];
      assert.ok(last.x > act.r - 8 || last.x < act.l + 8, `${k} left`);
    }
  }, { mode: "window", cfg, timeout: 90000 });
});
