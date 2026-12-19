// The time of day comes from the sun, never from the clock (docs/DECISIONS.md,
// "Time of day"). Two guards:
// - a scan of src/ (core, card and every show) for code that reads the hour
//   of the clock; the clock may decide the calendar day and animation timing,
//   nothing else. Exceptions are listed in ALLOWED with a reason;
// - the card under a fake clock that disagrees with the sun: the phase,
//   `rising` and the beat a show gets follow the sun whatever the hour.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { T, card, hass, only } from "./env.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SRC = path.join(ROOT, "src");

// What counts as reading the time of day from the clock.
const CLOCK = [
  [/\.get(?:UTC)?(?:Hours|Minutes|Seconds)\s*\(/g, "the hour of the clock (getHours and the like)"],
  [/\.to(?:Locale)?TimeString\s*\(/g, "the time of the clock as text"],
  [/\.toLocaleString\s*\(/g, "a date formatted with its time"],
  [/\bhour(?:12|Cycle)?\s*:/g, "an Intl hour option"],
  [/%\s*(?:864e5|86400000|86_400_000|36e5|3600000|3_600_000)\b/g, "the time within a day or an hour, from a timestamp"],
];

// Known exceptions: file (relative to src/), the pattern's text as it appears
// in the code, how many times, and why. A stale entry (the code no longer has
// it) fails too, so the list shrinks with every fix.
const ALLOWED = [
  // The clock sun (docs/DECISIONS.md, "The Sun integration and a weather
  // entity are requirements"): with neither a sun entity nor a home location
  // the card places a fixed sun by the local clock; the time of day still
  // reaches the shows only through that sun's elevation and rising.
  { file: "core/10-sky.js", text: ".getHours(", count: 1, reason: "SF.clockSunAt: the fixed day's sun, placed by the local clock when there is no sun entity and no location" },
  { file: "core/10-sky.js", text: ".getMinutes(", count: 1, reason: "SF.clockSunAt: the fixed day's sun, placed by the local clock when there is no sun entity and no location" },
  { file: "core/10-sky.js", text: ".getSeconds(", count: 1, reason: "SF.clockSunAt: the fixed day's sun, placed by the local clock when there is no sun entity and no location" },
];

const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? files(path.join(dir, e.name)) : e.name.endsWith(".js") ? [path.join(dir, e.name)] : []);
// Comments out, line numbers kept (block comments become blank lines).
const code = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " ")).replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");

describe("nothing reads the clock for the time of day", () => {
  const hits = [];
  for (const f of files(SRC)) {
    const rel = path.relative(SRC, f).split(path.sep).join("/"), lines = code(fs.readFileSync(f, "utf8")).split("\n");
    lines.forEach((line, i) => {
      for (const [re, why] of CLOCK) for (const m of line.matchAll(re)) hits.push({ file: rel, line: i + 1, text: m[0], why, src: line.trim() });
    });
  }
  const allowed = (h) => ALLOWED.find((a) => a.file === h.file && h.text.replace(/\s+/g, "").startsWith(a.text.replace(/\s+/g, "")));

  test("src/ has no clock read of the time of day outside the allow-list", () => {
    const bad = hits.filter((h) => !allowed(h));
    assert.deepEqual(bad.map((h) => `src/${h.file}:${h.line}: ${h.why}: ${h.src}`), [],
      "take the time of day from ctx.phase and ctx.rising (the sun entity), not from the clock; the date is for the calendar day only");
  });
  test("every allow-list entry is still needed and has a reason", () => {
    for (const a of ALLOWED) {
      assert.ok(a.reason && a.reason.length > 20, `${a.file}: give a reason`);
      const n = hits.filter((h) => allowed(h) === a).length;
      assert.equal(n, a.count, `src/${a.file}: ${a.text} found ${n} times, the allow-list says ${a.count}: update or remove the entry`);
    }
  });
  test("the scan finds what it looks for (self-check)", () => {
    const sample = "const h = d.getHours(); x.getUTCMinutes(); d.toLocaleTimeString(); new Intl.DateTimeFormat('en', { hour: 'numeric' }); t % 864e5; // d.getHours()";
    const found = CLOCK.flatMap(([re]) => [...code(sample).matchAll(re)].map((m) => m[0]));
    assert.equal(found.length, 5, found.join(", "));
    assert.equal(code("/* d.getHours() */ performance.now(); Date.now(); d.getDate(); d.getMonth()").match(CLOCK[0][0]), null, "comments, timing and the calendar day pass");
  });
});

