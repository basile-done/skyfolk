// easter-gb on the mock dashboard: on Good Friday someone sits at the table,
// takes a bun, splits it clear of the others, toasts it and eats it, with
// nothing thrown, and in the afternoon never touches the toaster; on the
// Saturday an egg is lowered into the pot and set gold in the bowl; on Easter
// Sunday a grown-up hands a child a foil egg that is unwrapped and eaten,
// and a child picks the eggs out of the garden as it reaches them; on Easter
// Monday the eggs roll down the slope, the first farther, the children after
// them, and in the evening the eggs picked up stay picked; the crowd by the
// weather; what rain, snow, fog, frost and heat change; and a date that
// changes while the show plays. Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "easter-gb";
// The length of the lead-up, from the show's own line: the tests of a day it no longer has are skipped.
const LEAD = +/GB_PARTS = \{ lead: \{ days: (\d+)/.exec(fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8"))[1];
const FRIDAY = `lead:${LEAD - 2}`, SATURDAY = `lead:${LEAD - 1}`;
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const run = (part, condition, phase, o = {}) => ({ mode: "window", cfg: cfg(part, condition, phase, o), timeout: 90000 });
// The demo dashboard at phone width: its cards are as narrow as a real one's.
const onPhone = (...a) => ({ ...run(...a), query: { demo: "home" }, viewport: PHONE });

// Samples the stage and the decorations every 40 ms until `done` says so or
// ms pass; → the samples, each { t, grownup, kids, eggs, gb: {name: [rect+data]} }.
const watch = (p, ms, done = "() => false") => p.evaluate(async ([ms, done]) => {
  const stop = eval(done), out = [], t0 = performance.now();
  const rect = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.bottom, l: r.left, r: r.right, top: r.top, op: +getComputedStyle(e).opacity }; };
  const frame = (e) => { const i = e.querySelector("img"); const m = /translateX\((-?[\d.]+)px/.exec(i.style.transform); return m ? Math.round(-parseFloat(m[1]) / (i.getBoundingClientRect().height && parseFloat(getComputedStyle(e).width))) : 0; };
  while (performance.now() - t0 < ms) {
    const s = { t: performance.now() - t0, grownup: [], child: [], egg: [], gb: {}, particles: [], stray: 0 };
    for (const n of ["grownup", "child", "egg"]) for (const e of document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`)) s[n].push({ ...rect(e), looks: [...e.querySelectorAll("[data-look]")].map((q) => q.dataset.look), glow: !!e.querySelector(".glow"), mouth: e.querySelector('[data-look="bite"]') && rect(e.querySelector('[data-look="bite"]')) });
    for (const e of document.querySelectorAll("[data-gb]")) (s.gb[e.dataset.gb] ||= []).push({ ...rect(e), data: { ...e.dataset }, f: e.querySelector("img") ? frame(e) : 0 });
    s.held = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="child"] [data-look="egg"]')].map(rect);
    s.hand = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="grownup"] [data-look="egg"]')].map((e) => ({ ...rect(e), f: frame(e) }));
    s.stray = [...document.querySelectorAll("#skyfolk-show img")].filter((e) => !e.closest("[data-sf-actor]") && !e.closest("[data-gb]")).length;
    s.air = document.querySelectorAll("#skyfolk-show [data-gb]").length;
    for (const e of document.querySelectorAll("#skyfolk-show .pt")) s.particles.push(getComputedStyle(e).backgroundColor);
    out.push(s);
    if (stop(out)) break;
    await T.sleep(40);
  }
  return out;
}, [ms, done]);
const first = (log, f) => log.findIndex(f);
const biting = (s) => s.grownup.some((g) => g.looks.includes("bite"));
const BITTEN = `(o) => o.some((s) => s.grownup.some((g) => g.looks.includes("bite"))) && !o[o.length - 1].grownup.some((g) => g.looks.includes("bite"))`;
const has = (name) => (s) => !!s.gb[name];

describe("easter-gb: Good Friday", { skip: LEAD < 2 }, () => {
  h.test("someone sits at the table and takes a bun, splits it, toasts the halves, butters and eats it, in that order", async (p) => {
    await until(p, () => document.querySelector('[data-gb="table"]'), null, 15000);
    const log = await watch(p, 30000, BITTEN);
    const at = [
      first(log, has("bun")),
      first(log, has("open")),
      first(log, (s) => s.gb.halves && s.gb.halves[0].data.state === "split"),
      first(log, (s) => s.gb.toaster && s.gb.toaster[0].data.state === "1"),
      first(log, (s) => s.gb.toaster && s.gb.toaster[0].data.state === "2"),
      first(log, (s) => s.gb.halves && s.gb.halves[0].data.state === "buttered"),
      first(log, biting),
    ];
    assert.ok(at.every((i) => i >= 0), `every step seen: ${at}`);
    assert.deepEqual(at, [...at].sort((a, b) => a - b), `in order: ${at}`);
    const s = log[at[0]], bun = s.gb.bun[0], table = s.gb.table[0], who = s.grownup[0];
    assert.ok(bun.x > table.l && bun.x < table.r && bun.y < table.y - 8 && bun.y > table.top - 4, "the bun lies on the table");
    assert.ok(who.l < table.l + 20 && Math.abs(who.y - table.y) <= 6, "sitting at the chair, the table's left end");
    const mouth = log[at[6]].grownup[0];
    assert.ok(mouth.mouth.y < mouth.y - 10 && mouth.mouth.x > mouth.x, "the bite is up at the face, in front");
    assert.equal(log[at[4]].gb.toaster[0].f, 2, "the popped toaster's picture");
    for (const q of log) for (const n of ["halves", "open"]) for (const e of q.gb[n] || []) assert.ok(e.r <= q.gb.pile[0].l + 1, `${n} clear of the other buns: ${e.r}, ${q.gb.pile[0].l}`);
    assert.ok(log.every((q) => !q.stray && !q.air), "nothing thrown through the air");
  }, run(FRIDAY, "sunny", "morning"));

  h.test("in the afternoon the toaster is left alone, and the bun is split and eaten as it is", async (p) => {
    await until(p, () => document.querySelector('[data-gb="table"]'), null, 15000);
    const log = await watch(p, 30000, BITTEN);
    assert.ok(first(log, biting) > first(log, (s) => s.gb.halves && s.gb.halves[0].data.state === "split"), "split, then eaten");
    assert.ok(log.every((s) => !s.gb.toaster || (s.gb.toaster[0].data.state === "0" && s.gb.toaster[0].f === 0)), "the toaster untouched");
    assert.ok(log.every((s) => !s.gb.halves || s.gb.halves[0].data.state === "split"), "never toasted or buttered");
    assert.ok(log.every((s) => !s.stray && !s.air), "nothing thrown through the air");
  }, run(FRIDAY, "cloudy", "afternoon"));

  h.test("in rain the one at the table is indoors: no umbrella", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="grownup"]'), null, 20000);
    const log = await watch(p, 3000);
    assert.ok(log.some((s) => s.grownup.length));
    assert.ok(log.every((s) => s.grownup.every((g) => !g.looks.includes("umbrella"))));
  }, run(FRIDAY, "rainy", "morning"));
});

describe("easter-gb: the Saturday", { skip: LEAD < 1 }, () => {
  h.test("an egg is lowered into the pot, the pot steams, and it comes out gold and is set in the bowl, which held none before; nothing is thrown; the bowl full, someone sits by it", async (p) => {
    await until(p, () => document.querySelector('[data-gb="bowl"]'), null, 15000);
    assert.equal(await p.evaluate(() => document.querySelector('[data-gb="bowl"]').dataset.n), "0", "the bowl empty at first");
    const log = await watch(p, 30000, `(o) => o.some((s) => s.gb.bowl && s.gb.bowl[0].data.n === "1")`);
    const pot = log[0].gb.pot[0], steam = first(log, has("steam")), full = first(log, (s) => s.gb.bowl[0].data.n === "1");
    assert.ok(steam > 0 && full > steam, "the bowl fills only after the boiling");
    const dips = (l) => l.filter((s) => s.gb.dipped && s.gb.dipped[0].op > 0.05).map((s) => s.gb.dipped[0]), down = dips(log.slice(0, steam)), up = dips(log.slice(steam));
    assert.ok(down.length > 5 && up.length > 5, `seen going in and coming out: ${down.length}, ${up.length}`);
    for (const e of [...down, ...up]) assert.ok(e.l > pot.l && e.r < pot.r, "over the pot, never beside it");
    assert.ok(down.every((e) => e.data.egg === "1") && down.at(-1).y - down[0].y >= 6, "in its onion skins, downwards");
    assert.ok(up.every((e) => e.data.egg === "2") && up[0].y - up.at(-1).y >= 6, "gold, upwards");
    assert.ok(log.some((s) => s.gb.filling && s.gb.filling[0].f === 1 && Math.abs(s.gb.filling[0].x - s.gb.bowl[0].x) < 1), "it fades into its place in the bowl");
    assert.ok(log.every((s) => !s.stray && !s.air), "nothing thrown through the air");
    assert.equal(log[full].gb.bowl[0].f, 1, "the bowl's picture with one egg");
    // three done: the next sequence sets the fourth, then someone only sits there
    await p.evaluate(() => { wb.gbDate.st = { boiled: 3 }; });
    await until(p, () => document.querySelector('[data-gb="bowl"]').dataset.n === "4", null, 40000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="grownup"]'), null, 15000);
    const later = await watch(p, 20000, `(o) => o.filter((s) => s.grownup.some((g) => g.op > 0.9)).length > 60`);
    assert.ok(later.filter((s) => s.grownup.some((g) => g.op > 0.9)).length > 60, "someone sits there again");
    assert.ok(later.every((s) => s.gb.bowl[0].data.n === "4" && !s.gb.raws && !s.gb.dipped && !s.gb.steam && s.grownup.every((g) => !g.looks.includes("egg"))), "the bowl full, no egg left to do");
  }, run(SATURDAY, "sunny", "morning"));
});

describe("easter-gb: Easter Sunday", () => {
  h.test("a grown-up hands a child a foil egg, the child unwraps it and eats it; both beside the table, never through it", async (p) => {
    await until(p, () => document.querySelector('[data-gb="gift"]'), null, 25000);
    const log = await watch(p, 20000, `(o) => o.length > 20 && !o[o.length - 1].gb.gift && !o[o.length - 6].gb.gift`);
    const gifts = log.filter((s) => s.gb.gift && s.child.length && s.grownup.length);
    const g0 = gifts[0], end = gifts.at(-1);
    assert.ok(Math.abs(g0.gb.gift[0].x - g0.grownup[0].x) < 30, "it starts in the grown-up's hand");
    assert.ok(Math.abs(end.gb.gift[0].x - end.child[0].x) < 30, "and ends at the child's");
    const frames = [...new Set(gifts.map((s) => s.gb.gift[0].f))];
    const kinds = [...new Set(frames.map((f) => (f < 4 ? "foil" : f < 8 ? "half" : ["whole", "bitten", "less", "scrap"][f - 8])))];
    assert.deepEqual(kinds, ["foil", "half", "whole", "bitten", "less", "scrap"], `frames ${frames}`);
    for (const s of gifts.filter((q) => q.gb.gift[0].f > 8)) assert.ok(Math.abs(s.gb.gift[0].x - s.child[0].x) - (s.gb.gift[0].r - s.gb.gift[0].l) / 2 >= 4, "the egg being eaten is in front of the face, not over it");
    for (const s of gifts) {
      const t = s.gb.table[0];
      for (const a of [...s.child, ...s.grownup]) if (Math.abs(a.y - t.y) < 8) assert.ok(a.r <= t.l + 6 || a.l >= t.r - 6, `beside the table: ${a.l}-${a.r}, table ${t.l}-${t.r}`);
    }
  }, run("day:0", "sunny", "dusk"));

  h.test("in the garden a child picks up each egg as it reaches it, and the basket fills; in rain under an umbrella", async (p) => {
    await until(p, () => document.querySelectorAll('[data-gb="hidden"]').length === 3, null, 20000);
    const log = await watch(p, 45000, `(o) => !o[o.length - 1].gb.hidden && o.some((s) => s.gb.found)`);
    let gone = 0;
    for (let i = 1; i < log.length; i++) for (const e of log[i - 1].gb.hidden || []) {
      if ((log[i].gb.hidden || []).some((q) => q.data.n === e.data.n)) continue;
      const kid = log[i].child.find((c) => Math.abs(c.x - e.x) < 30 && Math.abs(c.y - e.y) < 30);
      assert.ok(kid, `egg ${e.data.n} taken with the child there`);
      assert.ok(kid.looks.includes("umbrella"), "under an umbrella");
      gone++;
    }
    assert.equal(gone, 3, "all three");
  }, run("day:0", "rainy", "afternoon"));
});

describe("easter-gb: the small hours", () => {
  h.test("before Easter Sunday the foil eggs stand on the table, nobody is there and nothing moves", async (p) => {
    await until(p, () => document.querySelectorAll('[data-gb="foil"]').length === 3, null, 20000);
    await watch(p, 1200); // grown in
    const log = await watch(p, 8000), at = (s) => s.gb.foil.map((e) => [Math.round(e.x), Math.round(e.y), e.f].join()).join(" ");
    assert.ok(log.every((s) => !s.grownup.length && !s.child.length && !s.stray), "nobody, nothing in the air");
    assert.ok(log.every((s) => at(s) === at(log[0])), "the eggs stand still");
  }, run("day:0", "clear-night", "night", { rising: true }));

  for (const [name, part, seen, skip] of [["Good Friday: the table with the buns", FRIDAY, "pile", LEAD < 2], ["the Saturday: the pot and the empty bowl", SATURDAY, "pot", LEAD < 1], ["Easter Monday: the hill, no crowd", "day:1", "slope", false]]) {
    h.test(`${name}, nobody there, nothing moves`, async (p) => {
      await until(p, (k) => document.querySelector(`[data-gb="${k}"]`), seen, 20000);
      await watch(p, 1200); // grown in
      const log = await watch(p, 5000), at = (s) => JSON.stringify(Object.entries(s.gb).map(([k, l]) => [k, l.map((e) => [Math.round(e.x), Math.round(e.y), e.f])]));
      assert.ok(log.every((s) => !s.grownup.length && !s.child.length && !s.stray && !s.air && !s.gb.crowd), "nobody, nothing in the air");
      assert.ok(log.every((s) => at(s) === at(log[0])), "everything stands still");
    }, { ...run(part, "clear-night", "night", { rising: true }), skip });
  }
});

// The date changes while a window that was not forced plays: the days of 2027 from the first one the show has.
const DAYS = [["2027-03-26", "pile"], ["2027-03-27", "pot"], ["2027-03-28", "foil"], ["2027-03-29", "slope"]].slice(2 - LEAD);
const wx = (date, phase = "night") => ({ condition: phase === "night" ? "clear-night" : "sunny", phase, rising: true, date });
describe("easter-gb: the date changes inside a window", () => {
  h.test("each day finds its own things: the table laid anew, the table and the garden gone on Monday before the hill comes", async (p) => {
    const NAMES = ["pile", "pot", "foil", "slope"];
    await until(p, () => (window.gbRun = sfTest.SHOW.run), null, 30000);
    for (const [date, seen] of DAYS) {
      // on Sunday by day, so that the garden stands too
      const w = wx(date, seen === "foil" ? "morning" : "night");
      if (date !== DAYS[0][0] || seen === "foil") await p.evaluate((w) => wb.setPreview(w), w);
      const log = await watch(p, 45000, `(o) => { const s = o[o.length - 1]; return s.gb["${seen}"] && ${seen === "foil" ? "s.gb.hidden" : "true"} && o.length > 5; }`);
      const s = log.at(-1), on = NAMES.filter((n) => s.gb[n]);
      assert.deepEqual(on, [seen], `${date}: ${on}`);
      if (seen === "foil") assert.equal(s.gb.hidden.length, 3, "the garden with its eggs");
      if (seen === "slope") assert.ok(!s.gb.table && !s.gb.tuft && log.every((q) => !(q.gb.table && q.gb.slope)), "never the table and the hill together");
      if (seen === "pot") assert.deepEqual([s.gb.bowl[0].data.n, !!s.gb.toaster], ["0", false], "an empty bowl, no toaster");
      assert.ok(await p.evaluate(() => sfTest.SHOW.run === window.gbRun), `${date}: still the same window`);
    }
  }, { mode: "window", cfg: { ...only(ID), breaks: true, play_minutes: 5, preview: wx(DAYS[0][0]) }, timeout: 200000 });
});

describe("easter-gb: no room for a figure on the cards", () => {
  h.test("on Monday evening the child strolls by with nowhere to pick the eggs, and the evening goes on", async (p) => {
    await p.evaluate(() => { sfTest.DECOR.forDecor = () => []; }); // before the show looks for its cards
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="child"]'), null, 20000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-gb]").length), 0, "no hill");
    await until(p, () => wb.gbDate.st.picked === 3, null, 15000);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="child"] [data-look="egg"]').length === 2, null, 30000);
  }, run("day:1", "clear-night", "night", { rising: false }));

  h.test("on Easter Sunday the child strolls by the garden once, and the day goes back to the gifts", async (p) => {
    await p.evaluate(() => { sfTest.DECOR.forPass = () => []; });
    await until(p, () => wb.gbDate && wb.gbDate.st.found, null, 60000);
    assert.deepEqual(await p.evaluate(() => [wb.gbDate.st.got, document.querySelectorAll('[data-gb="hidden"]').length]), [undefined, 3], "no egg taken");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="grownup"]'), null, 40000);
  }, run("day:0", "sunny", "morning"));
});

const rolling = async (p) => {
  await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="egg"]'), null, 30000);
  return watch(p, 25000, `(o) => o.length > 10 && !o[o.length - 1].child.length`);
};
const crowdNow = (p) => p.evaluate(() => [...document.querySelectorAll('[data-gb="crowd"]')].map((e) => +e.dataset.frame));

describe("easter-gb: Easter Monday", () => {
  h.test("two eggs roll down the slope and stop apart, the first farther; each child runs down after its own; a crowd of seven in sunshine", async (p) => {
    await until(p, () => document.querySelectorAll('[data-gb="crowd"]').length, null, 20000);
    assert.equal((await crowdNow(p)).length, 7);
    const slope = await p.evaluate(() => { const r = document.querySelector('[data-gb="slope"]').getBoundingClientRect(); return { l: r.left, r: r.right }; });
    const log = await rolling(p);
    const two = log.filter((s) => s.egg.length === 2), a = two.map((s) => s.egg[0]), b = two.map((s) => s.egg[1]);
    assert.ok(two.length > 5);
    const start = log.find((s) => s.egg.length).egg[0], rest = a.at(-1);
    assert.ok(rest.x - start.x > 90, `rolled along: ${start.x} → ${rest.x}`);
    assert.ok(rest.y - start.y > 12, `and down: ${start.y} → ${rest.y}`);
    assert.ok(rest.x - b.at(-1).x > 25, "the first egg farther than the second");
    assert.ok(rest.x < slope.r, "still on the slope");
    for (const s of two) assert.ok(s.child.length === 2 && s.child[0].x - s.child[1].x > 14, "the second child never passes the first");
    for (const s of log.slice(0, log.indexOf(two.at(-1)))) for (const c of s.child) assert.ok(c.l >= s.gb.slope[0].l && c.r <= s.gb.slope[0].r, `on the hill: ${c.l}-${c.r}`);
    const end = two.at(-1);
    assert.ok(end.child.every((c, i) => end.egg[i] && c.x < end.egg[i].x), "each behind its egg");
    assert.ok(log.some((s) => (s.gb.crowd || []).some((c) => c.data.frame === "1")), "the crowd raises its arms");
  }, run("day:1", "sunny", "morning"));

  for (const [name, condition, frame, o] of [["rain", "rainy", 2, {}], ["storm", "lightning-rainy", 2, {}], ["snow", "snowy", 3, { temperature: -3 }], ["fog", "fog", 0, {}]]) {
    h.test(`${name}: a crowd of two, and the rolling goes on; the children ${name === "snow" ? "have snow on their heads" : name === "fog" ? "carry a glow" : "carry umbrellas"}`, async (p) => {
      await until(p, () => document.querySelectorAll('[data-gb="crowd"]').length, null, 20000);
      const c = await crowdNow(p);
      assert.deepEqual(c, [frame, frame]);
      const log = await rolling(p);
      assert.ok(log[0].gb.slope[0].f === (name === "snow" ? 1 : 0), "the grass white on top only in snow");
      if (name === "snow") assert.deepEqual([...new Set(log.flatMap((s) => (s.gb.crowd || []).map((c) => c.data.frame)))], ["3", "4"], "the crowd keeps its snow with an arm up");
      const kids = log.flatMap((s) => s.child);
      assert.ok(log.some((s) => s.egg.length === 2), "two eggs rolled");
      if (name === "fog") assert.ok(kids.every((k) => k.glow), "a glow");
      else assert.ok(kids.every((k) => k.looks.includes(name === "snow" ? "snow" : "umbrella")), "what they wear");
    }, run("day:1", condition, "afternoon", o));
  }

  h.test("a grey day: a crowd of four", async (p) => {
    await until(p, () => document.querySelectorAll('[data-gb="crowd"]').length, null, 20000);
    assert.equal((await crowdNow(p)).length, 4);
  }, run("day:1", "cloudy", "afternoon"));

  h.test("in the heat the children sweat", async (p) => {
    const log = await rolling(p);
    assert.ok(log.some((s) => s.particles.includes("rgb(154, 208, 255)")));
  }, run("day:1", "sunny", "afternoon", { temperature: 33 }));

  h.test("in a hard frost their breath shows", async (p) => {
    const log = await rolling(p);
    assert.ok(log.some((s) => s.particles.includes("rgb(238, 243, 251)")));
  }, run("day:1", "sunny", "morning", { temperature: -4 }));

  h.test("in the evening a child picks both eggs out of the grass at the foot, one in each hand, and they stay picked", async (p) => {
    await until(p, () => document.querySelectorAll('[data-gb="resting"]').length === 2, null, 20000);
    const log = await watch(p, 30000, `(o) => !o[o.length - 1].gb.resting`);
    for (let i = 1; i < log.length; i++) for (const e of log[i - 1].gb.resting || []) {
      if ((log[i].gb.resting || []).some((q) => Math.abs(q.x - e.x) < 4)) continue;
      assert.ok(log[i].child.some((c) => Math.abs(c.x - e.x) < 36), "taken with the child there");
    }
    assert.ok(!log.at(-1).gb.resting, "both gone");
    assert.equal((await crowdNow(p)).length, 0, "no crowd in the evening");
    const [a, b] = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="child"] [data-look="egg"]')].map((e) => e.getBoundingClientRect().left));
    assert.ok(Math.abs(a - b) >= 16, `side by side: ${a}, ${b}`);
    // the next sequence: the child with both eggs on the crest, the grass empty
    const later = await watch(p, 25000, `(o) => o.some((s) => !s.child.length) && o[o.length - 1].child.some((c) => c.op > 0.9)`);
    assert.ok(later.some((s) => !s.child.length) && later.at(-1).held.length === 2, "it comes back with both");
    assert.ok(later.at(-1).child[0].y < later.at(-1).gb.slope[0].y - 16, "up on the crest");
    assert.ok(later.every((s) => !s.gb.resting), "no egg back in the grass");
  }, run("day:1", "clear-night", "night", { rising: false }));
});

// A thing in a hand does not cut in or out: its opacity in each sample.
const rises = (ops) => ops[0] < 0.5 && Math.max(...ops) > 0.99;
const sinks = (ops) => ops.at(-1) < 0.5;
describe("easter-gb: nothing in a hand cuts in or out", () => {
  h.test("on Easter Sunday the foil egg comes up softly in the grown-up's hand, and the last piece fades at the child's mouth", async (p) => {
    const log = await watch(p, 45000, `(o) => o.some((s) => s.gb.gift) && o.slice(-6).every((s) => !s.gb.gift)`);
    const gifts = log.filter((s) => s.gb.gift).map((s) => s.gb.gift[0]);
    assert.ok(rises(gifts.slice(0, 15).map((e) => e.op)), `comes up: ${gifts.slice(0, 15).map((e) => e.op.toFixed(2))}`);
    assert.equal(gifts.at(-1).f, 11, "the last piece");
    assert.ok(sinks(gifts.map((e) => e.op)), `fades: ${gifts.slice(-10).map((e) => e.op.toFixed(2))}`);
  }, onPhone("day:0", "clear-night", "night", { rising: false }));

  if (LEAD >= 1) h.test("on the Saturday the onion skins come up over the raw egg", async (p) => {
    const log = await watch(p, 45000, `(o) => o.some((s) => s.gb.dipped)`);
    const coming = log.filter((s) => s.hand.length === 2 && s.hand[1].f === 1);
    assert.ok(coming.some((s) => s.hand[1].op > 0.1 && s.hand[1].op < 0.9), `half there: ${coming.map((s) => s.hand[1].op.toFixed(2))}`);
    assert.ok(coming.every((s) => s.hand[0].f === 0 && s.hand[0].op === 1), "over the raw one");
    const last = log.findLast((s) => s.hand.length).hand;
    assert.ok(last.length === 1 && last[0].f === 1, "the wrapped one stays and goes to the pot");
  }, onPhone(SATURDAY, "sunny", "afternoon"));

  if (LEAD >= 2) h.test("on Good Friday the bun comes softly to the plate, and each eaten half fades at the mouth", async (p) => {
    const log = await watch(p, 45000, `(o) => { const b = (s) => s.grownup.some((g) => g.looks.includes("bite")); return o.filter((s, i) => i && b(o[i - 1]) && !b(s)).length === 2; }`);
    const bun = log.filter((s) => s.gb.bun).map((s) => s.gb.bun[0].op);
    assert.ok(rises(bun), `comes up: ${bun.slice(0, 12)}`);
    const eaten = log.filter((s, i) => i && biting(log[i - 1]) && !biting(s)).length, last = log.filter((s, i) => biting(s) && log[i + 1] && !biting(log[i + 1])).map((s) => s.grownup[0].mouth.op);
    assert.equal(eaten, 2);
    assert.ok(last.every((op) => op < 0.5), `both fade: ${last}`);
  }, onPhone(FRIDAY, "cloudy", "afternoon"));

  h.test("on Monday evening the second egg, taken into the hand behind, comes up softly there", async (p) => {
    const log = await watch(p, 45000, `(o) => o[o.length - 1].held.length === 2 && o.filter((s) => s.held.length === 2).length > 20`);
    const behind = log.filter((s) => s.held.length === 2).map((s) => s.held[1].op);
    assert.ok(rises(behind), `comes up: ${behind.slice(0, 12)}`);
  }, onPhone("day:1", "clear-night", "night", { rising: false }));
});
