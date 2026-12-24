// Pączki Day (Polish American communities of the Midwest; Shrove Tuesday,
// one day): the dates 2027 to 2031, the facts, one scene for each time of
// day, what the date remembers, the queue in every weather, and the sprite
// rules (a filled doughnut with a pale stripe and no hole, no red and white
// front, scarves off when mild).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "paczki-day-us";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", phase: "morning", rising: true, ...extra });
// the small hours, dawn, morning, afternoon, dusk, the night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const text = (rows) => rows.join("");

describe("Pączki Day on the calendar", () => {
  test("2027 to 2031: Shrove Tuesday, nothing before and nothing after", () => {
    for (const [y, m, d] of [[2027, 2, 9], [2028, 2, 29], [2029, 2, 13], [2030, 3, 5], [2031, 2, 25]]) {
      const n = T.DAY.num(y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.deepEqual(at(0), [ID, "day", 0], `${y}`);
      assert.equal(at(-1), null, `${y}: no lead-up`);
      assert.equal(at(1), null, `${y}: no afterglow`);
      assert.equal(new Date(y, m - 1, d).getDay(), 2, `${y}: a Tuesday`);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Pączki Day");
    assert.deepEqual(S.date.how, ["westernEaster", -47, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Polish American communities, Midwest"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.aka, undefined);
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
  test("takes turns with the other two Shrove Tuesday shows", () => {
    const list = [S, T.season("fastnacht-day-us"), T.season("mardi-gras-us")];
    assert.deepEqual(T.resolveAll(T.DAY.num(2027, 2, 9), list).map((b) => b.id).sort(), ["fastnacht-day-us", "mardi-gras-us", ID]);
  });
});

describe("the story", () => {
  test("a scene for every time of day: the street until noon, then the table", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["early", "line", "doors", "box", "crumbs", "empty"]);
    assert.deepEqual(cells().map((c) => I.plan(c).set), ["street", "street", "street", "table", "table", "table"]);
    assert.deepEqual(cells().map((c) => I.plan(c).open), [false, false, true, false, false, false]);
    assert.equal(I.plan(cells()[0], {}).lit, false, "the window dark before the first comers are seen");
    assert.equal(I.plan(cells()[0], { lit: true }).lit, true);
  });
  test("the line: it grows before the door opens and keeps what the date saw", () => {
    assert.deepEqual([I.lineAtStart("early", {}, 6), I.lineAtStart("early", { early: true }, 6)], [2, 3]);
    assert.deepEqual([I.lineAtStart("line", {}, 6), I.lineAtStart("line", { gathered: true }, 6), I.lineAtStart("doors", {}, 6)], [5, 6, 6]);
    assert.deepEqual([100, 200, 260, 370, 900].map(I.fullLine), [2, 4, 6, 6, 6]);
    const kinds = Array.from({ length: 6 }, (_, i) => I.kindAt(i));
    assert.equal(I.lineAtStart("early", { early: true }, 2), 2, "a narrow card holds two");
    for (let n = 2; n <= 6; n++) for (const early of [false, true]) {
      const at = (scene, st) => I.lineAtStart(scene, st, n), seen = [at("early", { early }), at("line", { early }), at("line", { early, gathered: true }), at("doors", { early })];
      assert.ok(seen.every((k, i) => !i || k >= seen[i - 1]) && seen.at(-1) === n, `a card for ${n}: never shorter from one time of day to the next: ${seen}`);
    }
    assert.equal(kinds.filter((k) => k === I.KID).length, 1, "one child in six");
  });
  test("the box: shut, then four down to one, empty from dusk", () => {
    assert.deepEqual([{}, { opened: true }, { opened: true, taken: 2 }, { opened: true, taken: 9 }].map((st) => I.boxAtStart("box", st)), [0, 1, 3, 6], "after the third, the last one and the bitten one put back");
    assert.deepEqual([I.boxAtStart("crumbs", {}), I.boxAtStart("empty", { opened: true })], [5, 5]);
  });
  test("every weather: umbrellas, snow, scarves, breath; the line is never shorter for it", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family, condition, band })) {
      const p = I.plan(c), w = p.wx, chilly = ["freezing", "cold", "cool"].includes(band);
      assert.ok(I.SCENES.includes(p.scene));
      assert.equal(w.wet, family === "rain" || family === "storm");
      assert.equal(w.snow, family === "snow");
      assert.deepEqual([w.scarf > 0, w.breath, w.stamp], [chilly, chilly, chilly], `${family} ${band}: scarves off when mild`);
      assert.equal(I.lineAtStart("doors", {}, 6), 6);
    }
    assert.equal(I.weatherOf(ctx({ condition: "windy", family: "partly" })).scarf, 2, "scarf ends stream back");
    for (const [i, sheets] of I.STREET.entries()) for (const f of [0, 6]) assert.notDeepEqual(sheets[2][f], sheets[1][f], `${i}: drawn so`);
    for (const phase of ["dawn", "morning"]) assert.deepEqual(["fog", "cloudy"].map((family) => I.plan(ctx({ phase, family })).lamp), [true, false], "the window glows in fog");
    assert.deepEqual(cells({ family: "fog" }).slice(3).map((c) => I.plan(c).lamp), [false, true, true], "the lamp over the table from dusk, whatever the weather");
  });
});

