// The cockerel who overslept on the mock dashboard: the chick pecks, the
// cockerel crows late; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DAWN = { date: "2026-07-01", condition: "sunny", phase: "dawn", temperature: 18 };
const cfg = { ...only("late-cockerel"), preview: DAWN };
const R = { SLEEP: 0, START: 1, CROW: 4, AWAY: 5 }, C = { PECK: 6, SKY: 5, CROW: 8 };
const pecks = (list) => list.filter((s, i) => s.f === C.PECK && list[i - 1]?.f !== C.PECK).length;

describe("late-cockerel", () => {
  h.test("asleep, pecked three times, it starts, crows, the chick looks at the sky, it looks away, the chick runs off", async (p) => {
    const act = await watchAct(p), a = act.actors.cockerel, c = act.actors.chick;
    const start = a.find((s) => s.f === R.START), crow = a.find((s) => s.f === R.CROW), away = a.find((s) => s.f === R.AWAY);
    assert.ok(start && crow && away, "starts, crows, looks away");
    assert.equal(pecks(c), 3);
    assert.ok(c.filter((s) => s.f === C.PECK).every((s) => s.t < start.t), "it wakes after the pecks");
    const sky = c.find((s) => s.f === C.SKY);
    assert.ok(sky && sky.t > crow.t && sky.t < away.t, "sky between crowing and looking away");
    const x = a[0].x;
    assert.ok(c.every((s) => Math.abs(s.x - x) >= 20), "never inside the cockerel");
    assert.equal(Math.abs(a[a.length - 1].f), R.SLEEP, "head tucked again");
    assert.ok(Math.abs(c[c.length - 1].x - x) > (act.r - act.l) / 2 - 5, "the chick runs off");
    assert.ok([...a, ...c].every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the chick crows itself and the cockerel sleeps on", async (p) => {
    const act = await watchAct(p, { rare: true }), a = act.actors.cockerel, c = act.actors.chick;
    assert.ok(a.every((s) => s.f === R.SLEEP), "asleep throughout");
    assert.ok(c.some((s) => s.f === C.CROW), "the chick crows");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the chick runs off and the act is soon gone", async (p) => {
    const act = await watchAct(p, { stop: { ...DAWN, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
