// ---------------------------------------------------------------- calendar
// Dates are LOCAL calendar dates (the browser's time zone, not the home's:
// docs/DECISIONS.md, "Calendar"), handled as day numbers (days since
// 1970-01-01 of the proleptic Gregorian calendar, computed from the local
// year/month/day with Date.UTC). No milliseconds are ever added to a local
// Date, so DST changes and midnight cannot shift a day.
const DAY = {
  num: (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5), // m 1–12; overflowing d rolls over
  of: (date) => DAY.num(date.getFullYear(), date.getMonth() + 1, date.getDate()),
  ymd(n) { const u = new Date(n * 864e5); return [u.getUTCFullYear(), u.getUTCMonth() + 1, u.getUTCDate()]; },
  date(n) { const [y, m, d] = DAY.ymd(n); return new Date(y, m - 1, d, 12); }, // local noon
  iso(n) { const [y, m, d] = DAY.ymd(n); return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`; },
  weekday: (n) => (((n + 4) % 7) + 7) % 7, // 0 = Sunday (1970-01-01 was a Thursday)
};

// The day rolls over at solar midnight (the sun's lowest point), not at the
// clock's midnight: a night belongs to the day whose evening it began in.
// From sun.sun's next_midnight (the next solar midnight, an ISO time): the
// solar day running at time `at` (ms) ends at the first solar midnight after
// it, and its noon is 12 hours before that. A next_midnight already past
// (the entity updates it at the event) counts from a day later. → that date
// at local noon, or null without a usable value (then the card keeps the
// last usable value it saw, else the clock's date applies). Without a sun
// entity the card hands in the solar midnight it computes (SF.sunAt). Polar
// latitudes are a known gap (docs/DECISIONS.md).
function solarDate(next, at = Date.now()) {
  let m = next instanceof Date ? next.getTime() : typeof next === "string" ? Date.parse(next) : NaN;
  if (!Number.isFinite(m) || !Number.isFinite(at) || Math.abs(m - at) > 2 * 864e5) return null;
  while (m <= at) m += 864e5;
  const d = new Date(m - 432e5);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
}

// The hour after solar noon (the sun's highest point), read from the sun
// entity as solarDate reads solar midnight: its next_noon, else 12 hours
// before its next_midnight; a value already past counts from a day later.
// → true from the last solar noon before time `at` (ms) for an hour, false
// otherwise, null without a usable value. Never from the clock's hour.
const NOON_HOUR = 36e5;
function afterNoon(nextNoon, nextMidnight, at = Date.now()) {
  const ms = (v) => (v instanceof Date ? v.getTime() : typeof v === "string" ? Date.parse(v) : NaN);
  let m = ms(nextNoon);
  if (!Number.isFinite(m)) m = ms(nextMidnight) - 432e5;
  if (!Number.isFinite(m) || !Number.isFinite(at) || Math.abs(m - at) > 2 * 864e5) return null;
  while (m <= at) m += 864e5;
  while (m - 864e5 > at) m -= 864e5;
  return at - (m - 864e5) < NOON_HOUR;
}

// Orthodox Easter: the Julian computus (Meeus), converted to the Gregorian
// calendar (+13 days in 1900–2099). Returns a day number.
function orthodoxEaster(y) {
  const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31), day = ((d + e + 114) % 31) + 1;
  return DAY.num(y, month, day) + Math.floor(y / 100) - Math.floor(y / 400) - 2;
}
// Western (Gregorian) Easter: the anonymous Gregorian algorithm.
function westernEaster(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  return DAY.num(y, Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1);
}

// ---- other calendars (docs/DECISIONS.md, "Calendar": the Hebrew, Chinese
// and Islamic dates). Day numbers as everywhere; R.D. (Dershowitz and
// Reingold's fixed dates, day 1 = 1 January of year 1) is RD_UNIX days
// before day 0.
const RD_UNIX = 719163;
// The Hebrew calendar, by arithmetic (the molad and the postponements of
// the new year; Dershowitz and Reingold, "Calendrical Calculations"): no
// table, no Intl. Months from Nisan = 1: Tishrei 7, Heshvan 8, Kislev 9,
// Tevet 10, Shevat 11, Adar 12 (Adar I in a leap year), Adar II 13.
const hebrewLeap = (h) => (7 * h + 1) % 19 < 7;
function hebrewElapsed(h) {
  const months = Math.floor((235 * h - 234) / 19), days = 29 * months + Math.floor((12084 + 13753 * months) / 25920);
  return (3 * (days + 1)) % 7 < 3 ? days + 1 : days;
}
// 1 Tishrei of Hebrew year h, as a day number.
function hebrewNewYear(h) {
  const a = hebrewElapsed(h - 1), b = hebrewElapsed(h), c = hebrewElapsed(h + 1);
  return -1373427 - RD_UNIX + b + (c - b === 356 ? 2 : b - a === 382 ? 1 : 0);
}
function hebrewMonthDays(m, h) {
  const len = hebrewNewYear(h + 1) - hebrewNewYear(h); // 353–355 or 383–385
  return [2, 4, 6, 10, 13].includes(m) || (m === 12 && !hebrewLeap(h)) || (m === 8 && len % 10 !== 5) || (m === 9 && len % 10 === 3) ? 29 : 30;
}
// Day m/d of Hebrew year h → its day number. Month 13 in a common year is
// Adar (12), so 14 Adar II is Purim in every year; a day past the month's
// end runs on into the next month.
function hebrewDay(h, m, d) {
  if (m === 13 && !hebrewLeap(h)) m = 12;
  let n = hebrewNewYear(h) + d - 1;
  if (m < 7) for (let i = 7; i <= (hebrewLeap(h) ? 13 : 12); i++) n += hebrewMonthDays(i, h);
  for (let i = m < 7 ? 1 : 7; i < m; i++) n += hebrewMonthDays(i, h);
  return n;
}
// The browser's own calendars (Intl), for the Chinese and the Islamic
// dates outside their tables: a formatter of calendar `cal` (UTC), or null
// when the browser does not have it (Intl then falls back to the Gregorian
// calendar without a word, so that is checked). INTL_CAL.of may be replaced
// by the tests.
const INTL_CAL = {
  made: new Map(),
  of(cal) {
    if (!this.made.has(cal)) {
      let f = null;
      try {
        f = new Intl.DateTimeFormat(`en-u-ca-${cal}`, { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" });
        if (f.resolvedOptions().calendar !== cal) f = null;
      } catch (e) { f = null; }
      this.made.set(cal, f);
    }
    return this.made.get(cal);
  },
};
// Day n in a calendar's formatter → { year, month (text: "1", a Chinese
// leap month "1bis"), day }.
function intlDate(f, n) {
  const p = {};
  for (const x of f.formatToParts(new Date(n * 864e5 + 432e5))) p[x.type] = x.value;
  return { year: parseInt(p.relatedYear || p.year, 10), month: String(p.month), day: parseInt(p.day, 10) };
}
// The Chinese New Year (the first day of the first month) of 1990–2100:
// one character per year, base 36, the days after 21 January. The Hong
// Kong Observatory's calendar; Node's ICU agrees except in 2027 and 2030,
// where its new moon falls a few minutes on the other side of midnight in
// Beijing (tests/unit/date-rules.test.mjs).
const CNY_FROM = 1990;
const CNY_DAYS = "6pe2kath7qf3mb1j8sh5od2kati7qf4mb1k8rg5nd2lati7pe3mb1k9rg5oc2lbti7pe3mc0j8rf5od2lath6pf3mc1j8rg5od3k9sh6pf4mb0j";
// The Mid-Autumn Festival (the 15th day of the eighth month, never the leap
// one) of the same years, written the same way: the days after 7 September.
// The Hong Kong Observatory's calendar too.
const MAF_DAYS = "qf4nd2k9sh5oe4lbti7qf5nc1k8rh6oe3mati8qf5oc1k9rh6pd3lasi8rf4nc0j9sh6pe2lati8qg4mc1j9sh5od3latj7qf4mb1k9sh6nd2mb";
// Diwali's main night (Lakshmi Puja, the new moon between Ashvin and
// Kartik) by the rule Indian almanacs use, for New Delhi, 1990–2100,
// written the same way: the days after 15 October. How the days were worked
// out and what they were held to: docs/DECISIONS.md, "Calendar".
const DIWALI_DAYS = "3latj8qf4nbukash6pd2lbtj8rf4ncuk9sh5oe2lbui7qf3ncvk9sh5oe3lbuj7pf5ncvk8rg6oe3mati7pf4ncvk9rg6pd3lasi7qf4ncuj8sh";
// Year y in a table (one character a year from CNY_FROM: the days after
// month/day) → a day number, or null outside it.
const tableDay = (table, y, m, d) => (y >= CNY_FROM && y < CNY_FROM + table.length ? DAY.num(y, m, d) + parseInt(table[y - CNY_FROM], 36) : null);
const CHINESE_SEEN = new Map(); // "year/month/day" → day number (or null), from Intl
// The first day from `from` to `to` (day numbers of year y) that is
// month/day in the browser's chinese calendar (a leap month is not that
// month), or null: none, or no such calendar.
function intlChinese(y, month, day, from, to) {
  const k = `${y}/${month}/${day}`;
  if (!CHINESE_SEEN.has(k)) {
    const f = INTL_CAL.of("chinese");
    let found = null;
    if (f) for (let n = from; n <= to && found == null; n++) { const p = intlDate(f, n); if (p.month === String(month) && p.day === day) found = n; }
    CHINESE_SEEN.set(k, found);
  }
  return CHINESE_SEEN.get(k);
}
// The Chinese New Year, and the Mid-Autumn Festival, of year y → a day
// number: the table, else the browser's chinese calendar, else null.
const chineseNewYear = (y) => tableDay(CNY_DAYS, y, 1, 21) ?? intlChinese(y, 1, 1, DAY.num(y, 1, 19), DAY.num(y, 2, 22));
const midAutumn = (y) => tableDay(MAF_DAYS, y, 9, 7) ?? intlChinese(y, 8, 15, DAY.num(y, 9, 5), DAY.num(y, 10, 11));
// Diwali of year y → a day number, or null outside the table (no browser
// carries the Hindu lunisolar calendar).
const diwali = (y) => tableDay(DIWALI_DAYS, y, 10, 15);
// The days of year y whose Umm al-Qura date (the browser's
// islamic-umalqura calendar) is month/day, found near the arithmetic
// Islamic calendar's date (within a few days of it), or [] without that
// calendar. seen: a cache, year → days.
function ummAlQura(y, month, day, seen) {
  if (seen.has(y)) return seen.get(y);
  const f = INTL_CAL.of("islamic-umalqura"), out = [];
  if (f) {
    const civil = (h) => day + 29 * (month - 1) + Math.floor((6 * month - 1) / 11) + (h - 1) * 354 + Math.floor((3 + 11 * h) / 30) + 227014 - RD_UNIX;
    const h0 = Math.floor((DAY.num(y, 1, 1) - civil(1)) / 354.367) + 1;
    for (let h = h0 - 1; h <= h0 + 2; h++) {
      const e = civil(h);
      for (let n = e - 3; n <= e + 3; n++) {
        if (DAY.ymd(n)[0] !== y) continue;
        const p = intlDate(f, n);
        if (p.year === h && p.month === String(month) && p.day === day) { out.push(n); break; }
      }
    }
  }
  seen.set(y, out);
  return out;
}
// An Islamic rule's table ({ "2027": "2027-03-09", "2033": ["2033-01-02",
// "2033-12-23"] }) → { from, to, days: Map(year → [day numbers]) }; a key
// that is not a year, or a date not in its key's year, throws.
function islamicTable(table) {
  const days = new Map();
  for (const [k, v] of Object.entries(table || {})) {
    const y = Number(k);
    if (!/^\d{4}$/.test(k)) throw new Error(`DATE.islamic: the table's key ${k} is not a year`);
    days.set(y, [].concat(v).map((t) => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
      if (!m || +m[1] !== y || DAY.iso(DAY.num(+m[1], +m[2], +m[3])) !== t) throw new Error(`DATE.islamic: ${JSON.stringify(t)} under ${k}: a date of that year, "YYYY-MM-DD"`);
      return DAY.num(+m[1], +m[2], +m[3]);
    }));
  }
  const ys = [...days.keys()];
  return { from: ys.length ? Math.min(...ys) : Infinity, to: ys.length ? Math.max(...ys) : -Infinity, days };
}

