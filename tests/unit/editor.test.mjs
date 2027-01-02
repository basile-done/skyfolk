// The visual editor (dev/EDITOR.md): the shell in the core and how it finds
// and loads skyfolk-editor.js; the preview picked in the editor; the editor's
// pure functions, loaded through the shell's own loader with the real core:
// the canonical YAML (round trip, minimal, stable), the changes, the label,
// the rows; the build of the editor file; scans of src/editor/ for storage,
// requests and hard-coded colours.
import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { T, setHome } from "./env.mjs";
import { buildFiles, EDITOR_FILE, EDITOR_SRC, EDITOR_WARN_KB, ROOT } from "../../dev/build.mjs";

const { EDITOR, editorUrl, SEASONS, DAY, CULTURES } = T;
const WANT = T.VERSION + T.names.stamp;
const api = await EDITOR.load();
const P = api.pure;
const { canonical, CHANGE, summary } = P;
const HOLIDAYS = SEASONS.filter((s) => !T.isEveryday(s)).map((s) => s.id);
// The holidays of the default calendar (Romania), preselected on a card that names none.
const ROMANIA = SEASONS.filter((s) => (s.cultures || []).includes("romania")).map((s) => s.id);
const EVERYDAY = SEASONS.filter((s) => T.isEveryday(s)).map((s) => s.id);
const EVERYDAY_TEXT = EVERYDAY.length === 1 ? "1 everyday show" : `${EVERYDAY.length} everyday shows`;
const text = (c) => JSON.stringify(c);
// What the card does with a configuration: the shows on, and every other
// effective option (setConfig).
function behaviour(cfg) {
  const el = new T.SkyfolkCard();
  el.setConfig(cfg);
  const { shows, seasons, ...rest } = el._config;
  if (!rest.entity) delete rest.entity; // empty: the first weather entity, as when it is not there
  return { on: el._config.seasonal === false ? [] : SEASONS.filter((s) => T.seasonOn(s, el._config)).map((s) => s.id).sort(), all: SEASONS.filter((s) => T.seasonOn(s, el._config)).map((s) => s.id).sort(), rest };
}

describe("the card's editor and the picker", () => {
  let calls, real;
  beforeEach(() => { calls = []; real = EDITOR.importer; });
  afterEach(() => { EDITOR.importer = real; EDITOR.p = null; });
  test("getConfigElement() returns the shell at once, without importing anything; the alias inherits it", () => {
    EDITOR.importer = (url) => { calls.push(url); return Promise.reject(new Error("no")); };
    const el = T.SkyfolkCard.getConfigElement();
    assert.equal(el.localName, T.names.editorTag);
    assert.equal(T.SkyfolkLegacyAlias.getConfigElement().localName, "skyfolk-card-editor");
    assert.equal(calls.length, 0);
    assert.equal(customElements.get("skyfolk-card-editor"), T.SkyfolkEditorShell);
    assert.deepEqual(T.SkyfolkCard.getStubConfig(), {}, "without hass the stub stays {}");
  });
  test("a card without shows.cultures follows its home's calendar (hass.config.country), or none where Skyfolk has none; the stub writes nothing about the shows", () => {
    const stub = (country) => T.SkyfolkCard.getStubConfig({ states: {}, config: country === undefined ? {} : { country } });
    try {
      for (const c of ["RO", "FR", "DE", "nl", "US", "RS", "PT", "IT", "CD", "", undefined]) assert.deepEqual(stub(c), {}, `${c}: nothing written, a bare card follows the home`);
      for (const c of Object.keys(CULTURES)) assert.ok(T.CULTURE_COUNTRY[c], `${c} has a country`);
      const cases = [["RO", ["romania"], ""], ["FR", ["france"], ""], ["de", ["germany"], ""], [" NL ", ["netherlands"], ""], ["US", ["usa"], ""], ["RS", ["serbia"], ""], ["PT", ["portugal"], ""], ["CD", [], "CD"], ["CG", [], "CG"], ["IT", [], "IT"], [null, [], "ZZ"], ["", [], "ZZ"], ["XYZ", [], "ZZ"]];
      for (const [country, want, unc] of cases) {
        setHome(country);
        assert.deepEqual(T.culturesOf({}), want, `${country}: a card without shows`);
        assert.deepEqual(T.culturesOf({ shows: {} }), want, `${country}: shows without cultures`);
        assert.deepEqual(T.culturesOf({ shows: { cultures: ["serbia"] } }), ["serbia"], `${country}: a list written down wins`);
        assert.deepEqual(T.culturesOf({ shows: { cultures: [] } }), [], `${country}: an empty list is none`);
        assert.equal(T.uncoveredHome(), unc, `${country}: uncovered`);
        assert.deepEqual(canonical({ type: "custom:skyfolk-card", shows: { cultures: want } }).shows, { cultures: want }, `${country}: a calendar choice is written, the home's own and [] too`);
        assert.equal(canonical({ type: "custom:skyfolk-card" }).shows, undefined, `${country}: the smallest form of a bare card leaves the calendars out`);
        assert.deepEqual(P.pinned({ type: "custom:skyfolk-card" }), { type: "custom:skyfolk-card", shows: { cultures: want } }, `${country}: an editor change writes a bare card's calendars down (the home's, or [])`);
        assert.deepEqual(P.pinned(CHANGE.option({ type: "custom:skyfolk-card" }, "breaks", true)), { type: "custom:skyfolk-card", shows: { cultures: want }, breaks: true }, `${country}: any change, not only to the shows`);
        assert.deepEqual(P.pinned({ type: "custom:skyfolk-card", shows: { cultures: ["serbia"] } }).shows, { cultures: ["serbia"] }, `${country}: a list written down stays`);
        assert.equal(CHANGE.reset({ type: "custom:skyfolk-card", shows: { cultures: ["france"] } }, { states: {} }).shows, undefined, `${country}: Reset all stays bare (the editor hands it on unpinned)`);
      }
      setHome("DE");
      assert.equal(SEASONS.filter((s) => !T.isEveryday(s) && T.seasonOn(s, {})).every((s) => s.cultures.includes("germany")), true, "a German home's bare card: the German holidays");
      assert.deepEqual(canonical({ type: "custom:skyfolk-card", shows: { cultures: ["romania"] } }).shows, { cultures: ["romania"] }, "another calendar is written down");
      setHome("CD");
      assert.equal(SEASONS.filter((s) => !T.isEveryday(s) && T.seasonOn(s, {})).length, 0, "an uncovered home's bare card: no holiday");
      assert.equal(SEASONS.filter((s) => T.isEveryday(s) && T.seasonOn(s, {})).length, SEASONS.filter((s) => T.isEveryday(s) && s.defaultOn !== false).length, "the everyday shows still play");
      T.homeFrom({ states: {} });
      assert.equal(T.uncoveredHome(), "CD", "a hass without config changes nothing");
      // no country set, or one that is not a code: none, "this home"
      for (const country of [null, "", "XYZ", "R", 42]) {
        setHome(country);
        assert.deepEqual([T.culturesOf({}), T.uncoveredHome()], [[], "ZZ"], `${country}`);
      }
      for (const c of ["RO", "FR", "IT"]) assert.doesNotThrow(() => new T.SkyfolkCard().setConfig(stub(c)));
    } finally {
      setHome();
    }
  });
  test("a card with hand entries and no shows.cultures was written under 0.3.0 and keeps Romania; a save writes the choice down", () => {
    const on = (cfg, id) => T.seasonOn(SEASONS.find((s) => s.id === id), cfg);
    try {
      setHome("DE");
      const old = { type: "custom:skyfolk-card", shows: { holidays: { "karneval-de": true, "paste-ro": false } } };
      assert.deepEqual(T.culturesOf(old), ["romania"], "shows.holidays entries: Romania");
      assert.deepEqual(T.culturesOf({ seasons: { christmas: true } }), ["romania"], "seasons: entries: Romania");
      assert.deepEqual(T.culturesOf({ shows: { holidays: {} }, seasons: {} }), ["germany"], "empty maps are no entries: the home's");
      assert.deepEqual(T.culturesOf({ shows: { everyday: {} } }), ["germany"], "an empty everyday map is no entry");
      const saved = canonical(old);
      assert.deepEqual(saved.shows, { cultures: ["romania"], holidays: { "karneval-de": true, "paste-ro": false } }, "a save writes Romania down");
      for (const cfg of [old, saved]) {
        assert.equal(on(cfg, "craciun-ro"), true, "Romania's holidays stay on");
        assert.equal(on(cfg, "paste-ro"), false, "paste-ro stays off");
        assert.equal(on(cfg, "karneval-de"), true, "karneval-de stays on");
        assert.equal(on(cfg, "weihnachten-de"), false, "Germany's are not added");
      }
      assert.deepEqual(canonical({ type: "custom:skyfolk-card", seasons: { christmas: true } }).shows, { cultures: ["romania"] }, "an old seasons: card keeps Romania once saved");
      // a bare card's first hand switch pins the home's calendar, so that it is not read as a 0.3.0 card
      const ticked = CHANGE.toggle({ type: "custom:skyfolk-card" }, "craciun-ro");
      assert.deepEqual(ticked.shows, { cultures: ["germany"], holidays: { "craciun-ro": true } });
      assert.equal(on(ticked, "weihnachten-de"), true, "Germany's holidays stay on");
      assert.deepEqual(CHANGE.toggle({ type: "custom:skyfolk-card" }, "weihnachten-de").shows, { cultures: ["germany"], holidays: { "weihnachten-de": false } });
      assert.deepEqual(CHANGE.follow({ type: "custom:skyfolk-card" }, "france", null, true).shows, { cultures: ["france", "germany"] }, "adding a calendar keeps the home's (stored in the core's order)");
      assert.deepEqual(CHANGE.follow({ type: "custom:skyfolk-card" }, "germany", null, false).shows, { cultures: [] }, "removing the home's writes []");
      assert.equal(CHANGE.reset({ type: "custom:skyfolk-card", shows: { cultures: ["france"] } }, { states: {} }).shows, undefined, "Reset all: bare");
      setHome("RO");
      assert.deepEqual(canonical(old).shows, saved.shows, "a Romanian home: the same");
    } finally {
      setHome();
    }
  });
  test("a card with only everyday switches and no shows.cultures was written under 0.3.0 too: it keeps Romania; a save writes it down", () => {
    try {
      setHome("NL");
      const old = { type: "custom:skyfolk-card", shows: { everyday: { snowman: false } } };
      assert.deepEqual(T.culturesOf(old), ["romania"], "shows.everyday entries: Romania");
      assert.equal(T.seasonOn(SEASONS.find((s) => s.id === "craciun-ro"), old), true, "Romania's holidays play");
      assert.equal(SEASONS.filter((s) => !T.isEveryday(s) && s.cultures.includes("netherlands") && !s.cultures.includes("romania")).some((s) => T.seasonOn(s, old)), false, "the Dutch ones do not");
      assert.deepEqual(canonical(old).shows, { cultures: ["romania"], everyday: { snowman: false } }, "a save writes cultures: [romania]");
      assert.deepEqual(T.showsCanonical(old).shows, { cultures: ["romania"], everyday: { snowman: false } }, "the core's smallest form too");
      // a bare card's first everyday switch pins the home's calendar, so that it is not read as a 0.3.0 card
      assert.deepEqual(CHANGE.shows({ type: "custom:skyfolk-card" }, { snowman: false }).shows, { cultures: ["netherlands"], everyday: { snowman: false } });
      assert.deepEqual(T.showsSet({}, { snowman: false }).shows, { cultures: ["netherlands"], everyday: { snowman: false } });
    } finally {
      setHome();
    }
  });
  test("the card, its editor shell and the today card take the home's country from each hass they get", () => {
    try {
      const card = new T.SkyfolkCard();
      card.setConfig({ entity: "weather.home" });
      card.hass = { states: {}, config: { country: "FR" }, themes: {} };
      assert.deepEqual(T.culturesOf({}), ["france"], "the card");
      const shell = new T.SkyfolkEditorShell();
      shell.hass = { states: {}, config: { country: "US" } };
      assert.deepEqual(T.culturesOf({}), ["usa"], "the editor's shell");
      const today = new T.SkyfolkTodayCard();
      today.hass = { states: {}, config: { country: "CG" } };
      assert.deepEqual([T.culturesOf({}), T.uncoveredHome()], [[], "CG"], "the today card");
    } finally {
      setHome();
    }
  });
  test("a country is named in the home's language, or not at all", () => {
    assert.equal(T.countryName("CD", "en"), "Congo - Kinshasa");
    assert.equal(T.countryName("CG", "en"), "Congo - Brazzaville");
    assert.equal(T.countryName("DE", "fr"), "Allemagne");
    assert.equal(T.countryName("CD", "not a language!"), "Congo - Kinshasa", "a language the browser does not take: English");
    for (const c of ["AA", "ZZ", "QM"]) assert.equal(T.countryName(c, "en"), null, `${c}: no country's name`);
  });
  test("a new card writes down a weather entity: the first by id that is available and gives a temperature, else the first by id (the card picker's stub)", () => {
    const st = (...ids) => Object.fromEntries(ids.map((id) => [id, { entity_id: id, state: "sunny", attributes: { temperature: 9 } }]));
    assert.deepEqual(T.SkyfolkCard.getStubConfig({ states: st("sun.sun", "weather.zz", "weather.backyard", "sensor.x") }), { entity: "weather.backyard" }, "the first weather.* by id, as the card follows without one");
    assert.deepEqual(T.SkyfolkCard.getStubConfig({ states: st("weather.home"), config: { country: "FR" } }), { entity: "weather.home" }, "and nothing about the shows (the card follows its home's calendar)");
    assert.deepEqual(T.SkyfolkCard.getStubConfig({ states: st("sun.sun") }), {}, "no weather entity: none written, the card still works");
    assert.deepEqual(T.SkyfolkCard.getStubConfig({ states: { "weather.off": { state: "unavailable", attributes: {} } } }), { entity: "weather.off" }, "only an unavailable one: that one, the card follows it either way");
    const mixed = {
      "weather.a_off": { state: "unavailable", attributes: { temperature: 3 } },
      "weather.b_unknown": { state: "unknown", attributes: { temperature: 4 } },
      "weather.c_none": { state: "sunny", attributes: { temperature: null } },
      "weather.d_text": { state: "sunny", attributes: { temperature: "" } },
      "weather.e_good": { state: "cloudy", attributes: { temperature: "7.5" } },
      "weather.f_good": { state: "sunny", attributes: { temperature: 9 } },
    };
    assert.deepEqual(T.SkyfolkCard.getStubConfig({ states: mixed }), { entity: "weather.e_good" }, "unavailable, unknown and no temperature (null, \"\") are passed over");
    const bad = Object.fromEntries(Object.entries(mixed).filter(([id]) => !/good/.test(id)));
    assert.deepEqual(T.SkyfolkCard.getStubConfig({ states: { ...bad, "weather.0_none": { state: "sunny", attributes: {} } } }), { entity: "weather.0_none" }, "none gives one: the first by id");
    assert.deepEqual(T.SkyfolkLegacyAlias.getStubConfig({ states: st("weather.home") }), { entity: "weather.home" }, "the alias inherits it");
    const stub = T.SkyfolkCard.getStubConfig({ states: st("weather.home"), config: { country: "US" } });
    assert.deepEqual(canonical({ type: "custom:skyfolk-card", ...stub }), { type: "custom:skyfolk-card", ...stub }, "already the editor's canonical form");
    assert.doesNotThrow(() => new T.SkyfolkCard().setConfig(stub));
    assert.deepEqual(T.SkyfolkTodayCard.getStubConfig({ states: st("weather.home") }), {}, "the today card needs none");
  });
  test("the editor file is looked for next to the card, with its query string, the hash dropped", () => {
    const cases = [
      ["http://ha:8123/local/community/skyfolk/skyfolk.js?hacstag=1234567", "http://ha:8123/local/community/skyfolk/skyfolk-editor.js?hacstag=1234567"],
      ["http://ha:8123/hacsfiles/skyfolk/skyfolk.js?hacstag=99", "http://ha:8123/hacsfiles/skyfolk/skyfolk-editor.js?hacstag=99"],
      ["http://ha:8123/local/skyfolk/skyfolk.js?v=3", "http://ha:8123/local/skyfolk/skyfolk-editor.js?v=3"],
      ["https://x.example/a/b/skyfolk.js?v=1&x=y#frag", "https://x.example/a/b/skyfolk-editor.js?v=1&x=y"],
    ];
    for (const [card, want] of cases) assert.equal(editorUrl(card), want);
    assert.equal(editorUrl("http://ha/local/skyfolk/skyfolk.js?v=3", 2), "http://ha/local/skyfolk/skyfolk-editor.js?v=3&sf_retry=2");
    assert.equal(EDITOR.base, T.url);
    assert.equal(T.names.editorFile, EDITOR_FILE.release, "the build and the core agree on the name");
  });
  test("loaded once per page; a failed import is tried again at the next opening, at another address", async () => {
    EDITOR.p = null;
    let fail = true;
    EDITOR.importer = (url) => { calls.push(url); return fail ? Promise.reject(new TypeError("404")) : real(url); };
    await assert.rejects(EDITOR.load());
    fail = false;
    const [a, b] = await Promise.all([EDITOR.load(), EDITOR.load()]);
    assert.equal(a, b);
    assert.equal(typeof a.mount, "function");
    await EDITOR.load();
    assert.equal(calls.length, 2, "one failed import, one good one, nothing after");
    assert.notEqual(calls[0], calls[1], "a retry has another address");
    assert.match(calls[1], /skyfolk-editor\.js\?sf_retry=\d+$/);
  });
  test("an editor file of another version is asked once more at another address (a stale cache), then refused with a plain message", async () => {
    EDITOR.p = null;
    EDITOR.importer = async (url) => { calls.push(url); return { version: "0.0.0", default: () => { throw new Error("must not run"); } }; };
    const e = await EDITOR.load().then(() => null, (x) => x);
    assert.ok(e && e.sfVersion);
    assert.equal(calls.length, 2);
    assert.match(calls[1], /sf_retry=\d+$/);
    assert.equal(EDITOR.failed(e), "The editor is from another version: reload the page (a manual install: bump ?v= in the resource first).");
    // the stale file once, the right one at the retry address: it loads
    calls = [];
    let first = true;
    EDITOR.importer = (url) => { calls.push(url); if (first) { first = false; return Promise.resolve({ version: "0.0.0" }); } return real(url); };
    assert.equal(typeof (await EDITOR.load()).mount, "function");
    assert.equal(calls.length, 2);
    assert.match(EDITOR.failed(new TypeError("x")), /could not be loaded \(skyfolk-editor\.js should sit next to the card\)\. The card itself is not affected; use the code editor\./);
  });
  test("the shell hands config, hass and lovelace to the editor once it is here; a failure leaves the message", async () => {
    const got = [];
    EDITOR.p = null;
    EDITOR.importer = async () => ({ version: WANT, default: () => ({ mount: () => ({ setConfig: (c) => got.push(["config", c]), set hass(h) { got.push(["hass", h]); }, set lovelace(l) { got.push(["lovelace", l]); } }) }) });
    const sh = new T.SkyfolkEditorShell();
    sh.setConfig({ type: "x" });
    sh.hass = { states: {} };
    sh.connectedCallback();
    assert.equal(T.EDITOR.shells.has(sh), true);
    await EDITOR.load();
    await new Promise((r) => setTimeout(r, 0));
    assert.deepEqual(got.map((g) => g[0]), ["hass", "config"]);
    sh.disconnectedCallback();
    assert.equal(T.EDITOR.shells.has(sh), false);
    EDITOR.p = null;
    EDITOR.importer = () => Promise.reject(new TypeError("404"));
    const warn = console.warn;
    console.warn = () => {};
    try {
      const bad = new T.SkyfolkEditorShell();
      bad.connectedCallback();
      await EDITOR.load().catch(() => {});
      await new Promise((r) => setTimeout(r, 0));
      assert.match(bad.shadowRoot.innerHTML, /could not be loaded/);
      bad.disconnectedCallback();
    } finally {
      console.warn = warn;
    }
  });
  test("an editor that throws while it mounts leaves the message, not an empty box", async () => {
    EDITOR.p = null;
    EDITOR.importer = async () => ({ version: WANT, default: () => ({ mount: () => { throw new Error("broken editor"); } }) });
    const warn = console.warn;
    console.warn = () => {};
    try {
      const sh = new T.SkyfolkEditorShell();
      sh.setConfig({ type: "x" });
      sh.connectedCallback();
      await EDITOR.load();
      await new Promise((r) => setTimeout(r, 0));
      assert.match(sh.shadowRoot.innerHTML, /could not be loaded/);
      assert.equal(sh._ed, null);
      sh.disconnectedCallback();
    } finally {
      console.warn = warn;
    }
  });
  test("the picker entry links the README and suggests the card for a weather entity (decided 22 December 2026; dashboard.test.mjs)", () => {
    const entry = window.customCards.find((c) => c.type === "skyfolk-card");
    assert.equal(entry.documentationURL, "https://github.com/basile-done/skyfolk#configuration");
    assert.equal(typeof entry.getEntitySuggestion, "function");
    assert.equal("getEntitySuggestion" in T.SkyfolkCard, false);
  });
});

