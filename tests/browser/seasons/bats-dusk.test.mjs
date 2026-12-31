// The bat on the mock dashboard: it wakes under its branch, has tea, nods to
// a moth, puts on a scarf and flutters off; the rare ending with the small
// ones; the weather turning. Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DUSK = { date: "2026-07-01", condition: "cloudy", phase: "dusk", temperature: 18 };
const cfg = { ...only("bats-dusk"), preview: DUSK };
const F = { SLEEP: 0, AWAKE: 1, YAWN: 3, HOLD: 4, POUR2: 6, SIP: 8, NOD: 9, SCARF: 10, FLYS: 13 };

describe("bats-dusk", () => {
  h.test("asleep, yawning, tea, the moth, the scarf, and off past the end", async (p) => {
    const act = await watchAct(p), a = act.actors, bat = a.bat;
    const first = (f) => bat.find((s) => s.f === f);
    const order = [F.SLEEP, F.AWAKE, F.YAWN, F.HOLD, F.POUR2, F.SIP, F.NOD, F.SCARF, F.FLYS].map(first);
    assert.ok(order.every(Boolean), "every step of it");
    order.reduce((x, y) => (assert.ok(x.t < y.t, "in this order"), y));
    assert.ok(a.moth && a.moth[0].t > first(F.SIP).t, "the moth comes after breakfast");
    const on = a.moth.filter((s) => s.f >= 2 && s.t < first(F.FLYS).t);
    assert.ok(on.every((s) => s.b < first(F.SLEEP).b - 20), "it sits above the bat");
    const last = bat[bat.length - 1];
    assert.ok(last.x > act.r || last.x < act.l, "gone past the end");
    assert.ok(!a.big, "no small ones");
    for (const list of Object.values(a)) assert.ok(list.every((s) => s.b - 28 > act.y - 90), "low enough");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while three small ones hang beside it, by size", async (p) => {
    const a = (await watchAct(p, { rare: true })).actors;
    assert.ok(a.big && a.mid && a.wee, "the family");
    const t = ["big", "mid", "wee"].map((k) => a[k].find((s) => s.f === 1).t);
    assert.ok(t[0] < t[1] && t[1] < t[2], "they yawn one after another");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it flutters off and the branch sinks", async (p) => {
    const act = await watchAct(p, { stop: { ...DUSK, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
    const bat = act.actors.bat, last = bat[bat.length - 1];
    assert.ok(last.x > act.r || last.x < act.l, "gone past the end");
  }, { mode: "window", cfg, timeout: 90000 });
});