// Date rules for a season's `day`: rule.occ(year) → [{ start, end }] (day
// numbers, inclusive) of the occurrences that START in that year. rule.how
// records how the rule was made (["fixed", 12, 25, 12, 25]), so the build can
// write it into the core as data and the core can make it again
// (DATE[how[0]](...how.slice(1))); null for DATE.custom, which is code.
// rule.years: [first, last], the years the rule has an occurrence in, when
// it declares them (a table with no fallback: DATE.diwali); null: every year.
const rule = (label, occ, how = null, years = null) => Object.freeze({ label, occ, how: how && Object.freeze(how), years: years && Object.freeze(years) });
// The rule of a feast once a year: day(y) → its day number (or null: none)
// + offset days, `days` long; how: DATE's name for it; years: as rule's.
const yearlyRule = (how, label, day, offset, days, years = null) => rule(`${label}${offset ? (offset > 0 ? "+" : "") + offset : ""}`, (y) => {
  const out = [];
  for (const yy of [y - 1, y, y + 1]) { const n = day(yy); if (n != null && DAY.ymd(n + offset)[0] === y) out.push({ start: n + offset, end: n + offset + days - 1 }); }
  return out;
}, [how, offset, days], years);
const DATE = {
  // A fixed month/day, or a range to (m2, d2); a range may cross New Year
  // (DATE.fixed(12, 31, 1, 1) is 31 Dec – 1 Jan). 29 Feb becomes 1 Mar in
  // other years.
  fixed(m, d, m2 = m, d2 = d) {
    const wrap = m2 * 100 + d2 < m * 100 + d;
    return rule(`${d}.${m}${m2 !== m || d2 !== d ? `–${d2}.${m2}` : ""}`, (y) => [{ start: DAY.num(y, m, d), end: DAY.num(wrap ? y + 1 : y, m2, d2) }], ["fixed", m, d, m2, d2]);
  },
  // Orthodox Easter Sunday + offset days (Palm Sunday −7, Pentecost +49), `days` long.
  orthodoxEaster(offset = 0, days = 1) {
    return rule(`Orthodox Easter${offset ? (offset > 0 ? "+" : "") + offset : ""}`, (y) => { const s = orthodoxEaster(y) + offset; return [{ start: s, end: s + days - 1 }]; }, ["orthodoxEaster", offset, days]);
  },
  westernEaster(offset = 0, days = 1) {
    return rule(`Western Easter${offset ? (offset > 0 ? "+" : "") + offset : ""}`, (y) => { const s = westernEaster(y) + offset; return [{ start: s, end: s + days - 1 }]; }, ["westernEaster", offset, days]);
  },
  // The n-th weekday (0 = Sunday) of a month; n = -1 is the last one. On
  // Orthodox Easter Sunday it moves onOrthodoxEaster days (0: it stays).
  // onOrthodoxEaster [at, by]: in a year when the day falls on Orthodox
  // Easter + at, it moves `by` days (Arbor Day, the last Friday of April, a
  // week earlier when that is Orthodox Good Friday:
  // nthWeekday(4, 5, -1, 1, [-2, -7])).
  nthWeekday(m, weekday, n, days = 1, onOrthodoxEaster = 0) {
    const [at, by] = Array.isArray(onOrthodoxEaster) ? onOrthodoxEaster : [0, onOrthodoxEaster];
    return rule(`weekday ${weekday} #${n} of ${m}${by ? `, Orthodox Easter${at ? (at > 0 ? "+" : "") + at : ""} ${by > 0 ? "+" : ""}${by}` : ""}`, (y) => {
      let s;
      if (n > 0) { const first = DAY.num(y, m, 1); s = first + ((weekday - DAY.weekday(first) + 7) % 7) + 7 * (n - 1); }
      else { const last = DAY.num(y, m + 1, 0); s = last - ((DAY.weekday(last) - weekday + 7) % 7); }
      if (by && s === orthodoxEaster(y) + at) s += by;
      return [{ start: s, end: s + days - 1 }];
    }, ["nthWeekday", m, weekday, n, days, ...(by ? [Array.isArray(onOrthodoxEaster) ? [at, by] : by] : [])]);
  },
  // The first weekday (0 = Sunday) on or after m/d, then `offset` days,
  // `days` long: the first Sunday of Advent is weekdayOnOrAfter(11, 27, 0).
  // onWesternEaster [at, by]: in a year when the day falls on Western Easter
  // + at, it moves `by` days (the twin of nthWeekday's Orthodox move): the
  // Bollenstreek flower parade, the first Saturday on or after 17 April, a
  // week earlier when that is Holy Saturday, is
  // weekdayOnOrAfter(4, 17, 6, 1, 0, [-1, -7]).
  weekdayOnOrAfter(m, d, weekday, days = 1, offset = 0, onWesternEaster = null) {
    const [at, by] = onWesternEaster || [0, 0];
    return rule(`weekday ${weekday} from ${d}.${m}${offset ? (offset > 0 ? "+" : "") + offset : ""}${by ? `, ${by > 0 ? "+" : ""}${by} on Western Easter${at ? (at > 0 ? "+" : "") + at : ""}` : ""}`, (y) => {
      const n = DAY.num(y, m, d);
      let s = n + ((weekday - DAY.weekday(n) + 7) % 7) + offset;
      if (by && s === westernEaster(y) + at) s += by;
      return [{ start: s, end: s + days - 1 }];
    }, ["weekdayOnOrAfter", m, d, weekday, days, offset, ...(by ? [[at, by]] : [])]);
  },
  // A fixed month/day, moved `by` days in a year when it falls on `weekday`
  // (King's Day: 27 April, the 26th when the 27th is a Sunday:
  // fixedMoved(4, 27, 0, -1)), `days` long. also: more weekdays it moves
  // on, each [weekday, by] (Helston's Flora Day: 8 May, the Saturday before
  // when the 8th is a Sunday or a Monday: fixedMoved(5, 8, 0, -1, 1, [[1, -2]])).
  // It moves once, by the weekday of m/d itself.
  fixedMoved(m, d, weekday, by, days = 1, also = null) {
    const moves = [[weekday, by], ...(also || [])];
    return rule(`${d}.${m}, ${moves.map(([w, k]) => `${k > 0 ? "+" : ""}${k} on weekday ${w}`).join(", ")}`, (y) => {
      const n = DAY.num(y, m, d), move = moves.find(([w]) => w === DAY.weekday(n)), s = n + (move ? move[1] : 0);
      return [{ start: s, end: s + days - 1 }];
    }, ["fixedMoved", m, d, weekday, by, days, ...(also && also.length ? [also] : [])]);
  },
  // The nths weekdays (0 = Sunday) strictly before m/d, each `days` long:
  // Materice is weekdaysBefore(1, 7, 0, [3, 2, 1]), the third, second and
  // first Sunday before 7 January (Detinjci, Materice, Oci). Each occurrence
  // carries which one it is (`which`: 3, 2, 1), handed to the beat and the
  // show (ctx.which) and matched by an about file (match.which). The ones
  // that start in the year asked, whichever year's m/d they come before.
  weekdaysBefore(m, d, weekday, nths, days = 1) {
    if (!Array.isArray(nths) || !nths.length || !nths.every((k) => Number.isInteger(k) && k >= 1)) throw new Error(`DATE.weekdaysBefore: nths: a list of whole numbers from 1 (which weekdays before ${d}.${m}), not ${JSON.stringify(nths)}`);
    const ks = [...new Set([].concat(nths))].sort((a, b) => b - a), back = Math.floor((7 * Math.max(...ks)) / 365) + 1;
    return rule(`weekday ${weekday} #${ks.join(",")} before ${d}.${m}`, (y) => {
      const out = [];
      for (let yy = y; yy <= y + back; yy++) {
        const t = DAY.num(yy, m, d) - 1, last = t - ((DAY.weekday(t) - weekday + 7) % 7);
        for (const k of ks) { const s = last - 7 * (k - 1); if (DAY.ymd(s)[0] === y) out.push({ start: s, end: s + days - 1, which: k }); }
      }
      return out;
    }, ["weekdaysBefore", m, d, weekday, ks, days]);
  },
  // Day d of month m of the Hebrew calendar (from Nisan = 1: Kislev 9,
  // Adar 12, Adar II 13; 13 is Adar in a common year), `days` long:
  // Hanukkah is hebrew(9, 25, 8). Pure arithmetic (hebrewDay).
  hebrew(m, d, days = 1) {
    return rule(`Hebrew ${d}.${m}`, (y) => [y + 3760, y + 3761].map((h) => hebrewDay(h, m, d)).filter((s) => DAY.ymd(s)[0] === y).map((s) => ({ start: s, end: s + days - 1 })), ["hebrew", m, d, days]);
  },
  // The Chinese New Year + offset days, `days` long: the table of 1990–2100
  // (CNY_DAYS), else the browser's chinese calendar, else no occurrence.
  lunarNewYear: (offset = 0, days = 1) => yearlyRule("lunarNewYear", "Chinese New Year", chineseNewYear, offset, days),
  // The Mid-Autumn Festival + offset days, `days` long: the table of
  // 1990–2100 (MAF_DAYS), else the browser's chinese calendar, else no
  // occurrence.
  midAutumn: (offset = 0, days = 1) => yearlyRule("midAutumn", "Mid-Autumn Festival", midAutumn, offset, days),
  // Diwali's main night + offset days, `days` long: the table of 1990–2100
  // (DIWALI_DAYS), else no occurrence (years: 1990–2100).
  diwali: (offset = 0, days = 1) => yearlyRule("diwali", "Diwali", diwali, offset, days, [CNY_FROM, CNY_FROM + DIWALI_DAYS.length - 1]),
  // Day d of month m of the Islamic calendar, `days` long: Ramazanski
  // bajram is islamic(10, 1, 3, table). table: the first days as published,
  // { "2027": "2027-03-09", "2033": ["2033-01-02", "2033-12-23"], … }; for
  // a year from its first to its last it decides (a year it leaves out has
  // none). Any other year: the Umm al-Qura calendar the browser carries
  // (Intl, islamic-umalqura), else no occurrence.
  islamic(m, d, days = 1, table = null) {
    const t = islamicTable(table), seen = new Map();
    return rule(`Islamic ${d}.${m}${t.days.size ? `, table ${t.from}–${t.to}` : ""}`, (y) => (y >= t.from && y <= t.to ? t.days.get(y) || [] : ummAlQura(y, m, d, seen)).map((s) => ({ start: s, end: s + days - 1 })),
      ["islamic", m, d, days, ...(table ? [table] : [])]);
  },
  // Anything else: fn(year) → [[y, m, d, days = 1], …].
  custom(label, fn) {
    return rule(label, (y) => fn(y).map(([yy, m, d, days = 1]) => { const s = DAY.num(yy, m, d); return { start: s, end: s + days - 1 }; }));
  },
};

