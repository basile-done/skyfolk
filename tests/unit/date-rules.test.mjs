// The date rules of other calendars and of several days a year
// (docs/DECISIONS.md, "Calendar"; dev/SEASONS.md, "Date rules"):
// DATE.weekdaysBefore (Materice: the three Sundays before Orthodox
// Christmas, each with `which`), DATE.hebrew (Hanukkah; pure arithmetic,
// held against Node's ICU 1990–2100), DATE.lunarNewYear (the table of
// 1990–2100, held against ICU, then ICU itself), DATE.midAutumn (the same)
// and DATE.diwali (a table of 1990–2100 only) and DATE.islamic (a table
// of published days, then the Umm al-Qura calendar). Each is kept as data
// (factsOf) and made again from it, as the core makes a show's rule from
// its calendar facts. Sample dates: published ones (Serbia: Materice and
// Ramazanski bajram; the United States: Hanukkah and Lunar New Year).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "./env.mjs";

const { DAY, DATE, makeSeason, factsOf, fromFacts } = T;
const { INTL_CAL, CNY_FROM, CNY_DAYS, MAF_DAYS, DIWALI_DAYS, chineseNewYear } = T.CALENDAR;
const iso = (n) => DAY.iso(n);
const starts = (r, y) => r.occ(y).map((o) => iso(o.start));
const fake = (id, date, extra) => makeSeason({ id, date, play: async () => {}, ...extra });
// What Node's ICU says of day n in a calendar: { year, month (text), day }.
const intl = (cal, n, month = "numeric") => {
  const p = {};
  for (const x of new Intl.DateTimeFormat(`en-u-ca-${cal}`, { year: "numeric", month, day: "numeric", timeZone: "UTC" }).formatToParts(new Date(n * 864e5 + 432e5))) p[x.type] = x.value;
  return { year: parseInt(p.relatedYear || p.year, 10), month: p.month, day: +p.day };
};
// Every rule kept as data: factsOf takes it, and the rule made again from
// the facts gives the same occurrences.
function asData(rule, years) {
  const f = factsOf(fake("zz-data", rule, { cultures: ["serbia"], region: "nationwide" }));
  assert.deepEqual(f.date, JSON.parse(JSON.stringify(rule.how)));
  const again = fromFacts(f);
  for (const y of years) assert.deepEqual(again.date.occ(y), rule.occ(y), `${y}: the same from the facts`);
}
// INTL_CAL.of replaced while fn runs (a browser without that calendar).
function without(cal, fn) {
  const of = INTL_CAL.of;
  INTL_CAL.of = function (c) { return c === cal ? null : of.call(this, c); };
  try { return fn(); } finally { INTL_CAL.of = of; }
}

