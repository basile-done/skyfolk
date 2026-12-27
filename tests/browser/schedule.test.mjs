// Seasons, dates and the scheduler: which dates play, continuous play (the
// card's default) and the 1 min / 3 min rhythm with breaks (the mock page's
// default; Playwright's fake clock jumps through the long parts), tab
// flicks, playSeasonal(), seasonal: false, shows that share a day taking turns.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { SOON, LATER, until, only, rhythm } from "./lib/helpers.mjs";

const h = harness();
const NOV = "2026-11-28T10:00:00";

// The mock snows; the snowman (a weather moment) would play on every date
// without a holiday, and other holidays may border Christmas: the Christmas
// date tests switch every other season off.
const NO_SNOWMAN = only("craciun-ro");

describe("seasons and dates (fake clock)", () => {
  for (const [d, on] of [["2026-11-28", false], ["2026-12-20", false], ["2026-12-21", true], ["2026-12-25", true], ["2026-12-28", true], ["2026-12-29", false], ["2027-01-01", false]]) {
    h.test(`real date ${d}: show ${on ? "starts ~1.8 s after the card appears" : "does not start"}`, async (p) => {
      await p.clock.runFor(1500);
      assert.equal(await p.evaluate(() => !!T.stage()), false, "nothing before 1.8 s");
      await p.clock.runFor(1000);
      assert.equal(await p.evaluate(() => !!T.stage()), on);
      assert.equal(await p.evaluate(() => !!T.capsEl()), on, "snow caps (it snows) only in season");
      await p.clock.runFor(4000);
      assert.equal(await p.evaluate(() => !!T.stage()), on);
      if (on) assert.equal(await p.evaluate(() => sfTest.SHOW.run.pick.id), "craciun-ro");
    }, { clock: `${d}T12:00:00`, mode: "window", cfg: NO_SNOWMAN });
  }

  h.test("28 Nov in snow, no holiday: the snowman moment plays, with snow caps", async (p) => {
    await p.clock.runFor(2500);
    assert.deepEqual(await p.evaluate(() => [!!T.stage(), !!T.capsEl(), sfTest.SHOW.run && sfTest.SHOW.run.pick.id]), [true, true, "snowman"]);
  }, { clock: "2026-11-28T12:00:00", mode: "window", cfg: only("snowman") });

  h.test("preview date: 20 Dec none; 21 Dec caps + show; 29 Dec caps fade away", async (p) => {
    await p.clock.runFor(3000);
    assert.deepEqual(await p.evaluate(() => [!!T.capsEl(), !!T.stage()]), [false, false], "28 Nov, snowing (snowman off): nothing");
    await p.evaluate(() => wb.setPreview({ date: "2026-12-20" }));
    await p.clock.runFor(3000);
    assert.deepEqual(await p.evaluate(() => [!!T.capsEl(), !!T.stage()]), [false, false]);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-21" }));
    await p.clock.runFor(2500);
    assert.deepEqual(await p.evaluate(() => [!!T.capsEl(), !!T.stage()]), [true, true]);
    await until(p, () => T.match().ok, null, LATER);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-29" }));
    await until(p, () => !T.capsEl(), null, SOON);
  }, { clock: NOV, mode: "window", cfg: NO_SNOWMAN });

  h.test("playSeasonal(): no id uses the effective date; an id plays whatever the date", async (p) => {
    const r = await p.evaluate(async () => {
      const out = {};
      for (const d of ["2026-12-20", "2026-12-21", "2026-12-28", "2026-12-29", "2027-01-01"]) {
        wb.setPreview({ date: d });
        const pr = wb.playSeasonal(), started = !!T.stage();
        T.hide(true); out[d] = [started, await pr]; T.hide(false);
      }
      wb.setPreview({ date: new Date(2026, 11, 24) });
      { const pr = wb.playSeasonal(); out.dateObject = !!T.stage(); T.hide(true); await pr; T.hide(false); }
      wb.setPreview({ date: "2026-12-29" });
      { const pr = wb.playSeasonal("craciun-ro:day:1"); out.forced = !!T.stage(); T.hide(true); out.forcedResult = await pr; T.hide(false); }
      out.unknown = await wb.playSeasonal("easter");
      return out;
    });
    assert.deepEqual(r["2026-12-20"], [false, false]);
    assert.deepEqual(r["2026-12-21"], [true, true], "true when the (stopped) window ends");
    assert.deepEqual(r["2026-12-28"], [true, true]);
    assert.deepEqual(r["2026-12-29"], [false, false]);
    assert.deepEqual(r["2027-01-01"], [false, false]);
    assert.equal(r.dateObject, true);
    assert.equal(r.forced, true);
    assert.equal(r.forcedResult, true);
    assert.equal(r.unknown, false);
  }, { clock: NOV, mode: "window", cfg: { seasonal: true, ...NO_SNOWMAN } });

  h.test("seasonal_preview plays whatever the date; an unknown one plays nothing", async (p) => {
    await p.clock.runFor(2500);
    assert.equal(await p.evaluate(() => !!T.stage()), true);
    await p.evaluate(() => wb.setConfig({ entity: "weather.home", seasonal_preview: "easter" }));
    assert.equal(await p.evaluate(() => !!T.stage()), true, "a running window is not stopped by a config change alone");
    assert.equal(await p.evaluate(() => wb.playSeasonal()), false);
  }, { clock: NOV, mode: "window", cfg: { seasonal_preview: "craciun-ro:day:1" } });
});

