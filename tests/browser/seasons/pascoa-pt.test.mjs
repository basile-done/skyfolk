// pascoa-pt on the mock dashboard: on Good Friday the householder brings
// the salt cod to the table and it lies there after, the house still dull;
// on Holy Saturday morning she whitewashes the house front (dull to white)
// and from the afternoon she dresses the table step by step (the onion-skin
// pot, the lace cloth with three brown-red eggs, the vase); on Easter
// Sunday at dawn the doorstep is strewn in handfuls; in the morning the
// godmother brings the folar and the child takes it, then the visit (the
// boy with the hand bell and the man with the basket) stops at the door,
// which opens, and an egg goes into the basket; in the rain the visit
// walks under umbrellas; at dusk the child carries the folar home; on
// Monday the visit passes on and the door stays shut, and in the evening
// the two of it walk home; and on its real dates. Scrolling,
// dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pascoa-pt";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// Watch for ms: the frames a [data-pt] picture shows (by its data attribute), the actors seen.
const watch = (p, ms, what) => p.evaluate(async ([ms, what]) => {
  const out = { frames: {}, actors: [] }, t0 = performance.now();
  while (performance.now() - t0 < ms) {
    for (const [k, [sel, attr]] of Object.entries(what)) {
      const e = document.querySelector(sel), v = e ? +e.dataset[attr] : null, l = (out.frames[k] ||= []);
      if (v != null && l[l.length - 1] !== v) l.push(v);
    }
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) if (!out.actors.includes(a.dataset.sfActor)) out.actors.push(a.dataset.sfActor);
    if (what.until && out.frames.until && out.frames.until.includes(what.until[2])) break;
    await T.sleep(50);
  }
  return out;
}, [ms, what]);
const CASA = ['[data-pt="casa"]', "frame"], WHITE = ['[data-pt="casa"]', "white"], STREW = ['[data-pt="strew"]', "frame"], MESA = ['[data-pt="mesa"]', "frame"];

