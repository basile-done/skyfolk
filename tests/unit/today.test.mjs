// The "what's on today" card (docs/DECISIONS.md): the shell in the core and
// how it finds and loads skyfolk-today.js; the card's data side (what each
// phase explains for a lead-up, a day, an afterglow, shows taking turns, no
// show, the weather word), loaded through the shell's own loader with the
// real core; the build of its file; a scan of src/today/ for storage and
// requests; its editor, a pointer to the Skyfolk card's; and the rule that
// no card writes the dashboard (a scan of src/ and dist/).
import { test, describe, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { T, setHome } from "./env.mjs";
import { buildFiles, TODAY_FILE, TODAY_SRC, TODAY_WARN_KB } from "../../dev/build.mjs";

const { TODAY, DAY, makeSeason, DATE } = T;
const api = await TODAY.load();
const { whatsOn, phaseLines, summaryText, noneKey } = api.pure;
const SNOW = { phase: "afternoon", family: "snow", band: "freezing", condition: "snowy" };
const lines = (w, phase) => phaseLines(w).find((p) => p.phase === phase).lines;

describe("the today card's shell and file", () => {
  let real;
  afterEach(() => { if (real) { TODAY.importer = real; TODAY.p = null; real = null; } });
  test("registered with a picker entry (stub config {}, one line, no live preview); no sky of its own", () => {
    assert.equal(customElements.get(T.names.todayTag), T.SkyfolkTodayCard);
    assert.deepEqual(T.SkyfolkTodayCard.getStubConfig(), {});
    const e = window.customCards.find((c) => c.type === T.names.todayTag);
    assert.ok(e && e.preview === false && e.name === "Skyfolk: what's on today");
    assert.ok(e.description.length > 20 && !/\n/.test(e.description));
    assert.doesNotMatch(fs.readFileSync(path.join(TODAY_SRC, "10-today.js"), "utf8"), /LAYER_ID|SF\.paint|_paint/);
  });
  test("found next to the card with its query string; a failed import is tried again at another address; another version is refused", async () => {
    assert.equal(T.names.todayFile, TODAY_FILE.release);
    real = TODAY.importer;
    const calls = [];
    TODAY.p = null;
    TODAY.base = "http://ha/local/skyfolk/skyfolk.js?v=3";
    TODAY.importer = (url) => { calls.push(url); return Promise.reject(new Error("404")); };
    await assert.rejects(TODAY.load());
    await assert.rejects(TODAY.load());
    assert.match(calls[0], /^http:\/\/ha\/local\/skyfolk\/skyfolk-today\.js\?v=3(&sf_retry=\d+)?$/);
    assert.match(calls[1], /^http:\/\/ha\/local\/skyfolk\/skyfolk-today\.js\?v=3&sf_retry=\d+$/);
    TODAY.importer = () => Promise.resolve({ version: "0.0.0", default: () => ({}) });
    await assert.rejects(TODAY.load(), (e) => e.sfVersion === true);
    TODAY.base = T.url;
  });
  test(`the build: a module stating the version, its code a block of the toolkit; its size against the ${TODAY_WARN_KB} KB warning (a warning, as the build's, not a failure)`, (t) => {
    const f = buildFiles().find((x) => x.today);
    assert.equal(f.name, "skyfolk-today.js");
    assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}";$`, "m"));
    assert.match(f.text, /return TODAY_API;/);
    const size = Buffer.byteLength(f.text);
    t.diagnostic(`${f.name}: ${(size / 1024).toFixed(1)} KB (warning above ${TODAY_WARN_KB} KB)`);
    if (size > TODAY_WARN_KB * 1024) t.diagnostic(`warning: ${f.name} is above ${TODAY_WARN_KB} KB`);
    assert.ok(size > 0);
  });
  test("source rules: no storage, no request, no call to Home Assistant", () => {
    for (const file of fs.readdirSync(TODAY_SRC)) {
      const code = fs.readFileSync(path.join(TODAY_SRC, file), "utf8").replace(/^\s*\/\/.*$/gm, "");
      for (const re of [/localStorage|sessionStorage|indexedDB|caches\b|document\.cookie/, /\bfetch\(|XMLHttpRequest|WebSocket|import\(/, /callWS|callApi|callService|sendWS|subscribe/]) assert.doesNotMatch(code, re, file);
    }
  });
});

describe("what each phase explains", () => {
  test("a lead-up, the day and an afterglow (Moș Nicolae, 6 December)", () => {
    const lead = whatsOn(DAY.num(2026, 12, 5), {}, SNOW), day = whatsOn(DAY.num(2026, 12, 6), {}, SNOW), after = whatsOn(DAY.num(2026, 12, 7), {}, SNOW);
    assert.deepEqual(lead.shows.map((b) => [b.id, b.part, b.daysToDay]), [["mos-nicolae-ro", "lead", 1]]);
    assert.equal(summaryText(lead), "Moș Nicolae · lead-up");
    assert.deepEqual(lines(lead, "dawn"), ["Moș Nicolae: the lead-up, 1 day before the day."]);
    assert.deepEqual(lines(day, "night"), ["Moș Nicolae: the day itself."]);
    assert.deepEqual(lines(after, "morning"), ["Moș Nicolae: the afterglow, 1 day after the day."]);
    assert.deepEqual(phaseLines(day).map((p) => p.title), ["Dawn", "Morning", "Afternoon (now)", "Dusk", "Night"]);
  });
  test("shows taking turns (8 March: Mărțișor and 8 Martie), a day of several", () => {
    const w = whatsOn(DAY.num(2026, 3, 8), {}, SNOW);
    assert.equal(w.turns, true);
    assert.deepEqual(lines(w, "dusk"), ["Mărțișor and 8 Martie take turns, one run each.", "Mărțișor: the day itself, day 8 of 9.", "8 Martie: the day itself."]);
  });
  test("a show hidden by the overlap rule is named once, not in the phases", () => {
    const w = whatsOn(DAY.num(2026, 3, 10), {}, SNOW);
    assert.ok(w.hidden.some((b) => b.id === "opt-martie-ro" && b.part === "after"), JSON.stringify(w.hidden));
    assert.ok(!phaseLines(w).some((p) => p.lines.join(" ").includes("8 Martie")));
  });
  test("a part limited to some phases: nothing plays in the others, and everyday shows stay away", () => {
    const eve = makeSeason({ id: "test-eve", name: "Eve", date: DATE.fixed(7, 10), parts: { day: { phases: ["dusk", "night"] } } });
    const snow = makeSeason({ id: "test-snow", name: "Snowfolk", weather: { family: "snow" } });
    const w = whatsOn(DAY.num(2026, 7, 10), {}, SNOW, [eve, snow]);
    assert.deepEqual(lines(w, "morning"), ["Nothing plays now: Eve plays only at dusk and night. The holiday keeps everyday shows away all day."]);
    assert.deepEqual(lines(w, "dusk"), ["Eve: the day itself."]);
    assert.deepEqual(w.everyday, []);
  });
  // The everyday shows of the tests below: these two, however many the build has.
  const TWO = T.SEASONS.filter((s) => s.kind !== "weather" || ["snowman", "fireflies"].includes(s.id));
  test("no show: the everyday shows that may come, and whether the weather fits now (the weather word)", () => {
    const w = whatsOn(DAY.num(2026, 7, 1), {}, SNOW, TWO);
    assert.equal(summaryText(w), "No holiday today");
    assert.deepEqual(lines(w, "morning"), ["No holiday today.", "If the weather fits: Snowman while it snows."]);
    assert.deepEqual(lines(w, "afternoon"), ["No holiday today.", "If the weather fits: Snowman while it snows.", "Weather now: snow, feels freezing.", "The weather fits now: Snowman plays."]);
    const dry = whatsOn(DAY.num(2026, 7, 1), {}, { phase: "afternoon", family: "rain", band: "cool", condition: "rainy" }, TWO);
    assert.deepEqual(lines(dry, "afternoon").slice(2), ["Weather now: rain, feels cool.", "The weather does not fit any everyday show now."]);
    assert.match(lines(w, "night")[1], /^If the weather fits: Fireflies while the weather is clear night, sunny or partly cloudy, when it feels mild, warm or hot and Snowman while it snows\.$/);
    const none = whatsOn(DAY.num(2026, 7, 1), { shows: { everyday: { snowman: false, fireflies: false } } }, SNOW, TWO);
    assert.deepEqual(lines(none, "dawn"), ["No holiday today.", "No holiday and no everyday show at this time of day: only the sky."]);
  });
  test("many everyday shows: a few named and how many more; those that fit now take turns; the about view shows those only", () => {
    const many = [1, 2, 3, 4, 5].map((i) => makeSeason({ id: `test-m${i}`, name: `M${i}`, weather: { family: i < 3 ? "snow" : "rain" } }));
    const w = whatsOn(DAY.num(2026, 7, 1), {}, SNOW, many);
    assert.deepEqual(lines(w, "afternoon").slice(1), ["If the weather fits: 5 everyday shows can come, M1, M2, M3 and 2 more.", "Weather now: snow, feels freezing.", "The weather fits now: M1 and M2 take turns, one run each."]);
    assert.deepEqual(api.pure.aboutIds(w), ["test-m1", "test-m2"]);
    assert.deepEqual(api.pure.aboutIds(whatsOn(DAY.num(2026, 7, 1), {}, { ...SNOW, family: "clear", condition: "sunny" }, many)), [], "none fits: none described");
  });
  test("on a holiday the weather now is named only in the phase now, as its family and band", () => {
    const w = whatsOn(DAY.num(2026, 12, 6), {}, { ...SNOW, phase: "dusk" });
    assert.match(lines(w, "dusk")[1], /^Weather now: snow, feels freezing\. /);
    for (const p of ["dawn", "morning", "afternoon", "night"]) assert.ok(!lines(w, p).join(" ").includes("Weather"), p);
  });
  test("shows switched off, or the holiday switched off", () => {
    const off = whatsOn(DAY.num(2026, 12, 6), { seasonal: false }, SNOW);
    assert.equal(summaryText(off), "Shows are switched off");
    assert.deepEqual(lines(off, "dawn"), ["Shows are switched off on this card: only the sky plays."]);
    const w = whatsOn(DAY.num(2026, 12, 6), { shows: { holidays: { "mos-nicolae-ro": false } } }, SNOW);
    assert.ok(!w.shows.some((b) => b.id === "mos-nicolae-ro"));
  });
});

describe("the today card as the front of Skyfolk", () => {
  test("tapped, it says what today's shows are (their about files, asked for by id); with no calendar chosen it says so, and that the everyday shows still come", () => {
    const w = whatsOn(DAY.num(2026, 12, 6), {}, SNOW);
    assert.deepEqual(api.pure.aboutIds(w), ["mos-nicolae-ro"]);
    const turns = whatsOn(DAY.num(2026, 3, 8), {}, SNOW);
    assert.deepEqual(turns.shows.map((a) => a.name), ["Mărțișor", "8 Martie"]);
    const free = whatsOn(DAY.num(2026, 7, 1), {}, SNOW, T.SEASONS.filter((s) => s.kind !== "weather" || ["snowman", "fireflies"].includes(s.id)));
    assert.deepEqual(api.pure.aboutIds(free).sort(), ["fireflies", "snowman"], "a day without a holiday: the everyday shows");
    const none = whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: [] } }, SNOW);
    assert.equal(none.noCountry, true);
    assert.equal(summaryText(none), "No calendar chosen");
    assert.equal(api.pure.TODAY_TEXT.noCountryLine, "No calendar is chosen, so no holiday plays; the everyday shows still come with their weather.");
    assert.equal(whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: [], holidays: { "mos-nicolae-ro": true } } }, SNOW).noCountry, false, "a holiday ticked by hand is a choice");
    assert.equal(whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: [] }, seasonal: false }, SNOW).noCountry, false, "shows off says so instead");
  });
  test("a home whose country has no calendar yet: the line and the dialog say so, naming the country, and give no instruction", () => {
    try {
      setHome("CG");
      const w = whatsOn(DAY.num(2026, 12, 6), {}, SNOW);
      assert.equal(w.noCountry, true, "a bare card follows no calendar there");
      assert.deepEqual(w.shows, [], "no holiday (Moș Nicolae is Romania's)");
      const t = api.pure.TODAY_TEXT;
      assert.equal(summaryText(w, { key: "noHome", vars: { name: "Congo - Brazzaville" } }), "No calendar for Congo - Brazzaville yet");
      assert.equal(summaryText(w, { key: "noHome0", vars: {} }), "No calendar for this home yet");
      assert.equal(t.noHomeLine, "Skyfolk has no calendar for {name} yet, so no holiday plays; the everyday shows still come with their weather.");
      assert.equal(t.noHome0Line, "Skyfolk has no calendar for this home yet, so no holiday plays; the everyday shows still come with their weather.");
      assert.equal(summaryText(whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: ["romania"] } }, SNOW), { key: "noHome", vars: { name: "x" } }).includes(" · the day"), true, "a calendar followed: its shows");
    } finally {
      setHome();
    }
  });
  test("noneKey: no calendar chosen, the home's uncovered country named in its language, or this home", () => {
    const h = (language) => ({ locale: { language } });
    try {
      assert.deepEqual(noneKey(h("en")), { key: "noCountry", vars: {} }, "a covered home");
      setHome("CG");
      assert.deepEqual(noneKey(h("en")), { key: "noHome", vars: { name: "Congo - Brazzaville" } });
      assert.deepEqual(noneKey(h("fr")), { key: "noHome", vars: { name: "Congo-Brazzaville" } }, "in the home's language");
      assert.deepEqual(noneKey(h("not a language!")), { key: "noHome", vars: { name: "Congo - Brazzaville" } }, "a bad language: English");
      assert.deepEqual(noneKey(), { key: "noHome", vars: { name: "Congo - Brazzaville" } }, "no hass: English");
      setHome("AA");
      assert.deepEqual(noneKey(h("en")), { key: "noHome0", vars: {} }, "a country the browser cannot name");
      setHome(null);
      assert.deepEqual(noneKey(h("en")), { key: "noHome0", vars: {} }, "no country set: this home");
      setHome("XYZ");
      assert.deepEqual(noneKey(h("en")), { key: "noHome0", vars: {} }, "a country that is not a code: this home");
    } finally {
      setHome();
    }
  });
  test("the card's own words (its line and its dialog) give no instruction about editing the dashboard or a card; only its editor points to the settings", () => {
    for (const [k, v] of Object.entries(api.pure.TODAY_TEXT)) {
      if (k.startsWith("pointer.")) continue;
      assert.doesNotMatch(v, /\bedit|take control|\byaml\b|\bsave\b|setting|waiting/i, k);
    }
    for (const gone of ["setupText", "todayMode", "pendingText", "footText"]) assert.equal(api.pure[gone], undefined, gone);
    const code = fs.readFileSync(path.join(TODAY_SRC, "10-today.js"), "utf8");
    assert.doesNotMatch(code, /class="(note|pw)"/, "no closing note, no line about waiting settings");
  });
  test("a today card whose config holds a block it does not know (a leftover from 0.3.0) is accepted, and the block is ignored", () => {
    const TD = `custom:${T.names.todayTag}`, block = { id: "k1", path: ["views", 0, "cards", 0], config: { type: "custom:skyfolk-card", intensity: 0.4, shows: { cultures: [] } } };
    const leftover = { type: TD, save_to_skyfolk_card: block };
    const c = new T.SkyfolkTodayCard();
    assert.doesNotThrow(() => c.setConfig(leftover));
    const n = DAY.num(2026, 12, 6), w = whatsOn(n, T.todaySource(leftover, null)._config, SNOW);
    assert.deepEqual(w, whatsOn(n, T.todaySource({ type: TD }, null)._config, SNOW), "the settings in it are not applied");
    assert.equal(summaryText(w), "Moș Nicolae · the day", "its normal line, nothing about waiting settings");
  });
});

