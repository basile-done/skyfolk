// Rosh Hashanah (United States): 1 Tishrei for two days with the eve before
// it; one scene per part, day and time of day; the table laid step by step
// and remembered by the date; the round loaf; the two candles on the
// candle evenings only; with SHOFAR the horn lying still on the mornings (never on a
// Saturday first day, never carried by anyone); the casting on the first
// afternoon, or the second when the first day is a Saturday; every weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "rosh-hashanah-us";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const date = (y, m, d) => new Date(y, m - 1, d, 12);
// 2028: the eve Wed 20 Sep, the days Thu 21 and Fri 22 (no Saturday)
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, wet: 0, date: date(2028, 9, 21), ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const EVE = { part: "lead", dayIndex: 0, date: date(2028, 9, 20) }, D0 = { part: "day", dayIndex: 0, date: date(2028, 9, 21) }, D1 = { part: "day", dayIndex: 1, date: date(2028, 9, 22) };
// 2027: the first day is Saturday 2 October
const SAT = { D0: { part: "day", dayIndex: 0, date: date(2027, 10, 2) }, D1: { part: "day", dayIndex: 1, date: date(2027, 10, 3) } };
// The design's table: the eve, the first day, the second day.
const TABLE = { 2027: [[10, 1], [10, 2], [10, 3]], 2028: [[9, 20], [9, 21], [9, 22]], 2029: [[9, 9], [9, 10], [9, 11]], 2030: [[9, 27], [9, 28], [9, 29]], 2031: [[9, 17], [9, 18], [9, 19]] };

