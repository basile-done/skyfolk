// Without two usable cards: no caps, Santa strolls along the bottom edge
// (fixed to the screen, ignores scrolling), gifts fall out of the screen.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, LATER, until } from "./lib/helpers.mjs";

const h = harness();

describe("fallback without cards", () => {
  h.test("no cards (only the strip): no caps, Santa walks on the bottom edge, ignoring a scroll", async (p) => {
    await until(p, () => T.santa(), null, LATER);
    await p.waitForTimeout(500);
    const r = await p.evaluate(async () => {
      const s = T.santa(), b0 = Math.round(T.rect(s).b), x0 = T.rect(s).x;
      window.dispatchEvent(new Event("scroll"));
      await T.sleep(600);
      return { caps: T.caps().length, capsEl: !!T.capsEl(), b0, vh: innerHeight, same: T.santa() === s, moved: T.rect(s).x !== x0, halted: sfTest.SHOW.run.halted, tied: sfTest.SHOW.run.tied };
    });
    assert.equal(r.b0, r.vh, "feet on the bottom edge");
    assert.equal(r.caps, 0);
    assert.deepEqual([r.same, r.moved, r.tied], [true, true, false], "a scroll does not end the bottom walk");
  }, { mode: "window", cfg: XMAS, query: { tiles: "0" } });

  h.test("cards removed while running: next pass falls back, gifts fall off the screen and are removed", async (p) => {
    await p.evaluate(() => mock.removeTiles());
    await p.evaluate(() => { wb.setPreview({ condition: "sunny" }); wb.clearPreview(); });
    const r = await p.evaluate(async () => {
      await T.until(() => T.santa(), 15000);
      const bottom = Math.round(T.rect(T.santa()).b);
      await T.until(() => T.gifts().length, 30000);
      const n = T.gifts().length;
      await T.until(() => !T.gifts().length, 15000);
      return { bottom, vh: innerHeight, n, left: T.gifts().length };
    });
    assert.equal(r.bottom, r.vh);
    assert.ok(r.n >= 1, "gifts dropped");
    assert.equal(r.left, 0, "fallen gifts are removed");
  }, { mode: "window", cfg: XMAS, timeout: 60000 });
});
