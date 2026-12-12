// The calendar facts: what the core knows of every show without its code
// (core/80-seasons.js, SHOW_FACTS), written by the build from each show's
// own defineSeason (dev/build.mjs, seasonFacts).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "./env.mjs";
import { build, seasonFiles, seasonFacts, entryFiles, entryFacts, regionOf, akaOf } from "../../dev/build.mjs";

const { DATE, DAY } = T;
// the shows' facts, then the entries' (src/entries/), after them
const SHOWN = seasonFacts(seasonFiles()), LISTED = entryFacts(entryFiles(), SHOWN);
const FACTS = JSON.parse(`[${(/\nconst SHOW_FACTS = \[\n([\s\S]*?)\];\n/.exec(build()) || [])[1].trim().replace(/,$/, "")}]`);

describe("calendar facts", () => {
  test("the core carries one entry per show file, in file order, then one per calendar entry (src/entries/)", () => {
    assert.deepEqual(FACTS.map((f) => f.id), [...seasonFiles().map((s) => s.id), ...entryFiles().map((e) => e.id)]);
  });
  test("each entry equals the facts of the show's own defineSeason (a calendar entry's: of its file)", () => {
    for (const f of FACTS) assert.deepEqual(T.factsOf(T.season(f.id)), f, f.id);
    assert.deepEqual([...SHOWN, ...LISTED], FACTS);
  });
  test("a date rule records how it was made, and the core makes the same rule again", () => {
    const rules = [DATE.fixed(12, 25), DATE.fixed(12, 31, 1, 1), DATE.orthodoxEaster(-7), DATE.orthodoxEaster(49, 2), DATE.westernEaster(1), DATE.nthWeekday(5, 0, 2), DATE.nthWeekday(11, 4, -1, 2)];
    for (const r of rules) {
      const again = DATE[r.how[0]](...r.how.slice(1));
      assert.equal(again.label, r.label);
      for (let y = 2020; y <= 2040; y++) assert.deepEqual(again.occ(y), r.occ(y), `${r.label} ${y}`);
    }
    assert.deepEqual(DATE.fixed(12, 25).how, ["fixed", 12, 25, 12, 25]);
    assert.equal(DATE.custom("x", () => []).how, null, "a custom rule is code, not data");
  });
  test("facts are plain data; a custom date rule or a computed default cannot be one", () => {
    for (const f of FACTS) assert.deepEqual(JSON.parse(JSON.stringify(f)), f);
    const play = async () => {};
    assert.throws(() => T.factsOf(T.makeSeason({ id: "c", date: DATE.custom("c", () => [[2026, 1, 1]]), play })), /date rule must be/);
    assert.throws(() => T.factsOf(T.makeSeason({ id: "c", date: DATE.fixed(1, 1), defaultOn: () => true, play })), /defaultOn must be true or false/);
    assert.throws(() => T.factsOf(T.makeSeason({ id: "c", date: DATE.fixed(1, 1), snowCaps: () => true, play })), /snowCaps must be true or false/);
  });
  test("a region for every holiday, as a list of names; the nationwide holidays say so, the regional ones name their regions, everyday shows have none", () => {
    // Armindeni is kept across the countryside, so it is "nationwide" too.
    const REGIONAL = new Set(["maslenita-ro", "cucii-ro", "lazarelul-ro", "junii-brasovului-ro", "caloianul-ro", "paparuda-ro", "sambra-oilor-ro", "tanjaua-ro"]);
    for (const f of FACTS) {
      if (f.weather) assert.equal(f.region, undefined, `${f.id}: an everyday show`);
      else if (REGIONAL.has(f.id)) assert.ok(Array.isArray(f.region) && f.region.length > 0 && !f.region.includes("nationwide"), f.id);
      else if ((f.cultures || []).includes("romania")) assert.deepEqual(f.region, ["nationwide"], f.id);
      // other calendars: national ("nationwide") or regional (its regions by name)
      else assert.ok(Array.isArray(f.region) && f.region.length > 0 && (f.region.length === 1 || !f.region.includes("nationwide")), f.id);
    }
    const play = async () => {}, mk = (region, extra) => T.makeSeason({ id: "r", date: DATE.fixed(1, 1), region, play, ...extra });
    assert.deepEqual(mk("Muntenia").region, ["Muntenia"], "one name becomes a list");
    assert.deepEqual(T.factsOf(mk(["Muntenia", "Dobrogea"])).region, ["Muntenia", "Dobrogea"], "kept in the facts, in order");
    assert.equal("region" in T.factsOf(mk(undefined)), false, "none given: none in the facts");
    assert.deepEqual(T.fromFacts(T.factsOf(mk(["Maramureș", "Țara Oașului"]))).region, ["Maramureș", "Țara Oașului"], "the core makes it again from its facts");
    // checked by the build, not the core
    assert.deepEqual(regionOf({ id: "r", region: "Muntenia" }), ["Muntenia"]);
    for (const bad of [[], "", " Muntenia", 7, [null], ["Banat", "Banat"], ["nationwide", "Banat"], "x".repeat(41), ["a", "b", "c", "d", "e", "f", "g"]]) {
      assert.throws(() => regionOf({ id: "r", region: bad }), /region:/, JSON.stringify(bad));
    }
    assert.throws(() => regionOf({ id: "w", weather: { family: "snow" }, region: "nationwide" }), /an everyday show has none/);
  });
  test("snow caps follow the weather for every show: none sets them from its date", () => {
    // docs/DECISIONS.md, "Snow caps follow the weather": the default is on for
    // every show; a show may switch them off only for its own scene on the card
    // tops, and none of this build does
    for (const f of FACTS) assert.equal(f.snowCaps, true, f.id);
  });
  test("a season known from its facts resolves like the show itself", () => {
    const all = T.SEASONS.filter((s) => s.kind === "date"), bare = FACTS.filter((f) => f.date).map(T.fromFacts);
    assert.ok(bare.every((s) => s.loaded === false && !s.play));
    for (let n = DAY.num(2026, 1, 1); n < DAY.num(2028, 1, 1); n++) {
      const a = T.resolveDate(n, all), b = T.resolveDate(n, bare);
      assert.equal(b && `${b.id}:${b.part}:${b.dayIndex}`, a && `${a.id}:${a.part}:${a.dayIndex}`, DAY.iso(n));
    }
  });
  test("every show of this build is loaded once its code ran; defining one twice is an error", () => {
    assert.ok(T.SEASONS.every((s) => s.loaded === true));
    assert.throws(() => T.defineSeason({ id: "snowman", weather: () => true, play() {} }), /defined twice/);
  });
  test("the facts hold no text about the show (its about file does) and stay under the 30 KB line", () => {
    for (const f of FACTS) assert.equal(f.about, undefined, f.id);
    const size = Buffer.byteLength(JSON.stringify(FACTS));
    assert.ok(size < 30 * 1024, `calendar facts ${(size / 1024).toFixed(1)} KB: above 30 KB they move to a file per calendar (docs/DECISIONS.md, "Show files")`);
  });
  test("other names in the holiday's own language (aka): in the show file, checked by the build, written into the editor file, not into the core's facts", async () => {
    const aka = SHOWN.aka;
    assert.ok(Object.keys(aka).length > 0);
    for (const [id, names] of Object.entries(aka)) assert.deepEqual(T.season(id).aka, names, `${id}: the season carries it too`);
    assert.deepEqual(aka["paste-ro"], ["Paști"]);
    assert.equal(aka["craciun-ro"], undefined, "Crăciun is the show's own name, so it has no other");
    assert.deepEqual(aka["bozic-rs"], ["Божић"], "Serbian names in Cyrillic too");
    assert.ok(FACTS.every((f) => !("aka" in f)), "not a calendar fact of the core");
    const ed = await T.EDITOR.load();
    assert.deepEqual(ed.pure.SHOW_AKA, { ...aka, ...LISTED.aka }, "the editor file holds them, and the calendar entries' (src/entries/)");
    assert.equal(akaOf({ id: "x", name: "X" }), undefined);
    assert.deepEqual(akaOf({ id: "x", name: "X", aka: "Yy" }), ["Yy"]);
    for (const bad of [[], ["Yy", "Yy"], ["X"], [""], [" Yy"], ["a<b"], ["n1", "n2", "n3", "n4", "n5", "n6", "n7"]]) assert.throws(() => akaOf({ id: "x", name: "X", aka: bad }), /aka/, JSON.stringify(bad));
    assert.throws(() => akaOf({ id: "x", name: "X", weather: { family: "snow" }, aka: ["Yy"] }), /everyday/);
  });
});