describe("DATE.weekdaysBefore: Materice, the three Sundays before Orthodox Christmas", () => {
  const MATERICE = DATE.weekdaysBefore(1, 7, 0, [3, 2, 1]);
  const which = (y, k) => MATERICE.occ(y).filter((o) => o.which === k).map((o) => iso(o.start));
  test("sample dates: Detinjci (3), Materice (2), Oci (1)", () => {
    for (const y of [2027, 2028, 2029]) assert.deepEqual(which(y, 2), [{ 2027: "2027-12-26", 2028: "2028-12-24", 2029: "2029-12-30" }[y]], `Materice ${y}`);
    for (const y of [2027, 2028, 2029]) assert.deepEqual(which(y, 3), [{ 2027: "2027-12-19", 2028: "2028-12-17", 2029: "2029-12-23" }[y]], `Detinjci ${y}`);
    assert.deepEqual(which(2028, 1), ["2028-01-02", "2028-12-31"], "Oci: two in 2028, for Christmas 2028 and 2029");
    assert.deepEqual(which(2030, 1), ["2030-01-06"]);
    assert.deepEqual(which(2029, 1), [], "none in 2029: Oci of Christmas 2030 is 6 January 2030");
  });
  test("two published dates: 29 December 2024 is Materice; 2 January 2022 is Oci (Materice was 26 December 2021)", () => {
    assert.deepEqual(which(2024, 2), ["2024-12-29"]);
    assert.deepEqual(which(2022, 1), ["2022-01-02"], "Christmas 2022 was a Friday: the first Sunday before it, Oci");
    assert.deepEqual(which(2021, 2), ["2021-12-26"]);
  });
  test("1990–2100: every one a Sunday that starts in its year, once; each Christmas gets its three Sundays, the k-th 7k days or fewer before it", () => {
    const seen = new Map();
    for (let y = 1990; y <= 2100; y++) {
      const occ = MATERICE.occ(y);
      assert.equal(new Set(occ.map((o) => o.start)).size, occ.length, `${y}: no duplicates`);
      for (const o of occ) {
        assert.equal(DAY.ymd(o.start)[0], y, `${y}: starts in its year`);
        assert.equal(DAY.weekday(o.start), 0, iso(o.start));
        assert.equal(o.end, o.start);
        const xmas = DAY.num(DAY.ymd(o.start + 7 * o.which)[0], 1, 7), gap = xmas - o.start;
        assert.ok(gap > 7 * (o.which - 1) && gap <= 7 * o.which, `${iso(o.start)} is Sunday ${o.which} before ${iso(xmas)}`);
        seen.set(`${iso(xmas)}#${o.which}`, (seen.get(`${iso(xmas)}#${o.which}`) || 0) + 1);
      }
    }
    for (let y = 1991; y <= 2100; y++) for (const k of [1, 2, 3]) assert.equal(seen.get(`${y}-01-07#${k}`), 1, `Christmas ${y}, Sunday ${k}`);
  });
  test("days, other weekdays and nths; kept as data; its label", () => {
    const long = DATE.weekdaysBefore(1, 7, 0, [2], 2);
    assert.deepEqual(long.occ(2027).map((o) => [iso(o.start), iso(o.end), o.which]), [["2027-12-26", "2027-12-27", 2]]);
    assert.deepEqual(DATE.weekdaysBefore(12, 25, 6, [1]).occ(2026).map((o) => iso(o.start)), ["2026-12-19"], "the Saturday strictly before 25 Dec 2026 (a Friday)");
    assert.deepEqual(DATE.weekdaysBefore(12, 25, 5, [1]).occ(2026).map((o) => iso(o.start)), ["2026-12-18"], "strictly before: not the day itself");
    assert.deepEqual(MATERICE.how, ["weekdaysBefore", 1, 7, 0, [3, 2, 1], 1]);
    assert.equal(MATERICE.label, "weekday 0 #3,2,1 before 7.1");
    asData(MATERICE, [2027, 2028, 2030]);
  });
  test("nths is a non-empty list of whole numbers from 1, else it throws", () => {
    for (const bad of [undefined, 2, [], [0], [-1], [1.5], ["2"], [2, null], [Infinity]]) assert.throws(() => DATE.weekdaysBefore(1, 7, 0, bad), /DATE\.weekdaysBefore: nths: a list of whole numbers from 1/, JSON.stringify(bad));
    assert.deepEqual(DATE.weekdaysBefore(1, 7, 0, [1, 1, 2]).how, ["weekdaysBefore", 1, 7, 0, [2, 1], 1], "a number given twice counts once");
  });
  test("which reaches the beat, the show's ctx and the about file's match", async () => {
    const s = fake("zz-materice", MATERICE, { parts: { lead: 0, after: 0 } });
    const b = T.CALENDAR.beatOn(s, DAY.num(2028, 12, 31));
    assert.deepEqual([b.part, b.which], ["day", 1]);
    assert.equal(T.CALENDAR.beatOn(s, DAY.num(2028, 12, 24)).which, 2);
    const ctx = T.beatCtx({ _sc: {}, _date: () => DAY.date(DAY.num(2028, 12, 17)) }, T.CALENDAR.beatOn(s, DAY.num(2028, 12, 17)));
    assert.deepEqual([ctx.which, ctx.season, ctx.show, ctx.entry, ctx.variant], [3, "zz-materice", "zz-materice", null, null]);
    const { pure: P } = await T.TODAY.load();
    const data = { days: [{ match: { part: "day", which: 3 }, title: "Detinjci" }, { match: { part: "day", which: [1, 2] }, title: "Materice or Oci" }, { match: {}, title: "other" }] };
    assert.equal(P.aboutDay(data, { part: "day", dayIndex: 0, which: 3 }, 2028).title, "Detinjci");
    assert.equal(P.aboutDay(data, { part: "day", dayIndex: 0, which: 1 }, 2028).title, "Materice or Oci");
    assert.equal(P.aboutDay(data, { part: "day", dayIndex: 0, which: null }, 2028).title, "other", "a beat without which does not match one");
    const w = P.whatsOn(DAY.num(2028, 12, 24), { shows: { holidays: { "zz-materice": true } } }, { phase: "dusk" }, [s]);
    assert.equal(w.shows[0].which, 2, "the today card's beat carries it");
  });
});

