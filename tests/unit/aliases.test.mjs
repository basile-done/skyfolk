// The Romanian holidays' old ids (docs/DECISIONS.md, "A holiday's id is its
// own name plus its country's code"): 0.3.0 gave the 26 Romanian holidays
// the -ro form; the ids they shipped with before are read as their new ones
// wherever an id comes from outside (SHOW_ALIASES, core/80-seasons.js): the
// card's seasons: and shows.holidays, sf_preview and sf_season,
// seasonal_preview and playSeasonal, the loader and the visual editor (which
// shows such a config ticked and writes the new ids on Save). Also: no two
// shows share a name for people.
import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "./env.mjs";

const { SEASONS, SHOW_ALIASES, LOADER } = T;
const OLD = ["anul-nou", "armindeni", "boboteaza", "caloianul", "christmas", "cucii", "dragobete", "florii", "ignat", "junii-brasovului", "lazarelul", "martisor", "maslenita", "mos-nicolae", "opt-martie", "paparuda", "paste", "rusalii", "sambra-oilor", "sanziene", "sf-andrei", "sf-ilie", "sf-maria", "tanjaua", "unu-iunie", "ziua-nationala"];
const NEW = (id) => (id === "christmas" ? "craciun-ro" : `${id}-ro`);
const ids = (cfg) => SEASONS.filter((s) => T.seasonOn(s, cfg)).map((s) => s.id);
const P = (search, hash = "") => T.parseUrlPreview(search, hash);

describe("the table", () => {
  test("the 26 released Romanian ids, each to its -ro id (christmas to craciun-ro), and nothing else", () => {
    assert.deepEqual(Object.keys(SHOW_ALIASES).sort(), [...OLD].sort());
    for (const old of OLD) assert.equal(SHOW_ALIASES[old], NEW(old), old);
    assert.ok(Object.isFrozen(SHOW_ALIASES));
  });
  test("every new id is a Romanian holiday of this build; no show has an old id", () => {
    for (const old of OLD) {
      const s = SEASONS.find((x) => x.id === NEW(old));
      assert.ok(s, NEW(old));
      assert.deepEqual(s.cultures, ["romania"], NEW(old));
      assert.ok(!SEASONS.some((x) => x.id === old), `${old} is no show's own id`);
    }
    const romania = SEASONS.filter((s) => (s.cultures || []).includes("romania")).map((s) => s.id).sort();
    assert.ok(romania.every((id) => /-ro$/.test(id)), "every Romanian holiday has the -ro form");
    assert.deepEqual(romania.filter((id) => !OLD.map(NEW).includes(id)), [
      "aproszentek-ro", "boul-instrutat-ro", "buna-vestire-ro", "craciunul-batran-ro", "ezer-szekely-leany-napja-ro", "focul-lui-sumedru-ro", "husvet-ro",
      "iordanitul-ro", "ispas-ro", "jocul-ursilor-ro", "kronenfest-ro", "lasata-secului-ro", "maiblasen-ro", "melanca-ro",
      "mosoaiele-ro", "mucenici-ro", "nawrez-ro", "pesah-ro", "pitarai-ro", "plugarul-ro", "probejenia-ro",
      "purim-ro", "ramazan-bayram-ro", "sangeorz-ro", "santoader-ro", "targul-de-fete-ro", "targul-de-la-negreni-ro", "trifonul-viilor-ro",
      "udatoriul-ro", "udatul-ionilor-ro", "udatul-ro", "unu-mai-ro", "urzelnlauf-ro", "ziua-ursului-ro",
    ], "shows added since 0.3.0 never had an old id");
  });
  test("showId: an old id gives its new one, anything else as it is; showById finds the show", () => {
    for (const old of OLD) {
      assert.equal(T.showId(old), NEW(old));
      assert.equal(T.showById(old), T.showById(NEW(old)));
      assert.deepEqual(T.showIds(NEW(old)), [NEW(old), old], "its own id first");
    }
    for (const x of ["craciun-ro", "christmas-us", "snowman", "fireflies", "romania", "zz-none", "", null, undefined, 3]) assert.equal(T.showId(x), x);
    assert.equal(T.showById("christmas").name, "Crăciun");
    assert.equal(T.showById("christmas-us").id, "christmas-us", "another country's show is not an alias");
    assert.equal(T.showById("zz-none"), null);
    assert.deepEqual(T.showIds("snowman"), ["snowman"]);
  });
  test("a show may not take an old id", () => {
    assert.throws(() => T.makeSeason({ id: "paste", date: T.DATE.fixed(9, 9) }), /paste is the old id of paste-ro/);
  });
});

