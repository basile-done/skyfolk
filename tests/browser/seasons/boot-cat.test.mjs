// The cat in too much boot on the mock dashboard: it strides in, leaves a
// boot behind, hops back for it and strides out; the rare ending; the weather
// turning. Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const WET = { date: "2026-07-01", condition: "rainy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("boot-cat"), preview: WET };
const F = { ONE: 8, BACK: 9, VIEW: 10, CHIN: 11, STAMP: 12, TIP: 14, CARRY: 16 };

describe("boot-cat", () => {
  h.test("one boot stays behind; it looks back, puts its chin up, hops back, stamps and strides out", async (p) => {
    const act = await watchAct(p), cat = act.actors.cat, boot = act.actors.boots;
    const at = (f) => cat.findIndex((s) => s.f === f);
    assert.ok(at(F.ONE) >= 0 && at(F.BACK) > at(F.ONE) && at(F.VIEW) > at(F.BACK) && at(F.CHIN) > at(F.VIEW) && at(F.STAMP) > at(F.CHIN), "in that order");
    const stopped = cat[at(F.BACK)], way = Math.sign(cat[cat.length - 1].x - cat[0].x);
    assert.ok((stopped.x - boot[0].x) * way > 24, `the cat went on: ${Math.round((stopped.x - boot[0].x) * way)} px`);
    assert.ok(boot.every((s) => Math.abs(s.x - boot[0].x) < 1), "the boot stays where it stuck");
    assert.ok(Math.abs(cat[at(F.STAMP)].x - boot[0].x) < 2, "it stamps where the boot was");
    assert.ok(boot[boot.length - 1].t < cat[at(F.STAMP)].t + 100, "the boot is on its foot again");
    assert.ok(Math.abs(cat[cat.length - 1].x - cat[0].x) > act.r - act.l - 10, "in at one end, out at the other");
    assert.ok(!act.actors.runner, "no chase");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the boots walk by alone, and the cat runs after them", async (p) => {
    const act = await watchAct(p, { rare: true }), boot = act.actors.boots, cat = act.actors.runner;
    assert.ok(!act.actors.cat, "nobody in the boots");
    const way = Math.sign(boot[boot.length - 1].x - boot[0].x);
    assert.ok(Math.abs(boot[boot.length - 1].x - boot[0].x) > act.r - act.l - 10, "the boots cross");
    assert.ok(cat.length, "the cat comes after");
    for (const c of cat) { const b = boot.find((s) => s.t === c.t); if (b && b.x > act.l && b.x < act.r) assert.ok((b.x - c.x) * way > 20, `behind them at ${c.t}`); }
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: out of the boots, the water tipped out, off with both", async (p) => {
    const act = await watchAct(p, { stop: { ...WET, condition: "sunny" } }), cat = act.actors.cat;
    const at = (f) => cat.findIndex((s) => s.f === f);
    assert.ok(at(F.TIP) >= 0 && at(F.CARRY) > at(F.TIP), "tips, then carries");
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
