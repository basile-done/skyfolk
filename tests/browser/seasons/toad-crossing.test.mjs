// The toad crossing on the mock dashboard: the beetle waits, four toads hop
// over, the sign turns green; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const WET = { date: "2026-07-01", condition: "rainy", phase: "dusk", temperature: 18 };
const cfg = { ...only("toad-crossing"), preview: WET };
const RED = 2, GREEN = 4, SALUTE = 7, COVER = 4;
const TOADS = ["toad1", "toad2", "carrier", "straggler"];

describe("toad-crossing", () => {
  h.test("the beetle waits while the toads hop over in turn, the sign turns green, it runs through and the snail leaves last", async (p) => {
    const act = await watchAct(p), { snail, beetle, ...toads } = act.actors;
    for (const n of TOADS) assert.ok(toads[n], n);
    const inside = (g) => g.find((s) => s.x > act.l && s.x < act.r);
    const starts = TOADS.map((n) => inside(toads[n]).t);
    assert.deepEqual(starts, [...starts].sort((a, b) => a - b), "one after the other");
    const red = snail.find((s) => s.f === RED), green = snail.find((s) => s.f === GREEN), salute = snail.find((s) => s.f === SALUTE);
    assert.ok(red && green && salute && red.t < green.t && green.t < salute.t, "red, green, salute");
    assert.ok(inside(beetle).t > red.t, "the beetle comes to a red sign");
    const mid = red.x, way = Math.sign(beetle[0].x - mid); // the beetle's side of the snail
    assert.equal(Math.sign(toads.toad1[0].x - mid), -way, "the toads come from the other side");
    assert.ok(beetle.filter((s) => s.t < green.t && s.x > act.l && s.x < act.r).every((s) => Math.sign(s.x - mid) === way), "it stays on its side until green");
    for (const n of TOADS) {
      const over = toads[n].find((s) => Math.sign(s.x - mid) === way);
      assert.ok(over.t < green.t, `${n} is past before green`);
      assert.ok(toads[n].filter((s) => Math.abs(s.x - mid) < 24).every((s) => s.b < act.y - 24), `${n} clears the snail`);
    }
    const covered = beetle.find((s) => s.f === COVER);
    assert.ok(covered && covered.t > starts[3] && covered.t < green.t, "it covers its eyes at the straggler");
    assert.equal(Math.sign(beetle[beetle.length - 1].x - mid), -way, "the beetle runs through");
    const seenLast = (g) => g.findLast((s) => s.x > act.l && s.x < act.r).t;
    assert.ok(seenLast(snail) > seenLast(beetle), "the snail is last");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("once in a while the last toad goes all the way back and comes again", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.straggler;
    const mid = act.actors.snail.find((s) => s.f === RED).x, way = Math.sign(act.actors.beetle[0].x - mid);
    const along = g.map((s) => -way * (s.x - mid)); // > 0: still before the snail
    const inAt = g.findIndex((s) => s.x > act.l && s.x < act.r);
    const outAt = g.findIndex((s, i) => i > inAt && (s.x < act.l || s.x > act.r));
    assert.ok(outAt > 0 && along[outAt] > 0, "back out the way it came");
    assert.ok(along.slice(outAt).some((v) => v < 0), "and across after all");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("the weather turns in the middle: they are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...WET, condition: "sunny" }, after: 6000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 120000 });
});