describe("the editor preview (core)", () => {
  test("the two minutes count from the moment the dialogs and editors closed; the editor hears when a pick ends", async () => {
    const owner = T.SHOW.owner, now = Date.now, P = T.EDITOR_PICK;
    let clock = now();
    const ended = [];
    Date.now = () => clock;
    T.SHOW.owner = () => null; // no card to play on: the pick can only wait or expire
    const tick = () => new Promise((r) => setTimeout(r, 450));
    try {
      T.DIALOG.open = true;
      T.editorPreview("mos-nicolae-ro:day", (k) => ended.push(k));
      assert.equal(T.editorPicked(), "mos-nicolae-ro:day");
      clock += 10 * 60000; // ten minutes with the dialog open
      await tick();
      assert.equal(P.pick, "mos-nicolae-ro:day", "no expiry while a dialog is open");
      assert.equal(P.until, clock + P.WAIT, "the clock starts again from now");
      const sh = new T.SkyfolkEditorShell();
      T.DIALOG.open = false;
      T.EDITOR.shells.add(sh);
      clock += 10 * 60000;
      await tick();
      assert.equal(P.pick, "mos-nicolae-ro:day", "nor while an editor is on the page");
      T.EDITOR.shells.delete(sh);
      const closed = clock;
      clock = closed + P.WAIT - 1000;
      await tick();
      assert.equal(P.pick, "mos-nicolae-ro:day", "closed: kept for two minutes");
      assert.deepEqual(ended, []);
      clock = closed + P.WAIT + 1000;
      await tick();
      assert.equal(P.pick, null, "then forgotten");
      assert.deepEqual(ended, ["mos-nicolae-ro:day"], "and the editor hears of it");
      assert.equal(T.editorPicked(), null);
      // replaced and cancelled: each pick's own onEnd, once
      T.editorPreview("ignat-ro:day", (k) => ended.push(`a ${k}`));
      T.editorPreview("ignat-ro:lead", (k) => ended.push(`b ${k}`));
      assert.equal(T.editorPicked((k) => ended.push(`c ${k}`)), "ignat-ro:lead", "a new editor takes over the live pick");
      T.editorPreview(null);
      assert.deepEqual(ended.slice(1), ["a ignat-ro:day", "c ignat-ro:lead"]);
    } finally {
      Date.now = now;
      T.SHOW.owner = owner;
      T.DIALOG.open = false;
      T.editorPreview(null);
    }
  });
  test("once the window has started, motion stays forced until it ends, whatever the pick's two minutes", async () => {
    const play = T.SHOW.play, owner = T.SHOW.owner;
    let done;
    T.SHOW.play = () => new Promise((r) => { done = r; });
    T.SHOW.owner = () => ({});
    const tick = () => new Promise((r) => setTimeout(r, 450));
    try {
      T.editorPreview("mos-nicolae-ro:day");
      await tick();
      assert.equal(typeof done, "function", "the window started");
      assert.equal(T.EDITOR_PICK.timer, 0, "no more looks while it runs");
      assert.equal(T.EDITOR_PICK.until, Infinity, "no expiry while it runs");
      await tick();
      await tick();
      assert.equal(T.SHOW.force, true, "still forced in the middle of the window");
      assert.equal(T.EDITOR_PICK.pick, "mos-nicolae-ro:day");
      done(true);
      await tick();
      assert.equal(T.SHOW.force, false, "the force goes when the window ends");
      assert.equal(T.EDITOR_PICK.pick, null);
      // a window that could not start: tried again, the pick's own deadline back
      T.editorPreview("ignat-ro:day");
      const deadline = T.EDITOR_PICK.until;
      await tick();
      done(false);
      await tick();
      assert.equal(T.SHOW.force, false);
      assert.equal(T.EDITOR_PICK.until, deadline, "the two minutes count from the pick again");
      assert.notEqual(T.EDITOR_PICK.timer, 0, "looking again");
    } finally {
      T.SHOW.play = play;
      T.SHOW.owner = owner;
      T.editorPreview(null);
    }
  });
  test("a pick waits while a dialog or an editor is open, plays once, is kept while it cannot play, and is forgotten after two minutes or a cancel", async () => {
    const played = [], play = T.SHOW.play, owner = T.SHOW.owner;
    let answer = true;
    const forcedAt = [];
    T.SHOW.play = (id, o) => { played.push([id, o]); forcedAt.push([T.SHOW.force, T.SHOW.reduced()]); return Promise.resolve(answer); };
    const card = {};
    T.SHOW.owner = () => card;
    const tick = () => new Promise((r) => setTimeout(r, 450));
    try {
      T.DIALOG.open = true;
      T.editorPreview("mos-nicolae-ro:day");
      await tick();
      assert.equal(played.length, 0, "not while a dialog is open");
      T.DIALOG.open = false;
      const sh = new T.SkyfolkEditorShell();
      T.EDITOR.shells.add(sh);
      await tick();
      assert.equal(played.length, 0, "not while an editor is on the page");
      T.EDITOR.shells.delete(sh);
      await tick();
      assert.deepEqual(played, [["mos-nicolae-ro:day", undefined]], "the owner is looked up when it plays (cards are rebuilt after Save)");
      await tick();
      assert.equal(played.length, 1, "once");
      assert.deepEqual(forcedAt[0], [true, false], "the preview plays with motion forced, even where reduced would say yes");
      assert.equal(T.SHOW.force, false, "forcing ends with the preview");
      assert.equal(T.EDITOR_PICK.timer, 0, "nothing left running");
      // a pick that cannot play now (a phase, a file not here) is kept and tried again later
      answer = false;
      T.EDITOR_PICK.AGAIN = 100;
      T.editorPreview("ignat-ro:day");
      await tick();
      assert.equal(played.length, 2);
      assert.equal(T.EDITOR_PICK.pick, "ignat-ro:day");
      answer = true;
      await tick();
      assert.equal(played.length, 3);
      assert.equal(T.EDITOR_PICK.pick, null);
      T.EDITOR_PICK.AGAIN = 10000;
      T.DIALOG.open = true;
      T.editorPreview("ignat-ro:lead");
      T.editorPreview(null);
      assert.equal(T.EDITOR_PICK.pick, null);
      T.editorPreview("ignat-ro:lead");
      T.EDITOR_PICK.until = Date.now() - 1;
      T.DIALOG.open = false;
      await tick();
      assert.equal(played.length, 3, "forgotten after its time");
      assert.equal(T.EDITOR_PICK.pick, null);
    } finally {
      T.SHOW.play = play;
      T.SHOW.owner = owner;
      T.DIALOG.open = false;
      T.editorPreview(null);
    }
  });
});

