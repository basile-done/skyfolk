// Which shows are on (docs/DECISIONS.md, "Choosing shows"): the card's
// `shows:` (cultures, holidays, everyday) and the older `seasons:`, read by
// one function (seasonOn) that the scheduler, the loader and the
// visual editor share; the calendars each holiday names (a calendar fact);
// the shape check of `shows` in setConfig; the one table of defaults.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "./env.mjs";

const { SEASONS, CULTURES } = T;
const HOLIDAYS = SEASONS.filter((s) => !T.isEveryday(s)).map((s) => s.id);
const EVERYDAY = SEASONS.filter((s) => T.isEveryday(s)).map((s) => s.id);
// The ids of the shows on for a card config (as the scheduler sees them: none with seasonal: false).
const showsOn = (cfg) => (cfg.seasonal === false ? [] : SEASONS.filter((s) => T.seasonOn(s, cfg)).map((s) => s.id));

describe("which shows are on (seasonOn)", () => {
  test("nothing said: the holidays of the home's calendar (the test home is in Romania) and the everyday shows by their default", () => {
    assert.deepEqual(T.defaultCultures(), ["romania"]);
    const romania = SEASONS.filter((s) => (s.cultures || []).includes("romania")).map((s) => s.id);
    assert.ok(romania.length && romania.length <= HOLIDAYS.length);
    assert.deepEqual(showsOn({}).sort(), [...romania, ...EVERYDAY.filter((id) => T.season(id).defaultOn)].sort(), "only the default calendar's holidays");
    assert.deepEqual(showsOn({ seasonal: false }), [], "seasonal: false switches every show off");
  });
  test("every holiday names its calendars, the everyday shows none", () => {
    for (const s of SEASONS) {
      if (T.isEveryday(s)) assert.equal(s.cultures, undefined, s.id);
      else assert.ok(Array.isArray(s.cultures) && s.cultures.every((c) => c in CULTURES), s.id);
    }
    for (const f of T.SHOW_FACTS) assert.equal(!!f.cultures, !f.weather, `${f.id}: cultures is a calendar fact of each holiday`);
  });
  test("the cultures in force: shows.cultures when given (an empty list: none), else the default", () => {
    assert.deepEqual(showsOn({ shows: { cultures: [] } }), EVERYDAY.filter((id) => T.season(id).defaultOn));
    assert.deepEqual(showsOn({ shows: { cultures: ["elsewhere"] } }), EVERYDAY.filter((id) => T.season(id).defaultOn));
    assert.deepEqual(showsOn({ shows: { cultures: ["romania"] } }).sort(), showsOn({}).sort());
    assert.deepEqual(showsOn({ shows: { cultures: null } }).sort(), showsOn({}).sort(), "cultures: (empty in YAML) is the default");
  });
  test("shows.holidays and shows.everyday first, then the old seasons:, then the preselection", () => {
    const on = (id, cfg) => T.seasonOn(T.season(id), cfg);
    assert.equal(on("rusalii-ro", { shows: { holidays: { "rusalii-ro": false } } }), false);
    assert.equal(on("rusalii-ro", { shows: { cultures: [], holidays: { "rusalii-ro": true } } }), true);
    assert.equal(on("rusalii-ro", { seasons: { "rusalii-ro": false } }), false);
    assert.equal(on("rusalii-ro", { seasons: { "rusalii-ro": false }, shows: { holidays: { "rusalii-ro": true } } }), true, "shows wins");
    assert.equal(on("rusalii-ro", { seasons: { "rusalii-ro": "yes" }, shows: { cultures: [] } }), true, "seasons: anything but false is on");
    assert.equal(on("snowman", { shows: { everyday: { snowman: false } } }), false);
    assert.equal(on("snowman", { seasons: { snowman: false } }), false);
    assert.equal(on("snowman", { shows: { cultures: [] } }), true, "the calendars do not touch everyday shows");
    assert.equal(on("snowman", { shows: { holidays: { snowman: false } } }), true, "an everyday show is not a holiday");
    assert.equal(on("rusalii-ro", { shows: { everyday: { "rusalii-ro": false } } }), true, "a holiday is not an everyday show");
  });
  test("Portugal: following the country plays its regional holidays too; its national half alone does not", () => {
    const reg = T.season("sao-joao-pt"), nat = T.season("reis-pt");
    assert.equal(T.holidayKind(reg), "regional");
    assert.equal(T.holidayKind(nat), "national");
    assert.equal(T.seasonOn(reg, { shows: { cultures: ["portugal"] } }), true, "the whole country");
    assert.equal(T.seasonOn(reg, { shows: { cultures: ["portugal/national"] } }), false, "its national half");
    assert.equal(T.seasonOn(reg, { shows: { cultures: ["portugal/regional"] } }), true, "its regional half");
    assert.equal(T.seasonOn(nat, { shows: { cultures: ["portugal/regional"] } }), false);
    assert.equal(T.seasonOn(reg, { shows: { cultures: ["portugal"], holidays: { "sao-joao-pt": false } } }), false, "unticked by hand");
    assert.equal(T.seasonOn(reg, {}), false, "not followed: a card without shows follows Romania");
  });
  test("a holiday that names no culture follows its defaultOn", () => {
    const s = T.makeSeason({ id: "zz-nocult", date: T.DATE.fixed(9, 9), defaultOn: false });
    assert.equal(T.seasonOn(s, {}), false);
    assert.equal(T.seasonOn({ ...s, defaultOn: true }, { shows: { cultures: [] } }), true);
  });
  test("a culture must be known to the core, and only a holiday has one", () => {
    assert.throws(() => T.factsOf(T.makeSeason({ id: "zz-c", date: T.DATE.fixed(9, 9), cultures: ["atlantis"] })), /unknown culture atlantis/);
    assert.throws(() => T.makeSeason({ id: "zz-c", weather: { family: "rain" }, cultures: ["romania"] }), /everyday show belongs to no culture/);
    assert.throws(() => T.makeSeason({ id: "zz-c", date: T.DATE.fixed(9, 9), cultures: "romania" }), /cultures: a list/);
  });
  test("a holiday that names cultures may not set defaultOn: false (it would be ignored)", () => {
    assert.throws(() => T.makeSeason({ id: "zz-c", date: T.DATE.fixed(9, 9), cultures: ["romania"], defaultOn: false }), /zz-c: a holiday that names cultures .* defaultOn: false would be ignored/);
    assert.equal(T.makeSeason({ id: "zz-c", date: T.DATE.fixed(9, 9), cultures: ["romania"], defaultOn: true }).defaultOn, true);
  });
});

