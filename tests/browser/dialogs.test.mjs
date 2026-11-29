// Dialogs: HA's events hide card-tied things and bring them back; a modal
// <dialog> (top layer) paints above both overlays. The mock's more-info
// works like HA 2026.11 (history entry, closed by history.back()).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, decodePng } from "./lib/browser.mjs";
import { XMAS, until, capsSettled, santaOnCard } from "./lib/helpers.mjs";

const h = harness();

describe("dialogs", () => {
  h.test("show-dialog hides the caps until dialog-closed; then back at the right tops", async (p) => {
    await capsSettled(p);
    await p.evaluate(() => wb.dispatchEvent(new CustomEvent("show-dialog", { bubbles: true, composed: true, detail: {} })));
    await until(p, () => T.capOpacity() < 0.05, null, 1000);
    await p.waitForTimeout(1000);
    assert.ok(await p.evaluate(() => T.capOpacity() < 0.05), "still hidden while open");
    await p.evaluate(() => mock.closeDialog());
    await capsSettled(p, 2000);
  }, { mode: "inner", cfg: XMAS });

  h.test("tapping the strip opens the weather more-info: caps hidden; its close button brings them back", async (p) => {
    await capsSettled(p);
    await p.evaluate(() => wb.shadowRoot.querySelector("ha-card").click());
    assert.equal(await p.evaluate(() => mock.dialog() && mock.dialog().className), "more-info");
    await until(p, () => T.capOpacity() < 0.05, null, 1000);
    await p.evaluate(() => mock.dialog().querySelector(".close").click());
    await capsSettled(p, 2000);
  }, { mode: "window", cfg: XMAS });

  h.test("hass-more-info without an entity, or a history popstate, count as closed", async (p) => {
    await capsSettled(p);
    await p.evaluate(() => window.dispatchEvent(new CustomEvent("show-dialog", { detail: {} })));
    await until(p, () => T.capOpacity() < 0.05, null, 1000);
    await p.evaluate(() => wb.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: null } })));
    await capsSettled(p, 2000);
    await p.evaluate(() => window.dispatchEvent(new CustomEvent("show-dialog", { detail: {} })));
    await until(p, () => T.capOpacity() < 0.05, null, 1000);
    await p.evaluate(() => window.dispatchEvent(new PopStateEvent("popstate")));
    await capsSettled(p, 2000);
  }, { mode: "window", cfg: XMAS });

  h.test("a dialog opening ends Santa's pass; no new pass while it is open; he returns after it closes", async (p) => {
    await santaOnCard(p);
    await p.evaluate(() => wb.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: "weather.home" } })));
    await until(p, () => !T.santa(), null, 1000);
    const r = await p.evaluate(async () => {
      let seen = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 12000) { if (T.santa()) seen = true; await T.sleep(50); }
      return { seen, open: sfTest.DIALOG.open };
    });
    assert.deepEqual(r, { seen: false, open: true });
    await p.evaluate(() => mock.closeDialog());
    await santaOnCard(p, 25000);
  }, { mode: "window", cfg: XMAS, timeout: 90000 });

  h.test("a window stopped while the more-info dialog is open leaves no show listener; closing (history.back) brings the caps back", async (p) => {
    await santaOnCard(p);
    const before = await p.evaluate(() => __count_by("caps"));
    await p.evaluate(() => wb.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: "weather.home" } })));
    await until(p, () => sfTest.DIALOG.open && new URLSearchParams(location.search).has("more-info-entity-id"), null, 2000);
    const r = await p.evaluate(() => { sfTest.SHOW.stop(); return { run: __count_by("run"), stage: !!T.stage(), caps: __count_by("caps") }; });
    assert.deepEqual(r, { run: 0, stage: false, caps: before }, "only the caps' own listeners stay (they outlive the window)");
    await p.evaluate(() => history.back());
    await until(p, () => !mock.dialog() && !sfTest.DIALOG.open, null, 3000);
    await capsSettled(p, 3000);
  }, { mode: "inner", cfg: XMAS });

  h.test("a modal <dialog> in the top layer paints above the caps and Santa", async (p) => {
    await santaOnCard(p);
    await p.evaluate(() => { const d = document.createElement("dialog"); d.style.cssText = "width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#00ff00"; document.body.appendChild(d); d.showModal(); });
    await p.waitForTimeout(100);
    const state = await p.evaluate(() => ({ santa: !!T.santa(), caps: T.caps().length }));
    const img = decodePng(await p.screenshot());
    let other = 0;
    for (let y = 2; y < img.height - 2; y += 2) for (let x = 2; x < img.width - 2; x += 2) { const [r, g, b] = img.px(x, y); if (!(r < 10 && g > 245 && b < 10)) other++; }
    assert.ok(state.santa && state.caps > 0, "overlays present underneath");
    assert.equal(other, 0, "only the dialog's green is visible");
  }, { mode: "window", viewport: { width: 800, height: 600 }, cfg: XMAS });
});
