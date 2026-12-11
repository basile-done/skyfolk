// Maine Maple Sunday (Maine, the Saturday on or after 21 March and the
// fourth Sunday of March): two main days, no lead-up and no afterglow; one
// scene for each time of day (the night round, the fire lit, the breakfast
// and the tour, the boil and the ride, the draw-off, the late boil); the sap
// read from the thermometer (frozen, running, still, over; a mild day runs
// once the date has frozen); the ground under the lane and the old snow; the
// weather's answers; and the sprite rules (the sugarhouse's lit states, the
// maple's icicle and snowy lid, the people's poses, no lettering).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "maine-maple-sunday-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", phase: "afternoon", rising: false, dark: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");

describe("Maine Maple Sunday on the calendar", () => {
  // the design's table: the Saturday and the fourth Sunday of March
  const DATES = { 2027: [27, 28], 2028: [25, 26], 2029: [24, 25], 2030: [23, 24], 2031: [22, 23] };
  test("2027 to 2031: Saturday and Sunday, nothing before or after", () => {
    for (const [y, [sat, sun]] of Object.entries(DATES)) {
      assert.equal(beat(+y, 3, sat - 1), null, `${y}: the Friday`);
      assert.deepEqual(beat(+y, 3, sat), [ID, "day", 0], `${y}: the Saturday`);
      assert.deepEqual(beat(+y, 3, sun), [ID, "day", 1], `${y}: the Sunday`);
      assert.equal(beat(+y, 3, sun + 1), null, `${y}: the Monday`);
      assert.equal(new Date(+y, 2, sat).getDay(), 6);
      assert.equal(new Date(+y, 2, sun).getDay(), 0);
      assert.ok(sun >= 22 && sun <= 28, "the fourth Sunday of March");
    }
  });
  test("the published dates: 23-24 March 2024 and 22-23 March 2025", () => {
    assert.deepEqual([beat(2024, 3, 23), beat(2024, 3, 24)], [[ID, "day", 0], [ID, "day", 1]]);
    assert.deepEqual([beat(2025, 3, 22), beat(2025, 3, 23)], [[ID, "day", 0], [ID, "day", 1]]);
  });
  test("the facts: weekdayOnOrAfter(3, 21, Saturday, 2 days), every phase, the United States, Maine, its other name", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["weekdayOnOrAfter", 3, 21, 6, 2]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Maine"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Maine Maple Sunday");
    assert.deepEqual(S.aka, ["Maine Maple Weekend"]);
  });
  test("seasonal_preview picks the Saturday, and :day:1 the Sunday", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
    const s = T.seasonFor(card({ seasonal_preview: `${ID}:day:1`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([s.id, s.part, s.dayIndex], [ID, "day", 1]);
  });
});