// Run fn with the clock at the given local hour of a fixed day.
const RealDate = Date;
function atHour(day, hour, fn) {
  const fixed = new RealDate(day[0], day[1] - 1, day[2], hour, 17).getTime();
  globalThis.Date = class extends RealDate {
    constructor(...a) { if (a.length) super(...a); else super(fixed); }
    static now() { return fixed; }
  };
  try { return fn(); } finally { globalThis.Date = RealDate; }
}
const sun = (elevation, rising) => ({ state: elevation < 0 ? "below_horizon" : "above_horizon", attributes: { elevation, rising } });
const HOURS = [0, 3, 6, 9, 12, 15, 18, 21, 23];

describe("the time of day follows the sun when the clock disagrees", () => {
  test("phase and rising come from sun.sun at every hour of the clock", () => {
    for (const [s, phase, rising] of [
      [sun(-20, false), "night", false], [sun(-20, true), "night", true], [sun(2, true), "dawn", true],
      [sun(30, true), "morning", true], [sun(30, false), "afternoon", false], [sun(2, false), "dusk", false],
    ]) for (const h of HOURS) atHour([2026, 12, 24], h, () => {
      const el = card({}, hass("snowy", { temperature: -2 }, s));
      assert.deepEqual([el._sc.phase, el._sc.rising], [phase, rising], `sun ${s.attributes.elevation}°, rising ${s.attributes.rising}, clock ${h}:17`);
      const ctx = T.seasonCtx(el);
      assert.deepEqual([ctx.phase, ctx.rising], [phase, rising]);
    });
  });
  test("rising: forced phases, a forced night with and without rising, no sun", () => {
    const live = () => hass("snowy", { temperature: -2 }, sun(30, true));
    const el = card({}, live());
    for (const [p, r] of [["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", null]]) {
      el.setPreview({ phase: p });
      assert.equal(el._sc.rising, r, `forced ${p}`);
    }
    el.setPreview({ phase: "night", rising: false });
    assert.equal(el._sc.rising, false, "forced evening");
    el.setPreview({ phase: "night", rising: true });
    assert.equal(el._sc.rising, true, "forced small hours");
    assert.equal(card({}, hass("clear-night", { temperature: 5 }))._sc.rising, null, "no sun entity: unknown");
    assert.equal(card({}, hass("clear-night", { temperature: 5 }, { state: "below_horizon", attributes: {} }))._sc.rising, null, "no rising attribute: unknown");
  });
  test("every show: the beat, whether it may play and its context do not change with the hour", () => {
    // Real dates (no preview date): each show on its own day, and on a lead-up
    // and an afterglow day where it has them; the sun fixed, the clock moving.
    for (const s of T.SEASONS.filter((x) => x.kind === "date")) {
      const [occ] = s.date.occ(2027), days = [occ.start - 1, occ.start, occ.end + 1];
      for (const n of days) for (const sn of [sun(-20, false), sun(-20, true), sun(2, false), sun(30, true)]) {
        const seen = new Set();
        for (const h of HOURS) atHour(T.DAY.ymd(n), h, () => {
          const el = card(only(s.id), hass("snowy", { temperature: -2 }, sn));
          const b = T.seasonFor(el), ctx = T.beatCtx(el, b);
          const { date, ...rest } = ctx;
          seen.add(JSON.stringify([b && b.id, b && b.part, b && b.dayIndex, b ? T.phaseOk(b, ctx) : null, rest]));
        });
        assert.equal(seen.size, 1, `${s.id} on ${T.DAY.ymd(n).join("-")}, sun ${sn.attributes.elevation}°/${sn.attributes.rising}: ${[...seen].join(" | ")}`);
      }
    }
  });
});