describe("DATE.hebrew: the Hebrew calendar by arithmetic", () => {
  const HANUKKAH = DATE.hebrew(9, 25, 8);
  test("Hanukkah, 25 Kislev for eight days: sample dates (Hebcal)", () => {
    const want = { 2027: "2027-12-25", 2028: "2028-12-13", 2029: "2029-12-02", 2030: "2030-12-21", 2031: "2031-12-10" };
    for (const [y, d] of Object.entries(want)) {
      const occ = HANUKKAH.occ(+y);
      assert.deepEqual(occ.map((o) => iso(o.start)), [d], y);
      assert.equal(occ[0].end - occ[0].start, 7, "eight days");
    }
    assert.equal(iso(HANUKKAH.occ(2027)[0].end), "2028-01-01", "it may run into the next year; it starts in this one");
    assert.equal(HANUKKAH.label, "Hebrew 25.9");
    asData(HANUKKAH, [2027, 2028]);
  });
  test("the same as Node's ICU (Intl hebrew calendar) for every year 1990–2100: 25 Kislev, 1 Tishri, 15 Nisan, 14 Adar (Adar II in a leap year), 14 Adar I", () => {
    const rules = [[DATE.hebrew(9, 25), ["Kislev"], 25], [DATE.hebrew(7, 1), ["Tishri"], 1], [DATE.hebrew(1, 15), ["Nisan"], 15], [DATE.hebrew(13, 14), ["Adar", "Adar II"], 14], [DATE.hebrew(12, 14), ["Adar", "Adar I"], 14]];
    for (let y = 1990; y <= 2100; y++) for (const [r, months, day] of rules) {
      const occ = r.occ(y);
      assert.equal(occ.length, 1, `${y}: ${day} ${months.join(" or ")} once`);
      const h = intl("hebrew", occ[0].start, "long");
      assert.equal(h.day, day, `${y}: ${iso(occ[0].start)} is ${h.day} ${h.month}`);
      assert.ok(months.includes(h.month), `${y}: ${iso(occ[0].start)} is ${h.day} ${h.month}, not ${months.join(" or ")}`);
    }
    // Adar in a leap year: 12 is Adar I and 13 Adar II; in a common year both are Adar
    assert.equal(intl("hebrew", DATE.hebrew(12, 14).occ(2024)[0].start, "long").month, "Adar I");
    assert.equal(intl("hebrew", DATE.hebrew(13, 14).occ(2024)[0].start, "long").month, "Adar II");
    assert.deepEqual(DATE.hebrew(12, 14).occ(2025), DATE.hebrew(13, 14).occ(2025));
    assert.equal(intl("hebrew", DATE.hebrew(13, 14).occ(2025)[0].start, "long").month, "Adar");
  });
  test("each Gregorian year has its 25 Kislev once (1950–2100)", () => {
    for (let y = 1950; y <= 2100; y++) assert.equal(HANUKKAH.occ(y).length, 1, `${y}`);
  });
});

