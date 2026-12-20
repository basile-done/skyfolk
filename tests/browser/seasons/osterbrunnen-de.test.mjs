// Osterbrunnen's story on the mock dashboard: the dressed well standing all
// window, Good Friday quiet with the keeper alone, Holy Saturday's tidy, the
// Easter family, the afterglow visits by the day's number (a couple, a lone
// visitor on their own, two neighbours facing each other), the lantern
// round at night, and the weather (rain: wet well and umbrellas; snow: white
// crown and caps). Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "osterbrunnen-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, temperature = 12) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature } });
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.family, c.phase]; });
const FRAME = `(el) => { const img = el.querySelector("img"), m = /translateX\\((-?[\\d.]+)px\\)/.exec(img.style.transform || ""); return m ? Math.round(-parseFloat(m[1]) / parseFloat(el.style.width)) : 0; }`;
const wellFrame = (p, cls) => p.evaluate(([f, cls]) => { const b = T.decor("easter-well")[0]; const el = b && b.querySelector("." + cls); return el ? (0, eval)(f)(el) : -1; }, [FRAME, cls]);
const rectOf = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = __rect(e); return { left: r.left, right: r.right, width: r.width, opacity: parseFloat(getComputedStyle(e).opacity) }; }, sel);
const actorFrame = (p, name) => p.evaluate(([f, n]) => { const el = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); return el ? (0, eval)(f)(el) : -1; }, [FRAME, name]);

