// The brave little dog on the mock dashboard: barks, hides, the big dog is
// found, the blanket goes back; the rare mouse; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const STORM = { date: "2026-07-01", condition: "lightning", phase: "afternoon", temperature: 18 };
const cfg = { ...only("storm-dog"), preview: STORM };
const B = { DRAPE: 3, PULL: 4, GO: 5, DARK: 7 }, D = { BARK: 4, LICK: 7, SIT: 8, WAG: 9 };

describe("storm-dog", () => {
  h.test("it barks twice, hides, two eyes in the dark, the blanket rises, a lick on the paw and an eye looks out, the blanket goes back, it stands guard and the heap walks off", async (p) => {
    const act = await watchAct(p), dog = act.actors["little-dog"], rug = act.actors.blanket;
    assert.ok(!act.actors.mouse, "no mouse this time");
    const barks = dog.filter((s, i) => s.f === D.BARK && dog[i - 1].f !== D.BARK);
    assert.equal(barks.length, 2, "barks twice");
    const when = (list, f) => { const s = list.find((q) => q.f === f); assert.ok(s, `frame ${f}`); return s.t; };
    const order = [when(dog, D.BARK), when(dog, D.WAG), when(rug, B.DARK), when(rug, B.DRAPE), when(dog, D.LICK), when(act.actors["big-dog"], 1), when(rug, B.PULL), when(dog, D.SIT), when(rug, B.GO)];
    assert.deepEqual(order, [...order].sort((a, b) => a - b));
    const risen = rug.find((s) => s.f === 2).t, near = dog.filter((s) => s.t <= risen).pop();
    assert.ok(Math.abs(near.x - act.actors["big-dog"].at(-1).x) > 40, "backed out before the blanket rises");
    const last = rug[rug.length - 1];
    assert.ok(last.x > act.r - 20 || last.x < act.l + 20, "off at an end");
    assert.ok(rug.every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a mouse is let in, and takes a corner", async (p) => {
    const act = await watchAct(p, { rare: true }), mouse = act.actors.mouse;
    assert.ok(mouse.some((s) => s.f === 2), "bedded down");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the storm passes: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...STORM, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
    assert.ok(act.actors.blanket.some((s) => s.f >= B.GO), "the heap walks off");
  }, { mode: "window", cfg, timeout: 90000 });
});
