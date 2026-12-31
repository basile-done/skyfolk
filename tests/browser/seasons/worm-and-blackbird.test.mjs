// The worm that got away on the mock dashboard: the pull, the snap back, the
// rare ending, the weather turning. Scrolling, dialogs and teardown: the
// conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const GREY = { date: "2026-07-01", condition: "rainy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("worm-and-blackbird"), preview: GREY };
const F = { PULL: 3, PEER: 5, SIT: 7, SHAKE: 8 };
// the bird's distance from the hole over the act
const story = (act) => {
  const hole = act.actors.mound[0].x, bird = act.actors.blackbird;
  return { hole, bird, from: (s) => Math.abs(s.x - hole) };
};

describe("worm-and-blackbird", () => {
  h.test("the bird pulls the worm out a long way, is dragged back to the hole, sits, and hops off", async (p) => {
    const act = await watchAct(p), { bird, from } = story(act), end = act.actors["worm-end"];
    const grab = bird.find((s) => s.f === F.PULL), peer = bird.findIndex((s) => s.f === F.PEER), sit = bird.findIndex((s) => s.f === F.SIT), shake = bird.findIndex((s) => s.f === F.SHAKE);
    assert.ok(grab && peer > 0 && sit > peer && shake > sit, "pulls, looks, sits, shakes");
    assert.ok(from(bird[peer]) > from(grab) + 150, `a long way: ${from(grab)} to ${from(bird[peer])} px`);
    assert.ok(Math.abs(from(bird[sit]) - from(grab)) < 6, "back at the hole");
    for (const s of bird.filter((s) => s.f === F.PULL || s.f === F.PEER)) {
      const e = end.reduce((a, b) => (Math.abs(b.t - s.t) < Math.abs(a.t - s.t) ? b : a));
      if (s.t > grab.t + 100 && s.t < bird[peer].t) assert.ok(Math.abs(Math.abs(s.x - e.x) - 24) < 12, `the tip stays in the beak: ${s.x - e.x}`);
    }
    assert.ok(from(bird[bird.length - 1]) > act.r - act.l - 90, "hops off at the far end");
    assert.ok(act.actors["worm-tail"].every((s) => s.up === 0), "no other end");
    const worm = act.actors.worm;
    assert.ok(worm[worm.length - 1].up === 0, "the worm is gone, down its hole");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the other end comes up behind the bird", async (p) => {
    const act = await watchAct(p, { rare: true }), { bird, from } = story(act);
    const up = act.actors["worm-tail"].filter((s) => s.up > 8);
    assert.ok(up.length, "it comes up");
    const at = bird.find((s) => s.t >= up[0].t);
    assert.equal(at.f, F.SIT, "while the bird sits");
    assert.ok(from(up[0]) > from(at) + 8, "behind it");
    assert.ok(act.actors["worm-tail"].at(-1).up === 0, "and is gone");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns in the middle of the pull: the worm slides back, the bird flies off", async (p) => {
    const act = await watchAct(p, { stop: { ...GREY, condition: "sunny" }, after: 6000 }), { bird } = story(act);
    assert.ok(bird.some((s) => s.f >= 10 && s.b < act.y - 20), "it flies");
    assert.ok(act.left < 4500, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
