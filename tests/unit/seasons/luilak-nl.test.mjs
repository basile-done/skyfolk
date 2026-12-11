// Luilak (Noord-Holland, the Saturday before Pentecost): one day on the
// calendar; the custom in the small hours, at dawn and in the morning (wake,
// ride, knock taking turns), the show's own quiet ending from the afternoon;
// the plan in every weather (bursts, the window ajar or lit already, the
// cyclist hunched or slow, no noise at all in the quiet scene); the
// neighbour's answer to the sky; and the picture rules (the props of the
// custom only, faces in the shared skin colour, no raised fist at the
// window, marks that are strokes and never letters).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "luilak-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "dawn", rising: true, dark: false, wet: 0, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, condition: extra.family ? FAMILIES[extra.family] : "sunny", ...extra }));
const at = (family, band, phase, rising, step = 0, o) => I.planOf(ctx({ family, condition: FAMILIES[family], band, phase, rising }), step, o);
const utc = (y, m, d, n = 0) => new Date(Date.UTC(y, m - 1, d + n));
const ymd = (t) => [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()];
// Western Easter (computed by hand) and Luilak, the Saturday before Pentecost
const EASTER = { 2027: [3, 28], 2028: [4, 16], 2029: [4, 1], 2030: [4, 21], 2031: [4, 13] };
const LUILAK = { 2027: [5, 15], 2028: [6, 3], 2029: [5, 19], 2030: [6, 8], 2031: [5, 31] };

