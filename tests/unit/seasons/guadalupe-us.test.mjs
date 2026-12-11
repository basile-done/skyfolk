// Our Lady of Guadalupe (United States): 12 December with its eve, the
// dates 2027 to 2031 as the design's table; one scene per part and time of
// day (the eve's crossings and walk, the day's serenade and roses, the
// morning's musicians); the crowd cut to the card; her image small, framed
// and the same in every frame of the church; the figures' colours; every
// weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "guadalupe-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (part, k, extra = {}) => ctx({ part, phase: CELLS[k][0], rising: CELLS[k][1], ...extra });
// the design's table: the eve (lead) and the day, 2027 to 2031
const TABLE = { 2027: [11, 12], 2028: [11, 12], 2029: [11, 12], 2030: [11, 12], 2031: [11, 12] };

describe("Our Lady of Guadalupe on the calendar", () => {
  test("2027 to 2031: the eve on 11 December, the day on 12 December, nothing after", () => {
    for (const [y, [eve, day]] of Object.entries(TABLE)) {
      assert.equal(beat(+y, 12, eve - 1), null, `${y}-12-${eve - 1}`);
      assert.deepEqual(beat(+y, 12, eve), [ID, "lead", 0], `${y}: the eve`);
      assert.deepEqual(beat(+y, 12, day), [ID, "day", 0], `${y}: the day`);
      assert.equal(beat(+y, 12, day + 1), null, `${y}: no afterglow`);
    }
  });
  test("the facts: DATE.fixed(12, 12), one lead-up day, no afterglow, no phase limits, the United States, Mexican American communities, 0.3.1", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 12]);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.parts.lead.phases, undefined);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Mexican American communities"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Our Lady of Guadalupe");
    assert.deepEqual(S.aka, ["Día de la Virgen de Guadalupe", "Feast of Our Lady of Guadalupe", "Fiesta de Nuestra Señora de Guadalupe"]);
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the eve and the day", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  test("the eve: the crossings until dusk, the walk at dusk and in the evening", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => I.plan(at("lead", k)).scene), ["ready", "ready", "ready", "ready", "walk", "walk"]);
  });
  test("the day: the serenade in the small hours and at dawn, the roses from the morning, the musicians with them in the morning", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => I.plan(at("day", k)).scene), ["serenade", "serenade", "roses-music", "roses", "roses", "roses"]);
    assert.equal(I.plan(at("day", 2)).base, "roses");
    assert.equal(I.plan(at("day", 2)).band, true);
    assert.equal(I.plan(at("day", 3)).band, false);
  });
  test("the walkers arrive at the serenade in the small hours only (the song carried to dawn without them)", () => {
    assert.equal(I.plan(at("day", 0)).arrive, true);
    assert.equal(I.plan(at("day", 1)).arrive, false);
    assert.deepEqual(I.arriversOf(I.plan(at("day", 0))), ["walkerA", "walkerB"]);
    assert.deepEqual(I.arriversOf(I.plan(at("day", 0), 0, true)), ["walkerA"]);
    assert.deepEqual(I.arriversOf(I.plan(at("day", 1))), []);
  });
  test("the church is lit for the serenade, and for the roses at dusk, in the evening and in fog", () => {
    assert.equal(I.plan(at("day", 1)).lit, true);
    assert.equal(I.plan(at("day", 2)).lit, false);
    assert.equal(I.plan(at("day", 3, { family: "fog", condition: "fog" })).lit, true);
    assert.equal(I.plan(at("day", 4)).lit, true);
    assert.equal(I.plan(at("day", 5)).lit, true);
    assert.equal(I.churchFrame(true, true), 3);
    assert.equal(I.churchFrame(false, false), 0);
  });
  test("the eve's crossings take turns by sequence, the sides alternate, the roses come in and go out in turn", () => {
    assert.deepEqual([0, 1, 2, 3].map((s) => I.plan(at("lead", 2), s).cross), [0, 1, 2, 0]);
    assert.deepEqual([0, 1, 2].map((s) => I.plan(at("lead", 5), s).side), [1, -1, 1]);
    assert.deepEqual(I.rosesCast(I.plan(at("day", 3), 0)), { lay: "carrierA", in: ["child", "carrierB"] });
    assert.deepEqual(I.rosesCast(I.plan(at("day", 3), 1)), { out: ["walkerB", "walkerC"], in: ["carrierA"] });
    assert.deepEqual(I.rosesCast(I.plan(at("day", 3), 0, true)), { lay: "carrierA", in: ["child"] });
  });
  test("the walk: five on a wide screen, four on a phone, a carrier and the child among them; the pause is cut in wild weather", () => {
    assert.equal(I.plan(at("lead", 5)).n, 5);
    assert.equal(I.plan(at("lead", 5), 0, true).n, 4);
    assert.deepEqual(I.WALKERS.slice(0, 4), ["walkerA", "carrierA", "child", "walkerB"]);
    assert.equal(I.plan(at("lead", 5)).pause, 2500);
    assert.equal(I.plan(at("lead", 5, { family: "storm", condition: "lightning-rainy" })).pause, 1000);
    assert.equal(I.plan(at("lead", 5, { family: "exceptional", condition: "exceptional" })).pause, 1000);
  });
  test("the crowd: musicians and singers alternating, cut to the card, never below one musician and one singer", () => {
    assert.deepEqual(I.crowdOf(false, 9), ["guitar", "singerA", "trumpet", "singerB", "violin", "child"]);
    assert.deepEqual(I.crowdOf(true, 9), ["guitar", "singerA", "trumpet", "child"]);
    assert.deepEqual(I.crowdOf(false, 3), ["guitar", "singerA", "trumpet"]);
    assert.deepEqual(I.crowdOf(false, 0), ["guitar", "singerA"]);
    assert.ok(I.placesOf(200) >= 6);
    assert.equal(I.placesOf(20), 0);
  });
  test("the weather: no scene changes; the notes drift with the wind, straight up in the rain; ice and cold as the looks say", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const part of ["lead", "day"]) for (let k = 0; k < 6; k++) {
      const p = I.plan(at(part, k, { family, condition, band }));
      assert.equal(p.scene, I.plan(at(part, k)).scene, `${family} ${band} ${part} ${k}`);
    }
    assert.equal(I.plan(at("day", 0, { family: "rain", condition: "rainy" })).lean, 0);
    assert.equal(I.plan(at("day", 0, { family: "partly", condition: "windy" })).lean, 12);
    assert.equal(I.plan(at("day", 0, { family: "storm", condition: "lightning-rainy" })).lean, 18);
    assert.equal(I.plan(at("lead", 5, { band: "freezing" })).slip, true);
    assert.equal(I.plan(at("lead", 5, { band: "freezing", family: "snow", condition: "snowy" })).slip, false);
    assert.equal(I.plan(at("lead", 5, { band: "cold" })).warm, true);
    assert.equal(I.plan(at("lead", 5, { band: "cool" })).warm, true);
    assert.equal(I.plan(at("lead", 5, { band: "mild" })).warm, false);
    assert.equal(I.plan(at("lead", 5, { band: "hot" })).warm, false);
    assert.equal(I.plan(at("lead", 2, { family: "rain", condition: "rainy" })).sky, "palm");
    assert.equal(I.plan(at("lead", 2, { band: "freezing" })).sky, "warm");
    assert.equal(I.plan(at("lead", 2)).sky, "nod");
  });
});

