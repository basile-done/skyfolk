// Passover (United States): 14 and 15 Nisan with the evening before (the
// design's dates for 2027 to 2031, which are the research's sample dates);
// one scene per part and time of day, the search and the seder only after
// nightfall, the seder's turns, what the date remembers; the plate's foods
// and places, the goblet, nothing written; no wrapped twist on any card
// from 14 Nisan's afternoon on; the reader's constants; every weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const ID = "passover-us";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (part, day, k, extra = {}) => ctx({ part, dayIndex: day, phase: CELLS[k][0], rising: CELLS[k][1], ...extra });
const row = (part, day, st, n) => CELLS.map((_, k) => I.plan(at(part, day, k), st, n).now);
// The design's table: the search (the lead-up), 14 Nisan (the first seder), 15 Nisan (the second).
const DATES = {
  2027: [[4, 20], [4, 21], [4, 22]], 2028: [[4, 9], [4, 10], [4, 11]], 2029: [[3, 29], [3, 30], [3, 31]],
  2030: [[4, 16], [4, 17], [4, 18]], 2031: [[4, 6], [4, 7], [4, 8]],
};

describe("Passover on the calendar", () => {
  test("2027 to 2031: the search, then the two seder days; nothing before or after", () => {
    for (const [y, days] of Object.entries(DATES)) {
      const [[m, d]] = days, n = T.DAY.num(+y, m, d), on = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.equal(on(-1), null, `${y}`);
      assert.deepEqual(on(0), [ID, "lead", 0], `${y}: the search`);
      assert.deepEqual(on(1), [ID, "day", 0], `${y}: 14 Nisan`);
      assert.deepEqual(on(2), [ID, "day", 1], `${y}: 15 Nisan`);
      assert.equal(on(3), null, `${y}: no afterglow`);
      for (const [k, [mm, dd]] of days.entries()) assert.equal(T.DAY.num(+y, mm, dd), n + k, `${y}: the design's date ${mm}/${dd}`);
      assert.notEqual(new Date(+y, days[1][0] - 1, days[1][1]).getDay(), 6, `${y}: 14 Nisan is not a Saturday`);
    }
  });
  test("the facts: DATE.hebrew(1, 14, 2), lead 1, no afterglow, the United States, Jewish communities (regional), 0.3.1", () => {
    assert.deepEqual(S.date.how, ["hebrew", 1, 14, 2]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    for (const p of ["lead", "day"]) assert.equal(S.parts[p].phases, undefined, `${p}: every phase plays`);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Jewish communities"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Passover");
    assert.equal(S.aka, undefined);
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the lead-up and each seder day", () => {
    for (const [part, day] of [["lead", 0], ["day", 0], ["day:1", 1]]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part, b.dayIndex], [ID, part.split(":")[0], day]);
    }
  });
});