describe("DATE.lunarNewYear: the Chinese New Year from a table, then the browser's calendar", () => {
  test("sample dates", () => {
    const want = { 2027: "2027-02-06", 2028: "2028-01-26", 2029: "2029-02-13", 2030: "2030-02-03", 2031: "2031-01-23" };
    for (const [y, d] of Object.entries(want)) assert.deepEqual(starts(DATE.lunarNewYear(), +y), [d], y);
    assert.equal(DATE.lunarNewYear().label, "Chinese New Year");
    assert.equal(DATE.lunarNewYear(-1).label, "Chinese New Year-1");
  });
  // ICU's own Chinese calendar puts the new moon of 6 February 2027 (23:56
  // in Beijing) after midnight and that of 3 February 2030 (00:07) before
  // it: a day late in 2027 and a day early in 2030. The table follows the
  // published calendar (the Hong Kong Observatory's), as do the published
  // sample dates for those years.
  const ICU_OFF = { 2027: "2027-02-07", 2030: "2030-02-02" };
  test("the table (1990–2100, 21 Jan to 20 Feb) equals Node's ICU (Intl chinese calendar) in every year it covers, but 2027 and 2030", () => {
    assert.equal(CNY_FROM, 1990);
    assert.equal(CNY_DAYS.length, 111, "1990–2100");
    for (let y = 1990; y <= 2100; y++) {
      const n = chineseNewYear(y), [, m, d] = DAY.ymd(n);
      assert.ok((m === 1 && d >= 21) || (m === 2 && d <= 20), `${y}: ${iso(n)}`);
      let icu = null;
      for (let k = DAY.num(y, 1, 19); k <= DAY.num(y, 2, 22) && icu == null; k++) { const c = intl("chinese", k); if (c.month === "1" && c.day === 1) icu = k; }
      if (ICU_OFF[y]) { assert.equal(iso(icu), ICU_OFF[y], `${y}: ICU still differs`); assert.notEqual(n, icu); continue; }
      assert.equal(iso(n), iso(icu), `${y}`);
    }
  });
  test("outside the table: the browser's chinese calendar; without it, no occurrence and no error", () => {
    for (const y of [1950, 1989, 2101, 2150]) {
      const [n] = DATE.lunarNewYear().occ(y).map((o) => o.start), c = intl("chinese", n), b = intl("chinese", n - 1);
      assert.deepEqual([c.month, c.day], ["1", 1], `${y}: ${iso(n)}`);
      assert.notDeepEqual([b.month, b.day], ["1", 1]);
    }
    assert.equal(iso(DATE.lunarNewYear().occ(1989)[0].start), "1989-02-06");
    // a fresh year, not looked up before (the core keeps what Intl said)
    without("chinese", () => {
      assert.deepEqual(DATE.lunarNewYear().occ(2190), []);
      assert.deepEqual(starts(DATE.lunarNewYear(), 2028), ["2028-01-26"], "the table needs nothing");
    });
  });
  test("offset and days; each occurrence starts in its year; kept as data", () => {
    const eve = DATE.lunarNewYear(-1, 3);
    assert.deepEqual(eve.occ(2028).map((o) => [iso(o.start), iso(o.end)]), [["2028-01-25", "2028-01-27"]]);
    for (let y = 1990; y <= 2100; y++) assert.equal(DATE.lunarNewYear(-30).occ(y).every((o) => DAY.ymd(o.start)[0] === y), true, `${y}`);
    asData(DATE.lunarNewYear(0, 3), [2027, 2030]);
  });
});

describe("DATE.midAutumn: the 15th day of the eighth Chinese month from a table, then the browser's calendar", () => {
  test("sample dates; kept as data", () => {
    const want = { 1995: "1995-09-09", 2026: "2026-09-25", 2027: "2027-09-15", 2028: "2028-10-03", 2029: "2029-09-22", 2030: "2030-09-12" };
    for (const [y, d] of Object.entries(want)) assert.deepEqual(starts(DATE.midAutumn(), +y), [d], y);
    assert.equal(DATE.midAutumn().label, "Mid-Autumn Festival");
    assert.deepEqual(DATE.midAutumn(-1, 3).occ(2027).map((o) => [iso(o.start), iso(o.end)]), [["2027-09-14", "2027-09-16"]]);
    asData(DATE.midAutumn(), [2027, 2028]);
  });
  test("the table (1990–2100) equals Node's ICU (Intl chinese calendar) in every year", () => {
    assert.equal(MAF_DAYS.length, 111, "1990–2100");
    for (let y = 1990; y <= 2100; y++) {
      const [n] = DATE.midAutumn().occ(y).map((o) => o.start), c = intl("chinese", n);
      assert.ok(n >= DAY.num(y, 9, 7) && n <= DAY.num(y, 10, 8), iso(n));
      assert.deepEqual([c.month, c.day], ["8", 15], `${iso(n)}: the eighth month, not a leap one ("8bis")`);
    }
  });
  test("outside the table: the browser's chinese calendar; without it, no occurrence and no error", () => {
    for (const y of [1950, 1989, 2101, 2150]) {
      const occ = DATE.midAutumn().occ(y), c = intl("chinese", occ[0].start);
      assert.deepEqual([occ.length, c.month, c.day], [1, "8", 15], `${y}`);
    }
    without("chinese", () => {
      assert.deepEqual(DATE.midAutumn().occ(2191), []);
      assert.deepEqual(starts(DATE.midAutumn(), 2028), ["2028-10-03"], "the table needs nothing");
    });
  });
});

