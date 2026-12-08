// The "what's on today" card (docs/DECISIONS.md): the shell in the core and
// how it finds and loads skyfolk-today.js; the card's data side (what each
// phase explains for a lead-up, a day, an afterglow, shows taking turns, no
// show, the weather word), loaded through the shell's own loader with the
// real core; the build of its file; a scan of src/today/ for storage and
// requests.
import { test, describe, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { T } from "./env.mjs";
import { buildFiles, TODAY_FILE, TODAY_SRC, TODAY_WARN_KB } from "../../dev/build.mjs";

const { TODAY, DAY, makeSeason, DATE } = T;
const api = await TODAY.load();
const { whatsOn, phaseLines, summaryText } = api.pure;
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
  test("no show: the everyday shows that may come, and whether the weather fits now (the weather word)", () => {
    const w = whatsOn(DAY.num(2026, 7, 1), {}, SNOW);
    assert.equal(summaryText(w), "No holiday today");
    assert.deepEqual(lines(w, "morning"), ["No holiday today.", "If the weather fits: Snowman while it snows."]);
    assert.deepEqual(lines(w, "afternoon"), ["No holiday today.", "If the weather fits: Snowman while it snows.", "Weather now: snow, feels freezing.", "The weather fits now: Snowman plays."]);
    const dry = whatsOn(DAY.num(2026, 7, 1), {}, { phase: "afternoon", family: "rain", band: "cool", condition: "rainy" });
    assert.deepEqual(lines(dry, "afternoon").slice(2), ["Weather now: rain, feels cool.", "The weather does not fit any everyday show now."]);
    assert.match(lines(w, "night")[1], /^If the weather fits: Fireflies while the weather is clear night, sunny or partly cloudy, when it feels mild, warm or hot and Snowman while it snows\.$/);
    const none = whatsOn(DAY.num(2026, 7, 1), { shows: { everyday: { snowman: false, fireflies: false } } }, SNOW);
    assert.deepEqual(lines(none, "dawn"), ["No holiday today.", "No holiday and no everyday show at this time of day: only the sky."]);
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
  test("tapped, it says what today's shows are (their about files, asked for by id); with no country chosen it invites the user to pick one", () => {
    const w = whatsOn(DAY.num(2026, 12, 6), {}, SNOW);
    assert.deepEqual(api.pure.aboutIds(w), ["mos-nicolae-ro"]);
    const turns = whatsOn(DAY.num(2026, 3, 8), {}, SNOW);
    assert.deepEqual(turns.shows.map((a) => a.name), ["Mărțișor", "8 Martie"]);
    const free = whatsOn(DAY.num(2026, 7, 1), {}, SNOW);
    assert.deepEqual(api.pure.aboutIds(free).sort(), ["fireflies", "snowman"], "a day without a holiday: the everyday shows");
    const none = whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: [] } }, SNOW);
    assert.equal(none.noCountry, true);
    assert.equal(summaryText(none), "No country chosen: edit this card to pick one");
    assert.equal(whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: [], holidays: { "mos-nicolae-ro": true } } }, SNOW).noCountry, false, "a holiday ticked by hand is a choice");
    assert.equal(whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: [] }, seasonal: false }, SNOW).noCountry, false, "shows off says so instead");
  });
  test("its editor is the full editor, editing the Skyfolk card's options (the shell knows it is the today card's)", () => {
    const el = T.SkyfolkTodayCard.getConfigElement();
    assert.equal(el.localName, T.names.todayEditorTag);
    assert.equal(customElements.get(T.names.todayEditorTag), T.SkyfolkTodayEditorShell);
    assert.ok(new T.SkyfolkTodayEditorShell() instanceof T.SkyfolkEditorShell);
    assert.equal(new T.SkyfolkTodayEditorShell()._today, true);
    assert.equal(new T.SkyfolkEditorShell()._today, undefined, "the Skyfolk card's own editor keeps working as before");
    assert.doesNotThrow(() => new T.SkyfolkTodayCard().setConfig({ type: `custom:${T.names.todayTag}`, [T.PENDING_KEY]: { id: "x", path: [], config: { intensity: 0.5 } } }));
  });
  test("the editor's config for the dialog: the transient key only while the options differ from the Skyfolk card's", async () => {
    const P = (await T.EDITOR.load()).pure, target = { state: "ok", path: ["views", 0, "cards", 1], config: { type: "custom:skyfolk-card" } };
    const own = { type: `custom:${T.names.todayTag}`, grid_options: { columns: 6 } };
    assert.deepEqual(P.todayConfig(own, "k", target, { type: "custom:skyfolk-card" }), own, "nothing changed: the dialog's Save stays off");
    assert.deepEqual(P.todayConfig(own, "k", target, { type: "custom:skyfolk-card", intensity: 0.5 }), { ...own, [T.PENDING_KEY]: { id: "k", path: target.path, config: { type: "custom:skyfolk-card", intensity: 0.5 } } });
    assert.deepEqual(P.todayConfig({ ...own, [T.PENDING_KEY]: { id: "old" } }, "k", target, target.config), own, "an old key goes");
    assert.deepEqual(P.todayConfig(own, "k", { state: "none" }, { intensity: 0.5 }), own, "nowhere to write: nothing");
    assert.equal(P.yamlText({ type: "custom:skyfolk-card", intensity: 0.5, shows: { cultures: ["romania", "serbia/regional"], holidays: { "paques-fr": true } }, entity: "on", x: {} }),
      'type: custom:skyfolk-card\nintensity: 0.5\nshows:\n  cultures: [romania, serbia/regional]\n  holidays:\n    paques-fr: true\nentity: "on"\nx: {}');
  });
});