describe("setConfig and shows", () => {
  test("a malformed shows is refused with a clear error; a good one is taken", () => {
    const set = (cfg) => new T.SkyfolkCard().setConfig(cfg);
    for (const [cfg, msg] of [
      [{ shows: "romania" }, /'shows' must be a map/],
      [{ shows: ["romania"] }, /'shows' must be a map/],
      [{ shows: { cultures: "romania" } }, /'shows.cultures' must be a list/],
      [{ shows: { cultures: [1] } }, /'shows.cultures' must be a list/],
      [{ shows: { holidays: { "rusalii-ro": "no" } } }, /'shows.holidays' must map show ids to true or false/],
      [{ shows: { everyday: [] } }, /'shows.everyday' must map/],
    ]) assert.throws(() => set(cfg), msg, JSON.stringify(cfg));
    assert.doesNotThrow(() => set({ shows: { cultures: [], holidays: { "craciun-ro": true }, everyday: { snowman: false } } }));
    assert.doesNotThrow(() => set({ shows: {} }));
  });
  test("the defaults are one table, the one setConfig fills in", () => {
    const el = new T.SkyfolkCard();
    el.setConfig({});
    assert.deepEqual(el._config, { ...T.CONFIG_DEFAULTS });
  });
  test("a change of shows re-arms the scheduler like a change of seasons", () => {
    const el = new T.SkyfolkCard();
    el.setConfig({});
    const k = el._seasonKey;
    el.setConfig({ shows: { holidays: { "rusalii-ro": false } } });
    assert.notEqual(el._seasonKey, k);
  });
});

