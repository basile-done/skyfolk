// Season selection: the effective date (preview `date`), seasonal_preview /
// playSeasonal(id) selection, the seasons: switches, weather moments, the
// season context and the scheduler's early exits. (Christmas's own window:
// tests/unit/seasons/craciun-ro.test.mjs; the calendar: calendar.test.mjs.)
import { test, describe, mock, after } from "node:test";
import assert from "node:assert/strict";
import { T, card, only, hass } from "./env.mjs";

// Is Christmas the season resolved on this local date (any part)? Christmas
// alone, so the test does not depend on other holidays.
const xmas = (d) => { const b = T.resolveDate(T.DAY.of(d), [T.season("craciun-ro")]); return !!b && b.id === "craciun-ro"; };
// Only the shipped seasons this file is about (other holidays switched off).
const X = only("craciun-ro", "snowman").seasons;
const TZ0 = process.env.TZ;
after(() => { if (TZ0 === undefined) delete process.env.TZ; else process.env.TZ = TZ0; });

describe("the effective date (_date)", () => {
  const date = (v, cfg = {}) => card(v === undefined ? cfg : { ...cfg, preview: { date: v } })._date();
  for (const tz of ["UTC", "Europe/Athens", "Pacific/Kiritimati", "Pacific/Pago_Pago", "America/Los_Angeles"]) {
    test(`YYYY-MM-DD is a local calendar date at noon (TZ=${tz})`, () => {
      process.env.TZ = tz;
      try {
        for (const [s, d] of [["2026-12-20", 20], ["2026-12-21", 21], ["2026-12-27", 27], ["2026-12-28", 28]]) {
          const v = date(s);
          assert.deepEqual([v.getFullYear(), v.getMonth(), v.getDate(), v.getHours()], [2026, 11, d, 12], s);
          assert.equal(xmas(v), d >= 21 && d <= 27, s);
        }
        const ny = date("2027-01-01");
        assert.deepEqual([ny.getFullYear(), ny.getMonth(), ny.getDate()], [2027, 0, 1]);
        // the pitfall the parser avoids: Date("YYYY-MM-DD") is UTC midnight
        if (tz === "Pacific/Pago_Pago") assert.equal(new Date("2026-12-21").getDate(), 20);
      } finally {
        process.env.TZ = TZ0 || "UTC";
      }
    });
  }
  test("single digits and surrounding spaces; anything else means today", () => {
    const v = date(" 2026-12-5 ");
    assert.deepEqual([v.getMonth(), v.getDate()], [11, 5]);
    mock.timers.enable({ apis: ["Date"], now: new Date(2026, 10, 28, 9).getTime() });
    try {
      for (const junk of ["2026/12/20", "20-12-2026", "tomorrow", 20261220, "", null]) assert.equal(date(junk).getDate(), 28, String(junk));
      assert.equal(date(new Date("invalid")).getDate(), 28, "invalid Date");
      assert.equal(date(undefined).getDate(), 28, "no preview");
    } finally {
      mock.timers.reset();
    }
  });
  test("a Date object is used as it is", () => {
    const d = new Date(2026, 11, 24, 23, 59);
    assert.equal(date(d), d);
  });
  test("today: the season starts at local midnight", () => {
    mock.timers.enable({ apis: ["Date"], now: new Date(2026, 11, 20, 23, 59, 59, 500).getTime() });
    try {
      const el = card();
      assert.equal(xmas(el._date()), false);
      mock.timers.tick(500);
      assert.equal(xmas(el._date()), true);
    } finally {
      mock.timers.reset();
    }
  });
  // The solar day: from sun.sun's next_midnight (an ISO time, as Home
  // Assistant gives it). ymd of a Date; hm: local [h, min] on day d of Dec 2026.
  const ymd = (v) => [v.getFullYear(), v.getMonth() + 1, v.getDate()];
  const at = (d, h, min = 0) => new Date(2026, 11, d, h, min).getTime();
  for (const tz of ["Europe/Athens", "America/Los_Angeles", "Pacific/Kiritimati", "Asia/Kolkata"]) {
    test(`the day rolls over at solar midnight, before or after the clock's (TZ=${tz})`, () => {
      process.env.TZ = tz;
      try {
        // solar midnights `off` minutes from the clock's: after it (+40) and before it (-40)
        for (const off of [40, -40, 0, 95, -95]) {
          const sm = (d) => at(d, 0) + off * 60000; // the solar midnight that starts day d
          const day = (t, next) => ymd(T.solarDate(new Date(next).toISOString(), t))[2];
          // every 10 minutes from the solar midnight starting 24 Dec to the one starting 25 Dec:
          // the 24th, with next_midnight as Home Assistant has it then (the one starting the 25th)
          for (let t = sm(24); t < sm(25); t += 600000) assert.equal(day(t, sm(25)), 24, `off ${off}: ${new Date(t)}`);
          // just before and just after each solar midnight
          assert.equal(day(sm(24) - 1000, sm(24)), 23, `off ${off}: a second before the solar midnight is still the 23rd`);
          assert.equal(day(sm(24) + 1000, sm(25)), 24, `off ${off}: a second after it, the 24th`);
          assert.equal(day(sm(24) + 1000, sm(24)), 24, `off ${off}: next_midnight not moved on yet (just past): the 24th`);
          assert.equal(day(sm(25) - 1000, sm(25)), 24, `off ${off}: a second before the next one`);
          // the clock's midnight between them does not move the day
          if (off > 0) assert.equal(day(at(24, 0, 10), sm(24)), 23, `off ${off}: 00:10 on the 24th is the night of the 23rd`);
          if (off < 0) assert.equal(day(at(23, 23, 59), sm(24)), 24, `off ${off}: 23:59 on the 23rd is already the 24th`);
        }
      } finally {
        process.env.TZ = TZ0 || "UTC";
      }
    });
  }
  test("solarDate: across DST changes, local noon, and no usable value", () => {
    process.env.TZ = "Europe/Athens";
    try {
      for (const [y, m, d] of [[2026, 3, 29], [2026, 10, 25]]) { // the EU switch days
        const next = new Date(y, m - 1, d + 1, 0, 30).toISOString();
        for (const h of [1, 2, 3, 4, 12, 23]) {
          const v = T.solarDate(next, new Date(y, m - 1, d, h, 30).getTime());
          assert.deepEqual([...ymd(v), v.getHours()], [y, m, d, 12], `${y}-${m}-${d} ${h}:30`);
        }
      }
      const t = at(24, 12);
      for (const bad of [undefined, null, "", "soon", 12, {}, new Date(NaN), new Date(t + 3 * 864e5).toISOString(), new Date(t - 3 * 864e5).toISOString()]) {
        assert.equal(T.solarDate(bad, t), null, String(bad));
      }
      assert.deepEqual(ymd(T.solarDate(new Date(at(25, 0, 40)), t)), [2026, 12, 24], "a Date works too");
      assert.deepEqual(ymd(T.solarDate(new Date(at(24, 0, 40)).toISOString(), at(25, 0, 50))), [2026, 12, 25], "a value a day old: a day later");
    } finally {
      process.env.TZ = TZ0 || "UTC";
    }
  });
  test("the card: the date of the solar day from sun.sun, the last usable one while it has none, the clock's if it never had one; a preview date wins", () => {
    const sun = (next) => ({ state: "below_horizon", attributes: { elevation: -20, rising: false, ...(next ? { next_midnight: next } : {}) } });
    const states = (next) => ({ states: { "weather.test": { state: "cloudy", attributes: { temperature: 3 } }, "sun.sun": sun(next) } });
    mock.timers.enable({ apis: ["Date"], now: new Date(2026, 11, 21, 0, 20).getTime() }); // 00:20 on 21 Dec
    try {
      const el = card({}, states(new Date(2026, 11, 21, 0, 40).toISOString())); // solar midnight at 00:40
      assert.deepEqual(ymd(el._date()), [2026, 12, 20], "the night of the 20th");
      assert.equal(xmas(el._date()), false, "Christmas's lead-up not yet");
      assert.deepEqual(ymd(el._date(Date.now() + 30 * 60000)), [2026, 12, 21], "half an hour later (the next look): the 21st");
      mock.timers.tick(30 * 60000);
      assert.equal(xmas(el._date()), true, "past solar midnight, before the entity moves next_midnight on");
      el.hass = states(new Date(2026, 11, 22, 0, 40).toISOString());
      assert.deepEqual(ymd(el._date()), [2026, 12, 21]);
      el.hass = states(new Date(2026, 11, 21, 23, 30).toISOString()); // solar midnight before the clock's
      mock.timers.tick(23 * 3600000); // 23:50 on 21 Dec
      assert.deepEqual(ymd(el._date()), [2026, 12, 22], "23:50, past a solar midnight at 23:30: the 22nd");
      el.hass = states("not a time");
      assert.deepEqual(ymd(el._date()), [2026, 12, 22], "an invalid value (the entity restarting): the last usable one, not the clock's date");
      el.hass = states(null);
      assert.deepEqual(ymd(el._date()), [2026, 12, 22], "no value: still the last usable one");
      assert.deepEqual(ymd(card({}, states(null))._date()), [2026, 12, 21], "never a usable value: the clock's date");
      assert.deepEqual(ymd(card({}, states("not a time"))._date()), [2026, 12, 21], "never a usable value (invalid): the clock's date");
      el.hass = states(new Date(2026, 11, 22, 0, 40).toISOString());
      el.setPreview({ date: "2026-12-24" });
      assert.deepEqual(ymd(el._date()), [2026, 12, 24], "a preview date wins");
      assert.deepEqual(ymd(card({ sun: "sun.other" }, states(new Date(2026, 11, 22, 0, 40).toISOString()))._date()), [2026, 12, 21], "the configured sun entity");
      el.clearPreview();
      el.hass = states(null);
      mock.timers.tick(3 * 24 * 3600000); // 23:50 on 24 Dec: the last usable value is days old
      assert.deepEqual(ymd(el._date()), [2026, 12, 24], "a last value too old to roll forward: the clock's date");
      el.hass = states(new Date(2026, 11, 25, 0, 40).toISOString());
      assert.deepEqual(ymd(el._date()), [2026, 12, 24], "a usable value again");
    } finally {
      mock.timers.reset();
    }
  });
  test("setPreview({date}) wins over YAML, like every other key", () => {
    const el = card({ preview: { date: "2026-12-24" } });
    assert.equal(el._date().getDate(), 24);
    el.setPreview({ date: "2026-12-31" });
    assert.equal(el._date().getDate(), 31);
    el.clearPreview();
    assert.equal(el._date().getDate(), 24);
  });
});