describe("Luilak on the calendar", () => {
  test("2027 to 2031: the Saturday before Pentecost only, no lead-up, no afterglow", () => {
    for (const [ys, [m, d]] of Object.entries(LUILAK)) {
      const y = +ys, [em, ed] = EASTER[y];
      assert.equal(utc(y, m, d).getUTCDay(), 6, `${y}: a Saturday`);
      assert.deepEqual(ymd(utc(y, em, ed, 48)), [y, m, d], `${y}: Easter + 48`);
      assert.deepEqual(ymd(utc(y, m, d, 1)), ymd(utc(y, em, ed, 49)), `${y}: the day before Pentecost`);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}-${m}-${d}`);
      assert.equal(beat(...ymd(utc(y, m, d, -1))), null, `${y}: the Friday before`);
      assert.equal(beat(...ymd(utc(y, m, d, 1))), null, `${y}: Pentecost Sunday`);
    }
  });
  test("the facts: Western Easter + 48 as data, no lead or after, no phases limit, Noord-Holland, the Netherlands, since 0.3.1", () => {
    assert.deepEqual(S.date.how, ["westernEaster", 48, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.region, ["Noord-Holland"]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Luilak");
    assert.equal(S.aka, undefined);
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
  });
  test("with IJsheiligen on the branch, 15 May 2027 is Luilak's main day alone", (t) => {
    const ij = T.SEASONS.find((s) => s.id === "ijsheiligen-nl");
    if (!ij) return t.skip("ijsheiligen-nl is not on this branch");
    const all = T.resolveAll(T.DAY.num(2027, 5, 15), [S, ij]);
    assert.deepEqual(all.map((b) => [b.id, b.part]), [[ID, "day"]]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day; an unknown rising at night is the evening; storm and the exceptional", () => {
    assert.deepEqual(cells().map(I.sceneOf), [["wake", "ride"], ["wake", "ride", "knock"], ["knock", "ride", "wake"], ["quiet"], ["quiet"], ["quiet"]]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", rising: null })), ["quiet"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", rising: false })), ["quiet"]);
    assert.deepEqual(cells({ family: "storm" }).map((c) => I.sceneOf(c)[0]), ["dash", "dash", "dash", "quiet", "quiet", "quiet"]);
    assert.deepEqual(cells({ family: "exceptional" }).map((c) => I.sceneOf(c)[0]), ["careful", "careful", "careful", "quiet", "quiet", "quiet"]);
  });
  test("sequence by sequence the cell's scenes take turns", () => {
    const [small, dawn, morning, afternoon] = cells();
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(small, n).scene), ["wake", "ride", "wake", "ride"]);
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(dawn, n).scene), ["wake", "ride", "knock"]);
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(morning, n).scene), ["knock", "ride", "wake"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(afternoon, n).bike), [false, true, false, true], "the slow cyclist every second quiet sequence");
  });
  test("bursts: three, two when warm or in fog; the window found ajar when warm; the lamp on before they come in fog", () => {
    assert.equal(at("clear", "mild", "dawn", true).bursts, 3);
    assert.equal(at("clear", "warm", "dawn", true).bursts, 2);
    assert.equal(at("fog", "cool", "dawn", true).bursts, 2);
    assert.equal(at("clear", "warm", "dawn", true).ajar, true);
    assert.equal(at("clear", "mild", "dawn", true).ajar, false);
    assert.equal(at("fog", "cool", "morning", true).fogLit, true);
    assert.equal(at("clear", "freezing", "dawn", true).shutNow, true);
    assert.equal(at("clear", "freezing", "dawn", true).slip, true);
    assert.equal(at("snow", "freezing", "dawn", true).slip, false, "no slip in snow");
  });
  test("who comes: three children at dawn and for the knock on a wide screen, two on a phone (pan knocks), pan alone in the exceptional", () => {
    assert.deepEqual(at("clear", "mild", "dawn", true, 0).kids, ["pan", "lids", "horn"]);
    assert.deepEqual(at("clear", "mild", "night", true, 0).kids, ["pan", "lids"]);
    assert.deepEqual(at("clear", "mild", "morning", true, 0).kids, ["pan", "lids", "horn"]);
    assert.equal(at("clear", "mild", "morning", true, 0).knocker, "horn");
    const phone = [0, 1, 2].map((n) => at("clear", "mild", "dawn", true, n, { narrow: true }));
    for (const p of phone) assert.ok(!p.kids.includes("horn"), p.scene);
    assert.equal(phone[2].knocker, "pan");
    assert.deepEqual(at("exceptional", "mild", "dawn", true).kids, ["pan"]);
    assert.equal(at("clear", "mild", "dawn", true, 0, { narrow: true }).max, 4);
    assert.equal(at("clear", "mild", "dawn", true).max, 6);
  });
  test("the cyclist: lamp from dusk and in fog, hunched in rain and snow, faster in rain, slower in snow, cans bouncing faster in wind; never in a storm or the exceptional", () => {
    const ride = (f, band, phase = "dawn", cond) => I.planOf(ctx({ family: f, condition: cond || FAMILIES[f], band, phase, rising: true }), 1);
    assert.deepEqual([ride("clear", "mild").bikeFrom, ride("rain", "mild").bikeFrom, ride("snow", "cold").bikeFrom], [0, 2, 2]);
    assert.deepEqual([ride("clear", "mild").bikeMs, ride("rain", "mild").bikeMs, ride("snow", "cold").bikeMs], [9500, 7600, 11000]);
    assert.equal(ride("clear", "mild", "night").lamp, true);
    assert.equal(ride("clear", "mild").lamp, false);
    assert.equal(ride("fog", "mild", "morning").lamp, true);
    assert.equal(ride("partly", "mild", "morning", "windy").canMs, 140);
    assert.equal(ride("partly", "mild", "morning", "windy").drift, 12);
    for (const f of ["storm", "exceptional"]) for (const c of cells({ family: f })) for (const n of [0, 1, 2, 3]) assert.equal(I.planOf(c, n).bike, false, `${f} ${c.phase}`);
  });
  test("the quiet scene: no marks, the cans hung on the carrier, the house open by day, shut at dusk's end, lit in the evening", () => {
    const [, , , afternoon, dusk, evening] = cells();
    for (const c of [afternoon, dusk, evening]) for (const n of [0, 1]) {
      const p = I.planOf(c, n);
      assert.equal(p.scene, "quiet");
      assert.equal(p.bikeMarks, false);
      assert.deepEqual(p.answer, []);
      if (p.bike) assert.equal(p.bikeFrom, 4);
    }
    assert.deepEqual([afternoon, dusk, evening].map((c) => I.planOf(c).quiet.kind), ["afternoon", "dusk", "evening"]);
    assert.deepEqual(I.quietHouse(afternoon), { state: I.HS.lean, lit: 0 });
    assert.deepEqual(I.quietHouse(dusk), { state: I.HS.lean, lit: 1 });
    assert.deepEqual(I.quietHouse(evening), { state: I.HS.shut, lit: 1 });
    assert.deepEqual(I.quietHouse(ctx({ phase: "afternoon", rising: false, band: "hot" })), { state: I.HS.ajar, lit: 0 }, "half closed against the sun");
    assert.equal(I.quietHouse(ctx({ phase: "afternoon", rising: false, family: "storm", condition: "lightning-rainy" })).state, I.HS.shut);
    assert.equal(I.planOf(ctx({ phase: "afternoon", rising: false, band: "hot" })).slow, 0.8, "the walk home is slower in the heat");
  });
  test("the neighbour answers the sky, always ending friendly (a wave)", () => {
    const H = I.HS, states = (family, band, phase = "dawn", cond) => I.answerOf(ctx({ family, condition: cond || FAMILIES[family], band, phase })).map(([s]) => s);
    assert.deepEqual(states("clear", "mild"), [H.peep, H.yawn, H.rub, H.wave]);
    assert.equal(I.answerOf(ctx())[2][1], 1100, "a hand shading the eyes held longer on a clear dawn");
    assert.deepEqual(states("rain", "mild"), [H.peep, H.yawn, H.rub, H.palm, H.gap]);
    assert.deepEqual(states("snow", "cold"), [H.peep, H.yawn, H.rub, H.palm, H.hug, H.wave]);
    assert.deepEqual(states("clear", "freezing"), [H.peep, H.yawn, H.rub, H.hug, H.wave]);
    assert.deepEqual(states("clear", "cold"), [H.peep, H.yawn, H.rub, H.hug, H.wave]);
    assert.deepEqual(states("cloudy", "mild"), [H.peep, H.yawn, H.rub, H.shrug, H.wave]);
    assert.deepEqual(states("partly", "mild", "morning", "windy"), [H.peep, H.yawn, H.peep, H.yawn, H.rub, H.wave], "the leaf wobbles in the wind");
    for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) {
      const last = I.answerOf(ctx({ family: f, condition: cond, band })).pop()[0];
      assert.ok(last === H.wave || last === H.gap, `${f} ${band}`);
    }
  });
  test("every weather, band and time of day has a plan for a scene that exists", () => {
    const known = new Set(["wake", "ride", "knock", "quiet", "dash", "careful"]);
    for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family: f, condition: cond, band })) for (const n of [0, 1, 2]) {
      const p = I.planOf(c, n);
      assert.ok(known.has(p.scene), `${f} ${band} ${c.phase}`);
      assert.ok(p.bursts >= 1 && p.bursts <= 3);
    }
  });
});

describe("the pictures", () => {
  const H = I.HS, pal = I.LK_PAL;
  test("the props are the custom's: a saucepan with a spoon, two lids, a tin horn, the cans; nothing else is drawn", () => {
    assert.deepEqual(I.PROP_LIST, ["saucepan", "spoon", "lids", "horn", "cans"]);
    assert.deepEqual(Object.keys(I.ART).sort(), ["din", "dinLight", "fietser", "horn", "hornShades", "hornSnow", "huis", "krul", "krulLight", "lids", "lidsShades", "lidsSnow", "pan", "panShades", "panSnow", "tik", "tikLight"].sort(), "a new sprite needs the prop list looked at again");
    assert.deepEqual(Object.keys(I.KIDS), ["pan", "lids", "horn"]);
  });
  test("the three children have the same sheet: 16 frames of 16 × 18; the horn child two rows smaller", () => {
    for (const k of ["pan", "lids", "horn"]) {
      assert.equal(I.KID_ART[k].length, 16, k);
      for (const f of I.KID_ART[k]) { assert.equal(f.length, 18); for (const r of f) assert.equal(r.length, 16); }
    }
    const top = (f) => f.findIndex((r) => /[^.]/.test(r.slice(5, 11)));
    assert.equal(top(I.KID_ART.horn[6]) - top(I.KID_ART.pan[6]), 2);
  });
  test("faces are the shared skin colour, the eye in its row; the snow and shade strips match the bodies", () => {
    assert.equal(pal.s, T.PAL ? T.PAL.s : "#f3c39c");
    for (const k of ["pan", "lids", "horn"]) {
      const y = I.eyeRow(k);
      for (const f of I.KID_ART[k]) { assert.equal(f[y][9], "k", k); for (const x of [6, 7, 8]) assert.equal(f[y][x], "s", k); }
      assert.equal(I.ART[`${k}Snow`].frames.length, 16);
      assert.equal(I.ART[`${k}Shades`].frames.length, 16);
    }
    // the neighbours' faces in the window: skin, the two eyes, an open mouth when yawning
    for (const who of [0, 1]) for (const s of [H.peep, H.yawn, H.wave, H.lean]) {
      const f = I.HUIS[I.huisFrame(s, who, 0, 0)], hx = s === H.peep ? 14 : 11;
      for (const x of [hx, hx + 2, hx + 3, hx + 5]) assert.equal(f[12][x], "s", `${who} ${s}`);
      assert.equal(f[13][hx + 1], "k");
    }
  });
  test("the house: a frame for every state, both neighbours, lit or not, snow or not; shut is the same for both; lit shows in the slits", () => {
    assert.equal(I.HUIS.length, I.HOUSE_STATES * 8);
    for (const f of I.HUIS) { assert.equal(f.length, 34); for (const r of f) assert.equal(r.length, 28); }
    assert.deepEqual(I.HUIS[I.huisFrame(H.shut, 0, 0, 0)], I.HUIS[I.huisFrame(H.shut, 1, 0, 0)]);
    assert.ok(I.HUIS[I.huisFrame(H.shut, 0, 1, 0)].join("").includes("W"));
    assert.ok(!I.HUIS[I.huisFrame(H.shut, 0, 0, 0)].join("").includes("W"));
    assert.ok(I.HUIS[I.huisFrame(H.shut, 0, 0, 1)][0].startsWith("nnnn"), "snow on the tiles");
    assert.ok(I.HUIS[I.huisFrame(H.wave, 0, 0, 0)].join("").includes("P"), "the nightcap");
    assert.ok(I.HUIS[I.huisFrame(H.wave, 1, 0, 0)].join("").includes("O"), "hair on end");
    assert.ok(!I.HUIS[I.huisFrame(H.wave, 1, 0, 0)].join("").includes("P".repeat(4)), "no nightcap on the second neighbour");
  });
  test("the window's states are the friendly ones: no fist, nothing thrown or poured", () => {
    assert.deepEqual(Object.keys(H), ["shut", "peep", "yawn", "rub", "wave", "lean", "palm", "hug", "shrug", "ajar", "gap"]);
  });
  test("the cyclist: 48 × 18, six frames; four cans on a string, or hung on the carrier when going home", () => {
    assert.equal(I.FIETS.length, 6);
    for (const f of I.FIETS) { assert.equal(f.length, 18); for (const r of f) assert.equal(r.length, 48); }
    const ground = (f) => f.slice(12).map((r) => r.slice(0, 21)).join("");
    assert.ok(/T/.test(ground(I.FIETS[0])) && /l/.test(ground(I.FIETS[0])));
    assert.ok(!/[Tl]/.test(ground(I.FIETS[4])), "nothing dragged on the way home");
    assert.notDeepEqual(I.FIETS[0], I.FIETS[1], "the cans bounce");
    assert.ok(I.FIETS[0].join("").includes("J"), "the lamp");
  });
  test("the marks are strokes, never letters (the grids pinned)", () => {
    assert.deepEqual(I.DIN, [
      ["m..m..m", ".m.m.m.", ".......", ".......", ".......", ".......", "......."],
      [".......", ".......", "m...m..", ".m.m.m.", "..m...m", ".......", "......."],
      ["m..m...", ".m..m..", ".m..m..", ".m..m..", "m..m...", ".......", "......."],
      ["m..m..m", ".m.m.m.", ".......", "mm...mm", ".......", ".m.m.m.", "m..m..m"],
    ]);
    assert.deepEqual(I.TIK, [["m...m", ".m.m.", ".....", ".m.m.", "m...m"], [".m.m.", ".....", "m...m", ".....", ".m.m."]]);
    assert.deepEqual(I.KRUL, [[".....", "..qq.", ".q..q", "..q..", ".q..."], [".qqq.", "q...q", "q.qq.", "q....", ".qq.."]]);
  });
  test("every particle the show puts out is the weather's (snow, splash): its source names no other colour", async () => {
    const fs = await import("node:fs");
    const src = fs.readFileSync(new URL("../../../src/seasons/luilak-nl.js", import.meta.url), "utf8");
    const colours = [...src.matchAll(/puff\([^)]*colour: ([^,}]+)/g)].map((m) => m[1].trim());
    assert.ok(colours.length >= 2);
    for (const c of colours) assert.match(c, /^WX_PUFF\.(snow|splash)$/);
  });
});
