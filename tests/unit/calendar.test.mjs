// The calendar: day numbers from local dates (DST, midnight), the date rules
// (fixed days and ranges across New Year, Orthodox and Western Easter with
// offsets, n-th weekday), the three-part beats and the resolver's overlap
// rule (any holiday beats every everyday show; day > lead > after; then the
// nearer main day; shows still level take turns, whatever the lengths of
// their main days), the turn order, and that the old priority field is
// rejected.
import { test, describe, after } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "./env.mjs";

const { DAY, DATE, resolveDate, resolveAll, forcedBeat, parsePick, makeSeason } = T;
const { orthodoxEaster, westernEaster, turnOf, nextTurn } = T.CALENDAR;
const TZ0 = process.env.TZ;
after(() => { if (TZ0 === undefined) delete process.env.TZ; else process.env.TZ = TZ0; });
const iso = (n) => DAY.iso(n);
const fake = (id, date, parts, extra) => makeSeason({ id, date, parts, play: async () => {}, ...extra });

describe("day numbers", () => {
  test("from local dates, round trip, weekday", () => {
    const n = DAY.of(new Date(2026, 11, 25, 18));
    assert.equal(iso(n), "2026-12-25");
    assert.equal(DAY.num(2026, 12, 25), n);
    assert.equal(DAY.weekday(n), 5, "a Friday");
    assert.deepEqual(DAY.ymd(n), [2026, 12, 25]);
    const d = DAY.date(n);
    assert.deepEqual([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()], [2026, 11, 25, 12], "local noon");
    assert.equal(DAY.num(2026, 12, 32), DAY.num(2027, 1, 1), "rolls over");
  });
  for (const tz of ["Europe/Athens", "America/New_York", "Pacific/Kiritimati", "Pacific/Pago_Pago"]) test(`DST changes and midnight do not move the day (TZ=${tz})`, () => {
    process.env.TZ = tz;
    try {
      for (const [y, m, d] of [[2026, 3, 29], [2026, 10, 25], [2026, 3, 8], [2026, 11, 1]]) { // EU and US DST switch days
        const n = DAY.num(y, m, d);
        for (const h of [0, 1, 2, 3, 4, 12, 23]) assert.equal(DAY.of(new Date(y, m - 1, d, h, 30)), n, `${y}-${m}-${d} ${h}:30`);
        assert.equal(DAY.of(new Date(y, m - 1, d, 0, 0, 0, 0)), n);
        assert.equal(DAY.of(new Date(y, m - 1, d, 23, 59, 59, 999)), n);
        assert.equal(DAY.of(new Date(y, m - 1, d + 1, 0, 0, 0, 0)), n + 1);
        assert.equal(DAY.of(DAY.date(n)), n);
      }
    } finally {
      process.env.TZ = TZ0 || "UTC";
    }
  });
});

describe("Easter", () => {
  test("Orthodox Easter on known dates (Julian computus, Gregorian calendar)", () => {
    const known = { 2016: "2016-05-01", 2021: "2021-05-02", 2022: "2022-04-24", 2023: "2023-04-16", 2024: "2024-05-05", 2025: "2025-04-20", 2026: "2026-04-12",
      2027: "2027-05-02", 2028: "2028-04-16", 2029: "2029-04-08", 2030: "2030-04-28", 2031: "2031-04-13", 2035: "2035-04-29" };
    for (const [y, d] of Object.entries(known)) assert.equal(iso(orthodoxEaster(+y)), d, y);
  });
  test("Orthodox Easter 1900–2099: a Sunday between 4 Apr and 8 May", () => {
    for (let y = 1900; y <= 2099; y++) {
      const n = orthodoxEaster(y), [, m, d] = DAY.ymd(n);
      assert.equal(DAY.weekday(n), 0, `${y} Sunday`);
      assert.ok((m === 4 && d >= 4) || (m === 5 && d <= 8), `${y}: ${iso(n)}`);
    }
  });
  test("Western Easter on known dates and 1900–2099 between 22 Mar and 25 Apr, a Sunday", () => {
    const known = { 2000: "2000-04-23", 2019: "2019-04-21", 2024: "2024-03-31", 2025: "2025-04-20", 2026: "2026-04-05", 2027: "2027-03-28", 2028: "2028-04-16", 2038: "2038-04-25" };
    for (const [y, d] of Object.entries(known)) assert.equal(iso(westernEaster(+y)), d, y);
    for (let y = 1900; y <= 2099; y++) {
      const n = westernEaster(y), [, m, d] = DAY.ymd(n);
      assert.equal(DAY.weekday(n), 0, `${y}`);
      assert.ok((m === 3 && d >= 22) || (m === 4 && d <= 25), `${y}: ${iso(n)}`);
    }
  });
  test("offsets and lengths: Palm Sunday −7, Pentecost +49, Easter Sunday + Monday", () => {
    const o = (r, y) => r.occ(y).map(({ start, end }) => [iso(start), iso(end)]);
    assert.deepEqual(o(DATE.orthodoxEaster(-7), 2027), [["2027-04-25", "2027-04-25"]]);
    assert.deepEqual(o(DATE.orthodoxEaster(49), 2027), [["2027-06-20", "2027-06-20"]]);
    assert.deepEqual(o(DATE.orthodoxEaster(0, 2), 2028), [["2028-04-16", "2028-04-17"]]);
    assert.deepEqual(o(DATE.westernEaster(-2), 2026), [["2026-04-03", "2026-04-03"]]);
  });
});