describe("DATE.diwali: the main night by the Indian almanacs' rule for New Delhi, from a table", () => {
  const on = (y) => DATE.diwali().occ(y).map((o) => iso(o.start).slice(5)).join();
  test("dates published for New Delhi: 2027–2033, 2036 and 2039 (its closest year: not 17 October, a month early); kept as data", () => {
    const want = { 2027: "10-29", 2028: "10-17", 2029: "11-05", 2030: "10-26", 2031: "11-14", 2032: "11-02", 2033: "10-22", 2036: "10-18", 2039: "11-15" };
    for (const [y, d] of Object.entries(want)) assert.equal(on(+y), d, y);
    assert.equal(DATE.diwali().label, "Diwali");
    assert.deepEqual(DATE.diwali(-1, 3).occ(2027).map((o) => [iso(o.start), iso(o.end)]), [["2027-10-28", "2027-10-30"]]);
    asData(DATE.diwali(), [2027, 2028]);
  });
  test("India's dates 2001–2035 (2024: 1 November, where India was divided between it and 31 October)", () => {
    const want = "11-14 11-04 10-25 11-12 11-01 10-21 11-09 10-28 10-17 11-05 10-26 11-13 11-03 10-23 11-11 10-30 10-19 11-07 10-27 11-14 11-04 10-24 11-12 11-01 10-20 11-08 10-29 10-17 11-05 10-26 11-14 11-02 10-22 11-10 10-30";
    assert.equal(Array.from({ length: 35 }, (_, i) => on(2001 + i)).join(" "), want);
  });
  test("every year of the table: 17 October to 15 November, on or next to the new moon (Node's ICU: the first day of a Chinese month)", () => {
    assert.equal(DIWALI_DAYS.length, 111, "1990–2100");
    for (let y = 1990; y <= 2100; y++) {
      const [n] = DATE.diwali().occ(y).map((o) => o.start);
      assert.ok(n >= DAY.num(y, 10, 17) && n <= DAY.num(y, 11, 15), iso(n));
      assert.ok([n - 1, n, n + 1].some((k) => intl("chinese", k).day === 1), `${iso(n)}: at the new moon`);
    }
  });
  test("outside the table: no occurrence and no error", () => {
    for (const y of [1950, 1989, 2101, 2150]) assert.deepEqual(DATE.diwali().occ(y), [], `${y}`);
  });
});

