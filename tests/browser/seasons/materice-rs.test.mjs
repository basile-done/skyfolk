// materice-rs on the mock dashboard, on its real dates, one whole sequence
// watched from its first figure to its last: Detinjci's parents tie both
// children, who hold their sweets out and are untied; Materice's mother is
// tied, pays and is untied, then a neighbour at the door, and the scarf ends
// on the table; Oci's father scolds, pays and is untied; nobody is ever alone
// and tied, or still tied at the end; the small hours lay the gift and then
// the scarf out, dawn ties nobody and nobody sleeps through it, the mother sits down to the lunch, the
// evening rests by the lamp; the neighbour's snow, and her umbrella put away;
// and with one row of cards the whole room stands along the bottom of the
// screen, once. Scrolling, dialogs, keep-clear and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "materice-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (date, preview) => ({ ...only(ID), breaks: true, play_minutes: 3, preview: { date, ...preview } });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
const TIED = { grownUp: [11, 12, 13, 16, 17, 18], child: [10, 11, 12] }; // the frames with the scarf on (the unit test pins them)
// Watch one sequence, until its figures are gone (at most ms) → what was
// seen, each thing's changes in order: frames (by actor), table, door and
// lunch (the furniture's frames on a card), tossed (what was thrown); alone: a tied figure seen with
// nobody else to be seen (opacity over 0.5); umbrella: her umbrella's opacity; decor: a room on a
// card was seen; furniture: the most pieces seen along the bottom.
const watch = (p, ms = 45000) => p.evaluate(async ({ ms, TIED }) => {
  const KIDS = ["girl", "boy"];
  const o = { frames: {}, table: [], door: [], lunch: [], tossed: [], snow: false, umbrella: [], alone: false, decor: false, furniture: 0 };
  const add = (list, v) => { if (v != null && list[list.length - 1] !== v) list.push(v); };
  const t0 = performance.now();
  let any = false, gone = 0;
  while (performance.now() - t0 < ms && gone < 6) {
    const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")], people = all.filter((a) => a.dataset.sfActor !== "furniture");
    const visible = people.filter((a) => +getComputedStyle(a).opacity > 0.5);
    if (people.length) { any = true; gone = 0; } else if (any) gone++;
    for (const a of people) {
      const name = a.dataset.sfActor, img = a.querySelector("img.st"), m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform);
      const f = m ? Math.round(-m[1] / parseFloat(a.style.width)) : 0;
      add((o.frames[name] ||= []), f);
      if ((KIDS.includes(name) ? TIED.child : TIED.grownUp).includes(f) && visible.length < 2 && visible.includes(a)) o.alone = true;
      if (a.querySelector('[data-look="snow"]')) o.snow = true;
      const u = a.querySelector('[data-look="umbrella"]');
      if (u) o.umbrella.push(+getComputedStyle(u).opacity);
    }
    for (const k of ["table", "door", "lunch"]) { const l = [...document.querySelectorAll(`[data-sf-decor="room"] [data-${k}]`)].pop(); if (l) { o.decor = true; add(o[k], +l.dataset[k]); } }
    o.furniture = Math.max(o.furniture, all.length - people.length);
    for (const t of document.querySelectorAll("#skyfolk-show [data-toss]")) if (!t.dataset.counted) { t.dataset.counted = "1"; o.tossed.push(t.dataset.toss); }
    await T.sleep(40);
  }
  return { ...o, names: Object.keys(o.frames).sort() };
}, { ms, TIED });
// Do the wanted values come in this order in list (others between them allowed)?
const inOrder = (list, want) => { let i = 0; for (const v of list) if (v === want[i]) i++; return i === want.length; };
const freed = (w, who, kind) => { const f = w.frames[who], tied = TIED[kind]; assert.ok(f.some((v) => tied.includes(v)), `${who} was tied: ${f}`); assert.ok(!tied.includes(f.at(-1)), `${who} is untied at the end: ${f}`); };
const F = { sit: 9, away: 10, kneel: 8, stand: 6, surprised: 11, offer: 12, freeLaugh: 14, rest: 15, door: 16, scold: 18, asleep: 20, free: 21 };
const K = { kneel: 8, sit: 9, tied: 10, offer: 11, rest: 14, hold: 15, asleep: 16, freeOffer: 17, free: 18 };
const table = (which, cord, gifts, lamp) => [3, 2, 1].indexOf(which) * 12 + cord * 4 + (gifts ? 1 : 0) + (lamp ? 2 : 0);
const FAMILY = ["boy", "father", "girl", "mother"];