// A table of configurations for the round trip.
const CASES = [
  {},
  { type: "custom:skyfolk-card" },
  { type: "custom:skyfolk-card", entity: "weather.x", sun: "sun.other", intensity: 80, feels_like: false, band_strength: 120, phase_strength: 50, seasonal: false, breaks: true, play_minutes: 2, break_minutes: 10, versions: { band_strength: 2, intensity: 2, phase_strength: 2 } },
  { type: "custom:skyfolk-card", sun: "sun.sun", intensity: 100, feels_like: true, band_strength: 100, phase_strength: 100, seasonal: true, breaks: false, play_minutes: 1, break_minutes: 3, entity: "" },
  { shows: {} },
  { shows: { cultures: [] } },
  { shows: { cultures: ["romania"] } },
  { shows: { cultures: ["romania", "zz-other"] } },
  { shows: { cultures: [], holidays: { "craciun-ro": true, "rusalii-ro": false } } },
  { shows: { cultures: ["romania"], holidays: { "rusalii-ro": false, "craciun-ro": true }, everyday: { snowman: false } } },
  { shows: { cultures: ["zz-other", "romania", "romania"], holidays: { "paste-ro": false } } },
  { shows: { everyday: { snowman: true } } },
  { seasons: { snowman: false, "craciun-ro": false, "rusalii-ro": true } },
  { seasons: { "craciun-ro": false, "rusalii-ro": "yes" }, shows: { holidays: { "craciun-ro": true } } },
  { type: "custom:skyfolk-card", foo: 1, shows: { holidays: { "zz-future": true }, extra: 1 }, seasons: { "zz-old": false, "ignat-ro": false } },
  { type: "custom:skyfolk-card", grid_options: { columns: "full" }, visibility: [{ condition: "screen" }], view_layout: { position: "main" }, bands: { cold: 6 }, preview: { phase: "night" }, seasonal_preview: "craciun-ro" },
];

describe("the canonical form", () => {
  test("a card of type only stays type: custom:skyfolk-card; defaults are left out", () => {
    assert.equal(text(canonical({ type: "custom:skyfolk-card" })), '{"type":"custom:skyfolk-card"}');
    assert.equal(text(canonical(CASES[3])), '{"type":"custom:skyfolk-card"}');
    assert.equal(text(canonical({ shows: { cultures: ["romania"], holidays: { "rusalii-ro": true } } })), '{"shows":{"cultures":["romania"]}}', "a calendar choice is written, the home's own too");
  });
  test("round trip: the canonical form of a canonical form is itself, and the card behaves the same with both", () => {
    for (const c of CASES) {
      const once = canonical(c), twice = canonical(once);
      assert.equal(text(twice), text(once), text(c));
      assert.deepEqual(behaviour(once), behaviour(c), text(c));
    }
  });
  test("minimal: leaving out any key or switch of it changes what the card does (ids and keys it does not know are kept on purpose)", () => {
    for (const c of CASES) {
      const k = canonical(c), base = behaviour(k);
      for (const key of Object.keys(k)) {
        if (key === "type") continue;
        const { [key]: gone, ...less } = k;
        // cultures is a choice, written on purpose even where the home would give the same
        if (key === "shows" && Object.keys(k.shows).every((x) => x === "extra" || x === "cultures")) continue;
        if (key === "seasons" && Object.keys(k.seasons).every((id) => !T.season(id))) continue;
        assert.notDeepEqual(behaviour(less), base, `${text(k)} without ${key}`);
      }
      for (const part of ["holidays", "everyday"]) for (const id of Object.keys((k.shows || {})[part] || {})) {
        if (!T.season(id)) continue;
        const less = JSON.parse(text(k));
        delete less.shows[part][id];
        assert.notDeepEqual(behaviour(less), base, `${text(k)} without shows.${part}.${id}`);
      }
    }
  });
  test("a known id under the wrong map is kept as it is (the card ignores it there too)", () => {
    const c = { shows: { cultures: ["romania"], holidays: { snowman: false }, everyday: { "craciun-ro": false } } };
    assert.equal(text(canonical(c)), text(c));
    assert.deepEqual(canonical({ shows: { holidays: { snowman: false } } }).shows, { cultures: ["romania"], holidays: { snowman: false } }, "a holidays entry, even a wrong one: a 0.3.0 card, Romania written down");
    assert.deepEqual(CHANGE.shows(c, { "rusalii-ro": false }).shows, { cultures: ["romania"], holidays: { "rusalii-ro": false, snowman: false }, everyday: { "craciun-ro": false } });
    assert.deepEqual(CHANGE.clear(c).shows, c.shows);
    assert.deepEqual(CHANGE.follow(c, "romania", null, false).shows, { cultures: [], holidays: { snowman: false }, everyday: { "craciun-ro": false } });
  });
  test("stable: the same choices give the same text, key for key", () => {
    assert.equal(text(canonical({ shows: { holidays: { "rusalii-ro": false, "paste-ro": false, "craciun-ro": false } } })), '{"shows":{"cultures":["romania"],"holidays":{"craciun-ro":false,"paste-ro":false,"rusalii-ro":false}}}');
    assert.equal(text(canonical({ shows: { cultures: ["zz-b", "zz-a", "romania"] } })), '{"shows":{"cultures":["romania","zz-a","zz-b"]}}');
    assert.equal(text(canonical({ shows: { everyday: { snowman: false }, holidays: { "rusalii-ro": false }, cultures: [] } })),
      `{"shows":{"cultures":[],"everyday":{"snowman":false}}}`);
    // the old seasons: moves into shows, in the README's place
    assert.equal(text(canonical({ type: "custom:skyfolk-card", entity: "weather.home", seasons: { snowman: false, "rusalii-ro": false }, play_minutes: 2 })),
      '{"type":"custom:skyfolk-card","entity":"weather.home","shows":{"cultures":["romania"],"holidays":{"rusalii-ro":false},"everyday":{"snowman":false}},"play_minutes":2}');
    assert.equal(text(canonical(CASES[14])), '{"type":"custom:skyfolk-card","foo":1,"shows":{"cultures":["romania"],"holidays":{"ignat-ro":false,"zz-future":true},"extra":1},"seasons":{"zz-old":false}}');
    assert.equal(text(canonical(CASES[15])), text(CASES[15]), "Home Assistant's keys and the options without a control are kept as they are");
  });
  test("what the editor cannot read is left byte for byte, and the editor says so", () => {
    for (const c of [{ shows: "romania", seasons: { snowman: false } }, { shows: { cultures: "romania" } }, { shows: { holidays: { "craciun-ro": "no" } }, seasons: { "rusalii-ro": false } }, { seasons: "all" }]) {
      assert.equal(P.readable(c), false);
      assert.equal(text(canonical(c)), text(c));
      assert.equal(CHANGE.shows(c, { "rusalii-ro": false }), c);
      assert.equal(CHANGE.follow(c, "romania", null, false), c);
      assert.equal(CHANGE.clear(c), c);
      assert.equal(CHANGE.toggle(c, "rusalii-ro"), c);
      assert.equal(summary(c), null);
      const r = CHANGE.option(c, "intensity", 50);
      assert.deepEqual(r, { ...c, intensity: 50, versions: { intensity: 2 } }, "other options still change");
      assert.equal(text(r.shows), text(c.shows));
    }
  });
});

