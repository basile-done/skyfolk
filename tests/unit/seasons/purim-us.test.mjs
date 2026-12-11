// Purim (United States): 14 Adar II, read as 14 Adar in a common year, with
// its eve (the research's sample dates for 2027 to 2031, the leap years 2027
// and 2030 in March, never a month early); the eve plays only in the phases
// EVE_PHASES names (the evening and the small hours; dusk if it holds it); one scene per part and time of day, the morning's and
// afternoon's two in turn, the guest in later sequences; the crowns' four
// points, the rattle and its tin twin, the pastries, the table with nothing
// to drink; the reader's constants; every weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "purim-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (part, k, extra = {}) => ctx({ part, phase: CELLS[k][0], rising: CELLS[k][1], ...extra });
// the research's sample dates (Purim day; the eve is the day before)
const SAMPLES = { 2027: [3, 23], 2028: [3, 12], 2029: [3, 1], 2030: [3, 19], 2031: [3, 9] };

describe("Purim on the calendar", () => {
  test("2027 to 2031: the eve, then Purim, as the research's sample dates; nothing after", () => {
    for (const [y, [m, d]] of Object.entries(SAMPLES)) {
      const n = T.DAY.num(+y, m, d), on = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.equal(on(-2), null, `${y}`);
      assert.deepEqual(on(-1), [ID, "lead", 0], `${y}: the eve`);
      assert.deepEqual(on(0), [ID, "day", 0], `${y}: Purim`);
      assert.equal(on(1), null, `${y}: no afterglow`);
    }
  });
  test("the leap years: 23 March 2027 and 19 March 2030 (14 Adar II), not a month early in Adar I", () => {
    assert.deepEqual(beat(2027, 3, 22), [ID, "lead", 0]);
    assert.deepEqual(beat(2027, 3, 23), [ID, "day", 0]);
    assert.deepEqual(beat(2030, 3, 18), [ID, "lead", 0]);
    assert.deepEqual(beat(2030, 3, 19), [ID, "day", 0]);
    for (const [y, m, d] of [[2027, 2, 20], [2027, 2, 21], [2030, 2, 16], [2030, 2, 17]]) assert.equal(beat(y, m, d), null, `${y}-${m}-${d}`);
  });
  test("the facts: DATE.hebrew(13, 14), the eve in EVE_PHASES only, no afterglow, the United States, Jewish communities (regional), 0.3.1", () => {
    assert.deepEqual(S.date.how, ["hebrew", 13, 14, 1]);
    assert.deepEqual(S.parts.lead, I.EVE_PHASES ? { days: 1, phases: I.EVE_PHASES } : { days: 1 });
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Jewish communities"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Purim");
    assert.equal(S.aka, undefined);
    assert.equal(S.snowCaps, true);
  });
  test("the reader's choices, one constant each; the eve's daylight is never played (the fast)", () => {
    assert.equal(typeof I.ESTHER_COSTUME, "boolean");
    assert.equal(typeof I.EVE_RATTLES, "boolean");
    assert.equal(typeof I.BASKET_RETURN, "boolean");
    assert.ok(I.EVE_PHASES === null || (I.EVE_PHASES.includes("night") && I.EVE_PHASES.every((ph) => ph === "dusk" || ph === "night")), "the eve: the night, and dusk at most");
    assert.deepEqual(I.PARTS.lead.phases, I.EVE_PHASES || undefined);
  });
  test("seasonal_preview picks the eve and the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:lead`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "lead"]);
    const d = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([d.id, d.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("the eve: ready in the small hours, the walk at dusk (when EVE_PHASES plays it), the rattles in the evening; nothing by day is a phase the part never plays", () => {
    assert.deepEqual([0, 4, 5].map((k) => I.plan(at("lead", k)).now), ["ready", "gather", "rattles"]);
    if (I.EVE_PHASES) for (const k of [1, 2, 3]) assert.ok(!S.parts.lead.phases.includes(CELLS[k][0]), CELLS[k][0]);
    assert.equal(I.plan(at("lead", 5)).rattle, true);
  });
  test("the day: home, bake, the parade and the basket in turn, the feast at dusk and in the evening", () => {
    assert.deepEqual([0, 1, 4, 5].map((k) => I.plan(at("day", k)).now), ["home", "bake", "feast", "feast"]);
    assert.deepEqual([0, 1, 2, 3].map((seq) => I.plan(at("day", 2), seq).now), ["parade", "basket", "parade", "basket"]);
    assert.deepEqual([0, 1, 2, 3].map((seq) => I.plan(at("day", 3), seq).now), ["basket", "parade", "basket", "parade"]);
    const m = I.plan(at("day", 2)), a = I.plan(at("day", 3));
    assert.deepEqual([m.opener, m.scene, a.opener, a.scene], ["parade", "basket", "basket", "parade"]);
  });
  test("the guest comes to the feast from the window's second sequence on", () => {
    assert.equal(I.plan(at("day", 4), 0).guest, false);
    assert.equal(I.plan(at("day", 4), 1).guest, true);
    assert.equal(I.plan(at("day", 5), 3).guest, true);
  });
  test("the four phase patterns: each date of each part plays something in every phase it may play in", () => {
    const patterns = { a: [0, 5], b: [2, 3], c: [0, 1, 4, 5], d: [1, 2, 3, 4] };
    for (const [k, cells] of Object.entries(patterns)) {
      const day = cells.map((c) => I.plan(at("day", c)).now);
      assert.ok(day.every((s) => I.SCENES[s]), `${k}: ${day}`);
      const eve = cells.filter((c) => !S.parts.lead.phases || S.parts.lead.phases.includes(CELLS[c][0])).map((c) => I.plan(at("lead", c)).now);
      assert.ok(eve.every((s) => I.SCENES[s]), `${k}: ${eve}`);
    }
  });
  test("the weather: one burst in a storm, no stop and no wave in the exceptional, steam below the warm band, the veil streams in the wind", () => {
    assert.equal(I.plan(ctx({ family: "storm", condition: "lightning-rainy" })).bursts, 1);
    assert.equal(I.plan(ctx()).bursts, 2);
    const wild = I.plan(ctx({ family: "exceptional", condition: "exceptional" }));
    assert.deepEqual([wild.stops, wild.wave], [false, false]);
    assert.deepEqual(BANDS.map((band) => I.plan(ctx({ band })).steam), [true, true, true, true, false, false]);
    assert.equal(I.plan(ctx({ family: "partly", condition: "windy" })).wind, true);
    assert.equal(I.plan(ctx()).wind, false);
  });
  test("every part, phase, family and band has a scene the show can play", () => {
    for (const part of ["lead", "day"]) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (let k = 0; k < 6; k++) {
      const p = I.plan(at(part, k, { family, condition, band }));
      assert.ok(I.SCENES[p.now], `${part} ${k} ${family} ${band}`);
    }
  });
});

describe("the art", () => {
  const ART = I.ART;
  test("every sprite's frames are the same size and use the show's palette", () => {
    for (const [k, a] of Object.entries(ART)) {
      const [w, h] = [a.frames[0][0].length, a.frames[0].length];
      for (const f of a.frames) { assert.equal(f.length, h, k); for (const r of f) assert.equal(r.length, w, k); }
      for (const ch of new Set(a.frames.flat().join(""))) assert.ok(ch === "." || ch in I.PU_PAL, `${k}: ${ch}`);
    }
  });
  test("the children: 14 × 18, sixteen frames; the crowns are a low band with four points on seven pixels, never three", () => {
    for (const k of ["queen", "king", "fairy", "child"]) assert.deepEqual([I.KIDS[k].length, I.KIDS[k][0].length, I.KIDS[k][0][0].length], [16, 18, 14], k);
    for (const k of ["queen", "king"]) for (const f of I.KIDS[k]) {
      assert.equal(f[0].replace(/[^G]/g, "").length, 4, `${k}: four points`);
      assert.match(f[0], /G\.G\.G\.G/);
      assert.equal(f[1].replace(/[^G]/g, "").length, 7, `${k}: a band of seven`);
    }
    for (const k of ["fairy", "child"]) assert.ok(I.KIDS[k].every((f) => !f.join("").includes("G")), `${k}: no crown`);
  });
  test("the costumes: the queen's veil, the king's cape, the fairy's wings and circlet; the plain child in everyday clothes", () => {
    const has = (k, ch) => I.KIDS[k][6].join("").includes(ch);
    assert.ok(has("queen", "V") && has("queen", "Q"));
    assert.ok(has("king", "M") && !has("king", "V"));
    assert.ok(has("fairy", "W") && has("fairy", "F"));
    assert.ok(!["V", "M", "W", "G"].some((ch) => has("child", ch)));
    assert.equal(I.COSTUMES.queen.map.C, "Q");
  });
  test("the rattle: a flag turning on its handle (four frames), then hanging; its tin twin", () => {
    assert.equal(I.RATTLE.length, 10);
    for (const f of I.RATTLE.slice(0, 5)) assert.match(f.join(""), /^[.Bb]+$/);
    for (const f of I.RATTLE.slice(5)) assert.match(f.join(""), /^[.Tb]+$/);
  });
  test("the pastries: three-cornered, golden, filled with poppy seed, apricot and prune", () => {
    assert.deepEqual(I.PASTRY.map((f) => f[1][2]), ["k", "O", "P"]);
    for (const f of I.PASTRY) assert.equal(f[0], "..D..", "one corner on top");
  });
  test("the table: bare, the tray of five, three, one; laid with two baskets and the platter; nothing to drink anywhere", () => {
    const T6 = [0, 1, 2, 3, 4, 5].map(I.table), count = (f) => f.join("").split("").filter((c) => "kOP".includes(c)).length;
    assert.deepEqual([1, 2, 3].map((f) => count(T6[f])), [5, 3, 1]);
    assert.ok(T6[4].join("").includes("N") && T6[4].join("").includes("L"), "the cloth and the baskets");
    assert.ok(count(T6[5]) < count(T6[4]), "one pastry fewer");
    for (const f of T6) assert.match(f.join(""), /^[.9U0DdkOPwNCLlc]+$/, "wood, the tray, pastries, plates, cloth, baskets only");
  });
  test("the house front: shut, ajar, open with the neighbour, the arm out, a wave", () => {
    const H = [0, 1, 2, 3, 4].map(I.house);
    assert.ok(H.every((f) => f.length === 26 && f[0].length === I.HOUSE_W));
    assert.ok(!H[0].join("").includes("8") && H[2].join("").includes("8"), "the neighbour behind the open door only");
    assert.notDeepEqual(H[3], H[2]);
    assert.notDeepEqual(H[4], H[2]);
  });
  test("the basket fills: empty, half, full", () => {
    const B = [0, 1, 2].map(I.basket), goods = (f) => f.join("").replace(/[^DkOc]/g, "").length;
    assert.ok(goods(B[0]) === 0 && goods(B[1]) > 0 && goods(B[2]) > goods(B[1]));
  });
});
