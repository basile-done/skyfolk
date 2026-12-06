// paques-fr on the mock dashboard: on Good Friday by day the belfry with its
// bells and nobody for a whole sequence; at dusk the bells grow wings, the
// belfry empties and they fly away, and it stays empty after; on Holy
// Saturday the empty belfry and a child who walks to it and stands beside
// it; on Easter Sunday morning the bells fly over and chocolate eggs land on
// the cards under them, then the bells are home in the belfry and swing a
// moment; in the afternoon a child finds eggs and the basket fills, and the
// found ones stay found after a scroll; on Monday the full basket, the
// parent and the child; over two windows of one date the bells come back
// once (the second window hunts) and the eggs found stay found; a window
// ended while the bells fly back leaves the return for the next; over two
// windows of Good Friday evening the belfry is empty from the start of the
// second, with no second flight; and on its real dates. Scrolling,
// dialogs, keep-clear and teardown: the conformance suites and the eggs
// family's own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "paques-fr";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
const belfryFrame = (p) => p.evaluate(() => { const e = document.querySelector('[data-pq="belfry"]'); return e ? +e.dataset.frame : -1; });
const BELLS = 0, EMPTY = 3, WINGED = 4;

describe("paques-fr", () => {
  h.test("Good Friday by day: the belfry with its two bells, and nobody at all for a whole sequence", async (p) => {
    await until(p, () => T.decor("belfry").length === 1, null, 15000);
    assert.equal(await belfryFrame(p), BELLS);
    const out = await p.evaluate(async () => {
      let actors = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 14000) { actors = Math.max(actors, document.querySelectorAll("#skyfolk-show [data-sf-actor]").length); await T.sleep(100); }
      return { actors, decor: [...document.querySelectorAll("[data-sf-decor]")].map((e) => e.dataset.sfDecor).filter((d) => d !== "caps") };
    });
    assert.equal(out.actors, 0, "no character");
    assert.deepEqual([...new Set(out.decor)], ["belfry"], "only the belfry");
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "afternoon"), timeout: 60000 });

  h.test("Good Friday at dusk: the bells grow wings, the belfry empties as they fly off, and it stays empty with nobody flying again", async (p) => {
    await until(p, () => document.querySelector('[data-pq="belfry"]'), null, 15000);
    const out = await p.evaluate(async () => {
      const frames = [], t0 = performance.now();
      let flew = false, emptyWhenFlying = true, after = null;
      while (performance.now() - t0 < 40000) {
        const e = document.querySelector('[data-pq="belfry"]'), f = e ? +e.dataset.frame : -1, bells = document.querySelector('#skyfolk-show [data-sf-actor="bells"]');
        if (f >= 0 && frames[frames.length - 1] !== f) frames.push(f);
        if (bells) { flew = true; if (f !== 3) emptyWhenFlying = false; }
        if (flew && !bells) { after = performance.now(); break; }
        await T.sleep(50);
      }
      let again = false, frame = -1;
      while (after && performance.now() - after < 12000) {
        again ||= !!document.querySelector('#skyfolk-show [data-sf-actor="bells"]');
        const e = document.querySelector('[data-pq="belfry"]');
        if (e) frame = +e.dataset.frame;
        await T.sleep(100);
      }
      return { frames, flew, emptyWhenFlying, again, frame };
    });
    assert.deepEqual(out.frames, [BELLS, WINGED, EMPTY], "bells, wings, empty");
    assert.ok(out.flew, "the bells flew off");
    assert.ok(out.emptyWhenFlying, "the belfry empty while they fly");
    assert.equal(out.again, false, "they leave once");
    assert.equal(out.frame, EMPTY, "still empty");
  }, { mode: "window", cfg: cfg("lead:0", "clear-night", "dusk"), timeout: 90000 });

  h.test("Holy Saturday: the belfry empty; a child walks to it and stands beside it", async (p) => {
    await until(p, () => document.querySelector('[data-pq="belfry"]'), null, 15000);
    assert.equal(await belfryFrame(p), EMPTY);
    await seen(p, actor("child"));
    const near = await p.evaluate(async () => {
      const b = document.querySelector('[data-sf-decor="belfry"] [data-pq]').getBoundingClientRect(), t0 = performance.now();
      let best = 1e9;
      while (performance.now() - t0 < 20000 && document.querySelector('#skyfolk-show [data-sf-actor="child"]')) {
        const r = document.querySelector('#skyfolk-show [data-sf-actor="child"]').getBoundingClientRect();
        if (r.width) best = Math.min(best, Math.abs((r.left + r.right) / 2 - (b.left + b.right) / 2));
        await T.sleep(100);
      }
      return { best, w: b.width };
    });
    assert.ok(near.best < near.w + 40, `the child stood by the belfry (${Math.round(near.best)} px from its middle)`);
    assert.equal(await belfryFrame(p), EMPTY, "still empty");
  }, { mode: "window", cfg: cfg("lead:1", "cloudy", "afternoon"), timeout: 60000 });

  h.test("Easter Sunday morning: the bells fly over and chocolate eggs land on the cards under them; then the bells are home in the belfry", async (p) => {
    await until(p, () => document.querySelector('[data-pq="belfry"]') && document.querySelector('[data-sf-decor="eggs"]'), null, 15000);
    assert.equal(await belfryFrame(p), EMPTY, "not back yet");
    const out = await p.evaluate(async () => {
      const n = () => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length, start = n(), t0 = performance.now();
      let flying = 0, during = 0;
      await T.until(() => document.querySelector('#skyfolk-show [data-sf-actor="bells"]'), 20000, 20);
      while (performance.now() - t0 < 40000) {
        const bells = document.querySelector('#skyfolk-show [data-sf-actor="bells"]');
        if (bells) { flying++; during = Math.max(during, n()); }
        const e = document.querySelector('[data-pq="belfry"]');
        if (e && +e.dataset.frame === 0) break;
        await T.sleep(50);
      }
      const e = document.querySelector('[data-pq="belfry"]'), frame = e ? +e.dataset.frame : -1;
      // the ringing: the bells swing in the belfry for a moment, then hang still
      const swinging = () => { const i = document.querySelector('[data-pq="belfry"] img'); return !!i && i.getAnimations().some((a) => a.playState === "running"); };
      let swung = false;
      const t1 = performance.now();
      while (performance.now() - t1 < 2500) { swung ||= swinging(); await T.sleep(50); }
      await T.sleep(3000);
      return { start, during, flying, frame, end: n(), swung, still: !swinging() };
    });
    assert.equal(out.start, 0, "no egg before the bells");
    assert.ok(out.flying > 0, "the bells flew");
    assert.ok(out.during >= 1, `eggs landed while they flew (${out.during})`);
    assert.equal(out.frame, BELLS, "home in the belfry");
    assert.ok(out.end >= out.during, "the eggs stay");
    assert.deepEqual([out.swung, out.still], [true, true], "they swing a moment, then hang still");
  }, { mode: "window", cfg: cfg("day:0", "sunny", "morning"), timeout: 90000 });

  h.test("Easter Sunday afternoon: the bells home; a child finds eggs, each flies into the basket, which fills; the found ones stay found after a scroll", async (p) => {
    await until(p, () => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length >= 3 && document.querySelector('[data-pq="belfry"]'), null, 15000);
    assert.equal(await belfryFrame(p), BELLS);
    const start = await p.evaluate(() => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
    await seen(p, actor("child"));
    const out = await p.evaluate(async () => {
      const basket = [], t0 = performance.now();
      let low = 99;
      while (performance.now() - t0 < 30000) {
        low = Math.min(low, document.querySelectorAll('[data-sf-decor="eggs"] .egg').length);
        const i = document.querySelector('#skyfolk-show [data-look="basket"] img');
        if (i) basket.push(Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)));
        if (low <= 3 && basket.length && Math.max(...basket) > basket[0]) break;
        await T.sleep(100);
      }
      const before = document.querySelectorAll('[data-sf-decor="eggs"] .egg').length;
      await T.scrollBy(80);
      await T.sleep(600);
      await T.scrollBy(-80);
      await T.until(() => T.capOpacity() > 0.99 && T.decor("eggs").length, 10000);
      return { low, basket, before, after: document.querySelectorAll('[data-sf-decor="eggs"] .egg').length };
    });
    assert.ok(out.low < start, `found some (${start} → ${out.low})`);
    assert.ok(out.basket.length && Math.max(...out.basket) > out.basket[0], `the basket fills (${[...new Set(out.basket)]})`);
    assert.ok(out.after <= out.before, `the found ones stay found (${out.before} → ${out.after})`);
  }, { mode: "window", cfg: cfg("day:0", "sunny", "afternoon"), timeout: 90000 });

  h.test("Easter Monday: the bells in the belfry, the full basket on a card, no eggs out; a parent and a child walk together", async (p) => {
    await until(p, () => document.querySelector('[data-pq="belfry"]') && document.querySelector('[data-sf-decor="basket"] [data-basket] img'), null, 15000);
    assert.equal(await belfryFrame(p), BELLS);
    assert.equal(await p.evaluate(() => { const i = document.querySelector('[data-sf-decor="basket"] [data-basket] img'); return Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)); }), 5, "full");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="parent"]') && document.querySelector('#skyfolk-show [data-sf-actor="child"]'), null, 20000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="eggs"]').length), 0, "no eggs left out");
  }, { mode: "window", cfg: cfg("day:1", "cloudy", "afternoon"), timeout: 60000 });

  // Two windows of one date, one sequence each, as the schedule plays them.
  h.test("over two windows on Sunday morning: the bells come back in the first, the second opens with them home and hunts; the eggs found stay found", async (p) => {
    const r = await p.evaluate(async () => {
      sfTest.SHOW.stop();
      sfTest.SHOW.FIRST = 1e9;
      sfTest.SHOW.runMs = () => 1;
      wb.setPreview({ date: "2027-03-28", condition: "sunny", phase: "morning" });
      await T.until(T.decorSettled, 30000, 50);
      const first = await Promise.race([wb.playSeasonal("paques-fr:day:0"), T.sleep(90000).then(() => "timeout")]);
      await T.until(() => !T.stage() && !document.querySelector('[data-sf-decor="eggs"],[data-sf-decor="belfry"]'), 10000);
      const out = { first, st: { ...wb.pqDate.st } };
      let done = false, bells = false, child = false;
      const second = wb.playSeasonal("paques-fr:day:0").then(() => { done = true; });
      await T.until(() => document.querySelector('[data-pq="belfry"]') && document.querySelector('[data-sf-decor="eggs"] .egg'), 15000, 20);
      await T.sleep(300);
      out.frameAtStart = +document.querySelector('[data-pq="belfry"]').dataset.frame;
      out.spots = wb.pqDate.spots.map((s) => ({ frame: s.frame, found: s.found }));
      out.drawnAtStart = document.querySelectorAll('[data-sf-decor="eggs"] .egg').length;
      while (!done) {
        bells ||= !!document.querySelector('#skyfolk-show [data-sf-actor="bells"]');
        child ||= !!document.querySelector('#skyfolk-show [data-sf-actor="child"]');
        await T.sleep(50);
      }
      await second;
      out.found = wb.pqDate.spots.filter((s) => s.found).length;
      return { ...out, bells, child };
    });
    assert.equal(r.first, true, "the first window played to its end");
    assert.equal(r.st.back, true, "the bells came back in the first");
    assert.equal(r.frameAtStart, BELLS, "home as the second opens");
    assert.equal(r.bells, false, "they do not fly back again");
    assert.equal(r.child, true, "the hunt");
    assert.ok(r.spots.every((s) => s.frame >= 0), "every egg there once they are home");
    assert.equal(r.drawnAtStart, r.spots.filter((s) => !s.found).length, "only those not found drawn");
    assert.ok(r.found >= 1, `found in the second (${r.found})`);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "sunny", phase: "morning" } }, timeout: 240000 });

  h.test("a window ended while the bells fly back: they are not home; the next window plays their return", async (p) => {
    const r = await p.evaluate(async () => {
      sfTest.SHOW.stop();
      sfTest.SHOW.FIRST = 1e9;
      sfTest.SHOW.runMs = () => 1;
      wb.pqDate = null;
      wb.setPreview({ date: "2027-03-28", condition: "sunny", phase: "morning" });
      await T.until(T.decorSettled, 30000, 50);
      const first = wb.playSeasonal("paques-fr:day:0");
      await T.until(() => document.querySelector('#skyfolk-show [data-sf-actor="bells"]'), 30000, 20);
      sfTest.SHOW.stop(); // the window ends mid-flight
      await first;
      await T.until(() => !T.stage() && !document.querySelector('[data-sf-decor="belfry"]'), 10000);
      const out = { back: !!wb.pqDate.st.back };
      const second = wb.playSeasonal("paques-fr:day:0");
      await T.until(() => document.querySelector('[data-pq="belfry"]'), 15000, 20);
      out.frameAtStart = +document.querySelector('[data-pq="belfry"]').dataset.frame;
      await T.until(() => document.querySelector('#skyfolk-show [data-sf-actor="bells"]'), 30000, 20);
      out.again = true;
      await second;
      out.backAfter = !!wb.pqDate.st.back;
      return out;
    });
    assert.deepEqual(r, { back: false, frameAtStart: EMPTY, again: true, backAfter: true });
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "sunny", phase: "morning" } }, timeout: 240000 });

  h.test("over two windows of Good Friday evening: the belfry empty from the start of the second, and no second flight", async (p) => {
    const r = await p.evaluate(async () => {
      sfTest.SHOW.stop();
      sfTest.SHOW.FIRST = 1e9;
      sfTest.SHOW.runMs = () => 1;
      wb.pqDate = null;
      wb.setPreview({ date: "2027-03-26", condition: "clear-night", phase: "dusk" });
      await T.until(T.decorSettled, 30000, 50);
      const first = await Promise.race([wb.playSeasonal("paques-fr:lead:0"), T.sleep(90000).then(() => "timeout")]);
      await T.until(() => !T.stage() && !document.querySelector('[data-sf-decor="belfry"]'), 10000);
      const out = { first, gone: !!wb.pqDate.st.gone, bells: false };
      let done = false;
      const second = wb.playSeasonal("paques-fr:lead:0").then(() => { done = true; });
      await T.until(() => document.querySelector('[data-pq="belfry"]'), 15000, 20);
      out.frameAtStart = +document.querySelector('[data-pq="belfry"]').dataset.frame;
      while (!done) { out.bells ||= !!document.querySelector('#skyfolk-show [data-sf-actor="bells"]'); await T.sleep(50); }
      await second;
      return out;
    });
    assert.deepEqual(r, { first: true, gone: true, bells: false, frameAtStart: EMPTY });
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-26", condition: "clear-night", phase: "dusk" } }, timeout: 240000 });

  h.test("on its real dates: Good Friday 2027 is the lead-up with the bells in the belfry", async (p) => {
    await until(p, () => document.querySelector('[data-pq="belfry"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysToDay]; }), [ID, "lead", 2]);
    assert.equal(await belfryFrame(p), BELLS);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-26", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
  h.test("on its real dates: Easter Monday 2027, the full basket", async (p) => {
    await until(p, () => document.querySelector('[data-sf-decor="basket"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-29", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