// The selection model (docs/DECISIONS.md, "Choosing shows"): groups of
// two per country, `<calendar>`, `<calendar>/national`, `<calendar>/regional`;
// national or regional is one fact per holiday (holidayKind, from region).
describe("groups: a country is its national and its regional holidays", () => {
  const on = (id, cfg) => T.seasonOn(T.season(id), cfg);
  const ROMANIA = SEASONS.filter((s) => (s.cultures || []).includes("romania"));
  const NATIONAL = ROMANIA.filter((s) => T.holidayKind(s) === "national").map((s) => s.id);
  const REGIONAL = ROMANIA.filter((s) => T.holidayKind(s) === "regional").map((s) => s.id);
  test("national or regional is read from region; every holiday is one of them, an everyday show neither", () => {
    assert.equal(T.holidayKind(T.season("paste-ro")), "national");
    assert.equal(T.holidayKind(T.season("cucii-ro")), "regional");
    assert.equal(T.holidayKind(T.season("snowman")), null);
    for (const s of SEASONS) assert.ok(T.isEveryday(s) ? T.holidayKind(s) === null : ["national", "regional"].includes(T.holidayKind(s)), s.id);
    assert.ok(NATIONAL.length && REGIONAL.length);
  });
  test("romania (and no shows.cultures) follows the whole country, regional holidays included, as before", () => {
    for (const cfg of [{}, { shows: { cultures: ["romania"] } }, { shows: { cultures: ["romania/national", "romania/regional"] } }]) {
      for (const id of [...NATIONAL, ...REGIONAL]) assert.equal(on(id, cfg), true, `${id} ${JSON.stringify(cfg)}`);
    }
  });
  test("one half follows only its kind", () => {
    for (const id of NATIONAL) { assert.equal(on(id, { shows: { cultures: ["romania/national"] } }), true, id); assert.equal(on(id, { shows: { cultures: ["romania/regional"] } }), false, id); }
    for (const id of REGIONAL) { assert.equal(on(id, { shows: { cultures: ["romania/regional"] } }), true, id); assert.equal(on(id, { shows: { cultures: ["romania/national"] } }), false, id); }
  });
  test("a holiday in two calendars is on when a followed group of either contains it", () => {
    for (const c of [["germany"], ["netherlands"], ["netherlands/national"], ["germany/national", "france"]]) assert.equal(on("martinstag-de", { shows: { cultures: c } }), true, c.join());
    assert.equal(on("martinstag-de", { shows: { cultures: ["germany/regional", "netherlands/regional"] } }), false);
  });
  test("an entry that is not a group, or a calendar this build does not know, contains nothing", () => {
    for (const c of ["Romania", "romania/", "romania/all", "romania/national/x", " romania", "atlantis"]) assert.equal(on("paste-ro", { shows: { cultures: [c] } }), false, c);
    assert.deepEqual(T.parseGroup("serbia/regional"), { calendar: "serbia", halves: ["regional"] });
    assert.deepEqual(T.parseGroup("serbia"), { calendar: "serbia", halves: ["national", "regional"] });
    assert.equal(T.parseGroup("Serbia"), null);
    assert.equal(T.parseGroup(5), null);
  });
  test("cultures: [] follows nothing; the everyday shows still play", () => {
    const cfg = { shows: { cultures: [] } };
    assert.deepEqual(SEASONS.filter((s) => T.seasonOn(s, cfg)).map((s) => s.id).sort(), EVERYDAY.filter((id) => T.season(id).defaultOn).sort());
  });
  test("the order: shows.holidays, then the old seasons:, then a followed group, else off", () => {
    assert.equal(on("cucii-ro", { shows: { cultures: ["romania/national"], holidays: { "cucii-ro": true } } }), true, "a hand tick outside the groups");
    assert.equal(on("paste-ro", { shows: { holidays: { "paste-ro": false } } }), false, "a hand untick in a followed group");
    assert.equal(on("paques-fr", { shows: { holidays: { "paques-fr": true } } }), true, "a holiday of any country on its own");
    assert.equal(on("paques-fr", { seasons: { "paques-fr": true } }), true, "the old seasons: reads as single ticks");
    assert.equal(on("paste-ro", { seasons: { "paste-ro": false }, shows: { holidays: { "paste-ro": true } } }), true, "shows.holidays first");
    assert.equal(on("bozic-rs", {}), false, "no followed group: off");
  });
});

