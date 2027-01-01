// The calendar facts: what the core knows of every show without its code,
// written by the build from each show's own defineSeason (dev/build.mjs,
// seasonFacts): the everyday shows' in the core (core/80-seasons.js,
// SHOW_FACTS), every holiday's in its calendar's file
// (skyfolk-calendar-<calendar>.js, splitFacts; docs/DECISIONS.md, "Show files").
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { T } from "./env.mjs";
import { build, buildFiles, seasonFiles, seasonFacts, entryFiles, entryFacts, splitFacts, regionOf, akaOf, CALENDAR_LIMIT_KB, CORE_FACTS_LIMIT_KB } from "../../dev/build.mjs";

const { DATE, DAY } = T;
// the shows' facts, then the entries' (src/entries/), after them
const SHOWN = seasonFacts(seasonFiles()), LISTED = entryFacts(entryFiles(), SHOWN);
// A list written as `<head>[\n  {…},\n];` in a built file → its items.
const listIn = (text, head) => JSON.parse(`[${(new RegExp(`\\n${head.replace(/[[\]]/g, "\\$&")}\\[\\n([\\s\\S]*?)\\];\\n`).exec(text) || [null, ""])[1].trim().replace(/,$/, "")}]`);
const FILES = buildFiles(), CORE_FACTS = listIn(build(), "const SHOW_FACTS = ");
const CAL_FILES = FILES.filter((f) => f.calendar), CAL = Object.fromEntries(CAL_FILES.map((f) => [f.calendar, listIn(f.text, "export default ")]));
// Every show's facts, once, in file order (the shows', then the entries').
const order = [...seasonFiles().map((s) => s.id), ...entryFiles().map((e) => e.id)];
const FACTS = [...new Map([...CORE_FACTS, ...Object.values(CAL).flat()].map((f) => [f.id, f])).values()].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

