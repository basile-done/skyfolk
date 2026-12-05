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
import { T } from "./env.mjs";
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
  test("a new card starts with its home's calendar (hass.config.country); Romania and an unknown country stay as today", () => {
    const stub = (country) => T.SkyfolkCard.getStubConfig({ states: {}, config: country === undefined ? {} : { country } });
    assert.deepEqual(stub("RO"), {}, "Romania is what no shows.cultures means: nothing written");
    assert.deepEqual(stub("FR"), { shows: { cultures: ["france"] } });
    assert.deepEqual(stub("DE"), { shows: { cultures: ["germany"] } });
    assert.deepEqual(stub("nl"), { shows: { cultures: ["netherlands"] } }, "the code's case does not matter");
    assert.deepEqual(stub("US"), { shows: { cultures: ["usa"] } });
    assert.deepEqual(stub("RS"), { shows: { cultures: ["serbia"] } });
    assert.deepEqual(stub("IT"), { shows: { cultures: [] } }, "a country without a calendar: none ticked, the everyday shows still play");
    assert.deepEqual(stub(undefined), {}, "no country set: as today");
    assert.deepEqual(stub(""), {});
    for (const c of Object.keys(CULTURES)) assert.ok(T.CULTURE_COUNTRY[c], `${c} has a country`);
    for (const c of ["FR", "US", "IT"]) assert.deepEqual(canonical({ type: "custom:skyfolk-card", ...stub(c) }), { type: "custom:skyfolk-card", ...stub(c) }, `${c}: the stub is already the editor's canonical form`);
    for (const c of ["RO", "FR", "IT"]) assert.doesNotThrow(() => new T.SkyfolkCard().setConfig(stub(c)));
    assert.deepEqual(T.SkyfolkLegacyAlias.getStubConfig({ config: { country: "FR" } }), { shows: { cultures: ["france"] } }, "the alias inherits it");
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
  test("the picker entry links the README; no weather suggestion (not decided)", () => {
    const entry = window.customCards.find((c) => c.type === "skyfolk-card");
    assert.equal(entry.documentationURL, "https://github.com/basile-done/skyfolk#configuration");
    assert.equal("getEntitySuggestion" in entry, false);
  });
});