describe("scheduler rhythm", () => {
  h.test("without breaks (the card's default): windows of ~1 min, one after another", async (p) => {
    await until(p, () => !!T.stage(), null, LATER);
    const t1 = await p.evaluate(() => Date.now());
    await p.clock.fastForward(61000);
    await until(p, () => !T.stage(), null, 30000);
    const tEnd = await p.evaluate(() => Date.now());
    assert.ok(tEnd - t1 >= 60000, `window lasted ${tEnd - t1} ms`);
    await until(p, () => !!T.stage(), null, SOON);
    const t2 = await p.evaluate(() => Date.now());
    assert.ok(t2 - tEnd < 10000, `the next window ${t2 - tEnd} ms later, no rest`);
  }, { clock: NOV, mode: "window", cfg: { seasonal_preview: "craciun-ro:day:1", breaks: false }, timeout: 150000 });

  h.test("with breaks and the default minutes: windows of ~1 min, then 3 min of rest (fake clock)", async (p) => {
    await until(p, () => !!T.stage(), null, LATER);
    const t1 = await p.evaluate(() => Date.now());
    // 55 s in: the window still runs, a new sequence starts after the jump
    await p.clock.fastForward(55000);
    await p.evaluate(() => { T.sawSanta = false; (function f() { if (T.santa()) T.sawSanta = true; else setTimeout(f, 30); })(); });
    await until(p, () => T.sawSanta, null, 30000);
    assert.equal(await p.evaluate(() => !!T.stage()), true, "still in the window at 55 s");
    // past 60 s: the window ends within one sequence
    await p.clock.fastForward(6000);
    await until(p, () => !T.stage(), null, 30000);
    const tEnd = await p.evaluate(() => Date.now());
    assert.ok(tEnd - t1 >= 60000, `window lasted ${tEnd - t1} ms`);
    // the pause: 3 min with caps but no show
    await p.clock.fastForward(170000);
    assert.deepEqual(await p.evaluate(() => [!!T.stage(), !!T.capsEl(), __count_by("run")]), [false, true, 0], "pause: caps only, no run listeners");
    await p.clock.fastForward(12000);
    await until(p, () => !!T.stage(), null, LATER);
    const t2 = await p.evaluate(() => Date.now());
    assert.ok(t2 - tEnd >= 180000 && t2 - tEnd < 195000, `pause ${t2 - tEnd} ms`);
  }, { clock: NOV, mode: "window", cfg: { seasonal_preview: "craciun-ro:day:1", breaks: true }, timeout: 150000 });

  h.test("windows of 30 s: the window loops (≥2 Santa, ≥2 sleighs), ends after ~30 s; the rest is quiet; the next window after the rest", async (p) => {
    const r = await p.evaluate(async () => {
      const tl = [], t0 = performance.now(), before = T.nodes();
      // the window's start and end as the stage is added and removed (a poll
      // could see either late by a different amount on a slow machine)
      let firstOn = T.stage() ? 0 : null, end = null;
      const mo = new MutationObserver(() => {
        const t = performance.now() - t0;
        if (T.stage() && firstOn === null) firstOn = t;
        if (!T.stage() && firstOn !== null && end === null) end = t;
      });
      mo.observe(document.body, { childList: true });
      while (performance.now() - t0 < 70000 && end === null) {
        tl.push({ t: performance.now() - t0, st: !!T.stage(), s: !!T.santa(), l: !!T.sleigh() });
        await T.sleep(100);
      }
      mo.disconnect();
      const ent = (k) => tl.filter((x, i) => i && x[k] && !tl[i - 1][k]).length;
      const pause = [];
      for (let i = 0; i < 10; i++) { await T.sleep(100); pause.push({ st: !!T.stage(), runL: __count_by("run"), nodes: T.nodes() }); }
      return { firstOn, end, santa: ent("s"), sleigh: ent("l"), before, pause };
    });
    assert.ok(r.firstOn > 1500 && r.firstOn < 3000, `first window at ${r.firstOn} ms`);
    assert.ok(r.santa >= 2 && r.sleigh >= 2, `passes: ${r.santa} Santa, ${r.sleigh} sleighs`);
    assert.ok(r.end - r.firstOn >= 30000 && r.end - r.firstOn < 55000, `window ${r.end - r.firstOn} ms`);
    for (const x of r.pause) {
      assert.equal(x.st, false);
      assert.equal(x.runL, 0, "no run listeners in the pause");
      assert.equal(x.nodes, r.before, "element count back to the baseline (caps aside)");
    }
    const tEnd = await p.evaluate(() => Date.now());
    await p.clock.fastForward(25000);
    assert.equal(await p.evaluate(() => !!T.stage()), false, "still pausing");
    await p.clock.fastForward(7000);
    await until(p, () => !!T.stage(), null, LATER);
    const t2 = await p.evaluate(() => Date.now());
    assert.ok(t2 - tEnd >= 28000 && t2 - tEnd < 34000, `pause ${t2 - tEnd} ms`);
  }, { clock: NOV, mode: "window", cfg: { seasonal_preview: "craciun-ro:day:1", ...rhythm(0.5, 0.5) }, timeout: 150000 });

  h.test("tab back mid-window: a fresh window ~1.8 s later; right after a window ended: no replay within the 60 s cool-down", async (p) => {
    await until(p, () => !!T.stage(), null, LATER);
    await p.evaluate(() => { T.hide(true); });
    assert.deepEqual(await p.evaluate(() => [!!T.stage(), !!T.capsEl(), __count_by("run"), __count_by("caps")]), [false, false, 0, 0], "hidden: everything stops at once");
    await p.evaluate(() => { T.hide(false); });
    await p.clock.runFor(1500);
    assert.equal(await p.evaluate(() => !!T.stage()), false);
    await p.clock.runFor(600);
    assert.equal(await p.evaluate(() => !!T.stage()), true, "fresh window after ~1.8 s");
    // let this window end (a window of 15 s)
    await p.clock.fastForward(16000);
    await until(p, () => !T.stage(), null, 30000);
    await p.evaluate(() => { T.hide(true); T.hide(false); });
    await p.clock.runFor(5000);
    assert.equal(await p.evaluate(() => !!T.stage()), false, "no replay within the cool-down");
    await p.clock.runFor(57000);
    assert.equal(await p.evaluate(() => !!T.stage()), true, "after the cool-down (not the 10 min pause) a window starts");
  }, { clock: NOV, mode: "window", cfg: { seasonal_preview: "craciun-ro:day:1", ...rhythm(0.25, 10) }, timeout: 120000 });

  h.test("playSeasonal() ends a pause at once and resolves true when its window ends", async (p) => {
    await until(p, () => !!T.stage(), null, LATER);
    await p.clock.fastForward(16000);
    await until(p, () => !T.stage(), null, 30000);
    const now = await p.evaluate(() => { T.pr = wb.playSeasonal("craciun-ro:day:1"); return !!T.stage(); });
    assert.equal(now, true, "started at once");
    await p.clock.fastForward(16000);
    const r = await p.evaluate(async () => ({ v: await T.pr, after: !!T.stage() }));
    assert.deepEqual(r, { v: true, after: false });
  }, { clock: NOV, mode: "window", cfg: { seasonal_preview: "craciun-ro:day:1", ...rhythm(0.25, 10) }, timeout: 120000 });

  h.test("playSeasonal() during a window replaces it (one window at a time)", async (p) => {
    await until(p, () => !!T.santa(), null, LATER);
    const r = await p.evaluate(async () => {
      const first = T.stage();
      const pr = wb.playSeasonal("craciun-ro:day:1");
      return { replaced: T.stage() !== first && !first.isConnected, count: document.querySelectorAll("#skyfolk-show").length, pending: await Promise.race([pr.then(() => "done"), T.sleep(300).then(() => "running")]) };
    });
    assert.deepEqual(r, { replaced: true, count: 1, pending: "running" });
  }, { clock: NOV, mode: "window", cfg: { seasonal_preview: "craciun-ro:day:1" } });

  h.test("seasonal: false: no show, no caps; switching it off mid-window stops the show", async (p) => {
    await until(p, () => !!T.stage(), null, LATER);
    await p.evaluate(() => wb.setConfig({ entity: "weather.home", seasonal_preview: "craciun-ro:day:1", seasonal: false }));
    await until(p, () => !T.stage() && !T.capsEl(), null, SOON);
    assert.equal(await p.evaluate(() => __count_by("run") + __count_by("caps")), 0);
    await p.waitForTimeout(2500);
    assert.equal(await p.evaluate(() => !!T.stage() || !!T.capsEl()), false);
  }, { mode: "window", cfg: { seasonal_preview: "craciun-ro:day:1" } });

  h.test("two card instances: one show, one caps overlay", async (p) => {
    await p.evaluate(() => mock.addCard({ seasonal_preview: "craciun-ro:day:1" }));
    const r = await p.evaluate(async () => {
      let maxStage = 0, maxCaps = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 6000) {
        maxStage = Math.max(maxStage, document.querySelectorAll("#skyfolk-show").length);
        maxCaps = Math.max(maxCaps, document.querySelectorAll("#skyfolk-decor").length);
        await T.sleep(50);
      }
      return { maxStage, maxCaps, layers: document.querySelectorAll("#skyfolk-layer").length };
    });
    assert.deepEqual(r, { maxStage: 1, maxCaps: 1, layers: 1 });
  }, { mode: "window", cfg: { seasonal_preview: "craciun-ro:day:1" } });
});