describe("which season plays (seasonFor)", () => {
  const owner = (cfg, d, sc) => ({ _config: { ...cfg, seasons: { ...X, ...(cfg.seasons || {}) } }, _date: () => d, _sc: sc });
  const NOV = new Date(2026, 10, 28, 12), DEC = new Date(2026, 11, 24, 12);
  const SNOW = { condition: "snowy", band: "cold", phase: "afternoon" };
  const id = (s) => (s ? s.id : null);
  test("by the effective date", () => {
    assert.equal(id(T.seasonFor(owner({}, DEC))), "craciun-ro");
    assert.equal(id(T.seasonFor(owner({}, NOV))), null);
  });
  test("seasonal_preview plays its season whatever the date", () => {
    assert.equal(id(T.seasonFor(owner({ seasonal_preview: "craciun-ro" }, NOV))), "craciun-ro");
  });
  test("an unknown seasonal_preview plays nothing, even in season", () => {
    assert.equal(id(T.seasonFor(owner({ seasonal_preview: "no-such-season" }, DEC))), null);
  });
  test("playSeasonal(id): the id wins over seasonal_preview and the date", () => {
    assert.equal(id(T.seasonFor(owner({}, NOV), "craciun-ro")), "craciun-ro");
    assert.equal(id(T.seasonFor(owner({ seasonal_preview: "no-such-season" }, NOV), "craciun-ro")), "craciun-ro");
    assert.equal(id(T.seasonFor(owner({}, DEC), "no-such-season")), null);
  });
  test("the shipped seasons include craciun-ro (dated) and snowman (a weather moment), in file order", () => {
    assert.equal(T.season("craciun-ro").kind, "date");
    assert.equal(T.season("snowman").kind, "weather");
    // the shows, then the calendar entries (src/entries/), each sorted by file name
    const shows = T.SEASONS.filter((s) => !s.show).map((s) => s.id), entries = T.SEASONS.filter((s) => s.show).map((s) => s.id);
    assert.deepEqual(T.SEASONS.map((s) => s.id), [...shows, ...entries]);
    assert.deepEqual(shows, shows.slice().sort(), "sorted by file name");
    assert.deepEqual(entries, entries.slice().sort(), "sorted by file name");
  });
  test("a weather moment plays when its weather holds and no dated season is on", () => {
    assert.equal(id(T.seasonFor(owner({}, NOV, SNOW))), "snowman");
    assert.equal(id(T.seasonFor(owner({}, NOV, { ...SNOW, condition: "rainy" }))), null);
    assert.equal(id(T.seasonFor(owner({}, DEC, SNOW))), "craciun-ro", "a dated season wins");
    const b = T.seasonFor(owner({}, NOV, SNOW));
    assert.deepEqual([b.kind, b.part, b.dayIndex], ["weather", "day", 0]);
  });
  test("seasons: switches single seasons off (and on); seasonal_preview still forces one", () => {
    assert.equal(id(T.seasonFor(owner({ seasons: { "craciun-ro": false } }, DEC))), null);
    assert.equal(id(T.seasonFor(owner({ seasons: { "craciun-ro": false } }, DEC, SNOW))), "snowman", "Christmas off: the snowman may play in its place");
    assert.equal(id(T.seasonFor(owner({ seasons: { snowman: false } }, NOV, SNOW))), null);
    assert.equal(id(T.seasonFor(owner({ seasons: { "craciun-ro": true } }, DEC))), "craciun-ro");
    assert.equal(id(T.seasonFor(owner({ seasons: { "craciun-ro": false }, seasonal_preview: "craciun-ro" }, NOV))), "craciun-ro");
    const junk = id(T.seasonFor({ _config: { seasons: null }, _date: () => DEC }));
    assert.equal(junk, id(T.seasonFor({ _config: {}, _date: () => DEC })), "junk means the defaults");
    assert.ok(["craciun-ro", "mosoaiele-ro", "pitarai-ro"].includes(junk), `one of the three Romanian shows that take turns on 24 December: ${junk}`);
  });
  test("defaultOn: every shipped season is on by default in its own calendar; false is off unless switched on", () => {
    for (const s of T.SEASONS) assert.equal(T.seasonOn(s, s.cultures ? { shows: { cultures: s.cultures } } : {}), true, s.id);
    for (const s of T.SEASONS) if (s.cultures) assert.equal(T.seasonOn(s, {}), s.cultures.some((c) => T.defaultCultures().includes(c)), `${s.id}: on without settings only in the home's calendar`);
    assert.equal(T.seasonOn({ id: "x", defaultOn: false }, {}), false);
    assert.equal(T.seasonOn({ id: "x", defaultOn: false }, { seasons: { x: true } }), true);
  });
});

