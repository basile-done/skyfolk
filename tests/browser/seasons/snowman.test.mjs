// The snowman moment on the mock dashboard (which snows): built step by step
// on a card top with snow caps on; a second one on another card when the
// window is long enough; it melts when the snow stops (and the window ends)
// or when the window ends. Scrolling, dialogs and teardown: the conformance
// suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, capsSettled, only, rhythm } from "../lib/helpers.mjs";

const h = harness();
const PLAIN = { ...only("snowman"), preview: { date: "2026-11-29" } }; // no holiday (the others switched off)
// The snowmen now: { bottom, card top below it?, frame (build step) }
const men = (p) => p.evaluate(() => T.decor("snowman").map((b) => {
  const r = __rect(b), img = b.querySelector("img"), x = r.left + r.width / 2;
  const card = T.cards().find((c) => Math.abs(c.t + 2 - r.bottom) < 1.5 && x >= c.l && x <= c.r);
  return { b: r.bottom, card: card ? `${Math.round(card.l)},${Math.round(card.t)}` : null, step: Math.round(-parseFloat(/translateX\((-?[\d.]+)px\)/.exec(img.style.transform)[1]) / r.width) };
}));

describe("snowman", () => {
  h.test("in snow on a plain date: built step by step (8 steps) on a card top, with snow caps; a second snowman on another card", async (p) => {
    await capsSettled(p, 10000);
    await until(p, () => T.decor("snowman").length, null, 10000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.pick.id), "snowman");
    const steps = new Set();
    for (let i = 0; i < 80 && steps.size < 8; i++) { const m = await men(p); if (m[0]) steps.add(m[0].step); await p.waitForTimeout(200); }
    assert.deepEqual([...steps].sort(), [0, 1, 2, 3, 4, 5, 6, 7], "all eight steps seen");
    const first = (await men(p))[0];
    assert.ok(first.card, "standing on a card top (2 px into the snow)");
    await until(p, () => T.decor("snowman").length === 2, null, 15000);
    const two = await men(p);
    assert.ok(two.every((m) => m.card), "both on card tops");
    assert.notEqual(two[0].card, two[1].card, "on two different cards");
  }, { mode: "window", cfg: PLAIN, timeout: 90000 });

  h.test("the snow stops: the snowmen melt at once, the window ends, the caps go", async (p) => {
    await until(p, () => T.decor("snowman").length, null, 10000);
    await p.waitForTimeout(3000);
    await p.evaluate(() => wb.setPreview({ date: "2026-11-29", condition: "cloudy" }));
    const r = await p.evaluate(async () => {
      const t0 = performance.now(), melting = T.decor("snowman")[0].getAnimations().length > 0;
      await T.until(() => !T.decor("snowman").length, 4000);
      const gone = performance.now() - t0;
      await T.until(() => !T.stage(), 8000);
      return { melting, gone, stage: !!T.stage(), caps: !!T.capsEl(), run: __count_by("run") };
    });
    assert.ok(r.melting, "a melt animation plays");
    assert.ok(r.gone < 2500, `gone ${Math.round(r.gone)} ms after the snow stopped`);
    assert.deepEqual({ stage: r.stage, caps: r.caps, run: r.run }, { stage: false, caps: false, run: 0 });
  }, { mode: "window", cfg: PLAIN, timeout: 60000 });

  h.test("the window ends: the snowman melts, then nothing of it is left (the caps stay while it snows)", async (p) => {
    await until(p, () => T.decor("snowman").length, null, 10000);
    const r = await p.evaluate(async () => {
      await T.until(() => T.decor("snowman").length && T.decor("snowman")[0].getAnimations().some((a) => a.effect.getKeyframes().some((k) => /0\.2\)/.test(k.transform || ""))), 40000, 50);
      const melting = !!T.decor("snowman").length;
      await T.until(() => !T.stage(), 5000);
      return { melting, men: T.decor("snowman").length, stage: !!T.stage(), caps: !!T.capsEl(), run: __count_by("run") };
    });
    assert.deepEqual(r, { melting: true, men: 0, stage: false, caps: true, run: 0 });
  }, { mode: "window", cfg: { ...PLAIN, ...rhythm(0.25) }, timeout: 90000 });

  h.test("not while a holiday is on: on 25 Dec in snow Christmas plays", async (p) => {
    await until(p, () => T.stage(), null, 8000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.pick.id), "craciun-ro");
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => T.decor("snowman").length), 0);
  }, { mode: "window", cfg: { ...only("snowman", "craciun-ro"), preview: { date: "2026-12-25" } } });
});
