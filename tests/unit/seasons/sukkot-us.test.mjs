// Sukkot (United States): 15 Tishrei for seven days with the eve before it;
// the booth's form (three walls, a roof of loose branches with real gaps,
// more shade than sun), what hangs in it, the four kinds lying on the table
// at breakfast when FOUR_KINDS is on (the counts fixed, never on a Saturday
// or in rain), the two
// candles on the candle evenings only, one scene per part, day and time of
// day, the date's memory, rain moving the meal indoors and back, and every
// weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "sukkot-us";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 2, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, wet: 0, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const EVE = { part: "lead", dayIndex: 0 };
const DAYS = [["eve", EVE], ...Array.from({ length: 7 }, (_, k) => [`day ${k}`, { part: "day", dayIndex: k }])];
// The design's table: the eve, then the seven main days.
const TABLE = { 2027: [10, 15], 2028: [10, 4], 2029: [9, 23], 2030: [10, 11], 2031: [10, 1] };
const date = (y, m, d) => new Date(y, m - 1, d, 12);

describe("Sukkot on the calendar", () => {
  test("2027 to 2031: the eve, then seven days from 15 Tishrei, as the design's table and the research's sample dates; no afterglow", () => {
    for (const [y, [m, d]] of Object.entries(TABLE)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.equal(at(-1), null, `${y}`);
      assert.deepEqual(at(0), [ID, "lead", 0], `${y}: the eve`);
      for (let k = 0; k < 7; k++) assert.deepEqual(at(k + 1), [ID, "day", k], `${y}: day ${k}`);
      assert.equal(at(8), null, `${y}: nothing after`);
    }
    // the eve's weekday in the design's table: Fri, Wed, Sun, Fri, Wed
    assert.deepEqual(Object.entries(TABLE).map(([y, [m, d]]) => T.DAY.weekday(T.DAY.num(+y, m, d))), [5, 3, 0, 5, 3]);
  });
  test("the facts: the Hebrew rule (Tishrei is 7), lead 1 and after 0, the United States, Jewish communities, 0.3.1", () => {
    assert.deepEqual(S.date.how, ["hebrew", 7, 15, 7]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Jewish communities"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Sukkot");
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the eve and a day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:lead`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "lead"]);
    const d = T.seasonFor(card({ seasonal_preview: `${ID}:day:3`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([d.id, d.part, d.dayIndex], [ID, "day", 3]);
  });
});

describe("the booth", () => {
  test("three walls (left, back, right; the front open) on poles, and a floor", () => {
    const w = I.walls();
    assert.equal(w.length, 34);
    assert.ok(w.every((r) => r.length === 68));
    for (const x of [4, 63]) assert.equal(w[20][x], "q", `a corner pole at ${x}`);
    assert.match(w[20].slice(8, 60), /^[pcf]+$/, "the back wall across");
  });
  test("the roof is only branches, laid loose: real gaps through the band, open > 0 and < 50 %", () => {
    const full = I.roof(1);
    assert.equal(I.ROOF_GAPS.length, 9);
    const open = I.openShare(full);
    assert.ok(open > 0 && open < 0.5, `open ${open}`);
    for (const g of I.ROOF_GAPS) for (const x of [g, g + 1]) assert.ok(full.slice(0, 7).every((r) => r[I.ROOF.x0 + x] === "."), `a hole at ${g}`);
    assert.match(full.slice(0, 7).join(""), /^[.123]+$/, "greens only");
    assert.ok(full.slice(7).every((r) => /^\.+$/.test(r)), "nothing below the band");
    const half = I.roof(0), mid = (I.ROOF.x0 + I.ROOF.x1) >> 1;
    assert.ok(half.slice(0, 7).every((r) => !/[123]/.test(r.slice(mid + 1))), "the eve's small hours: the right half still bare");
  });
  test("what hangs: the list, a string each; an empty list leaves the booth bare", () => {
    assert.deepEqual(I.HANGINGS, ["apple", "orange", "gourd", "corn", "apple", "corn"]);
    assert.deepEqual([I.CHAIN, I.DRAWING, I.LANTERN], [true, true, true]);
    const st = I.stateOf({ roof: 1, hung: 6, trim: true, table: 0, candles: 0 });
    assert.deepEqual([st.h0, st.h5, st.chain, st.lantern, st.drawing], [1, 1, 1, 1, 1]);
    const bare = I.stateOf({ roof: 1, hung: 0, trim: false, table: 0, candles: 0 });
    assert.equal(Object.entries(bare).filter(([k, v]) => /^h\d$|chain|lantern|drawing/.test(k) && v).length, 0);
  });
  test("the four kinds: one frond, three myrtle twigs on one side, two willow twigs on the other, bound; the citron apart in its box", () => {
    for (const up of [true, false]) {
      const b = I.bundle(up), rows = (re) => b.filter((r) => re.test(r.replace(/i/g, ""))).length;
      assert.equal(rows(/F/), 1, "one frond");
      assert.equal(rows(/[Mm]/), 3, "three myrtle");
      assert.equal(rows(/[xz]/), 2, "two willow");
      assert.ok(b.every((r) => r.slice(16, 18) === "ii"), "bound across");
      const f = b.findIndex((r) => r.includes("F")), my = b.findIndex((r) => /[Mm]/.test(r));
      assert.equal(my < f, up, "MYRTLE_UP: the myrtle's side");
    }
    assert.equal(I.MYRTLE_UP, true);
    assert.equal(I.CITRON.join("").replace(/[^E]/g, "").length > 0, true);
    const k = I.kinds(), gap = k[I.KINDS_AT[1] + 3].slice(I.KINDS_AT[0] + 22, I.KINDS_AT[0] + 24);
    assert.match(gap, /^[o.]+$/, "the citron 2 px apart from the bundle");
  });
});

describe("the story", () => {
  test("one scene for each part, day and time of day (clear, mild, the date fresh)", () => {
    const want = {
      eve: ["watch", "building", "building", "building", "candles", "meal"],
      "day 0": ["sleep", "meal", "meal", "meal", "candles", "meal"],
      "day 6": ["sleep", "meal", "meal", "meal", "meal", "last"],
    };
    for (const [label, e] of DAYS) assert.deepEqual(cells(e).map((c) => I.plan(c).scene), want[label] || ["sleep", "meal", "meal", "meal", "meal", "meal"], label);
    assert.deepEqual(cells(DAYS[3][1]).map((c) => I.plan(c).beat), ["sleep", "breakfast", "breakfast", "guests", "supper", "supper"]);
  });
  test("the eve by day builds on: the roof, the pieces two at a time with the trim at the end, then admiring", () => {
    const c = ctx({ ...EVE, phase: "morning", rising: true });
    let st = {}, beats = [];
    for (let i = 0; i < 6; i++) { const p = I.plan(c, st); beats.push(p.beat); st = I.marked(st, p.beat); }
    assert.deepEqual(beats, ["roof", "hang", "hang", "hang", "admire", "admire"]);
    assert.deepEqual([I.plan(c).roof, I.plan(c).hung], [0, 0]);
    assert.deepEqual([I.plan(c, { roof: true, hung: 4 }).hung, I.plan(c, { roof: true, hung: 4 }).trim], [4, false]);
    const dusk = I.plan(ctx({ ...EVE, phase: "dusk" }));
    assert.deepEqual([dusk.roof, dusk.hung, dusk.trim], [1, 6, true], "from dusk on the eve the booth is whole whatever the marks say");
    assert.deepEqual([I.plan(ctx({ ...EVE, phase: "night", rising: true })).roof, I.plan(ctx({ ...EVE, phase: "night", rising: true })).hung], [0, 0], "the eve's small hours: half a roof");
  });
  test("the candles: two, only on the CANDLE_EVES evenings, unlit until the beat, lit once a date; never by day", () => {
    assert.deepEqual(I.CANDLE_EVES, [-1, 0]);
    for (const [label, e] of DAYS) {
      const on = label === "eve" || label === "day 0";
      for (const c of cells(e)) {
        const p = I.plan(c), q = I.plan(c, { lit: true }), eve = c.phase === "dusk" || (c.phase === "night" && !c.rising);
        if (!eve || !on) { assert.equal(p.candles + q.candles, 0, `${label} ${c.phase}`); continue; }
        if (c.phase === "dusk") { assert.deepEqual([p.beat, p.candles], ["candles", 1], label); assert.equal(q.candles, 2); assert.notEqual(q.beat, "candles"); }
        else assert.equal(p.candles, 2, `${label}: lit as the evening opens`);
        assert.equal(q.table, 3, "the loaf and the honey on the candle evenings");
      }
    }
    assert.equal(I.plan(ctx({ dayIndex: 1, phase: "dusk" })).table, 1, "other evenings: the table laid as the supper opens");
  });
  test("the four kinds (FOUR_KINDS): on the table at breakfast on the main days only, never on a Saturday, never in rain, never later in the day", () => {
    assert.equal(typeof I.FOUR_KINDS, "boolean");
    for (const [label, e] of DAYS) for (const c of cells(e)) {
      const day = c.phase === "dawn" || c.phase === "morning", p = I.plan({ ...c, date: date(2027, 10, 18) });
      assert.equal(p.kinds, I.FOUR_KINDS && day && label !== "eve", `${label} ${c.phase}`);
    }
    assert.equal(I.plan(ctx({ phase: "morning", rising: true, date: date(2027, 10, 16) })).kinds, false, "16 October 2027 is a Saturday");
    for (const d of [[2028, 10, 7], [2029, 9, 29], [2030, 10, 12], [2031, 10, 4]]) assert.equal(I.sabbath({ phase: "morning", date: date(...d) }), true, d.join("-"));
    assert.equal(I.sabbath({ phase: "dusk", rising: false, date: date(2027, 10, 22) }), true, "a Friday from dusk");
    assert.equal(I.sabbath({ phase: "morning", date: date(2027, 10, 22) }), false);
    assert.equal(I.plan(ctx({ family: "rain", condition: "rainy" })).kinds, false);
  });
  test("the small hours: someone asleep in the booth, but not in rain, a storm, the exceptional or the frost", () => {
    const c = ctx({ phase: "night", rising: true });
    assert.deepEqual([I.plan(c).beat, I.plan(c).bag], ["sleep", true]);
    for (const f of ["rain", "storm", "exceptional"]) assert.deepEqual([I.plan({ ...c, family: f }).beat, I.plan({ ...c, family: f }).bag], ["watch", false], f);
    assert.equal(I.plan({ ...c, band: "freezing" }).beat, "watch");
    assert.deepEqual([I.plan({ ...c, family: "snow" }).beat, I.plan({ ...c, family: "snow" }).bag], ["watch", false], "nobody sleeps out in falling snow");
    assert.equal(I.SLEEPS_OUT, true);
  });
  test("the evening: supper, then the stars in turn; the stars only on a clear or partly cloudy night; the seventh day's last", () => {
    const c = ctx({ phase: "night", rising: false });
    assert.deepEqual([0, 1, 2, 3].map((n) => I.plan(c, { n }).beat), ["supper", "stars", "supper", "stars"]);
    assert.deepEqual([0, 1].map((n) => I.plan(ctx({ ...EVE, phase: "night" }), { n }).beat), ["first", "stars"]);
    assert.equal(I.plan(ctx({ dayIndex: 6, phase: "night" }), { n: 1 }).beat, "last");
    for (const [f, cond] of Object.entries(FAMILIES)) assert.equal(I.starsOut({ phase: "night", family: f, condition: cond }), f === "clear" || f === "partly", f);
    assert.equal(I.starsOut({ phase: "afternoon", family: "clear" }), false);
    assert.equal(I.plan(c, { stars: true }).stars, true, "once seen, the stars stay for the date");
    const slept = I.marked({}, "sky");
    assert.deepEqual([slept.stars, slept.n | 0, I.plan(c, slept).beat], [true, 0, "supper"], "the stars seen in the small hours: the evening still opens with supper");
    assert.equal(I.plan({ ...c, family: "cloudy" }, { stars: true }).stars, false);
  });
  test("rain over a meal: indoors until carried in, then the empty booth; dry with wet cards: back out (COMES_BACK) or still empty, then the meal", () => {
    assert.equal(typeof I.COMES_BACK, "boolean");
    for (const f of ["rain", "storm", "exceptional"]) for (const c of cells({ family: f })) {
      const p = I.plan(c);
      if (c.phase === "night" && c.rising) continue;
      assert.equal(p.beat, "indoors", `${f} ${c.phase}`);
      assert.equal(p.kinds, false);
      const q = I.plan(c, { in: true });
      assert.deepEqual([q.beat, q.table, q.candles], ["empty", 0, 0]);
    }
    const dry = ctx({ family: "cloudy", wet: 2 }), st = I.marked({}, "indoors");
    assert.deepEqual([I.plan(dry, st).beat, I.plan(dry, st).table], I.COMES_BACK ? ["back", 0] : ["empty", 0]);
    assert.equal(I.plan(dry, { back: true }).beat, "guests");
    assert.equal(I.plan(ctx({ family: "cloudy" }), st).beat, "guests", "dry cards: the meal as usual");
    // a second shower in the same date plays again: carried in, then (COMES_BACK) back out
    const back = I.marked(st, "back"), again = I.marked(back, "indoors");
    assert.deepEqual([back.in, back.back, again.in, again.back], [false, true, true, false]);
    assert.equal(I.plan(ctx({ family: "rain" }), back).beat, "indoors", "rain after the plates came back: carried in again");
    if (I.COMES_BACK) assert.equal(I.plan(dry, again).beat, "back", "and out again once it stops");
    assert.equal(I.plan(ctx({ ...EVE, family: "rain", phase: "morning", rising: true })).beat, "roof", "on the eve by day the work goes on in rain");
  });
  test("the four kinds of day all tell the story without waiting for a phase", () => {
    const e = { part: "day", dayIndex: 3 }, at = (phase, rising, st) => I.plan(ctx({ ...e, phase, rising }), st);
    assert.equal(at("night", false).beat, "supper", "night only: supper in the evening");
    assert.equal(at("morning", true).beat, "breakfast", "no night: breakfast by day");
    assert.equal(at("dusk", false).beat, "supper", "a dusk: supper");
    const eve = (phase, rising) => I.plan(ctx({ ...EVE, phase, rising }));
    assert.deepEqual([eve("night", false).roof, eve("night", false).candles], [1, 2], "the eve with a night only: whole, the candles lit");
  });
  test("every weather, band, part, day and time of day has a plan for a beat the show plays", () => {
    for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [, e] of DAYS) for (const c of cells({ ...e, family: f, condition, band })) {
      for (const st of [{}, { roof: true, hung: 2 }, { lit: true, n: 1, in: true }, { back: true, stars: true }]) for (const wet of [0, 2]) {
        const p = I.plan({ ...c, wet }, st);
        assert.ok(I.BEATS[p.beat], `${p.beat}`);
        assert.ok(["watch", "building", "candles", "meal", "sleep", "last", "indoors"].includes(p.scene));
      }
    }
  });
});

describe("the art", () => {
  test("the table: the loaf and honey only on the candle evenings' frame; the four kinds cover none of what stands on the table at breakfast", () => {
    const f = I.ART.table.frames, has = (rows, re) => re.test(rows.join(""));
    assert.deepEqual(f.map((rows) => has(rows, /D/)), [false, false, false, true, false, false], "the loaf");
    assert.deepEqual(f.map((rows) => has(rows, /W/)), [false, false, false, false, true, false], "the guest's dish, on its own frame");
    const k = I.kinds(), laid = f[5];
    for (let y = 0; y < 34; y++) for (let x = 0; x < 68; x++) if (/[^.o]/.test(k[y][x])) assert.match(laid[y][x], /[.oZV]/, `the kinds over the table's things at ${x},${y}`);
    for (const p of I.ART.table.frames.slice(2)) assert.ok(/[O]/.test(p.join("")), "plates laid");
  });
  test("people: every frame of a sheet the same size; the parent and the guest 12 × 18, the child 10 × 14; eleven frames each", () => {
    for (const [k, w, h] of [["parent", 12, 18], ["guest", 12, 18], ["kid", 10, 14]]) {
      assert.equal(I.PEOPLE[k].length, 11, k);
      for (const f of I.PEOPLE[k]) { assert.equal(f.length, h, k); for (const r of f) assert.equal(r.length, w, k); }
    }
  });
  test("every layer of the booth is the booth's size; every colour of the art is in its palette", () => {
    for (const k of ["walls", "roof", "snow", "stars", "drawing", "table", "candles", "kinds", "bag"]) for (const f of I.ART[k].frames) {
      assert.equal(f.length, 34, k);
      assert.ok(f.every((r) => r.length === 68), k);
    }
    // what sways is cut to a box of its own inside the booth, its string's top on the box's top row
    for (const [k, [x0, y0, w, h, sx]] of Object.entries(I.SWAY_BOX)) {
      const f = I.ART[/^h\d$/.test(k) ? "hang" : k].frames[/^h\d$/.test(k) ? +k.slice(1) : 0];
      assert.deepEqual([f[0].length, f.length], [w, h], k);
      assert.ok(x0 >= 0 && y0 >= 7 && x0 + w <= 68 && y0 + h <= 34, k);
      if (k !== "chain") assert.equal(f[0][sx], "q", `${k}: the string's top`);
    }
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(a.pal[ch], `${k}: ${ch}`);
  });
  test("nothing drawn above the booth: the roof's top row is the picture's top; no cup on the table", () => {
    for (const f of I.ART.table.frames) assert.ok(!f.join("").includes("R"), "no flame or cup in the table");
    assert.equal(I.ART.table.frames.length, 6);
  });
});