describe("the art", () => {
  test("every figure: walk 0-3, jump, slip, stand and its own (the carrier one, the others two); adults 14 × 19, the instruments 16 × 19, the child 11 × 15", () => {
    for (const [name, frames] of Object.entries(I.SHEETS)) {
      assert.equal(frames.length, name === "carrier" ? 8 : 9, name);
      const w = name === "child" ? 11 : ["guitar", "trumpet", "violin"].includes(name) ? 16 : 14, h = name === "child" ? 15 : 19;
      for (const f of frames) { assert.equal(f.length, h, name); for (const r of f) assert.equal(r.length, w, name); }
    }
  });
  test("her image is small, framed and the same in every frame of the church; the cross on every frame; snow only on the roof", () => {
    const [x0, x1] = I.CH.niche;
    const cut = (f) => f.slice(13, I.CH.ledge + 1).map((r) => r.slice(x0 - 1, x1 + 2)).join("\n");
    assert.equal(I.CHURCH.length, 4);
    for (const f of I.CHURCH) {
      assert.equal(f.length, I.CH.h); assert.equal(f[0].length, I.CH.w);
      assert.equal(cut(f), cut(I.CHURCH[0]));
      assert.equal(f[0][I.CH.cx], "C"); assert.equal(f[1].slice(I.CH.cx - 1, I.CH.cx + 2), "CCC");
    }
    assert.equal(I.IMAGE, true);
    assert.equal(I.IMAGE_ROWS.length, 9);
    for (const r of I.IMAGE_ROWS) assert.equal(r.length, 7);
    assert.ok(I.CHURCH[0].slice(15, 24).every((r) => r[x0] === "a" && r[x1] === "a"), "the frame");
    assert.ok(I.CHURCH[2].join("").includes("n") && !I.CHURCH[0].join("").includes("n"));
    // the image's colours are nowhere else on the church
    const elsewhere = I.CHURCH[1].map((r, y) => (y >= 14 && y <= 24 ? r.slice(0, x0) + r.slice(x1 + 1) : r)).join("");
    assert.doesNotMatch(elsewhere, /[YMG]/);
  });
  test("the figures: coats never green or white, and no figure in red, white and green together", () => {
    for (const [kind, [, coat, cap, scarf]] of Object.entries(I.CAST)) {
      assert.ok(["P", "T", "O", "N"].includes(coat), kind);
      const px = new Set(I.ART[kind].frames.flat().join(""));
      const red = px.has("r") || px.has("d"), green = px.has("e"), white = px.has("w") || px.has("n");
      assert.ok(!(red && green && white), `${kind}: red, white and green`);
      assert.ok(cap && scarf);
    }
    for (const [from, to] of Object.entries(I.LAID)) assert.equal(I.CAST[from][1], I.CAST[to][1], `${from} keeps its coat`);
  });
  test("the roses are a bunch in the arms, a bunch lying or a single stem; nobody's frames show a cloak", () => {
    assert.equal(I.BUNCH[0].length, 4); assert.equal(I.BUNCH[0][0].length, 6);
    assert.ok(I.SHEETS.carrier.every((f) => f.join("").includes("r")));
    assert.ok(I.SHEETS.child[8].join("").includes("r") && !I.SHEETS.child[6].join("").includes("r"));
  });
});