describe("the story", () => {
  test("one scene for each time of day, the morning and the afternoon opened by their own", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["freeze", "fire", "tour", "ride", "drawoff", "late"]);
    assert.deepEqual(cells().map((c) => I.plan(c).opener || null), [null, null, "breakfast", "boil", null, null]);
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "late", "an unknown rising at night is the evening");
    const all = [...new Set([...I.SCENE_OF, ...Object.values(I.OPENER)])].sort();
    assert.deepEqual(Object.keys(I.SCENES).sort(), all, "every scene played is written, and every scene written is played");
    for (const d of [0, 1]) assert.deepEqual(cells({ dayIndex: d }).map((c) => I.plan(c).scene), I.SCENE_OF, "both days play the same");
  });
  test("the sequences: the opener first, then the scene and the opener in turn; in wild weather the opener only", () => {
    const run = (c, n = 5) => Array.from({ length: n }, (_, i) => I.sequenceOf(I.plan(c), i));
    assert.deepEqual(run(ctx({ phase: "morning", rising: true })), ["breakfast", "tour", "breakfast", "tour", "breakfast"]);
    assert.deepEqual(run(ctx({ phase: "afternoon" })), ["boil", "ride", "boil", "ride", "boil"]);
    assert.deepEqual(run(ctx({ phase: "dusk" }), 2), ["drawoff", "drawoff"]);
    for (const f of ["storm", "exceptional"]) {
      assert.deepEqual(run(ctx({ phase: "afternoon", family: f, condition: FAMILIES[f] }), 3), ["boil", "boil", "boil"], f);
      assert.deepEqual(run(ctx({ phase: "morning", rising: true, family: f, condition: FAMILIES[f] }), 3), ["breakfast", "breakfast", "breakfast"], f);
      const p = I.plan(ctx({ family: f, condition: FAMILIES[f] }));
      assert.deepEqual([p.tour, p.ride], [false, false]);
    }
    for (const f of ["clear", "rain", "snow", "fog"]) { const p = I.plan(ctx({ family: f, condition: FAMILIES[f] })); assert.deepEqual([p.tour, p.ride], [true, true], f); }
  });
  test("the house through the day: dark in the night, lit at dawn, burning by day, embers at dusk once drawn, embers in the evening", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).house), ["cold", "cold", "fire", "fire", "fire", "low"]);
    assert.equal(I.plan(ctx({ phase: "dawn", rising: true }), { lit: true }).house, "fire", "once lit, a later dawn starts lit");
    assert.equal(I.plan(ctx({ phase: "dusk" }), { drawn: true }).house, "low", "once drawn off, a later dusk starts on embers");
    assert.deepEqual(I.HOUSE_AT, { freeze: "cold", fire: "cold", breakfast: "fire", tour: "fire", boil: "fire", ride: "fire", drawoff: "fire", late: "low" });
  });
  test("the four day shapes each play a complete story", () => {
    const run = (list) => list.map(([phase, rising]) => I.plan(ctx({ phase, rising })).scene);
    assert.deepEqual(run([["night", true], ["night", false]]), ["freeze", "late"], "a night-only day: the round, then the boil, a taste and the syrup in the evening");
    assert.deepEqual(run([["morning", true], ["afternoon", false]]), ["tour", "ride"], "morning and afternoon: the fire already burns");
    assert.equal(I.plan(ctx({ phase: "morning", rising: true })).house, "fire");
    assert.deepEqual(run([["night", true], ["dawn", true], ["dusk", false], ["night", false]]), ["freeze", "fire", "drawoff", "late"]);
    assert.deepEqual(run([["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]]), ["fire", "tour", "ride", "drawoff"]);
  });
  test("the sap follows the thermometer: frozen, running by day in the cold and the cool, still at night, over from the mild up", () => {
    assert.deepEqual(BANDS.map((band) => I.sapOf(ctx({ band }))), ["frozen", "running", "running", "over", "over", "over"]);
    assert.deepEqual(BANDS.map((band) => I.sapOf(ctx({ band, phase: "night" }))), ["frozen", "still", "still", "over", "over", "over"]);
    assert.equal(I.sapOf(ctx({ band: "mild" }), { frost: true }), "running", "the night froze, the day thaws");
    assert.equal(I.sapOf(ctx({ band: "warm" }), { frost: true }), "over");
    assert.equal(I.sapOf(ctx({ band: "mild" })), "over");
    assert.equal(I.sapOf(ctx({ band: "cold", family: "snow", condition: "snowy" })), "running", "snow in the cold band still runs");
  });
  test("the steam: none while the fire is out, full while it burns and the sap runs, thin otherwise", () => {
    assert.equal(I.steamOf(ctx(), "cold", "running"), 0);
    assert.equal(I.steamOf(ctx(), "fire", "running"), 2);
    for (const sap of ["frozen", "still", "over"]) assert.equal(I.steamOf(ctx(), "fire", sap), 1, sap);
    assert.equal(I.steamOf(ctx(), "low", "running"), 1);
    assert.deepEqual(BANDS.map((band) => I.plan(ctx({ band })).steam), [1, 2, 2, 1, 1, 1], "the afternoon's steam by band");
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).steam, 0);
  });
  test("the ground and the old snow come from the weather, never the date", () => {
    const at = (family, extra = {}) => I.groundOf(ctx({ family, condition: FAMILIES[family], ...extra }));
    assert.equal(at("snow"), "snow");
    assert.equal(at("rain", { band: "freezing" }), "mud");
    assert.equal(at("storm"), "mud");
    assert.equal(at("clear", { wet: 2, band: "warm" }), "mud", "rain has just stopped");
    assert.equal(at("clear", { band: "freezing" }), "frozen");
    assert.deepEqual(BANDS.map((band) => at("clear", { band })), ["frozen", "mud", "mud", "dry", "dry", "dry"]);
    assert.deepEqual(BANDS.map((band) => I.patchesOf(ctx({ band }))), [true, true, false, false, false, false]);
    assert.equal(I.patchesOf(ctx({ band: "cold", family: "snow", condition: "snowy" })), false, "while it snows the caps carry it");
  });
  test("the looks: snow on the roof in snow or frost, icicles when frozen, snowy lids in snow, the ice cream in the heat", () => {
    const p = (extra) => I.plan(ctx(extra));
    assert.equal(I.houseState(p({ band: "freezing" }), "fire"), "snowFire");
    assert.equal(I.houseState(p({ family: "snow", condition: "snowy" }), "low"), "snowLow");
    assert.equal(I.houseState(p({}), "cold"), "cold");
    assert.equal(I.mapleFrame(p({ band: "freezing" })), 1);
    assert.equal(I.mapleFrame(p({ band: "freezing", family: "snow", condition: "snowy" })), 3);
    assert.equal(I.mapleFrame(p({ band: "cold", family: "snow", condition: "snowy" })), 2);
    assert.equal(I.mapleFrame(p({ band: "mild" })), 0);
    assert.equal(I.tableFrame(1, p({ band: "hot" })), 4);
    assert.equal(I.tableFrame(2, p({ band: "cold" })), 2);
    assert.equal(p({ condition: "windy", family: "partly" }).lean, 14, "the wind leans the steam and smoke");
    assert.equal(p({ condition: "windy", family: "partly" }).straws, true);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).lean, 20);
  });
  test("every weather, band and time of day has a plan for a written scene", () => {
    for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family: f, condition: cond, band })) for (const st of [{}, { lit: true, drawn: true, frost: true }]) {
      const P = I.plan(c, st);
      for (let n = 0; n < 3; n++) assert.ok(I.SCENES[I.sequenceOf(P, n)], `${f} ${band} ${c.phase}`);
      assert.ok(I.HOUSE_STATES[I.houseState(P, P.house)] != null, `${f} ${band}: ${P.house}`);
    }
  });
});

