// Anul Nou's story on the mock dashboard: the Plugușorul children crossing
// the cards together (the bell, the whip, the plough with its furrow in the
// snow), the sorcova being made, the dusk set-up, the midnight fireworks on
// the fireworks family (bursts every few seconds, soft glows in fog, a
// fizzle now and then in rain, nothing in a storm) and the midnight family's
// clock, the sorcova tapping cards into flower among confetti (blowing off in
// the wind), and the sweeping afterwards. The family limits themselves:
// tests/browser/fireworks.test.mjs and midnight.test.mjs. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "../lib/browser.mjs";
import { until, only, followerFade } from "../lib/helpers.mjs";

const h = harness();
const ID = "anul-nou-ro";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase } });
const ctx = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.phase, c.family]; });
// The frame shown by each box of a decoration (spots: one picture per card).
const frames = (p, id) => p.evaluate((id) => T.decor(id).map((b) => {
  const win = b.querySelector("div") || b, img = b.querySelector("img"), m = /translateX\((-?[\d.]+)px\)/.exec(img.style.transform || "");
  return m ? Math.round(-parseFloat(m[1]) / parseFloat(win.style.width || b.style.width)) + 0 : 0; // + 0: no -0
}), id);
const clockAt = (p) => p.evaluate(() => { const e = document.querySelector('#skyfolk-decor [data-sf-decor="clock"] [data-clock]'); return e ? +e.dataset.clock : -1; });
const fw = (kind) => `#skyfolk-show [data-fw="${kind}"]`;