describe("pascoa-pt", () => {
  h.test("Good Friday: the householder brings the salt cod to the table, and it lies there; the house front still dull", async (p) => {
    await until(p, () => document.querySelector('[data-pt="mesa"]') && document.querySelector('[data-pt="casa"]'), null, 15000);
    const out = await watch(p, 30000, { mesa: MESA, white: WHITE, until: [...MESA, 1] });
    assert.deepEqual(out.frames.mesa, [0, 1], "bare, then the cod on its plate");
    assert.deepEqual(out.frames.white, [0], "dull");
    assert.deepEqual(out.actors, ["dona"], "only the householder");
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "morning"), timeout: 60000 });

  h.test("Holy Saturday morning: she whitewashes the house front, dull to white", async (p) => {
    await until(p, () => document.querySelector('[data-pt="casa"]'), null, 15000);
    const out = await watch(p, 30000, { white: WHITE, until: [...WHITE, 1] });
    assert.deepEqual(out.frames.white, [0, 1]);
    assert.ok(out.actors.includes("dona"));
  }, { mode: "window", cfg: cfg("lead:1", "partlycloudy", "morning"), timeout: 60000 });

  h.test("Holy Saturday afternoon: the table dressed step by step: the onion-skin pot, the lace cloth with three eggs, the vase", async (p) => {
    await until(p, () => document.querySelector('[data-pt="mesa"]'), null, 15000);
    const out = await watch(p, 40000, { mesa: MESA, white: WHITE, until: [...MESA, 4] });
    assert.deepEqual(out.frames.mesa, [0, 2, 3, 4]);
    assert.deepEqual(out.frames.white, [1], "the house is white by now");
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="mesa"] [data-egg]').length), 3, "three eggs on the dish");
  }, { mode: "window", cfg: cfg("lead:1", "cloudy", "afternoon"), timeout: 70000 });

  h.test("Easter Sunday at dawn: the doorstep strewn with petals and herbs, a handful at a time", async (p) => {
    await until(p, () => document.querySelector('[data-pt="strew"]'), null, 15000);
    const out = await watch(p, 30000, { strew: STREW, until: [...STREW, 3] });
    assert.deepEqual(out.frames.strew, [0, 1, 2, 3]);
    assert.deepEqual(out.actors, ["dona"]);
  }, { mode: "window", cfg: cfg("day", "windy", "dawn"), timeout: 60000 });

  h.test("Easter Sunday morning: the godmother brings the folar first; then the visit stops at the door, which opens, and an egg goes into the basket", async (p) => {
    await until(p, () => document.querySelector('[data-pt="casa"]'), null, 15000);
    await seen(p, actor("madrinha"));
    assert.equal(await p.evaluate(() => !document.querySelector('#skyfolk-show [data-sf-actor="sineta"]')), true, "the folar before the visit");
    await seen(p, actor("sineta"), 50000);
    const out = await p.evaluate(async () => {
      const t0 = performance.now(), fills = [], doors = new Set(), during = new Set();
      while (performance.now() - t0 < 40000) {
        const i = document.querySelector('#skyfolk-show [data-look="basket"] img');
        if (i) { const f = Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform || "translateX(0px)")[1]) / (i.width / 6)); if (fills[fills.length - 1] !== f) fills.push(f); }
        const c = document.querySelector('[data-pt="casa"]');
        if (c) doors.add(+c.dataset.frame);
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) during.add(a.dataset.sfActor);
        if (wb.pascoaPt && wb.pascoaPt.st.visited && fills.length > 1) break;
        await T.sleep(50);
      }
      return { fills, doors: [...doors], during: [...during] };
    });
    assert.ok(out.doors.some((f) => f >= 2), `the door opened (${out.doors})`);
    assert.deepEqual(out.fills, [2, 3], "an egg into the basket");
    assert.deepEqual(out.during.sort(), ["cesteiro", "sineta"], "only the boy and the man in the visit");
    assert.equal(await p.evaluate(() => wb.pascoaPt.st.visited), true);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("Easter Sunday afternoon: the godmother comes with the folar and the child takes it", async (p) => {
    await seen(p, actor("afilhada"));
    const out = await p.evaluate(async () => {
      const t0 = performance.now(), kid = new Set(), god = new Set();
      while (performance.now() - t0 < 30000) {
        const k = document.querySelector('#skyfolk-show [data-sf-actor="afilhada"] .fr img'), g = document.querySelector('#skyfolk-show [data-sf-actor="madrinha"] .fr img');
        if (k) kid.add(k.src);
        if (g) god.add(g.src);
        if (kid.size > 1 && god.size > 1) break;
        await T.sleep(50);
      }
      return { kid: kid.size, god: god.size };
    });
    assert.deepEqual(out, { kid: 2, god: 2 }, "the folar changes hands");
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 60000 });

  // The folar plays first (about 19 to 22 s), so the visit comes later than a default wait.
  h.test("Easter Sunday morning in the rain: the visit walks under umbrellas", async (p) => {
    await seen(p, actor("sineta"), 50000);
    await seen(p, `${actor("sineta")} [data-look="umbrella"]`, 5000);
    await seen(p, `${actor("cesteiro")} [data-look="umbrella"]`, 15000);
  }, { mode: "window", cfg: cfg("day", "rainy", "morning"), timeout: 90000 });

  h.test("Easter Sunday at dusk: the girl carries the folar home, alone", async (p) => {
    await seen(p, actor("afilhada"));
    const out = await watch(p, 4000, {});
    assert.deepEqual(out.actors, ["afilhada"]);
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk"), timeout: 60000 });

  h.test("Easter Monday evening: the boy with the bell and the man with the basket walk home", async (p) => {
    await seen(p, actor("sineta"));
    await seen(p, actor("cesteiro"));
  }, { mode: "window", cfg: cfg("after", "clear-night", "night", { rising: false }), timeout: 60000 });

  h.test("Easter Monday: the visit passes on; the door stays shut and the doorstep keeps some petals", async (p) => {
    await until(p, () => document.querySelector('[data-pt="casa"]'), null, 15000);
    await seen(p, actor("sineta"));
    const out = await watch(p, 15000, { casa: CASA, strew: STREW });
    assert.deepEqual(out.frames.casa, [0]);
    assert.deepEqual(out.frames.strew, [2]);
    assert.ok(out.actors.includes("cesteiro"));
  }, { mode: "window", cfg: cfg("after", "cloudy", "afternoon"), timeout: 60000 });

  h.test("on its real dates: Good Friday 2027 is the lead-up", async (p) => {
    await until(p, () => document.querySelector('[data-pt="casa"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysToDay]; }), [ID, "lead", 2]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-26", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
  h.test("on its real dates: Easter Monday 2027 is the afterglow", async (p) => {
    await until(p, () => document.querySelector('[data-pt="casa"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysFromDay]; }), [ID, "after", 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-29", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