describe("the pictures", () => {
  const FR = (name) => I.ART[name].frames;
  test("every sprite keeps one size across its frames, and only palette colours", () => {
    for (const [k, a] of Object.entries(I.ART)) {
      const f0 = a.frames[0];
      assert.ok(a.frames.every((f) => f.length === f0.length && f.every((r) => r.length === f0[0].length)), k);
      for (const f of a.frames) for (const ch of chars(f)) assert.ok(ch === "." || ch in I.MM_PAL, `${k}: ${ch}`);
    }
  });
  test("the sizes of the design: people 12 × 18 and 10 × 14, the sugarhouse 44 × 30, a maple 10 × 26, the table 38 × 11, the wagon 50 × 18", () => {
    const size = (k) => [FR(k)[0][0].length, FR(k)[0].length];
    assert.deepEqual(size("maker"), [12, 18]);
    assert.deepEqual(size("parent"), [12, 18]);
    assert.deepEqual(size("child"), [10, 14]);
    assert.deepEqual(size("house"), [44, 30]);
    assert.deepEqual(size("maple"), [10, 26]);
    assert.deepEqual(size("table"), [38, 11]);
    assert.deepEqual(size("wagon"), [50, 18]);
    assert.equal(FR("maker").length, 15);
    assert.equal(FR("child").length, 11);
  });
  test("the sugarhouse: lit (embers) only with the door open; the stepped fire; snow on the roof in its snow states", () => {
    const H = I.HOUSE, lit = (f) => /[EF]/.test(chars(f));
    assert.deepEqual(H.map(lit), [false, true, true, true, false, true, true, true]);
    assert.notDeepEqual(H[1], H[2], "the fire's two frames stir");
    for (const i of [0, 1, 2, 3]) assert.doesNotMatch(H[i][8], /n/, `frame ${i}: bare roof`);
    for (const i of [4, 5, 6, 7]) assert.match(H[i][8], /n/, `frame ${i}: snow on the roof`);
    assert.deepEqual(I.HOUSE_STATES, { cold: 0, fire: [1, 2], low: 3, snowCold: 4, snowFire: [5, 2], snowLow: 7 });
    assert.doesNotMatch(chars(H[3]), /F/, "low: embers, no flame tips");
  });
  test("the maple: a dry spout, an icicle, the same with snow on the lid; the pair joined by the tubing", () => {
    const [dry, ice, snowDry, snowIce] = I.MAPLE;
    assert.doesNotMatch(chars(dry), /I/); assert.match(chars(ice), /I/); assert.match(chars(snowIce), /I/);
    assert.doesNotMatch(chars(dry), /n/); assert.match(chars(snowDry), /n/);
    assert.ok(I.MAPLE_PAIR.every((f) => /U/.test(chars(f))), "the tubing on every pair");
    assert.ok(I.MAPLE.every((f) => !/U/.test(chars(f))), "no tubing on a single maple");
  });
  test("the people: the maker's split log, ladle and buckets; the taste cup; the child seated with a fork; nobody wears a hat", () => {
    const M = I.peopleFrames("maker"), C = I.peopleFrames("child"), V = I.peopleFrames("parent");
    assert.match(chars(M[I.MF.feed]), /W/, "the split log");
    assert.doesNotMatch(chars(M[I.MF.rake]), /W/, "raking: no log");
    assert.match(chars(M[I.MF.ladle]), /M/, "amber on the ladle");
    for (const f of [I.MF.carry, I.MF.carry + 1]) assert.match(chars(M[f]), /T/, "the buckets");
    assert.match(chars(V[I.F.taste]), /M/, "the cup's taste of syrup");
    assert.match(chars(C[I.F.taste]), /M/);
    assert.match(chars(C[I.F.eat]), /T/, "the fork");
    for (const [k, frames] of Object.entries({ maker: M, child: C, parent: V })) {
      assert.ok(frames.every((f) => !/[EF]/.test(chars(f))), `${k} holds no fire`);
      assert.ok(frames.every((f) => f[0].replace(/\./g, "").length <= 4), `${k}: a bare head`);
    }
  });
  test("the table and the can carry no label: plain shapes; the stack goes full, half, empty; the ice cream only in the heat frames", () => {
    const T3 = I.TABLE;
    assert.equal(T3.length, 6);
    const cream = (f) => f.slice(0, 6).some((r) => r.slice(25, 30).includes("n"));
    assert.deepEqual(T3.map(cream), [false, false, false, true, true, true]);
    const pancakes = (f) => (chars(f).match(/C/g) || []).length;
    assert.ok(pancakes(T3[0]) > pancakes(T3[1]) && pancakes(T3[1]) > pancakes(T3[2]));
    assert.deepEqual(I.CAN.map((f) => f[2]), ["TTTTT", "TNNNT", "TMMMT"]);
  });
  test("the wagon: a horse at a walk (two frames), no whip, riders on the hay, none dressed as someone on the cards", () => {
    const [a, b] = I.WAGON;
    assert.notDeepEqual(a, b);
    assert.match(chars(a), /K/); assert.match(chars(a), /Y/);
    assert.match(chars(a), /3/); assert.match(chars(a), /6/); assert.match(chars(a), /5/);
    for (const who of ["maker", "child"]) assert.doesNotMatch(chars(a), new RegExp(I.PEOPLE[who][1].J), `not the ${who}'s jacket`);
  });
});
