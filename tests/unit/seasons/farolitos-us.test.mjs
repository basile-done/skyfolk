// Farolitos (New Mexico, 24 December): one day on the calendar, one scene
// for each time of day (the bags set out with their sand, the candles, the
// lighting at dusk, the glowing rows with the fire and the walkers), the
// answer to every weather (the sand in the wind, electric lanterns in rain
// and wild weather, the relighting after rain, the bags in the snow), and
// the sprite rules (the bag's states, the steady fire, the people's props).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "farolitos-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", phase: "afternoon", rising: false, dark: false, wet: 0, ...extra });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");

describe("Farolitos on the calendar", () => {
  test("2027 to 2031: 24 December only, no lead-up, no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 23), null, `${y}`);
      assert.deepEqual(beat(y, 12, 24), [ID, "day", 0]);
      assert.equal(beat(y, 12, 25), null, `${y}`);
    }
  });
  test("the facts: fixed 24 Dec, every phase, the United States, New Mexico (a regional holiday), its names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 24]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["New Mexico"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Farolitos");
    assert.deepEqual(S.aka, ["Luminarias"]);
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
  });
});

describe("the story", () => {
  test("one scene for each time of day; an unknown rising at night is the evening", () => {
    assert.deepEqual(cells().map(I.sceneOf), ["setout", "setout", "setout", "candles", "lighting", "night"]);
    assert.deepEqual(cells().map((c) => I.plan(c).scene), I.SCENE_OF);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: null })), "night");
    assert.deepEqual(Object.keys(I.SCENES).sort(), [...new Set(I.SCENE_OF)].sort(), "every scene played is written, and every scene written is played");
  });
  test("the rows move on through the day: set and sanded, candled, lit; the other rows a step ahead", () => {
    assert.deepEqual(cells().map((c) => { const p = I.plan(c); return [p.from, p.to, p.others]; }), [[0, 2, 2], [0, 2, 2], [0, 2, 2], [2, 3, 3], [3, 4, 4], [4, 4, 4]]);
  });
  test("the four day shapes each play a complete story", () => {
    const run = (list) => list.map(([phase, rising]) => I.plan(ctx({ phase, rising })).scene);
    assert.deepEqual(run([["night", true], ["night", false]]), ["setout", "night"], "a night-only day: set out in the dark, then the rows glow");
    assert.deepEqual(run([["morning", true], ["afternoon", false]]), ["setout", "candles"], "no dusk, no night: the bags wait, candled and unlit");
    assert.deepEqual(run([["night", true], ["dawn", true], ["dusk", false], ["night", false]]), ["setout", "setout", "lighting", "night"]);
    assert.deepEqual(run([["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]]), ["setout", "setout", "candles", "lighting"]);
  });
  test("the weather: the sand in the wind, electric lanterns in rain and wild weather, the relight after rain, the bags in snow", () => {
    const at = (family, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family], ...extra }));
    assert.equal(at("partly", { condition: "windy" }).gust, true, "windy: the empty bags rock until their sand is in");
    assert.equal(at("clear").gust, false);
    for (const f of ["rain", "storm", "exceptional"]) assert.equal(at(f).electric, true, f);
    for (const f of ["clear", "partly", "cloudy", "snow", "fog"]) assert.equal(at(f).electric, false, f);
    assert.equal(at("storm").gust, false, "electric lanterns need no sand");
    assert.equal(at("snow").snow, true);
    const night = { phase: "night", rising: false };
    assert.deepEqual([at("clear", { ...night, wet: 2 }).relight, at("clear", { ...night, wet: 2 }).from], [true, 3], "the rain has just stopped: the row is relit");
    assert.equal(at("rain", { ...night, wet: 4 }).relight, false, "still raining: electric, nothing to relight");
    assert.equal(at("clear", { phase: "afternoon", wet: 2 }).relight, false);
    assert.deepEqual([at("storm", night).fire, at("rain", night).fire, at("clear", night).fire], ["laid", "embers", "embers"]);
    assert.deepEqual([at("storm").walkers, at("clear").walkers], [1, 2]);
  });
  test("the temperature: scarves and hands to the fire from cool down, not in the warm", () => {
    const at = (band) => I.plan(ctx({ band, phase: "night" }));
    assert.deepEqual(BANDS.map((b) => at(b).scarf), [true, true, true, false, false, false]);
    assert.deepEqual(BANDS.map((b) => at(b).warm), [true, true, true, false, false, false]);
    assert.equal(I.plan(ctx({ band: "freezing", family: "storm", condition: "lightning-rainy" })).warm, false, "no fire lit in a storm");
    assert.equal(I.plan(ctx({ band: "freezing" })).slip, true, "freezing and dry: one slip");
  });
  test("every weather, band and time of day has a plan for a written scene", () => {
    for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family: f, condition: cond, band })) {
      const P = I.plan(c);
      assert.ok(I.SCENES[P.scene], `${f} ${band} ${c.phase}`);
      assert.ok(P.from <= P.to && P.to <= 4);
    }
  });
  test("the places along a row: two at least, eight at most, inside the row", () => {
    for (const w of [40, 120, 300, 600, 1200]) {
      const xs = I.slotXs(w);
      assert.ok(xs.length >= 2 && xs.length <= I.ROW_MAX, `${w}`);
      assert.ok(xs.every((x, i) => x > 0 && x < w && (!i || x > xs[i - 1])));
    }
  });
});

