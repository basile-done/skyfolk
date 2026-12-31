// The odd sock on the mock dashboard: two socks meet and leave together; the
// rare third; the weather turning. Scrolling, dialogs and teardown: the
// conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DULL = { date: "2026-07-01", condition: "cloudy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("odd-sock"), preview: DULL };
const F = { HUMP: 2, UP: 3, BACK: 4, LEAN: 5, BALL: 7 };

describe("odd-sock", () => {
  h.test("the striped one inches in and looks round, the dotted one comes from the other end, they leave together", async (p) => {
    const act = await watchAct(p), a = act.actors.striped, b = act.actors.dotted;
    assert.ok(a && b && !act.actors.plain, "two socks");
    assert.ok(a.some((s) => s.f === F.HUMP) && a.some((s) => s.f === F.BACK), "it humps, and looks back");
    assert.ok([a, b].every((g) => g.some((s) => s.f === F.LEAN)), "each looks at its own pattern");
    const way = Math.sign(a[a.length - 1].x - a[0].x);
    assert.ok(b[0].t > a.find((s) => s.f === F.BACK).t, "the second comes after the look");
    assert.equal(Math.sign(b[0].x - a[0].x), way, "from the other end");
    for (const g of [a, b]) {
      const z = g[g.length - 1];
      assert.ok(way > 0 ? z.x > act.r - 15 : z.x < act.l + 15, "out at the same end");
    }
    assert.ok(act.marks >= 2, "a question and a heart");
    assert.ok(a.every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a third, plain sock waits further on, looks back at them, and goes with them", async (p) => {
    const act = await watchAct(p, { rare: true }), { striped: a, dotted: b, plain: c } = act.actors;
    assert.ok(c, "the third sock");
    const way = Math.sign(a[a.length - 1].x - a[0].x), z = c[c.length - 1];
    assert.ok(way > 0 ? z.x > act.r - 15 : z.x < act.l + 15, "out at the same end");
    assert.ok(c[0].t > b[0].t, "it is there later");
    const look = c.find((s) => s.f === F.BACK), near = b.filter((s) => s.t <= look.t).pop();
    assert.ok(Math.abs(look.x - near.x) >= 56, "it looks back at them from a clear distance");
    assert.ok(Math.abs(look.x - c[0].x) < 2, "it waited there");
    const met = b.find((s) => s.t > look.t && s.f === F.UP);
    assert.ok(met && Math.abs(look.x - met.x) < 56 && Math.abs(look.x - met.x) >= 44, "they come up to it and stop");
    assert.ok(c.every((s) => s.t > met.t || Math.abs(s.x - look.x) < 2), "it waits until they are there");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: they curl up and slide off", async (p) => {
    const act = await watchAct(p, { stop: { ...DULL, condition: "rainy" } });
    assert.ok(act.actors.striped.some((s) => s.f === F.BALL), "a ball");
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
