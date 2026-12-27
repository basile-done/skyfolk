// Teardown and the quiet cases: hidden tab, reduced motion, the card leaving
// the page (and coming back), element and listener counts back to baseline,
// taps passing through the show.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, LATER, until, capsSettled, santaOnCard, only, rhythm } from "./lib/helpers.mjs";

const h = harness();
const MARTISOR = { ...only("martisor-ro"), preview: { date: "2027-03-03", condition: "cloudy", phase: "afternoon" } };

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
      v: await wb.playSeasonal("craciun-ro:day:1"), caps: !!T.capsEl(), stage: !!T.stage(),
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

  // Shows without the sky (docs/DECISIONS.md, "Shows without the sky").
  h.test("a card with the sky off leaves the page: caps, show and their listeners gone; it never had a layer, and the theme's own values stay", async (p) => {
    await until(p, () => T.santa(), null, LATER);
    const r = await p.evaluate(async () => {
      const during = { layer: !!T.layer(), run: __count_by("run") > 0 };
      document.querySelector("home-assistant").remove();
      const left = () => ({ caps: !!T.capsEl(), stage: !!T.stage(), layer: !!T.layer(), style: !!document.getElementById("skyfolk-layer-style"),
        capsL: __count_by("caps"), runL: __count_by("run"), live: sfTest.SkyfolkCard._live.size, timer: sfTest.SHOW.timer });
      await T.until(() => !Object.values(left()).some(Boolean), 10000, 50);
      return { during, ...left(), vars: document.documentElement.getAttribute("style") || "" };
    });
    assert.deepEqual(r, { during: { layer: false, run: true }, caps: false, stage: false, layer: false, style: false, capsL: 0, runL: 0, live: 0, timer: 0, vars: "--lovelace-background: url(\"data:,\");" });
  }, { mode: "inner", cfg: { ...XMAS, sky: false }, init: () => {
    // the theme's own view background (before <html> is parsed: wait for the element)
    const set = () => document.documentElement.style.setProperty("--lovelace-background", "url(\"data:,\")");
    if (document.documentElement) set();
    else new MutationObserver((m, o) => { if (document.documentElement) { o.disconnect(); set(); } }).observe(document, { childList: true });
  } });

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
  }, { mode: "window", cfg: { ...XMAS, ...rhythm(0.25) }, timeout: 90000 });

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
    await p.evaluate(() => { T.ownDecor = () => [...document.querySelectorAll('#skyfolk-decor [data-sf-decor]:not([data-sf-weather]) .db')]; });
    await until(p, () => T.ownDecor().length, null, 30000);
    await p.evaluate(() => wb.setPreview({ date: "2027-10-10", condition: "cloudy", phase: "afternoon" }));
    await until(p, () => !T.ownDecor().length, null, 5000);
    assert.ok(await p.evaluate(() => !!sfTest.SHOW.run), "the window was still playing");
    const late = await p.evaluate(() => { const run = sfTest.SHOW.run, d = run.decorate({ id: "probe", zone: "top", h: 6, draw() {} }); return { due: run.due(), dead: d.dead, drawn: !!document.querySelector('[data-sf-decor="probe"]') }; });
    assert.deepEqual(late, { due: false, dead: true, drawn: false }, "run.decorate() adds nothing once the show is not due on the date");
  }, { mode: "window", cfg: MARTISOR, timeout: 60000 });

  // Only the date retires a window's decorations early: a weather change or
  // a seasons: switch lets the sequence in progress finish; then the window
  // ends and they leave.
  h.test("the show switched off mid-window: its decorations stay while the sequence runs; then the window ends", async (p) => {
    await p.evaluate(() => { T.ownDecor = () => [...document.querySelectorAll('#skyfolk-decor [data-sf-decor]:not([data-sf-weather]) .db')]; });
    await until(p, () => T.ownDecor().length, null, 30000);
    const r = await p.evaluate(() => {
      const run = (T.r = sfTest.SHOW.run);
      wb.setConfig({ ...wb._config, seasons: { ...wb._config.seasons, "martisor-ro": false } });
      sfTest.DECOR.sync(false);
      const mine = sfTest.DECOR.ofRun(run);
      return { due: run.due(), same: sfTest.SHOW.run === run, staying: mine.filter((d) => !d.leaving).length };
    });
    assert.equal(r.due, true, "still due on the date");
    assert.equal(r.same, true, "the window plays on");
    assert.ok(r.staying > 0, "its decorations are not retired by the switch");
    await until(p, () => !sfTest.SHOW.run, null, 60000);
    assert.equal(await p.evaluate(() => T.ownDecor().length), 0, "gone once the window ended");
  }, { mode: "window", cfg: { ...MARTISOR, breaks: true, play_minutes: 5 }, timeout: 120000 });

  h.test("the window ends while a decoration is leaving: finish() waits for that leave instead of cutting it", async (p) => {
    await p.evaluate(() => { T.ownDecor = () => [...document.querySelectorAll('#skyfolk-decor [data-sf-decor]:not([data-sf-weather]) .db')]; });
    await until(p, () => T.ownDecor().length && sfTest.DECOR.state === "shown", null, 30000);
    const r = await p.evaluate(async () => {
      const run = sfTest.SHOW.run;
      let left = false;
      const d = run.decorate({ id: "probe", zone: "top", h: 6, draw() {}, leave: () => new Promise((res) => setTimeout(() => { left = true; res(); }, 2300)) });
      const leaving = sfTest.DECOR.retire(d), t0 = performance.now();
      await run.finish();
      const out = { ms: performance.now() - t0, left, dead: d.dead, same: leaving === sfTest.DECOR.retire(d) };
      run.kill();
      return out;
    });
    assert.ok(r.ms >= 2100, `finish() resolved after ${Math.round(r.ms)} ms`);
    assert.deepEqual({ left: r.left, dead: r.dead, same: r.same }, { left: true, dead: true, same: true });
  }, { mode: "window", cfg: { ...MARTISOR, breaks: true, play_minutes: 5 }, timeout: 60000 });
});
