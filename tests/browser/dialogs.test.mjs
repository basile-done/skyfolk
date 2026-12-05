// Dialogs: HA's events hide card-tied things and bring them back; a modal
// <dialog> (top layer) paints above both overlays. The mock's more-info
// works like HA 2026.11 (history entry, closed by history.back()).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, decodePng } from "./lib/browser.mjs";
import { XMAS, SOON, until, frames, capsSettled, santaOnCard } from "./lib/helpers.mjs";

const h = harness();
// Christmas for ten minutes: tests that wait for Santa's passes must not
// meet the end of the one-minute window on a slow machine.
const LONG_XMAS = { ...XMAS, breaks: true, play_minutes: 10 };

describe("dialogs", () => {
  h.test("show-dialog hides the caps until dialog-closed; then back at the right tops", async (p) => {
    await capsSettled(p);
    await p.evaluate(() => wb.dispatchEvent(new CustomEvent("show-dialog", { bubbles: true, composed: true, detail: {} })));
    await until(p, () => T.capOpacity() < 0.05, null, SOON);
    await p.waitForTimeout(1000);
    assert.ok(await p.evaluate(() => T.capOpacity() < 0.05), "still hidden while open");
    await p.evaluate(() => mock.closeDialog());
    await capsSettled(p);
  }, { mode: "inner", cfg: XMAS });

  h.test("tapping the strip opens the weather more-info: caps hidden; its close button brings them back", async (p) => {
    await capsSettled(p);
    await p.evaluate(() => wb.shadowRoot.querySelector("ha-card").click());
    assert.equal(await p.evaluate(() => mock.dialog() && mock.dialog().className), "more-info");
    await until(p, () => T.capOpacity() < 0.05, null, SOON);
    await p.evaluate(() => mock.dialog().querySelector(".close").click());
    await capsSettled(p);
  }, { mode: "window", cfg: XMAS });

  h.test("hass-more-info without an entity, or a history popstate, count as closed", async (p) => {
    await capsSettled(p);
    await p.evaluate(() => window.dispatchEvent(new CustomEvent("show-dialog", { detail: {} })));
    await until(p, () => T.capOpacity() < 0.05, null, SOON);
    await p.evaluate(() => wb.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: null } })));
    await capsSettled(p);
    await p.evaluate(() => window.dispatchEvent(new CustomEvent("show-dialog", { detail: {} })));
    await until(p, () => T.capOpacity() < 0.05, null, SOON);
    await p.evaluate(() => window.dispatchEvent(new PopStateEvent("popstate")));
    await capsSettled(p);
  }, { mode: "window", cfg: XMAS });

  h.test("a dialog opening ends Santa's pass; no new pass while it is open; he returns after it closes", async (p) => {
    await santaOnCard(p);
    await p.evaluate(() => wb.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: "weather.home" } })));
    await until(p, () => !T.santa(), null, SOON);
    const r = await p.evaluate(async () => {
      let seen = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 12000) { if (T.santa()) seen = true; await T.sleep(50); }
      return { seen, open: sfTest.DIALOG.open };
    });
    assert.deepEqual(r, { seen: false, open: true });
    await p.evaluate(() => mock.closeDialog());
    await santaOnCard(p);
  }, { mode: "window", cfg: LONG_XMAS, timeout: 120000 });

  h.test("a window stopped while the more-info dialog is open leaves no show listener; closing (history.back) brings the caps back", async (p) => {
    await santaOnCard(p);
    const before = await p.evaluate(() => __count_by("caps"));
    await p.evaluate(() => wb.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: "weather.home" } })));
    await until(p, () => sfTest.DIALOG.open && new URLSearchParams(location.search).has("more-info-entity-id"), null, SOON);
    const r = await p.evaluate(() => { sfTest.SHOW.stop(); return { run: __count_by("run"), stage: !!T.stage(), caps: __count_by("caps") }; });
    assert.deepEqual(r, { run: 0, stage: false, caps: before }, "only the caps' own listeners stay (they outlive the window)");
    await p.evaluate(() => history.back());
    await until(p, () => !mock.dialog() && !sfTest.DIALOG.open, null, SOON);
    await capsSettled(p);
  }, { mode: "inner", cfg: XMAS });

  h.test("a modal <dialog> in the top layer paints above the caps and Santa", async (p) => {
    await santaOnCard(p);
    await p.evaluate(() => { const d = document.createElement("dialog"); d.style.cssText = "width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#00ff00"; document.body.appendChild(d); d.showModal(); });
    await until(p, () => document.querySelector("dialog").matches(":modal"));
    await frames(p);
    // The overlays must be there for the whole screenshot. Santa walks off
    // between passes; when he left while the picture was taken, wait for his
    // next pass (the dialog stays open, it is not one of HA's) and take it again.
    const state = () => p.evaluate(() => ({ santa: !!T.santa(), caps: T.caps().length }));
    let img, before, after;
    for (let i = 0; ; i++) {
      before = await state();
      img = decodePng(await p.screenshot());
      after = await state();
      if ((before.santa && after.santa && before.caps > 0 && after.caps > 0) || i >= 4) break;
      await santaOnCard(p);
      await frames(p);
    }
    let other = 0;
    for (let y = 2; y < img.height - 2; y += 2) for (let x = 2; x < img.width - 2; x += 2) { const [r, g, b] = img.px(x, y); if (!(r < 10 && g > 245 && b < 10)) other++; }
    assert.ok(before.santa && after.santa && before.caps > 0 && after.caps > 0, `overlays present underneath (${JSON.stringify({ before, after })})`);
    assert.equal(other, 0, "only the dialog's green is visible");
  }, { mode: "window", viewport: { width: 800, height: 600 }, cfg: LONG_XMAS });
});