describe("Rosh Hashanah on the calendar", () => {
  test("2027 to 2031: the eve, then the two days from 1 Tishrei, as the design's table and the research's sample dates; nothing after", () => {
    for (const [y, days] of Object.entries(TABLE)) {
      const n = T.DAY.num(+y, ...days[0]), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.equal(at(-1), null, `${y}`);
      assert.deepEqual(at(0), [ID, "lead", 0], `${y}: the eve`);
      assert.deepEqual(at(1), [ID, "day", 0], `${y}: the first day`);
      assert.deepEqual(at(2), [ID, "day", 1], `${y}: the second day`);
      assert.equal(at(3), null, `${y}: nothing after`);
      days.forEach(([m, d], i) => assert.equal(T.DAY.num(+y, m, d), n + i, `${y}: ${m}/${d}`));
    }
    // the first day's weekday: Sat, Thu, Mon, Sat, Thu
    assert.deepEqual(Object.entries(TABLE).map(([y, d]) => T.DAY.weekday(T.DAY.num(+y, ...d[1]))), [6, 4, 1, 6, 4]);
  });
  test("the first day falls between 5 September and 5 October (1990 to 2100)", () => {
    for (let y = 1990; y <= 2100; y++) {
      const occ = S.date.occ(y);
      assert.equal(occ.length, 1, `${y}`);
      assert.equal(occ[0].end - occ[0].start, 1, `${y}: two days`);
      assert.ok(occ[0].start >= T.DAY.num(y, 9, 5) && occ[0].start <= T.DAY.num(y, 10, 5), `${y}`);
      assert.ok([1, 2, 4, 6].includes(T.DAY.weekday(occ[0].start)), `${y}: a Monday, Tuesday, Thursday or Saturday`);
    }
  });
  test("the facts: the Hebrew rule (Tishrei is 7), two days, lead 1 and after 0, the United States, Jewish communities, 0.3.1", () => {
    assert.deepEqual(S.date.how, ["hebrew", 7, 1, 2]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Jewish communities"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Rosh Hashanah");
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the eve and a day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:lead`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "lead"]);
    const d = T.seasonFor(card({ seasonal_preview: `${ID}:day:1`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([d.id, d.part, d.dayIndex], [ID, "day", 1]);
  });
});

describe("the story", () => {
  test("one scene for each part, day and time of day (a weekday year, the date fresh)", () => {
    const scenes = (e) => cells(e).map((c) => I.plan(c).scene);
    assert.deepEqual(scenes(EVE), ["quiet", "laying", "laying", "laying", "dipping", "dipping"]);
    assert.deepEqual(scenes(D0), ["quiet", "morning", "morning", "water", "fruit", "fruit"]);
    assert.deepEqual(scenes(D1), ["quiet", "morning", "morning", "water", "close", "close"]);
    assert.deepEqual(cells(EVE).map((c) => I.plan(c).beat), ["quiet", "cloth", "cloth", "ready", "candles", "dip"]);
    assert.deepEqual(cells(D0).map((c) => I.plan(c).beat), ["quiet", "morning", "morning", "tashlich", "candles", "fruit"]);
    assert.deepEqual(cells(D1).map((c) => I.plan(c).beat), ["quiet", "morning", "morning", "walk", "sit", "fold"]);
    assert.deepEqual(cells(D0).map((c) => I.plan(c).set), ["table", "table", "table", "water", "table", "table"]);
    assert.equal(I.plan(ctx({ ...D1, phase: "afternoon" })).set, null, "the walk: no table, no water");
    assert.deepEqual([I.plan(ctx({ ...EVE, phase: "dusk" })).opener, I.plan(ctx({ ...D0, phase: "dusk" })).opener], ["candles", "candles"]);
    assert.ok(I.SCENES.every((k) => typeof k === "string"));
  });
  test("the eve by day lays the table one step a sequence: the cloth, the loaf, the bowl and the honey, the candles; then ready", () => {
    const c = ctx({ ...EVE, phase: "morning", rising: true });
    let st = {}; const beats = [], tables = [];
    for (let i = 0; i < 6; i++) { const p = I.plan(c, st); beats.push(p.beat); tables.push(p.table); st = I.marked(st, p); }
    assert.deepEqual(beats, ["cloth", "loaf", "bowl", "set", "ready", "ready"]);
    assert.deepEqual(tables.map((t) => [t.cloth, t.loaf, t.apples, t.honey, t.candles]), [[0, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 1, 0, 0, 0], [1, 1, 1, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1]]);
    const aft = I.plan(ctx({ ...EVE, phase: "afternoon" }));
    assert.deepEqual([aft.beat, aft.table.cloth, aft.table.loaf, aft.table.candles], ["ready", 1, 1, 1], "whole by the afternoon");
    const dusk = I.plan(ctx({ ...EVE, phase: "dusk" }));
    assert.deepEqual([dusk.table.cloth, dusk.table.loaf, dusk.table.honey, dusk.table.apples, dusk.table.candles], [1, 1, 1, 2, 1], "laid from dusk whatever the marks say; slices on the plate");
    assert.deepEqual(I.plan(ctx({ ...EVE, phase: "night", rising: true })).table, { cloth: 0, candles: 0, loaf: 0, honey: 0, apples: 0, fruit: 0, horn: 0 }, "the eve's small hours: the bare table");
  });
  test("the candles: two, only on the CANDLE_EVES evenings, unlit until the beat, lit once a date, never by day", () => {
    assert.deepEqual(I.CANDLE_EVES, [-1, 0]);
    for (const [label, e] of [["eve", EVE], ["day 0", D0], ["day 1", D1]]) {
      const on = label !== "day 1";
      for (const c of cells(e)) {
        const p = I.plan(c), q = I.plan(c, { lit: true }), eve = c.phase === "dusk" || (c.phase === "night" && !c.rising);
        if (c.phase === "night" && c.rising) { assert.ok([0, 3].includes(p.table.candles), `${label}: small hours`); continue; }
        if (!eve) { assert.ok(p.table.candles <= 1 && q.table.candles <= 1, `${label} ${c.phase}: never lit by day`); continue; }
        if (!on) { assert.equal(p.table.candles + q.table.candles, 0, `${label} ${c.phase}`); continue; }
        if (c.phase === "dusk") { assert.deepEqual([p.beat, p.table.candles], ["candles", 1], label); assert.equal(q.table.candles, 2); assert.notEqual(q.beat, "candles"); }
        else assert.equal(p.table.candles, 2, `${label}: lit as the evening opens`);
      }
    }
    assert.equal(I.plan(ctx({ ...D0, phase: "night", rising: true })).table.candles, 3, "the small hours: burned down");
    assert.equal(I.marked({}, { beat: "candles" }).lit, true);
  });
  test("the evening: the child first, then the parent, then the elder dips; the loaf torn stays torn; the fruit cut, then dip and fruit in turn", () => {
    const eve = ctx({ ...EVE, phase: "night" });
    assert.equal(I.plan(eve).table.loaf, 1);
    assert.equal(I.plan(eve, I.marked({}, { beat: "dip" })).table.loaf, 2);
    const d0 = ctx({ ...D0, phase: "night" });
    let st = {}; const beats = [];
    for (let i = 0; i < 4; i++) { const p = I.plan(d0, st); beats.push(p.beat); st = I.marked(st, p); }
    assert.deepEqual(beats, ["fruit", "dip", "fruit", "dip"]);
    assert.equal(I.plan(d0).table.fruit, 1, "whole until cut");
    assert.equal(I.plan(d0, { cut: true }).table.fruit, 2);
    assert.equal(I.plan(ctx({ ...D1, phase: "night", rising: true })).table.fruit, 2, "the second day's small hours: the cut fruit's plate");
    assert.equal(I.NEW_FRUIT, true);
  });
  test("the horn (SHOFAR): on the main days' dawn and morning only, never on a Saturday first day, on that year's second day", () => {
    assert.equal(typeof I.SHOFAR, "boolean");
    assert.equal(I.SAT_NO_HORN, true);
    for (const [label, e] of [["eve", EVE], ["day 0", D0], ["day 1", D1], ["sat day 0", SAT.D0], ["sat day 1", SAT.D1]]) for (const c of cells(e)) {
      const day = I.SHOFAR && (c.phase === "dawn" || c.phase === "morning") && label !== "eve" && label !== "sat day 0";
      assert.equal(I.plan(c).table.horn, day ? 1 : 0, `${label} ${c.phase}`);
      assert.equal(I.plan(c).horn, day, `${label} ${c.phase}`);
    }
    assert.equal(I.sat0({ ...SAT.D0, phase: "morning" }), true);
    assert.equal(I.sat0({ ...SAT.D1, phase: "morning" }), true, "the second day knows its first was a Saturday");
    assert.equal(I.sat0({ part: "lead", dayIndex: 0, date: date(2030, 9, 27) }), true, "the eve of 2030 (Friday)");
    assert.equal(I.sat0({ ...D0 }), false);
    assert.equal(I.hornDay({ ...SAT.D1 }), I.SHOFAR);
  });
  test("the casting: on the first afternoon, or the second when the first day is a Saturday; the other afternoon a walk", () => {
    assert.deepEqual([I.TASHLICH, I.SAT_TASHLICH_LATER], [true, true]);
    const aft = (e) => I.plan(ctx({ ...e, phase: "afternoon" })).beat;
    assert.deepEqual([aft(D0), aft(D1)], ["tashlich", "walk"]);
    assert.deepEqual([aft(SAT.D0), aft(SAT.D1)], ["walk", "tashlich"]);
    for (const [y, m, d] of [[2029, 9, 10], [2031, 9, 18]]) assert.equal(aft({ part: "day", dayIndex: 0, date: date(y, m, d) }), "tashlich", `${y}`);
    assert.equal(aft({ part: "day", dayIndex: 1, date: date(2030, 9, 29) }), "tashlich", "2030: the second day");
    const p = I.plan(ctx({ ...D0 })), q = I.plan(ctx({ ...D0 }), { n: 1 });
    assert.deepEqual([p.cast, q.cast], [3, 2], "three cast, two on odd sequences");
  });
  test("the four kinds of day tell the story without waiting for a phase", () => {
    const at = (e, phase, rising, st) => I.plan(ctx({ ...e, phase, rising }), st);
    assert.equal(at(EVE, "night", false).beat, "dip", "night only: the dipping with the candles lit");
    assert.equal(at(EVE, "night", false).table.candles, 2);
    assert.equal(at(D0, "night", false).beat, "fruit");
    assert.equal(at(D1, "night", false).beat, "fold");
    assert.equal(at(D1, "night", false, I.marked({}, { beat: "fold" })).beat, "bare", "once folded, the bare table stays");
    assert.deepEqual(at(D1, "night", false, { folded: true }).table, { cloth: 0, candles: 0, loaf: 0, honey: 0, apples: 0, fruit: 0, horn: 0 });
    assert.equal(at(D1, "dusk", false, { folded: true }).beat, "sit");
    assert.equal(at(D0, "morning", true).beat, "morning", "no night: the morning, then the casting");
    assert.equal(at(EVE, "dusk", false, { lit: true }).beat, "dip", "dawn to dusk: at dusk the candles, then the dipping");
  });
  test("every weather, band, part, day and time of day has a plan for a beat the show plays", () => {
    const beats = new Set([...Object.keys(I.BEATS), "cloth", "loaf", "bowl", "set", "ready", "tashlich", "walk"]);
    for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const e of [EVE, D0, D1, SAT.D0, SAT.D1]) for (const c of cells({ ...e, family: f, condition, band })) {
      for (const st of [{}, { cloth: true, loaf: true }, { lit: true, n: 1, cut: true, torn: true }, { cloth: true, loaf: true, bowl: true, set: true }, { folded: true }]) for (const wet of [0, 2]) {
        const p = I.plan({ ...c, wet }, st);
        assert.ok(beats.has(p.beat), p.beat);
        assert.ok(I.SCENES.includes(p.scene), p.scene);
        if (p.set === "table") assert.ok(I.BEATS[p.step ? "laying" : p.beat], p.beat);
      }
    }
    assert.equal(I.flowMs({ family: "clear", condition: "sunny", wet: 0 }), 900);
    assert.equal(I.flowMs({ family: "partly", condition: "windy", wet: 0 }), 600);
    assert.equal(I.flowMs({ family: "cloudy", condition: "cloudy", wet: 2 }), 600);
  });
});

describe("the art", () => {
  test("people: every frame of a sheet the same size; the parent and the elder 12 × 18, the child 10 × 14; fifteen frames each", () => {
    for (const [k, w, h] of [["parent", 12, 18], ["elder", 12, 18], ["child", 10, 14]]) {
      assert.equal(I.PEOPLE[k].length, 15, k);
      for (const f of I.PEOPLE[k]) { assert.equal(f.length, h, k); for (const r of f) assert.equal(r.length, w, k); }
    }
  });
  test("every layer of the table is the table's size; every colour of the art is in its palette", () => {
    for (const [k, frames] of Object.entries(I.TABLE_ART)) for (const f of frames) {
      assert.equal(f.length, I.TH, k);
      assert.ok(f.every((r) => r.length === I.TW), k);
    }
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(a.pal[ch], `${k}: ${ch}`);
  });
  test("the loaf is round in every frame: no wider than twice its height, one spiral line", () => {
    for (const rows of [I.LOAF, I.LOAF_TORN]) {
      assert.ok(rows[0].length <= 2 * rows.length);
      const pts = []; rows.forEach((r, y) => [...r].forEach((ch, x) => ch === "E" && pts.push([x, y])));
      const seen = new Set([0]), stack = [0];
      while (stack.length) { const [x, y] = pts[stack.pop()]; pts.forEach(([u, v], j) => { if (!seen.has(j) && Math.abs(u - x) <= 1 && Math.abs(v - y) <= 1) { seen.add(j); stack.push(j); } }); }
      assert.equal(seen.size, pts.length, "the spiral is one line");
    }
  });
  test("the horn: a natural horn lying on its cloth (narrow end brown, bell ivory 4 px across); no figure and no carried picture holds it", () => {
    assert.equal(I.HORN.length, 6); assert.equal(I.HORN[0].length, 12);
    assert.equal(I.HORN[0][0], "N", "the narrow end brown, up at the left");
    assert.equal(I.HORN.filter((r) => r[11] !== ".").length, 4, "the bell 4 px across");
    assert.ok(I.HORN.slice(2).every((r) => /[It]$/.test(r)), "the bell's end ivory and tan, no mouthpiece ring");
    assert.ok(I.BOOK.every((r) => /^W+$/.test(r)), "the closed book: one plain colour");
    const horn = new Set(["I", "t", "N"]);
    for (const k of ["parent", "child", "elder", "parentSnow", "childSnow", "elderSnow", "slice", "piece", "seed", "loafCarried", "bowlCarried", "bits", "ring", "water", "lip"]) {
      for (const f of I.ART[k].frames) assert.ok(!f.some((r) => [...r].some((ch) => horn.has(ch))), k);
    }
  });
  test("no cup and no wine on the table; the water is never frozen", () => {
    assert.ok(!Object.values(I.TABLE_ART).flat(2).join("").includes("j"));
    for (const f of I.WATER) assert.ok(!f.join("").includes("n"), "no white on the water");
    assert.equal(I.WATER.length, 8);
  });
});