describe("anul-nou-ro", () => {
  h.test("31 Dec at night: the clock strikes twelve, rockets in bottles go up fixed to the screen and burst; the sparkler child walks the first row with the fountains", async (p) => {
    await until(p, () => T.decor("rockets").length >= 2 && T.decor("fountains").length >= 1 && T.decor("clock").length === 1, null, 15000);
    assert.deepEqual(await ctx(p), ["day", 0, "night", "clear"]);
    await until(p, () => { const e = document.querySelector('#skyfolk-decor [data-sf-decor="clock"] [data-clock]'); return e && e.dataset.clock === "1"; }, null, 15000);
    await until(p, (s) => document.querySelector(s), actor("sparkler"), 25000);
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + " .glow"), actor("sparkler")), "a warm glow around the child at night");
    await until(p, (s) => document.querySelector(s), fw("rocket"), 30000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), fw("rocket")), true, "fixed to the screen");
    assert.ok((await frames(p, "rockets")).some((f) => f === 3), "a bottle is empty: its rocket went up");
    await until(p, (s) => document.querySelectorAll(s).length >= 16, fw("spark"), 20000);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, fw("glow")), 0, "sparks, not glows, on a clear night");
    const big = await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-fw]")].filter((e) => e.offsetWidth > 110 || e.offsetHeight > 110).length);
    assert.equal(big, 0, "the fireworks stay small");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night"), timeout: 120000 });

  // #4: the night's bursts were faint and rare; now the bottles and then the town's volley.
  h.test("31 Dec at night: a burst every few seconds, at most two rockets or bursts alive", async (p) => {
    const r = await p.evaluate(() => new Promise((done) => {
      const seen = new Map(), t0 = { at: 0 };
      let alive = 0;
      const tick = setInterval(() => {
        const now = performance.now();
        for (const b of document.querySelectorAll('#skyfolk-show [data-fw="bloom"]')) if (!seen.has(b.dataset.fwId)) { seen.set(b.dataset.fwId, now); if (!t0.at) t0.at = now; }
        alive = Math.max(alive, sfTest.SHOW.run ? sfTest.SHOW.run.fwAlive || 0 : 0);
        if (t0.at && now - t0.at > 30000) {
          clearInterval(tick);
          const ts = [...seen.values()].filter((t) => t - t0.at <= 30000).sort((a, b) => a - b);
          done({ n: ts.length, gap: Math.max(0, ...ts.slice(1).map((t, i) => t - ts[i])), alive });
        }
      }, 100);
    }));
    assert.ok(r.n >= 7, `bursts in the first 30 s: ${JSON.stringify(r)}`);
    assert.ok(r.gap <= 8000, `no long wait between bursts: ${JSON.stringify(r)}`);
    assert.ok(r.alive <= 2, `at most two alive: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night"), timeout: 150000 });

  h.test("fog at night: the bursts open as soft coloured glows", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length > 0, fw("glow"), 60000);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, fw("spark")), 0);
  }, { mode: "window", cfg: cfg("day", "fog", "night"), timeout: 90000 });

  // #5: every third rocket fizzles in rain (the family's grey puff), the others burst.
  h.test("rain at night: a rocket fizzles now and then, the others still burst", async (p) => {
    await until(p, (s) => !!document.querySelector(s), fw("puff"), 60000);
    await until(p, (s) => !!document.querySelector(s), fw("spark"), 60000);
  }, { mode: "window", cfg: cfg("day", "rainy", "night"), timeout: 150000 });

  h.test("a storm at night: no fireworks (the family's rule); the rockets stay in their bottles, the fountains unlit", async (p) => {
    await until(p, (s) => T.decor("rockets").length >= 2 && document.querySelector(s), actor("sparkler"), 40000);
    await p.waitForTimeout(12000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fw]").length), 0, "nothing went up");
    assert.ok((await frames(p, "rockets")).every((f) => f < 3), "every bottle still holds its rocket");
    assert.ok((await frames(p, "fountains")).every((f) => f !== 2), "no fountain spent");
  }, { mode: "window", cfg: cfg("day", "lightning-rainy", "night"), timeout: 90000 });

  h.test("31 Dec at dusk: rockets stand ready, the clock is not yet at twelve, the bell boy sets the fountains down", async (p) => {
    await until(p, () => T.decor("rockets").length >= 2 && T.decor("clock").length === 1, null, 15000);
    assert.equal(await clockAt(p), 0, "the clock a little before twelve");
    assert.ok((await frames(p, "rockets")).every((f) => f < 3), "every bottle holds a rocket");
    await until(p, (s) => document.querySelector(s), actor("carrier"), 20000);
    await until(p, () => T.decor("fountains").some((b) => /translateX\(-[1-9]/.test(b.querySelector("img").style.transform)), null, 40000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fw]").length), 0, "nothing goes up before night");
    assert.equal(await clockAt(p), 0, "no strike at dusk");
  }, { mode: "window", cfg: cfg("day", "cloudy", "dusk"), timeout: 90000 });

  h.test("31 Dec by day: Plugușorul crosses the cards together, the plough first, then the bell and the whip; the finished sorcova lies on a card", async (p) => {
    await until(p, () => ["plough", "bell", "whip"].every((n) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); return e && __rect(e).left > 0; }), null, 30000);
    const tied = await p.evaluate(() => ["plough", "bell", "whip"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`).hasAttribute("data-sf-tied")));
    assert.deepEqual(tied, [true, true, true], "all three tied to the cards");
    assert.deepEqual(await frames(p, "sorcova"), [5]);
    assert.deepEqual(await ctx(p), ["day", 0, "afternoon", "clear"]);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 60000 });

  h.test("29 Dec: the bell boy leads, the whip boy follows; the sorcova on a card has its first flower", async (p) => {
    await until(p, () => T.decor("sorcova").length === 1, null, 12000);
    assert.deepEqual(await frames(p, "sorcova"), [0]);
    await until(p, (s) => document.querySelector(s), actor("bell"), 15000);
    await until(p, (s) => document.querySelector(s), actor("whip"), 15000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("plough")), false, "no plough yet");
    assert.deepEqual((await ctx(p)).slice(0, 2), ["lead", 0]);
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning"), timeout: 60000 });

  h.test("30 Dec in snow: the plough cuts a furrow through the snow caps", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("plough"), 15000);
    // a furrow: a run of at least 8 dents no more than 4 px apart on one cap (footprints are ~15 px apart)
    await until(p, () => T.caps().some((c) => {
      const xs = c.dents.slice().sort((a, b) => a - b);
      let run = 1, best = 1;
      for (let i = 1; i < xs.length; i++) { run = xs[i] - xs[i - 1] <= 4 ? run + 1 : 1; best = Math.max(best, run); }
      return best >= 8;
    }), null, 30000);
  }, { mode: "window", cfg: cfg("lead:1", "snowy", "morning"), timeout: 60000 });

  h.test("1 Jan: confetti on the cards; the girl taps cards with the sorcova and they get paper flowers and a popper of paper", async (p) => {
    await until(p, () => T.decor("confetti").length >= 2, null, 12000);
    await until(p, (s) => document.querySelector(s), actor("sorcova"), 15000);
    await until(p, () => T.decor("flowers").length >= 1, null, 30000);
    await until(p, () => !!document.querySelector('#skyfolk-decor [data-sf-decor="flowers"] [data-popper]'), null, 10000);
    assert.deepEqual((await ctx(p)).slice(0, 2), ["day", 1]);
  }, { mode: "window", cfg: cfg("day:1", "sunny", "morning"), timeout: 60000 });

  // #5: on 1 Jan in the wind the confetti blows off the cards sideways.
  h.test("1 Jan in the wind: pieces of confetti blow off the cards", async (p) => {
    await until(p, () => T.decor("confetti").length >= 2, null, 12000);
    await until(p, () => document.querySelectorAll('#skyfolk-decor [data-sf-decor="confetti"] .pt').length > 0, null, 15000);
    assert.equal((await ctx(p))[1], 1);
  }, { mode: "window", cfg: cfg("day:1", "windy", "morning"), timeout: 60000 });

  h.test("2 Jan in the wind: the hat, the glass and the spent stick on a card; the girl sweeps the confetti away; pieces blow off sideways", async (p) => {
    await until(p, () => T.decor("leftovers").length === 1 && T.decor("confetti").length >= 2, null, 12000);
    assert.deepEqual(await frames(p, "leftovers"), [0], "the glass is still there");
    const shown = () => p.evaluate(() => [...document.querySelectorAll('#skyfolk-decor [data-sf-decor="confetti"] rect')].filter((r) => r.style.display !== "none").length);
    const before = await shown();
    await until(p, (s) => document.querySelector(s), actor("sweeper"), 15000);
    await until(p, () => document.querySelectorAll('#skyfolk-decor [data-sf-decor="confetti"] .pt').length > 0, null, 15000);
    await until(p, (n) => [...document.querySelectorAll('#skyfolk-decor [data-sf-decor="confetti"] rect')].filter((r) => r.style.display !== "none").length < n, before, 30000);
  }, { mode: "window", cfg: cfg("after", "windy", "afternoon"), timeout: 90000 });

  h.test("1 Jan in the small hours: still the fireworks, the clock standing past twelve (no strike)", async (p) => {
    await until(p, () => T.decor("clock").length === 1, null, 15000);
    assert.deepEqual(await ctx(p), ["day", 1, "night", "clear"]);
    await until(p, (s) => document.querySelector(s), fw("rocket"), 40000);
    assert.equal(await clockAt(p), 2, "the clock past twelve");
    await until(p, (s) => document.querySelectorAll(s).length >= 8, fw("spark"), 20000);
  }, { mode: "window", cfg: { ...only(ID), seasonal_preview: `${ID}:day:1`, preview: { condition: "clear-night", phase: "night", rising: true } }, timeout: 120000 });

  // A bottle on a card near the strip has no room for the family's shortest
  // climb: it keeps its rocket (none is emptied for nothing), and when no
  // bottle's rocket can go up the town's go up instead.
  h.test("1 Jan in the evening, one row of cards under the strip: rockets still go up, and no bottle is emptied without its rocket", async (p) => {
    await until(p, () => T.decor("rockets").length >= 1, null, 15000);
    assert.deepEqual((await ctx(p)).slice(0, 3), ["day", 1, "night"]);
    const r = await p.evaluate(() => new Promise((done) => {
      const ids = new Set(), t0 = performance.now();
      let firstAt = 0, emptied = 0;
      const tick = setInterval(() => {
        for (const e of document.querySelectorAll('#skyfolk-show [data-fw="rocket"]')) ids.add(e.dataset.fwId);
        if (ids.size && !firstAt) firstAt = performance.now();
        emptied = Math.max(emptied, T.decor("rockets").filter((b) => /translateX\(-/.test(b.querySelector("img").style.transform) && Math.round(-parseFloat(/translateX\((-?[\d.]+)px\)/.exec(b.querySelector("img").style.transform)[1]) / parseFloat((b.querySelector("div") || b).style.width)) === 3).length);
        if ((firstAt && performance.now() - firstAt > 8000) || performance.now() - t0 > 60000) { clearInterval(tick); done({ rockets: ids.size, emptied }); }
      }, 50);
    }));
    assert.ok(r.rockets >= 1, `a rocket went up: ${JSON.stringify(r)}`);
    assert.ok(r.emptied <= r.rockets, `every emptied bottle's rocket went up: ${JSON.stringify(r)}`);
  }, { mode: "window", query: { sections: "4", tiles: "1", cols: "1", stack: "0" }, cfg: cfg("day:1", "clear-night", "night"), timeout: 120000 });

  h.test("on its real dates: 31 Dec is the first day, 3 Jan the last afterglow (no glass left, less confetti)", async (p) => {
    await until(p, () => T.stage() && T.decor("leftovers").length === 1, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysFromDay]; }), [ID, "after", 1, 2]);
    assert.deepEqual(await frames(p, "leftovers"), [1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-03", condition: "cloudy" } } });

  // #13: the whip boy replays the bell boy's trail, his fade-in where he drops onto the cards included.
  for (const viewport of [DESKTOP, PHONE]) h.test(`the whip boy, ${viewport.width} px: where the bell boy fades in, never more opaque than he was there`, async (p) => {
    const r = await followerFade(p, "bell", ["whip"], 60000);
    assert.ok(r.lead > 20 && r.fading >= 5, `the whip boy was seen where the bell boy faded in: ${JSON.stringify(r)}`);
    assert.ok(r.worst <= 0.15, `the follower more opaque than the leader was there: ${JSON.stringify(r)}`);
  }, { mode: "window", viewport, cfg: cfg("lead", "sunny", "morning"), timeout: 90000 });
});