describe("the changes", () => {
  const start = { type: "custom:skyfolk-card", entity: "weather.home" };
  // start after a change: its home's calendar (Romania) written down
  const pinned = { ...start, shows: { cultures: ["romania"] } };
  test("tick off and on again: the home's calendar written down, the holiday entry gone; an everyday switch writes it down too (else the card would read as a 0.3.0 one)", () => {
    const off = CHANGE.shows(start, { "rusalii-ro": false });
    assert.equal(text(off), '{"type":"custom:skyfolk-card","entity":"weather.home","shows":{"cultures":["romania"],"holidays":{"rusalii-ro":false}}}');
    assert.equal(text(CHANGE.shows(off, { "rusalii-ro": true })), text({ ...start, shows: { cultures: ["romania"] } }));
    const snow = CHANGE.shows(start, { snowman: false });
    assert.deepEqual(snow.shows, { cultures: ["romania"], everyday: { snowman: false } });
    assert.equal(text(CHANGE.shows(snow, { snowman: true })), text(pinned));
  });
  test("the four checkbox states and their clicks (the plan's table)", () => {
    const state = (id, c) => P.rowState(T.season(id), c);
    // grey tick: on because its country is followed → a click unticks it, and it stays out
    assert.equal(state("paste-ro", start), "inherited");
    const a = CHANGE.toggle(start, "paste-ro");
    assert.deepEqual(a.shows, { cultures: ["romania"], holidays: { "paste-ro": false } });
    assert.equal(state("paste-ro", a), "excluded");
    // empty, "switched off by you" → a click brings the grey tick back (no entry left)
    assert.equal(text(CHANGE.toggle(a, "paste-ro")), text(pinned));
    // empty (off: its country not followed) → a click ticks it, coloured
    assert.equal(state("paques-fr", start), "off");
    const b = CHANGE.toggle(start, "paques-fr");
    assert.deepEqual(b.shows, { cultures: ["romania"], holidays: { "paques-fr": true } });
    assert.equal(state("paques-fr", b), "added");
    // coloured tick → a click unticks it
    assert.equal(text(CHANGE.toggle(b, "paques-fr")), text(pinned));
    // the #35 use case
    let c = CHANGE.toggle(CHANGE.toggle(CHANGE.toggle(start, "paste-ro"), "paques-fr"), "bozic-rs");
    assert.deepEqual(c.shows, { cultures: ["romania"], holidays: { "bozic-rs": true, "paques-fr": true, "paste-ro": false } });
    // a coloured tick becomes a grey tick when its group is switched on, and goes off with it (section 8)
    c = CHANGE.follow(c, "serbia", null, true);
    assert.equal(state("bozic-rs", c), "inherited");
    assert.deepEqual(c.shows, { cultures: ["romania", "serbia"], holidays: { "paques-fr": true, "paste-ro": false } });
    c = CHANGE.follow(c, "serbia", null, false);
    assert.equal(state("bozic-rs", c), "off", "the hand tick was absorbed by the country");
    assert.deepEqual(CHANGE.toggle(start, "zz-unknown"), start, "an unknown id changes nothing");
  });
  test("countries: added with both halves on; a half switched off; both off removes the country; unticks are dropped with it (section 8)", () => {
    const fr = CHANGE.follow(start, "france", null, true);
    assert.deepEqual(fr.shows, { cultures: ["romania", "france"] });
    assert.deepEqual(P.calendarBlocks(fr).map((b) => [b.calendar, b.national.on, b.regional.on]), [["romania", true, true], ["france", true, true]]);
    const half = CHANGE.follow(fr, "france", "regional", false);
    assert.deepEqual(half.shows, { cultures: ["romania", "france/national"] });
    assert.deepEqual(CHANGE.follow(half, "france", "national", false).shows, { cultures: ["romania"] }, "both halves off: the country is gone (Romania stays written down)");
    assert.deepEqual(P.addable(start).map((o) => o.value), ["netherlands", "germany", "usa", "france", "portugal", "serbia", "uk", "sweden", "mexico"], "in CALENDAR_ORDER, the followed one left out");
    assert.deepEqual(P.addable({ shows: { cultures: [] } }).map((o) => o.label), ["Netherlands", "Germany", "United States", "Romania", "France", "Portugal", "Serbia", "United Kingdom", "Sweden", "Mexico"]);
    assert.deepEqual([...T.CALENDAR_ORDER].sort(), Object.keys(CULTURES).sort(), "CALENDAR_ORDER names every calendar once");
    assert.equal(P.addable(fr).some((o) => o.value === "france"), false);
    for (const b of P.calendarBlocks(fr)) for (const h of ["national", "regional"]) assert.equal(b[h].n, SEASONS.filter((s) => (s.cultures || []).includes(b.calendar) && T.holidayKind(s) === h).length);
    // stop following a country that has unticks: they go; following it again starts clean
    const un = CHANGE.toggle(start, "paste-ro");
    const none = CHANGE.follow(un, "romania", null, false);
    assert.deepEqual(none.shows, { cultures: [] });
    assert.equal(text(CHANGE.follow(none, "romania", null, true)), text(pinned));
    // unticking single regional holidays keeps the regional switch on
    const reg = CHANGE.toggle(start, "cucii-ro");
    assert.equal(P.calendarBlocks(reg)[0].regional.on, true);
    assert.equal(CHANGE.follow(start, "atlantis", null, true), start, "a calendar this version does not know cannot be added");
  });
  test("a holiday in two followed calendars, unticked, is one entry, off", () => {
    const both = CHANGE.follow(CHANGE.follow(start, "germany", null, true), "netherlands", null, true);
    const off = CHANGE.toggle(both, "martinstag-de");
    assert.deepEqual(off.shows.holidays, { "martinstag-de": false });
    assert.equal(P.rowState(T.season("martinstag-de"), off), "excluded");
  });
  test("Clear my changes: every hand-made tick and untick goes; everyday switches and unknown ids stay", () => {
    const many = CHANGE.shows({ ...start, seasons: { "zz-old": true } }, { "rusalii-ro": false, "craciun-ro": false, snowman: false, "paques-fr": true });
    assert.equal(text(CHANGE.clear(many)), '{"type":"custom:skyfolk-card","entity":"weather.home","shows":{"cultures":["romania"],"everyday":{"snowman":false}},"seasons":{"zz-old":true}}');
    assert.equal(summary(many).changed, 3);
  });
  test("Reset all: every setting back to what a new card gets: type, Home Assistant's own keys, the first weather entity, no shows.cultures (the home's calendar)", () => {
    const busy = { type: "custom:skyfolk-card", entity: "weather.home", intensity: 0.5, breaks: true, play_minutes: 4, bands: { cold: 5 }, shows: { cultures: ["france"] }, seasons: { snowman: false }, versions: { breaks: 2 }, seasonal_run: 3, foo: 1 };
    assert.deepEqual(CHANGE.reset(busy), { type: "custom:skyfolk-card" }, "no hass: as a stub without one");
    const home = (country, states = { "weather.yard": { state: "sunny", attributes: {} }, "weather.home": { state: "sunny", attributes: {} } }) => ({ states, config: { country } });
    const E = { type: "custom:skyfolk-card", entity: "weather.home" };
    assert.deepEqual(CHANGE.reset(busy, home("RO")), E, "no shows.cultures: the home's calendar; the first weather entity by id");
    assert.deepEqual(CHANGE.reset(busy, home("RO", {})), { type: "custom:skyfolk-card" }, "no weather entity: none written");
    assert.deepEqual(CHANGE.reset(busy, home("RO", { "weather.home": { state: "unavailable", attributes: {} }, "weather.yard": { state: "sunny", attributes: { temperature: 8 } } })), { type: "custom:skyfolk-card", entity: "weather.yard" }, "the first available one with a temperature, as the picker's stub");
    assert.deepEqual(CHANGE.reset(busy, home("PT")), E, "any home: nothing about the calendars");
    assert.deepEqual(CHANGE.reset(busy, home("IT")), E, "a country without a calendar too");
    assert.deepEqual(CHANGE.reset({ ...busy, grid_options: { columns: 12 } }, home("FR")), { ...E, grid_options: { columns: 12 } });
    for (const c of ["DE", "RO", "IT"]) assert.deepEqual(CHANGE.reset(busy, home(c)), { type: "custom:skyfolk-card", ...T.SkyfolkCard.getStubConfig(home(c)) }, `${c}: the picker's stub`);
    assert.deepEqual(CHANGE.reset({ ...busy, grid_options: { columns: 12 }, view_layout: { position: "main" }, visibility: [] }), { type: "custom:skyfolk-card", grid_options: { columns: 12 }, view_layout: { position: "main" }, visibility: [] });
    assert.deepEqual(behaviour(CHANGE.reset(busy)), behaviour({ type: "custom:skyfolk-card" }));
  });
  test("not in this version: unknown calendars and ids are listed and can be removed one by one", () => {
    const c = { type: "custom:skyfolk-card", shows: { cultures: ["romania", "atlantis", "Romania", "romania/all"], holidays: { "zz-future": true, "paste-ro": false }, everyday: { "zz-rain": false } }, seasons: { "zz-old": false } };
    assert.deepEqual(P.unknowns(c), [{ kind: "cultures", key: "atlantis" }, { kind: "cultures", key: "Romania" }, { kind: "cultures", key: "romania/all" }, { kind: "holidays", key: "zz-future" }, { kind: "everyday", key: "zz-rain" }, { kind: "seasons", key: "zz-old" }]);
    let d = c;
    for (const u of P.unknowns(c)) d = CHANGE.drop(d, u.kind, u.key);
    assert.deepEqual(d, { type: "custom:skyfolk-card", shows: { cultures: ["romania"], holidays: { "paste-ro": false } } });
    assert.deepEqual(P.unknowns(d), []);
  });
  test("whole numbers: digits only, two at most, anything else dropped as it arrives; empty or out of range writes nothing; a number, never text", () => {
    assert.equal(P.digits("12"), "12");
    assert.equal(P.digits("1a2b3"), "12", "a paste: the digits, two at most");
    assert.equal(P.digits(" 7 min"), "7");
    assert.equal(P.digits("-5"), "5", "no minus sign where the range starts at 1");
    assert.equal(P.digits("-5x", true), "-5", "a band may be below 0");
    assert.equal(P.digits("x-5", true), "5");
    assert.equal(P.digits("3.5"), "35", "a decimal point is dropped too");
    assert.equal(P.digits(""), "");
    for (const [v, want] of [["1", 1], ["99", 99], ["07", 7], ["0", null], ["00", null], ["", null], ["-", null]]) assert.equal(P.wholeOf(v, 1, 99), want, v);
    assert.equal(P.wholeOf("-60", -60, 60), -60, "a minus sign and two digits");
    assert.equal(P.wholeOf("-600", -60, 60), -60, "the third digit is dropped");
    assert.equal(P.wholeOf("-9", -60, 60), -9);
    assert.equal(P.wholeOf("99", -60, 60), null);
    const five = CHANGE.whole(start, "play_minutes", "5");
    assert.equal(five.play_minutes, 5);
    assert.equal(typeof five.play_minutes, "number");
    for (const v of ["", "0", "abc", "-"]) assert.equal(CHANGE.whole(start, "play_minutes", v), start, `${v}: nothing changes`);
    assert.deepEqual(CHANGE.whole(start, "break_minutes", "4"), CHANGE.option(start, "break_minutes", 4));
    assert.equal(text(CHANGE.whole(start, "break_minutes", "3")), text(start), "the default is left out");
    assert.equal(CHANGE.whole(start, "intensity", "5"), start, "not a whole-number field");
    // the temperature bands, whole degrees in their range, only what differs from the default
    const cold = CHANGE.band(start, "cold", "-3");
    assert.deepEqual(cold.bands, { cold: -3 });
    assert.deepEqual(CHANGE.band(cold, "warm", "33").bands, { cold: -3, warm: 33 });
    assert.equal(text(CHANGE.band(cold, "cold", String(T.SF.BANDS_DEFAULT.cold))), text(start), "back to the default: the map goes");
    assert.deepEqual(CHANGE.band({ ...start, bands: { cold: 5, other: 1 } }, "cool", "12").bands, { cold: 5, other: 1, cool: 12 }, "other keys kept");
    assert.equal(CHANGE.band(start, "hot", "40"), start, "not a band");
    assert.equal(CHANGE.band(start, "cold", ""), start);
  });
  test("options: a default is left out, a cleared entity is removed, sliders in range; the old rhythm keys are dropped on Save", () => {
    assert.equal(text(CHANGE.option(start, "entity", "")), '{"type":"custom:skyfolk-card"}');
    assert.equal(text(CHANGE.option(start, "entity", undefined)), '{"type":"custom:skyfolk-card"}');
    assert.equal(text(CHANGE.option(start, "intensity", 100)), text(start), "the default, 100 %");
    assert.deepEqual(CHANGE.option(start, "intensity", 83), { ...start, intensity: 83, versions: { intensity: 2 } }, "a whole percent, with its version");
    assert.equal(CHANGE.option(start, "intensity", "83").intensity, 83, "a number box's text: its number");
    for (const v of [0.83, 82.5, 29, 151, 3, "", "x"]) assert.equal(CHANGE.option(start, "intensity", v), start, `${v}: not a whole percent in 30–150, nothing changes`);
    assert.equal(CHANGE.option(start, "band_strength", 160).band_strength, 160);
    assert.equal(CHANGE.option(start, "band_strength", 161), start);
    assert.equal(CHANGE.option(start, "phase_strength", 30).phase_strength, 30);
    assert.equal(CHANGE.option(start, "phase_strength", 1.5), start, "the old decimal scale: nothing changes");
    assert.equal(text(CHANGE.option(start, "sun", "")), text(start), "the sun cleared: sun.sun, not written");
    assert.equal(text(CHANGE.option(start, "seasonal", false)), '{"type":"custom:skyfolk-card","entity":"weather.home","seasonal":false}');
    assert.equal(text(CHANGE.option({ type: "custom:skyfolk-card", break_minutes: 5 }, "intensity", 50)), '{"type":"custom:skyfolk-card","intensity":50,"break_minutes":5,"versions":{"intensity":2}}', "a new key goes where the README puts it");
    assert.equal(text(CHANGE.option({ ...start, seasonal_run: 2, seasonal_pause: 9 }, "breaks", true)), '{"type":"custom:skyfolk-card","entity":"weather.home","breaks":true}');
  });
  test("a setting reset by an update: shown at its default, named, dropped from the text on the first write", () => {
    const old = { type: "custom:skyfolk-card", breaks: true, versions: { breaks: 7 }, shows: { cultures: ["france"] } };
    assert.deepEqual(P.resetBy(old), ["breaks"]);
    assert.equal(P.effective(old).breaks, false);
    assert.equal(text(canonical(old)), '{"type":"custom:skyfolk-card","shows":{"cultures":["france"]}}');
    assert.deepEqual(P.resetBy({ type: "custom:skyfolk-card" }), []);
  });
  test("the sky's strengths, whole percents of version 2: a decimal of before is reset, a percent is written with its version", () => {
    const old = { type: "custom:skyfolk-card", intensity: 0.8, band_strength: 1.2, phase_strength: 0.5, play_minutes: 4 };
    assert.deepEqual(P.resetBy(old), ["band_strength", "intensity", "phase_strength"], "named in the note");
    assert.deepEqual([P.effective(old).intensity, P.effective(old).band_strength, P.effective(old).phase_strength], [100, 100, 100], "the sliders show the defaults");
    assert.equal(text(CHANGE.option(old, "seasonal", false)), '{"type":"custom:skyfolk-card","seasonal":false,"play_minutes":4}', "the first change drops the old values");
    const set = CHANGE.option(CHANGE.option(CHANGE.option(old, "intensity", 80), "band_strength", 120), "phase_strength", 60);
    assert.equal(text(set), '{"type":"custom:skyfolk-card","intensity":80,"band_strength":120,"phase_strength":60,"play_minutes":4,"versions":{"band_strength":2,"intensity":2,"phase_strength":2}}');
    assert.deepEqual(P.resetBy(set), []);
    assert.deepEqual(T.cardSettings(set).intensity, 80, "the card reads what the editor wrote");
    assert.equal(text(CHANGE.option(set, "intensity", 100)), '{"type":"custom:skyfolk-card","band_strength":120,"phase_strength":60,"play_minutes":4,"versions":{"band_strength":2,"phase_strength":2}}', "back to the default: the value and its version entry go");
    // stored by hand: written as the card reads them
    const V = { versions: { intensity: 2, band_strength: 2, phase_strength: 2 } };
    assert.deepEqual(canonical({ type: "custom:skyfolk-card", intensity: 79.6, band_strength: "500", phase_strength: 0, ...V }), { type: "custom:skyfolk-card", intensity: 80, band_strength: 160, phase_strength: 30, ...V });
    assert.deepEqual(canonical({ type: "custom:skyfolk-card", intensity: 80 }), { type: "custom:skyfolk-card" }, "a percent without its version entry is of version 1: dropped");
  });
  test("the old seasons: moves on the first change, and is untouched without one", () => {
    const old = { type: "custom:skyfolk-card", seasons: { snowman: false, "craciun-ro": false, "ignat-ro": true } };
    const next = CHANGE.option(old, "intensity", 50);
    assert.equal(text(next), '{"type":"custom:skyfolk-card","intensity":50,"shows":{"cultures":["romania"],"holidays":{"craciun-ro":false},"everyday":{"snowman":false}},"versions":{"intensity":2}}');
    assert.deepEqual(behaviour({ ...next, intensity: 100 }).all, behaviour(old).all);
    assert.equal(text(old), '{"type":"custom:skyfolk-card","seasons":{"snowman":false,"craciun-ro":false,"ignat-ro":true}}', "the given object is not changed");
  });
  test("effective values for the fields: the defaults filled in, numbers as the card reads them", () => {
    const e = P.effective({ intensity: 50, versions: { intensity: 2 }, play_minutes: 250, bands: { cold: 5 } });
    assert.equal(e.intensity, 50);
    assert.deepEqual([P.effective({ intensity: 0.5 }).intensity, P.effective({ phase_strength: 900, versions: { phase_strength: 2 } }).phase_strength], [100, 150], "a decimal of before: the default; out of range: limited");
    assert.equal(e.feels_like, true);
    assert.equal(e.entity, "");
    assert.equal(e.play_minutes, 99, "the card's limit");
    assert.deepEqual(e.bands, { ...T.SF.BANDS_DEFAULT, cold: 5 });
    assert.deepEqual(P.alsoYaml(CASES[15]), ["preview", "seasonal_preview"]);
    assert.deepEqual(P.alsoYaml({ puddles: false }), ["puddles"], "no control: listed when set");
    assert.deepEqual(P.alsoYaml(CASES[14]), [], "keys of other tools are kept silently");
  });
});

describe("what the editor writes back", () => {
  const S = { type: "custom:skyfolk-card" };
  test("stored numbers are written as the card reads them: whole minutes 1 to 99, whole-degree bands; unknown band keys kept", () => {
    assert.equal(text(canonical({ ...S, play_minutes: "5" })), '{"type":"custom:skyfolk-card","play_minutes":5}');
    assert.equal(text(canonical({ ...S, play_minutes: 150, break_minutes: 0 })), '{"type":"custom:skyfolk-card","play_minutes":99,"break_minutes":1}');
    assert.equal(text(canonical({ ...S, break_minutes: 2.6 })), text(S), "rounded to the default: left out");
    assert.equal(text(canonical({ ...S, play_minutes: "abc" })), text(S), "not a number: the default, left out");
    assert.deepEqual(canonical({ ...S, bands: { cold: "5", warm: 80, cool: 16, mild: "x", other: "kept" } }).bands, { cold: 5, warm: 60, other: "kept" });
    assert.equal(text(canonical({ ...S, bands: { cool: 16.2 } })), text(S), "a band rounded to its default: the map goes");
    const c = CHANGE.option({ ...S, play_minutes: "7" }, "intensity", 50);
    assert.equal(c.play_minutes, 7, "any write normalises");
  });
  test("versions of settings this build does not know are kept while their key is there (after a downgrade)", () => {
    const cfg = { ...S, sparkle: 3, shows: { cultures: ["france"], comets: { x: 1 } }, versions: { sparkle: 2, "shows.comets": 4, gone: 5, "shows.gone": 2, breaks: 1 } };
    assert.deepEqual(canonical(cfg).versions, { sparkle: 2, "shows.comets": 4 });
    assert.equal(canonical({ ...S, versions: { gone: 5 } }).versions, undefined);
    assert.deepEqual(canonical(CHANGE.option(cfg, "intensity", 50)).versions, { intensity: 2, "shows.comets": 4, sparkle: 2 });
  });
  test("a band takes the true minus sign (U+2212) too; bounds out of order are noted (the card copes)", () => {
    assert.equal(P.digits("\u221212", true), "-12");
    assert.equal(P.digits("\u221212", false), "12");
    assert.equal(P.wholeOf("\u22125", -60, 60), -5);
    assert.deepEqual(CHANGE.band(S, "cold", "\u22123").bands, { cold: -3 });
    assert.equal(P.bandsOutOfOrder(S), false);
    assert.equal(P.bandsOutOfOrder({ ...S, bands: { cold: 20 } }), true, "cold above cool (16)");
    assert.equal(P.bandsOutOfOrder({ ...S, bands: { cool: 8 } }), true, "equal to the one before: that band is never used");
    assert.equal(P.bandsOutOfOrder({ ...S, bands: { freezing: -5, cold: 2 } }), false);
    assert.ok(P.TEXT.bandsOrder.length > 20);
  });
});