describe("its editor is a pointer to the Skyfolk card's editor", () => {
  const SKY = { type: "custom:skyfolk-card" }, TD = { type: `custom:${T.names.todayTag}` };
  // A page: the panel with Home Assistant's dashboard object (config and
  // mode), a view, and a today card in it, on the page (_live) while fn runs.
  function onPage(dash, mode, fn, index = 0) {
    const panel = { nodeType: 1, localName: "ha-panel-lovelace", lovelace: { config: dash, mode } };
    const view = { nodeType: 1, localName: "hui-view", index, parentNode: panel };
    const card = new T.SkyfolkTodayCard();
    card.parentNode = view;
    T.SkyfolkTodayCard._live.add(card);
    try {
      return fn();
    } finally {
      T.SkyfolkTodayCard._live.delete(card);
    }
  }
  const place = (lovelace) => api.pure.pointerPlace({ _lovelace: lovelace });
  const text = (p) => api.pure.pointerText(p);
  test("its element: no settings, no controls; it never fires config-changed and never loads the editor file", async () => {
    const el = T.SkyfolkTodayCard.getConfigElement();
    assert.equal(el.localName, T.names.todayEditorTag);
    assert.equal(customElements.get(T.names.todayEditorTag), T.SkyfolkTodayPointer);
    assert.ok(!(new T.SkyfolkTodayPointer() instanceof T.SkyfolkEditorShell));
    const real = T.EDITOR.importer, was = T.EDITOR.p, fetched = [], fired = [];
    T.EDITOR.importer = (url) => { fetched.push(url); return real(url); };
    T.EDITOR.p = null;
    try {
      const p = new T.SkyfolkTodayPointer();
      p.dispatchEvent = (e) => { fired.push(e); return true; };
      p.isConnected = true;
      p.setConfig(TD);
      p.lovelace = { views: [{ cards: [SKY, TD] }] };
      p.hass = { states: {} };
      p.connectedCallback();
      await T.TODAY.load();
      await new Promise((r) => setTimeout(r, 10));
      assert.match(p.shadowRoot.innerHTML, /This card has no settings of its own\. Skyfolk's settings \(weather, calendars, holidays, the sky\) are in the Skyfolk card on this view/);
      assert.doesNotMatch(p.shadowRoot.innerHTML, /<(input|button|select|ha-|textarea)/, "no controls");
      p.setConfig({ ...TD, save_to_skyfolk_card: { id: "x", path: [], config: {} } });
      await new Promise((r) => setTimeout(r, 10));
      assert.deepEqual(fired, [], "nothing handed to Home Assistant");
      assert.deepEqual(fetched, [], "the editor file is not fetched");
      assert.equal(T.EDITOR.p, null);
    } finally {
      T.EDITOR.importer = real;
      T.EDITOR.p = was;
    }
  });
  test("the cases: on this view (one, several), on another view, none, a strategy's or a generated dashboard, YAML, a dashboard it cannot read", () => {
    const lead = "This card has no settings of its own. ";
    const here = place({ views: [{ cards: [SKY, TD] }] });
    assert.deepEqual(here, { state: "here", n: 1, view: "1" });
    assert.deepEqual(text(here), [`${lead}Skyfolk's settings (weather, calendars, holidays, the sky) are in the Skyfolk card on this view: the card with the weather strip. Close this dialog, then select Edit on that card.`]);
    const many = place({ views: [{ cards: [SKY, TD, { type: "vertical-stack", cards: [SKY, { ...SKY, intensity: 0.5 }] }] }] });
    assert.equal(many.n, 3);
    assert.equal(text(many)[1], "This view has 3 Skyfolk cards; each has its own settings.");
    const other = place({ views: [{ cards: [TD] }, { title: "Garden", cards: [SKY] }] });
    assert.deepEqual(other, { state: "other", n: 1, view: "Garden" });
    assert.deepEqual(text(other), [`${lead}Skyfolk's settings (weather, calendars, holidays, the sky) are in the Skyfolk card on the view "Garden": the card with the weather strip. Close this dialog, go to that view, then select Edit on that card. Skyfolk plays only on views that have one.`]);
    assert.equal(text(place({ views: [{ cards: [TD] }, { path: "sky", cards: [SKY, SKY] }] }))[1], 'The view "sky" has 2 Skyfolk cards; each has its own settings.');
    const none = place({ views: [{ cards: [TD] }] });
    assert.deepEqual(none, { state: "none" });
    assert.deepEqual(text(none), [`${lead}There is no Skyfolk card on this dashboard yet. Add one: Add card, search for Skyfolk. It draws the sky behind the whole view. Its editor holds every setting.`]);
    const strategy = place({ strategy: { type: "original-states" } });
    assert.deepEqual(strategy, { state: "control" });
    assert.deepEqual(text(strategy), [`${lead}Skyfolk's settings are in the Skyfolk card. Take control of this dashboard first (Edit dashboard, then Take control), then edit the Skyfolk card.`]);
    const unknown = place(undefined);
    assert.deepEqual(unknown, { state: "unknown" });
    assert.deepEqual(text(unknown), [`${lead}Skyfolk's settings (weather, calendars, holidays, the sky) are in the Skyfolk card: the card with the weather strip. Close this dialog, then select Edit on that card.`]);
    assert.deepEqual(text({ state: "something else" }), text(unknown));
    // the page's own dashboard: its mode, and the view the card is in
    assert.deepEqual(onPage({ views: [{ cards: [SKY] }] }, "generated", () => place(undefined)), { state: "control" });
    assert.deepEqual(onPage({ views: [{ cards: [SKY] }] }, "storage", () => place(undefined)), { state: "here", n: 1, view: "1" });
    assert.deepEqual(onPage({ views: [{ cards: [SKY] }, { title: "B", cards: [TD] }] }, "storage", () => place({ views: [] }), 1), { state: "other", n: 1, view: "1" }, "the page's dashboard wins over the configuration handed to the editor; the view shown is the card's");
    const yaml = onPage({ views: [{ cards: [SKY] }] }, "yaml", () => place(undefined));
    assert.deepEqual(yaml, { state: "yaml" });
    assert.deepEqual(text(yaml), [`${lead}This dashboard is kept in YAML: Skyfolk's settings go in the Skyfolk card's entry (type: custom:skyfolk-card). The README lists every option.`]);
  });
  test("the pointer's words are in the today card's text table", () => {
    const keys = Object.keys(api.pure.TODAY_TEXT).filter((k) => k.startsWith("pointer."));
    assert.deepEqual(keys.sort(), ["pointer.control", "pointer.here", "pointer.many", "pointer.manyOther", "pointer.none", "pointer.other", "pointer.own", "pointer.unknown", "pointer.yaml"]);
  });
});

// The catalog review: a card may persist only its own config, through
// config-changed from its own editor. Nothing in Skyfolk saves the
// dashboard (docs/DECISIONS.md, "Why no extra requests").
describe("the cards write nothing", () => {
  const ROOT = path.resolve(TODAY_SRC, "..", "..");
  const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? files(path.join(dir, d.name)) : [path.join(dir, d.name)]));
  // A save or delete of the dashboard: Home Assistant's dashboard methods,
  // any lovelace config message type, the old transient key and moves, and
  // those names put together from pieces ("save" + "Config",
  // "lovelace/" + "config", ["lovelace", "config"].join("/"), a template).
  const Q = "[\"'`]";
  const WRITES = [
    /saveConfig|deleteConfig|save_to_skyfolk_card|dashMove|pendingMove/,
    /lovelace[/]config\b/,
    new RegExp(`(save|delete)${Q}\\s*\\+\\s*${Q}Config`),
    new RegExp(`(save|delete)\\$\\{[^}]*\\}Config|\\$\\{[^}]*\\}Config${Q}`),
    new RegExp(`lovelace\\/?${Q}\\s*\\+|${Q}lovelace${Q}\\s*,\\s*${Q}config${Q}`),
    new RegExp(`${Q}config\\/(save|delete)${Q}`),
  ];
  const writes = (s) => WRITES.find((r) => r.test(s));
  test("the rule catches the forms it is meant to", () => {
    const bad = [
      "lovelace.saveConfig(c)", "l.deleteConfig()", "{ type: \"lovelace/config" + "/save\", config }", "{ type: 'lovelace/config' }",
      "l[\"save\" + \"Config\"](c)", "l['delete' + 'Config']()", "l[`save` +`Config`]()", "l[`${\"save\"}Config`]()", "l[`save${\"\"}Config`]()",
      "type: \"lovelace/\" + \"config/save\"", "type: 'lovelace' + '/config'", "[\"lovelace\", \"config\", \"save\"].join(\"/\")", "x + \"config/save\"",
      "{ save_to_skyfolk_card: {} }", "dashMoveAll()", "pendingMove",
    ];
    for (const s of bad) assert.ok(writes(s), s);
    for (const s of ["setConfig(c)", "getConfig()", "this._config", "callWS({ type: \"history/history_during_period\" })", "lovelace.config.views", "\"config-changed\""]) assert.equal(writes(s), undefined, s);
  });
  test("no file in src/ or dist/ saves or deletes the dashboard, or names the old transient key", () => {
    const all = [...files(path.join(ROOT, "src")), ...files(path.join(ROOT, "dist"))];
    assert.ok(all.length > 100);
    for (const f of all) {
      const s = fs.readFileSync(f, "utf8"), r = writes(s);
      assert.equal(r, undefined, `${path.relative(ROOT, f)}: ${r && s.match(r)[0]}`);
    }
  });
  test("lovelaceOf finds Home Assistant's dashboard object by its config and mode (the outermost; the view it is in); a card in the dialog's preview has none", () => {
    const lovelace = { config: { views: [] }, mode: "storage" };
    const panel = { nodeType: 1, localName: "ha-panel-lovelace", lovelace };
    const view = { nodeType: 1, localName: "hui-view", index: 2, parentNode: panel, lovelace: { ...lovelace } };
    const card = new T.SkyfolkTodayCard();
    card.parentNode = view;
    assert.deepEqual(T.lovelaceOf(card), { lovelace, view: 2 });
    assert.equal(T.lovelaceOf(card).lovelace, lovelace, "the outermost (the panel's), not the view's copy");
    panel.lovelace = { config: { views: [] } };
    assert.equal(T.lovelaceOf(card).lovelace, view.lovelace, "an object without a mode is not the dashboard");
    assert.equal(T.lovelaceOf(new T.SkyfolkTodayCard()), null);
  });
});