describe("an idle card reacts at once (fake clock)", () => {
  // A long rest, so the rest's own look cannot be what starts the show.
  const IDLE = { breaks: true, break_minutes: 30 };
  const CLOUDY = { state: "cloudy", attributes: { temperature: 3 } };
  const run = (p) => p.evaluate(() => (sfTest.SHOW.run ? { id: sfTest.SHOW.run.pick.id, part: sfTest.SHOW.run.pick.part } : null));

  h.test("idle, snow starts: the snowman starts within seconds", async (p) => {
    await p.clock.runFor(3000);
    assert.equal(await run(p), null, "cloudy, no holiday: idle");
    await p.clock.runFor(60000);
    await p.evaluate(() => mock.setWeather("snowy", { temperature: -2 }));
    await p.clock.runFor(2500);
    assert.deepEqual(await run(p), { id: "snowman", part: "day" });
  }, { clock: "2026-11-28T12:00:00", mode: "window", cfg: { ...only("snowman"), ...IDLE }, wx: CLOUDY });

  h.test("idle, the date rolls into a holiday (sun.sun moves next_midnight on): the show starts within seconds", async (p) => {
    await p.clock.runFor(3000);
    assert.equal(await run(p), null, "20 Dec: idle");
    await p.clock.runFor(10 * 60000); // 00:00:03 on 21 Dec, past solar midnight (the clock's here)
    assert.equal(await run(p), null, "no state update yet: still idle");
    await p.evaluate(() => mock.setSun({ elevation: -40, rising: true, next_midnight: new Date(2026, 11, 22).toISOString() })); // what HA does at solar midnight
    await p.clock.runFor(2500);
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "lead" });
  }, { clock: "2026-12-20T23:50:00", mode: "window", cfg: { ...only("craciun-ro"), ...IDLE }, wx: CLOUDY, timeout: 120000 });

  h.test("idle on 24 Dec in the afternoon, then dusk: Christmas's dusk part (Santa) starts once the cool-down is over", async (p) => {
    await p.clock.runFor(2500);
    const first = await p.evaluate(() => { const r = sfTest.SHOW.run; return r && { id: r.pick.id, show: sfTest.season("craciun-ro").internals.plan(r.ctx()).show }; });
    assert.deepEqual(first, { id: "craciun-ro", show: "carols" }, "the afternoon: the carollers");
    await p.clock.fastForward(16000); // the window's 15 s are up; its sequence finishes
    await until(p, () => !sfTest.SHOW.run, null, LATER);
    await p.evaluate(() => mock.setSun({ elevation: 2, rising: false })); // dusk
    await p.clock.runFor(5000);
    assert.equal(await run(p), null, "not within the 60 s cool-down");
    await p.clock.runFor(60000);
    const r = await p.evaluate(() => { const r = sfTest.SHOW.run; return r && { id: r.pick.id, phase: r.ctx().phase, show: sfTest.season("craciun-ro").internals.plan(r.ctx()).show }; });
    assert.deepEqual(r, { id: "craciun-ro", phase: "dusk", show: "santa" }, "dusk: Santa, well before the 30 min pause");
  }, { clock: "2026-12-24T15:00:00", mode: "window", cfg: { ...only("craciun-ro"), ...rhythm(0.25, 30) }, wx: CLOUDY, query: { sun: JSON.stringify({ elevation: 20, rising: false }) }, timeout: 150000 });

  h.test("idle, a weather change that leaves the same show due: no early window (the pause stays)", async (p) => {
    await p.clock.runFor(2500);
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "lead" });
    await p.clock.fastForward(16000); // the window's 15 s are up; its sequence finishes
    await until(p, () => !sfTest.SHOW.run, null, LATER);
    await p.clock.runFor(61000); // past the cool-down
    for (const [cond, temp] of [["rainy", 12], ["sunny", 31], ["fog", -4]]) { // other families and bands, Christmas's lead-up still due
      await p.evaluate(([c, t]) => mock.setWeather(c, { temperature: t }), [cond, temp]);
      await p.clock.runFor(3000);
      assert.equal(await run(p), null, `${cond} ${temp}: no window`);
    }
    assert.ok(await p.evaluate(() => sfTest.SHOW.at - Date.now() > 20 * 60000), "the next look still after the pause");
  }, { clock: "2026-12-21T12:00:00", mode: "window", cfg: { ...only("craciun-ro"), ...rhythm(0.25, 30) }, wx: CLOUDY, timeout: 120000 });

  h.test("the date moves into a holiday during a snowman window: the window ends, and the holiday comes after the cool-down, not after the pause", async (p) => {
    await p.clock.runFor(2500);
    assert.deepEqual(await run(p), { id: "snowman", part: "day" }, "20 Dec in snow: the snowman");
    await p.clock.runFor(5000);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-21" })); // a state update while the window runs
    await until(p, () => !sfTest.SHOW.run, null, LATER); // its sequence ends early (the snowman leaves), and the window with it
    assert.ok(await p.evaluate(() => sfTest.SHOW.at - Date.now() <= 61000), "the next look after the cool-down, not the 30 min pause");
    await p.clock.runFor(62000);
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "lead" });
  }, { clock: "2026-12-20T12:00:00", mode: "window", cfg: { ...only("snowman", "craciun-ro"), ...IDLE, play_minutes: 2 }, timeout: 150000 });

  h.test("a change while a window runs does not start a second window", async (p) => {
    await p.clock.runFor(2500);
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "lead" });
    await p.evaluate(() => { T.r = sfTest.SHOW.run; });
    await p.evaluate(() => mock.setWeather("rainy", { temperature: 12 }));
    await p.evaluate(() => mock.setSun({ elevation: 2, rising: false }));
    await p.evaluate(() => wb.setPreview({ date: "2026-12-23" }));
    await p.clock.runFor(5000);
    assert.deepEqual(await p.evaluate(() => [sfTest.SHOW.run === T.r, document.querySelectorAll("#skyfolk-show").length, !!sfTest.SHOW.timer]), [true, 1, false], "the same window, one stage, no look pending");
  }, { clock: "2026-12-22T12:00:00", mode: "window", cfg: { ...only("craciun-ro"), ...IDLE, play_minutes: 2 }, wx: CLOUDY });
});