describe("the summary line", () => {
  test("the countries followed, the hand-made changes and the holidays on", () => {
    const n = ROMANIA.length;
    assert.equal(summary({}).text, `Romania · ${n} holidays on`);
    assert.equal(summary({ shows: { holidays: { "rusalii-ro": false } } }).text, `Romania · 1 off · ${n - 1} holidays on`);
    assert.equal(summary({ seasons: { "rusalii-ro": false } }).text, `Romania · 1 off · ${n - 1} holidays on`, "the old seasons: counts");
    assert.equal(summary({ shows: { everyday: { snowman: false } } }).text, `Romania · ${n} holidays on`, "everyday shows are not counted");
    const sr = SEASONS.filter((s) => (s.cultures || []).includes("serbia") && T.holidayKind(s) === "regional").length;
    assert.equal(summary({ shows: { cultures: ["romania", "serbia/regional"], holidays: { "paques-fr": true, "noel-fr": true, "paste-ro": false } } }).text, `Romania · Serbia regional · 2 added · 1 off · ${n + sr + 1} holidays on`);
    assert.equal(summary({ shows: { cultures: ["france/national"] } }).calendars[0], "France national");
    assert.equal(summary({ seasonal: false }).on, 0, "shows off: none on");
  });
  test("no country chosen: the summary invites the user to add one", () => {
    const s = summary({ shows: { cultures: [] } });
    assert.equal(s.none, true);
    assert.equal(s.text, "No calendar chosen · 0 holidays on");
    assert.equal(P.tr("noCountryHint"), "Add a calendar below to play its holidays; the everyday shows play meanwhile.");
    assert.equal(summary({ shows: { cultures: [], holidays: { "craciun-ro": true } } }).text, "No calendar chosen · 1 added · 1 holiday on");
    assert.equal(summary({ shows: { cultures: ["atlantis"] } }).none, true, "a calendar this version does not know is not a country chosen");
    assert.deepEqual(P.noneText("en"), { label: "No calendar chosen", hint: "Add a calendar below to play its holidays; the everyday shows play meanwhile." }, "a covered home");
  });
  test("a home whose country has no calendar yet: the summary and the hint name it, and say other calendars can be followed", () => {
    try {
      setHome("CD");
      assert.equal(summary({}).text, "No calendar for Congo - Kinshasa yet · 0 holidays on", "a bare card: the home's country, named (no locale: English)");
      assert.equal(summary({ shows: { cultures: [] } }, "fr").text, "No calendar for Congo-Kinshasa yet · 0 holidays on", "in the home's language");
      assert.equal(P.noneText("en").hint, "Skyfolk has no calendar for Congo - Kinshasa yet. You can follow other calendars: add one below to play its holidays; the everyday shows play meanwhile.");
      assert.match(summary({ shows: { cultures: ["france"] } }).text, /^France · \d+ holidays on$/, "a calendar followed: as everywhere");
      setHome("AA");
      assert.deepEqual(P.noneText("en"), { label: "No calendar for this home yet", hint: "Skyfolk has no calendar for this home yet. You can follow other calendars: add one below to play its holidays; the everyday shows play meanwhile." }, "a country the browser cannot name");
    } finally {
      setHome();
    }
  });
});

