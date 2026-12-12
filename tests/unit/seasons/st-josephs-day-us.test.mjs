// St. Joseph's Day (United States, Louisiana): 19 March only, no lead-up
// and no afterglow (the research's sample dates for 2027 to 2031); one
// scene per time of day, the knocking (when switched on) until the date
// has seen it, the visit
// and the meal in turn, the share until the bread has gone; the altar lit,
// full and thinned; the reader's constants; the art (the statue small and
// still, nothing of meat, no child carried); every weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "st-josephs-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (k, extra = {}) => ctx({ phase: CELLS[k][0], rising: CELLS[k][1], ...extra });
// the design's date table (19 March, the weekday)
const DATES = { 2027: [3, 19, 5], 2028: [3, 19, 0], 2029: [3, 19, 1], 2030: [3, 19, 2], 2031: [3, 19, 3] };

describe("St. Joseph's Day on the calendar", () => {
  test("2027 to 2031: 19 March alone (Fri, Sun, Mon, Tue, Wed), nothing the day before or after", () => {
    for (const [y, [m, d, wd]] of Object.entries(DATES)) {
      assert.equal(new Date(Date.UTC(+y, m - 1, d)).getUTCDay(), wd, `${y}: weekday`);
      assert.equal(beat(+y, m, d - 1), null, `${y}: the 18th`);
      assert.deepEqual(beat(+y, m, d), [ID, "day", 0], `${y}: the 19th`);
      assert.equal(beat(+y, m, d + 1), null, `${y}: the 20th`);
    }
  });
  test("the facts: DATE.fixed(3, 19), the day only, the United States, Louisiana (regional), 0.3.1", () => {
    assert.deepEqual(S.date.how, ["fixed", 3, 19, 3, 19]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Louisiana"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "St. Joseph's Day");
    assert.equal(S.aka, undefined);
    assert.equal(S.snowCaps, true);
  });
  test("the reader's choices, one constant each, as made", () => {
    assert.equal(I.PAGEANT, false, "no reader has answered: the pageant stays out");
    assert.equal(I.STAFF, true);
    assert.equal(I.TOP, "statue");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("one scene per time of day, with its opener", () => {
    const p = [0, 1, 2, 3, 4, 5].map((k) => I.plan(at(k)));
    assert.deepEqual(p.map((x) => x.scene), ["bags", "visit", "visit", "meal", "visit", "last"]);
    assert.deepEqual(p.map((x) => x.opener), [undefined, undefined, undefined, "visit", "share", undefined]);
    assert.deepEqual(p.map((x) => x.now), ["bags", "visit", "visit", "visit", "share", "last"]);
    const q = [0, 1, 2, 3, 4, 5].map((k) => I.plan(at(k), {}, 0, true));
    assert.deepEqual(q.map((x) => x.opener), [undefined, "knock", "knock", "visit", "share", undefined], "with the pageant");
  });
  test("with the pageant, the knocking until the date has seen it, then the visit; the share until the bread has gone", () => {
    for (const k of [1, 2]) {
      assert.equal(I.plan(at(k), {}, 3, true).now, "knock");
      assert.equal(I.plan(at(k), { knocked: true }, 0, true).now, "visit");
      assert.equal(I.plan(at(k), {}, 3).now, "visit", "without it");
    }
    assert.equal(I.plan(at(4), {}, 2).now, "share");
    assert.equal(I.plan(at(4), { shared: true }, 0).now, "visit");
    assert.equal(I.plan(at(4), { shared: true }).visitors, 2, "two visitors at dusk");
  });
  test("the afternoon: the visit and the meal in turn", () => {
    assert.deepEqual([0, 1, 2, 3].map((seq) => I.plan(at(3), {}, seq).now), ["visit", "meal", "visit", "meal"]);
  });
  test("the candles: lit once a date; the evening's last visitor, later a parent and child", () => {
    assert.equal(I.plan(at(0)).light, true);
    assert.equal(I.plan(at(0), { lit: true }).light, false);
    assert.equal(I.plan(at(5), {}, 0).pair, false);
    assert.equal(I.plan(at(5), {}, 1).pair, true);
  });
  test("the altar: unlit in the small hours until lit, lit by day, thinned once shared and in the evening; nothing gates a phase", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => I.altarFrame(at(k), {})), [0, 1, 1, 1, 1, 2]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => I.altarFrame(at(k), { lit: true, shared: true })), [1, 1, 1, 1, 2, 2]);
  });
  test("the four phase patterns: every phase of each has a scene the show can play", () => {
    const patterns = { a: [0, 5], b: [2, 3], c: [0, 1, 4, 5], d: [1, 2, 3, 4] };
    for (const [k, cells] of Object.entries(patterns)) for (const st of [{}, { lit: true, knocked: true, shared: true }]) for (const pageant of [false, true]) {
      const got = cells.map((c) => I.plan(at(c), st, 0, pageant).now);
      assert.ok(got.every((s) => typeof I.SCENES[s] === "function"), `${k}: ${got}`);
    }
    // (a) a night-only day still lights the candles, bags the beans and gives one away
    assert.deepEqual([0, 5].map((c) => I.plan(at(c)).now), ["bags", "last"]);
  });
  test("the weather: two visitors and one angel in wild weather, the box one card in a storm, no walk with it in the exceptional", () => {
    const storm = I.plan(at(4, { family: "storm", condition: "lightning-rainy" }));
    assert.deepEqual([storm.visitors, storm.angels, storm.shareCards, storm.shareWalk], [2, 1, 1, true]);
    const wild = I.plan(at(4, { family: "exceptional", condition: "exceptional" }));
    assert.deepEqual([wild.visitors, wild.angels, wild.shareWalk], [2, 1, false]);
    const calm = I.plan(at(2));
    assert.deepEqual([calm.visitors, calm.angels, calm.shareCards, calm.shareWalk], [3, 2, 2, true]);
  });
  test("every phase, family and band has a scene the show can play", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (let k = 0; k < 6; k++) {
      const p = I.plan(at(k, { family, condition, band }));
      assert.ok(typeof I.SCENES[p.now] === "function", `${k} ${family} ${band}`);
      assert.ok([0, 1, 2].includes(p.altar));
    }
  });
});