describe("the story", () => {
  test("the reader's choices, one constant each, as the design made them (PLATE_SIX left to the reader)", () => {
    assert.equal(typeof I.PLATE_SIX, "boolean");
    assert.deepEqual([I.DOOR_SCENE, I.CHILD_HOLDS_CANDLE, I.PIECES, I.NIGHTFALL_STRICT, I.SECOND_TABLE_BY_DAY, I.BURN_AT_DAWN, I.GOBLET_FILL, I.SMALL_CUPS],
      [true, true, 10, true, false, true, true, true]);
    assert.deepEqual(I.TURN, ["questions", "hunt", "door"]);
  });
  test("the evening before: tools, hide by day, ready at dusk, the search after nightfall; lastlook once all are found", () => {
    assert.deepEqual(row("lead", 0), ["tools", "hide", "hide", "hide", "ready", "search"]);
    assert.deepEqual(row("lead", 0, { hidden: true, found: 4 }), ["tools", "hide", "hide", "hide", "ready", "search"]);
    assert.equal(I.plan(at("lead", 0, 5), { found: 10, done: true }).now, "lastlook");
    assert.equal(I.plan(at("lead", 0, 5), { done: true }).scene, "search");
    assert.equal(I.plan(at("lead", 0, 0)).scene, "ready", "the small hours' tools are the text's ready");
  });
  test("14 Nisan: the bag, the burning at dawn and in the morning, the laying, the gathering, the seder", () => {
    assert.deepEqual(row("day", 0), ["bag", "burn", "burn", "lay", "gather", "seder"]);
    assert.equal(I.plan(at("day", 0, 2), { burned: true }).burned, true);
    assert.equal(I.plan(at("day", 0, 3)).table, "cloth");
    assert.equal(I.plan(at("day", 0, 3), { laid: true }).table, "unbooked", "laid, the books not brought yet");
    assert.equal(I.TABLES.unbooked.books, 0);
    assert.equal(I.plan(at("day", 0, 3), { laid: true, books: true }).table, "laid");
    assert.equal(I.plan(at("day", 0, 4)).table, "laid");
    assert.equal(I.plan(at("day", 0, 4), { sat: true }).table, "seated");
  });
  test("15 Nisan: late, matzah and the walk in turn by day, the gathering at cloth and matzot, the seder with the plate set down first", () => {
    assert.deepEqual(row("day", 1, {}, 0), ["late", "matzah", "matzah", "matzah", "gather", "seder"]);
    assert.deepEqual(row("day", 1, {}, 1), ["late", "walk", "walk", "walk", "gather", "seder"]);
    for (const k of [1, 2, 3]) assert.equal(I.plan(at("day", 1, k), {}, 1).scene, "matzah");
    assert.equal(I.plan(at("day", 1, 4)).table, "d1gather");
    assert.equal(I.plan(at("day", 1, 5)).table, "setdown");
    assert.equal(I.plan(at("day", 1, 5), { laid: true }).table, "seated");
    assert.equal(I.plan(at("day", 0, 5)).table, "seated", "14 Nisan's table is laid by day");
  });
  test("the seder: the reading opens every sequence, then the questions, the hunt and the door in turn", () => {
    for (const day of [0, 1]) {
      const p = I.plan(at("day", day, 5));
      assert.deepEqual([p.opener, p.scene, p.now], ["seder", "rites", "seder"]);
      assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.plan(at("day", day, 5), { n }).rite), ["questions", "hunt", "door", "questions", "hunt"]);
    }
  });
  test("the search and the seder only after nightfall: at dusk and in the small hours never, nor at night when the sun is rising", () => {
    for (const part of ["lead", "day"]) for (const day of part === "lead" ? [0] : [0, 1]) {
      for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(!["search", "lastlook", "seder"].includes(I.plan(ctx({ part, dayIndex: day, phase, rising: phase === "dawn" || phase === "morning" })).now), `${part} ${day} ${phase}`);
      assert.ok(!["search", "seder"].includes(I.plan(ctx({ part, dayIndex: day, phase: "night", rising: true })).now));
      assert.ok(["search", "seder"].includes(I.plan(ctx({ part, dayIndex: day, phase: "night", rising: null })).now), "a night whose sun is not known is after nightfall");
    }
  });
  test("the wrapped twists stand on the cards only on the evening before: none from 14 Nisan on", () => {
    for (let k = 0; k < 6; k++) {
      assert.equal(I.plan(at("day", 0, k)).packets, false, `14 Nisan, cell ${k}`);
      assert.equal(I.plan(at("day", 1, k)).packets, false, `15 Nisan, cell ${k}`);
    }
    for (const k of [1, 2, 3, 5]) assert.equal(I.plan(at("lead", 0, k)).packets, true);
  });
  test("ten twists, two a card: fewer on a small dashboard, never fewer than three", () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6].map(I.pieceCount), [2, 4, 6, 8, 10, 10]);
  });
  test("the burning: flames 6 s, 3 s in rain, none in a storm (straight to embers)", () => {
    assert.equal(I.plan(at("day", 0, 2)).flameMs, 6000);
    assert.equal(I.plan(at("day", 0, 2, { family: "rain", condition: "rainy" })).flameMs, 3000);
    assert.equal(I.plan(at("day", 0, 2, { family: "storm", condition: "lightning-rainy" })).flameMs, 0);
  });
  test("every weather, band and cell plans a scene the show has", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [part, day] of [["lead", 0], ["day", 0], ["day", 1]]) for (let k = 0; k < 6; k++) {
      const p = I.plan(at(part, day, k, { family, condition, band }), {}, k);
      assert.ok(I.SCENES.includes(p.now), `${part} ${day} ${k} ${family} ${band}: ${p.now}`);
    }
  });
});