describe("the rows", () => {
  const row = (id, y, m, d, cfg = {}) => P.holidayRows(cfg, DAY.num(y, m, d), "en-GB").find((r) => r.id === id);
  test("the next main day, before, on and after the day, across New Year, both Easters", () => {
    assert.equal(row("mos-nicolae-ro", 2026, 12, 1).next, DAY.num(2026, 12, 6));
    assert.equal(row("mos-nicolae-ro", 2026, 12, 6).next, DAY.num(2026, 12, 6), "on the day: that day");
    assert.equal(row("mos-nicolae-ro", 2026, 12, 7).next, DAY.num(2027, 12, 6), "after the day: next year's");
    assert.equal(row("craciun-ro", 2026, 12, 30).next, DAY.num(2027, 12, 24));
    assert.equal(row("anul-nou-ro", 2027, 1, 1).next, DAY.num(2026, 12, 31), "its days cross New Year");
    assert.equal(row("anul-nou-ro", 2027, 1, 2).next, DAY.num(2027, 12, 31));
    assert.equal(row("paste-ro", 2027, 1, 1).next, T.CALENDAR.orthodoxEaster(2027));
    assert.equal(row("florii-ro", 2027, 1, 1).next, T.CALENDAR.orthodoxEaster(2027) - 7);
    assert.equal(row("paste-ro", 2027, 5, 3).next, T.CALENDAR.orthodoxEaster(2027), "Easter Monday: still this Easter's days");
    assert.notEqual(T.CALENDAR.orthodoxEaster(2027), T.CALENDAR.westernEaster(2027));
  });
  test("the row: its second line (countries, kind, by you), the next date short; opened: the full dates in the viewer's language, phases in words (what it is: its about file, not the row)", () => {
    const m = row("mos-nicolae-ro", 2026, 12, 1);
    assert.equal(m.sub, "Romania · National");
    assert.equal(m.short, "6 Dec");
    assert.equal(m.about, undefined, "what it is comes from the about file, loaded when the row opens");
    assert.equal(T.season("mos-nicolae-ro").about, undefined, "no season carries it");
    assert.deepEqual(m.dates.map((d) => d.replace(/,/g, "").replace(/\s+/g, " ")), ["Lead-up: Fri 4 Dec – Sat 5 Dec 2026 (2 days)", "The day: Sun 6 Dec 2026", "Afterglow: Mon 7 Dec – Tue 8 Dec 2026 (2 days)"]);
    assert.match(row("craciun-ro", 2026, 12, 1).dates[0], /^Lead-up: .*21.*23 Dec 2026 \(3 days\)$/);
    assert.equal(row("rusalii-ro", 2027, 1, 1).short, "20 Jun – 21 Jun", "a day part of two days is a range");
    assert.equal(row("caloianul-ro", 2026, 12, 1).sub, "Romania · Regional · Muntenia, Dobrogea");
    assert.equal(row("paste-ro", 2026, 12, 1, { shows: { holidays: { "paste-ro": false } } }).sub, "Romania · National · switched off by you");
    assert.equal(row("paques-fr", 2026, 12, 1, { shows: { holidays: { "paques-fr": true } } }).sub, "France · National · added by you");
    const ro = P.holidayRows({}, DAY.num(2026, 12, 1), "ro").find((r) => r.id === "mos-nicolae-ro");
    assert.match(ro.dates[1], /dec\.? 2026/i, "the month follows the language");
    assert.equal(P.localeOf({ locale: { language: "xx-not a tag" } }), "en");
    assert.equal(P.localeOf({ locale: { language: "ro" } }), "ro");
    assert.equal(P.phasesText("day", ["dusk", "night"]), "the day: from dusk");
    assert.equal(P.phasesText("lead", ["night"]), "the lead-up: night only");
    assert.equal(P.phasesText("after", ["dawn", "dusk"]), "the afterglow: dawn, dusk only");
    for (const s of SEASONS.filter((x) => !T.isEveryday(x))) for (const p of ["lead", "day", "after"]) if (s.parts[p].phases) assert.ok(row(s.id, 2026, 12, 1).dates.some((d) => / only$/.test(d)), s.id);
  });
  test("tags, kind, state, ON NOW, New in, parts", () => {
    const r = row("ziua-nationala-ro", 2026, 12, 1);
    assert.deepEqual(r.tags, ["Romania"]);
    assert.equal(r.now, true, "the day plays");
    assert.equal(row("sf-andrei-ro", 2026, 12, 1).now, false, "its afterglow is behind 1 Decembrie's day");
    assert.equal(row("sf-andrei-ro", 2026, 12, 1, { shows: { holidays: { "ziua-nationala-ro": false } } }).now, true);
    assert.equal(row("ziua-nationala-ro", 2026, 12, 1, { shows: { holidays: { "ziua-nationala-ro": false } } }).now, false, "unticked: not playing");
    assert.equal(row("ziua-nationala-ro", 2026, 12, 1, { seasonal: false }).now, false, "shows off: nothing plays");
    assert.equal(row("craciun-ro", 2026, 12, 21).now, true);
    assert.equal(row("ignat-ro", 2026, 12, 21).now, false, "Ignat's afterglow is behind Christmas's lead-up");
    assert.equal(P.holidayRows({}, DAY.num(2026, 12, 21), "en").filter((x) => x.now).length, 1);
    assert.deepEqual(P.playingOn({}, DAY.num(2026, 7, 1)), [], "nothing on a date without a holiday");
    assert.equal(row("rusalii-ro", 2026, 12, 1, { shows: { holidays: { "rusalii-ro": false } } }).state, "excluded");
    assert.equal(row("rusalii-ro", 2026, 12, 1, { shows: { holidays: { "rusalii-ro": false } } }).on, false);
    assert.equal(row("rusalii-ro", 2026, 12, 1).state, "inherited");
    assert.equal(row("rusalii-ro", 2026, 12, 1, { shows: { holidays: { "rusalii-ro": false } }, versions: { "shows.holidays": 9 } }).state, "inherited", "a setting an update reset reads as its default");
    for (const s of SEASONS) assert.equal((P.holidayRows({}, DAY.num(2026, 12, 1), "en").find((r) => r.id === s.id) || P.everydayRows({}).find((r) => r.id === s.id)).fresh, T.newIn(s), s.id);
    assert.deepEqual(row("craciun-ro", 2026, 12, 1).parts, ["lead", "day"]);
    const dusk = T.makeSeason({ id: "zz-dusk", date: T.DATE.fixed(9, 9), parts: { day: { phases: ["dusk", "night"] } } });
    assert.equal(P.partOff(dusk, "day", "morning"), "the day: from dusk", "a part that cannot play now says why");
    assert.equal(P.partOff(dusk, "day", "night"), null);
    assert.equal(P.partOff(dusk, "lead", "morning"), null);
    assert.equal(P.partOff(dusk, "day", null), null, "no card on the page: not known, not off");
    assert.deepEqual(P.regionOf("caloianul-ro"), ["Muntenia", "Dobrogea"]);
    const cal = row("caloianul-ro", 2026, 12, 1);
    assert.deepEqual([cal.tags, cal.kind, cal.kindText, cal.countries], [["Romania"], "regional", "Regional · Muntenia, Dobrogea", ["romania"]], "the region is plain text, never a tag or a filter");
    assert.deepEqual([row("ignat-ro", 2026, 12, 1).kind, row("ignat-ro", 2026, 12, 1).kindText], ["national", "National"]);
    assert.ok(cal.hay.includes("muntenia") && cal.hay.includes("romania"), "searchable by its country and its region's name");
    assert.deepEqual(row("martinstag-de", 2026, 12, 1).tags, ["Netherlands", "Germany"]);
    assert.deepEqual(P.playingOn({}, DAY.num(2027, 3, 8)), ["martisor-ro", "opt-martie-ro"], "ON NOW marks every show that takes turns that day");
  });
  test("the \"they take turns\" note: a row whose next main day another ticked show shares", () => {
    const r = row("opt-martie-ro", 2027, 1, 1);
    assert.deepEqual(r.turns, ["martisor-ro"]);
    assert.equal(r.turnsText, "shares its day with Mărțișor: they take turns");
    assert.deepEqual(row("martisor-ro", 2027, 1, 1).turns, ["opt-martie-ro", "mucenici-ro", "ramazan-bayram-ro"], "both rows say it (9 March 2027 is also Mucenicii and the first day of Ramazan Bayram)");
    assert.deepEqual(row("junii-brasovului-ro", 2027, 1, 1).turns.sort(), ["sambra-oilor-ro", "tanjaua-ro"], "three on one day (Sunday after Easter 2027)");
    assert.match(row("junii-brasovului-ro", 2027, 1, 1).turnsText, /with Sâmbra oilor and Tânjaua de pe Mara: they take turns/);
    assert.deepEqual(row("opt-martie-ro", 2027, 1, 1, { shows: { holidays: { "martisor-ro": false } } }).turns, [], "only with a ticked show");
    assert.deepEqual(row("opt-martie-ro", 2027, 1, 1, { shows: { holidays: { "opt-martie-ro": false } } }).turns, ["martisor-ro"], "an unticked row still says what ticking it would share");
    assert.equal(row("opt-martie-ro", 2027, 1, 1, { shows: { holidays: { "opt-martie-ro": false } } }).turnsText, "would share its day with Mărțișor", "in words that do not say it plays");
    assert.deepEqual(row("mos-nicolae-ro", 2026, 12, 1).turns, []);
    assert.equal(row("mos-nicolae-ro", 2026, 12, 1).turnsText, "");
    assert.deepEqual(row("opt-martie-ro", 2027, 1, 1, { seasonal: false }).turns, [], "shows off: no ticked show to share with");
  });
  test("Coming up (the panel in the dialog's preview): the next 30 days from the core's agenda, one row per holiday, a cell per day, runs of days in words", () => {
    const st = P.strip({}, DAY.num(2026, 12, 2), "en-GB");
    assert.equal(P.UPCOMING, 30);
    assert.equal(st.days.length, 30);
    assert.equal(st.days[0], DAY.num(2026, 12, 2));
    assert.ok(st.rows.every((r) => r.cells.length === 30));
    const mos = st.rows.find((r) => r.id === "mos-nicolae-ro");
    assert.deepEqual(mos.cells.slice(0, 8).map((c) => c && c.kind), [null, null, "near", "near", "day", "near", "near", null], "pale: lead-up and afterglow; solid: the day");
    assert.equal(mos.text.replace(/,/g, "").replace(/\s+/g, " "), "Moș Nicolae: Fri 4 Dec – Sat 5 Dec lead-up · Sun 6 Dec the day · Mon 7 Dec – Tue 8 Dec afterglow");
    const andrei = st.rows.find((r) => r.id === "sf-andrei-ro");
    assert.deepEqual(andrei.cells[0], { kind: "hidden", part: "after" }, "outlined: behind another show (1 Decembrie)");
    assert.match(andrei.text, /afterglow, behind another show/);
    assert.deepEqual(st.rows.map((r) => r.id).slice(0, 3), ["ziua-nationala-ro", "sf-andrei-ro", "mos-nicolae-ro"], "in order of their first day");
    const march = P.strip({}, DAY.num(2027, 3, 1), "en");
    assert.deepEqual(march.rows.find((r) => r.id === "martisor-ro").cells[7], { kind: "turns", part: "day" }, "striped: takes turns");
    assert.deepEqual(march.rows.find((r) => r.id === "opt-martie-ro").cells[7], { kind: "turns", part: "day" });
    assert.ok(!P.strip({ shows: { holidays: { "mos-nicolae-ro": false } } }, DAY.num(2026, 12, 2), "en").rows.some((r) => r.id === "mos-nicolae-ro"), "only the holidays on: it follows every change before Save");
    const off = P.strip({ seasonal: false }, DAY.num(2026, 12, 2), "en");
    assert.deepEqual([off.rows, off.off, off.everyday, P.everydayLine(off)], [[], true, [], "Shows are switched off. The sky stays."]);
    const none = P.strip({ shows: { cultures: [] } }, DAY.num(2026, 12, 2), "en");
    assert.deepEqual([none.rows, none.free], [[], 30], "no calendar: no holiday, every day free");
    assert.equal(P.everydayLine(none), `Everyday shows (${none.everyday.slice(0, 5).join(", ")} and ${none.everyday.length - 5} more) can play on the 30 days left free, when their weather comes.`);
    assert.equal(P.everydayLine(P.strip({ shows: { cultures: [], everyday: Object.fromEntries(EVERYDAY.map((id) => [id, false])) } }, DAY.num(2026, 12, 2), "en")), "No everyday show is on: the 30 days left free have the sky alone.");
    assert.equal(st.free, st.days.length - st.days.filter((d, i) => st.rows.some((r) => r.cells[i] && r.cells[i].kind !== "hidden")).length, "free: the days without a holiday");
  });
  test("everyday shows: when they play, in words from their weather facts", () => {
    const rows = P.everydayRows({});
    assert.deepEqual(rows.map((r) => r.id), EVERYDAY);
    assert.equal(rows.find((r) => r.id === "snowman").sub, "while it snows, on days without a holiday");
    assert.equal(P.conditionWords({ condition: ["clear-night", "sunny", "partlycloudy"], band: ["mild", "warm", "hot"], phase: ["night"] }), "while the weather is clear, sunny or partly cloudy, when it feels mild, warm or hot, at night, on days without a holiday", "a list of states or bands reads as one phrase");
    assert.equal(P.conditionWords({ family: ["clear"], phase: ["night"], band: ["warm"] }), "under a clear sky, when it feels warm, at night, on days without a holiday");
    assert.equal(P.everydayRows({ shows: { everyday: { snowman: false } } }).find((r) => r.id === "snowman").on, false);
  });
  test("the filters: search (case and accents ignored, at most 64 characters, by name, country and region), Country, Kind, State; one group named offers its switch", () => {
    const rows = P.holidayRows({}, DAY.num(2026, 12, 1), "en");
    const ids = (f) => P.filterRows(rows, f).map((r) => r.id).sort();
    assert.deepEqual(ids({ q: "MARAMURES" }), ["craciunul-batran-ro", "melanca-ro", "sambra-oilor-ro", "tanjaua-ro", "udatoriul-ro"], "a region's name, accents ignored");
    assert.deepEqual(ids({ q: "serbia" }).length, SEASONS.filter((s) => (s.cultures || []).includes("serbia")).length, "a country's name");
    assert.deepEqual(ids({ q: `${"x".repeat(64)}sanz` }), ids({ q: "x".repeat(64) }), "the search reads 64 characters at most");
    assert.deepEqual(ids({ country: "romania", kind: "regional" }), ROMANIA.filter((id) => T.holidayKind(T.season(id)) === "regional").sort());
    assert.deepEqual(ids({ state: "on" }), ROMANIA.slice().sort());
    assert.equal(ids({ state: "off" }).length, HOLIDAYS.length - ROMANIA.length);
    assert.deepEqual(ids({ country: "germany" }).includes("martinstag-de") && ids({ country: "netherlands" }).includes("martinstag-de"), true);
    assert.equal(P.filterGroup({}, {}), null, "no country: no group");
    assert.equal(P.filterGroup({}, { kind: "regional" }), null, "a kind alone names no group");
    assert.deepEqual(P.filterGroup({}, { country: "romania" }), { calendar: "romania", half: null, on: true, text: `Follow every holiday of Romania (${ROMANIA.length}), also those added later` });
    const g = P.filterGroup({}, { country: "serbia", kind: "national" });
    assert.deepEqual([g.calendar, g.half, g.on], ["serbia", "national", false]);
    assert.equal(P.filterGroup({ shows: { cultures: ["serbia/national"] } }, { country: "serbia", kind: "national" }).on, true);
    assert.equal(P.SEARCH_MAX, 64);
  });
  test("the search ignores case and accents", () => {
    assert.equal(P.fold("Sânziene"), "sanziene");
    assert.equal(P.fold("Moș Nicolae"), "mos nicolae");
    assert.equal(P.fold("Mărțișor"), "martisor");
    assert.equal(P.fold("Oud-en-Nieuw"), "oud en nieuw", "a hyphen reads as a space");
    assert.equal(P.fold("Hawai\u02BBi"), "hawaii", "the ʻokina is dropped (#125)");
    for (const a of ["'", "\u2019", "\u2018", "\u02BC"]) assert.equal(P.fold(`d${a}Agonia`), "dagonia", `an apostrophe (U+${a.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}) is dropped`);
    const rows = P.holidayRows({}, DAY.num(2026, 12, 1), "en");
    assert.deepEqual(rows.filter((r) => r.hay.includes(P.fold("SANZ"))).map((r) => r.id), ["sanziene-ro"]);
    assert.ok(rows.filter((r) => r.hay.includes("romania")).length === ROMANIA.length, "the calendar's name is searched too");
    assert.ok(P.filterRows(rows, { q: "hawaii" }).some((r) => r.id === "lei-day-us"), "\"hawaii\" finds Lei Day (region Hawai\u02BBi)");
    assert.ok(P.filterRows(rows, { q: "Hawai\u2019i" }).some((r) => r.id === "lei-day-us"), "typed with an apostrophe too");
  });
  test("the search finds a Romanian holiday by its id from before 0.3.0: \"christmas\" finds Crăciun (and Christmas in the US and the United Kingdom, and the Christmas Eve bonfires in the US), \"paste\" Paște", () => {
    const rows = P.holidayRows({}, DAY.num(2026, 12, 1), "en"), find = (q) => P.filterRows(rows, { q }).map((r) => r.id);
    assert.deepEqual(find("christmas").sort(), ["bonfires-on-the-levee-us", "christmas-gb", "christmas-us", "craciun-ro"]);
    assert.deepEqual(find("paste").sort(), ["husvet-ro", "paste-ro", "pesah-ro"], "also the two that Romanian calls Paștele catolic and Paștele evreiesc");
    assert.deepEqual(find("mos-nicolae"), ["mos-nicolae-ro"]);
    assert.ok(!rows.find((r) => r.id === "christmas-us").hay.includes("craciun"), "an alias belongs to its own show only");
  });
  test("the search finds a holiday by its other names in its own language (aka): \"pasti\" finds Paște, \"revelion\" Anul Nou", () => {
    const rows = P.holidayRows({}, DAY.num(2026, 12, 1), "en"), find = (q) => P.filterRows(rows, { q }).map((r) => r.id);
    assert.deepEqual(find("craciun"), ["craciun-ro", "craciunul-batran-ro"]);
    assert.deepEqual(find("CRĂCIUN"), ["craciun-ro", "craciunul-batran-ro"], "case and accents ignored");
    assert.deepEqual(find("pasti"), ["paste-ro"]);
    assert.deepEqual(find("weihnachten"), ["weihnachten-de"]);
    assert.deepEqual(find("fasching"), ["karneval-de"]);
    assert.deepEqual(find("revelion"), ["anul-nou-ro"]);
    assert.deepEqual(find("ziua femeii"), ["opt-martie-ro"]);
    assert.deepEqual(find("fourth of july"), ["independence-day-us"]);
    assert.deepEqual(find("july 4th"), ["independence-day-us"]);
    assert.deepEqual(find("божић"), ["bozic-rs"], "Serbian names in Cyrillic");
    assert.deepEqual(find("ВАСКРС"), ["vaskrs-rs"]);
    assert.deepEqual(find("dragaica"), ["sanziene-ro"]);
    assert.deepEqual(find("heiligabend"), ["weihnachten-de"]);
    assert.deepEqual(find("magusto"), ["sao-martinho-pt"]);
    assert.ok(!find("craciunul").includes("craciun-ro") && find("craciun").includes("craciun-ro"), "a longer form is not listed when a shorter one finds it");
    // a hyphen reads as a space, in the query and in what is searched
    assert.deepEqual(find("sao-martinho"), ["sao-martinho-pt"]);
    assert.deepEqual(find("sao martinho pt"), ["sao-martinho-pt"]);
    assert.deepEqual(find("oud-en-nieuw"), ["oud-en-nieuw-nl"]);
    assert.deepEqual(find("mos-nicolae"), find("mos nicolae"));
    // a form with the article is not listed beside the plain one that already finds it;
    // Crăciun's name is the only usual one, so it has none
    assert.deepEqual([P.SHOW_AKA["craciun-ro"], P.SHOW_AKA["paste-ro"]], [undefined, ["Paști"]]);
    for (const [id, names] of Object.entries(P.SHOW_AKA)) for (const n of names) assert.ok(find(n).includes(id), `${n} finds ${id}`);
    assert.ok(Object.keys(P.SHOW_AKA).every((id) => SEASONS.some((s) => s.id === id && !T.isEveryday(s))), "holidays of this build only");
  });
  test("the short list: the first 8 rows when more than 10 match; the count line says so", () => {
    assert.deepEqual(P.LIST_SIZES, { CAP: 8, OVER: 10 });
  });
  test("the preview link: the dashboard's address with #sf_preview, edit mode dropped", () => {
    assert.equal(P.previewLink("http://ha:8123/lovelace/home?edit=1#x", "mos-nicolae-ro:day"), "http://ha:8123/lovelace/home#sf_preview=mos-nicolae-ro:day");
    assert.equal(P.previewLink("http://ha:8123/dashboard-x/0?kiosk&edit=1&theme=dark#sf_preview=ignat-ro:lead", "snowman"), "http://ha:8123/dashboard-x/0?kiosk=&theme=dark#sf_preview=snowman", "other query kept, the hash replaced");
    assert.equal(P.previewLink("https://x.example/lovelace/0", "paste-ro:after"), "https://x.example/lovelace/0#sf_preview=paste-ro:after");
  });
  test("the Country filter \"Followed\": the followed groups and the hand ticks, \"switched off by you\" kept findable; no group line", () => {
    // Portugal followed, Pâques ticked by hand, one Portuguese holiday unticked by hand
    const PT = SEASONS.filter((s) => !T.isEveryday(s) && (s.cultures || []).includes("portugal")).map((s) => s.id);
    const out = PT[0], cfg = { shows: { cultures: ["portugal"], holidays: { "paques-fr": true, [out]: false } } };
    const rows = P.holidayRows(cfg, DAY.num(2026, 12, 1), "en");
    const ids = (f) => P.filterRows(rows, f).map((r) => r.id).sort();
    const states = Object.fromEntries(rows.map((r) => [r.id, r.state]));
    assert.deepEqual([states[PT[1]], states["paques-fr"], states[out], states["paste-ro"]], ["inherited", "added", "excluded", "off"]);
    assert.deepEqual(ids({ country: "followed" }), [...PT, "paques-fr"].sort(), "inherited, added and excluded in; off out");
    assert.ok(!ids({ country: "followed" }).some((id) => ROMANIA.includes(id)), "no Romanian row while Romania is not followed");
    assert.equal(ids({}).length, HOLIDAYS.length, "All: every holiday");
    assert.deepEqual(ids({ country: "followed", state: "on" }), [...PT.filter((id) => id !== out), "paques-fr"].sort());
    assert.deepEqual(ids({ country: "followed", q: "zzzz" }), []);
    assert.deepEqual(P.filterRows(P.holidayRows({ shows: { cultures: [] } }, DAY.num(2026, 12, 1), "en"), { country: "followed" }), [], "nothing followed, nothing ticked: empty");
    assert.equal(P.filterGroup(cfg, { country: "followed" }), null, "Followed is no group");
    assert.equal(P.filterGroup(cfg, { country: "followed", kind: "national" }), null);
  });
});