describe("the art", () => {
  const ART = I.ART;
  test("every sprite's frames are the same size and use the show's palette", () => {
    for (const [k, a] of Object.entries(ART)) {
      const [w, h] = [a.frames[0][0].length, a.frames[0].length];
      for (const f of a.frames) { assert.equal(f.length, h, k); for (const r of f) assert.equal(r.length, w, k); }
      for (const ch of new Set(a.frames.flat().join(""))) assert.ok(ch === "." || ch in I.SJ_PAL, `${k}: ${ch}`);
    }
  });
  test("the sizes and frame counts of the design", () => {
    const size = (k) => [ART[k].frames[0][0].length, ART[k].frames[0].length, ART[k].frames.length];
    assert.deepEqual(size("host"), [12, 18, 12]);
    for (const k of ["visitor0", "visitor1", "visitor2"]) assert.deepEqual(size(k), [12, 18, 13]);
    for (const k of ["kid", "visitorKid"]) assert.deepEqual(size(k), [10, 14, 13]);
    assert.deepEqual(size("joseph"), [10, 17, 10]);
    assert.deepEqual(size("mary"), [10, 17, 10]);
    assert.deepEqual(size("angel"), [9, 13, 9]);
    assert.deepEqual(size("altar"), [46, 38, 3]);
    assert.deepEqual(size("basket"), [12, 8, 3]);
    assert.deepEqual(size("door0"), [14, 21, 7]);
    assert.deepEqual(size("table"), [64, 16, 8]);
    assert.deepEqual(size("box"), [9, 7, 2]);
    assert.deepEqual(size("bean"), [5, 6, 2]);
  });
  test("the altar: the statue small and the same in every frame, flames only once lit, about half the bread and fruit gone when thinned", () => {
    const [f0, f1, f2] = ART.altar.frames, top = (f) => f.slice(0, 15).map((r) => r.slice(19, 27)).join("|");
    assert.equal(top(f0), top(f1));
    assert.equal(top(f0), top(f2));
    for (const [x, y] of I.CANDLES) { assert.equal(f0[y][x], "k"); assert.equal(f1[y][x], "E"); assert.equal(f2[y][x], "E"); }
    const count = (f, re) => f.join("").match(re).length;
    assert.ok(count(f2, /[Qq]/g) < count(f1, /[Qq]/g) * 0.8, "fewer breads");
    assert.ok(count(f2, /[ZOVAM]/g) <= count(f1, /[ZOVAM]/g) * 0.6, "fewer fruit");
    // the statue: 5 × 9 on the top tier, its robe brown, no eye drawn
    const statue = f1.slice(6, 15).map((r) => r.slice(21, 26));
    assert.ok(statue.join("").includes("b") && !statue.join("").includes("k"));
  });
  test("nothing of meat: the colours of the altar and the table are cloth, bread, fruit, cake, pasta, candles, leaves", () => {
    const allowed = { altar: ".CcQqZOVAMPpnelbsaWEk", table: ".CcQqZO7sk9a" + "81lL0y" };
    for (const [k, set] of Object.entries(allowed)) for (const f of ART[k].frames) for (const ch of f.join("")) assert.ok(set.includes(ch), `${k}: ${ch}`);
  });
  test("Joseph's stick (STAFF) is the only brown in his sprite, rows 0 and 1 its top; Mary's arms hang free, nothing in them", () => {
    for (const f of ART.joseph.frames) { assert.equal(f[0][9], "b"); assert.equal(f[1][9], "b"); }
    for (const f of ART.mary.frames.slice(0, 9)) assert.ok(!/[bBQ]/.test(f.join("")));
  });
  test("the long table seats who sat down: the visitors in turn, the child in its own seat, never the host", () => {
    const heads = (f) => [4, 19, 34, 49].map((x) => ART.table.frames[f][2][x + 2] === "s");
    assert.deepEqual([0, 1, 2, 3].map((v) => I.tableFrame(v)), [0, 1, 2, 3]);
    assert.deepEqual(heads(I.tableFrame(2, true)), [true, true, false, true], "two visitors and the child");
    assert.deepEqual(heads(I.tableFrame(3, true)), [true, true, true, true]);
    assert.deepEqual(heads(I.tableFrame(2, true, true)), heads(I.tableFrame(2, true)), "forks up: the same people");
    assert.notDeepEqual(ART.table.frames[I.tableFrame(2, true, true)], ART.table.frames[I.tableFrame(2, true)]);
  });
  test("the door: seven frames, shut first, the neighbour only when open", () => {
    const f = ART.door0.frames;
    assert.ok(!f[0].join("").includes("s") && !f[1].join("").includes("s"));
    for (const k of [2, 3, 4, 5, 6]) assert.ok(f[k].join("").includes("s"), `${k}`);
  });
});