describe("DATE.islamic: a table of published days, then the Umm al-Qura calendar", () => {
  // Ramazanski bajram's table of published dates (2027–2035; Diyanet's
  // calculation as followed by the Sarajevo Takvim)
  const TABLE = {
    2027: "2027-03-09", 2028: "2028-02-26", 2029: "2029-02-14", 2030: "2030-02-04", 2031: "2031-01-24", 2032: "2032-01-14",
    2033: ["2033-01-02", "2033-12-23"], 2034: "2034-12-12", 2035: "2035-12-01",
  };
  const BAJRAM = DATE.islamic(10, 1, 3, TABLE);
  const uq = (y) => { const out = []; for (let n = DAY.num(y, 1, 1); n < DAY.num(y + 1, 1, 1); n++) { const c = intl("islamic-umalqura", n); if (c.month === "10" && c.day === 1) out.push(iso(n)); } return out; };
  test("the table decides 2027–2035: its dates, three days each; two in 2033", () => {
    for (const [y, d] of Object.entries(TABLE)) assert.deepEqual(starts(BAJRAM, +y), [].concat(d), y);
    assert.equal(BAJRAM.occ(2027)[0].end - BAJRAM.occ(2027)[0].start, 2, "three days");
    assert.deepEqual(starts(BAJRAM, 2033), ["2033-01-02", "2033-12-23"]);
    assert.deepEqual(uq(2033), ["2033-01-03", "2033-12-23"], "Umm al-Qura is a day late on 3 January 2033: the table wins");
    assert.equal(BAJRAM.label, "Islamic 1.10, table 2027–2035");
    asData(BAJRAM, [2027, 2033, 2036]);
  });
  test("a year missing inside the table's span has none; outside it, Umm al-Qura", () => {
    const gap = DATE.islamic(10, 1, 3, { 2027: "2027-03-09", 2029: "2029-02-14" });
    assert.deepEqual(starts(gap, 2028), [], "2028 is inside the span and not listed");
    assert.deepEqual(starts(gap, 2030), ["2030-02-04"]);
    assert.deepEqual(starts(gap, 2026), ["2026-03-20"]);
  });
  test("2036–2100 and 2000–2026 from Umm al-Qura: the same as Node's ICU for 1 Shawwal", () => {
    for (let y = 2000; y <= 2100; y++) if (y < 2027 || y > 2035) assert.deepEqual(starts(BAJRAM, y), uq(y), `${y}`);
  });
  test("Umm al-Qura in 2010 and 2016: 10 September and 6 July (a day after the day kept in Serbia)", () => {
    assert.deepEqual(starts(BAJRAM, 2010), ["2010-09-10"]);
    assert.deepEqual(starts(BAJRAM, 2016), ["2016-07-06"]);
    assert.deepEqual(starts(DATE.islamic(9, 1), 2026), ["2026-02-18"], "1 Ramadan 1447");
  });
  test("without the browser's Umm al-Qura calendar: the table only, no occurrence outside it, no error", () => {
    without("islamic-umalqura", () => {
      const r = DATE.islamic(10, 1, 3, TABLE);
      assert.deepEqual(starts(r, 2040), []);
      assert.deepEqual(starts(r, 2027), ["2027-03-09"]);
      assert.deepEqual(starts(DATE.islamic(10, 1), 2026), []);
    });
  });
  test("a table that is not years and dates of those years fails when the rule is made", () => {
    assert.throws(() => DATE.islamic(10, 1, 3, { 2027: "2028-03-09" }), /a date of that year/);
    assert.throws(() => DATE.islamic(10, 1, 3, { 2027: "9 March" }), /a date of that year/);
    assert.throws(() => DATE.islamic(10, 1, 3, { "27": "2027-03-09" }), /is not a year/);
    assert.throws(() => DATE.islamic(10, 1, 3, { 2027: "2027-02-30" }), /a date of that year/);
  });
});

test("factsOf names every rule kept as data, and refuses DATE.custom", () => {
  assert.throws(() => factsOf(fake("zz-custom", DATE.custom("x", (y) => [[y, 1, 1]]))), /weekdaysBefore, hebrew, lunarNewYear, midAutumn, diwali or islamic/);
});

