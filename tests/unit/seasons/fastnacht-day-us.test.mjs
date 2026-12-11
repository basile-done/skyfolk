// Fastnacht Day (Pennsylvania Dutch; Shrove Tuesday, then Ash Wednesday):
// the dates 2027 to 2031, the facts, one scene for each time of day in each
// part and what the date remembers, the plan in every weather, and the
// sprite rules (the doughnut a plain pillow with no hole, the stove's ember
// colours only in its firebox door, nothing written, nobody's hair covered
// but the lad's nightcap).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "fastnacht-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");

// The design's table: Shrove Tuesday (Western Easter - 47), Ash Wednesday the day after.
const DATES = { 2027: [[2, 9], [2, 10]], 2028: [[2, 29], [3, 1]], 2029: [[2, 13], [2, 14]], 2030: [[3, 5], [3, 6]], 2031: [[2, 25], [2, 26]] };

describe("Fastnacht Day on the calendar", () => {
  test("2027 to 2031: Shrove Tuesday the day, Ash Wednesday the afterglow, no lead-up", () => {
    for (const [y, [[m, d], [m2, d2]]] of Object.entries(DATES)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.equal(at(-1), null, `${y}: nothing the day before`);
      assert.deepEqual(at(0), [ID, "day", 0], `${y}: Shrove Tuesday`);
      assert.deepEqual(beat(+y, m2, d2), [ID, "after", 0], `${y}: Ash Wednesday`);
      assert.equal(at(2), null, `${y}: nothing after`);
      assert.equal(new Date(+y, m - 1, d).getDay(), 2, `${y}: a Tuesday`);
    }
  });
  test("the facts: Western Easter - 47, lead 0 and after 1, the United States, Pennsylvania Dutch (a regional holiday), 0.3.1", () => {
    assert.deepEqual(S.date.how, ["westernEaster", -47, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 1]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Pennsylvania Dutch"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Fastnacht Day");
    assert.equal(S.aka, undefined);
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the day and Ash Wednesday", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
    const a = T.seasonFor(card({ seasonal_preview: `${ID}:after`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([a.id, a.part], [ID, "after"]);
  });
});

describe("the story", () => {
  const now = (c, st, n) => I.plan(c, st, n).now;
  test("Shrove Tuesday: fry, fry, the wake, the tools, the supper, the evening", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).now), ["fry", "fry", "wake", "tools", "supper", "bed"]);
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["fry", "fry", "tag", "tag", "tag", "bed"]);
    assert.deepEqual(cells().map((c) => I.plan(c).opener), [null, null, "wake", "tools", "supper", "tools"]);
  });
  test("by day the tag takes its turn on alternate windows", () => {
    for (const c of cells().slice(2, 5)) {
      assert.notEqual(now(c, {}, 0), "tag");
      assert.equal(now(c, {}, 1), "tag");
      assert.notEqual(now(c, {}, 2), "tag");
    }
  });
  test("the evening: the tease while it has not been seen; the tools by lantern on alternate windows until greased", () => {
    const eve = cells()[5];
    assert.equal(I.plan(eve, {}).tease, true);
    assert.equal(I.plan(eve, { teased: true }).tease, false);
    assert.equal(now(eve, {}, 0), "bed");
    assert.equal(now(eve, {}, 1), "tools");
    assert.equal(now(eve, { greased: true }, 1), "bed");
    assert.equal(I.plan(eve, { greased: true }).opener, null);
  });
  test("Ash Wednesday: cold, rise, the ashes; by day the ashes until seen, then the tidying; the evening", () => {
    const w = cells({ part: "after" });
    assert.deepEqual(w.map((c) => now(c, {}, 0)), ["cold", "rise", "ashes", "ashes", "ashes", "ashes"]);
    assert.deepEqual(w.map((c) => now(c, {}, 1)), ["cold", "rise", "ashes", "tidy", "tidy", "ashes"]);
    assert.deepEqual(w.map((c) => now(c, { ashes: true }, 0)), ["cold", "rise", "ashes", "tidy", "tidy", "bed"]);
    assert.equal(I.plan(w[5], {}).tease, false, "no tease on Ash Wednesday");
  });
  test("the kitchen as each scene opens: the stove, the plate, the pot, the fork", () => {
    const d = cells().map((c) => I.plan(c, {}, 0));
    assert.deepEqual(d.map((p) => p.stove), ["cold", "lit", "lit", "lit", "lit", "lit"]);
    assert.deepEqual(d.map((p) => p.pot), [-1, 1, 1, 1, 1, 1]);
    assert.equal(d[1].plate, 2, "dawn: three more make five");
    assert.deepEqual([I.plan(cells()[0], { lit: true }).stove, I.plan(cells()[0], { lit: true }).pot], ["lit", 1], "once lit before light, it stays lit for the date");
    assert.ok(d.every((p) => !p.fork));
    const w = cells({ part: "after" }).map((c) => I.plan(c, {}, 0));
    assert.deepEqual(w.map((p) => p.stove), ["cold", "lit", "lit", "lit", "lit", "lit"]);
    assert.ok(w.every((p) => p.plate === 0 && p.pot === -1), "the doughnuts gone, the pot put away");
    assert.deepEqual(cells({ part: "after" }).map((c) => I.plan(c, { ashes: true }, 0).stove), ["cold", "ash", "ash", "ash", "ash", "ash"], "once the ashes are out the stove is not relit");
    assert.equal(I.plan(cells({ part: "after" })[3], { ashes: true }).fork, false, "the tidying hangs the fork up");
  });
  test("the four phase patterns are complete", () => {
    const at = (part, cs, st = {}) => cs.map((i) => now(cells({ part })[i], st, 0));
    assert.deepEqual(at("day", [0, 5]), ["fry", "bed"], "(a) night only: frying, then the evening with the tease");
    assert.equal(I.plan(cells()[5], {}).tease, true);
    assert.deepEqual(at("after", [0, 5]), ["cold", "ashes"], "(a) Ash Wednesday: the ashes in the evening");
    assert.deepEqual(at("day", [2, 3]), ["wake", "tools"], "(b) morning and afternoon");
    assert.deepEqual(at("after", [2, 3]), ["ashes", "ashes"]);
    assert.deepEqual(at("day", [0, 1, 4, 5]), ["fry", "fry", "supper", "bed"], "(c) night, dawn, dusk, night");
    assert.deepEqual(at("after", [0, 1, 4]), ["cold", "rise", "ashes"]);
    assert.deepEqual(at("day", [1, 2, 3, 4]), ["fry", "wake", "tools", "supper"], "(d) dawn to dusk");
  });
  test("every weather: the plan's weather fields", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of [...cells({ family, condition, band }), ...cells({ part: "after", family, condition, band })]) {
      const p = I.plan(c, {}, 1);
      assert.ok(I.SCENES.includes(p.now), p.now);
      assert.equal(p.wet, family === "rain" || family === "storm");
      assert.equal(p.steam, band === "freezing" || band === "cold" || band === "cool");
      if (c.part === "after") assert.equal(p.pile, family === "snow" ? 4 : p.wet ? 3 : 1);
    }
    assert.equal(I.pileAfter({ snow: false, wet: false }), 2);
    assert.equal(I.pileAfter({ snow: false, wet: true }), 3);
    assert.equal(I.pileAfter({ snow: true, wet: false }), 4);
    assert.deepEqual([0, 1, 2, 3].map((wind) => I.dustDx({ wind })), [0, 0, 14, 20]);
    assert.equal(I.plan(ctx({ condition: "windy", family: "partly" })).cover, true, "the cloth on the tray in the wind");
  });
});

