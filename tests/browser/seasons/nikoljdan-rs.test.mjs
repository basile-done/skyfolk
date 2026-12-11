// nikoljdan-rs on the mock dashboard: on the eve the woman of the house
// puts the ornaments on the dough and bakes it, the board ending with the
// baked bread; before dawn on the day the bread and the wheat are set on
// the bare table; in the morning the host and the eldest guest light the
// candle and break the bread; in the afternoon in rain two guests fold
// their umbrellas at the door, which opens and shuts again; in the evening
// they come out of it while the candle burns; in snow the roof's snow sits
// on the house front; at dusk the open door's warm light; with no card to
// walk on the host waves from the door; and on its real dates, the eve's stove and
// board gone once the day's table stands.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "nikoljdan-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, preview) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// Watch for ms: the actors seen, the table's frames (its data.f as it
// changed), the board's and the door's, and whether an umbrella was still
// shown when the door first opened.
const watch = (p, ms) => p.evaluate(async (ms) => {
  const out = { actors: new Set(), table: [], board: [], door: [], umbrellaAtDoor: null, maxGuests: 0 };
  const push = (list, v) => { if (v != null && list[list.length - 1] !== v) list.push(v); };
  const t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const nk = (sfTest.SHOW.run && sfTest.SHOW.run.nk) || {};
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) out.actors.add(a.dataset.sfActor);
    out.maxGuests = Math.max(out.maxGuests, [...document.querySelectorAll('#skyfolk-show [data-sf-actor="guest"]')].filter((a) => +getComputedStyle(a).opacity > 0.5).length);
    push(out.table, nk.table && !nk.table.dead ? nk.table.data.f : null);
    push(out.board, nk.board && !nk.board.dead ? nk.board.data.f : null);
    const f = nk.door && !nk.door.dead ? nk.door.data.f : null;
    push(out.door, f);
    if (f >= 2 && out.umbrellaAtDoor === null) out.umbrellaAtDoor = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="guest"] [data-look="umbrella"]')].some((u) => +getComputedStyle(u).opacity > 0.1);
    await T.sleep(50);
  }
  return { ...out, actors: [...out.actors].sort() };
}, ms);