describe("season context", () => {
  test("from the card's scene", () => {
    const d = new Date(2026, 11, 24);
    const ctx = T.seasonCtx({ _sc: { condition: "pouring", band: "cold", phase: "dusk", tempC: 4, feelsC: 1, dark: 1 }, _date: () => d });
    assert.deepEqual(ctx, { date: d, condition: "pouring", family: "rain", band: "cold", phase: "dusk", phaseBy: "sun", rising: null, noon: null, lastPhase: "night", wet: 0, temperature: 4, feelsLike: 1, dark: true });
    assert.equal(T.seasonCtx({ _sc: { phase: "night", phaseBy: "weather" }, _date: () => d }).phaseBy, "weather", "no sun entity: the phase is a guess from the weather");
  });
  test("play() gets the weather context plus the beat", () => {
    const d = new Date(2026, 11, 23, 12), o = { _config: { seasons: X }, _sc: { condition: "snowy", band: "cold", phase: "night" }, _date: () => d };
    const ctx = T.beatCtx(o, T.seasonFor(o));
    assert.deepEqual({ season: ctx.season, kind: ctx.kind, part: ctx.part, dayIndex: ctx.dayIndex, partDays: ctx.partDays, daysToDay: ctx.daysToDay, daysFromDay: ctx.daysFromDay, family: ctx.family, phase: ctx.phase },
      { season: "craciun-ro", kind: "date", part: "lead", dayIndex: 2, partDays: 3, daysToDay: 1, daysFromDay: 0, family: "snow", phase: "night" });
  });
  test("afterNoon: the hour after solar noon from next_noon, else next_midnight − 12 h; stale values roll on; null without a usable value", () => {
    const H = 36e5, noon = Date.UTC(2027, 5, 10, 12, 20), iso = (t) => new Date(t).toISOString();
    // just before noon the entity names today's noon; after it, tomorrow's
    assert.equal(T.afterNoon(iso(noon), null, noon - 60000), false, "a minute before");
    for (const [dt, want] of [[0, true], [30 * 60000, true], [H - 1, true], [H, false], [5 * H, false]]) {
      assert.equal(T.afterNoon(iso(noon + 864e5), null, noon + dt), want, `${dt / 60000} min after, next_noon tomorrow`);
      assert.equal(T.afterNoon(iso(noon), null, noon + dt), want, `${dt / 60000} min after, a next_noon not yet updated`);
      assert.equal(T.afterNoon(undefined, iso(noon + 12 * H), noon + dt), want, `${dt / 60000} min after, from next_midnight`);
    }
    assert.equal(T.afterNoon(iso(noon + 864e5), iso(noon), noon + 10 * 60000), true, "next_noon wins over next_midnight");
    for (const bad of [undefined, null, "", "soon", 7, iso(noon + 5 * 864e5)]) assert.equal(T.afterNoon(bad, bad, noon), null, String(bad));
    assert.equal(T.afterNoon(iso(noon), null, NaN), null);
  });
  test("noon and wet reach the context from the card: the sun entity, a forced noon, a forced phase; the puddles' level", () => {
    const now = Date.now(), sun = (dt) => ({ state: "above_horizon", attributes: { elevation: 50, rising: false, next_noon: new Date(now - dt + 864e5).toISOString(), next_midnight: new Date(now - dt + 12 * 36e5).toISOString() } });
    const at = (dt, pv, cfg = {}) => { const el = card({ sun: "sun.sun", ...cfg }, hass("sunny", { temperature: 20 }, sun(dt))); if (pv) { el.setPreview(pv); el.hass = el._hass; } return T.seasonCtx(el); };
    assert.equal(at(10 * 60000).noon, true, "ten minutes after solar noon");
    assert.equal(at(3 * 36e5).noon, false, "three hours after");
    assert.equal(at(3 * 36e5, { noon: true }).noon, true, "forced");
    assert.equal(at(10 * 60000, { noon: false }).noon, false, "forced off");
    assert.equal(at(10 * 60000, { phase: "afternoon" }).noon, null, "a forced phase without noon: unknown");
    assert.equal(at(10 * 60000, { elevation: 3 }).noon, null, "a forced elevation without noon: unknown");
    assert.equal(T.seasonCtx(card({ sun: "sun.none" }, hass("sunny", { temperature: 20 }))).noon, null, "no sun entity");
    assert.equal(at(0).wet, 0, "dry");
    assert.equal(at(0, { puddles: 3 }).wet, 3, "the puddles' level, here forced");
    assert.equal(at(0, { condition: "pouring" }).wet, 4, "a forced rain fills them");
    assert.equal(at(0, { puddles: 3 }, { puddles: false }).wet, 0, "puddles: false");
    assert.equal(T.seasonCtx({ _sc: {}, _date: () => new Date(), _overrides: () => { throw new Error("x"); } }).wet, 0, "never throws");
  });
  test("before any state: cloudy family, not dark", () => {
    const ctx = T.seasonCtx({ _date: () => new Date() });
    assert.equal(ctx.family, "cloudy");
    assert.equal(ctx.dark, false);
  });
});

