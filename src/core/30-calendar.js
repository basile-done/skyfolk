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

// Date rules for a season's `day`: rule.occ(year) → [{ start, end }] (day
// numbers, inclusive) of the occurrences that START in that year. rule.how
// records how the rule was made (["fixed", 12, 25, 12, 25]), so the build can
// write it into the core as data and the core can make it again
// (DATE[how[0]](...how.slice(1))); null for DATE.custom, which is code.
const rule = (label, occ, how = null) => Object.freeze({ label, occ, how: how && Object.freeze(how) });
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
  nthWeekday(m, weekday, n, days = 1, onOrthodoxEaster = 0) {
    return rule(`weekday ${weekday} #${n} of ${m}${onOrthodoxEaster ? `, Orthodox Easter ${onOrthodoxEaster > 0 ? "+" : ""}${onOrthodoxEaster}` : ""}`, (y) => {
      let s;
      if (n > 0) { const first = DAY.num(y, m, 1); s = first + ((weekday - DAY.weekday(first) + 7) % 7) + 7 * (n - 1); }
      else { const last = DAY.num(y, m + 1, 0); s = last - ((DAY.weekday(last) - weekday + 7) % 7); }
      if (onOrthodoxEaster && s === orthodoxEaster(y)) s += onOrthodoxEaster;
      return [{ start: s, end: s + days - 1 }];
    }, ["nthWeekday", m, weekday, n, days, ...(onOrthodoxEaster ? [onOrthodoxEaster] : [])]);
  },
  // The first weekday (0 = Sunday) on or after m/d, then `offset` days,
  // `days` long: the first Sunday of Advent is weekdayOnOrAfter(11, 27, 0).
  weekdayOnOrAfter(m, d, weekday, days = 1, offset = 0) {
    return rule(`weekday ${weekday} from ${d}.${m}${offset ? (offset > 0 ? "+" : "") + offset : ""}`, (y) => {
      const n = DAY.num(y, m, d), s = n + ((weekday - DAY.weekday(n) + 7) % 7) + offset;
      return [{ start: s, end: s + days - 1 }];
    }, ["weekdayOnOrAfter", m, d, weekday, days, offset]);
  },
  // A fixed month/day, moved `by` days in a year when it falls on `weekday`
  // (King's Day: 27 April, the 26th when the 27th is a Sunday:
  // fixedMoved(4, 27, 0, -1)), `days` long.
  fixedMoved(m, d, weekday, by, days = 1) {
    return rule(`${d}.${m}, ${by > 0 ? "+" : ""}${by} on weekday ${weekday}`, (y) => {
      let s = DAY.num(y, m, d);
      if (DAY.weekday(s) === weekday) s += by;
      return [{ start: s, end: s + days - 1 }];
    }, ["fixedMoved", m, d, weekday, by, days]);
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
//     numbers of the day part), kind: "date" | "weather", phases }
const RANK = { day: 3, lead: 2, after: 1 };
function beatIn(s, o, n) {
  const lead = s.parts.lead.days, after = s.parts.after.days;
  let part, dayIndex, partDays, toDay = 0, fromDay = 0;
  if (n >= o.start && n <= o.end) { part = "day"; dayIndex = n - o.start; partDays = o.end - o.start + 1; }
  else if (n < o.start && n >= o.start - lead) { part = "lead"; dayIndex = n - (o.start - lead); partDays = lead; toDay = o.start - n; }
  else if (n > o.end && n <= o.end + after) { part = "after"; dayIndex = n - o.end - 1; partDays = after; fromDay = n - o.end; }
  else return null;
  return { season: s, id: s.id, kind: "date", part, dayIndex, partDays, daysToDay: toDay, daysFromDay: fromDay, start: o.start, end: o.end, phases: s.parts[part].phases || null };
}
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
  if (s.kind === "weather") return part && part !== "day" ? null : { season: s, id: s.id, kind: "weather", part: "day", dayIndex: 0, partDays: 1, daysToDay: 0, daysFromDay: 0, phases: s.parts.day.phases || null };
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
const CALENDAR = { DAY, DATE, solarDate, orthodoxEaster, westernEaster, resolveAll, agenda, turnOf, nextTurn, beatOn, beatIn, better, forcedBeat, nearestOcc, parsePick };