describe("shows that share a day take turns (fake clock)", () => {
  // 8 March: Mărțișor's eighth day and 8 Martie's only main day. Windows of
  // 15 s, pauses of 30 s: each window plays the other show, whatever the
  // lengths of their main days; the first is a random one. (Lazily
  // loaded files: show-files.test.mjs.)
  h.test("8 March: Mărțișor and 8 Martie alternate window by window, after the pause each time", async (p) => {
    const played = [];
    for (let i = 0; i < 4; i++) {
      await until(p, () => !!sfTest.SHOW.run, null, i ? 60000 : LATER);
      const r = await p.evaluate(() => ({ id: sfTest.SHOW.run.pick.id, turns: sfTest.SHOW.run.pick.turns, at: Date.now() }));
      assert.deepEqual(r.turns, ["martisor-ro", "opt-martie-ro"], "the window knows the shows taking turns");
      played.push(r);
      await p.clock.fastForward(16000); // the window's 15 s are up; its sequence finishes
      await until(p, () => !sfTest.SHOW.run, null, 60000);
      assert.ok(await p.evaluate(() => sfTest.SHOW.at - Date.now() > 20000), "the turn passing on keeps the pause");
      await p.clock.fastForward(29000);
    }
    const ids = played.map((r) => r.id);
    assert.deepEqual([...new Set(ids)].sort(), ["martisor-ro", "opt-martie-ro"], ids.join());
    assert.deepEqual([ids[2], ids[3]], [ids[0], ids[1]], "window by window, in turn");
  }, { clock: "2027-03-08T12:00:00", mode: "window", cfg: { ...only("martisor-ro", "opt-martie-ro"), ...rhythm(0.25, 0.5) }, timeout: 240000 });
});