describe("seasons: and shows.holidays", () => {
  test("each old id switches its new show, in shows.holidays and in seasons:", () => {
    for (const old of OLD) {
      const s = T.season(NEW(old));
      assert.equal(T.seasonOn(s, { shows: { holidays: { [old]: false } } }), false, `${old}: off in shows.holidays`);
      assert.equal(T.seasonOn(s, { shows: { cultures: [], holidays: { [old]: true } } }), true, `${old}: on in shows.holidays`);
      assert.equal(T.seasonOn(s, { seasons: { [old]: false } }), false, `${old}: off in seasons:`);
      assert.equal(T.seasonOn(s, { shows: { cultures: [] }, seasons: { [old]: true } }), true, `${old}: on in seasons:`);
    }
  });
  test("the old and the new id together: one show, its own id wins, shows before seasons: as ever", () => {
    const on = (cfg) => T.seasonOn(T.season("craciun-ro"), cfg);
    assert.equal(on({ shows: { holidays: { christmas: false, "craciun-ro": true } } }), true);
    assert.equal(on({ shows: { holidays: { christmas: true, "craciun-ro": false } } }), false);
    assert.equal(on({ seasons: { christmas: true, "craciun-ro": false } }), false);
    assert.equal(on({ seasons: { christmas: false }, shows: { holidays: { christmas: true } } }), true, "shows.holidays before seasons:");
    const both = { shows: { cultures: [] }, seasons: { christmas: true, "craciun-ro": true, paste: true } };
    assert.deepEqual(ids(both).filter((id) => /-ro$/.test(id)), ["craciun-ro", "paste-ro"], "each show once");
    const el = card({ ...both, preview: { date: "2026-12-25" } });
    assert.deepEqual(T.dueBeats(el).map((b) => b.id), ["craciun-ro"], "Christmas Day: one show, not two taking turns");
  });
  test("an old id that is not a boolean in shows.holidays is passed over, as any id", () => {
    assert.equal(T.seasonOn(T.season("paste-ro"), { shows: { holidays: { paste: "no" } }, seasons: { paste: false } }), false);
  });
  test("the card takes a config that names old ids, and plays them as their shows", () => {
    const el = card({ shows: { cultures: [], holidays: { "mos-nicolae": true } }, preview: { date: "2026-12-06" } });
    assert.deepEqual(T.dueBeats(el).map((b) => b.id), ["mos-nicolae-ro"]);
  });
  test("an old id in seasons: belongs to shows.holidays for the settings versions", () => {
    const g = T.settingsGate({ seasons: { christmas: false, snowman: false } }, { ...T.SETTINGS, "shows.holidays": 2 });
    assert.deepEqual(g.config.seasons, { snowman: false });
    assert.deepEqual(g.reset, ["shows.holidays"]);
  });
});

describe("writing the choices (Save)", () => {
  test("canonical form: old ids become new ones, from seasons: and from shows.holidays", () => {
    assert.deepEqual(T.showsCanonical({ seasons: { christmas: false, snowman: false } }), { shows: { cultures: ["romania"], holidays: { "craciun-ro": false }, everyday: { snowman: false } }, seasons: null });
    assert.deepEqual(T.showsCanonical({ shows: { holidays: { paste: false, rusalii: false } } }), { shows: { cultures: ["romania"], holidays: { "paste-ro": false, "rusalii-ro": false } }, seasons: null });
    assert.deepEqual(T.showsCanonical({ shows: { cultures: [], holidays: { christmas: true, "craciun-ro": true } } }), { shows: { cultures: [], holidays: { "craciun-ro": true } }, seasons: null }, "both: one entry");
    assert.deepEqual(T.showsCanonical({ shows: { holidays: { christmas: false } } }).shows, { cultures: ["romania"], holidays: { "craciun-ro": false } });
    assert.deepEqual(T.showsCanonical({ shows: { holidays: { christmas: true } } }).shows, { cultures: ["romania"] }, "on as its group says: only the calendar (a 0.3.0 card's Romania)");
    for (const old of OLD) assert.deepEqual(T.showsCanonical({ shows: { holidays: { [old]: false } } }).shows, { cultures: ["romania"], holidays: { [NEW(old)]: false } }, old);
  });
  test("switching a show by its old id writes the new one", () => {
    assert.deepEqual(T.showsSet({ shows: { holidays: { paste: false } } }, { paste: true }), { shows: { cultures: ["romania"] } });
    assert.deepEqual(T.showsSet({}, { ignat: false }).shows, { cultures: ["romania"], holidays: { "ignat-ro": false } });
    assert.deepEqual(T.showsClear({ shows: { holidays: { ignat: false } } }), { shows: { cultures: ["romania"] } }, "a 0.3.0 card: its Romania written down");
    assert.deepEqual(T.showsFollow({ shows: { holidays: { ignat: false } } }, "serbia", null, true).shows, { cultures: ["romania", "serbia"], holidays: { "ignat-ro": false } });
  });
  test("the visual editor: an old id shows its holiday as switched, is not \"not in this version\", and Save writes the new id", async () => {
    const { pure: E } = await T.EDITOR.load();
    const cfg = { type: "custom:skyfolk-card", shows: { holidays: { rusalii: false } }, seasons: { christmas: false } };
    assert.deepEqual(E.unknowns(cfg), []);
    const rows = E.holidayRows(cfg, T.DAY.num(2026, 12, 1), "en-GB");
    for (const id of ["rusalii-ro", "craciun-ro"]) {
      const r = rows.find((x) => x.id === id);
      assert.equal(r.on, false, id);
      assert.equal(r.state, "excluded", id);
    }
    assert.equal(rows.filter((x) => x.id === "craciun-ro").length, 1);
    assert.equal(E.summary(cfg).text.includes("2 off"), true, E.summary(cfg).text);
    assert.deepEqual(E.canonical(cfg), { type: "custom:skyfolk-card", shows: { cultures: ["romania"], holidays: { "craciun-ro": false, "rusalii-ro": false } } });
    assert.deepEqual(E.CHANGE.toggle(cfg, "rusalii").shows, { cultures: ["romania"], holidays: { "craciun-ro": false } }, "a click on the row by its old id");
  });
});

