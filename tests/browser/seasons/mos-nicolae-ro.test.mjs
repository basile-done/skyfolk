// Moș Nicolae's story on the mock dashboard: the boots (a card decoration
// whose pairs go plain → polished → full → full with the twig), the child in
// the lead-up and the afterglow, Moș Nicolae filling the boots at night and
// leaving far away by day. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only, LATER } from "../lib/helpers.mjs";

const h = harness();
const ID = "mos-nicolae-ro";
// The pairs of boots now: their frame (0 plain, 1 polished, 2 full, 3 twig) and whether they stand on a card top.
const boots = (p) => p.evaluate(() => T.decor("boots").map((b) => {
  const win = b.firstChild, img = win.querySelector("img"), r = __rect(b), w = __rect(win), x = w.left + w.width / 2;
  const frame = Math.round(-parseFloat(/translateX\((-?[\d.]+)px\)/.exec(img.style.transform)[1]) / parseFloat(win.style.width));
  return { frame, onCard: T.cards().some((c) => r.bottom >= c.t && r.bottom <= c.t + 6 && x >= c.l && x <= c.r) };
}));
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase } });

describe("mos-nicolae-ro", () => {
  h.test("the day at night, in snow: he walks the cards with staff and lantern and fills the boots he passes", async (p) => {
    await until(p, () => T.decor("boots").length >= 2, null, 12000);
    const start = await boots(p);
    assert.ok(start.length >= 2 && start.every((b) => b.frame === 1 && b.onCard), `empty polished pairs on card tops: ${JSON.stringify(start)}`);
    await until(p, (s) => document.querySelector(s), actor("nicolae"), 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase, c.family]; }), ["day", "night", "snow"]);
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + " .glow"), actor("nicolae")), "the lantern glows");
    await until(p, () => T.decor("boots").some((b) => /translateX\(-(5[0-9]|[6-9][0-9])/.test(b.querySelector("img").style.transform)), null, 60000);
    const now = await boots(p);
    assert.ok(now.some((b) => b.frame >= 2), "a pair is full");
    assert.ok(now.filter((b) => b.frame === 3).length <= 1, "at most one twig so far in a single pass");
  }, { mode: "window", cfg: cfg("day", "snowy", "night"), timeout: 120000 });

  h.test("the day by day: every pair full (one with the twig), the child finds them, he leaves far away", async (p) => {
    await until(p, () => T.decor("boots").length >= 2, null, 12000);
    const b = await boots(p);
    assert.ok(b.every((x) => x.frame >= 2), "all full");
    assert.equal(b.filter((x) => x.frame === 3).length, 1, "exactly one twig");
    await until(p, (s) => document.querySelector(s), actor("child"), 15000);
    await until(p, (s) => document.querySelector(s), actor("nicolae-far"), 40000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("nicolae-far")), true, "fixed to the screen");
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 90000 });

  h.test("lead-up, 4 Dec: two polished pairs; the child walks past; under an umbrella in rain", async (p) => {
    await until(p, () => T.decor("boots").length >= 2, null, 12000);
    const b = await boots(p);
    assert.equal(b.length, 2);
    assert.ok(b.every((x) => x.frame === 0), "plain until the child has polished them");
    await until(p, (s) => document.querySelector(s), actor("child"), 15000);
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="umbrella"]'), actor("child")));
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 2]);
    for (let n = 0; n < 80 && !(await boots(p)).every((x) => x.frame === 1); n++) await p.waitForTimeout(500);
    assert.ok((await boots(p)).every((x) => x.frame === 1), "polished after the child has passed, and shiny from then on");
  }, { mode: "window", cfg: cfg("lead", "rainy", "afternoon"), timeout: 60000 });

  h.test("lead-up, 4 Dec: the child drops in beside a pair still to polish and polishes it, with gold sparkles (they read on a white card)", async (p) => {
    await until(p, () => T.decor("boots").length >= 2, null, 12000);
    // Over at most two passes (the second enters from the other side): a pair
    // polished, with gold sparkles. Each pass watched until the child has gone.
    let gold = false, b = [];
    for (let n = 0; n < 2 && !b.some((x) => x.frame === 1); n++) {
      await until(p, (s) => document.querySelector(s), actor("child"), LATER);
      gold = (await p.evaluate(async ([s, ms]) => {
        let gold = false;
        const t0 = performance.now();
        while (document.querySelector(s) && performance.now() - t0 < ms) {
          gold = gold || [...document.querySelectorAll('#skyfolk-decor [data-sf-decor="boots"] .pt')].some((e) => /242, 196, 67/.test(e.style.background));
          await new Promise((r) => requestAnimationFrame(r));
        }
        return gold;
      }, [actor("child"), LATER])) || gold;
      b = await boots(p);
    }
    assert.ok(b.some((x) => x.frame === 1), `a pair polished within two passes: ${JSON.stringify(b)}`);
    assert.ok(gold, "gold sparkles as it shines");
  }, { mode: "window", cfg: cfg("lead", "cloudy", "morning"), timeout: 120000 });

  h.test("lead-up, the eve at dusk: four pairs stand ready; the child peeks from the screen's edge, then tiptoes", async (p) => {
    await until(p, () => T.decor("boots").length >= 4, null, 12000);
    await until(p, (s) => document.querySelector(s), actor("child-peek"), 15000);
    await until(p, (s) => document.querySelector(s), actor("child"), 20000);
  }, { mode: "window", cfg: cfg("lead:1", "cloudy", "dusk"), timeout: 60000 });

  h.test("afterglow, 7 Dec: shiny boots, wrappers and the child eating an orange on a card", async (p) => {
    await until(p, () => T.decor("child-orange").length && T.decor("wrappers").length, null, 12000);
    const b = await boots(p);
    assert.ok(b.length === 2 && b.every((x) => x.frame === 1), "still shiny");
    assert.ok(await p.evaluate(() => T.decor("child-orange")[0].querySelector("img").getAnimations().length > 0), "munching");
  }, { mode: "window", cfg: cfg("after", "sunny", "afternoon"), timeout: 60000 });

  h.test("afterglow, 8 Dec: only the twig is left on a card corner; the child strolls past", async (p) => {
    await until(p, () => T.decor("twig").length, null, 12000);
    assert.equal(await p.evaluate(() => T.decor("boots").length), 0);
    await until(p, (s) => document.querySelector(s), actor("child"), 15000);
  }, { mode: "window", cfg: cfg("after:1", "snowy", "morning"), timeout: 60000 });

  h.test("on its real dates (5 Dec is the eve)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), [ID, "lead", 1, 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-05" } } });
});
