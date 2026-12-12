// The sky paused while the view's own background covers it
// (core/78-view-background.js; docs/DECISIONS.md, "The sky") on the mock
// dashboard, whose hui-view-background paints an inline --view-background
// as Home Assistant's does: the image put on while the page is open pauses
// the sky (the layer not drawn, none of its animations running, the
// storm's lightning stopped, the theme's own top bar colours), and taken
// off it goes on again; below full opacity, or not filling the view (Fit
// view or Original not repeated), or not opaque, nothing pauses; a view
// background drawn anew (another element) is found again; the shows on
// the cards keep playing while the sky is paused; nothing is written to
// the view background.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, until, santaOnCard } from "./lib/helpers.mjs";

const h = harness();
const IMAGE = "center / cover no-repeat url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22/%3E')";
const STORM = { state: "lightning-rainy", attributes: { temperature: 14 } };

// The sky as the page has it: the layer drawn or not, its animations
// running (the storm's lightning among them), the top bar's text colour.
const sky = (p) => p.evaluate(() => {
  const L = T.layer();
  const anims = L ? document.getAnimations().filter((a) => a.effect && a.effect.target && L.contains(a.effect.target) && a.playState === "running") : [];
  const flash = L && L.querySelector(".flash");
  return {
    layer: !!L, hidden: !!(L && L.hidden), display: L ? getComputedStyle(L).display : null,
    running: anims.length, flash: !!(flash && flash.getAnimations().some((a) => a.playState === "running")),
    header: document.documentElement.style.getPropertyValue("--app-header-text-color").trim(),
  };
});
const setBg = (p, bg, opacity = "") => p.evaluate(([bg, opacity]) => {
  const el = mock.root.shadowRoot.querySelector("hui-view-background");
  if (bg) el.style.setProperty("--view-background", bg); else el.style.removeProperty("--view-background");
  if (opacity) el.style.setProperty("--view-background-opacity", opacity); else el.style.removeProperty("--view-background-opacity");
}, [bg, opacity]);
const paused = (p) => until(p, () => { const L = T.layer(); return L && L.hidden && getComputedStyle(L).display === "none"; });
const drawn = (p) => until(p, () => { const L = T.layer(); return L && !L.hidden && getComputedStyle(L).display !== "none" && L.querySelector(".flash") && L.querySelector(".flash").getAnimations().length > 0; });

describe("the view's own background over the sky", () => {
  h.test("an image put on the view pauses the sky (not drawn, no animation, no lightning, the theme's top bar), and taking it off lets the sky go on", async (p) => {
    await drawn(p);
    const before = await sky(p);
    assert.equal(before.display, "block");
    assert.ok(before.running > 2, `the sky's animations run (${before.running})`);
    assert.equal(before.flash, true, "the storm's lightning");
    assert.equal(before.header, "#f2f5f8", "night: light top bar text over the sky");
    await setBg(p, IMAGE);
    await paused(p);
    const off = await sky(p);
    assert.deepEqual(off, { layer: true, hidden: true, display: "none", running: 0, flash: false, header: "" });
    // the failure to guard: a sky that stays paused after the image is removed
    await setBg(p, "");
    await drawn(p);
    const on = await sky(p);
    assert.equal(on.display, "block");
    assert.ok(on.running > 2, `running again (${on.running})`);
    assert.equal(on.flash, true);
    assert.equal(on.header, "#f2f5f8");
    // and again: put on, taken off
    await setBg(p, IMAGE);
    await paused(p);
    await setBg(p, "none");
    await drawn(p);
    assert.equal(await p.evaluate(() => mock.root.shadowRoot.querySelector("hui-view-background").getAttribute("style")), "--view-background: none;", "only what the test wrote: nothing of ours on the view background");
  }, { mode: "window", wx: STORM });

  h.test("below full opacity the sky shows through: nothing pauses; at 100% it does", async (p) => {
    await drawn(p);
    await setBg(p, IMAGE, "50%");
    await p.evaluate(() => T.sleep(300));
    assert.equal((await sky(p)).hidden, false, "50%: drawn");
    await setBg(p, IMAGE, "100%");
    await paused(p);
    await setBg(p, IMAGE, "90%");
    await drawn(p);
  }, { mode: "window", wx: STORM });

  // Only a background that fills the view, opaque: Fit view or Original
  // not repeated, a theme colour through a variable, a colour below full
  // alpha leave the sky showing (around it, or through it).
  h.test("a background that does not fill the view, or not opaque, pauses nothing; one that does, does", async (p) => {
    await drawn(p);
    const FIT = IMAGE.replace("cover no-repeat", "contain no-repeat");
    for (const bg of [FIT, IMAGE.replace("cover no-repeat", "auto no-repeat"), "var(--primary-color)", "rgba(0, 0, 0, 0.5)", "#00000080"]) {
      await setBg(p, bg);
      await p.evaluate(() => T.sleep(300));
      assert.equal((await sky(p)).hidden, false, `drawn under ${bg}`);
    }
    await setBg(p, IMAGE.replace("cover no-repeat", "contain repeat"));
    await paused(p);
    await setBg(p, FIT);
    await drawn(p);
    await setBg(p, "rgb(0, 0, 0)");
    await paused(p);
    await setBg(p, "");
    await drawn(p);
  }, { mode: "window", wx: STORM });

  h.test("a view background drawn anew (another element, as after the dashboard is drawn again) is found and watched", async (p) => {
    await drawn(p);
    await p.evaluate((img) => {
      const old = mock.root.shadowRoot.querySelector("hui-view-background"), el = document.createElement("hui-view-background");
      el.style.setProperty("--view-background", img);
      old.replaceWith(el);
      window.dispatchEvent(new Event("location-changed"));
    }, IMAGE);
    await paused(p);
    await setBg(p, "");
    await drawn(p);
  }, { mode: "window", wx: STORM });

  h.test("covered from the start: the sky paused at once; the shows on the cards keep playing; the image removed, the sky goes on", async (p) => {
    await paused(p);
    await santaOnCard(p);
    const r = await p.evaluate(async () => {
      let shown = 0, drawnAt = 0;
      for (let i = 0; i < 20; i++) {
        if (T.acts().length) shown++;
        if (!T.layer().hidden) drawnAt++;
        await T.sleep(100);
      }
      return { shown, drawnAt };
    });
    assert.equal(r.drawnAt, 0, "the sky stays paused while the show plays");
    assert.ok(r.shown >= 18, `the show's actors on the stage (${r.shown} of 20 samples)`);
    await setBg(p, "");
    await until(p, () => { const L = T.layer(); return L && !L.hidden && getComputedStyle(L).display !== "none"; });
    assert.ok(await p.evaluate(() => T.acts().length > 0), "the show goes on with the sky back");
  }, { mode: "window", cfg: XMAS, query: { viewbg: IMAGE } });
});