// The README's lists (README.md, the calendar table at the top and "The
// shows"): every holiday and everyday show of this build, each calendar's
// under its own heading, and the table's counts made from the same facts
// (a calendar's holidays, national and regional; regional: a region other
// than "nationwide"). A show in two calendars is listed in both.
describe("the README's show lists", () => {
  const md = fs.readFileSync(new URL("../../README.md", import.meta.url), "utf8").replace(/\r\n/g, "\n");
  const holidays = FACTS.filter((f) => !f.weather), of = (c) => holidays.filter((f) => (f.cultures || []).includes(c));
  const regional = (f) => !(f.region && f.region.length === 1 && f.region[0] === "nationwide");
  const rows = (text) => [...text.matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map((m) => m[1]);
  const shows = md.slice(md.indexOf("\n## The shows\n"), md.indexOf("\n## ", md.indexOf("\n## The shows\n") + 1));
  const heads = [...shows.matchAll(/^\*\*([^*]+)\*\*(?: \(`([a-z]+)`)?/gm)];
  const blocks = heads.map((h, i) => ({ name: h[1], calendar: h[2] || null, ids: rows(shows.slice(h.index, i + 1 < heads.length ? heads[i + 1].index : shows.length)) }));
  test("\"The shows\" lists every holiday under each of its calendars, once, and the everyday shows under theirs", () => {
    assert.ok(shows.length > 1000, "the section is there");
    assert.deepEqual(blocks.filter((b) => b.calendar).map((b) => b.calendar).sort(), Object.keys(T.CULTURES).sort(), "one heading per calendar");
    assert.deepEqual(blocks.filter((b) => b.calendar).map((b) => b.calendar), [...T.CALENDAR_ORDER], "in the order of the calendar table (CALENDAR_ORDER)");
    for (const b of blocks.filter((x) => x.calendar)) {
      assert.equal(new Set(b.ids).size, b.ids.length, `${b.calendar}: an id twice`);
      assert.deepEqual([...b.ids].sort(), of(b.calendar).map((f) => f.id).sort(), b.calendar);
    }
    const everyday = blocks.find((b) => /^Everyday shows/.test(b.name));
    assert.ok(everyday, "an everyday heading");
    assert.deepEqual([...everyday.ids].sort(), FACTS.filter((f) => f.weather).map((f) => f.id).sort());
  });
  test("the calendar table counts each calendar's holidays and its regional ones, and the first line the holiday shows", () => {
    const table = [...md.slice(0, md.indexOf("\n## ")).matchAll(/^\| [^|`]+\(`([a-z]+)`\) \| (\d+) \| (\d+) \|$/gm)].map((m) => [m[1], +m[2], +m[3]]);
    assert.deepEqual(table.map((r) => r[0]).sort(), Object.keys(T.CULTURES).sort(), "one row per calendar");
    assert.deepEqual(table.map((r) => r[0]), [...T.CALENDAR_ORDER], "in the order the editor offers them (CALENDAR_ORDER)");
    for (const [c, n, r] of table) assert.deepEqual([n, r], [of(c).length, of(c).filter(regional).length], c);
    // shows with code of their own: a calendar entry (src/entries/) plays another's
    const own = holidays.filter((f) => !f.show).length;
    assert.ok(md.includes(`Around holidays, ${own} small pixel-art shows`), `${own} holiday shows`);
  });
});