describe("the editor file", () => {
  const files = buildFiles(), core = files[0], ed = files.find((f) => f.editor);
  test("built after the core, before the show files; states the core's version; one module", () => {
    assert.equal(files[1], ed);
    assert.equal(ed.name, "skyfolk-editor.js");
    assert.match(ed.text, new RegExp(`^export const version = "${T.VERSION}";$`, "m"));
    assert.deepEqual(ed.text.match(/^export /gm), ["export ", "export "]);
    assert.doesNotMatch(ed.text, /^\s*import\s/m);
    assert.match(ed.text, /^export default function \(K\) \{\n"use strict";\nconst \{ [\w$, ]+ \} = K;\n\{ \/\/ the editor's own code\n/m);
    assert.ok(ed.text.endsWith("return EDITOR_API;\n} // end of the editor's own code\n}\n"));
    const dev = buildFiles({ dev: true, stamp: "+abc" }).find((f) => f.editor);
    assert.equal(dev.name, EDITOR_FILE.dev);
    assert.match(dev.text, new RegExp(`^export const version = "${T.VERSION}\\+abc";$`, "m"));
    assert.deepEqual(buildFiles({ single: true }).map((f) => f.name), ["skyfolk.js"], "--single has no editor");
  });
  test("the core carries none of the editor's code or text", () => {
    for (const s of ["class SfShowList", "class SfForm", "Search holidays", "This part was written by hand", "function canonical"]) assert.ok(!core.text.includes(s), s);
    assert.ok(ed.text.includes("class SfShowList"));
  });
  test(`the editor file: a warning above ${EDITOR_WARN_KB} KB (now ${(Buffer.byteLength(ed.text) / 1024).toFixed(1)} KB, ${(zlib.gzipSync(ed.text).length / 1024).toFixed(1)} KB gzipped)`, (t) => {
    if (Buffer.byteLength(ed.text) > EDITOR_WARN_KB * 1024) t.diagnostic(`warning: ${ed.name} is above ${EDITOR_WARN_KB} KB`);
    assert.ok(ed.text.length > 0);
  });
  test("the toolkit handed to the editor has every core name it uses", () => {
    const kit = T.editorKit();
    for (const n of ["SEASONS", "CULTURES", "seasonOn", "preselected", "showsReadable", "showsCanonical", "showsFollow", "showsSet", "showsClear", "settingsGate", "versionsFor", "CONFIG_DEFAULTS", "editorPreview", "NAMES", "DAY", "resolveAll", "SkyfolkCard", "ABOUT"]) assert.ok(n in kit, n);
    assert.equal(kit.ABOUT, T.ABOUT, "the core's own loader of about files (one cache per page)");
  });
  test("what a holiday is: its about file's summary, asked for only when its row opens (never by a row's data)", () => {
    const uses = ed.text.split("\n").filter((l) => /ABOUT\.(load|get)\(/.test(l) && !/^\s*\/\//.test(l));
    assert.ok(uses.length >= 2, "read and loaded in the list");
    for (const l of uses) assert.match(l, /ABOUT\.(load|get)\(row\.id\)/, "for that holiday only");
    assert.doesNotMatch(ed.text, /\bs\.about\b/, "no season carries an about");
  });
});

describe("what the card needs and does not find", () => {
  const W = { state: "sunny", attributes: {} }, S = { state: "above_horizon", attributes: { elevation: 20, rising: true } };
  const N = { weather: null, weatherId: null, sun: null, sunWhy: null, clock: false };
  test("a warning for no weather.* entity and for a missing or unavailable sun entity; none before hass", () => {
    assert.deepEqual(P.missing({}, null), N, "nothing known yet: no warning");
    assert.deepEqual(P.missing({}, { states: { "weather.home": W, "sun.sun": S } }), N);
    assert.deepEqual(P.missing({}, { states: {} }), { ...N, weather: "none", sun: "sun.sun", sunWhy: "absent" });
    assert.deepEqual(P.missing({}, { states: { "weather.home": W, "sun.sun": { state: "unavailable", attributes: {} } } }), { ...N, sun: "sun.sun", sunWhy: "unavailable" });
    assert.deepEqual(P.missing({}, { states: { "weather.home": W, "sun.sun": { state: "unknown", attributes: {} } } }), { ...N, sun: "sun.sun", sunWhy: "unavailable" });
    assert.deepEqual(P.missing({ sun: "sun.other" }, { states: { "weather.home": W, "sun.sun": S } }), { ...N, sun: "sun.other", sunWhy: "absent" }, "the sun entity the card is set to");
    assert.deepEqual(P.missing({}, { states: { "sensor.weather": W, "sun.sun": S } }), { ...N, weather: "none" }, "only the weather domain counts");
  });
  test("a weather entity that is set but missing is its own warning, even when another weather.* exists", () => {
    assert.deepEqual(P.missing({ entity: "weather.x" }, { states: { "sensor.weather": W, "sun.sun": S } }), { ...N, weather: "entity", weatherId: "weather.x" });
    assert.deepEqual(P.missing({ entity: "weather.x" }, { states: { "weather.home": W, "sun.sun": S } }), { ...N, weather: "entity", weatherId: "weather.x" }, "another weather entity does not hide it");
    assert.deepEqual(P.missing({ entity: "weather.home" }, { states: { "weather.home": W, "sun.sun": S } }), N, "present: no warning");
    assert.deepEqual(P.missing({ entity: "weather.home" }, { states: { "weather.home": { state: "unavailable", attributes: {} }, "sun.sun": S } }), N, "unavailable is not missing");
  });
  test("without the sun entity and without a location in Home Assistant: the clock sun, and the warning says so", () => {
    const st = { "weather.home": W }, off = { "weather.home": W, "sun.sun": { state: "unavailable", attributes: {} } };
    for (const config of [{}, { latitude: 0, longitude: 0 }, { latitude: null, longitude: 5 }, { latitude: "", longitude: "" }, { latitude: "x", longitude: 3 }])
      assert.deepEqual(P.missing({}, { states: st, config }), { ...N, sun: "sun.sun", sunWhy: "absent", clock: true }, JSON.stringify(config));
    assert.deepEqual(P.missing({}, { states: off, config: {} }), { ...N, sun: "sun.sun", sunWhy: "unavailable", clock: true });
    for (const config of [{ latitude: 48.85, longitude: 2.35 }, { latitude: 0, longitude: 7 }, { latitude: "52", longitude: "5" }])
      assert.equal(P.missing({}, { states: st, config }).clock, false, `a location: the computed sun (${JSON.stringify(config)})`);
    assert.equal(P.missing({}, { states: st }).clock, false, "no config at all: as before");
    assert.deepEqual(P.missing({}, { states: { ...st, "sun.sun": S }, config: {} }), { ...N, clock: true }, "a sun entity and no location: the clock sun all the same (no sun warning of its own)");
    assert.deepEqual(P.missing({}, { states: { ...st, "sun.sun": S }, config: { latitude: 0, longitude: 0 } }), { ...N, clock: true }, "0, 0: no location");
    assert.deepEqual(P.missing({}, { states: { ...st, "sun.sun": S }, config: { latitude: 48.85, longitude: 2.35 } }), N, "a sun entity and a location: no warning");
    for (const [k, sky] of [["noPlaceClock", "the sky follows"], ["noPlaceClockNoSky", "the shows follow"]]) {
      assert.equal(P.TEXT[k], `No location is set in Home Assistant, so ${sky} a fixed day: sunrise at 07:00, sunset at 19:00. To set the location: Settings, System, General.`, k);
    }
    assert.equal(P.skyTr("noPlaceClock", {}, true), P.TEXT.noPlaceClockNoSky);
    assert.equal(P.tr("warn.noPlace"), "No location set");
    for (const k of ["noSunClock", "sunOffClock", "noSunIdClock"]) {
      const t = P.tr(k, { id: "sun.sun" });
      assert.match(t, /no location is set in Home Assistant/i, k);
      assert.match(t, /fixed day: sunrise at 07:00, sunset at 19:00/, k);
      assert.match(t, /To set the location: Settings, System, General\./, k);
      assert.match(P.skyTr(k, { id: "sun.sun" }, true), /the shows follow a fixed day/, `${k} without the sky`);
    }
    assert.match(P.tr("noSunClock", { id: "sun.sun" }), /Settings, Devices & services, Add integration, Sun/);
    for (const k of ["noSun", "noSunNoSky"]) assert.doesNotMatch(P.TEXT[k], /afternoon/, `${k}: the afternoon is gone`);
  });
  test("what the weather entity does not give: no temperature (the sky stays \"cool\", the strip shows none); with feels like on, no humidity or no wind speed (an estimate: 50% humidity, a calm wind)", () => {
    const hass = (attributes, state = "sunny") => ({ states: { "weather.home": { state, attributes }, "sun.sun": S } });
    const notes = (cfg, attrs, state) => P.weatherNotes(cfg, hass(attrs, state)).map((x) => x.text);
    assert.deepEqual(P.weatherNotes({}, null), [], "nothing before hass");
    assert.deepEqual(notes({}, { temperature: 12, humidity: 70, wind_speed: 10 }), []);
    assert.deepEqual(notes({}, { humidity: 70, wind_speed: 10 }), ["weather.home gives no temperature, so the sky's colours stay on the \"cool\" band and the weather strip shows no temperature."]);
    assert.deepEqual(notes({}, { temperature: "n/a" }), [P.tr("capTemp", { id: "weather.home" })], "as the card reads it: not a number");
    for (const t of [null, ""]) assert.deepEqual(notes({}, { temperature: t, humidity: 70, wind_speed: 10 }), [P.tr("capTemp", { id: "weather.home" })], `${JSON.stringify(t)} is no temperature, not 0`);
    assert.deepEqual(notes({}, { temperature: 12, humidity: null, wind_speed: "" }), notes({}, { temperature: 12 }), "null and \"\" are no humidity and no wind speed");
    assert.deepEqual(notes({}, { temperature: 0, humidity: 0, wind_speed: 0 }), [], "0 is a value");
    assert.deepEqual(notes({}, { temperature: 12 }), ["weather.home gives no humidity and no wind speed, so \"feels like\" uses an estimate for it: 50% humidity and a calm wind."]);
    assert.deepEqual(notes({}, { temperature: 12, wind_speed: 4 }), ["weather.home gives no humidity, so \"feels like\" uses an estimate for it: 50% humidity."]);
    assert.deepEqual(notes({}, { temperature: 12, humidity: 80 }), ["weather.home gives no wind speed, so \"feels like\" uses an estimate for it: a calm wind."]);
    assert.deepEqual(notes({ feels_like: false }, { temperature: 12 }), [], "feels like off: humidity and wind are not used");
    assert.deepEqual(notes({}, {}, "unavailable"), [], "unavailable: the card says so itself");
    assert.deepEqual(P.weatherNotes({ entity: "weather.gone" }, hass({})), [], "a missing entity is its own warning (missing)");
    // the fallbacks stated are the card's own
    assert.equal(T.SF.feelsLike(10, NaN, NaN), T.SF.feelsLike(10, 50, 0));
    const card = new T.SkyfolkCard();
    card.setConfig({});
    assert.equal(card._scene(hass({ humidity: 50 })).band, "cool");
    assert.ok(Number.isNaN(card._scene(hass({ humidity: 50 })).temp));
    // null is none in the card too: the "cool" band and no degrees, 50% humidity, a calm wind
    const nul = card._scene(hass({ temperature: null, humidity: 50 }));
    assert.deepEqual([nul.band, Number.isNaN(nul.temp), Number.isNaN(nul.tempC)], ["cool", true, true]);
    card._band = null;
    assert.equal(card._scene(hass({ temperature: -20, humidity: null, wind_speed: null })).feelsC, T.SF.feelsLike(-20, 50, 0));
    assert.ok(Number.isNaN(card._scene(hass({ temperature: 5, wind_speed: null })).windMs), "no wind speed: none, not 0 m/s");
    assert.equal(card._scene(hass({ temperature: 5, humidity: 20, wind_speed: "" })).feelsC, T.SF.feelsLike(5, 20, 0));
  });
  test("the fold-away sections' closed headers say what is set", () => {
    const h = { states: { "weather.home": { state: "sunny", attributes: { friendly_name: "Home" } }, "weather.b": { state: "sunny", attributes: {} } } };
    assert.equal(P.rhythmValue({}), "Plays without a pause");
    assert.equal(P.rhythmValue({ breaks: true, play_minutes: 2 }), "Plays 2 min, rests 3 min");
    assert.equal(P.weatherValue({}, h), "First weather entity, now weather.b · feels-like colours on");
    assert.equal(P.weatherValue({ entity: "weather.home", feels_like: false }, h), "Home (weather.home) · feels-like colours off");
    assert.equal(P.weatherValue({}, { states: {} }), "No weather entity · feels-like colours on");
    assert.equal(P.skyValue({}), "Default strengths");
    assert.equal(P.skyValue({ intensity: 80, versions: { intensity: 2 } }), "Animation 80%");
    assert.equal(P.advancedValue({}), "sun.sun · default temperature bands");
    assert.equal(P.advancedValue({ sun: "sun.x", bands: { cold: -4 } }), "sun.x · own temperature bands");
  });
  test("the warnings say what is wrong, and how to add it where that helps, in Home Assistant's menu names", () => {
    for (const k of ["noSun", "noWeather"]) assert.match(P.tr(k, { id: "sun.sun" }), /Settings, Devices & services, Add integration/);
    assert.match(P.tr("noSun", { id: "sun.sun" }), /sun\.sun.*Sun integration.*location/);
    assert.match(P.tr("noWeather"), /clear sky.*No weather entity/);
    assert.match(P.tr("sunOff", { id: "sun.sun" }), /sun\.sun.*unavailable.*home's location/);
    assert.doesNotMatch(P.tr("sunOff", { id: "sun.sun" }), /integration is missing/);
    assert.match(P.tr("noSunId", { id: "sun.x" }), /sun\.x.*not found.*sun option.*location/);
    assert.match(P.tr("noWeatherId", { id: "weather.x" }), /weather\.x was not found.*"Weather unavailable".*neutral/);
  });
});

describe("the preview frame's page and hass (editor/45-frame.js)", () => {
  test("a model dashboard: the frame's mark, a top bar, a place for the strip and five plain cards; one column when narrow; no script", () => {
    const two = P.framePage([["--primary-color", "red"]], "Roboto", false, 560), one = P.framePage([], "", true, 400);
    for (const h of [two, one]) {
      assert.match(h, new RegExp(`^<!DOCTYPE html><html ${T.names.frame}>`));
      assert.equal(h.match(/data-sf-perch/g).length, 5);
      assert.match(h, /<div class="s"><\/div>/);
      assert.doesNotMatch(h, /<script/i, "the editor loads the core into it; nothing inline");
      const card = Number(/\.c\{height:(\d+)px/.exec(h)[1]);
      assert.ok(card >= 40 && card <= 110, String(card));
      assert.ok(P.FRAME.HEAD + 8 + 44 + 8 >= T.PERCH_TOP, "the cards start below where the core looks for them");
    }
    assert.match(two, /grid-template-columns:1fr 1fr/);
    assert.match(one, /grid-template-columns:1fr;/);
    assert.match(two, /--primary-color:red/);
    assert.match(P.framePage([["--x", "a}b<c>d;e"]], "f<o>n}t", false, 500), /--x:abcde[^<]*font-family:font;/, "values cannot leave their rule or the style");
    assert.doesNotMatch(P.framePage([["--ha-card-background", "url(/local/bg.png)"], ["--y", "image-set('a.png' 1x)"]], "", false, 500), /url\(|image-set|:root\{[^}]*--/, "nothing that would fetch");
  });
  test("its hass: the weather entity's and the sun's states, the home's location, dark mode; nothing to call or subscribe with", () => {
    const h = { states: { "weather.b": { state: "rainy" }, "weather.a": { state: "sunny" }, "sun.sun": { state: "below_horizon" }, "sun.x": { state: "above_horizon" }, "light.k": { state: "on" } },
      config: { latitude: 52, longitude: 5, time_zone: "Europe/Amsterdam", country: "NL", unit_system: { temperature: "°C" }, external_url: "x" }, themes: { darkMode: true }, language: "ro", locale: { language: "ro" },
      callWS: () => {}, connection: {}, user: { name: "x" } };
    const m = P.frameHass(h, {});
    assert.deepEqual(Object.keys(m.states).sort(), ["sun.sun", "weather.a"], "the first weather entity, as the card picks it, and sun.sun");
    assert.deepEqual(Object.keys(P.frameHass(h, { entity: "weather.b", sun: "sun.x" }).states).sort(), ["sun.x", "weather.b"]);
    assert.deepEqual(Object.keys(m).sort(), ["config", "language", "locale", "states", "themes"]);
    assert.deepEqual(m.config, { latitude: 52, longitude: 5, time_zone: "Europe/Amsterdam", country: "NL", unit_system: { temperature: "°C" } });
    assert.equal(m.themes.darkMode, true);
    assert.deepEqual(P.frameHass(null, {}).states, {});
    assert.equal("config" in P.frameHass({ states: h.states }, {}), false, "no config in the hass: none in the frame (the card keeps the old afternoon, as on the page)");
    assert.equal("config" in P.frameHass(null, {}), false);
    assert.deepEqual(P.frameHass({ states: h.states, config: {} }, {}).config, {}, "an empty config is handed on as it is");
  });
});

describe("scans of src/editor/", () => {
  const src = fs.readdirSync(EDITOR_SRC).filter((f) => f.endsWith(".js")).map((f) => [f, fs.readFileSync(path.join(EDITOR_SRC, f), "utf8")]);
  const code = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");
  test("no storage, no request to Home Assistant or the web", () => {
    assert.ok(src.length >= 5);
    for (const [f, s] of src) {
      const c = code(s);
      for (const bad of [/localStorage/, /sessionStorage/, /indexedDB/, /document\.cookie/, /\bfetch\s*\(/, /XMLHttpRequest/, /WebSocket/, /sendBeacon/, /callWS/, /callApi/, /callService/, /\bimport\s*\(/, /hass\.connection/]) assert.doesNotMatch(c, bad, `${f}: ${bad}`);
    }
  });
  test("the only file it loads is the core's own, into the preview frame", () => {
    const loads = src.flatMap(([f, s]) => [...code(s).matchAll(/\.src\s*=\s*([^;\n]+)/g)].map((m) => `${f}: ${m[1].trim()}`));
    assert.deepEqual(loads, ["45-frame.js: CORE_URL"]);
  });
  test("no colour written as a number: theme variables and the browser's own colour words only", () => {
    for (const [f, s] of src) {
      const c = code(s);
      assert.doesNotMatch(c, /#[0-9a-f]{3,8}\b/i, f);
      assert.doesNotMatch(c, /\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i, f);
    }
  });
  test("the scans find what they look for (self-check)", () => {
    const c = code("const a = '#fff'; x.style.color = 'rgb(1,2,3)'; fetch('/x'); localStorage.x = 1; // fetch(y) #000");
    assert.match(c, /#[0-9a-f]{3,8}\b/i);
    assert.match(c, /\brgba?\(/);
    assert.match(c, /\bfetch\s*\(/);
    assert.match(c, /localStorage/);
    assert.doesNotMatch(c, /#000/);
  });
});

test("the dist/ editor is the one the build writes (with the other files: build.test.mjs)", () => {
  const ed = buildFiles().find((f) => f.editor);
  const file = path.join(ROOT, "dist", ed.name);
  assert.ok(fs.existsSync(file), "dist/skyfolk-editor.js exists: run npm run build");
});

// "Sky and weather" (docs/DECISIONS.md, "Shows without the sky"): only
// sky: false is written; the texts that speak of the sky follow it.
describe("the sky switch", () => {
  test("its form leads the Sky section; only sky: false is written, in the README's place", () => {
    assert.deepEqual(P.SLOTS.skyon, ["sky"]);
    assert.deepEqual(P.SCHEMA.skyon, [{ name: "sky", selector: { boolean: {} } }]);
    assert.deepEqual(P.SLOTS.sky, ["intensity", "band_strength", "phase_strength"], "the sliders stay a form of their own");
    assert.equal(P.KEY_ORDER.indexOf("sky"), P.KEY_ORDER.indexOf("sun") + 1);
    const off = CHANGE.option({ type: "custom:skyfolk-card", entity: "weather.home", intensity: 80, versions: { intensity: 2 } }, "sky", false);
    assert.equal(text(off), '{"type":"custom:skyfolk-card","entity":"weather.home","sky":false,"intensity":80,"versions":{"intensity":2}}', "no versions entry: version 1");
    assert.equal(text(CHANGE.option(off, "sky", true)), '{"type":"custom:skyfolk-card","entity":"weather.home","intensity":80,"versions":{"intensity":2}}', "on is the default: left out");
    assert.equal(text(canonical({ sky: true })), "{}");
    assert.equal(P.effective(off).intensity, 80, "the sliders' values are kept while the sky is off");
  });
  test("Reset all and a new card leave it unset (on)", () => {
    const h = { states: { "weather.home": { state: "sunny", attributes: { temperature: 3 } } }, config: { country: "RO" } };
    assert.deepEqual(CHANGE.reset({ type: "custom:skyfolk-card", sky: false, grid_options: { rows: 1 } }, h), { type: "custom:skyfolk-card", entity: "weather.home", grid_options: { rows: 1 } });
    assert.equal("sky" in T.SkyfolkCard.getStubConfig(h), false);
  });
  test("the texts: the switch, its help, the both-off line, the Weather section's line", () => {
    assert.equal(P.tr("label.sky"), "Sky and weather");
    assert.equal(P.tr("help.sky"), "Off: no sky behind the dashboard and no puddles. The dashboard keeps its own background. The weather strip stays, and the shows still play and still follow the real weather.");
    assert.equal(P.tr("skyBothOff"), "The sky and the shows are both off: only the weather strip shows.");
    assert.equal(P.tr("weatherNoSky"), "The strip and the shows follow this weather.");
    assert.equal(P.noSky({}), false);
    assert.equal(P.noSky({ sky: false }), true);
    assert.equal(P.noSky({ sky: "no" }), false, "only false turns it off, as on the card");
  });
  test("with the sky off the texts say the same without the sky; with it on, as before", () => {
    assert.equal(P.skyTr("help.seasonal", {}, false), "Off: no shows; the sky stays");
    assert.equal(P.skyTr("help.seasonal", {}, true), "Off: no shows; the weather strip stays");
    assert.equal(P.skyTr("label.feels_like", {}, true), "Use the \"feels like\" temperature");
    assert.equal(P.skyTr("label.intensity", {}, true), P.tr("label.intensity"), "a key without its own text: the usual one");
    assert.equal(P.skyTr("noWeather", {}, true), "No weather entity found. The shows play as under a clear sky and the strip says \"No weather entity\". To add one: Settings, Devices & services, Add integration, then a weather integration (for example Met.no or Open-Meteo).");
    assert.match(P.skyTr("noWeatherId", { id: "weather.x" }, true), /weather\.x was not found.*strip shows "Weather unavailable".*neutral weather/);
    assert.match(P.skyTr("noSun", { id: "sun.sun" }, true), /Sun integration.*location.*Settings, Devices & services, Add integration, Sun/);
    assert.match(P.skyTr("reducedNote", {}, true), /plays no shows here\. The ▶ preview/);
    const skyWords = /colour|\bthe sky\b|sky's/i;
    for (const k of Object.keys(P.TEXT).filter((x) => x.endsWith("NoSky"))) assert.doesNotMatch(P.TEXT[k], skyWords, k);
    for (const k of ["help.seasonal", "upOff", "upNoEveryday", "reducedNote", "noWeather", "noWeatherId", "capTemp", "noSun", "val.feelsOn", "val.feelsOff", "label.feels_like"]) assert.ok(P.TEXT[`${k}NoSky`], `${k} has a text without the sky`);
  });
  test("the closed headers, the notes and the panel's line follow the sky", () => {
    const h = { states: { "weather.home": { state: "sunny", attributes: { friendly_name: "Home" } } } };
    assert.equal(P.skyValue({ sky: false, intensity: 80, versions: { intensity: 2 } }), "Off: the dashboard keeps its own background");
    assert.equal(P.weatherValue({ entity: "weather.home", sky: false }, h), "Home (weather.home) · \"feels like\" on");
    assert.equal(P.weatherValue({ entity: "weather.home", sky: false, feels_like: false }, h), "Home (weather.home) · \"feels like\" off");
    assert.deepEqual(P.weatherNotes({ entity: "weather.home", sky: false }, h).map((n) => n.text), ["weather.home gives no temperature, so the shows take the \"cool\" band and the weather strip shows no temperature."]);
    const n = DAY.num(2026, 12, 2);
    const off = P.strip({ sky: false, seasonal: false }, n, "en");
    assert.equal(off.sky, false);
    assert.equal(P.everydayLine(off), "Shows are switched off. The weather strip stays.");
    assert.equal(P.everydayLine(P.strip({ sky: false, shows: { cultures: [], everyday: Object.fromEntries(EVERYDAY.map((id) => [id, false])) } }, n, "en")), "No everyday show is on: the 30 days left free have no show.");
    assert.equal(P.strip({}, n, "en").sky, true);
  });
});

// The words: the user chooses calendars, never countries (docs/DECISIONS.md,
// 11 December 2026). Config keys and code names keep "country" and "cultures".
describe("calendars, not countries", () => {
  test("no text of the editor, the today card or its pointer says country", async () => {
    const today = (await T.TODAY.load()).pure.TODAY_TEXT;
    for (const [where, table] of [["editor", P.TEXT], ["today", today]]) for (const [k, v] of Object.entries(table)) assert.doesNotMatch(String(v), /countr/i, `${where} ${k}`);
    const entries = window.customCards.filter((c) => /skyfolk/.test(c.type));
    assert.ok(entries.length >= 2);
    for (const e of entries) assert.doesNotMatch(`${e.name} ${e.description}`, /countr/i, e.type);
    assert.equal(P.tr("countries"), "Calendars");
    assert.equal(P.tr("addCountryLabel"), "Add a calendar");
  });
});

// A view's own background wins over the sky (docs/DECISIONS.md, "The sky",
// 10 December 2026): the editor reads it, from the view's configuration or
// the page, and says so under the switch; it writes nothing.
describe("the view's own background", () => {
  test("the line and the closed header's note", () => {
    assert.equal(P.tr("viewBackground"), "This view has its own background image, which covers the sky.");
    assert.equal(P.tr("val.viewBackground"), "Covered by the view's background image");
    assert.equal(P.TEXT["warn.viewBackground"], undefined, "a state the user chose, not a warning");
  });
  // The steps name Home Assistant's own controls, as its frontend words them
  // (en: menu.configure_ui, edit_view.edit, edit_view.tab_background,
  // edit_view.background.image, picture-upload.clear_picture: the button
  // under the Background image picker once a picture is set,
  // ha-media-item-picker.ts; edit_view.background.opacity).
  test("its tooltip: the two ways out, the steps in Home Assistant's words", () => {
    assert.equal(P.tr("vbTip.off"), "Turn off the sky");
    const steps = [1, 2, 3, 4, 5].map((i) => P.tr(`vbTip.step${i}`)).join(" ");
    for (const w of ["Edit dashboard", "Edit view", "Background tab", "Background image", "Clear picture", "Background opacity", "Save", "Done"]) assert.ok(steps.includes(w), w);
    assert.equal(P.TEXT["vbTip.step6"], undefined, "five steps");
    // Home Assistant paints the image in full at an opacity of 0
    // (hui-view-background.ts sets no opacity then): never offered as a way out
    assert.doesNotMatch(steps, /opacity to 0\b/);
  });
  // The rule itself (viewHasBackground, pageViewBackground): the core's,
  // shared with the card (tests/unit/view-background.test.mjs).
  test("the editor only reads the page: no style is set, nothing on <html>", () => {
    const src = fs.readdirSync(EDITOR_SRC).filter((f) => f.endsWith(".js")).map((f) => fs.readFileSync(path.join(EDITOR_SRC, f), "utf8")).join("\n");
    assert.doesNotMatch(src, /setProperty\(\s*["'`]--view-background/);
    assert.doesNotMatch(src, /documentElement\.style/);
  });
});