// Shows without the sky (docs/DECISIONS.md): the lines that said "only the
// sky" say what is left.
describe("the today card with the sky off", () => {
  test("whatsOn says whether the sky is on; the lines without a show do not promise a sky", () => {
    const n = DAY.num(2026, 7, 1), cfg = { shows: { cultures: [], everyday: Object.fromEntries(SEASONS_EVERYDAY().map((id) => [id, false])) } };
    assert.equal(whatsOn(n, cfg, SNOW).sky, true);
    const w = whatsOn(n, { ...cfg, sky: false }, SNOW);
    assert.equal(w.sky, false);
    assert.ok(lines(whatsOn(n, cfg, SNOW), "afternoon").includes("No holiday and no everyday show at this time of day: only the sky."));
    assert.ok(lines(w, "afternoon").includes("No holiday and no everyday show at this time of day."));
    assert.deepEqual(lines(whatsOn(n, { seasonal: false }, SNOW), "night"), ["Shows are switched off on this card: only the sky plays."]);
    assert.deepEqual(lines(whatsOn(n, { seasonal: false, sky: false }, SNOW), "night"), ["Shows are switched off on this card, and the sky too: only the weather strip shows."]);
  });
});
function SEASONS_EVERYDAY() { return T.SEASONS.filter((s) => T.isEveryday(s)).map((s) => s.id); }
