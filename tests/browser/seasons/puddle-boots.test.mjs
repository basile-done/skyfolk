// The puddle jumper on the mock dashboard: two splashes and a very deep tiny
// puddle; the frog of the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const RAIN = { date: "2026-07-01", condition: "rainy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("puddle-boots"), preview: RAIN };
const F = { BOW: 9, TOE: 12, EMPTY: 14 };

describe("puddle-boots", () => {
  h.test("it jumps in twice, sinks up to the hood, climbs out, empties a boot and runs out", async (p) => {
    const act = await watchAct(p), c = act.actors.child;
    const deep = c.filter((s) => s.b > act.y + 8);
    assert.ok(deep.length > 10, "a while in the tiny puddle");
    const boot = c.findIndex((s) => s.f === F.EMPTY);
    assert.ok(boot > c.indexOf(deep[deep.length - 1]), "the boot comes after");
    const before = c.slice(0, c.indexOf(deep[0]));
    let jumps = 0;
    for (let i = 1; i < before.length; i++) if (before[i].b < act.y - 10 && before[i - 1].b >= act.y - 10) jumps++;
    assert.equal(jumps >= 2, true, `${jumps} jumps first`);
    assert.ok(!act.actors.frog, "no frog");
    assert.ok(Math.abs(c[c.length - 1].x - c[0].x) > act.r - act.l - 10, "in at one end, out at the other");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a frog lives there: the child wakes it, bows and tiptoes past", async (p) => {
    const act = await watchAct(p, { rare: true }), c = act.actors.child, frog = act.actors.frog;
    assert.ok(frog, "the frog");
    assert.ok(frog[0].f === 0, "asleep");
    assert.ok(frog.some((s) => s.f === 1), "woken");
    const bow = c.findIndex((s) => s.f === F.BOW), toes = c.filter((s, i) => i > bow && (s.f === F.TOE || s.f === F.TOE + 1));
    assert.ok(bow > 0 && toes.length > 10, "bows, then tiptoes");
    const nod = frog.find((s) => s.f === 3);
    assert.ok(nod && nod.t > c[bow].t && nod.t < toes[0].t, "the frog nods in between");
    assert.ok(toes.every((s) => Math.abs(s.b - act.y) < 5), "on the edge all the way");
    assert.ok(Math.abs(toes[toes.length - 1].x - toes[0].x) > 55, "past the frog");
    assert.ok(c.every((s) => s.b < act.y + 8), "never sinks in");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it waves and is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...RAIN, condition: "sunny" }, after: 2500 });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
