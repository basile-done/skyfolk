// The bee garden on the mock dashboard: the bell, the daisy and the red
// flower in that order; the rare ending; the weather turning. Scrolling,
// dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = { ...only("bee-garden"), preview: FINE };
const B = { BOW: 3, IN: 4, FRONT: 6, SLEEP: 7 };
const near = (a, b, px = 8) => Math.abs(a - b) <= px;

describe("bee-garden", () => {
  h.test("head first into the bell, down with the daisy, once round in the red flower and a nap", async (p) => {
    const act = await watchAct(p), { bee, bell, daisy, cup, bloom } = act.actors;
    const stuck = bee.find((s) => s.f === B.IN), low = daisy.find((s) => s.f === 3), turn = bee.find((s) => s.f === B.FRONT), shut = cup.find((s) => s.f === 3);
    assert.ok(stuck && low && turn && shut, "all four happen");
    assert.ok(stuck.t < low.t && low.t < turn.t && turn.t < shut.t, "in that order");
    assert.ok(near(stuck.x, bell[0].x), "in the bell");
    const hat = bloom.find((s) => s.f === 1 && s.t > stuck.t);
    assert.ok(hat && hat.t < low.t, "the bell is worn as a hat");
    assert.ok(bell.some((s) => s.f === 0 && s.t > hat.t), "and put back");
    assert.ok(daisy.some((s) => s.f === 0 && s.t > low.t), "the daisy springs up");
    assert.ok(near(turn.x, cup[cup.length - 1].x), "turns round in the red flower");
    assert.ok(bee.some((s) => s.f === B.SLEEP && s.t < shut.t), "asleep as it closes");
    assert.ok(cup.some((s) => s.f === 0 && s.t > shut.t), "it opens again");
    assert.ok(act.marks >= 2, "a z rises");
    const last = bee[bee.length - 1];
    assert.ok(last.x > act.r || last.x < act.l, "flown off");
    assert.ok(Math.min(...bee.map((s) => s.b)) > act.y - 55, "stays low");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while another bee sleeps in the red flower, and the first one bows and leaves", async (p) => {
    const act = await watchAct(p, { rare: true }), { bee, bee2, cup } = act.actors;
    const out = bee2.find((s) => s.up > 16 && near(s.x, cup[cup.length - 1].x)), bow = bee.findLast((s) => s.f === B.BOW), shut = cup.find((s) => s.f === 3);
    assert.ok(out && bow && shut, "it looks out, the first one bows, the flower closes");
    assert.ok(out.t < bow.t && bow.t < shut.t, "in that order");
    assert.ok(!bee.some((s) => s.f === B.FRONT), "the first bee does not get in");
    assert.ok(cup.every((s) => s.t < shut.t || s.f === 3), "the flower stays shut");
    assert.ok(act.marks >= 1, "a z rises");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the bee flies off and the flowers sink", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after: 5000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
    for (const n of ["bell", "daisy", "cup"]) assert.ok(act.actors[n].at(-1).up < 6, `${n} sank`);
  }, { mode: "window", cfg, timeout: 90000 });
});
