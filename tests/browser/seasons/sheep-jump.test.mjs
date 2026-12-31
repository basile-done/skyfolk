// The sheep on the mock dashboard: three hop the fence, the fourth goes to
// sleep before it, the fifth clears both; the rare ending; the weather
// turning. Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const NIGHT = { date: "2026-07-01", condition: "clear-night", phase: "night", temperature: 18 };
const cfg = { ...only("sheep-jump"), preview: NIGHT };
const F = { UP: 4, DOWN: 5, LIE: 7, HOP: 8 };

describe("sheep-jump", () => {
  h.test("three hop the fence in turn, the fourth looks and lies down before it, the fifth jumps over both", async (p) => {
    const act = await watchAct(p), a = act.actors, fence = a.fence.at(-20).x;
    const d = Math.sign(a["sheep-1"].at(-1).x - a["sheep-1"][0].x);
    const past = (s) => (s.x - fence) * d;
    const hopped = [1, 2, 3].map((n) => a[`sheep-${n}`].find((s) => s.f === F.HOP).t);
    assert.ok(hopped[0] < hopped[1] && hopped[1] < hopped[2], "one after another");
    for (const n of [1, 2, 3, 5]) assert.ok(past(a[`sheep-${n}`].at(-1)) > 80, `sheep ${n} goes out at the far end`);
    const four = a["sheep-4"];
    assert.ok(four.every((s) => past(s) < -15), "the fourth never gets over");
    const seq = four.map((s) => s.f).filter((v, i, l) => v >= F.UP && v !== l[i - 1]);
    assert.deepEqual(seq, [F.UP, F.DOWN, 6, F.LIE]);
    const jump = a["sheep-5"].filter((s) => s.f === F.HOP);
    assert.ok(jump[0].t > four.find((s) => s.f === F.LIE).t, "over the sleeper");
    assert.ok(Math.min(...jump.map((s) => s.b)) < act.y - 30, "one big jump");
    assert.ok(!a.dog, "no dog this time");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a sheepdog counts, is asleep at the third, and wags its tail when the fifth flies past", async (p) => {
    const act = await watchAct(p, { rare: true }), dog = act.actors.dog;
    const seq = dog.map((s) => s.f || 0).filter((v, i, l) => v !== l[i - 1]);
    assert.deepEqual(seq, [0, 1, 2, 3, 4, 5, 4, 5, 4]);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: they settle and are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...NIGHT, condition: "rainy" }, after: 2900 }); // the first is in the air
    assert.ok(act.left < 4000, `${act.left} ms`);
    const one = act.actors["sheep-1"].at(-1);
    assert.equal(one.f, F.LIE);
    assert.ok(Math.abs(one.x - act.actors.fence[0].x) > 26, "beside the fence, not in it");
  }, { mode: "window", cfg, timeout: 90000 });
});