describe("date rules", () => {
  const o = (r, y) => r.occ(y).map(({ start, end }) => [iso(start), iso(end)]);
  test("fixed days and ranges, also across New Year", () => {
    assert.deepEqual(o(DATE.fixed(12, 25), 2026), [["2026-12-25", "2026-12-25"]]);
    assert.deepEqual(o(DATE.fixed(3, 1, 3, 8), 2027), [["2027-03-01", "2027-03-08"]]);
    assert.deepEqual(o(DATE.fixed(12, 31, 1, 1), 2026), [["2026-12-31", "2027-01-01"]]);
  });
  test("n-th and last weekday of a month; custom rules", () => {
    assert.deepEqual(o(DATE.nthWeekday(5, 0, 2), 2027), [["2027-05-09", "2027-05-09"]], "2nd Sunday of May");
    assert.deepEqual(o(DATE.nthWeekday(5, 1, -1), 2026), [["2026-05-25", "2026-05-25"]], "last Monday of May");
    assert.deepEqual(o(DATE.nthWeekday(11, 4, 4), 2026), [["2026-11-26", "2026-11-26"]], "4th Thursday of November");
    assert.deepEqual(o(DATE.custom("two", (y) => [[y, 2, 3], [y, 9, 1, 2]]), 2026), [["2026-02-03", "2026-02-03"], ["2026-09-01", "2026-09-02"]]);
  });
  test("the regional shows' rules: DATE.orthodoxEaster(offset, days) and DATE.nthWeekday(month, weekday, n), kept as data", () => {
    // Caloianul: the third Tuesday after Orthodox Easter to the Thursday
    assert.deepEqual(o(DATE.orthodoxEaster(16, 3), 2027), [["2027-05-18", "2027-05-20"]]);
    assert.deepEqual(o(DATE.orthodoxEaster(16, 3), 2031), [["2031-04-29", "2031-05-01"]]);
    for (let y = 2026; y <= 2040; y++) assert.deepEqual([0, 1, 2].map((k) => DAY.weekday(DATE.orthodoxEaster(16, 3).occ(y)[0].start + k)), [2, 3, 4], `${y}: Tue–Thu`);
    // Sâmbra oilor: the first Sunday of May; Tânjaua: the second
    assert.deepEqual(o(DATE.nthWeekday(5, 0, 1), 2027), [["2027-05-02", "2027-05-02"]]);
    assert.deepEqual(o(DATE.nthWeekday(5, 0, 1), 2030), [["2030-05-05", "2030-05-05"]]);
    assert.deepEqual(o(DATE.nthWeekday(5, 0, 2), 2027), [["2027-05-09", "2027-05-09"]]);
    assert.deepEqual(o(DATE.nthWeekday(5, 0, 2), 2026), [["2026-05-10", "2026-05-10"]]);
    // the core keeps them as data and makes them again (calendar facts)
    assert.deepEqual(DATE.orthodoxEaster(16, 3).how, ["orthodoxEaster", 16, 3]);
    assert.deepEqual(DATE.nthWeekday(5, 0, 1).how, ["nthWeekday", 5, 0, 1, 1]);
    assert.deepEqual(o(DATE.nthWeekday(5, 0, 1, 2), 2027), [["2027-05-02", "2027-05-03"]], "an optional day count");
  });
  test("DATE.nthWeekday(…, onOrthodoxEaster): on Orthodox Easter Sunday the day moves; other years it stays", () => {
    // Sâmbra oilor: the first Sunday of May, the Sunday after when it is Orthodox Easter
    const r = DATE.nthWeekday(5, 0, 1, 1, 7);
    for (const [y, d] of [[2027, "05-09"], [2032, "05-09"], [2040, "05-13"], [2043, "05-10"]]) {
      assert.equal(iso(orthodoxEaster(y) + 7), `${y}-${d}`, `${y}: Orthodox Easter is the first Sunday of May`);
      assert.deepEqual(o(r, y), [[`${y}-${d}`, `${y}-${d}`]], `${y}: the Sunday after`);
    }
    for (const [y, d] of [[2026, "05-03"], [2028, "05-07"], [2029, "05-06"], [2030, "05-05"], [2031, "05-04"], [2033, "05-01"]]) assert.deepEqual(o(r, y), [[`${y}-${d}`, `${y}-${d}`]], `${y}: the first Sunday`);
    for (let y = 1950; y <= 2100; y++) assert.notEqual(r.occ(y)[0].start, orthodoxEaster(y), `${y}: never Orthodox Easter Sunday`);
    assert.deepEqual(r.how, ["nthWeekday", 5, 0, 1, 1, 7]);
    assert.deepEqual(DATE[r.how[0]](...r.how.slice(1)).occ(2027), r.occ(2027), "made again from its data");
    assert.deepEqual(DATE.nthWeekday(5, 0, 2, 1, 0).how, ["nthWeekday", 5, 0, 2, 1], "0: no move, and nothing more recorded");
  });
  test("DATE.weekdayOnOrAfter(m, d, weekday, days, offset): the first Sunday of Advent, kept as data", () => {
    const o = (r, y) => r.occ(y).map(({ start, end }) => [iso(start), iso(end)]);
    const advent = DATE.weekdayOnOrAfter(11, 27, 0);
    for (const [y, d] of [[2026, "11-29"], [2027, "11-28"], [2028, "12-03"], [2029, "12-02"], [2030, "12-01"], [2033, "11-27"]]) assert.deepEqual(o(advent, y), [[`${y}-${d}`, `${y}-${d}`]], `${y}`);
    for (let y = 1950; y <= 2100; y++) {
      const s = advent.occ(y)[0].start;
      assert.equal(DAY.weekday(s), 0, `${y}: a Sunday`);
      assert.equal(DAY.num(y, 12, 25) - s >= 22 && DAY.num(y, 12, 25) - s <= 28, true, `${y}: four Sundays before Christmas`);
    }
    assert.deepEqual(o(DATE.weekdayOnOrAfter(11, 16, 3), 2026), [["2026-11-18", "2026-11-18"]], "the Wednesday on or after 16 Nov");
    assert.deepEqual(o(DATE.weekdayOnOrAfter(11, 27, 0, 2, -1), 2027), [["2027-11-27", "2027-11-28"]], "an offset and a day count");
    assert.deepEqual(advent.how, ["weekdayOnOrAfter", 11, 27, 0, 1, 0]);
    assert.deepEqual(DATE[advent.how[0]](...advent.how.slice(1)).occ(2028), advent.occ(2028), "made again from its data");
  });
  test("DATE.weekdayOnOrAfter(..., [at, by]): moved on a day relative to Western Easter (the Bollenstreek parade)", () => {
    const o = (r, y) => r.occ(y).map(({ start, end }) => [iso(start), iso(end)]);
    const corso = DATE.weekdayOnOrAfter(4, 17, 6, 1, 0, [-1, -7]);
    // Every edition kept 2017 to 2027 (2020 and 2021 cancelled), and the computed years to 2031.
    for (const [y, d] of [[2017, "04-22"], [2018, "04-21"], [2019, "04-13"], [2022, "04-23"], [2023, "04-22"], [2024, "04-20"], [2025, "04-12"], [2026, "04-18"], [2027, "04-17"], [2028, "04-22"], [2029, "04-21"], [2030, "04-13"], [2031, "04-19"]]) assert.deepEqual(o(corso, y), [[`${y}-${d}`, `${y}-${d}`]], `${y}`);
    for (let y = 1950; y <= 2100; y++) {
      const s = corso.occ(y)[0].start;
      assert.equal(DAY.weekday(s), 6, `${y}: a Saturday`);
      assert.notEqual(s, westernEaster(y) - 1, `${y}: never Holy Saturday`);
    }
    assert.deepEqual(corso.how, ["weekdayOnOrAfter", 4, 17, 6, 1, 0, [-1, -7]]);
    assert.deepEqual(DATE[corso.how[0]](...corso.how.slice(1)).occ(2030), corso.occ(2030), "made again from its data");
    assert.deepEqual(DATE.weekdayOnOrAfter(4, 17, 6, 1, 0, null).how, ["weekdayOnOrAfter", 4, 17, 6, 1, 0], "none: nothing more recorded");
  });
  test("DATE.fixedMoved(m, d, weekday, by): King's Day, 27 April, the 26th when the 27th is a Sunday", () => {
    const o = (r, y) => r.occ(y).map(({ start, end }) => [iso(start), iso(end)]);
    const kd = DATE.fixedMoved(4, 27, 0, -1);
    for (const [y, d] of [[2014, "04-26"], [2025, "04-26"], [2026, "04-27"], [2027, "04-27"], [2031, "04-26"], [2036, "04-26"]]) assert.deepEqual(o(kd, y), [[`${y}-${d}`, `${y}-${d}`]], `${y}`);
    for (let y = 1950; y <= 2100; y++) assert.notEqual(DAY.weekday(kd.occ(y)[0].start), 0, `${y}: never a Sunday`);
    assert.deepEqual(kd.how, ["fixedMoved", 4, 27, 0, -1, 1]);
    assert.deepEqual(DATE[kd.how[0]](...kd.how.slice(1)).occ(2031), kd.occ(2031), "made again from its data");
  });
  test("DATE.fixedMoved(…, also): more weekdays to move on (Flora Day: 8 May, the Saturday before a Sunday or a Monday)", () => {
    const o = (r, y) => r.occ(y).map(({ start, end }) => [iso(start), iso(end)]);
    const flora = DATE.fixedMoved(5, 8, 0, -1, 1, [[1, -2]]);
    for (let y = 1950; y <= 2100; y++) {
      const wd = DAY.weekday(DAY.num(y, 5, 8)), day = wd === 0 ? 7 : wd === 1 ? 6 : 8;
      assert.deepEqual(o(flora, y), [[`${y}-05-0${day}`, `${y}-05-0${day}`]], `${y}`);
      if (day !== 8) assert.equal(DAY.weekday(flora.occ(y)[0].start), 6, `${y}: a Saturday`);
    }
    // it moves once: 1 May 2033, a Sunday, goes to Monday and not on from there
    assert.deepEqual(o(DATE.fixedMoved(5, 1, 0, 1, 2, [[1, 1]]), 2033), [["2033-05-02", "2033-05-03"]], "one move, and a day count");
    assert.deepEqual(flora.how, ["fixedMoved", 5, 8, 0, -1, 1, [[1, -2]]]);
    assert.equal(flora.label, "8.5, -1 on weekday 0, -2 on weekday 1");
    assert.deepEqual(DATE[flora.how[0]](...flora.how.slice(1)).occ(2028), flora.occ(2028), "made again from its data");
    for (const none of [null, []]) assert.deepEqual(DATE.fixedMoved(4, 27, 0, -1, 1, none).how, ["fixedMoved", 4, 27, 0, -1, 1], "none: nothing more recorded");
  });
});