// Section 3 of the plan: what a later release's holiday does, simulated with
// a holiday made here (it is not in SEASONS, so only seasonOn sees it).
describe("a holiday a later release adds", () => {
  const nat = T.makeSeason({ id: "zz-new-national", date: T.DATE.fixed(9, 9), cultures: ["romania"], region: "nationwide", since: "9.9.9" });
  const reg = T.makeSeason({ id: "zz-new-regional", date: T.DATE.fixed(9, 9), cultures: ["romania"], region: "Maramureș", since: "9.9.9" });
  const evd = T.makeSeason({ id: "zz-new-everyday", weather: { family: "rain" }, since: "9.9.9" });
  const sees = (s, cultures) => T.seasonOn(s, { shows: { cultures } });
  test("following the whole country: on by itself, national or regional", () => {
    assert.equal(sees(nat, ["romania"]), true);
    assert.equal(sees(reg, ["romania"]), true);
    assert.equal(T.seasonOn(reg, {}), true, "no shows.cultures is the whole of Romania");
  });
  test("following one half: the other kind is off", () => {
    assert.equal(sees(reg, ["romania/national"]), false);
    assert.equal(sees(nat, ["romania/regional"]), false);
    assert.equal(sees(nat, ["romania/national"]), true);
    assert.equal(sees(reg, ["romania/regional"]), true);
  });
  test("a country not followed: off; an everyday show: on whatever is followed", () => {
    assert.equal(sees(nat, ["serbia"]), false);
    assert.equal(sees(nat, []), false);
    for (const c of [[], ["serbia"], ["romania/regional"]]) assert.equal(sees(evd, c), true);
  });
  test("a holiday unticked or ticked by hand stays as the user left it", () => {
    assert.equal(T.seasonOn(nat, { shows: { holidays: { "zz-new-national": false } } }), false);
    assert.equal(T.seasonOn(reg, { shows: { cultures: ["romania/national"], holidays: { "zz-new-regional": true } } }), true);
  });
  test("since: a release, carried in the facts; New in <release> while that release is installed", () => {
    assert.equal(T.factsOf(nat).since, "9.9.9");
    assert.equal(T.newIn(nat, "9.9.9"), "9.9.9");
    assert.equal(T.newIn(nat, "9.9.9-beta.2"), "9.9.9", "a pre-release counts as its release");
    assert.equal(T.newIn(nat, "9.9.10"), null);
    assert.equal(T.newIn(T.makeSeason({ id: "zz-x", date: T.DATE.fixed(9, 9) })), null, "no since: never new");
    assert.throws(() => T.makeSeason({ id: "zz-x", date: T.DATE.fixed(9, 9), since: "0.2" }), /since: the release/);
    assert.throws(() => T.makeSeason({ id: "zz-x", date: T.DATE.fixed(9, 9), since: "0.2.8-beta.1" }), /since: the release/);
  });
  test("every show of the build names the release it first shipped in, none after the next release, none a release that was never published", () => {
    const rel = (v) => v.split(".").map(Number), le = (a, b) => { const x = rel(a), y = rel(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i]; return true; };
    // Versions that were never published (no tag, no CHANGELOG section): a
    // show cannot first ship in one. The next release is the version after
    // the installed one (VERSION), skipping these.
    const NEVER_RELEASED = ["0.2.7"];
    const next = (v) => {
      const [a, b, c] = rel(T.releaseOf(v));
      let n = c + 1;
      while (NEVER_RELEASED.includes(`${a}.${b}.${n}`)) n++;
      return `${a}.${b}.${n}`;
    };
    assert.equal(next("0.2.6"), "0.2.8");
    assert.equal(next("0.2.8-beta.1"), "0.2.9");
    const top = next(T.VERSION);
    for (const f of T.SHOW_FACTS) {
      assert.match(String(f.since), T.RELEASE_RE, f.id);
      assert.ok(le("0.1.0", f.since), f.id);
      assert.ok(le(f.since, top), `${f.id}: since ${f.since} is after the next release, ${top}`);
      assert.ok(!NEVER_RELEASED.includes(f.since), `${f.id}: since ${f.since} was never released`);
    }
    assert.equal(T.season("noel-fr").since, "0.2.8", "the Christmas, New Year and Easter shows first ship in 0.2.8");
    assert.equal(T.season("craciun-ro").since, "0.1.0");
    assert.equal(T.season("fireflies").since, "0.2.1");
    assert.equal(T.season("cucii-ro").since, "0.2.2");
    assert.equal(T.season("bozic-rs").since, "0.2.6");
  });
});