describe("the editor preview (core)", () => {
  test("once the window has started, motion stays forced until it ends, whatever the pick's two minutes", async () => {
    const play = T.SHOW.play, owner = T.SHOW.owner;
    let done;
    T.SHOW.play = () => new Promise((r) => { done = r; });
    T.SHOW.owner = () => ({});
    const tick = () => new Promise((r) => setTimeout(r, 450));
    try {
      T.editorPreview("mos-nicolae:day");
      await tick();
      assert.equal(typeof done, "function", "the window started");
      assert.equal(T.EDITOR_PICK.timer, 0, "no more looks while it runs");
      assert.equal(T.EDITOR_PICK.until, Infinity, "no expiry while it runs");
      await tick();
      await tick();
      assert.equal(T.SHOW.force, true, "still forced in the middle of the window");
      assert.equal(T.EDITOR_PICK.pick, "mos-nicolae:day");
      done(true);
      await tick();
      assert.equal(T.SHOW.force, false, "the force goes when the window ends");
      assert.equal(T.EDITOR_PICK.pick, null);
      // a window that could not start: tried again, the pick's own deadline back
      T.editorPreview("ignat:day");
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
      T.editorPreview("mos-nicolae:day");
      await tick();
      assert.equal(played.length, 0, "not while a dialog is open");
      T.DIALOG.open = false;
      const sh = new T.SkyfolkEditorShell();
      T.EDITOR.shells.add(sh);
      await tick();
      assert.equal(played.length, 0, "not while an editor is on the page");
      T.EDITOR.shells.delete(sh);
      await tick();
      assert.deepEqual(played, [["mos-nicolae:day", undefined]], "the owner is looked up when it plays (cards are rebuilt after Save)");
      await tick();
      assert.equal(played.length, 1, "once");
      assert.deepEqual(forcedAt[0], [true, false], "the preview plays with motion forced, even where reduced would say yes");
      assert.equal(T.SHOW.force, false, "forcing ends with the preview");
      assert.equal(T.EDITOR_PICK.timer, 0, "nothing left running");
      // a pick that cannot play now (a phase, a file not here) is kept and tried again later
      answer = false;
      T.EDITOR_PICK.AGAIN = 100;
      T.editorPreview("ignat:day");
      await tick();
      assert.equal(played.length, 2);
      assert.equal(T.EDITOR_PICK.pick, "ignat:day");
      answer = true;
      await tick();
      assert.equal(played.length, 3);
      assert.equal(T.EDITOR_PICK.pick, null);
      T.EDITOR_PICK.AGAIN = 10000;
      T.DIALOG.open = true;
      T.editorPreview("ignat:lead");
      T.editorPreview(null);
      assert.equal(T.EDITOR_PICK.pick, null);
      T.editorPreview("ignat:lead");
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
  { type: "custom:skyfolk-card", entity: "weather.x", sun: "sun.other", intensity: 0.8, feels_like: false, band_strength: 1.2, phase_strength: 0.5, seasonal: false, seasonal_run: 2, seasonal_pause: 10 },
  { type: "custom:skyfolk-card", sun: "sun.sun", intensity: 1, feels_like: true, band_strength: 1, phase_strength: 1, seasonal: true, seasonal_run: 1, seasonal_pause: 3, entity: "" },
  { shows: {} },
  { shows: { cultures: [] } },
  { shows: { cultures: ["romania"] } },
  { shows: { cultures: ["romania", "zz-other"] } },
  { shows: { cultures: [], holidays: { christmas: true, rusalii: false } } },
  { shows: { cultures: ["romania"], holidays: { rusalii: false, christmas: true }, everyday: { snowman: false } } },
  { shows: { cultures: ["zz-other", "romania", "romania"], holidays: { paste: false } } },
  { shows: { everyday: { snowman: true } } },
  { seasons: { snowman: false, christmas: false, rusalii: true } },
  { seasons: { christmas: false, rusalii: "yes" }, shows: { holidays: { christmas: true } } },
  { type: "custom:skyfolk-card", foo: 1, shows: { holidays: { "zz-future": true }, extra: 1 }, seasons: { "zz-old": false, ignat: false } },
  { type: "custom:skyfolk-card", grid_options: { columns: "full" }, visibility: [{ condition: "screen" }], view_layout: { position: "main" }, bands: { cold: 6 }, preview: { phase: "night" }, seasonal_preview: "christmas" },
];

describe("the canonical form", () => {
  test("a card straight from the picker stays type: custom:skyfolk-card; defaults are left out", () => {
    assert.equal(text(canonical({ type: "custom:skyfolk-card" })), '{"type":"custom:skyfolk-card"}');
    assert.equal(text(canonical(CASES[3])), '{"type":"custom:skyfolk-card"}');
    assert.equal(text(canonical({ shows: { cultures: ["romania"], holidays: { rusalii: true } } })), "{}");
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
        if (key === "shows" && Object.keys(k.shows).every((x) => x === "extra" || (x === "cultures" && k.shows.cultures.some((c) => !(c in CULTURES))))) continue;
        if (key === "seasons" && Object.keys(k.seasons).every((id) => !T.season(id))) continue;
        assert.notDeepEqual(behaviour(less), base, `${text(k)} without ${key}`);
      }
      for (const part of ["holidays", "everyday"]) for (const id of Object.keys((k.shows || {})[part] || {})) {
        if (!T.season(id)) continue;
        const less = JSON.parse(text(k));
        delete less.shows[part][id];
        assert.notDeepEqual(behaviour(less), base, `${text(k)} without shows.${part}.${id}`);
      }
      if (k.shows && k.shows.cultures && k.shows.cultures.every((c) => c in CULTURES)) {
        const less = JSON.parse(text(k));
        delete less.shows.cultures;
        assert.notDeepEqual(behaviour(less), base, `${text(k)} without shows.cultures`);
      }
    }
  });
  test("a known id under the wrong map is kept as it is (the card ignores it there too)", () => {
    const c = { shows: { holidays: { snowman: false }, everyday: { christmas: false } } };
    assert.equal(text(canonical(c)), text(c));
    assert.deepEqual(CHANGE.shows(c, { rusalii: false }).shows, { holidays: { rusalii: false, snowman: false }, everyday: { christmas: false } });
    assert.deepEqual(CHANGE.back(c).shows, c.shows);
    assert.deepEqual(CHANGE.cultures(c, []).shows, { cultures: [], holidays: { snowman: false }, everyday: { christmas: false } });
  });
  test("stable: the same choices give the same text, key for key", () => {
    assert.equal(text(canonical({ shows: { holidays: { rusalii: false, paste: false, christmas: false } } })), '{"shows":{"holidays":{"christmas":false,"paste":false,"rusalii":false}}}');
    assert.equal(text(canonical({ shows: { cultures: ["zz-b", "zz-a", "romania"] } })), '{"shows":{"cultures":["romania","zz-a","zz-b"]}}');
    assert.equal(text(canonical({ shows: { everyday: { snowman: false }, holidays: { rusalii: false }, cultures: [] } })),
      `{"shows":{"cultures":[],"everyday":{"snowman":false}}}`);
    // the old seasons: moves into shows, in the README's place
    assert.equal(text(canonical({ type: "custom:skyfolk-card", entity: "weather.home", seasons: { snowman: false, rusalii: false }, seasonal_run: 2 })),
      '{"type":"custom:skyfolk-card","entity":"weather.home","shows":{"holidays":{"rusalii":false},"everyday":{"snowman":false}},"seasonal_run":2}');
    assert.equal(text(canonical(CASES[14])), '{"type":"custom:skyfolk-card","foo":1,"shows":{"holidays":{"ignat":false,"zz-future":true},"extra":1},"seasons":{"zz-old":false}}');
    assert.equal(text(canonical(CASES[15])), text(CASES[15]), "Home Assistant's keys and the options without a control are kept as they are");
  });
  test("what the editor cannot read is left byte for byte, and the editor says so", () => {
    for (const c of [{ shows: "romania", seasons: { snowman: false } }, { shows: { cultures: "romania" } }, { shows: { holidays: { christmas: "no" } }, seasons: { rusalii: false } }, { seasons: "all" }]) {
      assert.equal(P.readable(c), false);
      assert.equal(text(canonical(c)), text(c));
      assert.equal(CHANGE.shows(c, { rusalii: false }), c);
      assert.equal(CHANGE.cultures(c, []), c);
      assert.equal(CHANGE.back(c), c);
      assert.equal(summary(c), null);
      const r = CHANGE.option(c, "intensity", 0.5);
      assert.deepEqual(r, { ...c, intensity: 0.5 }, "other options still change");
      assert.equal(text(r.shows), text(c.shows));
    }
  });
});

describe("the changes", () => {
  const start = { type: "custom:skyfolk-card", entity: "weather.home" };
  test("tick off and on again: the starting text", () => {
    const off = CHANGE.shows(start, { rusalii: false });
    assert.equal(text(off), '{"type":"custom:skyfolk-card","entity":"weather.home","shows":{"holidays":{"rusalii":false}}}');
    assert.equal(text(CHANGE.shows(off, { rusalii: true })), text(start));
    const snow = CHANGE.shows(start, { snowman: false });
    assert.deepEqual(snow.shows, { everyday: { snowman: false } });
    assert.equal(text(CHANGE.shows(snow, { snowman: true })), text(start));
  });
  test("a holiday outside the calendars writes true, one inside writes false", () => {
    const none = CHANGE.cultures(start, []);
    assert.deepEqual(none.shows, { cultures: [] });
    assert.deepEqual(CHANGE.shows(none, { christmas: true }).shows, { cultures: [], holidays: { christmas: true } });
    assert.deepEqual(CHANGE.shows(start, { christmas: false }).shows, { holidays: { christmas: false } });
    assert.deepEqual(CHANGE.shows(start, { "zz-unknown": false }), start, "an unknown id changes nothing");
  });
  test("check all and uncheck all act on the ids given (the rows the filter leaves)", () => {
    const rows = P.holidayRows(start, DAY.num(2026, 12, 1), "en"), q = P.fold("sf");
    const ids = rows.filter((r) => r.hay.includes(q)).map((r) => r.id);
    assert.deepEqual(ids.sort(), ["sf-andrei", "sf-ilie", "sf-maria"]);
    const off = CHANGE.shows(start, Object.fromEntries(ids.map((id) => [id, false])));
    assert.deepEqual(off.shows, { holidays: { "sf-andrei": false, "sf-ilie": false, "sf-maria": false } });
    const allOn = CHANGE.shows(CHANGE.cultures(start, []), Object.fromEntries(HOLIDAYS.map((id) => [id, true])));
    assert.deepEqual(Object.keys(allOn.shows.holidays).sort(), HOLIDAYS.slice().sort(), "check all with no calendar: a list of today's holidays");
    assert.equal(text(CHANGE.shows(off, Object.fromEntries(ids.map((id) => [id, true])))), text(start));
  });
  test("changing calendars keeps the changes that still differ and drops the others; Back removes them all", () => {
    const own = CHANGE.shows(start, { rusalii: false });
    // to no calendar: rusalii is off anyway, so the change goes
    assert.deepEqual(CHANGE.cultures(own, []).shows, { cultures: [] });
    // to two calendars: still a change
    assert.deepEqual(CHANGE.cultures(own, ["romania", "zz-other"]).shows, { cultures: ["romania", "zz-other"], holidays: { rusalii: false } });
    // a holiday ticked by hand outside the calendars stays when Romania is ticked off, goes when it is ticked on
    const none = CHANGE.shows(CHANGE.cultures(start, []), { christmas: true });
    assert.equal(text(CHANGE.cultures(none, ["romania"])), text(start));
    assert.deepEqual(CHANGE.cultures(none, []).shows, { cultures: [], holidays: { christmas: true } });
    // Back: every holiday as the calendars say; everyday changes and unknown ids stay
    const many = CHANGE.shows({ ...start, seasons: { "zz-old": true } }, { rusalii: false, christmas: false, snowman: false });
    assert.equal(text(CHANGE.back(many)), '{"type":"custom:skyfolk-card","entity":"weather.home","shows":{"everyday":{"snowman":false}},"seasons":{"zz-old":true}}');
  });
  test("a regional holiday the calendar does not preselect: unticked, not a change, ticked by hand, kept when the calendar goes", () => {
    const pt = CHANGE.cultures(start, ["portugal"]), n = DAY.num(2026, 12, 1);
    assert.deepEqual(pt.shows, { cultures: ["portugal"] });
    const r = P.holidayRows(pt, n, "en").find((x) => x.id === "sao-joao-pt");
    assert.deepEqual([r.on, r.changed], [false, false], "a regional row is unticked and not a change");
    assert.ok(P.holidayRows(pt, n, "en").find((x) => x.id === "reis-pt").on, "a nationwide one is ticked");
    assert.equal(summary(pt).label, "Portugal");
    assert.equal(summary(pt).changed, 0);
    const ticked = CHANGE.shows(pt, { "sao-joao-pt": true });
    assert.deepEqual(ticked.shows, { cultures: ["portugal"], holidays: { "sao-joao-pt": true } });
    assert.deepEqual(summary(ticked).label, "Portugal (custom)");
    assert.equal(P.tr("backTo", { name: CULTURES.portugal }), "Back to Portugal", "the editor offers Back while summary says changed");
    assert.equal(P.holidayRows(ticked, n, "en").find((x) => x.id === "sao-joao-pt").changed, true);
    assert.equal(text(CHANGE.back(ticked)), text(pt), "Back removes it");
    // Check all with a region chip: the rows the chip leaves
    const norte = P.holidayRows(pt, n, "en").filter((x) => x.regions.includes("Norte")).map((x) => x.id);
    assert.ok(norte.includes("sao-joao-pt"));
    assert.equal(CHANGE.shows(pt, Object.fromEntries(norte.map((id) => [id, true]))).shows.holidays["sao-joao-pt"], true);
    // Portugal unticked: the hand-ticked regional holiday stays; the untouched ones go off with it
    assert.deepEqual(CHANGE.cultures(ticked, []).shows, { cultures: [], holidays: { "sao-joao-pt": true } });
  });
  test("options: a default is left out, a cleared entity is removed, numbers go on their step and in range", () => {
    assert.equal(text(CHANGE.option(start, "entity", "")), '{"type":"custom:skyfolk-card"}');
    assert.equal(text(CHANGE.option(start, "entity", undefined)), '{"type":"custom:skyfolk-card"}');
    assert.equal(text(CHANGE.option(start, "intensity", 1)), text(start));
    assert.equal(CHANGE.option(start, "intensity", 0.83).intensity, 0.83, "taken as typed: the card clamps what it reads");
    assert.equal(CHANGE.option(start, "seasonal_pause", "7.3").seasonal_pause, 7.3);
    for (const v of [11, 0, "0.", "", undefined, null, "abc", NaN]) assert.equal(CHANGE.option(start, "seasonal_run", v), start, `${v}: being typed, nothing changes`);
    assert.equal(text(CHANGE.option(start, "sun", "")), text(start), "the sun cleared: sun.sun, not written");
    assert.equal(text(CHANGE.option(start, "seasonal", false)), '{"type":"custom:skyfolk-card","entity":"weather.home","seasonal":false}');
    assert.equal(text(CHANGE.option({ type: "custom:skyfolk-card", seasonal_pause: 5 }, "intensity", 0.5)), '{"type":"custom:skyfolk-card","intensity":0.5,"seasonal_pause":5}', "a new key goes where the README puts it");
  });
  test("the old seasons: moves on the first change, and is untouched without one", () => {
    const old = { type: "custom:skyfolk-card", seasons: { snowman: false, christmas: false, ignat: true } };
    const next = CHANGE.option(old, "intensity", 0.5);
    assert.equal(text(next), '{"type":"custom:skyfolk-card","intensity":0.5,"shows":{"holidays":{"christmas":false},"everyday":{"snowman":false}}}');
    assert.deepEqual(behaviour({ ...next, intensity: 1 }).all, behaviour(old).all);
    assert.equal(text(old), '{"type":"custom:skyfolk-card","seasons":{"snowman":false,"christmas":false,"ignat":true}}', "the given object is not changed");
  });
  test("effective values for the forms: the defaults filled in", () => {
    const e = P.effective({ intensity: 0.5 });
    assert.equal(e.intensity, 0.5);
    assert.equal(e.feels_like, true);
    assert.equal(e.entity, "");
    assert.deepEqual(e.cultures, ["romania"]);
    assert.deepEqual(P.alsoYaml(CASES[15]), ["bands", "preview", "seasonal_preview"]);
    assert.deepEqual(P.alsoYaml(CASES[14]), [], "keys of other tools are kept silently");
    assert.deepEqual(P.alsoYaml({ card_mod: { style: "" }, bands: {} }), ["bands"]);
  });
});

describe("the label", () => {
  test("Romania, Romania (custom) or custom, and the counts", () => {
    const n = ROMANIA.length, all = HOLIDAYS.length;
    assert.equal(summary({}).label, "Romania");
    assert.equal(summary({}).text, `Romania · ${n} of ${all} holidays · ${EVERYDAY_TEXT}`);
    assert.equal(summary({ shows: { holidays: { rusalii: false } } }).label, "Romania (custom)");
    assert.equal(summary({ shows: { holidays: { rusalii: false } } }).text, `Romania (custom) · ${n - 1} of ${all} holidays · ${EVERYDAY_TEXT}`);
    assert.equal(summary({ seasons: { rusalii: false } }).label, "Romania (custom)", "the old seasons: counts as changes");
    assert.equal(summary({ shows: { everyday: { snowman: false } } }).label, "Romania", "everyday shows do not make a calendar custom");
    assert.equal(summary({ shows: { everyday: { snowman: false } } }).everyday, EVERYDAY.length - 1);
    assert.equal(summary({ shows: { cultures: [] } }).label, "custom");
    assert.equal(summary({ shows: { cultures: [], holidays: { christmas: true } } }).label, "custom");
    assert.equal(summary({ shows: { cultures: ["romania", "zz-other"] } }).label, "custom");
  });
});

describe("the rows", () => {
  const row = (id, y, m, d, cfg = {}) => P.holidayRows(cfg, DAY.num(y, m, d), "en-GB").find((r) => r.id === id);
  test("the next main day, before, on and after the day, across New Year, both Easters", () => {
    assert.equal(row("mos-nicolae", 2026, 12, 1).next, DAY.num(2026, 12, 6));
    assert.equal(row("mos-nicolae", 2026, 12, 6).next, DAY.num(2026, 12, 6), "on the day: that day");
    assert.equal(row("mos-nicolae", 2026, 12, 7).next, DAY.num(2027, 12, 6), "after the day: next year's");
    assert.equal(row("christmas", 2026, 12, 30).next, DAY.num(2027, 12, 25));
    assert.equal(row("anul-nou", 2027, 1, 1).next, DAY.num(2026, 12, 31), "its days cross New Year");
    assert.equal(row("anul-nou", 2027, 1, 2).next, DAY.num(2027, 12, 31));
    assert.equal(row("paste", 2027, 1, 1).next, T.CALENDAR.orthodoxEaster(2027));
    assert.equal(row("florii", 2027, 1, 1).next, T.CALENDAR.orthodoxEaster(2027) - 7);
    assert.equal(row("paste", 2027, 5, 3).next, T.CALENDAR.orthodoxEaster(2027), "Easter Monday: still this Easter's days");
    assert.notEqual(T.CALENDAR.orthodoxEaster(2027), T.CALENDAR.westernEaster(2027));
  });
  test("the second line: the date in the viewer's language, days before and after, phases in words", () => {
    assert.match(row("mos-nicolae", 2026, 12, 1).line, /^Sun,? 6 Dec 2026 · 2 days before, 2 after$/);
    assert.match(row("christmas", 2026, 12, 1).line, /25 Dec 2026 · 4 days before, 3 after$/);
    assert.match(row("rusalii", 2027, 1, 1).line, /20.*21 Jun 2027/, "a day part of two days is a range");
    const ro = P.holidayRows({}, DAY.num(2026, 12, 1), "ro").find((r) => r.id === "mos-nicolae");
    assert.match(ro.line, /dec\.? 2026/i, "the month follows the language");
    assert.equal(P.localeOf({ locale: { language: "xx-not a tag" } }), "en");
    assert.equal(P.localeOf({ locale: { language: "ro" } }), "ro");
    assert.equal(P.phasesText("day", ["dusk", "night"]), "the day: from dusk");
    assert.equal(P.phasesText("lead", ["night"]), "the lead-up: night only");
    assert.equal(P.phasesText("after", ["dawn", "dusk"]), "the afterglow: dawn, dusk only");
    for (const s of SEASONS.filter((x) => !T.isEveryday(x))) for (const p of ["lead", "day", "after"]) if (s.parts[p].phases) assert.match(row(s.id, 2026, 12, 1).line, /: (from|.* only)/, s.id);
  });
  test("tags, changed, ON NOW, parts", () => {
    const r = row("ziua-nationala", 2026, 12, 1);
    assert.deepEqual(r.tags, ["Romania"]);
    assert.equal(r.now, true, "the day plays");
    assert.equal(row("sf-andrei", 2026, 12, 1).now, false, "its afterglow is behind 1 Decembrie's day");
    assert.equal(row("sf-andrei", 2026, 12, 1, { shows: { holidays: { "ziua-nationala": false } } }).now, true);
    assert.equal(row("ziua-nationala", 2026, 12, 1, { shows: { holidays: { "ziua-nationala": false } } }).now, false, "unticked: not playing");
    assert.equal(row("ziua-nationala", 2026, 12, 1, { seasonal: false }).now, false, "shows off: nothing plays");
    assert.equal(row("christmas", 2026, 12, 21).now, true);
    assert.equal(row("ignat", 2026, 12, 21).now, false, "Ignat's afterglow is behind Christmas's lead-up");
    assert.equal(P.holidayRows({}, DAY.num(2026, 12, 21), "en").filter((x) => x.now).length, 1);
    assert.deepEqual(P.playingOn({}, DAY.num(2026, 7, 1)), [], "nothing on a date without a holiday");
    assert.equal(row("rusalii", 2026, 12, 1, { shows: { holidays: { rusalii: false } } }).changed, true);
    assert.equal(row("rusalii", 2026, 12, 1, { shows: { holidays: { rusalii: false } } }).on, false);
    assert.equal(row("rusalii", 2026, 12, 1).changed, false);
    assert.deepEqual(row("christmas", 2026, 12, 1).parts, ["lead", "day", "after"]);
    const dusk = T.makeSeason({ id: "zz-dusk", date: T.DATE.fixed(9, 9), parts: { day: { phases: ["dusk", "night"] } } });
    assert.equal(P.partOff(dusk, "day", "morning"), "the day: from dusk", "a part that cannot play now says why");
    assert.equal(P.partOff(dusk, "day", "night"), null);
    assert.equal(P.partOff(dusk, "lead", "morning"), null);
    assert.equal(P.partOff(dusk, "day", null), null, "no card on the page: not known, not off");
    const named = [...new Set(T.SHOW_FACTS.flatMap((f) => f.region || []))].filter((r) => r !== "nationwide").sort((a, b) => a.localeCompare(b));
    assert.deepEqual(P.regionsOf(), ["nationwide", ...named], "the chips read the region fact: nationwide first, then the regions");
    assert.deepEqual(P.regionsOf([]), P.regionsOf(), "no calendar ticked: every region");
    assert.deepEqual(P.regionsOf(["romania"]), ["nationwide", ...named.filter((r) => T.SHOW_FACTS.some((f) => (f.cultures || []).includes("romania") && [].concat(f.region || []).includes(r)))], "Romania's regions");
    assert.deepEqual(P.regionsOf(["france"]), ["nationwide"], "France's holidays name no region yet");
    assert.ok(!P.regionsOf(["usa"]).includes("Maramureș"), "another calendar's regions are not listed");
    assert.ok(named.includes("Maramureș") && named.includes("Dobrogea"));
    assert.deepEqual(P.regionOf("caloianul"), ["Muntenia", "Dobrogea"]);
    assert.deepEqual(row("caloianul", 2026, 12, 1).tags, ["Romania", "Muntenia", "Dobrogea"], "a region is a tag");
    assert.deepEqual(row("ignat", 2026, 12, 1).tags, ["Romania"], "nationwide is no tag, only a chip");
    assert.ok(row("ignat", 2026, 12, 1).hay.includes("nationwide"), "searchable by its chip's name");
    assert.equal(P.regionName("nationwide"), "Nationwide");
    assert.deepEqual(P.playingOn({}, DAY.num(2027, 3, 8)), ["martisor", "opt-martie"], "ON NOW marks every show that takes turns that day");
  });
  test("the \"they take turns\" note: a row whose next main day another ticked show shares", () => {
    const r = row("opt-martie", 2027, 1, 1);
    assert.deepEqual(r.turns, ["martisor"]);
    assert.match(r.line, / · shares its day with Mărțișor: they take turns$/);
    assert.deepEqual(row("martisor", 2027, 1, 1).turns, ["opt-martie"], "both rows say it");
    assert.deepEqual(row("junii-brasovului", 2027, 1, 1).turns.sort(), ["sambra-oilor", "tanjaua"], "three on one day (Sunday after Easter 2027)");
    assert.match(row("junii-brasovului", 2027, 1, 1).line, /with Sâmbra oilor and Tânjaua de pe Mara: they take turns/);
    assert.deepEqual(row("opt-martie", 2027, 1, 1, { shows: { holidays: { martisor: false } } }).turns, [], "only with a ticked show");
    assert.deepEqual(row("opt-martie", 2027, 1, 1, { shows: { holidays: { "opt-martie": false } } }).turns, ["martisor"], "an unticked row still says what ticking it would share");
    assert.deepEqual(row("mos-nicolae", 2026, 12, 1).turns, []);
    assert.doesNotMatch(row("mos-nicolae", 2026, 12, 1).line, /turns/);
    assert.deepEqual(row("opt-martie", 2027, 1, 1, { seasonal: false }).turns, [], "shows off: no ticked show to share with");
  });
  test("Coming up: the next 30 days from the core's agenda, runs of days, turns and what hides behind", () => {
    const up = P.comingUp({}, DAY.num(2026, 12, 2), "en-GB");
    assert.equal(P.UPCOMING, 30);
    assert.deepEqual(up.slice(2, 5).map((x) => [x.when.replace(/,/g, "").replace(/\s+/g, " "), x.text]), [
      ["Fri 4 Dec – Sat 5 Dec", "Moș Nicolae (lead-up)"], ["Sun 6 Dec", "Moș Nicolae"], ["Mon 7 Dec – Tue 8 Dec", "Moș Nicolae (afterglow)"],
    ]);
    assert.equal(up[0].text, "1 Decembrie (afterglow) · behind it: Sfântul Andrei (afterglow)");
    assert.ok(up.every((x) => x.start <= x.end && x.end < DAY.num(2026, 12, 2) + 30), "within the 30 days");
    assert.ok(up.some((x) => x.text === "Christmas"));
    const march = P.comingUp({}, DAY.num(2027, 3, 1), "en");
    assert.ok(march.some((x) => x.start === DAY.num(2027, 3, 8) && /^Mărțișor and 8 Martie take turns/.test(x.text)), "shows that share a day take turns");
    const may = P.comingUp({}, DAY.num(2031, 5, 1), "en", 1);
    assert.deepEqual(may.map((x) => x.text), ["Armindeni, Caloianul and Paparuda take turns"]);
    assert.ok(!P.comingUp({ shows: { holidays: { "mos-nicolae": false } } }, DAY.num(2026, 12, 2), "en").some((x) => /Moș Nicolae/.test(x.text)), "only the ticked shows");
    assert.deepEqual(P.comingUp({ seasonal: false }, DAY.num(2026, 12, 2), "en"), [], "shows off: nothing");
    assert.deepEqual(P.comingUp({ shows: { cultures: [] } }, DAY.num(2026, 12, 2), "en"), [], "no calendar: no holiday");
  });
  test("everyday shows: when they play, in words from their weather facts", () => {
    const rows = P.everydayRows({});
    assert.deepEqual(rows.map((r) => r.id), EVERYDAY);
    assert.equal(rows.find((r) => r.id === "snowman").line, "while it snows, on days without a holiday");
    assert.equal(P.conditionWords({ condition: ["clear-night", "sunny", "partlycloudy"], band: ["mild", "warm", "hot"], phase: ["night"] }), "while the weather is clear, sunny or partly cloudy, when it feels mild, warm or hot, at night, on days without a holiday", "a list of states or bands reads as one phrase");
    assert.equal(P.conditionWords({ family: ["clear"], phase: ["night"], band: ["warm"] }), "under a clear sky, when it feels warm, at night, on days without a holiday");
    assert.equal(P.everydayRows({ shows: { everyday: { snowman: false } } }).find((r) => r.id === "snowman").changed, true);
  });
  test("the search ignores case and accents", () => {
    assert.equal(P.fold("Sânziene"), "sanziene");
    assert.equal(P.fold("Moș Nicolae"), "mos nicolae");
    assert.equal(P.fold("Mărțișor"), "martisor");
    const rows = P.holidayRows({}, DAY.num(2026, 12, 1), "en");
    assert.deepEqual(rows.filter((r) => r.hay.includes(P.fold("SANZ"))).map((r) => r.id), ["sanziene"]);
    assert.ok(rows.filter((r) => r.hay.includes("romania")).length === ROMANIA.length, "the calendar's name is searched too");
  });
  test("the preview link: the dashboard's address with #sf_preview, edit mode dropped", () => {
    assert.equal(P.previewLink("http://ha:8123/lovelace/home?edit=1#x", "mos-nicolae:day"), "http://ha:8123/lovelace/home#sf_preview=mos-nicolae:day");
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
    for (const n of ["SEASONS", "CULTURES", "seasonOn", "preselected", "showsProblem", "CONFIG_DEFAULTS", "editorPreview", "NAMES", "DAY", "resolveAll", "SkyfolkCard"]) assert.ok(n in kit, n);
  });
});

describe("what the card needs and does not find", () => {
  const W = { state: "sunny", attributes: {} }, S = { state: "above_horizon", attributes: { elevation: 20, rising: true } };
  const N = { weather: null, weatherId: null, sun: null, sunWhy: null };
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
