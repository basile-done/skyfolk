// Five more minutes on the mock dashboard: three blows that miss, the sleep on
// the hammer, the chase; the rare ending; the weather turning. Scrolling,
// dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DAWN = { date: "2026-07-01", condition: "sunny", phase: "dawn", temperature: 18 };
const cfg = { ...only("alarm-clock-hunt"), preview: DAWN };
const M = { RAISE: 3, SWING: 4, STRIKE: 5, SLEEP: 7 }, C = { LEAN: 5 };
// the clock as it is at time t
const when = (list, t) => list.find((s) => s.t >= t) || list[list.length - 1];
// the samples at which a blow has landed (the hammer came down from above)
const landed = (man) => man.filter((s, i) => s.f === M.STRIKE && i && [M.RAISE, M.SWING].includes(man[i - 1].f));

describe("alarm-clock-hunt", () => {
  h.test("three blows miss, each elsewhere; they fall asleep, the clock leans on them; both run off at the far end", async (p) => {
    const act = await watchAct(p), man = act.actors.sleeper, clock = act.actors.clock;
    const blows = landed(man).slice(0, 3);
    assert.equal(blows.length, 3);
    const after = blows.map((s) => [s, when(clock, s.t + 600)]);
    for (const [s, c] of after.slice(0, 2)) assert.ok(Math.abs(c.x - s.x) > 55, `aside: ${c.x - s.x}`);
    const [s, c] = after[2];
    assert.ok(c.b < act.y - 18, "it stands on the hammer head");
    assert.ok(Math.abs(Math.abs(c.x - s.x) - 36) < 5, `on the head: ${c.x - s.x}`);
    assert.equal(new Set(blows.map((s) => Math.round(when(clock, s.t - 700).x))).size, 3, "each aimed at another place");
    const sleeping = man.findIndex((s) => s.f === M.SLEEP), leaning = clock.find((s) => s.f === C.LEAN);
    assert.ok(sleeping > 0 && leaning && leaning.t > man[sleeping].t, "asleep, then the clock leans");
    assert.ok(Math.abs(leaning.x - when(man, leaning.t).x) < 30, "against them");
    const up = man.find((s) => s.t > leaning.t && s.f === M.STRIKE);
    assert.ok(up, "they jump up again");
    assert.ok(Math.abs(when(clock, up.t).x - up.x) > 32, "clear of the clock");
    for (const list of [man, clock]) {
      const first = list[0].x, last = list[list.length - 1].x;
      assert.ok(Math.abs(last - first) > act.r - act.l - 10, "in at one end, out at the other");
    }
    assert.ok(clock.every((s) => s.b <= act.y + 3 && s.b > act.y - 85), "between the edge and 85 px above it");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("once in a while the clock comes back with a hammer of its own and they run", async (p) => {
    const act = await watchAct(p, { rare: true }), man = act.actors.sleeper, clock = act.actors.armed;
    assert.ok(!man.some((s) => s.f === M.SLEEP), "no sleep");
    const armed = clock.find((s, i) => s.f === 0 && i && Math.abs(s.x - clock[0].x) > 20 && clock[i - 1].x === s.x);
    assert.ok(armed && Math.abs(armed.x - when(man, armed.t).x) > 74, "armed, and clear of the big hammer");
    const m = man[man.length - 1], c = clock[clock.length - 1];
    assert.ok((m.x > act.r && c.x > act.r - 60) || (m.x < act.l && c.x < act.l + 60), "both off the same end");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("the weather turns: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...DAWN, phase: "morning" }, after: 6000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