describe("beats and the resolver", () => {
  test("a range across New Year resolves on both sides of it, with lead and after", () => {
    const ny = fake("new-year", DATE.fixed(12, 31, 1, 1));
    const at = (y, m, d) => { const b = resolveDate(DAY.num(y, m, d), [ny]); return b && [b.part, b.dayIndex, b.daysToDay, b.daysFromDay, b.partDays]; };
    assert.deepEqual(at(2026, 12, 28), null);
    assert.deepEqual(at(2026, 12, 29), ["lead", 0, 2, 0, 2]);
    assert.deepEqual(at(2026, 12, 31), ["day", 0, 0, 0, 2]);
    assert.deepEqual(at(2027, 1, 1), ["day", 1, 0, 0, 2]);
    assert.deepEqual(at(2027, 1, 3), ["after", 1, 0, 2, 2]);
    assert.deepEqual(at(2027, 1, 4), null);
    assert.deepEqual(at(2026, 1, 1), ["day", 1, 0, 0, 2], "the occurrence that started the year before");
  });
  test("lead/after lengths: defaults 2/2, numbers or { days }, 0 turns a part off", () => {
    assert.deepEqual([fake("a", DATE.fixed(6, 1)).parts.lead.days, fake("a", DATE.fixed(6, 1)).parts.after.days], [2, 2]);
    const s = fake("b", DATE.fixed(6, 10), { lead: 0, after: { days: 5, phases: ["night"] } });
    assert.deepEqual([s.parts.lead.days, s.parts.after.days, s.parts.after.phases], [0, 5, ["night"]]);
    assert.equal(resolveDate(DAY.num(2026, 6, 9), [s]), null);
    const b = resolveDate(DAY.num(2026, 6, 15), [s]);
    assert.deepEqual([b.part, b.dayIndex, b.phases], ["after", 4, ["night"]]);
  });
  const at = (list, y, m, d) => { const b = resolveDate(DAY.num(y, m, d), list); return b && `${b.id}:${b.part}`; };
  // every show due on a date: "a:day+b:day" (they take turns), "-" for none
  const all = (list, y, m, d) => resolveAll(DAY.num(y, m, d), list).map((b) => `${b.id}:${b.part}`).join("+") || "-";
  test("overlaps: day > lead > after; same part: the nearer main day", () => {
    const a = fake("a", DATE.fixed(6, 10)), b = fake("b", DATE.fixed(6, 12));
    assert.equal(all([a, b], 2026, 6, 11), "b:lead", "b's lead-up cuts a's afterglow");
    assert.equal(all([a, b], 2026, 6, 12), "b:day");
    const c = fake("c", DATE.fixed(6, 11), { lead: 3 });
    assert.equal(all([b, c], 2026, 6, 11), "c:day", "a day beats a lead-up");
    const x = fake("x", DATE.fixed(7, 3)), y = fake("y", DATE.fixed(7, 4));
    assert.equal(all([x, y], 2026, 7, 2), "x:lead", "both in their lead-up: the nearer day wins");
    assert.equal(all([x, y], 2026, 7, 5), "y:after", "both in their afterglow: the nearer day wins");
  });
  test("the nearer main day beats the alphabetical order", () => {
    // 4 Sep: z's lead-up is 1 day from its day, a's 2 days. 7 Sep: z's
    // afterglow is 1 day after its day, a's 2 days.
    const a = fake("a", DATE.fixed(9, 6)), z = fake("z", DATE.fixed(9, 5));
    assert.equal(all([a, z], 2026, 9, 4), "z:lead", "lead-ups: z is nearer, though a comes first");
    const a2 = fake("a", DATE.fixed(9, 5)), z2 = fake("z", DATE.fixed(9, 6));
    assert.equal(all([a2, z2], 2026, 9, 7), "z:after", "afterglows: z is nearer, though a comes first");
  });
  test("lead-ups and afterglows: the nearer main day wins, whatever the lengths", () => {
    // 10 Oct: z-near's 4-day lead-up is 1 day from its 2 main days, a-far's
    // 2-day lead-up 2 days from its 1 main day. The lengths of the parts and
    // of the main days do not count outside a main day.
    const zl = fake("z-near", DATE.fixed(10, 11, 10, 12), { lead: 4 }), al = fake("a-far", DATE.fixed(10, 12), { lead: 2 });
    assert.equal(all([al, zl], 2026, 10, 10), "z-near:lead", "lead-ups: the nearer, though it is longer and a-far comes first");
    assert.equal(all([zl, al], 2026, 10, 10), "z-near:lead", "whatever the order");
    // 20 Oct: z-near's 4-day afterglow is 1 day after its 2 main days, a-far's
    // 2-day afterglow 2 days after its 1 main day.
    const za = fake("z-near", DATE.fixed(10, 18, 10, 19), { after: 4 }), aa = fake("a-far", DATE.fixed(10, 18), { after: 2 });
    assert.equal(all([aa, za], 2026, 10, 20), "z-near:after", "afterglows: the nearer, though it is longer and a-far comes first");
    assert.equal(all([za, aa], 2026, 10, 20), "z-near:after", "whatever the order");
  });
  test("two main days on one date take turns, whatever the lengths of the main days; resolveAll lists them by id", () => {
    const p = fake("p", DATE.fixed(8, 1)), r = fake("r", DATE.fixed(8, 1));
    assert.equal(all([r, p], 2026, 8, 1), "p:day+r:day", "two one-day holidays");
    assert.equal(all([p, r], 2026, 8, 1), "p:day+r:day", "whatever the order");
    const long = fake("a-long", DATE.fixed(3, 1, 3, 9)), one = fake("z-one", DATE.fixed(3, 8));
    assert.equal(all([long, one], 2026, 3, 8), "a-long:day+z-one:day", "one main day against nine: they take turns, no show yields by length");
    assert.equal(all([long, one], 2026, 3, 7), "a-long:day", "z-one's lead-up does not cut a main day");
    assert.equal(all([long, one], 2026, 3, 9), "a-long:day", "nor its afterglow");
    const two = fake("b-two", DATE.fixed(4, 10, 4, 11)), three = fake("a-three", DATE.fixed(4, 11, 4, 13));
    assert.equal(all([two, three], 2026, 4, 11), "a-three:day+b-two:day", "two days against three");
    assert.equal(all([two, three], 2026, 4, 12), "a-three:day");
    const t1 = fake("t-c", DATE.fixed(5, 5)), t2 = fake("t-a", DATE.fixed(5, 4, 5, 5)), t3 = fake("t-b", DATE.fixed(5, 5, 5, 6));
    assert.equal(all([t3, t1, t2], 2026, 5, 5), "t-a:day+t-b:day+t-c:day", "three on one date: all three");
    // a multi-day holiday whose every main day meets another holiday still plays on each of them
    const sun = fake("x-sun", DATE.fixed(5, 30)), mon = fake("x-mon", DATE.fixed(5, 31)), both = fake("a-both", DATE.fixed(5, 30, 5, 31));
    assert.deepEqual([all([both, sun, mon], 2026, 5, 30), all([both, sun, mon], 2026, 5, 31)], ["a-both:day+x-sun:day", "a-both:day+x-mon:day"]);
  });
  test("two lead-ups, or two afterglows, as near to their main days take turns too", () => {
    // 10 Sep: two lead-ups, both 1 day before the same day (11 Sep)…
    const b = fake("b-show", DATE.fixed(9, 11)), m = fake("m-show", DATE.fixed(9, 11));
    assert.equal(all([m, b], 2026, 9, 10), "b-show:lead+m-show:lead");
    // …and two afterglows each 1 day after a day, from different days.
    const k = fake("k-show", DATE.fixed(9, 20), { after: 3 }), j = fake("j-show", DATE.fixed(9, 19, 9, 20));
    assert.equal(all([k, j], 2026, 9, 21), "j-show:after+k-show:after");
    // a lead-up and an afterglow as near: the lead-up (day > lead > after)
    const e = fake("e-show", DATE.fixed(9, 25)), f = fake("f-show", DATE.fixed(9, 27));
    assert.equal(all([e, f], 2026, 9, 26), "f-show:lead");
  });
  test("whose turn it is: resolveDate gives the first id, or the first at or after a given id, round to the start", () => {
    const p = fake("p", DATE.fixed(8, 1)), r = fake("r", DATE.fixed(8, 1)), t = fake("t", DATE.fixed(8, 1)), n = DAY.num(2026, 8, 1);
    assert.equal(resolveDate(n, [t, r, p]).id, "p", "no turn yet: the first id");
    assert.deepEqual(["p", "q", "r", "s", "t", "u"].map((x) => resolveDate(n, [t, r, p], x).id), ["p", "r", "r", "t", "t", "p"]);
    const ids = resolveAll(n, [t, r, p]).map((b) => b.id);
    assert.deepEqual([nextTurn(ids, "p"), nextTurn(ids, "r"), nextTurn(ids, "t")], ["r", "t", "p"]);
    assert.equal(turnOf([], "p"), null);
    // window by window: every show plays, in turn, also when one has more main days
    const long = fake("a-long", DATE.fixed(3, 1, 3, 9)), one = fake("z-one", DATE.fixed(3, 8)), m8 = DAY.num(2026, 3, 8);
    assert.deepEqual(windows(m8, [long, one], 5), ["a-long", "z-one", "a-long", "z-one", "a-long"]);
  });
  // The shows played by k windows in a row on day n (each window passes the turn on).
  const windows = (n, list, k) => {
    const ids = resolveAll(n, list).map((b) => b.id), played = [];
    let turn = null;
    for (let i = 0; i < k; i++) { const b = resolveDate(n, list, turn); played.push(b.id); turn = nextTurn(ids, b.id); }
    return played;
  };
  const days = (list, from, to) => {
    const got = [];
    for (let n = from; n <= to; n++) got.push(`${iso(n).slice(5)} ${resolveAll(n, list).map((b) => `${b.id}:${b.part}:${b.dayIndex}`).join("+") || "-"}`);
    return got;
  };
  test("Rusalii and 1 Iunie take turns when they meet: Pentecost Monday 2026, Pentecost Sunday 2031", () => {
    const rus = T.season("rusalii-ro"), iun = T.season("unu-iunie-ro"); // the shipped seasons, both 2/2 days around their main days
    assert.equal(iso(orthodoxEaster(2026)), "2026-04-12");
    assert.deepEqual(days([rus, iun], DAY.num(2026, 5, 27), DAY.num(2026, 6, 5)), [
      "05-27 -", "05-28 -", "05-29 rusalii-ro:lead:0", "05-30 rusalii-ro:lead:1", "05-31 rusalii-ro:day:0", "06-01 rusalii-ro:day:1+unu-iunie-ro:day:0",
      "06-02 rusalii-ro:after:0+unu-iunie-ro:after:0", "06-03 rusalii-ro:after:1+unu-iunie-ro:after:1", "06-04 -", "06-05 -",
    ], "2–3 Jun: both afterglows as near to a main day: they take turns too");
    assert.deepEqual(windows(DAY.num(2026, 6, 1), [iun, rus], 4), ["rusalii-ro", "unu-iunie-ro", "rusalii-ro", "unu-iunie-ro"]);
    assert.equal(iso(orthodoxEaster(2031)), "2031-04-13");
    assert.deepEqual(days([rus, iun], DAY.num(2031, 5, 30), DAY.num(2031, 6, 3)), [
      "05-30 rusalii-ro:lead:0+unu-iunie-ro:lead:0", "05-31 rusalii-ro:lead:1+unu-iunie-ro:lead:1", "06-01 rusalii-ro:day:0+unu-iunie-ro:day:0", "06-02 rusalii-ro:day:1", "06-03 rusalii-ro:after:0",
    ], "3 Jun: Rusalii's afterglow is a day from its Monday, 1 Iunie's two days from its day");
  });
  test("2040: Rusalii (Pentecost Sunday and Monday, 24–25 Jun) and Sânziene take turns on Pentecost Sunday", () => {
    const rus = T.season("rusalii-ro"), san = T.season("sanziene-ro"); // the shipped seasons, both 2/2 days around their main days
    assert.equal(iso(orthodoxEaster(2040)), "2040-05-06");
    assert.deepEqual(days([rus, san], DAY.num(2040, 6, 20), DAY.num(2040, 6, 28)), [
      "06-20 -", "06-21 -", "06-22 rusalii-ro:lead:0+sanziene-ro:lead:0", "06-23 rusalii-ro:lead:1+sanziene-ro:lead:1", "06-24 rusalii-ro:day:0+sanziene-ro:day:0", "06-25 rusalii-ro:day:1",
      "06-26 rusalii-ro:after:0", "06-27 rusalii-ro:after:1", "06-28 -",
    ], "22–23 Jun: both lead-ups as near; 26 Jun Rusalii's afterglow is nearer");
  });
  test("8 Martie and Mărțișor (Baba Dochia's eighth day) take turns on 8 March, every year", () => {
    const mar = T.season("martisor-ro"), opt = T.season("opt-martie-ro"); // the shipped seasons
    for (const y of [2026, 2027, 2028, 2031, 2040]) {
      assert.deepEqual(days([opt, mar], DAY.num(y, 3, 6), DAY.num(y, 3, 10)), [
        "03-06 martisor-ro:day:5", "03-07 martisor-ro:day:6", "03-08 martisor-ro:day:7+opt-martie-ro:day:0", "03-09 martisor-ro:day:8", "03-10 martisor-ro:after:0",
      ], `${y}: 8 Martie's lead-up and afterglow stay under Mărțișor's main days and nearer afterglow`);
      assert.deepEqual(windows(DAY.num(y, 3, 8), [opt, mar], 3), ["martisor-ro", "opt-martie-ro", "martisor-ro"], `${y}: window by window`);
    }
  });
  // Stand-ins with the regional shows' calendar facts (kept as plain fakes so
  // these rules are tested apart from the show files; facts.test.mjs checks
  // the shows' own): Caloianul Orthodox Easter +16 for 3 days (lead 1, after 2),
  // Paparuda Easter +18 (lead 1, after 1), Armindeni 1 May (lead 1, after 2).
  const caloianul = fake("caloianul-ro", DATE.orthodoxEaster(16, 3), { lead: 1, after: 2 });
  const paparuda = fake("paparuda-ro", DATE.orthodoxEaster(18), { lead: 1, after: 1 });
  const armindeni = fake("armindeni-ro", DATE.fixed(5, 1), { lead: 1, after: 2 });
  test("Caloianul and Paparuda take turns on the Thursday (Orthodox Easter +18) every year", () => {
    for (let y = 2026; y <= 2045; y++) {
      const e = orthodoxEaster(y), on = (k) => resolveAll(e + k, [paparuda, caloianul]).map((b) => `${b.id}:${b.part}`).join("+");
      assert.equal(on(15), "caloianul-ro:lead", `${y}: Monday, making the doll`);
      assert.equal(on(16), "caloianul-ro:day", `${y}: Tuesday`);
      assert.equal(on(17), "caloianul-ro:day", `${y}: Wednesday: Paparuda's lead-up yields to Caloianul's main day`);
      assert.equal(on(18), "caloianul-ro:day+paparuda-ro:day", `${y}: Thursday: they take turns`);
      assert.equal(on(19), "caloianul-ro:after+paparuda-ro:after", `${y}: Friday: both afterglows a day from a main day, so they take turns too`);
      assert.equal(on(20), "caloianul-ro:after", `${y}: Saturday`);
      assert.deepEqual(windows(e + 18, [paparuda, caloianul], 4), ["caloianul-ro", "paparuda-ro", "caloianul-ro", "paparuda-ro"], `${y}: window by window`);
    }
  });
  test("1 May 2031: Armindeni, Paparuda and Caloianul's Thursday take turns three ways", () => {
    assert.equal(iso(orthodoxEaster(2031) + 18), "2031-05-01");
    const list = [paparuda, armindeni, caloianul];
    assert.deepEqual(days(list, DAY.num(2031, 4, 28), DAY.num(2031, 5, 4)), [
      "04-28 caloianul-ro:lead:0", "04-29 caloianul-ro:day:0", "04-30 caloianul-ro:day:1",
      "05-01 armindeni-ro:day:0+caloianul-ro:day:2+paparuda-ro:day:0",
      "05-02 armindeni-ro:after:0+caloianul-ro:after:0+paparuda-ro:after:0", "05-03 armindeni-ro:after:1+caloianul-ro:after:1", "05-04 -",
    ]);
    assert.deepEqual(windows(DAY.num(2031, 5, 1), list, 6), ["armindeni-ro", "caloianul-ro", "paparuda-ro", "armindeni-ro", "caloianul-ro", "paparuda-ro"], "window by window, none starved");
  });
  test("Sâmbra oilor in Orthodox Easter years: the Sunday after Easter, with Junii Brașovului and Tânjaua; they take turns", () => {
    const sambra = fake("sambra-oilor-ro", DATE.nthWeekday(5, 0, 1, 1, 7), { lead: 2, after: 2 });
    const junii = fake("junii-brasovului-ro", DATE.orthodoxEaster(7), { lead: 2, after: 0 });
    const tanjaua = fake("tanjaua-ro", DATE.nthWeekday(5, 0, 2), { lead: 2, after: 1 });
    const list = [sambra, junii, tanjaua];
    for (const y of [2027, 2032, 2040, 2043]) {
      const e = orthodoxEaster(y), on = (k) => resolveAll(e + k, list).map((b) => `${b.id}:${b.part}`).join("+");
      assert.equal(on(0), "", `${y}: nothing of theirs on Easter Sunday`);
      assert.equal(on(7), "junii-brasovului-ro:day+sambra-oilor-ro:day+tanjaua-ro:day", `${y}: the Sunday after Easter`);
      assert.deepEqual(windows(e + 7, list, 3), ["junii-brasovului-ro", "sambra-oilor-ro", "tanjaua-ro"], `${y}: window by window`);
    }
    const e30 = orthodoxEaster(2030);
    assert.equal(iso(e30 + 7), "2030-05-05", "an ordinary year can meet Junii too");
    assert.equal(resolveAll(e30 + 7, [sambra, junii]).map((b) => `${b.id}:${b.part}`).join("+"), "junii-brasovului-ro:day+sambra-oilor-ro:day");
  });
  // TURN.rng returning r while fn runs (the random start of a page just opened)
  const withRng = (r, fn) => { const rng0 = T.TURN.rng; T.TURN.rng = () => r; try { return fn(); } finally { T.TURN.rng = rng0; } };
  test("through the card: seasonFor gives the show whose turn it is (TURN.at), passing over a closed phase gate", () => {
    const at0 = T.TURN.at;
    try {
      const el = card({ ...only("martisor-ro", "opt-martie-ro"), preview: { date: "2027-03-08" } });
      el._sc = { condition: "cloudy", band: "cool", phase: "afternoon" };
      T.TURN.at = "martisor-ro";
      const b = T.seasonFor(el);
      assert.deepEqual([b.id, b.turns], ["martisor-ro", ["martisor-ro", "opt-martie-ro"]]);
      T.TURN.at = "opt-martie-ro";
      assert.equal(T.seasonFor(el).id, "opt-martie-ro");
      assert.equal(T.seasonFor(el, undefined, (s) => s.id !== "opt-martie-ro").id, "martisor-ro", "a show whose file is not here is passed over");
      // a phase gate: the gated show is passed over while its phase has not come
      const dusk = fake("a-dusk", DATE.fixed(8, 1), { day: { phases: ["dusk"] } }), any = fake("b-any", DATE.fixed(8, 1));
      const n = DAY.num(2026, 8, 1), ctx = (phase) => ({ _config: {}, _date: () => DAY.date(n), _sc: { condition: "cloudy", band: "cool", phase } });
      T.TURN.at = "a-dusk";
      assert.equal(T.takeTurn(resolveAll(n, [dusk, any]), ctx("afternoon")).id, "b-any", "a-dusk's turn, but not its phase");
      assert.equal(T.takeTurn(resolveAll(n, [dusk, any]), ctx("dusk")).id, "a-dusk");
    } finally {
      T.TURN.at = at0;
    }
  });
  test("a page just opened (no turn yet): a random one of the shows starts, kept for the page; then they go round in a fixed order", () => {
    const at0 = T.TURN.at;
    try {
      const el = card({ ...only("martisor-ro", "opt-martie-ro"), preview: { date: "2027-03-08" } });
      el._sc = { condition: "cloudy", band: "cool", phase: "afternoon" };
      const start = (r, c = el) => { T.TURN.at = null; return withRng(r, () => T.seasonFor(c).id); };
      assert.deepEqual([0, 0.49, 0.5, 0.99].map((r) => start(r)), ["martisor-ro", "martisor-ro", "opt-martie-ro", "opt-martie-ro"]);
      const three = card({ ...only("armindeni-ro", "caloianul-ro", "paparuda-ro"), preview: { date: "2031-05-01" } });
      three._sc = el._sc;
      assert.deepEqual([0, 0.4, 0.7, 1, -1, NaN].map((r) => start(r, three)), ["armindeni-ro", "caloianul-ro", "paparuda-ro", "paparuda-ro", "armindeni-ro", "armindeni-ro"], "any value of the source gives one of them");
      T.TURN.at = null;
      withRng(0.7, () => T.seasonFor(three));
      assert.equal(T.TURN.at, "paparuda-ro", "the start is kept in memory");
      assert.equal(withRng(0, () => T.seasonFor(three).id), "paparuda-ro", "the source is asked once per page, not at every look");
      T.TURN.at = T.CALENDAR.nextTurn(["armindeni-ro", "caloianul-ro", "paparuda-ro"], "paparuda-ro");
      assert.equal(T.seasonFor(three).id, "armindeni-ro", "once a window played, the turn goes on in a fixed order");
      T.TURN.at = null;
      const one = card({ ...only("craciun-ro"), preview: { date: "2026-12-25" } });
      one._sc = el._sc;
      assert.equal(withRng(0.9, () => T.seasonFor(one).id), "craciun-ro");
      assert.equal(T.TURN.at, null, "a show alone takes no turn");
      assert.equal(typeof T.TURN.rng, "function");
    } finally {
      T.TURN.at = at0;
    }
  });
  test("a window of one of the shows taking turns stays due whoever's turn it is: its turn-mate's file missing, a turn left from another day", () => {
    const at0 = T.TURN.at;
    try {
      // 8 March: Mărțișor's file is missing, so 8 Martie plays although the turn is Mărțișor's
      const el = card({ ...only("martisor-ro", "opt-martie-ro"), preview: { date: "2027-03-08" } });
      el._sc = { condition: "cloudy", band: "cool", phase: "afternoon" };
      T.TURN.at = "martisor-ro";
      const pick = T.seasonFor(el, undefined, (s) => s.id !== "martisor-ro");
      assert.equal(pick.id, "opt-martie-ro");
      const run = { owner: el, pick, day: DAY.of(el._date()) };
      assert.equal(T.SHOW.still(run), true, "the window goes on (it used to end after one sequence)");
      assert.deepEqual(run.pick.turns, ["martisor-ro", "opt-martie-ro"], "the turn still passes on after it");
      const r = new T.ShowRun(el, pick);
      r.day = -1; // as after solar midnight: due() asks the calendar again
      assert.equal(r.due(), true);
      // a turn left from 8 March on a page open for weeks: Caloianul's window crosses into Thursday, shared with Paparuda
      T.TURN.at = "opt-martie-ro";
      const cal = card({ ...only("caloianul-ro", "paparuda-ro"), preview: { date: "2031-04-30" } });
      cal._sc = el._sc;
      const b = T.seasonFor(cal);
      assert.equal(b.id, "caloianul-ro", "Wednesday: Caloianul alone");
      const w = new T.ShowRun(cal, b);
      w.day = DAY.of(cal._date());
      cal._config = { ...cal._config, preview: { ...cal._config.preview, date: "2031-05-01" } };
      assert.equal(T.seasonFor(cal).id, "paparuda-ro", "the stale turn points at Paparuda");
      assert.equal(w.due(), true, "Caloianul is still due on Thursday: its window and decorations stay");
      assert.equal(T.SHOW.still({ owner: cal, pick: b, day: w.day }), true);
      // not due any more: the window ends
      cal._config = { ...cal._config, preview: { ...cal._config.preview, date: "2031-05-04" } };
      const x = new T.ShowRun(cal, b);
      x.day = -1;
      assert.equal(x.due(), false);
      assert.equal(T.SHOW.still({ owner: cal, pick: b, day: -1 }), false);
    } finally {
      T.TURN.at = at0;
    }
  });
  test("any holiday beats every everyday show (weather moment), even in its afterglow", () => {
    const on = (date) => { const el = card({ ...only("ignat-ro", "snowman"), preview: { date } }); el._sc = { condition: "snowy", band: "cool", phase: "afternoon" }; const b = T.seasonFor(el); return b && `${b.id}:${b.part}`; };
    assert.equal(on("2026-12-18"), "ignat-ro:lead");
    assert.equal(on("2026-12-22"), "ignat-ro:after", "snowing, but Ignat's afterglow is on");
    assert.equal(on("2026-12-23"), "snowman:day", "no holiday: the snowman");
    assert.equal(at([fake("a-moment", undefined, undefined, { weather: () => true }), fake("z-holiday", DATE.fixed(8, 10))], 2026, 8, 12), "z-holiday:after", "the resolver sees only dated shows");
  });
  test("the Dec–Jan sequence of the Romanian holiday calendar (hypothetical seasons)", () => {
    const list = [
      fake("st-andrew", DATE.fixed(11, 30)), fake("national-day", DATE.fixed(12, 1)), fake("st-nicholas", DATE.fixed(12, 6)),
      fake("ignat-ro", DATE.fixed(12, 20)), fake("craciun-ro", DATE.fixed(12, 25), { lead: 4, after: 3 }),
      fake("new-year", DATE.fixed(12, 31, 1, 1)), fake("epiphany", DATE.fixed(1, 6, 1, 7)),
    ];
    const got = [];
    for (let n = DAY.num(2026, 11, 28); n <= DAY.num(2027, 1, 9); n++) { const b = resolveDate(n, list); got.push(`${iso(n).slice(5)} ${b ? `${b.id}:${b.part}:${b.dayIndex}` : "-"}`); }
    assert.deepEqual(got, [
      "11-28 st-andrew:lead:0", "11-29 st-andrew:lead:1", "11-30 st-andrew:day:0", "12-01 national-day:day:0", "12-02 national-day:after:0", "12-03 national-day:after:1",
      "12-04 st-nicholas:lead:0", "12-05 st-nicholas:lead:1", "12-06 st-nicholas:day:0", "12-07 st-nicholas:after:0", "12-08 st-nicholas:after:1",
      "12-09 -", "12-10 -", "12-11 -", "12-12 -", "12-13 -", "12-14 -", "12-15 -", "12-16 -", "12-17 -",
      "12-18 ignat-ro:lead:0", "12-19 ignat-ro:lead:1", "12-20 ignat-ro:day:0",
      "12-21 craciun-ro:lead:0", "12-22 craciun-ro:lead:1", "12-23 craciun-ro:lead:2", "12-24 craciun-ro:lead:3", "12-25 craciun-ro:day:0",
      "12-26 craciun-ro:after:0", "12-27 craciun-ro:after:1", "12-28 craciun-ro:after:2",
      "12-29 new-year:lead:0", "12-30 new-year:lead:1", "12-31 new-year:day:0", "01-01 new-year:day:1", "01-02 new-year:after:0", "01-03 new-year:after:1",
      "01-04 epiphany:lead:0", "01-05 epiphany:lead:1", "01-06 epiphany:day:0", "01-07 epiphany:day:1", "01-08 epiphany:after:0", "01-09 epiphany:after:1",
    ]);
  });
  test("forced beats: a part and an index (clamped), the real beat in the window, else the day; none for a part of 0 days", () => {
    const s = fake("s", DATE.fixed(12, 25), { lead: 4, after: { days: 0 } });
    const f = (n, part, i) => { const b = forcedBeat(s, n, part, i); return b && `${b.part}:${b.dayIndex}:${iso(b.start)}`; };
    const jul = DAY.num(2026, 7, 1), dec23 = DAY.num(2026, 12, 23);
    assert.equal(f(jul, "lead", 1), "lead:1:2026-12-25");
    assert.equal(f(jul, "lead", 99), "lead:3:2026-12-25");
    assert.equal(f(jul, null), "day:0:2026-12-25");
    assert.equal(f(dec23, null), "lead:2:2026-12-25");
    assert.equal(f(jul, "after"), null);
    assert.equal(f(DAY.num(2027, 2, 1), "day"), "day:0:2026-12-25", "the nearest occurrence");
  });
  test("parsePick: id[:part[:index]]", () => {
    assert.deepEqual(parsePick("craciun-ro"), { id: "craciun-ro", part: null, index: 0 });
    assert.deepEqual(parsePick(" craciun-ro:lead:1 "), { id: "craciun-ro", part: "lead", index: 1 });
    assert.deepEqual(parsePick("craciun-ro:after"), { id: "craciun-ro", part: "after", index: 0 });
    assert.equal(parsePick("craciun-ro:feast").part, "?");
  });
  test("phases: a part may only play in some phases of the day", () => {
    const s = fake("dusk-only", DATE.fixed(6, 1), { day: { phases: ["dusk", "night"] } });
    const b = resolveDate(DAY.num(2026, 6, 1), [s]);
    assert.equal(T.phaseOk(b, { phase: "afternoon" }), false);
    assert.equal(T.phaseOk(b, { phase: "dusk" }), true);
    assert.equal(T.phaseOk(resolveDate(DAY.num(2026, 5, 31), [s]), { phase: "afternoon" }), true, "the lead-up has no limit");
  });
  test("snowCaps defaults to true for every show, whatever its date: caps follow the weather, never the calendar", () => {
    for (const [m, d] of [[1, 6], [3, 1], [6, 24], [8, 15], [11, 30], [12, 25]]) assert.equal(fake(`d${m}`, DATE.fixed(m, d)).snowCaps, true, `${m}/${d}`);
    assert.equal(fake("e", DATE.orthodoxEaster()).snowCaps, true);
    assert.equal(makeSeason({ id: "m", weather: () => true, play() {} }).snowCaps, true);
    const off = fake("off", DATE.fixed(1, 6), {}, { snowCaps: false });
    assert.equal(off.snowCaps, false, "a show may still switch them off (for its own scene on the card tops)");
    assert.equal(off.caps({ family: "snow" }), false);
    assert.equal(fake("on", DATE.fixed(7, 20)).caps({ family: "snow" }), true);
    assert.equal(fake("on2", DATE.fixed(1, 6)).caps({ family: "rain" }), false);
  });
  test("makeSeason rejects a bad id, a missing date rule or a priority", () => {
    assert.throws(() => makeSeason({ id: "Bad Id", date: DATE.fixed(1, 1), play() {} }), /bad season id/);
    assert.throws(() => makeSeason({ id: "nodate", play() {} }), /needs a date rule/);
    assert.throws(() => makeSeason({ id: "old", date: DATE.fixed(1, 1), priority: 1, play() {} }), /season old sets priority, which no longer exists: overlaps follow the overlap rule/);
    assert.throws(() => makeSeason({ id: "old", date: DATE.fixed(1, 1), priority: 0, play() {} }), /priority/, "even 0");
  });
});