describe("the pictures", () => {
  test("every person's frames: walk, jump, slip, stand and their own; the same size", () => {
    const want = { cook: 13, farmer: 13, lad: 14, ladDay: 14, child: 11 };
    for (const [k, n] of Object.entries(want)) assert.equal(I.PEOPLE[k].length, n, k);
    for (const k of ["cook", "farmer", "lad", "ladDay"]) assert.ok(I.PEOPLE[k].every((f) => f.length === 18 && f.every((r) => r.length === 12)), k);
    assert.ok(I.PEOPLE.child.every((f) => f.length === 14 && f.every((r) => r.length === 10)));
  });
  test("plain farm clothes: every head bare but the farmer's short cap and the lad's nightcap at night; no letters", () => {
    for (const k of ["cook", "child", "ladDay"]) for (const f of I.PEOPLE[k]) assert.doesNotMatch(chars(f.slice(0, 3)), /[KD]/, `${k}: hair uncovered`);
    assert.ok(I.PEOPLE.lad.every((f) => f[0].includes("D")), "the nightcap at night");
    assert.ok(I.PEOPLE.farmer.every((f) => f[0].includes("K") && !/K/.test(chars(f.slice(2)))), "the farmer's cap, nothing on his chin");
  });
  test("the doughnut: a plain pillow, sugar on top and no hole", () => {
    assert.deepEqual(I.DOUGHNUT.map((r) => r.length), [5, 5, 5]);
    assert.equal(I.DOUGHNUT[1].includes("."), false, "no hole");
    assert.ok(I.DOUGHNUT[0].includes("n"), "sugar on top");
  });
  test("the plate counts its doughnuts; crumbs after", () => {
    const count = (f) => chars(f).split("n").length - 1;
    for (let k = 0; k <= 5; k++) assert.equal(count(I.PLATE[k]), k, `${k}`);
    assert.equal(count(I.PLATE[6]), 0);
  });
  test("the stove: only the firebox door holds the ember colours; lit and embers burn, cold and ash do not", () => {
    const lit = (f) => /[EF]/.test(chars(f));
    assert.deepEqual(I.KITCHEN.map(lit), [false, true, true, true, false]);
    assert.deepEqual(I.STOVE, { cold: 0, lit: [1, 2], embers: 3, ash: 4 });
    for (const f of I.KITCHEN) f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "E" || ch === "F") assert.ok(x >= 52 && x <= 55 && y >= 17 && y <= 20, `${x},${y}`); }));
    assert.equal(I.KITCHEN[0].length, I.KH);
    assert.equal(I.KITCHEN[0][0].length, I.KW);
  });
  test("the stairs rise to the left in three steps of two", () => {
    assert.deepEqual(Object.values(I.STEP).map(([, row]) => row), [20, 22, 24]);
    const k = I.KITCHEN[0];
    for (const [col, row] of Object.values(I.STEP)) { assert.equal(k[row][col], "l", "a tread"); assert.equal(k[row - 1][col] === "k" || k[row - 1][col] === ".", true); }
  });
  test("the tools: rust specks while dull, gone and a shine once greased", () => {
    for (const t of I.TOOLS) {
      const [dull, greased] = [0, 1].map((f) => chars(I.tool(t, f)));
      assert.equal(dull.split("M").length - 1, 2, `${t}: two specks`);
      assert.equal(greased.includes("M"), false, t);
      assert.equal(greased.split("G").length - 1, 1, `${t}: one shine`);
      assert.ok(chars(I.tool(t, 2)).includes("n"), `${t}: snow`);
    }
  });
  test("the ash pile: a mound that grows, a wet patch, a patch on snow", () => {
    const ash = (f) => chars(I.PILE[f]).split("A").length - 1;
    assert.ok(ash(2) > ash(1) && ash(1) > ash(0));
    assert.ok(chars(I.PILE[3]).includes("z") && !chars(I.PILE[3]).includes("A"));
    assert.ok(chars(I.PILE[4]).includes("n"));
  });
});