describe("playSeasonal() exits early when nothing may play", () => {
  const owner = (cfg, d = new Date(2026, 10, 28)) => ({ _config: { breaks: true, play_minutes: 1, break_minutes: 3, seasons: X, ...cfg }, _date: () => d });
  test("no season, unknown id, no owner", async () => {
    assert.equal(await T.SHOW.play(undefined, owner({})), false);
    assert.equal(await T.SHOW.play("no-such-season", owner({})), false);
    assert.equal(await T.SHOW.play(undefined, { _config: null }), false);
    assert.equal(await T.SHOW.play(), false, "no live card");
    assert.equal(T.SHOW.run, null);
  });
  test("reduced motion or a hidden tab", async () => {
    const mm = window.matchMedia;
    window.matchMedia = () => ({ matches: true });
    try {
      assert.equal(await T.SHOW.play("craciun-ro", owner({})), false);
    } finally {
      window.matchMedia = mm;
    }
    document.hidden = true;
    try {
      assert.equal(await T.SHOW.play("craciun-ro", owner({})), false);
    } finally {
      document.hidden = false;
    }
    assert.equal(T.SHOW.run, null);
  });
  test("SHOW.reduced() reads prefers-reduced-motion", () => {
    const mm = window.matchMedia;
    let q;
    window.matchMedia = (s) => { q = s; return { matches: true }; };
    try {
      assert.equal(T.SHOW.reduced(), true);
      assert.equal(q, "(prefers-reduced-motion: reduce)");
    } finally {
      window.matchMedia = mm;
    }
    assert.equal(T.SHOW.reduced(), false);
  });
});

