// jour-de-l-an-fr on the mock dashboard: on the 31st in the morning a parent
// hangs the sprig of mistletoe over the door; in the afternoon the table is
// laid; at night the clock strikes and the grown-ups kiss in the doorway
// under the sprig; at dusk the family stands at the laid table, the clock
// near twelve; on the 1st the postal worker brings a calendar and leaves with
// the envelope; in the small hours of the 1st the table is left and the clock
// past twelve; on the 2nd a neighbour hands over a greeting card. Never a
// firework or confetti. The door stands in a card's top-right corner, off
// the icon and name of the card above; at night a later sequence's kiss
// comes without a second strike. Scrolling, dialogs, keep-clear and teardown: the
// conformance suites and the families' own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "jour-de-l-an-fr";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// Umbrellas on the stage, sampled every 100 ms until the scene ends (every
// actor gone after some came) or ms pass: { actors (the most at once),
// shown (samples with an umbrella in sight), hidden (samples with one put away) }.
const umbrellas = (p, ms = 60000) => p.evaluate(async (ms) => {
  const r = { actors: 0, shown: 0, hidden: 0 }, t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const n = document.querySelectorAll("#skyfolk-show [data-sf-actor]").length, u = [...document.querySelectorAll('#skyfolk-show [data-look="umbrella"]')];
    if (r.actors && !n) break;
    r.actors = Math.max(r.actors, n);
    if (u.some((e) => e.style.visibility !== "hidden")) r.shown++;
    if (u.some((e) => e.style.visibility === "hidden")) r.hidden++;
    await T.sleep(100);
  }
  return r;
}, ms);
// The frame one of the show's things shows now (-1: not drawn); the clock's.
const frameOf = (p, id) => p.evaluate((id) => { const e = document.querySelector(`[data-jl="${id}"]`); return e ? +e.dataset.frame : -1; }, id);
const frameIs = (p, id, f, timeout = 30000) => until(p, ([id, f]) => { const e = document.querySelector(`[data-jl="${id}"]`); return e && +e.dataset.frame === f; }, [id, f], timeout);
const clockOf = (p) => p.evaluate(() => { const e = document.querySelector("[data-clock]"); return e ? +e.dataset.clock : -1; });
const holds = (p, who, what) => p.evaluate(([s, w]) => !!document.querySelector(`${s} img[data-look="${w}"]`), [actor(who), what]);
// Nothing of a firework or of confetti anywhere.
const noFire = (p) => p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fw], [data-popper], [data-confetti-fall], [data-confetti]").length);
// The door's frames: 0 closed, 1 open with the envelope, 2 open with the calendar; + 3 with the sprig.
const SPRIG = 3;
// What the date has seen (kept on the card).
const dateSt = (p) => p.evaluate(() => ({ ...sfTest.SHOW.run.owner.jlDate.st }));
// The cards one of the show's things covers the left part of (a tile's icon
// and name): every card it reaches into but its own.
const covers = (p, id) => p.evaluate((id) => {
  const b = T.decor(id)[0], r = b && __rect(b);
  if (!r) return null;
  let cs = T.deepAll((n) => n.localName === "ha-card" && !/^skyfolk-card/.test((n.getRootNode().host || {}).localName || "")).map((e) => __rect(e)).filter((c) => c.width >= 80 && c.height >= 28);
  cs = cs.filter((a) => !cs.some((c) => c !== a && c.left >= a.left - 1 && c.right <= a.right + 1 && c.top >= a.top - 1 && c.bottom <= a.bottom + 1));
  return cs.filter((c) => c.bottom > r.top && c.top < r.bottom - 6 && r.left < c.left + c.width * 0.4 && r.right > c.left).map((c) => ({ l: c.left, t: c.top, w: c.width, h: c.height, box: [r.left, r.top, r.width, r.height] }));
}, id);

