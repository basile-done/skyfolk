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
  test("nothing said: the holidays of the default calendar (Romania, for good) and the everyday shows by their default", () => {
    assert.deepEqual([...T.DEFAULT_CULTURES], ["romania"]);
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
    assert.equal(on("rusalii", { shows: { holidays: { rusalii: false } } }), false);
    assert.equal(on("rusalii", { shows: { cultures: [], holidays: { rusalii: true } } }), true);
    assert.equal(on("rusalii", { seasons: { rusalii: false } }), false);
    assert.equal(on("rusalii", { seasons: { rusalii: false }, shows: { holidays: { rusalii: true } } }), true, "shows wins");
    assert.equal(on("rusalii", { seasons: { rusalii: "yes" }, shows: { cultures: [] } }), true, "seasons: anything but false is on");
    assert.equal(on("snowman", { shows: { everyday: { snowman: false } } }), false);
    assert.equal(on("snowman", { seasons: { snowman: false } }), false);
    assert.equal(on("snowman", { shows: { cultures: [] } }), true, "the calendars do not touch everyday shows");
    assert.equal(on("snowman", { shows: { holidays: { snowman: false } } }), true, "an everyday show is not a holiday");
    assert.equal(on("rusalii", { shows: { everyday: { rusalii: false } } }), true, "a holiday is not an everyday show");
  });
  test("a calendar preselects its nationwide holidays only; Romania's eight released regional ones stay preselected", () => {
    const mk = (id, cultures, region) => T.makeSeason({ id, date: T.DATE.fixed(9, 9), cultures, region });
    const nat = mk("zz-nat", ["portugal"], "nationwide"), reg = mk("zz-reg", ["portugal"], "Lisbon"), ro = mk("zz-ro", ["romania"], "Muntenia");
    assert.equal(T.seasonOn(nat, { shows: { cultures: ["portugal"] } }), true);
    assert.equal(T.seasonOn(reg, { shows: { cultures: ["portugal"] } }), false, "a regional holiday waits to be switched on");
    assert.equal(T.seasonOn(reg, { shows: { cultures: ["portugal"], holidays: { "zz-reg": true } } }), true);
    assert.equal(T.seasonOn(ro, {}), false, "a regional Romanian holiday added later waits to be switched on too");
    assert.equal(T.seasonOn(ro, { shows: { holidays: { "zz-ro": true } } }), true);
    assert.deepEqual([...T.ROMANIA_REGIONAL_ON].sort(), ["caloianul", "cucii", "junii-brasovului", "lazarelul", "maslenita", "paparuda", "sambra-oilor", "tanjaua"], "the eight released ones, by id");
    assert.ok(Object.isFrozen(T.ROMANIA_REGIONAL_ON));
    for (const id of T.ROMANIA_REGIONAL_ON) {
      const s = T.season(id);
      assert.ok(s && !s.region.includes("nationwide"), `${id}: a released regional Romanian holiday`);
      assert.equal(T.seasonOn(s, {}), true, `${id}: stays preselected, so no dashboard changes`);
    }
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
      [{ shows: { holidays: { rusalii: "no" } } }, /'shows.holidays' must map show ids to true or false/],
      [{ shows: { everyday: [] } }, /'shows.everyday' must map/],
    ]) assert.throws(() => set(cfg), msg, JSON.stringify(cfg));
    assert.doesNotThrow(() => set({ shows: { cultures: [], holidays: { christmas: true }, everyday: { snowman: false } } }));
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
    el.setConfig({ shows: { holidays: { rusalii: false } } });
    assert.notEqual(el._seasonKey, k);
  });
});