describe("the pictures", () => {
  test("the doughnut: round, filled, no hole; a paler stripe curved round it, sugar over the top", () => {
    const d = I.DOUGHNUT, bare = (r) => r.replace(/^\.+|\.+$/g, "");
    for (const r of d) assert.doesNotMatch(bare(r), /\./, "no hole");
    assert.ok(bare(d[0]).length < d[0].length - 4 && bare(d.at(-1)).length < d[0].length - 2, "rounded above and below");
    const width = (y) => (d[y].match(/E/g) || []).length, ends = d.map((r) => r.indexOf("E"));
    assert.deepEqual(d.map((r, y) => y).filter(width), [4, 5, 6], "one stripe round the middle, curved, with dough above and below it");
    assert.ok(ends[4] < ends[5] && ends[5] < ends[6] && width(6) < d[6].length, "never a straight band from edge to edge");
    for (let x = 1; x < 10; x++) assert.ok(d.filter((r) => r[x] === "E").length >= (x > 2 && x < 8 ? 2 : 1), `${x}: thick enough to see at real size`);
    assert.ok([3, 4, 7, 8].every((y) => d[y].includes("qqq")), "the same brown above and below it");
    assert.ok(text(d.slice(1, 4)).split(/[np]/).length > 7 && !/[np]/.test(text(d.slice(4))), "a soft patch of sugar over the top, not two or three dots");
    assert.ok(!text(d).includes("j") && text(I.BITTEN).split("j").length > 5, "the jam shows only once bitten");
    assert.ok(I.MINI.some((r) => /^qD+Q$/.test(r)), "striped in the window too");
    assert.doesNotMatch(text(I.MINI), /[pn]/, "no pale dots, which make eyes there");
  });
  test("the box counts its doughnuts", () => {
    const stripes = (f) => I.BOXES[f].map((r) => r.match(/qE{9}q/g)?.length || 0).reduce((a, b) => a + b);
    assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(stripes), [0, 4, 3, 2, 1, 0, 1]);
    assert.deepEqual([4, 5, 6].map((f) => text(I.BOXES[f]).includes("j")), [false, false, true], "the bitten one, put back");
    assert.ok(text(I.BOXES[5].slice(9, 16)).split("n").length > 30, "sugar left in the empty one");
    assert.ok(I.TABLES[1].slice(1, 5).every((r) => /n{2}/.test(r.slice(0, 8))) && !text(I.TABLES[0]).includes("n"), "a heap of sugar on the table, beside the box");
  });
  test("the people: eight frames in the street, nine at home; scarves and snow", () => {
    for (const [i, sheets] of I.STREET.entries()) for (const f of sheets) assert.equal(f.length, 8, `${i}`);
    assert.equal(I.GROWN.length, 9);
    assert.equal(I.CHILD.length, 9);
    const [off, on] = I.STREET[0];
    assert.ok(!text(off[6]).includes("e") && text(on[6]).includes("e"), "the first one's scarf");
    assert.ok(text(I.SNOW_ON[0][6]).includes("n"));
  });
  test("the bakery: six frames, lit and dark, snow; no white on the awning but in snow", () => {
    assert.equal(I.BAKERY.length, 6);
    assert.ok(!text(I.BAKERY[0]).includes("L") && text(I.BAKERY[1]).includes("L"));
    for (const f of I.BAKERY.slice(0, 3)) assert.doesNotMatch(text(f.slice(5, 11)), /[nwr]/, "a plain teal awning");
  });
});