// ---- the resolver (pure)
// A beat = where a date falls in a season's story:
//   { season, id, part: "lead" | "day" | "after", dayIndex (0-based within
//     the part), partDays, daysToDay (lead: days until the day, else 0),
//     daysFromDay (after: days since the last day, else 0), start, end (day
//     numbers of the day part), which (the occurrence's: DATE.weekdaysBefore;
//     else null), show, entry, variant (beatShow), kind: "date" | "weather",
//     phases }
const RANK = { day: 3, lead: 2, after: 1 };
function beatIn(s, o, n) {
  const lead = s.parts.lead.days, after = s.parts.after.days;
  let part, dayIndex, partDays, toDay = 0, fromDay = 0;
  if (n >= o.start && n <= o.end) { part = "day"; dayIndex = n - o.start; partDays = o.end - o.start + 1; }
  else if (n < o.start && n >= o.start - lead) { part = "lead"; dayIndex = n - (o.start - lead); partDays = lead; toDay = o.start - n; }
  else if (n > o.end && n <= o.end + after) { part = "after"; dayIndex = n - o.end - 1; partDays = after; fromDay = n - o.end; }
  else return null;
  return { season: s, id: s.id, ...beatShow(s), kind: "date", part, dayIndex, partDays, daysToDay: toDay, daysFromDay: fromDay, start: o.start, end: o.end, which: o.which == null ? null : o.which, phases: s.parts[part].phases || null };
}
// What a beat of season s plays: show (the show whose code runs: its own
// id, or an entry's show), entry (an entry's id, else null) and variant (an
// entry's variant, else null) (docs/DECISIONS.md, "Entries").
const beatShow = (s) => ({ show: s.show || s.id, entry: s.show ? s.id : null, variant: s.show && s.variant != null ? s.variant : null });
// The overlap rule (dev/SEASONS.md): is dated beat a better than b? (Any
// dated beat beats every weather moment: seasonFor asks for a moment only
// when no dated season is on.) The main day beats a lead-up, which beats an
// afterglow; between two lead-ups or two afterglows, the nearer main day.
// Neither better than the other (two main days on one date, whatever their
// lengths; two lead-ups or two afterglows as near): they take turns
// (resolveAll). No show wins by its id.
function better(a, b) {
  if (!b) return true;
  if (RANK[a.part] !== RANK[b.part]) return RANK[a.part] > RANK[b.part];
  if (a.part === "day") return false;
  return a.daysToDay + a.daysFromDay < b.daysToDay + b.daysFromDay;
}
// The occurrences of a season around day n (they start in the year before,
// the year of, or the year after n), best beat first.
function beatOn(s, n) {
  const y = DAY.ymd(n)[0];
  let best = null;
  for (const yy of [y - 1, y, y + 1]) for (const o of s.date.occ(yy)) { const b = beatIn(s, o, n); if (b && better(b, best)) best = b; }
  return best;
}
// Every dated season due on day n among `seasons`, as beats, by id: the
// ones no other beats (one, or several that take turns), or [] for none.
function resolveAll(n, seasons) {
  let top = [];
  for (const s of seasons) if (s.kind === "date") {
    const b = beatOn(s, n);
    if (!b) continue;
    if (!top.length || better(b, top[0])) top = [b];
    else if (!better(top[0], b)) top.push(b);
  }
  return top.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
// What plays on each of `days` days from day `from` among `seasons` (the
// shows switched on): the overlap rule in a loop, as plain data, shared by
// the editor's "Coming up" and the "what's on today" card (#29). One entry
// per day: { day, shows: [{ id, part }] (by id; several take turns),
// turns, hidden: [{ id, part }] (due that day but beaten by another) }.
// Everyday shows are not in it: they follow the weather, on days left free.
function agenda(from, days, seasons) {
  const out = [];
  for (let n = from; n < from + days; n++) {
    const top = resolveAll(n, seasons), won = new Set(top.map((b) => b.id)), hidden = [];
    for (const s of seasons) if (s.kind === "date" && !won.has(s.id)) { const b = beatOn(s, n); if (b) hidden.push({ id: b.id, part: b.part }); }
    out.push({ day: n, shows: top.map((b) => ({ id: b.id, part: b.part })), turns: top.length > 1, hidden: hidden.sort((a, b) => (a.id < b.id ? -1 : 1)) });
  }
  return out;
}
// The turn among beats that take turns (resolveAll's list): the first whose
// id is `at` or comes after it, round to the start (at null: the first).
function turnOf(list, at = null) {
  if (!list.length) return null;
  const i = at == null ? 0 : list.findIndex((b) => b.id >= at);
  return list[i < 0 ? 0 : i];
}
// The id after `id` in a turn order (a list of ids by id), round to the start.
const nextTurn = (ids, id) => ids[(ids.indexOf(id) + 1) % ids.length];
// The occurrence of s whose day is nearest to n (for a forced part).
function nearestOcc(s, n) {
  const y = DAY.ymd(n)[0];
  let best = null, dist = Infinity;
  for (const yy of [y - 1, y, y + 1]) for (const o of s.date.occ(yy)) {
    const k = n < o.start ? o.start - n : n > o.end ? n - o.end : 0;
    if (k < dist) { dist = k; best = o; }
  }
  return best;
}
// A forced beat (seasonal_preview / playSeasonal): part and index given, or
// the real beat if n is in the season's window, else its day (index 0).
function forcedBeat(s, n, part, index) {
  if (s.kind === "weather") return part && part !== "day" ? null : { season: s, id: s.id, ...beatShow(s), kind: "weather", part: "day", dayIndex: 0, partDays: 1, daysToDay: 0, daysFromDay: 0, which: null, phases: s.parts.day.phases || null };
  if (!part) { const real = beatOn(s, n); if (real) return real; part = "day"; }
  const o = nearestOcc(s, n), len = o.end - o.start + 1;
  const partDays = part === "day" ? len : s.parts[part].days;
  if (!partDays) return null;
  const i = Math.min(partDays - 1, Math.max(0, Math.floor(Number(index) || 0)));
  const day = part === "lead" ? o.start - partDays + i : part === "day" ? o.start + i : o.end + 1 + i;
  return beatIn(s, o, day);
}
// "craciun-ro", "craciun-ro:lead", "craciun-ro:lead:1" → { id, part, index }
function parsePick(v) {
  const [id, part, index] = String(v).trim().split(":");
  return { id, part: part && RANK[part] ? part : part ? "?" : null, index: index == null ? 0 : Number(index) };
}
const CALENDAR = { DAY, DATE, solarDate, orthodoxEaster, westernEaster, hebrewDay, chineseNewYear, INTL_CAL, CNY_FROM, CNY_DAYS, MAF_DAYS, DIWALI_DAYS, resolveAll, agenda, turnOf, nextTurn, beatOn, beatIn, better, forcedBeat, nearestOcc, parsePick };