describe("an idle card reacts at once (SHOW.nudge)", () => {
  // A card that owns the schedule, with a look pending after the
  // pause; the clock and the timers are fake (nothing fires here).
  const sun = (elevation, rising) => ({ state: elevation < 0 ? "below_horizon" : "above_horizon", attributes: { elevation, rising } });
  const states = (cond, temp, s, date) => hass(cond, { temperature: temp }, s);
  function setup(t0 = new Date(2026, 10, 28, 12).getTime(), preview, rhythm = { breaks: true, break_minutes: 30 }) {
    mock.timers.enable({ apis: ["Date", "setTimeout"], now: t0 });
    T.DECOR.sync = () => {}; // no decorations here (snow would put caps up)
    const el = card({ ...only("snowman", "craciun-ro"), ...rhythm, ...(preview ? { preview } : {}) }, states("cloudy", 3, sun(30, false)));
    el._connected = true;
    T.SHOW.owner = () => el; // it owns the schedule (not in the live set; no snow: no decorations here)
    T.SHOW.stop();
    T.SHOW.seen = T.SHOW.due(el); // what the last look saw
    T.SHOW.last = 0;
    T.SHOW.arm(T.SHOW.idleMs(el._config)); // idle: the next look after the rest
    return el;
  }
  function done(el) {
    T.SHOW.run = null;
    T.SHOW.stop();
    T.SHOW.owner = OWNER; // the scheduler's own again
    T.DECOR.sync = SYNC;
    mock.timers.reset();
  }
  const due = () => T.SHOW.at - Date.now(), OWNER = T.SHOW.owner, SYNC = T.DECOR.sync;
  test("what is due changes (snow starts, the date moves into a holiday, a new phase for the show due): the look comes at the start delay", () => {
    for (const [preview, change] of [
      [null, (el) => { el.hass = states("snowy", -2, sun(30, false)); }], // the snowman becomes due
      [null, (el) => { el.setPreview({ date: "2026-12-21" }); }], // the date: Christmas's lead-up
      [{ date: "2026-12-24" }, (el) => { el.hass = states("cloudy", 3, sun(2, false)); }], // Christmas Eve, dusk: Santa
      [{ date: "2026-12-21" }, (el) => { el.setPreview({ date: "2026-12-22" }); }], // the next day of its story
    ]) {
      const el = setup(undefined, preview);
      try {
        assert.equal(due(), 30 * 60000, "the pause first");
        change(el);
        assert.equal(due(), T.SHOW.FIRST, String(change));
      } finally {
        done(el);
      }
    }
  });
  test("without breaks: an idle look after 3 minutes, brought forward by a change of what is due; no cool-down", () => {
    let el = setup(undefined, null, {});
    try {
      assert.equal(due(), 3 * 60000, "nothing due: the next look after 3 minutes");
      el.hass = states("rainy", 3, sun(28, false));
      assert.equal(due(), 3 * 60000, "a weather change that leaves what is due");
      T.SHOW.last = Date.now() - 20000; // a window ended 20 s ago
      el.hass = states("snowy", -2, sun(28, false));
      assert.equal(due(), T.SHOW.FIRST, "the snowman: at the start delay, no cool-down");
    } finally {
      done(el);
    }
    el = setup(undefined, null, { seasonal_run: 0.25, seasonal_pause: 30 });
    try {
      assert.equal(due(), 3 * 60000, "seasonal_run and seasonal_pause are not read");
    } finally {
      done(el);
    }
  });
  test("a weather change that leaves what is due, a window running, or within a minute of the last window: no earlier look than the rules allow", () => {
    for (const preview of [null, { date: "2026-12-21" }]) { // nothing due; Christmas's lead-up due
      const el = setup(undefined, preview);
      try {
        for (const [cond, temp] of [["rainy", 3], ["cloudy", 20], ["lightning-rainy", 30], ["fog", -5], ["cloudy", 3]]) {
          el.hass = states(cond, temp, sun(28, false)); // another family or band, the same show due
          assert.equal(due(), 30 * 60000, `${JSON.stringify(preview)} ${cond} ${temp}: the pause stays`);
        }
      } finally {
        done(el);
      }
    }
    let el = setup();
    try {
      T.SHOW.last = Date.now() - 20000; // a window ended 20 s ago
      el.hass = states("snowy", -2, sun(28, false));
      assert.equal(due(), 40000, "the cool-down: a minute after the last window");
    } finally {
      done(el);
    }
    el = setup();
    try {
      T.SHOW.run = { owner: el, kill() {} }; // a window is running
      el.hass = states("snowy", -2, sun(30, false));
      assert.equal(due(), 30 * 60000, "no second window, no new look");
    } finally {
      done(el);
    }
  });
  test("the effective date from sun.sun's next_midnight: a state update after solar midnight", () => {
    const t0 = new Date(2026, 11, 20, 23, 50).getTime(), next = (d) => new Date(2026, 11, d, 0, 5).toISOString();
    const el = setup(t0);
    try {
      el.hass = states("cloudy", 3, { ...sun(-30, false), attributes: { elevation: -30, rising: false, next_midnight: next(21) } });
      T.SHOW.seen = T.SHOW.due(el); // 20 Dec: nothing due
      T.SHOW.arm(T.SHOW.idleMs(el._config));
      mock.timers.tick(16 * 60000); // 00:06, past solar midnight
      assert.ok(due() > 60000);
      el.hass = states("cloudy", 3, { ...sun(-30, true), attributes: { elevation: -30, rising: true, next_midnight: next(22) } });
      assert.equal(due(), T.SHOW.FIRST, "21 Dec now: Christmas's lead-up soon");
    } finally {
      done(el);
    }
  });
});