describe("nikoljdan-rs", () => {
  h.test("the eve: the stove and the board; the woman of the house puts on the ornaments one by one and bakes the bread", async (p) => {
    await until(p, () => T.decor("stove").length === 1 && T.decor("board").length === 1, null, 15000);
    await seen(p, actor("hostess"));
    const w = await watch(p, 30000);
    assert.deepEqual(w.board.slice(0, 6), [0, 1, 2, 3, 4, 5], "dough, braid, dove, wheat ear, in the stove, baked");
    assert.deepEqual(w.actors, ["hostess"]);
    assert.equal(await p.evaluate(() => !!document.querySelector('[data-sf-decor="stove"] .ember-g')), true, "the stove's glow");
  }, { mode: "window", cfg: cfg("lead", { condition: "cloudy", phase: "morning" }), timeout: 90000 });

  h.test("before dawn on the day: the bare table laid with the bread and the bowl of wheat; the candle not lit", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
    await seen(p, actor("hostess"));
    const w = await watch(p, 16000);
    assert.deepEqual(w.table.slice(0, 2), [0, 1], "bare, then laid (each sequence starts from the bare table)");
    assert.deepEqual(w.actors, ["host", "hostess"]);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the morning: the host lights the candle, he and the eldest guest turn the bread and break it", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
    await seen(p, actor("elder"));
    const w = await watch(p, 18000);
    assert.equal(w.table[0], 1, "laid, unlit");
    assert.ok(w.table.includes(2) || w.table.includes(3), `lit: ${w.table}`);
    assert.ok(w.table.includes(4) || w.table.includes(5), `turned: ${w.table}`);
    const lit = w.table.findIndex((f) => f === 2 || f === 3);
    assert.ok(w.table.slice(lit).some((f) => f === 6 || f === 7), `broken after it was lit: ${w.table}`);
    assert.deepEqual(w.actors, ["elder", "host"]);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 60000 });

  h.test("the afternoon in rain: two guests reach the door, fold their umbrellas, the door opens on the host and shuts again", async (p) => {
    await until(p, () => T.decor("door").length === 1 && T.decor("table").length === 1, null, 15000);
    await seen(p, actor("guest"));
    const w = await watch(p, 40000);
    assert.equal(w.maxGuests, 2);
    assert.ok(w.door.some((f) => f >= 2), `the door opened: ${w.door}`);
    const open = w.door.findIndex((f) => f >= 2);
    assert.ok(w.door.slice(open).includes(0), `shut again: ${w.door}`);
    assert.equal(w.umbrellaAtDoor, false, "umbrellas down before the door opens");
    assert.ok(w.table.every((f) => f >= 6), "the candle burning, the bread broken");
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the evening: the guests come out of the door and leave; the candle burns", async (p) => {
    await until(p, () => T.decor("door").length === 1, null, 15000);
    await seen(p, actor("guest"));
    const w = await watch(p, 16000);
    assert.equal(w.maxGuests, 2);
    assert.ok(w.door.some((f) => f >= 2));
    assert.ok(w.table.length && w.table.every((f) => f >= 6));
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("the afternoon in snow: the roof's snow at the house front's own offset; the guests reach the door", async (p) => {
    await until(p, () => document.querySelector('[data-sf-decor="door"] [data-snow]'), null, 15000);
    const at = await p.evaluate(() => {
      const b = document.querySelector('[data-sf-decor="door"]'), d = b.querySelector("[data-door]").getBoundingClientRect(), s = b.querySelector("[data-snow]").getBoundingClientRect();
      return [Math.round(s.left - d.left), Math.round(s.top - d.top)];
    });
    assert.deepEqual(at, [0, 0], "the overlay on the roof, not beside it");
    await seen(p, actor("guest"));
    const w = await watch(p, 40000);
    assert.ok(w.door.some((f) => f >= 2), `the door opened: ${w.door}`);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "afternoon", temperature: -3 }), timeout: 90000 });

  h.test("at dusk the open door shows its warm light", async (p) => {
    await until(p, () => T.decor("door").length === 1, null, 15000);
    await until(p, () => document.querySelector('[data-sf-decor="door"] [data-door-glow]'), null, 60000);
    const wide = await p.evaluate(() => {
      const b = document.querySelector('[data-sf-decor="door"]'), g = b.querySelector("[data-door-glow]").getBoundingClientRect(), d = b.querySelector("[data-door]").getBoundingClientRect();
      return g.width * 0.35 * 2 - d.width;
    });
    assert.ok(wide >= 16, `the light shows round the house: ${wide} px`);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "dusk" }), timeout: 90000 });

  // One row of cards right under the strip: they stand in for the decorations,
  // but no figure walks on them (the core's rule), so the guests pass along
  // the bottom while the host opens the door and waves.
  h.test("with no card to walk on the house still stands; the host waves from the door as the guests pass", async (p) => {
    await until(p, () => T.decor("door").length === 1 && T.decor("table").length === 1, null, 15000);
    const w = await watch(p, 16000);
    assert.ok(w.actors.includes("guest"), `the guests: ${w.actors}`);
    assert.ok(w.door.includes(4), `the wave: ${w.door}`);
    assert.equal(w.door[w.door.length - 1], 0, `shut again: ${w.door}`);
  }, { mode: "window", query: { sections: "1", tiles: "2", cols: "1", stack: "0" }, cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("on its real dates: 18 December 2027 is the lead-up with the stove, the 19th the day with the table", async (p) => {
    await until(p, () => T.decor("stove").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
    await p.evaluate(() => wb.setPreview({ date: "2027-12-19", condition: "sunny", phase: "afternoon" }));
    await until(p, () => T.decor("table").length === 1, null, 60000);
    await until(p, () => T.decor("stove").length === 0 && T.decor("board").length === 0, null, 5000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-18", condition: "sunny", phase: "afternoon" } }, timeout: 120000 });
});
