// The very small turnip on the mock dashboard: they pull one after another,
// it gives and they fall; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DULL = { date: "2026-03-10", condition: "cloudy", phase: "afternoon", temperature: 9 };
const cfg = { ...only("small-turnip"), preview: DULL };
const GRIP = 4, FALL = 6, LOOK = 8, OUT = 2;

describe("small-turnip", () => {
  h.test("dog, cat and mouse pull one after another, a turnip comes out, they fall, look and carry it off", async (p) => {
    const act = await watchAct(p, { timeout: 120000 }), { tuft, dog, cat, mouse } = act.actors;
    const first = (g, f) => g.find((s) => s.f === f);
    assert.ok(tuft[0].t < dog[0].t && dog[0].t < cat[0].t && cat[0].t < mouse[0].t, "leaves, dog, cat, mouse");
    assert.ok(first(dog, GRIP).t < cat[0].t && first(cat, GRIP).t < mouse[0].t, "each takes hold before the next comes");
    const out = first(tuft, OUT), falls = [dog, cat, mouse].map((g) => first(g, FALL));
    assert.ok(out && falls.every(Boolean), "it gives and all three fall");
    assert.ok(falls.every((s) => Math.abs(s.t - out.t) < 600), "at once");
    const d = Math.sign(tuft[0].x - dog[0].x);
    assert.ok((falls[0].x - falls[1].x) * d > 0 && (falls[1].x - falls[2].x) * d > 0, "in a row");
    assert.ok(first(mouse, LOOK).t > out.t, "the mouse looks at us");
    const carried = tuft.filter((s) => s.t > first(mouse, LOOK).t + 2000);
    for (const s of carried) {
      const g = dog.find((q) => q.t === s.t);
      if (g) assert.ok(Math.abs(s.x - g.x) < 45, `the turnip stays with the dog: ${s.x - g.x} px`);
    }
    assert.ok((dog[dog.length - 1].x - dog[0].x) * d > act.r - act.l - 40, "out at the far end");
    assert.ok([dog, cat, mouse].every((g) => g.every((s) => s.b <= act.y + 3)), "never below the edge");
  }, { mode: "window", cfg, timeout: 150000 });

  h.test("once in a while the turnip pulls back, and they give up", async (p) => {
    const act = await watchAct(p, { rare: true, timeout: 120000 }), { tuft, dog, mouse } = act.actors;
    assert.ok(!tuft.some((s) => s.f === OUT), "it stays in");
    assert.ok(!dog.some((s) => s.f === FALL), "nobody falls");
    assert.ok(mouse.length, "all three came");
    assert.ok(tuft.some((s) => s.b > act.y + 10 && dog.some((q) => q.t === s.t && q.f === GRIP)), "it goes half into the card while they hold on");
    const d = Math.sign(tuft[0].x - dog[0].x);
    assert.ok((dog[dog.length - 1].x - dog[0].x) * d < 40, "back the way they came");
  }, { mode: "window", cfg, timeout: 150000 });

  h.test("the weather turns: they let go and are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...DULL, condition: "rainy" }, after: 6000 });
    assert.ok(!act.actors.tuft.some((s) => s.f === OUT), "the turnip stays in");
    assert.ok(act.left < 8000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 120000 });
});