// The smallest stable `shows` the editor writes (showsCanonical) and the
// core's changes (showsFollow, showsSet, showsClear): plan sections 4 and 8.
describe("writing the choices", () => {
  const W = (cfg) => T.withShows(cfg);
  test("defaults are left out; the #35 use case", () => {
    assert.deepEqual(W({}), {});
    assert.deepEqual(W({ shows: { cultures: ["romania"] } }), { shows: { cultures: ["romania"] } }, "a calendar choice is written, the home's own too");
    assert.deepEqual(W({ shows: { cultures: ["romania/regional", "romania/national"] } }), { shows: { cultures: ["romania"] } }, "both halves are the whole country");
    assert.deepEqual(W({ shows: { cultures: [] } }), { shows: { cultures: [] } }, "none is written");
    let c = T.showsSet({ type: "custom:skyfolk-card" }, { "paste-ro": false });
    c = T.showsSet(c, { "paques-fr": true });
    c = T.showsSet(c, { "bozic-rs": true });
    assert.deepEqual(c, { type: "custom:skyfolk-card", shows: { cultures: ["romania"], holidays: { "bozic-rs": true, "paques-fr": true, "paste-ro": false } } }, "a hand switch writes the home's calendar down with it");
    assert.deepEqual(Object.keys(c.shows.holidays), ["bozic-rs", "paques-fr", "paste-ro"], "sorted");
  });
  test("holidays holds false only inside a followed group and true only outside; equal values go", () => {
    assert.deepEqual(W({ shows: { holidays: { "paste-ro": true, "cucii-ro": false, "bozic-rs": false, "paques-fr": true } } }), { shows: { cultures: ["romania"], holidays: { "cucii-ro": false, "paques-fr": true } } }, "holiday entries without cultures: a 0.3.0 card, Romania");
    assert.deepEqual(W({ shows: { everyday: { snowman: true, fireflies: false } } }), { shows: { cultures: ["romania"], everyday: { fireflies: false } } }, "everyday entries without cultures: a 0.3.0 card too, Romania");
    assert.deepEqual(W({ shows: { holidays: {}, everyday: {} } }), {}, "empty maps removed");
  });
  test("cultures in a fixed order, each calendar once, groups first, other entries kept after them", () => {
    assert.deepEqual(W({ shows: { cultures: ["usa", "serbia/regional", "france", "romania/national", "serbia/national", "atlantis", "Old", "usa"] } }).shows.cultures, ["romania/national", "france", "serbia", "usa", "atlantis", "Old"]);
  });
  test("ids and keys this version does not know are kept", () => {
    const w = W({ shows: { holidays: { "zz-later": true, snowman: false }, everyday: { "zz-moment": true, "paste-ro": false }, later: 1 }, seasons: { "zz-old": false, "rusalii-ro": false } });
    assert.deepEqual(w, { shows: { cultures: ["romania"], holidays: { "rusalii-ro": false, snowman: false, "zz-later": true }, everyday: { "paste-ro": false, "zz-moment": true }, later: 1 }, seasons: { "zz-old": false } });
  });
  test("the old seasons: moves into shows; a malformed shows part is left as it is", () => {
    assert.deepEqual(W({ seasons: { snowman: false, "rusalii-ro": false, "bozic-rs": true } }), { shows: { cultures: ["romania"], holidays: { "bozic-rs": true, "rusalii-ro": false }, everyday: { snowman: false } } });
    for (const bad of [{ shows: "x" }, { shows: { cultures: "romania" } }, { seasons: ["x"] }]) assert.deepEqual(W(bad), bad);
    assert.deepEqual(T.showsFollow({ shows: "x" }, "serbia", null, true), { shows: "x" });
  });
  test("switching groups: both halves on when a country is added, each off on its own, both off removes it", () => {
    let c = T.showsFollow({}, "serbia", null, true);
    assert.deepEqual(c.shows.cultures, ["romania", "serbia"]);
    c = T.showsFollow(c, "serbia", "regional", false);
    assert.deepEqual(c.shows.cultures, ["romania", "serbia/national"]);
    c = T.showsFollow(c, "serbia", "national", false);
    assert.deepEqual(c, { shows: { cultures: ["romania"] } }, "Serbia gone, the calendars still written down");
    c = T.showsFollow({}, "romania", "regional", false);
    assert.deepEqual(c, { shows: { cultures: ["romania/national"] } });
    c = T.showsFollow(c, "romania", "national", false);
    assert.deepEqual(c, { shows: { cultures: [] } });
    assert.equal(T.showsFollow(c, "Romania", null, true), c, "not a calendar id: nothing changes");
  });
  test("unticks are dropped when their country stops being followed; following it again starts clean", () => {
    let c = T.showsSet({}, { "paste-ro": false, "cucii-ro": false });
    c = T.showsFollow(c, "romania", "regional", false);
    assert.deepEqual(c.shows, { cultures: ["romania/national"], holidays: { "paste-ro": false } }, "the regional untick has nothing left to exclude");
    c = T.showsFollow(c, "romania", null, false);
    assert.deepEqual(c.shows, { cultures: [] });
    c = T.showsFollow(c, "romania", null, true);
    assert.deepEqual(c, { shows: { cultures: ["romania"] } });
    assert.equal(T.seasonOn(T.season("paste-ro"), c), true);
  });
  test("a hand tick is absorbed when its group is switched on, and goes off with the group", () => {
    let c = T.showsSet({}, { "bozic-rs": true });
    assert.deepEqual(c.shows, { cultures: ["romania"], holidays: { "bozic-rs": true } });
    c = T.showsFollow(c, "serbia", null, true);
    assert.deepEqual(c.shows, { cultures: ["romania", "serbia"] }, "a grey tick like the rest");
    c = T.showsFollow(c, "serbia", null, false);
    assert.deepEqual(c, { shows: { cultures: ["romania"] } });
    assert.equal(T.seasonOn(T.season("bozic-rs"), c), false);
  });
  test("a holiday in two followed calendars, unticked: one entry, off", () => {
    const c = T.showsSet({ shows: { cultures: ["germany", "netherlands"] } }, { "martinstag-de": false });
    assert.deepEqual(c.shows, { cultures: ["germany", "netherlands"], holidays: { "martinstag-de": false } });
    assert.deepEqual(T.showsFollow(c, "germany", null, false).shows, { cultures: ["netherlands"], holidays: { "martinstag-de": false } }, "still in a followed group");
  });
  test("Clear my changes: every holiday as its groups say; the everyday switches stay", () => {
    const c = T.showsClear({ shows: { cultures: ["serbia"], holidays: { "bozic-rs": false, "paste-ro": true, "zz-later": true }, everyday: { snowman: false } }, seasons: { "rusalii-ro": true } });
    assert.deepEqual(c, { shows: { cultures: ["serbia"], holidays: { "zz-later": true }, everyday: { snowman: false } } });
  });
  test("the same choices always give the same text", () => {
    const a = T.showsSet(T.showsFollow({ shows: { cultures: ["usa", "france"] } }, "serbia", "national", true), { "paques-fr": false, "cucii-ro": true });
    const b = T.showsSet(T.showsFollow({ shows: { cultures: ["france", "usa"], holidays: { "cucii-ro": true } } }, "serbia", "national", true), { "paques-fr": false });
    assert.equal(JSON.stringify(a), JSON.stringify(b));
    assert.equal(JSON.stringify(T.withShows(a)), JSON.stringify(a), "canonical twice is canonical once");
  });
});