// The dates of Mexico's holidays that move: the first main day of each year as
// the research gives it, 2027 to 2031. The others keep one date every year.
describe("Mexico's dates", () => {
  const DATES = [
    ["Carnaval de Mazatlán", DATE.westernEaster(-52, 6), "02-04 02-24 02-08 02-28 02-20", 6],
    ["Brinco del Chinelo and Carnaval de Tlaxcala", DATE.westernEaster(-49, 3), "02-07 02-27 02-11 03-03 02-23", 3],
    ["La Samaritana", DATE.westernEaster(-23), "03-05 03-24 03-09 03-29 03-21"],
    ["Viernes de Dolores and Día de las Flores", DATE.westernEaster(-9), "03-19 04-07 03-23 04-12 04-04"],
    ["Jueves de Corpus", DATE.westernEaster(60), "05-27 06-15 05-31 06-20 06-12"],
    ["Convite de Locos", DATE.weekdayOnOrAfter(6, 13, 0, 1), "06-13 06-18 06-17 06-16 06-15"],
    ["Guelaguetza", DATE.weekdayOnOrAfter(7, 17, 1, 1), "07-19 07-17 07-23 07-22 07-21"],
    ["Huey Atlixcáyotl", DATE.nthWeekday(9, 0, -1), "09-26 09-24 09-30 09-29 09-28"],
    ["La Alborada", DATE.weekdayOnOrAfter(9, 28, 6), "10-02 09-30 09-29 09-28 10-04"],
    ["Paseo del Pendón", DATE.weekdayOnOrAfter(12, 17, 0), "12-19 12-17 12-23 12-22 12-21"],
  ];
  for (const [name, r, want, days = 1] of DATES) test(`${name}: 2027 to 2031, kept as data`, () => {
    want.split(" ").forEach((d, i) => {
      const occ = r.occ(2027 + i);
      assert.deepEqual(occ.map((o) => iso(o.start)), [`${2027 + i}-${d}`]);
      assert.equal(occ[0].end - occ[0].start + 1, days);
    });
    asData(r, [2027, 2028, 2030]);
  });
});

// The dates of Sweden's holidays that move (docs/DECISIONS.md, "The Sweden
// calendar"): the first main day of each year as the research gives it, 2027
// to 2031.
describe("Sweden's dates", () => {
  const DATES = [
    ["Fettisdagen", DATE.westernEaster(-47), "02-09 02-29 02-13 03-05 02-25"],
    ["Jokkmokks marknad", DATE.nthWeekday(2, 4, 1, 3), "02-04 02-03 02-01 02-07 02-06", 3],
    ["Påsk", DATE.westernEaster(-1, 3), "03-27 04-15 03-31 04-20 04-12", 3],
    ["Kristi himmelsfärdsdag", DATE.westernEaster(39), "05-06 05-25 05-10 05-30 05-22"],
    ["Midsommar", DATE.weekdayOnOrAfter(6, 19, 5, 2), "06-25 06-23 06-22 06-21 06-20", 2],
    ["Kräftskiva", DATE.nthWeekday(8, 3, 1), "08-04 08-02 08-01 08-07 08-06"],
    ["Medeltidsveckan", DATE.weekdayOnOrAfter(8, 2, 0, 8), "08-08 08-06 08-05 08-04 08-03", 8],
    ["Surströmmingspremiär", DATE.nthWeekday(8, 4, 3), "08-19 08-17 08-16 08-15 08-21"],
    ["Alla helgons dag", DATE.weekdayOnOrAfter(10, 31, 6), "11-06 11-04 11-03 11-02 11-01"],
    ["Gävlebocken", DATE.weekdaysBefore(12, 25, 0, [4]), "11-28 12-03 12-02 12-01 11-30"],
  ];
  for (const [name, r, want, days = 1] of DATES) test(`${name}: 2027 to 2031, kept as data`, () => {
    want.split(" ").forEach((d, i) => {
      const occ = r.occ(2027 + i);
      assert.deepEqual(occ.map((o) => iso(o.start)), [`${2027 + i}-${d}`]);
      assert.equal(occ[0].end - occ[0].start + 1, days);
    });
    asData(r, [2027, 2028, 2030]);
  });
  test("Advent: the four Sundays of each year, the first one Gävlebocken's day", () => {
    const four = DATE.weekdaysBefore(12, 25, 0, [4, 3, 2, 1]), first = DATES.find((x) => x[0] === "Gävlebocken")[1];
    for (let y = 2027; y <= 2031; y++) {
      const occ = four.occ(y);
      assert.deepEqual(occ.map((o) => o.which), [4, 3, 2, 1]);
      assert.deepEqual(occ.map((o) => o.start - occ[0].start), [0, 7, 14, 21]);
      assert.equal(occ[0].start, first.occ(y)[0].start);
    }
    asData(four, [2027, 2028, 2030]);
  });
});

