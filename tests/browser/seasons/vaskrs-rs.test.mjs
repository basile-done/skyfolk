// vaskrs-rs on the mock dashboard: on Good Friday the woman of the house
// sets the first red egg on its shelf, then nobody for a whole sequence; on
// Holy Saturday the basket fills one dyed egg at a time; on Easter Sunday at
// dawn the red egg is laid in the wash-water and the child washes; in the
// afternoon two eggs are tapped and one cracks; at dusk the child walks past
// with its egg; on Easter Monday a guest is given a dyed egg at the round
// bread, with no egg hunt, and at night walks home with it; on Tuesday the
// guest and the woman greet each other at the bread; over two windows of
// Good Friday the egg set in the first stands on its shelf in the second,
// with nobody; over two windows of Saturday the basket keeps its eggs; once
// the basket is full the woman sets the covered dish on the table; on cards
// with room for nobody the egg is still set and the basket still fills; in
// the rain whoever works at the pot, the basket or the table carries no
// umbrella (indoors), and the walk home is out of doors; and on its real dates. Scrolling, dialogs, keep-clear and
// teardown: the conformance suites and the eggs family's own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vaskrs-rs";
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
// The frame an image shows in its window (its translateX over the frame's width).
const FRAME = `(i, w) => Math.round(-parseFloat(/translateX\\((-?[\\d.]+)px/.exec(i.style.transform)[1]) / w) || 0`;
// One window of one sequence, as the schedule plays it: the date's marks
// preset (o.st), the cards' room capped (o.room px). → { done, st, actors
// (each actor seen, "+egg" or "+dish" when carrying one), fills (the
// basket's frames as they changed), decor (the show's things at the end) }.
const play = (p, part, o = {}) => p.evaluate(async ([part, o, F]) => {
  const frame = eval(F);
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  sfTest.SHOW.runMs = () => 1;
  await T.until(T.decorSettled, 30000, 50);
  if (o.st) wb.vkDate = { day: sfTest.DAY.of(wb._date()), st: o.st };
  const forPass = sfTest.DECOR.forPass;
  if (o.room) sfTest.DECOR.forPass = (w) => { const c = forPass.call(sfTest.DECOR, w); return Object.assign(c.map((k) => ({ ...k, room: Math.min(k.room, o.room) })), { clear: c.clear, root: c.root, standIn: c.standIn }); };
  const actors = new Set(), fills = [];
  let end = null;
  const r = Promise.race([wb.playSeasonal(`vaskrs-rs:${part}`), T.sleep(90000).then(() => "timeout")]).then((v) => { end = v; });
  let decor = [];
  while (end === null) {
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) actors.add(a.dataset.sfActor + (a.querySelector('[data-look="egg"]') ? "+egg" : a.querySelector('[data-look="dish"]') ? "+dish" : ""));
    const i = document.querySelector('[data-sf-decor="basket"] [data-basket] img'), f = i ? frame(i, i.width / 6) : -1;
    if (f >= 0 && fills[fills.length - 1] !== f) fills.push(f);
    const d = [...document.querySelectorAll("[data-vk]")].map((e) => e.dataset.vk);
    if (d.length) decor = d;
    await T.sleep(50);
  }
  await r;
  sfTest.DECOR.forPass = forPass;
  return { done: end, st: { ...wb.vkDate.st }, actors: [...actors].sort(), fills, decor: [...new Set(decor)].sort() };
}, [part, o, FRAME]);