describe("the pictures", () => {
  test("the bag: empty, its sand, lit, the same three with snow on the cuff; only the lit frames are gold", () => {
    const B = I.BAG;
    assert.equal(B.length, 6);
    assert.ok(B.every((f) => f.length === 8 && f.every((r) => r.length === 5)));
    assert.doesNotMatch(chars(B[0]), /Z/); assert.match(chars(B[1]), /Z/, "the sand shows low on the bag");
    for (const i of [0, 1, 3, 4]) assert.doesNotMatch(chars(B[i]), /[LIO]/, `frame ${i} unlit`);
    for (const i of [2, 5]) assert.match(chars(B[i]), /L/, `frame ${i} lit`);
    for (const i of [3, 4, 5]) assert.match(B[i][0], /n/, `frame ${i}: snow on the cuff`);
    for (const i of [0, 1, 2]) assert.doesNotMatch(B[i][0], /n/);
    assert.deepEqual(I.bagFrame({ electric: false, snow: true }, 2), ["bag", 4]);
    assert.deepEqual(I.litFrame({ electric: true }), ["lamp", 1]);
  });
  test("the fire: square-stacked wood, laid and then embers only (no flame frames stepped)", () => {
    const [laid, lit] = I.FIRE;
    assert.doesNotMatch(chars(laid), /[EF]/);
    assert.match(chars(lit), /[EF]/);
    assert.deepEqual(I.FIRE_STATES, { laid: 0, embers: 1 });
    assert.ok(Object.values(I.FIRE_STATES).every((v) => typeof v === "number"), "no stepped state: the embers hold still");
  });
  test("the people carry their things: the bucket, the taper, the bowls; nobody carries fire but the lighter", () => {
    const has = (frames, c) => frames.map((f) => chars(f).includes(c));
    assert.ok(has(I.NEIGHBOUR, "B").every(Boolean), "the bucket in every frame");
    assert.ok(has(I.NEIGHBOUR_WET, "B").every((x) => !x), "no sand bucket with the electric ones");
    assert.ok(has(I.LIGHTER, "Y").every(Boolean) && has(I.LIGHTER, "F").every(Boolean), "the taper, its tip lit");
    assert.ok(has(I.LIGHTER_BARE, "F").every((x) => !x));
    assert.ok(has(I.WALKER, "K").every(Boolean) && has(I.WALKER_SCARF, "S").every(Boolean));
    assert.ok(has(I.WALKER, "S").every((x) => !x), "no scarf on a warm night");
    for (const [k, frames] of Object.entries({ NEIGHBOUR: I.NEIGHBOUR, WARMER: I.WARMER, CHILD: I.CHILD, WALKER: I.WALKER })) assert.ok(has(frames, "F").every((x) => !x), `${k} holds no flame`);
    for (const [k, frames] of Object.entries({ NEIGHBOUR: I.NEIGHBOUR, CHILD: I.CHILD, LIGHTER: I.LIGHTER, WALKER: I.WALKER, WARMER: I.WARMER })) {
      assert.ok(frames.length >= 8, k);
      assert.ok(frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length)), `${k}: one size`);
    }
  });
});