describe("agenda (what plays on each day, shared by the editor's Coming up and #29)", () => {
  const { agenda } = T.CALENDAR;
  const a = fake("a", DATE.fixed(3, 8)), b = fake("b", DATE.fixed(3, 8)), c = fake("c", DATE.fixed(3, 10), { lead: 1, after: 1 });
  const snow = makeSeason({ id: "snowy", weather: { family: "snow" }, play: async () => {} });
  test("one entry per day, in order, with the day's shows and parts; nothing on a free day", () => {
    const from = DAY.num(2026, 3, 5), list = agenda(from, 7, [a, c, snow]);
    assert.deepEqual(list.map((x) => x.day), [0, 1, 2, 3, 4, 5, 6].map((k) => from + k));
    const txt = list.map((x) => x.shows.map((s) => `${s.id}:${s.part}`).join("+") || "-");
    assert.deepEqual(txt, ["-", "a:lead", "a:lead", "a:day", "c:lead", "c:day", "c:after"], "everyday shows are not in it");
    assert.deepEqual(list[4].hidden, [{ id: "a", part: "after" }], "a's afterglow on 9 Mar is beaten by c's lead-up");
    assert.equal(list[3].turns, false);
  });
  test("shows that share a main day take turns, listed by id", () => {
    const [d] = agenda(DAY.num(2026, 3, 8), 1, [b, a]);
    assert.deepEqual(d.shows, [{ id: "a", part: "day" }, { id: "b", part: "day" }]);
    assert.equal(d.turns, true);
    assert.deepEqual(d.hidden, []);
  });
  test("it is the resolver in a loop: the same as resolveAll on every day of a year", () => {
    const list = [a, b, c], from = DAY.num(2026, 1, 1);
    for (const x of agenda(from, 365, list)) assert.deepEqual(x.shows.map((s) => s.id), resolveAll(x.day, list).map((s) => s.id));
  });
});