describe("vaskrs-rs", () => {
  h.test("Good Friday: the woman of the house sets the first red egg on its shelf, then nobody for a whole sequence", async (p) => {
    await until(p, () => T.decor("shelf").length === 1 && T.decor("pot").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="shelf"] [data-guard]').length), 0, "the shelf empty");
    await seen(p, actor("mother"));
    await until(p, () => document.querySelector('[data-sf-decor="shelf"] [data-guard]'), null, 40000);
    assert.equal(await p.evaluate(() => wb.vkDate.st.guard), true, "marked as it is set");
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="mother"]'), null, 20000);
    const out = await p.evaluate(async () => {
      let actors = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 12000) { actors = Math.max(actors, document.querySelectorAll("#skyfolk-show [data-sf-actor]").length); await T.sleep(100); }
      return { actors, guard: document.querySelectorAll('[data-sf-decor="shelf"] [data-guard]').length };
    });
    assert.deepEqual(out, { actors: 0, guard: 1 }, "quiet, the egg on its shelf");
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "afternoon"), timeout: 90000 });

  h.test("Holy Saturday: dyed eggs carried from the pot, the basket filling one at a time", async (p) => {
    await until(p, () => document.querySelector('[data-sf-decor="basket"] [data-basket] img') && T.decor("pot").length, null, 15000);
    await seen(p, `${actor("mother")} [data-look="egg"]`, 30000);
    const fills = await p.evaluate(async (F) => {
      const frame = eval(F), out = [], t0 = performance.now();
      while (performance.now() - t0 < 50000) {
        const i = document.querySelector('[data-sf-decor="basket"] [data-basket] img'), f = i ? frame(i, i.width / 6) : -1;
        if (f >= 0 && out[out.length - 1] !== f) out.push(f);
        if (f >= 3) break;
        await T.sleep(50);
      }
      return out;
    }, FRAME);
    assert.deepEqual(fills.slice(0, 4), [0, 1, 2, 3], "one at a time");
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "morning"), timeout: 90000 });

  h.test("Easter Sunday at dawn: the red egg laid in the bowl of water with sprigs, then the child washes in it", async (p) => {
    await until(p, () => document.querySelector('[data-vk="basin"]'), null, 15000);
    assert.equal(await p.evaluate(() => document.querySelector('[data-vk="basin"]').dataset.frame), "0", "water only");
    await seen(p, `${actor("mother")} [data-look="egg"]`, 20000);
    await until(p, () => document.querySelector('[data-sf-decor="basin"] [data-guard]'), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelector('[data-vk="basin"]').dataset.frame), "1", "the sprigs");
    await seen(p, actor("child"), 30000);
    await until(p, () => wb.vkDate.st.washed === true, null, 30000);
  }, { mode: "window", cfg: cfg("day:0", "sunny", "dawn"), timeout: 120000 });

  h.test("Easter Sunday afternoon: the woman and the child tap their eggs at the basket and one cracks", async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-look="egg"]').length === 2, null, 30000);
    const out = await p.evaluate(async (F) => {
      const frame = eval(F), t0 = performance.now();
      let whole = 0, cracked = 0;
      while (performance.now() - t0 < 15000 && !cracked) {
        const f = [...document.querySelectorAll('#skyfolk-show [data-look="egg"] img')].map((i) => frame(i, i.parentNode.offsetWidth));
        whole = Math.max(whole, f.filter((x) => x < 5).length);
        cracked = Math.max(cracked, f.filter((x) => x >= 5 && x < 10).length);
        await T.sleep(50);
      }
      return { whole, cracked };
    }, FRAME);
    assert.equal(out.whole, 2, "both whole at first");
    assert.equal(out.cracked, 1, "one cracked");
  }, { mode: "window", cfg: cfg("day:0", "cloudy", "afternoon"), timeout: 90000 });

  h.test("Easter Sunday at dusk: the child walks past with the egg that held", async (p) => {
    await seen(p, `${actor("child")} [data-look="egg"]`, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor]').length), 1, "the child alone");
  }, { mode: "window", cfg: cfg("day:0", "sunny", "dusk"), timeout: 60000 });

  h.test("Easter Monday: the round bread; a guest is given a dyed egg; no hidden eggs and no hunt", async (p) => {
    await until(p, () => document.querySelector('[data-vk="bread"]'), null, 15000);
    await seen(p, `${actor("guest")} [data-look="egg"]`, 30000);
    assert.equal(await p.evaluate(() => wb.vkDate.st.visit), true, "the visit marked");
    const out = await p.evaluate(async () => {
      let child = false, eggs = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 20000) {
        child ||= !!document.querySelector('#skyfolk-show [data-sf-actor="child"]');
        eggs = Math.max(eggs, document.querySelectorAll('[data-sf-decor="eggs"]').length);
        await T.sleep(100);
      }
      return { child, eggs };
    });
    assert.deepEqual(out, { child: false, eggs: 0 });
  }, { mode: "window", cfg: cfg("day:1", "sunny", "afternoon"), timeout: 90000 });

  h.test("Easter Monday night: the guest walks home with the egg, alone", async (p) => {
    await seen(p, `${actor("guest")} [data-look="egg"]`, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor]').length), 1);
  }, { mode: "window", cfg: cfg("day:1", "clear-night", "night", { rising: false }), timeout: 60000 });

  h.test("Easter Tuesday: the guest and the woman of the house meet at the bread and greet each other", async (p) => {
    await until(p, () => document.querySelector('[data-vk="bread"]'), null, 15000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="guest"]') && document.querySelector('#skyfolk-show [data-sf-actor="mother"]'), null, 30000);
    const bows = await p.evaluate(async () => {
      const t0 = performance.now();
      let n = 0;
      while (performance.now() - t0 < 15000 && n < 2) {
        n = Math.max(n, [...document.querySelectorAll('#skyfolk-show [data-sf-actor] .sq')].filter((e) => e.getAnimations().some((a) => /scale\(1\.04/.test(JSON.stringify(a.effect.getKeyframes())))).length);
        await T.sleep(50);
      }
      return n;
    });
    assert.equal(bows, 2, "both bow their heads");
  }, { mode: "window", cfg: cfg("day:2", "cloudy", "morning"), timeout: 90000 });

  h.test("over two windows of Good Friday: the egg set in the first stands on its shelf from the start of the second, and nobody comes", async (p) => {
    const r = await p.evaluate(async () => {
      sfTest.SHOW.stop();
      sfTest.SHOW.FIRST = 1e9;
      sfTest.SHOW.runMs = () => 1;
      wb.setPreview({ date: "2028-04-14", condition: "sunny", phase: "morning" });
      await T.until(T.decorSettled, 30000, 50);
      const first = await Promise.race([wb.playSeasonal("vaskrs-rs:lead:0"), T.sleep(90000).then(() => "timeout")]);
      await T.until(() => !T.stage() && !document.querySelector('[data-sf-decor="shelf"]'), 10000);
      const out = { first, guard: wb.vkDate.st.guard, actors: 0 };
      let done = false;
      const second = wb.playSeasonal("vaskrs-rs:lead:0").then(() => { done = true; });
      await T.until(() => document.querySelector('[data-sf-decor="shelf"]'), 15000, 20);
      out.atStart = !!document.querySelector('[data-sf-decor="shelf"] [data-guard]');
      while (!done) { out.actors = Math.max(out.actors, document.querySelectorAll("#skyfolk-show [data-sf-actor]").length); await T.sleep(100); }
      await second;
      return out;
    });
    assert.deepEqual(r, { first: true, guard: true, actors: 0, atStart: true });
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-04-14", condition: "sunny", phase: "morning" } }, timeout: 240000 });

  h.test("over two windows of Holy Saturday: the eggs put in the basket in the first are there from the start of the second, which adds to them", async (p) => {
    const a = await play(p, "lead:1", { st: { guard: true } });
    assert.equal(a.done, true);
    assert.ok(a.st.dyed >= 1 && a.st.dyed < 5, `dyed in the first: ${a.st.dyed}`);
    const b = await play(p, "lead:1");
    assert.equal(b.fills[0], a.st.dyed, `kept (${b.fills})`);
    assert.ok(b.fills.every((f) => f >= a.st.dyed), `never fewer (${b.fills})`);
    assert.ok(b.st.dyed > a.st.dyed, "more put in");
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "morning"), timeout: 240000 });

  h.test("Holy Saturday, the basket full: the woman carries the covered dish to the table and sets it down", async (p) => {
    const r = await play(p, "lead:1", { st: { guard: true, dyed: 5 } });
    assert.ok(r.actors.includes("mother+dish"), `${r.actors}`);
    assert.equal(r.st.food, true);
    assert.ok(r.decor.includes("dish"), `${r.decor}`);
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "afternoon"), timeout: 120000 });

  h.test("cards with room for nobody: in the rain the red egg is still set on Good Friday and the basket still fills on Saturday", async (p) => {
    const fri = await play(p, "lead:0", { room: 16, st: {} });
    assert.deepEqual([fri.st.guard, fri.actors], [true, []], "set, with nobody walking");
    const sat = await play(p, "lead:1", { room: 16, st: { guard: true } });
    assert.ok(sat.st.dyed >= 3, `filled: ${sat.st.dyed}`);
    assert.deepEqual(sat.actors, []);
  }, { mode: "window", cfg: cfg("lead:0", "rainy", "afternoon"), timeout: 240000 });

  h.test("in the rain the eggs are carried from the pot to the basket indoors: no umbrella", async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show [data-sf-actor]"), null, 30000);
    const r = await umbrellas(p);
    assert.ok(r.actors >= 1, JSON.stringify(r));
    assert.deepEqual([r.shown, r.hidden], [0, 0], "no umbrella at all");
  }, { mode: "window", cfg: cfg("lead:1", "rainy", "afternoon"), timeout: 120000 });

  h.test("in the rain the guest walking home at night is out of doors: under an umbrella", async (p) => {
    await seen(p, actor("guest"), 30000);
    const r = await umbrellas(p);
    assert.ok(r.shown > 0, JSON.stringify(r));
  }, { mode: "window", cfg: cfg("day:1", "rainy", "night"), timeout: 120000 });

  h.test("on its real dates: Good Friday 2028 is the first lead-up day, with the pot", async (p) => {
    await until(p, () => document.querySelector('[data-vk="pot"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysToDay]; }), [ID, "lead", 2]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-04-14", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
  h.test("on its real dates: Easter Tuesday 2028 is the third day, with the bread", async (p) => {
    await until(p, () => document.querySelector('[data-vk="bread"]'), null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 2]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-04-18", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