// The save path with a mock of Home Assistant's dashboard object (Lovelace:
// config, mode, saveConfig) above the card, as ha-panel-lovelace holds it.
describe("a Save reaches the Skyfolk card (core/77-dashboard.js)", () => {
  const SKY = { type: "custom:skyfolk-card" };
  // A page: the panel with its Lovelace object, a view, and the today card in it.
  function page(dash, o = {}) {
    const saved = [];
    const lovelace = { config: dash, mode: o.mode || "storage", saveConfig: async (c) => { saved.push(c); if (o.fail) throw new Error(o.fail); lovelace.config = c; } };
    const panel = { nodeType: 1, localName: "ha-panel-lovelace", lovelace };
    const view = { nodeType: 1, localName: "hui-view", index: 0, parentNode: panel, lovelace: { ...lovelace } };
    const card = new T.SkyfolkTodayCard();
    card.parentNode = view;
    card.isConnected = true;
    return { saved, lovelace, card };
  }
  const withKey = (id, config = { ...SKY, intensity: 0.4 }) => ({ type: `custom:${T.names.todayTag}`, [T.PENDING_KEY]: { id, path: ["views", 0, "cards", 0], config } });
  const wait = (ms = 40) => new Promise((r) => setTimeout(r, ms));
  const WAIT = T.DASH.WAIT, STABLE = T.DASH.STABLE;
  test("this page's key, saved by the dialog: moved into the Skyfolk card and taken away, in one more save; the panel's own dashboard object is used", async () => {
    T.DASH.WAIT = 5;
    T.DASH.STABLE = 0;
    try {
      const id = T.dashId();
      T.DASH.ids.add(id);
      const p = page({ views: [{ cards: [SKY, withKey(id)] }] });
      assert.equal(T.lovelaceOf(p.card).lovelace, p.lovelace, "the outermost (the panel's), not the view's copy");
      assert.equal(T.lovelaceOf(p.card).view, 0);
      p.card.setConfig(withKey(id));
      await wait();
      assert.equal(p.saved.length, 1);
      assert.deepEqual(p.saved[0], { views: [{ cards: [{ ...SKY, intensity: 0.4 }, { type: `custom:${T.names.todayTag}` }] }] }, "the today card stores nothing of its own");
      assert.equal(T.DASH.ids.has(id), false);
      assert.equal(T.DASH.status.has(id), false);
    } finally {
      T.DASH.WAIT = WAIT;
      T.DASH.STABLE = STABLE;
    }
  });
  test("the dialog's preview, or a key not saved yet: nothing is written; another page's key: never written here, the card says it waits", async () => {
    T.DASH.WAIT = 5;
    T.DASH.STABLE = 0;
    try {
      const id = T.dashId();
      T.DASH.ids.add(id);
      const p = page({ views: [{ cards: [SKY, { type: `custom:${T.names.todayTag}` }] }] });
      T.SkyfolkTodayCard._live.add(p.card); // the dashboard's card, without the key
      const preview = new T.SkyfolkTodayCard(); // the dialog's preview: no dashboard above it
      preview.isConnected = true;
      preview.setConfig(withKey(id));
      await wait();
      T.SkyfolkTodayCard._live.delete(p.card);
      assert.equal(p.saved.length, 0);
      assert.equal(T.DASH.ids.has(id), true, "kept for when the dialog saves");
      assert.equal(await T.dashMove(id, T.lovelaceOf(p.card)), "waiting", "the dashboard does not hold it yet, and the dialog is not known to be closed");
      const orphan = page({ views: [{ cards: [SKY, withKey("someone-else")] }] });
      orphan.card.setConfig(withKey("someone-else"));
      await wait();
      assert.equal(orphan.saved.length, 0);
      assert.match(api.pure.pendingText(withKey("someone-else")), /waiting in this card, from a Save that did not finish or was undone halfway\. To write them into the Skyfolk card, open this card's editor, change any setting \(changing it back is fine\) and press Save\. After an undo, undo once more to drop them\.$/);
      const lone = new T.SkyfolkTodayCard();
      lone.isConnected = true;
      lone.setConfig(withKey(id));
      await wait();
      assert.equal(await T.dashMove(id, null), "none", "no dashboard above a card in the dialog: nothing");
      T.DASH.ids.delete(id);
    } finally {
      T.DASH.WAIT = WAIT;
      T.DASH.STABLE = STABLE;
    }
  });
  test("while the today card's editor is still open (the dialog finishing its own save) it waits; the editor closing moves it", async () => {
    T.DASH.WAIT = 5;
    T.DASH.STABLE = 0;
    const sh = new T.SkyfolkTodayEditorShell();
    try {
      const id = T.dashId();
      T.DASH.ids.add(id);
      const p = page({ views: [{ cards: [SKY, withKey(id)] }] });
      T.EDITOR.shells.add(sh);
      p.card.setConfig(withKey(id));
      await wait(60);
      assert.equal(p.saved.length, 0, "not while the editor is open");
      T.EDITOR.shells.delete(sh);
      await wait(600);
      assert.equal(p.saved.length, 1);
      // the editor's own close: dashMoveAll finds the dashboard from a card on the page
      const id2 = T.dashId();
      T.DASH.ids.add(id2);
      const q = page({ views: [{ cards: [SKY, withKey(id2, { ...SKY, intensity: 0.9 })] }] });
      T.SkyfolkTodayCard._live.add(q.card);
      await T.dashMoveAll();
      T.SkyfolkTodayCard._live.delete(q.card);
      assert.deepEqual(q.saved.map((c) => c.views[0].cards[0]), [{ ...SKY, intensity: 0.9 }]);
    } finally {
      T.EDITOR.shells.delete(sh);
      T.DASH.WAIT = WAIT;
      T.DASH.STABLE = STABLE;
    }
  });
  test("a save that fails: the card shows what failed, and nothing is lost (the key stays in the today card); YAML mode is refused", async () => {
    const id = T.dashId();
    T.DASH.ids.add(id);
    const p = page({ views: [{ cards: [SKY, withKey(id)] }] }, { fail: "Unauthorized" });
    assert.equal(await T.dashMove(id, T.lovelaceOf(p.card)), "failed");
    assert.deepEqual(T.DASH.status.get(id), { state: "failed", message: "Unauthorized" });
    assert.match(api.pure.pendingText(withKey(id)), /could not be written into the Skyfolk card \(Unauthorized\)\. Nothing is lost: they are kept in this card/);
    assert.ok(T.pendingOf(p.lovelace.config.views[0].cards[1]), "the dashboard still holds the key");
    const id2 = T.dashId();
    T.DASH.ids.add(id2);
    const y = page({ views: [{ cards: [SKY, withKey(id2)] }] }, { mode: "yaml" });
    assert.equal(await T.dashMove(id2, T.lovelaceOf(y.card)), "failed");
    assert.equal(y.saved.length, 0);
    assert.match(api.pure.pendingText(withKey(id2)), /this dashboard is kept in YAML/);
  });

  test("in the edit dialog's preview the card says nothing about the key before Save; on the dashboard, Saving… while this page moves it", () => {
    const id = T.dashId();
    T.DASH.ids.add(id);
    try {
      assert.equal(api.pure.pendingText(withKey(id), false), "", "the preview, before Save");
      assert.equal(api.pure.pendingText(withKey("someone-else"), false), "");
      assert.equal(api.pure.pendingText(withKey(id), true), "Saving the settings into the Skyfolk card…");
      T.DASH.status.set(id, { state: "saving" });
      assert.equal(api.pure.pendingText(withKey(id), false), "Saving the settings into the Skyfolk card…", "a save really under way");
      const p = page({ views: [{ cards: [SKY, withKey(id)] }] });
      assert.equal(!!T.lovelaceOf(p.card), true);
      assert.equal(T.lovelaceOf(new T.SkyfolkTodayCard()), null, "a card in the dialog's preview has no dashboard above it");
    } finally {
      T.DASH.ids.delete(id);
      T.DASH.status.delete(id);
    }
  });
  test("a YAML, generated or strategy dashboard: the line and the dialog say how to set Skyfolk up there", () => {
    const none = whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: [] } }, SNOW);
    assert.equal(summaryText(none, "yaml"), "No country chosen: add one in the Skyfolk card's YAML");
    assert.equal(summaryText(none, "generated"), "No country chosen: take control of this dashboard to pick one");
    assert.equal(summaryText(none, "strategy"), "No country chosen: take control of this dashboard to pick one");
    assert.equal(summaryText(none, null), "No country chosen: edit this card to pick one");
    assert.equal(summaryText(whatsOn(DAY.num(2026, 12, 6), {}, SNOW), "yaml"), "Moș Nicolae · the day", "the shows, as anywhere");
    const y = api.pure.setupText("yaml");
    assert.match(y, /^This dashboard is kept in YAML, so Home Assistant opens no card editor on it/);
    assert.match(y, /type: custom:skyfolk-card\b/);
    assert.match(y, /add shows: holding cultures: \[\.\.\.\]/);
    for (const c of Object.keys(T.CULTURES)) assert.match(y, new RegExp(`\\b${c}\\b`), c);
    assert.match(api.pure.setupText("generated"), /Take control first/);
    assert.match(api.pure.setupText("strategy"), /Take control of it first/);
    assert.equal(api.pure.setupText(null), "");
    for (const [mode, want] of [["yaml", "yaml"], ["generated", "generated"], ["storage", null]]) {
      const p = page({ views: [{ cards: [SKY, { type: `custom:${T.names.todayTag}` }] }] }, { mode });
      assert.equal(api.pure.todayMode(p.card), want, mode);
    }
    assert.equal(api.pure.todayMode(new T.SkyfolkTodayCard()), null, "the dialog's preview");
  });
  test("saved from the code editor (no editor of ours open): no second save while Home Assistant's card dialog is open, nor until the dashboard has been still", async () => {
    T.DASH.WAIT = 5;
    T.DASH.STABLE = 0;
    try {
      const id = T.dashId();
      T.DASH.ids.add(id);
      const p = page({ views: [{ cards: [SKY, withKey(id)] }] });
      T.dialogEvent("show-dialog", { dialogTag: "hui-dialog-edit-card" });
      assert.equal(T.DIALOG.edit, true);
      p.card.setConfig(withKey(id));
      await wait(60);
      T.dialogEvent("dialog-closed", { dialog: "dialog-box" });
      assert.equal(T.DIALOG.edit, true, "a dialog on top of it closing does not end it");
      await wait(600);
      assert.equal(p.saved.length, 0, "not while the card dialog is open");
      T.dialogEvent("dialog-closed", { dialog: "hui-dialog-edit-card" });
      assert.equal(T.DIALOG.edit, false);
      await wait(700);
      assert.equal(p.saved.length, 1);
      // the dashboard changed a moment ago: wait until it has been still for DASH.STABLE
      T.DASH.STABLE = 400;
      const found = T.lovelaceOf(p.card);
      assert.equal(T.dashBusy(found), true, "a config not seen before");
      assert.equal(T.dashBusy(found), true);
      await wait(450);
      assert.equal(T.dashBusy(found), false);
      found.lovelace.config = { ...found.lovelace.config };
      assert.equal(T.dashBusy(found), true, "replaced: a save may be under way");
    } finally {
      T.dialogEvent("dialog-closed", {});
      T.DASH.WAIT = WAIT;
      T.DASH.STABLE = STABLE;
    }
  });
  test("a today card inside any container is found; once all is quiet a key the dashboard does not hold is a failure, not Saving… for ever", async () => {
    const TD = { type: `custom:${T.names.todayTag}` };
    const tabs = { views: [{ cards: [{ type: "custom:tabbed-card", tabs: [{ attributes: { label: "A" }, card: { type: "custom:expander-card", content: { cards: [SKY, withKey("t1")] } } }] }] }] };
    const m = T.pendingMove(tabs, "t1");
    assert.deepEqual(m.from, ["views", 0, "cards", 0, "tabs", 0, "card", "content", "cards", 1]);
    assert.deepEqual(T.atPath(m.config, m.from), TD);
    assert.deepEqual(T.atPath(m.config, m.to), { ...SKY, intensity: 0.4 });
    assert.deepEqual(T.dashTarget({ views: [{ cards: [{ type: "custom:popup", popup: { cards: [SKY] } }] }] }, 0).path, ["views", 0, "cards", 0, "popup", "cards", 0]);
    assert.deepEqual(T.dashTarget({ views: [{ cards: [withKey("k")] }] }, 0), { state: "none" }, "never into the today card's key (it holds a copy of the Skyfolk card)");
    let deep = { type: "custom:skyfolk-card" };
    for (let i = 0; i < T.VIEW_WALK.depth + 2; i++) deep = { type: "vertical-stack", cards: [deep] };
    assert.deepEqual(T.dashTarget({ views: [{ cards: [deep] }] }, 0), { state: "none" }, "bounded depth");
    const wide = { views: [{ cards: [...Array.from({ length: T.VIEW_WALK.nodes }, () => ({ type: "tile" })), SKY] }] };
    assert.deepEqual(T.dashTarget(wide, 0), { state: "none" }, "bounded count");
    // a key the dashboard does not hold, with the dialog closed and the card on the dashboard
    T.DASH.WAIT = 5;
    T.DASH.STABLE = 0;
    try {
      const id = T.dashId();
      T.DASH.ids.add(id);
      const p = page({ views: [{ cards: [SKY, TD] }] });
      p.card.setConfig(withKey(id));
      await wait(60);
      assert.equal(p.saved.length, 0);
      assert.deepEqual(T.DASH.status.get(id), { state: "failed", message: "missing" });
      assert.match(api.pure.pendingText(withKey(id)), /could not be written into the Skyfolk card \(this card was not found in the dashboard's configuration\)\. Nothing is lost/);
      T.DASH.status.delete(id);
    } finally {
      T.DASH.WAIT = WAIT;
      T.DASH.STABLE = STABLE;
    }
  });
  test("several keys moved after one close: the page's dashboard is looked up again for each (Home Assistant replaces it on every save)", async () => {
    T.DASH.STABLE = 0;
    try {
      const a = T.dashId(), b = T.dashId();
      T.DASH.ids.add(a);
      T.DASH.ids.add(b);
      const TT = `custom:${T.names.todayTag}`;
      const dash = { views: [{ cards: [SKY, withKey(a, { ...SKY, intensity: 0.4 })] }, { cards: [{ ...SKY, intensity: 0.7 }, { type: TT, [T.PENDING_KEY]: { id: b, path: ["views", 1, "cards", 0], config: { ...SKY, intensity: 0.9 } } }] }] };
      const saved = [];
      const panel = { nodeType: 1, localName: "ha-panel-lovelace" };
      const make = (config) => ({ config, mode: "storage", saveConfig: async (c) => { saved.push(c); panel.lovelace = make(c); } });
      panel.lovelace = make(dash);
      const card = new T.SkyfolkTodayCard();
      card.parentNode = panel;
      T.SkyfolkTodayCard._live.add(card);
      await T.dashMoveAll();
      T.SkyfolkTodayCard._live.delete(card);
      assert.equal(saved.length, 2);
      const last = saved[1];
      assert.deepEqual(last.views[0].cards, [{ ...SKY, intensity: 0.4 }, { type: TT }], "the first move is kept by the second save");
      assert.deepEqual(last.views[1].cards, [{ ...SKY, intensity: 0.9 }, { type: TT }]);
    } finally {
      T.DASH.STABLE = STABLE;
    }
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
