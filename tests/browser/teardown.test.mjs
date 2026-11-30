// Teardown and the quiet cases: hidden tab, reduced motion, the card leaving
// the page (and coming back), element and listener counts back to baseline,
// taps passing through the show.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, LATER, until, capsSettled, santaOnCard, only } from "./lib/helpers.mjs";

const h = harness();

describe("teardown", () => {
  h.test("hidden tab: show and caps gone at once with all their listeners; visible again: caps back", async (p) => {
    await capsSettled(p);
    await until(p, () => T.stage(), null, LATER);
    const r = await p.evaluate(async () => {
      const runL = __count_by("run");
      T.hide(true);
      await T.sleep(50);
      const gone = { caps: !!T.capsEl(), stage: !!T.stage(), capsL: __count_by("caps"), runL: __count_by("run") };
      T.hide(false);
      await T.until(() => T.capsEl() && T.capOpacity() > 0.99 && T.match().ok, 10000);
      return { runL, gone, m: T.match() };
    });
    assert.ok(r.runL > 5, `a window listens on the card's ancestors + window (${r.runL})`);
    assert.deepEqual(r.gone, { caps: false, stage: false, capsL: 0, runL: 0 });
    assert.ok(r.m.ok);
  }, { mode: "inner", cfg: XMAS });

  h.test("reduced motion: no caps, no show, playSeasonal() false; the sky is painted without CSS animation", async (p) => {
    await p.waitForTimeout(2500);
    const r = await p.evaluate(async () => ({
      v: await wb.playSeasonal("christmas"), caps: !!T.capsEl(), stage: !!T.stage(),
      layer: !!T.layer(), anim: getComputedStyle(T.layer().querySelector(".l")).animationName,
    }));
    assert.deepEqual(r, { v: false, caps: false, stage: false, layer: true, anim: "none" });
  }, { mode: "window", cfg: XMAS, reduced: true });

  h.test("the card leaves the page: caps, show, layer, CSS variables and all their listeners gone", async (p) => {
    await until(p, () => T.santa(), null, LATER);
    const r = await p.evaluate(async () => {
      const during = __count_by("run");
      document.querySelector("home-assistant").remove();
      // after the 300 ms re-attach grace and the leave() animations, which
      // end frames later: wait for the teardown (a generous deadline; a leak stays)
      const left = () => ({ caps: !!T.capsEl(), stage: !!T.stage(), layer: !!T.layer(), style: !!document.getElementById("skyfolk-layer-style"),
        vars: document.documentElement.getAttribute("style") || "", capsL: __count_by("caps"), runL: __count_by("run"), live: sfTest.SkyfolkCard._live.size, timer: sfTest.SHOW.timer });
      await T.until(() => !Object.values(left()).some(Boolean), 10000, 50);
      return { during, ...left() };
    });
    assert.ok(r.during > 0);
    assert.deepEqual({ ...r, during: 0 }, { during: 0, caps: false, stage: false, layer: false, style: false, vars: "", capsL: 0, runL: 0, live: 0, timer: 0 });
  }, { mode: "inner", cfg: XMAS });

  h.test("re-attached within 300 ms (HA re-rendering the view): the sky stays, the show carries on", async (p) => {
    await until(p, () => T.stage(), null, LATER);
    const r = await p.evaluate(async () => {
      const ha = document.querySelector("home-assistant"), layer = T.layer();
      ha.remove();
      await T.sleep(50);
      document.body.appendChild(ha);
      await T.sleep(600);
      return { sameLayer: T.layer() === layer && layer.isConnected, stage: !!T.stage(), caps: !!T.capsEl() };
    });
    assert.deepEqual(r, { sameLayer: true, stage: true, caps: true });
  }, { mode: "window", cfg: XMAS });

  h.test("after a window: element and listener counts back to the baseline", async (p) => {
    const base = await p.evaluate(() => ({ nodes: T.nodes(), run: __count_by("run") }));
    await until(p, () => T.stage(), null, LATER);
    await until(p, () => !T.stage(), null, 60000);
    const after = await p.evaluate(async (base) => {
      const now = () => ({ nodes: T.nodes(), run: __count_by("run"), anims: document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest("#skyfolk-show")).length });
      await T.until(() => JSON.stringify(now()) === JSON.stringify({ ...base, anims: 0 }), 10000, 50); // a generous deadline; a leak stays
      return now();
    }, base);
    assert.deepEqual(after, { ...base, anims: 0 });
  }, { mode: "window", cfg: { ...XMAS, seasonal_run: 0.25 }, timeout: 90000 });

  h.test("taps pass through Santa and the snow caps", async (p) => {
    await capsSettled(p);
    await santaOnCard(p);
    const r = await p.evaluate(() => {
      const s = T.rect(T.santa()), cap = T.caps()[2];
      T.clicks = [];
      document.addEventListener("click", (e) => T.clicks.push({ tag: e.composedPath()[0].localName, overlay: e.composedPath().some((n) => n.id === "skyfolk-show" || n.id === "skyfolk-decor") }), { capture: true });
      return { santa: [s.x, s.b - 12], cap: [cap.l + 30, cap.b - 1] };
    });
    await p.mouse.click(...r.santa);
    await p.mouse.click(...r.cap);
    const clicks = await p.evaluate(() => T.clicks);
    assert.equal(clicks.length, 2);
    assert.ok(clicks.every((c) => !c.overlay), "no click lands on an overlay");
    assert.equal(clicks[1].tag, "ha-card", "a tap on a cap reaches the card under it");
  }, { mode: "window", cfg: XMAS });

  // A window that follows the calendar: its decorations leave as soon as the
  // date (midnight, a new preview date) moves to one where its show is not
  // due, not only when the window ends.
  h.test("the date moves to one without the show: its decorations leave at once, mid-window", async (p) => {
    await p.evaluate(() => { T.ownDecor = () => [...document.querySelectorAll('#skyfolk-decor [data-sf-decor]:not([data-sf-decor="snow-caps"]) .db')]; });
    await until(p, () => T.ownDecor().length, null, 30000);
    await p.evaluate(() => wb.setPreview({ date: "2027-10-10", condition: "cloudy", phase: "afternoon" }));
    await until(p, () => !T.ownDecor().length, null, 5000);
    assert.ok(await p.evaluate(() => !!sfTest.SHOW.run), "the window was still playing");
  }, { mode: "window", cfg: { ...only("martisor"), preview: { date: "2027-03-03", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