describe("sf_preview, sf_season, seasonal_preview and playSeasonal", () => {
  test("each old id in sf_preview (query or hash) and sf_season names its new show", () => {
    for (const old of OLD) {
      for (const r of [P(`?sf_preview=${old}`), P("", `#sf_preview=${old}`), P(`?sf_season=${old}`)]) {
        assert.equal(r.season, NEW(old), old);
        assert.deepEqual(r.unknown, [], old);
      }
      const r = P(`?sf_preview=${old}:lead:1,snowy`);
      assert.equal(r.season, `${NEW(old)}:lead:1`);
      assert.equal(r.label, `${NEW(old)}:lead:1 · snowy`);
    }
    assert.equal(P("?sf_preview=CHRISTMAS:day:1").season, "craciun-ro:day:1", "any case, as every token");
  });
  test("unknown ids and parts are still ignored and said once", () => {
    assert.deepEqual(P("?sf_preview=christmass,snowy").unknown, ["christmass"]);
    assert.deepEqual(P("?sf_preview=christmas:noon").unknown, ["christmas:noon"]);
    assert.deepEqual(P("?sf_preview=christmas,craciun-ro").unknown, ["craciun-ro"], "two shows: the second is ignored, as ever");
    assert.equal(P("?sf_preview=christmas-us").season, "christmas-us");
  });
  test("seasonal_preview and playSeasonal's id: an old id plays its new show", () => {
    for (const old of OLD) {
      const el = card({ seasonal_preview: `${old}:day`, preview: { date: "2026-07-01" } });
      assert.equal(T.seasonFor(el).id, NEW(old), old);
      assert.equal(T.seasonFor(card({ preview: { date: "2026-07-01" } }), old).id, NEW(old));
    }
  });
});

describe("the loader", () => {
  let calls, real;
  beforeEach(() => { calls = []; real = LOADER.importer; LOADER.importer = (url) => { calls.push(url); return Promise.reject(new Error("offline")); }; });
  afterEach(() => { LOADER.importer = real; LOADER.state.delete("craciun-ro"); LOADER.state.delete("christmas"); });
  test("an old id loads the new show's file, kept under its new id", async () => {
    const s = T.season("craciun-ro"), loaded = s.loaded, warn = console.warn;
    s.loaded = false; // as on a page where its file is not here yet
    console.warn = () => {};
    try {
      assert.equal(await LOADER.load("christmas", Date.UTC(2026, 6, 1)), false);
    } finally {
      console.warn = warn;
      s.loaded = loaded;
    }
    assert.equal(calls.length, 1);
    assert.match(calls[0], /skyfolk(-dev)?-show-craciun-ro\.js(\?|$)/);
    assert.ok(LOADER.state.has("craciun-ro") && !LOADER.state.has("christmas"));
  });
});

describe("names for people", () => {
  test("no two shows share a name, so a card with several calendars never lists one twice", () => {
    const seen = new Map();
    for (const s of SEASONS) {
      assert.ok(typeof s.name === "string" && s.name, s.id);
      assert.ok(!seen.has(s.name), `${s.id} and ${seen.get(s.name)} are both "${s.name}"`);
      seen.set(s.name, s.id);
    }
  });
  test("Crăciun is called by its own name, so Christmas in the United States needs no brackets", () => {
    assert.equal(T.season("craciun-ro").name, "Crăciun");
    assert.equal(T.season("christmas-us").name, "Christmas");
  });
});
