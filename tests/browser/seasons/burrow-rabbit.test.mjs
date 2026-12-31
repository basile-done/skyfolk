// Sit it out on the mock dashboard: the rabbit looks out, goes in and hangs
// up its sign; the rare ending; the weather turning. Scrolling, dialogs and
// teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const BAD = { date: "2026-07-01", condition: "exceptional", phase: "afternoon", temperature: 18 };
const cfg = { ...only("burrow-rabbit"), preview: BAD };
const F = { LOOK: 3, THINK: 4, WASH: 5 };

describe("burrow-rabbit", () => {
  h.test("it looks out, thinks, goes in, and only then the sign is hung; it stays in", async (p) => {
    const act = await watchAct(p), g = act.actors.rabbit, sign = act.actors.sign;
    const think = g.find((s) => s.f === F.THINK);
    assert.ok(g.some((s) => s.f === F.LOOK) && think, "it looks and thinks");
    const gone = g.find((s) => s.t > think.t && s.up === 0), out = sign.find((s) => s.up > 10);
    assert.ok(gone && out && out.t > gone.t, "in first, then the sign");
    assert.ok(g.filter((s) => s.t > gone.t).every((s) => s.up === 0), "it does not come out again");
    const last = sign[sign.length - 1];
    assert.ok(last.x - g[0].x > 35 && last.x - g[0].x < 50 && act.y - last.b > 2 && act.y - last.b < 8, "the sign hangs beside the hole");
    assert.ok(!act.actors.little, "nobody else");
    assert.ok(act.ms < 26000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the ears come up again, with two small ones", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.rabbit, little = act.actors.little;
    const first = little.find((s) => s.up > 15);
    assert.ok(first, "the small ears");
    assert.ok(g.some((s) => s.t >= first.t && s.up > 10 && s.x - first.x > 10), "beside the big ones");
    assert.equal(little[little.length - 1].up, 0, "in again");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it sits up, washes an ear and all is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...BAD, condition: "rainy" }, after: 4000 });
    assert.ok(act.actors.rabbit.some((s) => s.f === F.WASH), "it washes");
    assert.ok(act.left < 7000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