// The dates of the United Kingdom's holidays that move (docs/DECISIONS.md,
// "The United Kingdom calendar"): the first main day of each year as the
// research gives it, 2027 to 2031.
describe("the United Kingdom's dates", () => {
  const DATES = [
    ["Pancake Day", DATE.westernEaster(-47), "02-09 02-29 02-13 03-05 02-25"],
    ["Mothering Sunday", DATE.westernEaster(-21), "03-07 03-26 03-11 03-31 03-23"],
    ["Easter", DATE.westernEaster(0, 2), "03-28 04-16 04-01 04-21 04-13", 2],
    ["Stir-up Sunday", DATE.weekdayOnOrAfter(11, 20, 0), "11-21 11-26 11-25 11-24 11-23"],
    ["Up Helly Aa", DATE.nthWeekday(1, 2, -1), "01-26 01-25 01-30 01-29 01-28"],
    ["'Obby 'Oss", DATE.fixedMoved(5, 1, 0, 1), "05-01 05-01 05-01 05-01 05-01"],
    ["Flora Day", DATE.fixedMoved(5, 8, 0, -1, 1, [[1, -2]]), "05-08 05-06 05-08 05-08 05-08"],
    ["the cheese rolling", DATE.nthWeekday(5, 1, -1), "05-31 05-29 05-28 05-27 05-26"],
    ["the Horn Dance", DATE.weekdayOnOrAfter(9, 6, 1), "09-06 09-11 09-10 09-09 09-08"],
    ["Haxey Hood", DATE.fixedMoved(1, 6, 0, -1), "01-06 01-06 01-06 01-05 01-06"],
    ["the Ould Lammas Fair", DATE.weekdayOnOrAfter(8, 24, 1, 2), "08-30 08-28 08-27 08-26 08-25", 2],
    ["the Notting Hill Carnival", DATE.weekdayOnOrAfter(8, 24, 0, 2), "08-29 08-27 08-26 08-25 08-24", 2],
    ["the Braemar Gathering", DATE.nthWeekday(9, 6, 1), "09-04 09-02 09-01 09-07 09-06"],
  ];
  for (const [name, r, want, days = 1] of DATES) test(`${name}: 2027 to 2031, kept as data`, () => {
    want.split(" ").forEach((d, i) => {
      const occ = r.occ(2027 + i);
      assert.deepEqual(occ.map((o) => iso(o.start)), [`${2027 + i}-${d}`]);
      assert.equal(occ[0].end - occ[0].start + 1, days);
    });
    asData(r, [2027, 2028, 2030]);
  });
  test("published dates outside those years: Stir-up Sunday 2025, the Horn Dance 2026, the Lammas Fair 2026, Haxey Hood 2019; 'Obby 'Oss moves in 2033", () => {
    const at = (name, y) => { const o = DATES.find((x) => x[0] === name)[1].occ(y)[0]; return [iso(o.start), iso(o.end)]; };
    assert.deepEqual(at("Stir-up Sunday", 2025), ["2025-11-23", "2025-11-23"]);
    assert.deepEqual(at("the Horn Dance", 2026), ["2026-09-07", "2026-09-07"]);
    assert.deepEqual(at("the Ould Lammas Fair", 2026), ["2026-08-24", "2026-08-25"], "August ends on a Monday: not the last Monday, the one before the last Tuesday");
    assert.deepEqual(at("Haxey Hood", 2019), ["2019-01-05", "2019-01-05"]);
    assert.deepEqual(at("'Obby 'Oss", 2033), ["2033-05-02", "2033-05-02"], "1 May is a Sunday");
  });
  test("1950–2100: the August weekends are the month's last Tuesday and last Monday, each with the day before", () => {
    for (const [name, wd] of [["the Ould Lammas Fair", 2], ["the Notting Hill Carnival", 1]]) {
      const r = DATES.find((x) => x[0] === name)[1], last = DATE.nthWeekday(8, wd, -1);
      for (let y = 1950; y <= 2100; y++) assert.deepEqual(r.occ(y), [{ start: last.occ(y)[0].start - 1, end: last.occ(y)[0].start }], `${name} ${y}`);
    }
  });
});
