// The learner carpet on the mock dashboard: two tries and the tidying between
// them; the rare doormat; the weather turning. Scrolling, dialogs and
// teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "clear-night", phase: "dusk", temperature: 18 };
const cfg = { ...only("learner-carpet"), preview: FINE };
const F = { FLAT: 0, TAIL: 7, ROLL: 8, STAND: 12, COMB: 26, SHAKE: 13, SPIN: 18, CRASH: 33 };
const gone = (act, s) => s.x > act.r - 8 || s.x < act.l + 8;

describe("learner-carpet", () => {
  h.test("it unrolls, flies a little, lands on its front, tidies up, and flies further and higher out at the far end", async (p) => {
    const act = await watchAct(p), c = act.actors.carpet;
    const i = (f) => c.findIndex((s) => s.f === f);
    assert.equal(c[0].f, F.ROLL, "rolled up first");
    assert.ok(i(F.FLAT) > 0 && i(F.TAIL) > i(F.FLAT) && i(F.CRASH) > i(F.TAIL) && i(F.COMB) > i(F.CRASH) && i(F.STAND) > i(F.COMB) && i(F.SHAKE) > i(F.STAND), "in order");
    const ground = c[0].b, high = (list) => ground - Math.min(...list.map((s) => s.b));
    const one = c.slice(0, i(F.STAND)), two = c.slice(i(F.SHAKE));
    assert.ok(high(one) >= 12 && high(two) > high(one) + 8, `${high(one)} then ${high(two)} px`);
    assert.ok(Math.abs(c[c.length - 1].x - c[0].x) > Math.abs(c[i(F.STAND)].x - c[0].x) * 1.5, "further");
    assert.ok(gone(act, c[c.length - 1]), "out at the end");
    assert.ok(!act.actors.doormat, "no doormat");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while it meets a doormat, stops beside it, and they hop off together", async (p) => {
    const act = await watchAct(p, { rare: true }), c = act.actors.carpet, m = act.actors.doormat;
    assert.ok(m, "the doormat");
    assert.ok(Math.min(...m.map((s) => s.b)) < m[0].b - 5, "it hops");
    const lm = m[m.length - 1], lc = c[c.length - 1];
    assert.ok(gone(act, lm) && gone(act, lc), `both gone: ${lc.x} ${lm.x}`);
    assert.ok(Math.abs(lm.x - lc.x) < 80, "side by side");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it rolls itself up and rolls off", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } }), c = act.actors.carpet;
    assert.ok(c.slice(-4).some((s) => s.f >= F.SPIN && s.f < F.COMB), "rolled");
    assert.ok(act.left < 7000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