describe("jour-de-l-an-fr", () => {
  h.test("31 Dec in the morning: a parent hangs the sprig of mistletoe over the door", async (p) => {
    await until(p, () => document.querySelector('[data-jl="door"]'), null, 15000);
    assert.equal(await frameOf(p, "door"), 0, "the door without the sprig");
    await seen(p, actor("parent"));
    await frameIs(p, "door", SPRIG, 60000);
    assert.deepEqual([await frameOf(p, "table"), await clockOf(p), await noFire(p)], [-1, -1, 0], "no table yet, no clock by day, nothing like fire");
    assert.deepEqual(await covers(p, "door"), [], "the door in a top-right corner, off the icon and name of the card above");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("31 Dec in the afternoon: the sprig hangs; the parent lays the table", async (p) => {
    await until(p, () => document.querySelector('[data-jl="table"]'), null, 15000);
    assert.deepEqual([await frameOf(p, "door"), await frameOf(p, "table")], [SPRIG, 0], "the sprig over the door, the cloth bare");
    await seen(p, actor("parent"));
    await frameIs(p, "table", 1, 60000);
  }, { mode: "window", cfg: cfg("day", "cloudy", "afternoon"), timeout: 90000 });

  h.test("31 Dec at night: the clock strikes, the grown-ups kiss in the doorway under the sprig, the child cheers; the hands past twelve; no fireworks", async (p) => {
    await until(p, () => document.querySelector("[data-clock]"), null, 15000);
    assert.deepEqual([await clockOf(p), await frameOf(p, "door"), await frameOf(p, "table")], [0, SPRIG, 1], "near twelve, the sprig, the table laid");
    await seen(p, actor("partner"));
    const out = await p.evaluate(async () => {
      const clocks = new Set(), kiss = new Set(), cheer = new Set(), fire = new Set(), t0 = performance.now();
      const frame = (n) => { const img = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] img.st`); return img ? img.style.transform : ""; };
      while (performance.now() - t0 < 40000) {
        const c = document.querySelector("[data-clock]");
        if (c) clocks.add(+c.dataset.clock);
        for (const n of ["parent", "partner"]) kiss.add(`${n} ${frame(n)}`);
        cheer.add(frame("kid"));
        for (const e of document.querySelectorAll("#skyfolk-show [data-fw], [data-popper], [data-confetti-fall], [data-confetti]")) fire.add(e.tagName);
        if (clocks.has(2)) break;
        await T.sleep(100);
      }
      return { clocks: [...clocks].sort(), kiss: [...kiss], cheer: [...cheer], fire: [...fire] };
    });
    assert.deepEqual(out.clocks, [0, 1, 2], "almost, twelve, past");
    for (const n of ["parent", "partner"]) assert.ok(out.kiss.includes(`${n} translateX(-224px)`), `${n} leans in to kiss (frame 8 of 28 px frames): ${out.kiss.join(" | ")}`);
    assert.ok(out.cheer.includes("translateX(-192px)"), `the child cheers (frame 8 of 24 px frames): ${out.cheer.join(" | ")}`);
    assert.deepEqual(out.fire, []);
    assert.equal(await clockOf(p), 2, "the hands stay past twelve");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 120000 });

  h.test("31 Dec at night, three sequences: the strike, the supper, then the kiss again without a second strike, the hands staying past twelve", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.owner.jlDate && sfTest.SHOW.run.owner.jlDate.st.struck === true, null, 60000);
    // the midnight played to the end, then the supper: a new round
    await until(p, () => sfTest.SHOW.run && (sfTest.SHOW.run.owner.jlDate.st.round || []).includes("midnight"), null, 60000);
    await until(p, () => sfTest.SHOW.run && (sfTest.SHOW.run.owner.jlDate.st.round || []).length === 0, null, 90000);
    const out = await p.evaluate(async () => {
      const clocks = new Set(), kiss = new Set(), t0 = performance.now();
      const frame = (n) => { const img = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] img.st`); return img ? img.style.transform : ""; };
      while (performance.now() - t0 < 60000 && kiss.size < 2) {
        const c = document.querySelector("[data-clock]");
        if (c) clocks.add(+c.dataset.clock);
        for (const n of ["parent", "partner"]) if (frame(n) === "translateX(-224px)") kiss.add(n);
        await T.sleep(100);
      }
      return { clocks: [...clocks], kiss: [...kiss].sort() };
    });
    assert.deepEqual(out.kiss, ["parent", "partner"], "the kiss again");
    assert.deepEqual(out.clocks, [2], "no second strike: the hands stay past twelve");
    assert.equal(await noFire(p), 0);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 240000 });

  h.test("31 Dec at dusk: the long supper, the three at the laid table, the clock near twelve", async (p) => {
    await until(p, () => document.querySelector("[data-clock]") && document.querySelector('[data-jl="table"]'), null, 15000);
    await seen(p, actor("kid"));
    await seen(p, actor("partner"));
    assert.deepEqual([await clockOf(p), await frameOf(p, "table"), await noFire(p)], [0, 1, 0]);
  }, { mode: "window", cfg: cfg("day", "rainy", "dusk"), timeout: 60000 });

  h.test("31 Dec at dusk in the rain: the supper is indoors, nobody under an umbrella", async (p) => {
    await seen(p, actor("parent"), 30000);
    const r = await umbrellas(p);
    assert.ok(r.actors >= 3, JSON.stringify(r));
    assert.deepEqual([r.shown, r.hidden], [0, 0], "no umbrella at all");
  }, { mode: "window", cfg: cfg("day", "rainy", "dusk"), timeout: 120000 });

  h.test("31 Dec in the afternoon rain: the parent walks under an umbrella and puts it away to lay the table", async (p) => {
    await seen(p, actor("parent"), 30000);
    const r = await umbrellas(p);
    assert.ok(r.shown > 0 && r.hidden > 0, `out on the walk, put away at the table: ${JSON.stringify(r)}`);
    assert.equal(await frameOf(p, "table"), 1, "laid");
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon"), timeout: 120000 });

  h.test("1 Jan by day: the postal worker brings a calendar; the door opens, the envelope is handed over; he leaves with it, the door shut again", async (p) => {
    await until(p, () => document.querySelector('[data-jl="door"]'), null, 15000);
    assert.equal(await frameOf(p, "door"), SPRIG, "shut, the sprig still there");
    await seen(p, actor("caller"));
    assert.ok(await holds(p, "caller", "calendar"), "a calendar in his hands");
    const doors = await p.evaluate(async (s) => {
      const out = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 60000) {
        const e = document.querySelector('[data-jl="door"]');
        if (e) out.add(+e.dataset.frame);
        if (document.querySelector(`${s} img[data-look="envelope"]`)) break;
        await T.sleep(100);
      }
      return [...out].sort();
    }, actor("caller"));
    assert.deepEqual(doors, [3, 4, 5], "shut, open with the envelope held out, open with the calendar taken");
    assert.ok(!(await holds(p, "caller", "calendar")), "the calendar handed over");
    await frameIs(p, "door", SPRIG, 5000);
    const after = await p.evaluate(async (s) => {
      const out = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 60000 && document.querySelector(s)) {
        const e = document.querySelector('[data-jl="door"]');
        if (e) out.add(+e.dataset.frame);
        await T.sleep(100);
      }
      return [...out];
    }, actor("caller"));
    assert.deepEqual(after, [SPRIG], "one stop only: the door stays shut while he walks on");
    assert.equal(await noFire(p), 0);
  }, { mode: "window", cfg: cfg("day:1", "snowy", "morning"), timeout: 120000 });

  h.test("1 Jan in the small hours: the table left laid, the clock past twelve, a parent walks quietly past", async (p) => {
    await until(p, () => document.querySelector("[data-clock]") && document.querySelector('[data-jl="table"]'), null, 15000);
    assert.deepEqual([await clockOf(p), await frameOf(p, "table"), await frameOf(p, "door")], [2, 1, SPRIG]);
    await seen(p, actor("parent"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("caller")), 0, "nobody calls in the night");
  }, { mode: "window", cfg: cfg("day:1", "rainy", "night", { rising: true }), timeout: 60000 });

  h.test("2 Jan: the wishes go on; a neighbour hands the parent a greeting card", async (p) => {
    await seen(p, actor("neighbour"));
    assert.ok(await holds(p, "neighbour", "greeting"), "the card in the neighbour's hand");
    await until(p, (s) => document.querySelector(`${s} img[data-look="greeting"]`), actor("parent"), 40000);
    assert.ok(!(await holds(p, "neighbour", "greeting")), "handed over");
    assert.equal(await frameOf(p, "door"), SPRIG);
  }, { mode: "window", cfg: cfg("after", "fog", "afternoon"), timeout: 90000 });

  h.test("on its real dates (2 Jan 2027 is the afterglow)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "after", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-02" } } });
});
