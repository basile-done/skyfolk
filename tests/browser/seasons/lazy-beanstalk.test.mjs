// The lazy beanstalk on the mock dashboard: up, tired, along the card, and a
// beetle climbs it; the rare toe; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = { ...only("lazy-beanstalk"), preview: FINE };
const P = { BEAN: 0, TALL: 4, DROOP: 7, FULL: 13, PRESSED: 14, COIL2: 16 };
const B = { RUB: 3, REACH: 5, SHADE: 7 };

describe("lazy-beanstalk", () => {
  h.test("it shoots up, tires, lies down; the beetle climbs to the tip, looks out and walks off", async (p) => {
    const act = await watchAct(p), s = act.actors.beanstalk, b = act.actors.beetle;
    const when = [P.BEAN, P.TALL, P.DROOP, P.FULL, P.COIL2].map((f) => s.findIndex((q) => q.f === f));
    assert.ok(when.every((i, k) => i >= 0 && (!k || i > when[k - 1])), `in order: ${when}`);
    const rub = b.find((q) => q.f === B.RUB), reach = b.find((q) => q.f === B.REACH), shade = b.find((q) => q.f === B.SHADE);
    assert.ok(rub && reach && shade && rub.t < reach.t && reach.t < shade.t, "rubs its hands, climbs, looks out");
    assert.ok(rub.t > s[when[3]].t, "it comes once the stalk lies");
    assert.ok(Math.abs(shade.x - rub.x) > 80, "far along the stalk");
    assert.ok(shade.b < rub.b - 2, "up on the stalk");
    assert.ok(!act.actors.toe, "no toe");
    const last = b[b.length - 1].x;
    assert.ok(Math.abs(last - b[0].x) > act.r - act.l - 40, "in at one end, out at the other");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a toe tries the stalk, and goes up again", async (p) => {
    const act = await watchAct(p, { rare: true }), t = act.actors.toe, s = act.actors.beanstalk;
    assert.ok(t, "a toe");
    const low = Math.max(...t.map((q) => q.b));
    assert.ok(low > act.y - 8 && t[0].b < act.y - 30 && t[t.length - 1].b < act.y - 30, "down and up again");
    assert.ok(s.some((q) => q.f === P.PRESSED), "the stalk gives way");
    assert.ok(act.actors.beetle.some((q) => q.f === B.SHADE), "the beetle still gets its view");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it curls up and is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "snowy" }, after: 4000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
    assert.ok(act.actors.beanstalk.some((q) => q.f === P.COIL2), "curled up");
  }, { mode: "window", cfg, timeout: 90000 });
});