// Plan section 4, "Versions": one version per setting, all 1 today; a stored
// value counts only when its recorded version equals the installed one.
describe("settings versions", () => {
  const bumped = (o) => ({ ...T.SETTINGS, ...o });
  test("every setting is at version 1 but the sky's three strengths (whole percents since 0.2.8); the three parts of shows are three settings", () => {
    const TWO = ["band_strength", "intensity", "phase_strength"];
    for (const [k, v] of Object.entries(T.SETTINGS)) assert.equal(v, TWO.includes(k) ? 2 : 1, k);
    for (const p of ["cultures", "holidays", "everyday"]) assert.ok(`shows.${p}` in T.SETTINGS);
    for (const k of ["entity", "sun", "intensity", "feels_like", "band_strength", "phase_strength", "bands", "seasonal", "breaks", "play_minutes", "break_minutes", "puddles"]) assert.ok(k in T.SETTINGS, k);
    for (const k of Object.keys(T.CONFIG_DEFAULTS)) assert.ok(k in T.SETTINGS, `${k} has a version`);
  });
  test("nothing is reset at version 1, and nothing is written", () => {
    const cfg = { breaks: true, play_minutes: 2, shows: { cultures: ["serbia"], holidays: { "paste-ro": true } }, seasons: { snowman: false } };
    assert.deepEqual(T.settingsGate(cfg), { config: cfg, reset: [] });
    assert.equal(T.versionsFor(cfg), null);
  });
  test("a bump resets that setting only: its stored value has no effect, the default applies", () => {
    const table = bumped({ breaks: 2 }), cfg = { breaks: true, play_minutes: 5, feels_like: false };
    const g = T.settingsGate(cfg, table);
    assert.deepEqual(g.reset, ["breaks"]);
    assert.deepEqual(g.config, { play_minutes: 5, feels_like: false });
    const c = T.cardSettings(cfg, table);
    assert.equal(c.breaks, false, "the new version's default");
    assert.equal(c.play_minutes, 5);
    assert.equal(T.SHOW.runMs(c), 60000, "continuous play again");
  });
  test("a value chosen under the installed version counts; older or newer (a downgrade) does not", () => {
    const table = bumped({ breaks: 2 });
    assert.deepEqual(T.settingsGate({ breaks: true, versions: { breaks: 2 } }, table).reset, []);
    assert.equal(T.cardSettings({ breaks: true, versions: { breaks: 2 } }, table).breaks, true);
    assert.deepEqual(T.settingsGate({ breaks: true, versions: { breaks: 3 } }, table).reset, ["breaks"]);
    assert.deepEqual(T.settingsGate({ breaks: true, versions: { breaks: 2 } }).reset, ["breaks"], "a downgrade to version 1");
    for (const v of [0, 1.5, "2", null]) assert.deepEqual(T.settingsGate({ breaks: true, versions: { breaks: v } }, table).reset, ["breaks"], String(v));
    assert.deepEqual(T.settingsGate({ breaks: true, versions: "x" }).reset, [], "versions that is not a map: no entries");
  });
  test("the three parts of shows reset one by one, and the old seasons: goes with its part", () => {
    const cfg = { shows: { cultures: ["serbia"], holidays: { "paste-ro": false }, everyday: { snowman: false } }, seasons: { "rusalii-ro": false, fireflies: false, "zz-later": true } };
    let g = T.settingsGate(cfg, bumped({ "shows.holidays": 2 }));
    assert.deepEqual(g.reset, ["shows.holidays"]);
    assert.deepEqual(g.config.shows, { cultures: ["serbia"], everyday: { snowman: false } });
    assert.deepEqual(g.config.seasons, { fireflies: false }, "seasons: was written under version 1 of both parts");
    g = T.settingsGate(cfg, bumped({ "shows.cultures": 2 }));
    assert.deepEqual(g.reset, ["shows.cultures"]);
    assert.deepEqual(g.config.shows, { holidays: { "paste-ro": false }, everyday: { snowman: false } });
    const played = T.cardSettings(cfg, bumped({ "shows.cultures": 2 }));
    assert.equal(T.seasonOn(T.season("craciun-ro"), played), true, "the default calendar again");
    assert.equal(T.seasonOn(T.season("paste-ro"), played), false, "the hand untick is another setting and stays");
    g = T.settingsGate(cfg, bumped({ "shows.everyday": 2 }));
    assert.deepEqual(g.reset, ["shows.everyday"]);
    assert.deepEqual(g.config.seasons, { "rusalii-ro": false, "zz-later": true });
  });
  test("the versions map: only settings above version 1 that are stored, sorted", () => {
    const table = bumped({ breaks: 2, "shows.holidays": 3, bands: 2 });
    assert.deepEqual(T.versionsFor({ breaks: true, shows: { holidays: { "paste-ro": false } }, feels_like: false }, table), { breaks: 2, "shows.holidays": 3 });
    assert.equal(T.versionsFor({ feels_like: false }, table), null);
    assert.deepEqual(T.versionsFor({ phase_strength: 60, intensity: 80, feels_like: false }), { intensity: 2, phase_strength: 2 }, "the sky's strengths, version 2");
  });
  test("the card plays by the gated settings (setConfig)", () => {
    const el = new T.SkyfolkCard();
    el.setConfig({ breaks: true, versions: { breaks: 2 } });
    assert.equal(el._config.breaks, false, "recorded under version 2, installed 1: the default");
    el.setConfig({ breaks: true, versions: { breaks: 1 } });
    assert.equal(el._config.breaks, true);
  });
});
