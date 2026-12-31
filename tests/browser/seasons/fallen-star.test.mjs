// The star that fell off on the mock dashboard: it dusts itself off, hops
// twice, the beetle gives it a leg up and it rises away; the rare ending; the
// weather turning. Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const CLEAR = { date: "2026-07-01", condition: "clear-night", phase: "night", temperature: 18 };
const cfg = { ...only("fallen-star"), preview: CLEAR };
const F = { SIT: 1, DUST: 2, LEAP: 6, HAPPY: 8 }, B = { BACK: 2, GAZE: 3, WAVE1: 4 };

describe("fallen-star", () => {
  h.test("it sits, dusts off, hops twice, climbs on the beetle and rises; the beetle waves and leaves", async (p) => {
    const act = await watchAct(p), s = act.actors.star, b = act.actors.beetle;
    const fall = act.actors.streak;
    assert.ok(fall[fall.length - 1].b > fall[0].b + 20 && fall[0].t < s[0].t, "a streak comes down first");
    assert.equal(s[0].f, F.SIT, "and there it sits");
    const dust = s.find((q) => q.f === F.DUST), back = b.find((q) => q.f === B.BACK), wave = b.find((q) => q.f === B.WAVE1);
    assert.ok(dust && back && wave, "it dusts off, the beetle offers its back, and waves");
    const tries = s.filter((q, i) => q.t < back.t && q.f === F.LEAP && s[i - 1].f !== F.LEAP).length;
    assert.equal(tries, 2, "two tries");
    assert.ok(dust.t < back.t && back.t < wave.t, "in that order");
    assert.ok(s.some((q) => q.t > back.t && Math.abs(q.b - (act.y - 12)) <= 2 && Math.abs(q.x - back.x) <= 7), "on the beetle's back");
    assert.ok(Math.min(...s.map((q) => q.b)) < act.y - 50, "well above the card");
    assert.ok(Math.min(...s.map((q) => q.b)) > act.y - 62, "never cut off at the top");
    assert.ok(b.some((q) => q.f === B.GAZE && q.t < s.findLast((v, i) => i && v.b < s[i - 1].b).t), "the beetle looks up while it rises");
    const last = b[b.length - 1];
    assert.ok(last.x > act.r - 30 || last.x < act.l + 30, "it walks out");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the star sits down beside the beetle and stays", async (p) => {
    const act = await watchAct(p, { rare: true }), s = act.actors.star, b = act.actors.beetle;
    const end = s[s.length - 1];
    assert.equal(end.f, F.HAPPY);
    assert.ok(s.every((q) => q.b <= act.y + 3 && q.b > act.y - 20), "it never flies");
    assert.ok(Math.abs(end.x - b[b.length - 1].x) < 40, "side by side");
    assert.ok(act.marks > 4, "four puffs of dust and a heart");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the star floats up and it is over soon", async (p) => {
    const act = await watchAct(p, { stop: { ...CLEAR, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
    assert.ok(Math.min(...act.actors.star.map((q) => q.b)) < act.y - 30, "it floats up");
  }, { mode: "window", cfg, timeout: 90000 });
});
