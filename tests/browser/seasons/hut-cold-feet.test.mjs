// The hut with cold feet on the mock dashboard: it tiptoes in, hops on
// its cold feet, rubs them, turns, sits and darkens; the egg; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const COLD = { date: "2026-07-01", condition: "fog", phase: "dusk", temperature: -5 };
const cfg = { ...only("hut-cold-feet"), preview: COLD };
const F = { RAKE: 5, REAR: 7, SAT: 9, DARK: 12, FRONT_UP: 16, BACK_UP: 17, RUB: 18, NUMB: 20 };

describe("hut-cold-feet", () => {
  h.test("it walks in, hops from foot to foot, rubs its cold feet, scrapes, turns round three times, sits down and goes dark where it sat", async (p) => {
    const act = await watchAct(p), g = act.actors.hut;
    const seq = g.map((s) => s.f).filter((v, i, l) => v !== l[i - 1]);
    const first = (f) => seq.indexOf(f);
    assert.equal(seq.filter((f) => f === F.FRONT_UP || f === F.BACK_UP).length, 4, "four hops");
    assert.ok(first(F.FRONT_UP) > 0 && first(F.BACK_UP) < first(F.RUB) && first(F.RUB) < first(F.RAKE), "cold feet first");
    assert.ok(first(F.REAR) < first(F.NUMB) && first(F.NUMB) < first(F.SAT), "its feet warm up under it");
    assert.ok(first(F.RAKE) > 0 && first(F.RAKE) < first(F.REAR) && first(F.REAR) < first(F.SAT) && first(F.SAT) < first(F.DARK), seq.join(" "));
    assert.equal(seq.filter((f) => f === F.REAR).length, 3, "three times round");
    const sat = g.filter((s) => s.f >= F.SAT && s.f <= F.DARK);
    assert.ok(sat.every((s) => Math.abs(s.x - sat[0].x) < 3), "it stays where it sat");
    assert.ok(!act.actors.egg, "no egg");
    assert.ok(g.every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while there is an egg under it, and it sits down on it again", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.hut, egg = act.actors.egg;
    assert.ok(egg && egg.length, "the egg");
    const sat = g.filter((s) => s.f === F.DARK);
    assert.ok(Math.abs(sat[sat.length - 1].x - egg[0].x) < 4, "back on the egg");
    assert.ok(g.some((s) => Math.abs(s.x - egg[0].x) > 36), "it stepped aside");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...COLD, condition: "sunny" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