describe("the pictures", () => {
  const chars = (rows) => rows.join("");
  test("the plate: five foods (six with PLATE_SIX) at their places, the bitter herb in the middle (the second below it at six o'clock); nothing else on it", () => {
    assert.deepEqual(I.FOODS, I.PLATE_SIX ? ["egg", "bone", "maror", "chazeret", "karpas", "charoset"] : ["egg", "bone", "maror", "karpas", "charoset"]);
    const p = I.plate(), [mx, my] = I.PLATE_LAYOUT.maror, [cx, cy] = I.PLATE_LAYOUT.chazeret;
    assert.equal(p[my][mx + 1], "M", "the bitter herb in the middle");
    assert.ok(cy > my && cx === mx, "the second bitter herb's place straight below it");
    assert.equal(p[cy][cx + 1], I.PLATE_SIX ? "R" : "I", "six o'clock: the second bitter herb, or the bare plate");
    assert.equal(p.length, 7);
    assert.equal(p[0].length, 15);
    for (const ch of I.PLATE_SIX ? "OZMRCK" : "OZMCK") assert.ok(chars(p).includes(ch), ch);
    if (!I.PLATE_SIX) assert.ok(!chars(p).includes("R"), "no second bitter herb");
    assert.match(chars(p), /^[.iIOZBMRCKt]+$/, "only the plate and its foods");
  });
  test("the goblet: filled with one dark row at the rim, twice a small cup's height; the cups are plain", () => {
    const [g] = I.ART.goblet.frames, [c] = I.ART.cup.frames;
    assert.equal(g.length, 7);
    assert.equal(c.length * 2 + 1, g.length);
    assert.equal(g[0].replace(/[^W]/g, "").length, 2);
    assert.ok(!chars(g.slice(1)).includes("W"));
    assert.ok(!chars(c).includes("W"));
  });
  test("the table: the goblet and the cups stand on the cloth before the plate comes and are never taken off again", () => {
    for (const [k, t] of Object.entries(I.TABLES)) if (t.plate) assert.equal(t.goblet, 1, k);
    assert.deepEqual([I.TABLES.cloth.goblet, I.TABLES.cloth.cups, I.TABLES.cloth.plate], [1, 1, 0], "14 Nisan's cloth already holds the goblet and the cups");
    assert.equal(I.TABLES.seated.s0 + I.TABLES.seated.s1 + I.TABLES.seated.s2 + I.TABLES.seated.s3, 4);
    assert.equal(I.TABLES.d1.plate, 0);
    assert.equal(I.TABLES.d1gather.plate, 0, "15 Nisan's table before nightfall: the cloth and the covered matzot");
    assert.deepEqual([I.TABLES.setdown.goblet, I.TABLES.setdown.plate], [1, 0], "15 Nisan's seder opens with the goblet standing, the plate still to come");
  });
  test("no cup is ever lifted: nobody carries or holds the goblet or a small cup", () => {
    const src = readFileSync(new URL("../../../src/seasons/passover-us.js", import.meta.url), "utf8");
    assert.doesNotMatch(src, /(carry|wearFrame)\([^)]*S\.(goblet|cup)\b/);
  });
  test("the door's doorway is one flat dark colour, nothing in it; the open door shows no figure", () => {
    const f = I.door(2), inside = f.slice(2, 18).map((r) => r.slice(2, 9)).join("");
    assert.match(inside, /^m+$/);
    for (const n of [0, 1, 2]) assert.match(chars(I.door(n)), /^[.7D2ymB]+$/);
  });
  test("the candle's flame is one fixed picture; only the pan holds the ember colours, low (five pixels at most)", () => {
    assert.equal(I.CANDLE.length, 2);
    for (const [name, a] of Object.entries(I.ART)) if (name !== "pan") assert.ok(!a.frames.some((f) => /[EF]/.test(chars(f))), name);
    for (const f of I.PAN) { const top = f.findIndex((r) => /[EF]/.test(r)); assert.ok(top < 0 || top >= 1, "flames from row 1 down"); }
    assert.deepEqual(I.PAN_STATES, { empty: 0, laid: 1, flames: [2, 2], embers: 4, dying: 5, ash: 6 });
  });
  test("figures: walk, jump, slip and stand where the toolkit looks; every frame of a sprite the same size", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const [w, h] = [a.frames[0][0].length, a.frames[0].length];
      for (const f of a.frames) { assert.equal(f.length, h, name); for (const r of f) assert.equal(r.length, w, name); }
    }
    assert.equal(I.ADULT.length, 14);
    assert.equal(I.KID.length, 18);
    assert.deepEqual([I.ADULT[0].length, I.ADULT[0][0].length, I.KID[0].length, I.KID[0][0].length], [18, 12, 14, 10]);
  });
  test("nothing written: no letters on books or anywhere else, no blue on the cloth, the plate or the clothes", () => {
    for (const k of ["u", "v", "g"]) for (const [name, a] of Object.entries(I.ART)) assert.ok(!a.frames.some((f) => chars(f).includes(k)), `${name}: ${k}`);
  });
});