describe("materice-rs", () => {
  h.test("Detinjci morning (19 December 2027): both children tied, their sweets held out, untied, then the sweets handed over; the scarves on the table", async (p) => {
    await seen(p, actor("boy"));
    const w = await watch(p);
    assert.deepEqual(w.names, FAMILY);
    for (const k of ["mother", "father"]) assert.ok(inOrder(w.frames[k], [F.kneel, 19, F.kneel, 7]), `${k} ties, laughs, unties: ${w.frames[k]}`);
    for (const k of ["girl", "boy"]) { assert.ok(inOrder(w.frames[k], [K.sit, K.tied, K.offer, K.freeOffer, K.free]), `${k}: ${w.frames[k]}`); freed(w, k, "child"); }
    assert.deepEqual(w.tossed, ["scarf", "scarf", "sweets", "sweets"], "untied before the sweets leave their hands");
    assert.ok(inOrder(w.table, [table(3, 0, 0), table(3, 2, 0), table(3, 2, 1)]), `the table: ${w.table}`);
    assert.equal(w.alone, false);
  }, { mode: "window", cfg: cfg("2027-12-19", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("Materice morning in snow: the mother is tied, pays, is untied; then the neighbour, snow on her; the scarf back on the table", async (p) => {
    await seen(p, actor("mother"));
    const w = await watch(p);
    assert.deepEqual(w.names, ["boy", "girl", "mother", "neighbour"]);
    assert.ok(inOrder(w.frames.mother, [F.away, F.surprised, F.offer, F.free]), `the mother: ${w.frames.mother}`);
    assert.ok(inOrder(w.frames.neighbour, [F.stand, F.door, F.stand]), `the neighbour: ${w.frames.neighbour}`);
    freed(w, "mother", "grownUp"); freed(w, "neighbour", "grownUp");
    assert.equal(w.frames.boy.filter((f) => f === K.kneel).length, 4, `each tied and untied by the boy on his knees: ${w.frames.boy}`);
    assert.deepEqual(w.tossed, ["cake", "scarf", "cake"]);
    assert.ok(inOrder(w.table, [table(2, 0, 0), table(2, 1, 0)]), `the scarf on the table: ${w.table}`);
    assert.ok(inOrder(w.door, [0, 1, 0]), `the door closed again: ${w.door}`);
    assert.deepEqual([w.snow, w.umbrella.length, w.alone], [true, 0, false]);
  }, { mode: "window", cfg: cfg("2027-12-26", { condition: "snowy", phase: "morning", temperature: -4 }), timeout: 90000 });

  h.test("Materice morning in freezing rain: the neighbour's umbrella, put away at the door, and no snow", async (p) => {
    await seen(p, actor("neighbour"), 45000);
    const w = await watch(p);
    assert.ok(w.umbrella[0] > 0.9 && w.umbrella.at(-1) < 0.05, `open, then away: ${w.umbrella[0]} … ${w.umbrella.at(-1)}`);
    assert.equal(w.snow, false);
  }, { mode: "window", cfg: cfg("2027-12-26", { condition: "rainy", phase: "morning", temperature: -3 }), timeout: 90000 });

  h.test("Materice afternoon: the mother brings the pot and sits down with the others", async (p) => {
    await seen(p, actor("mother"));
    const w = await watch(p);
    assert.deepEqual(w.names, ["mother"]);
    assert.ok(inOrder(w.lunch, [0, 1, 2, 3, 2]), `the pot, then all four: ${w.lunch}`);
  }, { mode: "window", cfg: cfg("2027-12-26", { condition: "sunny", phase: "afternoon" }), timeout: 60000 });

  h.test("Oci morning (2 January 2028): the father asleep, tied, scolds, laughs and pays, untied; a parcel for each child", async (p) => {
    await seen(p, actor("father"));
    const w = await watch(p);
    assert.deepEqual(w.names, FAMILY);
    assert.ok(inOrder(w.frames.father, [F.asleep, F.scold, F.offer, F.free, F.freeLaugh]), `${w.frames.father}`);
    freed(w, "father", "grownUp");
    assert.ok(w.frames.mother.includes(F.kneel) && w.frames.girl.includes(K.kneel), "the mother helps to tie");
    assert.deepEqual(w.tossed, ["scarf", "parcel", "scarf", "parcel"]);
    assert.ok(w.frames.boy.includes(K.hold) && w.frames.girl.includes(K.hold));
    assert.ok(inOrder(w.table, [table(1, 0, 1), table(1, 1, 1)]), `${w.table}`);
    assert.equal(w.alone, false);
  }, { mode: "window", cfg: cfg("2028-01-02", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  for (const [date, which, names] of [["2027-12-19", 3, ["girl", "mother"]], ["2027-12-26", 2, ["girl", "mother"]], ["2028-01-02", 1, ["father", "mother"]]]) {
    h.test(`the small hours of ${date}: the gift, then the scarf laid on the table by the lamp`, async (p) => {
      await seen(p, actor(names[0]));
      const w = await watch(p);
      assert.deepEqual(w.names, names);
      assert.ok(inOrder(w.table, [table(which, 0, 0, 1), table(which, 0, 1, 1), table(which, 1, 1, 1)]), `${w.table}`);
    }, { mode: "window", cfg: cfg(date, { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });
  }

  h.test("dawn on Detinjci: the parents tiptoe up behind the children, who sit awake, nobody is tied", async (p) => {
    await seen(p, actor("father"));
    const w = await watch(p);
    assert.deepEqual(w.names, FAMILY);
    assert.deepEqual([w.frames.girl, w.frames.boy], [[K.rest], [K.rest]]);
    assert.ok(![...w.frames.mother, ...w.frames.father].some((f) => TIED.grownUp.includes(f)));
    assert.equal(w.table.at(-1), table(3, 0, 1), "the saved sweets on the table");
  }, { mode: "window", cfg: cfg("2027-12-19", { condition: "partlycloudy", phase: "dawn" }), timeout: 90000 });

  h.test("dawn on Oci: the father sits awake, his back to the three who tiptoe up", async (p) => {
    await seen(p, actor("father"));
    const w = await watch(p);
    assert.deepEqual(w.names, FAMILY);
    assert.deepEqual(w.frames.father, [F.rest]);
    assert.ok(![...w.frames.mother, ...w.frames.father].some((f) => TIED.grownUp.includes(f)));
  }, { mode: "window", cfg: cfg("2028-01-02", { condition: "partlycloudy", phase: "dawn" }), timeout: 90000 });

  h.test("the evening: the family at rest by the lit lamp, the children asleep, the scarf by the plate", async (p) => {
    await seen(p, actor("boy"));
    await seen(p, '[data-sf-decor="room"] [data-lamp]');
    const w = await watch(p, 3000);
    assert.deepEqual(w.names, FAMILY);
    assert.deepEqual([w.frames.boy, w.frames.girl, w.frames.mother], [[K.asleep], [K.asleep], [15]]);
    assert.equal(w.table.at(-1), table(2, 1, 1, 1));
  }, { mode: "window", cfg: cfg("2027-12-26", { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  const ONE_ROW = { sections: "3", tiles: "1", cols: "1", stack: "0" };
  h.test("with one row of cards the whole room stands once, along the bottom of the screen: the game", async (p) => {
    await seen(p, `${actor("mother")}[data-sf-fixed]`);
    const w = await watch(p);
    freed(w, "mother", "grownUp");
    assert.deepEqual([w.decor, w.furniture], [false, 2], "the table and the door beside the figures, none on a card at the top");
  }, { mode: "window", query: ONE_ROW, cfg: cfg("2027-12-26", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("with one row of cards the evening's lamp gives its light along the bottom, and lunch is laid once", async (p) => {
    await seen(p, `${actor("furniture")} [data-lamp]`);
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-lamp]").length), 1);
    await p.evaluate(() => wb.setPreview({ date: "2027-12-26", condition: "sunny", phase: "afternoon" }));
    await until(p, () => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.sfActor).sort().join() === "furniture,mother", null, 45000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="room"]').length), 0);
  }, { mode: "window", query: ONE_ROW, cfg: cfg("2027-12-26", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });
});