describe("calendar facts", () => {
  test("the core and the calendar files carry one entry per show file, in file order, then one per calendar entry (src/entries/)", () => {
    assert.deepEqual(FACTS.map((f) => f.id), order);
  });
  test("the one-file build (--single, for dev/preview.html) carries every show's and every entry's facts itself, and asks for no calendar file", () => {
    const text = buildFiles({ single: true })[0].text;
    assert.deepEqual(listIn(text, "const SHOW_FACTS = ").map((f) => f.id), order);
    assert.match(text, /\nconst CALENDARS_INLINE = true;\n/);
    for (const id of entryFiles().map((e) => e.id)) assert.ok(listIn(text, "const SHOW_FACTS = ").some((f) => f.id === id), id);
    assert.match(build(), /\nconst CALENDARS_INLINE = false;\n/, "the release core loads its calendar files");
  });
  test("the core keeps only the facts of the shows of no calendar (the everyday shows), in file order", () => {
    assert.deepEqual(CORE_FACTS.map((f) => f.id), FACTS.filter((f) => !f.cultures).map((f) => f.id));
    assert.ok(CORE_FACTS.length > 0 && CORE_FACTS.every((f) => f.weather), "the everyday shows: no holiday of this build names no calendar");
  });
  test("one calendar file per calendar (CULTURES), each holding the holidays that name it, in file order, and the show of each entry it holds", () => {
    assert.deepEqual(CAL_FILES.map((f) => f.calendar), Object.keys(T.CULTURES));
    assert.deepEqual(CAL_FILES.map((f) => f.name), Object.keys(T.CULTURES).map((c) => `skyfolk-calendar-${c}.js`));
    for (const [c, list] of Object.entries(CAL)) {
      const own = FACTS.filter((f) => (f.cultures || []).includes(c));
      assert.deepEqual(list.slice(0, own.length), own, `${c}: its holidays`);
      const extra = list.slice(own.length);
      assert.deepEqual(extra.map((f) => f.id), [...new Set(own.filter((f) => f.show).map((f) => f.show))].filter((id) => !own.some((f) => f.id === id)), `${c}: only the shows its entries play, from other calendars`);
      assert.equal(new Set(list.map((f) => f.id)).size, list.length, `${c}: an id twice`);
    }
    // Eisheilige (Germany) plays IJsheiligen (the Netherlands)
    assert.ok(CAL.germany.some((f) => f.id === "ijsheiligen-nl"), "the entry's show travels with it");
  });
  // (docs/DECISIONS.md, "An empty calendar is not offered")
  test("a calendar with no holiday yet is left out everywhere, and opens with the first holiday that names it", () => {
    // the core's lists as its source writes them, and as a build with these empty calendars reads them
    const src = ["00-version", "01-names", "20-art", "30-calendar", "80-seasons"].map((f) => fs.readFileSync(new URL(`../../src/core/${f}.js`, import.meta.url), "utf8")).join("\n");
    const core = (empty) => {
      const text = src.replace("\nconst EMPTY_CALENDARS = [];\n", () => `\nconst EMPTY_CALENDARS = ${JSON.stringify(empty)};\n`);
      return JSON.parse(vm.runInNewContext(`${text}\n;JSON.stringify({ CULTURES, CALENDAR_ORDER, CULTURE_COUNTRY, gb: [calendarOf("GB"), (homeFrom({ config: { country: "GB" } }), culturesOf({})), uncoveredHome(), calendarsOf({ shows: { cultures: ["uk"] } })] })`, { console }));
    };
    const all = core([]);
    assert.equal(all.CULTURES.uk, "United Kingdom");
    assert.deepEqual([...all.CALENDAR_ORDER].sort(), Object.keys(all.CULTURES).sort());
    assert.deepEqual(Object.keys(all.CULTURE_COUNTRY).sort(), Object.keys(all.CULTURES).sort());
    assert.deepEqual(all.gb, ["uk", ["uk"], "", ["uk"]], "open: a British home's calendar");
    const shut = core(["uk"]);
    for (const list of [Object.keys(shut.CULTURES), shut.CALENDAR_ORDER, Object.keys(shut.CULTURE_COUNTRY)]) assert.ok(!list.includes("uk") && list.length === all.CALENDAR_ORDER.length - 1);
    assert.deepEqual(shut.gb, [null, [], "GB", []], "empty: a British home has no calendar yet");
    // the build says which are empty: those no holiday of this build names
    const emptyIn = (text) => JSON.parse(/\nconst EMPTY_CALENDARS = (.*);\n/.exec(text)[1]);
    const empty = Object.keys(all.CULTURES).filter((c) => !FACTS.some((f) => (f.cultures || []).includes(c)));
    assert.deepEqual(emptyIn(FILES[0].text), empty);
    assert.deepEqual(Object.keys(T.CULTURES), Object.keys(all.CULTURES).filter((c) => !empty.includes(c)));
    // a build with a calendar no holiday names (the United Kingdom, its shows'
    // facts left out): the core it writes names it in EMPTY_CALENDARS, so
    // the core's lists leave it out, and it has no calendar file
    const shutFiles = buildFiles({ keepFact: (f) => !(f.cultures || []).includes("uk") });
    assert.deepEqual(emptyIn(shutFiles[0].text), Object.keys(all.CULTURES).filter((c) => c === "uk" || empty.includes(c)));
    assert.ok(!shutFiles.some((f) => f.calendar === "uk"), "no calendar file");
    assert.deepEqual(shutFiles.filter((f) => f.calendar).map((f) => f.calendar), CAL_FILES.map((f) => f.calendar).filter((c) => c !== "uk"));
    const built = core(emptyIn(shutFiles[0].text));
    assert.deepEqual(built.CALENDAR_ORDER, all.CALENDAR_ORDER.filter((c) => c !== "uk" && !empty.includes(c)));
    assert.ok(!built.CALENDAR_ORDER.includes("uk") && !Object.keys(built.CULTURES).includes("uk") && !Object.keys(built.CULTURE_COUNTRY).includes("uk"), "the core's lists leave it out");
    assert.deepEqual(built.gb, [null, [], "GB", []], "a British home has no calendar in that build");
    // the United Kingdom as it was before its first show (this build's shows
    // of it left out): empty, then one entry that names it opens it
    const noUk = SHOWN.filter((f) => !(f.cultures || []).includes("uk"));
    assert.ok(splitFacts(noUk, all.CULTURES).empty.includes("uk"), "no holiday: empty");
    const flora = { id: "zz-flora-gb", show: "paques-fr", name: "ZZ Flora", cultures: ["uk"], region: "Cornwall", date: ["fixedMoved", 5, 8, 0, -1, 1, [[1, -2]]], since: "0.3.3" };
    const listed = entryFacts([{ file: "zz-flora-gb.json", id: flora.id, data: flora }], SHOWN), split = splitFacts([...noUk, ...listed], all.CULTURES);
    assert.deepEqual(listed[0].date, flora.date);
    assert.ok(!split.empty.includes("uk"));
    assert.deepEqual(split.calendars.uk.map((f) => f.id), ["zz-flora-gb", "paques-fr"], "its file: the entry and the show it plays");
    assert.equal(splitFacts(noUk, all.CULTURES).calendars.uk, undefined, "none: no file");
  });
  test("a holiday shared by several calendars is in each of their files, the same facts", () => {
    const shared = FACTS.filter((f) => (f.cultures || []).length > 1);
    assert.ok(shared.some((f) => f.id === "martinstag-de"), "Martinstag: Germany and the Netherlands");
    for (const f of shared) for (const c of f.cultures) assert.deepEqual(CAL[c].find((x) => x.id === f.id), f, `${f.id} in ${c}`);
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
    // Armindeni's 1 May is Transilvania's, Banat's, Bucovina's and Moldova's, so it is regional too.
    const REGIONAL = new Set(["maslenita-ro", "cucii-ro", "lazarelul-ro", "junii-brasovului-ro", "caloianul-ro", "paparuda-ro", "armindeni-ro", "sambra-oilor-ro", "tanjaua-ro",
      "aproszentek-ro", "boul-instrutat-ro", "craciunul-batran-ro", "ezer-szekely-leany-napja-ro", "focul-lui-sumedru-ro", "husvet-ro", "iordanitul-ro",
      "jocul-ursilor-ro", "kronenfest-ro", "maiblasen-ro", "melanca-ro", "mosoaiele-ro", "nawrez-ro", "pesah-ro",
      "pitarai-ro", "plugarul-ro", "purim-ro", "ramazan-bayram-ro", "targul-de-fete-ro", "targul-de-la-negreni-ro", "trifonul-viilor-ro",
      "udatoriul-ro", "udatul-ionilor-ro", "udatul-ro", "urzelnlauf-ro"]);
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
  test(`the facts hold no text about the show (its about file does); the core's own stay under ${CORE_FACTS_LIMIT_KB} KB and each calendar file under ${CALENDAR_LIMIT_KB} KB`, () => {
    for (const f of FACTS) assert.equal(f.about, undefined, f.id);
    const core = Buffer.byteLength(JSON.stringify(CORE_FACTS));
    assert.ok(core < CORE_FACTS_LIMIT_KB * 1024, `the core's calendar facts ${(core / 1024).toFixed(1)} KB: only the everyday shows' stay in the core (docs/DECISIONS.md, "Size budget")`);
    for (const f of CAL_FILES) {
      const size = Buffer.byteLength(f.text);
      assert.ok(size < CALENDAR_LIMIT_KB * 1024, `${f.name} is ${(size / 1024).toFixed(1)} KB, above ${CALENDAR_LIMIT_KB} KB (docs/DECISIONS.md, "Size budget")`);
    }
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

// The lists for users (the calendar table at the top of README.md, and the
// wiki guide docs/guide/List-of-shows.md): every holiday and everyday show of this build, each calendar's
// under its own heading, and the table's counts made from the same facts
// (a calendar's holidays, national and regional; regional: a region other
// than "nationwide"). A show in two calendars is listed in both.
describe("the README's calendar table and the guide's show list", () => {
  const md = fs.readFileSync(new URL("../../README.md", import.meta.url), "utf8").replace(/\r\n/g, "\n");
  const holidays = FACTS.filter((f) => !f.weather), of = (c) => holidays.filter((f) => (f.cultures || []).includes(c));
  const regional = (f) => !(f.region && f.region.length === 1 && f.region[0] === "nationwide");
  const rows = (text) => [...text.matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map((m) => m[1]);
  const shows = fs.readFileSync(new URL("../../docs/guide/List-of-shows.md", import.meta.url), "utf8").replace(/\r\n/g, "\n");
  const heads = [...shows.matchAll(/^\*\*([^*]+)\*\*(?: \(`([a-z]+)`)?/gm)];
  const blocks = heads.map((h, i) => ({ name: h[1], calendar: h[2] || null, ids: rows(shows.slice(h.index, i + 1 < heads.length ? heads[i + 1].index : shows.length)) }));
  test("List-of-shows.md lists every holiday under each of its calendars, once, and the everyday shows under theirs", () => {
    assert.ok(shows.length > 1000, "the list is there");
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
