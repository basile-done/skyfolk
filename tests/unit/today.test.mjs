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
  test("the build: a module stating the version, its code a block of the toolkit; under its size warning", () => {
    const f = buildFiles().find((x) => x.today);
    assert.equal(f.name, "skyfolk-today.js");
    assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}";$`, "m"));
    assert.match(f.text, /return TODAY_API;/);
    assert.ok(Buffer.byteLength(f.text) < TODAY_WARN_KB * 1024, `${Buffer.byteLength(f.text)} bytes`);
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
    assert.deepEqual(lead.shows.map((b) => [b.id, b.part, b.daysToDay]), [["mos-nicolae", "lead", 1]]);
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
    assert.ok(w.hidden.some((b) => b.id === "opt-martie" && b.part === "after"), JSON.stringify(w.hidden));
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
    const w = whatsOn(DAY.num(2026, 12, 6), { shows: { holidays: { "mos-nicolae": false } } }, SNOW);
    assert.ok(!w.shows.some((b) => b.id === "mos-nicolae"));
  });
});