describe("osterbrunnen-de", () => {
  h.test("Easter Sunday: everybody stands apart and none on the well, walking and stopped", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", "clear", "afternoon"]);
    await p.waitForFunction(() => { const b = T.decor("easter-well")[0]; return b && __rect(b).width >= 100 && __rect(b).height >= 80; }, null, { timeout: 20000, polling: 100 });
    const box = await p.evaluate(() => { const b = T.decor("easter-well")[0]; const r = __rect(b); return { w: r.width, h: r.height }; });
    assert.ok(box.w >= 100 && box.h >= 80, `the well takes the card's height (${box.w}x${box.h})`);
    const names = ["keeper", "visitor", "visitor2", "child"];
    // One sample, read at once: the well and every figure (on-screen only:
    // a figure not yet dropped in sits at -999 and is not on stage).
    const sample = async () => p.evaluate((ns) => {
      const b = T.decor("easter-well")[0];
      if (!b) return null;
      const wr = __rect(b);
      const rs = {};
      for (const n of ns) {
        const e = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
        if (!e) { rs[n] = null; continue; }
        const r = __rect(e);
        rs[n] = { left: r.left, right: r.right, width: r.width, opacity: parseFloat(getComputedStyle(e).opacity), on: r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight };
      }
      return { w: { left: wr.left, right: wr.right }, rs };
    }, names);
    const measure = (s, minSep) => {
      const vis = names.filter((n) => s.rs[n] && s.rs[n].opacity > 0.5 && s.rs[n].width > 0 && s.rs[n].on);
      const cx = Object.fromEntries(vis.map((n) => [n, s.rs[n].left + s.rs[n].width / 2]));
      const onWell = vis.filter((n) => !(s.rs[n].right <= s.w.left + 2 || s.rs[n].left >= s.w.right - 2));
      let minPair = Infinity;
      for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) minPair = Math.min(minPair, Math.abs(cx[vis[i]] - cx[vis[j]]));
      return { vis, onWell, clear: !onWell.length, apart: minPair >= minSep, minPair };
    };
    let prev = null, settled = false, walking = false, walkingSamples = 0;
    const violations = [];
    const t0 = Date.now();
    while (Date.now() - t0 < 150000 && !violations.length && !(settled && walking)) {
      const s = await sample();
      if (!s) { prev = null; await p.waitForTimeout(200); continue; }
      const moved = {};
      if (prev) for (const n of names) if (s.rs[n] && prev.rs[n] && s.rs[n].opacity > 0.5 && prev.rs[n].opacity > 0.5 && s.rs[n].on && prev.rs[n].on)
        moved[n] = Math.abs((s.rs[n].left + s.rs[n].width / 2) - (prev.rs[n].left + prev.rs[n].width / 2));
      const stopped = measure(s, 30), moving = measure(s, 28);
      const anyMoving = names.some((n) => (moved[n] || 0) >= 8);
      const allStill = moving.vis.length > 0 && moving.vis.every((n) => (moved[n] ?? 99) < 3);
      // Every sample counts: one figure on the well, or two closer than
      // allowed (28 px walking, 30 px standing), fails the test.
      if (moving.onWell.length) violations.push(`on the well: ${moving.onWell.join(", ")}`);
      else if (moving.vis.length >= 2 && moving.minPair < 28) violations.push(`too close: ${moving.minPair.toFixed(1)} px between ${moving.vis.join(", ")}`);
      else if (allStill && moving.vis.length >= 2 && moving.minPair < 30) violations.push(`too close standing still: ${moving.minPair.toFixed(1)} px between ${moving.vis.join(", ")}`);
      if (stopped.vis.length === 4 && stopped.clear && stopped.apart && names.every((n) => (moved[n] ?? 99) < 3)) settled = true;
      if (moving.vis.length >= 2 && moving.clear && moving.apart && anyMoving) { walking = true; walkingSamples++; }
      prev = s;
      await p.waitForTimeout(200);
    }
    assert.equal(violations.length, 0, `every sample apart and clear of the well (first offence: ${violations[0] || "none"})`);
    assert.ok(settled, "all four (keeper, both visitors and the child) stopped apart and clear of the well");
    assert.ok(walking && walkingSamples >= 1, "measured apart and clear while walking in or out");
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon", 17), timeout: 300000 });

  h.test("Good Friday: quiet, the keeper alone by the basin and looking, no visitors", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["lead", "clear", "afternoon"]);
    await until(p, (s) => document.querySelector(s), actor("keeper"), 30000);
    let visitorSeen = false, beside = false, facing = false, sawLook = false;
    const t0 = Date.now();
    while (Date.now() - t0 < 120000 && !sawLook) {
      const s = await p.evaluate(() => {
        const q = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
        const vis = (el) => el && parseFloat(getComputedStyle(el).opacity) > 0.5;
        const well = __rect(T.decor("easter-well")[0]), k = q("keeper");
        const kr = k && __rect(k);
        const flip = k && k.querySelector(".fl") ? k.querySelector(".fl").style.transform : "";
        return {
          visitors: ["visitor", "visitor2", "child"].some((n) => vis(q(n))),
          kcx: vis(k) && kr ? (kr.left + kr.right) / 2 : null,
          wellL: well.left, wellR: well.right, wellC: (well.left + well.right) / 2,
          flipped: /scaleX\(-1\)/.test(flip || ""),
        };
      });
      if (s.visitors) visitorSeen = true;
      if (s.kcx != null) {
        const gap = s.kcx < s.wellL ? s.wellL - s.kcx : (s.kcx > s.wellR ? s.kcx - s.wellR : 0);
        const byBasin = gap > 0 && gap < 120;
        const facesWell = byBasin && ((s.kcx < s.wellC && !s.flipped) || (s.kcx > s.wellC && s.flipped));
        if (byBasin) beside = true;
        if (facesWell) facing = true;
        if (facesWell && (await actorFrame(p, "keeper")) === 8) sawLook = true;
      }
      await p.waitForTimeout(200);
    }
    assert.equal(visitorSeen, false, "no visitors on the quiet day");
    assert.ok(beside, "the keeper stands by the basin");
    assert.ok(facing, "the keeper faces the well");
    assert.ok(sawLook, "the keeper looks up at the crown (frame 8)");
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "afternoon", 10), timeout: 180000 });

  h.test("Holy Saturday: the keeper tidies a string while one visitor watches still", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    await until(p, (s) => document.querySelector(s), actor("keeper"), 30000);
    await until(p, (s) => document.querySelector(s), actor("visitor"), 40000);
    let tidied = false, prevV = null;
    const t0 = Date.now();
    while (Date.now() - t0 < 120000 && !tidied) {
      const v = await rectOf(p, actor("visitor"));
      const vcx = v && v.opacity > 0.5 ? v.left + v.width / 2 : null;
      const still = vcx != null && prevV != null && Math.abs(vcx - prevV) < 3;
      if (still && (await actorFrame(p, "keeper")) === 7 && (await actorFrame(p, "visitor")) === 6) tidied = true;
      prevV = vcx;
      await p.waitForTimeout(180);
    }
    assert.ok(tidied, "the keeper's reaching-up frame seen while the visitor stood still watching");
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("child")), false, "no child at the tidy");
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "morning", 12), timeout: 180000 });

  h.test("the day after Easter a couple comes, and in the rain the well is wet and they carry umbrellas", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["after", "rain", "afternoon"]);
    const f = await wellFrame(p, "well-crown");
    assert.ok(f >= 2 && f <= 3, `the wet crown (frame ${f})`);
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("visitor"), 45000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("visitor2"), 45000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("keeper"), 45000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("child")), false, "no child in the rain visit");
  }, { mode: "window", cfg: cfg("after:0", "rainy", "afternoon", 9), timeout: 120000 });

  h.test("four days after Easter two neighbours meet at the well and face each other across it", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    await until(p, (s) => document.querySelector(s), actor("visitor"), 40000);
    await until(p, (s) => document.querySelector(s), actor("visitor2"), 45000);
    // Positions and facings read in one sample: reading the flips later
    // races into the walk-out, when the first neighbour is already turned
    // towards their own side again.
    let faced = false;
    const t0 = Date.now();
    while (!faced && Date.now() - t0 < 90000) {
      faced = await p.evaluate(() => {
        const wb = T.decor("easter-well")[0];
        if (!wb) return false;
        const well = __rect(wb);
        const c = (n) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); if (!e || parseFloat(getComputedStyle(e).opacity) <= 0.5) return null; const r = __rect(e); return { x: (r.left + r.right) / 2, flip: e.querySelector(".fl") ? e.querySelector(".fl").style.transform : "" }; };
        const a = c("visitor"), b = c("visitor2"), k = c("keeper");
        return !!(a && b && k && a.x < well.left - 10 && b.x > well.right + 10 && a.flip !== b.flip);
      });
      await p.waitForTimeout(150);
    }
    assert.ok(faced, "one neighbour each side of the well, facing each other, the keeper there too");
  }, { mode: "window", cfg: cfg("after:3", "sunny", "afternoon", 14), timeout: 120000 });

  h.test("three days after Easter a lone visitor looks, steps back or to the far side, and looks again while the keeper stays", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    await until(p, (s) => document.querySelector(s), actor("visitor"), 40000);
    await until(p, () => ["keeper", "visitor"].every((n) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); return e && parseFloat(getComputedStyle(e).opacity) > 0.5; }), null, 20000);
    // One sequence only: both stands are stable positions in the same beat,
    // with the keeper continuously on stage between them. A keeper who
    // vanishes (the next sequence's visitor is not a second look) fails.
    // The second stand may be on the far side or, where the far side has no
    // room but the step back is a visible one, back on the first once the
    // visitor has stepped away and returned.
    let phase = -1, firstCx = 0, departed = false, keeperGone = false, done = false, prevV = null, prevK = null;
    const t0 = Date.now();
    while (Date.now() - t0 < 200000 && !done) {
      const s = await p.evaluate(() => {
        const c = (n) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); if (!e || parseFloat(getComputedStyle(e).opacity) <= 0.5) return null; const r = __rect(e); return (r.left + r.right) / 2; };
        return { v: c("visitor"), k: c("keeper") };
      });
      const stable = (now, prev) => now != null && prev != null && Math.abs(now - prev) < 3;
      if (phase === -1) {
        // Wait for a sequence boundary (the keeper off stage between
        // sequences), so the first stand below is a first look and not
        // the second look of a sequence already under way.
        if (s.k == null) phase = 0;
      } else if (phase === 0) {
        if (stable(s.v, prevV) && stable(s.k, prevK)) { firstCx = s.v; phase = 1; }
      } else {
        if (s.k == null) keeperGone = true;
        if (s.v == null || Math.abs(s.v - firstCx) > 12) departed = true;
        if (departed && !keeperGone && s.v != null && stable(s.v, prevV)) done = true;
      }
      prevV = s.v;
      prevK = s.k;
      await p.waitForTimeout(150);
    }
    assert.equal(keeperGone, false, "the keeper stayed by the well while the visitor was away");
    assert.ok(done, "the visitor stepped away and stood to look again within the same sequence");
  }, { mode: "window", cfg: cfg("after:2", "sunny", "afternoon", 14), timeout: 300000 });

  h.test("in snow the well's crown and rim are white and caps lie on the cards", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1 && T.decor("snow-caps").length >= 2, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", "snow", "afternoon"]);
    const f = await wellFrame(p, "well-crown");
    assert.ok(f >= 4, `the snowy crown (frame ${f})`);
    await until(p, (s) => document.querySelector(s + ' img[data-look="snow"]'), actor("keeper"), 40000);
  }, { mode: "window", cfg: cfg("day", "snowy", "afternoon", -2), timeout: 90000 });

  h.test("at night the keeper comes by with his lantern and looks at the water", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="lantern"]'), actor("keeper"), 45000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("visitor")), false, "nobody visiting in the small hours");
  }, { mode: "window", cfg: cfg("after:1", "clear-night", "night", 4), timeout: 90000 });

  h.test("changing from snow to wet while the page is open redraws the well with no dip in its strength", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    assert.ok((await wellFrame(p, "well-crown")) >= 4, "starts with the snowy crown (the mock's weather)");
    // Watch the redrawn decoration's strength through the whole change: a
    // dip taken and recovered before the new frame shows must still fail.
    // The strength is the product of the opacities from the well's group
    // (.dg, where propSet's dip runs) down to its box (.db): the strongest
    // well box at each tick, and the watch starts once the well's own
    // fade-in has settled.
    await p.waitForFunction(() => { const b = T.decor("easter-well")[0]; if (!b) return false; let v = 1, e = b; while (e) { v *= parseFloat(getComputedStyle(e).opacity); if (e.classList.contains("dg")) break; e = e.parentElement; } return v > 0.99; }, null, { timeout: 20000, polling: 100 });
    await p.evaluate(() => {
      const strength = (b) => { let v = 1, e = b; while (e) { v *= parseFloat(getComputedStyle(e).opacity); if (e.classList.contains("dg")) break; e = e.parentElement; } return v; };
      window.__dipMin = 1;
      window.__dipTimer = setInterval(() => { const bs = T.decor("easter-well"); if (bs.length) window.__dipMin = Math.min(window.__dipMin, Math.max(...bs.map(strength))); }, 30);
    });
    await p.evaluate(() => mock.setWeather("rainy"));
    let wetSamples = 0;
    const t0 = Date.now();
    while (Date.now() - t0 < 60000 && wetSamples < 10) {
      const f = await wellFrame(p, "well-crown");
      wetSamples = f >= 2 && f <= 3 ? wetSamples + 1 : 0;
      await p.waitForTimeout(100);
    }
    const min = await p.evaluate(() => { clearInterval(window.__dipTimer); return window.__dipMin; });
    assert.ok(wetSamples >= 10, "the wet crown arrived");
    assert.ok(min > 0.9, `no dip in strength through the redraw (lowest opacity ${min})`);
  }, { mode: "window", cfg: { ...only(ID), seasonal_preview: `${ID}:after:0`, preview: { phase: "afternoon", temperature: 12 } }, timeout: 120000 });

  h.test("the egg strings keep their swing across a redraw: the angle just after differs by no more than a frame's movement", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    assert.ok((await wellFrame(p, "well-crown")) >= 4, "starts with the snowy crown (the mock's weather)");
    await until(p, () => { const els = document.querySelectorAll('[data-sf-decor="easter-well"] .well-string, [data-sf-decor="easter-well"] .well-tail'); return els.length === 4 && [...els].every((e) => e.getAnimations().length > 0); }, null, 30000);
    // Record every swaying element's angle either side of the redraw that
    // the weather change brings (snow to sunny: same wind level, new look).
    await p.evaluate(() => {
      const els = [...document.querySelectorAll('[data-sf-decor="easter-well"] .well-string, [data-sf-decor="easter-well"] .well-tail')];
      const ang = (el) => { const m = getComputedStyle(el).transform; if (!m || m === "none") return 0; const q = m.slice(7, -1).split(",").map(Number); return Math.atan2(q[1], q[0]) * 180 / Math.PI; };
      const look = () => { const b = T.decor("easter-well")[0]; const el = b && b.querySelector(".well-crown"); const img = el && el.querySelector("img"); const mm = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform || ""); return mm ? Math.round(-parseFloat(mm[1]) / parseFloat(el.style.width)) : -1; };
      window.__swayLog = [];
      window.__swayTimer = setInterval(() => { window.__swayLog.push({ t: performance.now(), look: look(), a: els.map(ang) }); }, 16);
    });
    await p.evaluate(() => mock.setWeather("sunny"));
    const across = (log) => log.findIndex((s, i) => i > 20 && s.look >= 0 && s.look < 2 && log[i - 1].look >= 4);
    let log = null;
    const t0 = Date.now();
    while (Date.now() - t0 < 60000) {
      const got = await p.evaluate(() => window.__swayLog);
      const i = across(got);
      if (i > 20 && got.length > i + 20) { log = got; break; }
      await p.waitForTimeout(400);
    }
    await p.evaluate(() => clearInterval(window.__swayTimer));
    assert.ok(log, "samples either side of the redraw from snow to dry");
    const i = across(log);
    assert.ok(i > 20 && log.length > i + 20, "the redraw sits inside the samples");
    for (let j = 0; j < 4; j++) {
      const cross = Math.abs(log[i].a[j] - log[i - 1].a[j]), gap = log[i].t - log[i - 1].t;
      let rate = 0;
      const angles = [];
      for (let k = Math.max(1, i - 40); k <= Math.min(log.length - 1, i + 40); k++) {
        angles.push(log[k].a[j]);
        if (k === i) continue;
        const dt = log[k].t - log[k - 1].t;
        if (dt > 0) rate = Math.max(rate, Math.abs(log[k].a[j] - log[k - 1].a[j]) / dt);
      }
      assert.ok(Math.max(...angles) - Math.min(...angles) > 1, `swaying element ${j} is really swinging`);
      assert.ok(cross <= rate * gap + 0.2, `swaying element ${j}: the angle across the redraw moved ${cross.toFixed(2)} deg in ${gap.toFixed(0)} ms, more than a frame's movement at its own swinging rate`);
    }
  }, { mode: "window", cfg: { ...only(ID), seasonal_preview: `${ID}:after:0`, preview: { phase: "afternoon", temperature: 12 } }, timeout: 120000 });

  h.test("on its real dates (28 Mar 2027, Easter Sunday)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28" } } });
});
