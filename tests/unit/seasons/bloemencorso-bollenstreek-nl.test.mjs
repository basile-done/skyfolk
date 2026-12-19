// Bloemencorso Bollenstreek (Zuid-Holland, Noord-Holland; the first
// Saturday on or after 17 April, a week earlier when it is Holy Saturday):
// the calendar 2027 to 2031 (Thursday and Friday the lead-up, Saturday the
// parade, Sunday the afterglow; 2030 moved off Holy Saturday), its facts,
// the scene for each part and time of day, the fill steps of the hall, the
// vehicles and the crowd, the weather's choices, the public text, and the
// sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const ID = "bloemencorso-bollenstreek-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d, list = [S]) => { const b = T.resolveDate(T.DAY.num(y, m, d), list); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const THU = { part: "lead", dayIndex: 0, daysToDay: 2 }, FRI = { part: "lead", dayIndex: 1, daysToDay: 1 }, SUN = { part: "after", dayIndex: 0, daysFromDay: 1 };
const chars = (rows) => rows.join("");
const WILD = ["storm", "exceptional"];
const DUTCH = ["pasen-nl", "paasvuren-nl", "koningsdag-nl", "een-april-brielle-nl"].filter((id) => { try { return !!T.season(id); } catch { return false; } }).map((id) => T.season(id));

describe("Bloemencorso Bollenstreek on the calendar", () => {
  // the design's table: [year, Thursday, Friday, Saturday, Sunday] (April)
  const DAYS = [[2027, 15, 16, 17, 18], [2028, 20, 21, 22, 23], [2029, 19, 20, 21, 22], [2030, 11, 12, 13, 14], [2031, 17, 18, 19, 20]];
  test("2027 to 2031: lead on Thursday and Friday, the parade on Saturday, the afterglow on Sunday; nothing on the Wednesday or the Monday", () => {
    for (const [y, thu, fri, sat, sun] of DAYS) {
      assert.equal(new Date(Date.UTC(y, 3, sat)).getUTCDay(), 6, `${y}: a Saturday`);
      assert.equal(beat(y, 4, thu - 1), null, `${y} Wednesday`);
      assert.deepEqual(beat(y, 4, thu), [ID, "lead", 0], `${y} Thursday`);
      assert.deepEqual(beat(y, 4, fri), [ID, "lead", 1], `${y} Friday`);
      assert.deepEqual(beat(y, 4, sat), [ID, "day", 0], `${y} Saturday`);
      assert.deepEqual(beat(y, 4, sun), [ID, "after", 0], `${y} Sunday`);
      assert.equal(beat(y, 4, sun + 1), null, `${y} Monday`);
    }
  });
  test("2030: moved a week, off Holy Saturday (20 April); 13 and 14 April are this show's alone with the Dutch set on, 20 April is not", () => {
    const all = [S, ...DUTCH];
    assert.deepEqual(beat(2030, 4, 13, all), [ID, "day", 0]);
    assert.deepEqual(beat(2030, 4, 14, all), [ID, "after", 0]);
    assert.equal(beat(2030, 4, 20), null);
    const b = T.resolveDate(T.DAY.num(2030, 4, 20), all);
    assert.ok(!b || b.id !== ID);
  });
  test("the facts: the rule, two lead days and one afterglow day in every phase, the Netherlands, the two provinces, its name and no other", () => {
    assert.deepEqual(S.date.how.slice(0, 4), ["weekdayOnOrAfter", 4, 17, 6]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 1]);
    for (const k of ["lead", "day", "after"]) assert.equal(S.parts[k].phases, undefined, `${k}: every phase`);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Zuid-Holland", "Noord-Holland"]);
    assert.equal(S.name, "Bloemencorso Bollenstreek");
    assert.equal(S.aka, undefined);
    assert.equal(S.since, "0.3.1");
  });
  test("seasonal_preview picks each part", () => {
    for (const part of ["lead", "day", "after"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the public text", () => {
  const src = readFileSync(new URL("../../../src/seasons/bloemencorso-bollenstreek-nl.js", import.meta.url), "utf8");
  const about = readFileSync(new URL("../../../src/about/bloemencorso-bollenstreek-nl.json", import.meta.url), "utf8");
  test("the public text keeps to the parade, its flowers and its people", () => {
    for (const t of [src, about]) {
      assert.doesNotMatch(t, /Keukenhof('s)?\s+(flower\s+|tulip\s+)?(parade|corso)/i);
      assert.doesNotMatch(t, /royal|pesticide|subsid|sponsor/i);
    }
  });
});

describe("the story", () => {
  const scenes = (part) => cells(part).map((c) => I.plan(c).scene);
  test("each part and time of day plays its scene", () => {
    assert.deepEqual(scenes(THU), ["pin", "pin", "pin", "pin", "pin", "pin"]);
    assert.deepEqual(scenes(FRI), ["pin", "finish", "finish", "finish", "lit", "lit"], "the lit parade at dusk and in the evening only");
    assert.deepEqual(scenes({ part: "day" }), ["wait", "chairs", "parade", "parade", "parade", "arrive"], "never the parade in the small hours");
    assert.deepEqual(scenes(SUN), ["parked", "parked", "show", "show", "leave", "leave"]);
    for (const p of [THU, FRI, { part: "day" }, SUN]) for (const c of cells(p)) assert.ok(I.SCENES[I.plan(c).scene]);
  });
  test("lamps only in the lit parade; a car only on the main day; always left to right", () => {
    for (const p of [THU, FRI, { part: "day" }, SUN]) for (const [f, cond] of Object.entries(FAMILIES)) for (const c of cells({ ...p, family: f, condition: cond })) {
      const P = I.plan(c);
      assert.equal(P.lamps, P.scene === "lit");
      if (P.vehicles.includes("bloemenauto")) assert.ok(P.scene === "parade" && c.part === "day", `${p.part} ${c.phase}`);
      if (P.scene === "parade" && !WILD.includes(f)) assert.ok(P.vehicles.includes("bloemenauto"), `${c.phase}: a car between the floats`);
      assert.equal(P.side, 1);
    }
    assert.deepEqual(I.plan(cells(FRI)[4]).vehicles, ["slak", "zwaan"]);
  });
  test("the hall's fill steps: Thursday never above 4, Friday's afternoon cap 6, never down within a date", () => {
    for (const p of [THU, FRI]) {
      const P = cells(p).map((c) => I.plan(c)).filter((x) => x.scene === "pin" || x.scene === "finish");
      for (let i = 1; i < P.length; i++) assert.ok(P[i].step0 >= P[i - 1].step0 && P[i].cap >= P[i - 1].cap, `${p.daysToDay} ${i}`);
      for (const x of P) assert.equal(x.cap, x.step0 + 1);
    }
    assert.ok(cells(THU).every((c) => I.plan(c).cap <= 4));
    assert.equal(I.plan(cells(FRI)[3]).cap, 6);
    assert.deepEqual(cells(THU).map((c) => I.plan(c).step0), [0, 0, 1, 2, 3, 3]);
    // what the date has seen wins: a step reached is never undone
    const P = I.plan(cells(THU)[1]);
    assert.deepEqual(I.fillOf(P, 0), { at: 0, next: 1 });
    assert.deepEqual(I.fillOf(P, 3), { at: 3, next: 3 });
    assert.deepEqual(I.fillOf(I.plan(cells(FRI)[3]), 5), { at: 5, next: 6 });
  });
  test("the crowd: the afternoon is Saturday's busiest; the road card's width limits the vehicles, never under one", () => {
    const sat = cells().map((c) => I.plan(c)).filter((p) => p.scene === "parade");
    const aft = I.plan(cells()[3]);
    assert.ok(sat.every((p) => p.crowd <= aft.crowd && p.vehicles.length <= aft.vehicles.length));
    assert.deepEqual(aft.vehicles, ["theepot", "bloemenauto", "zwaan", "bloemenauto"]);
    assert.deepEqual(I.fits(aft.vehicles, 358), ["theepot", "bloemenauto"]);
    assert.deepEqual(I.fits(aft.vehicles, 90), ["theepot"]);
    assert.equal(I.fits(aft.vehicles, 1200).length, 4);
    // the busiest stretch rolls on two road cards at once, the list cut in two (a car on each): four under way on two cards of 188 px
    assert.equal(aft.roads, 2);
    assert.ok(sat.filter((p) => p !== aft && p.vehicles !== aft.vehicles).every((p) => p.roads === 1));
    assert.deepEqual(I.shares(aft.vehicles, [188, 188]), [["theepot", "bloemenauto"], ["zwaan", "bloemenauto"]]);
    assert.deepEqual(I.shares(aft.vehicles, [358]), [["theepot", "bloemenauto"]]);
    assert.ok(I.shares(I.plan(cells()[2]).vehicles, [188, 188]).flat().length < 4, "the morning stays quieter");
  });
  test("the weather: storm and exceptional weather are faster, bring one vehicle fewer and no chairs; fog a slower fade; petals only in wind", () => {
    for (const f of ["storm", "exceptional"]) {
      const P = I.plan(ctx({ family: f, condition: FAMILIES[f] }));
      assert.equal(P.speed, 50);
      assert.equal(P.chairs, false);
      assert.equal(P.stop, false);
      assert.equal(P.vehicles.length, I.plan(ctx()).vehicles.length - 1);
    }
    assert.equal(I.plan(ctx()).speed, 35);
    assert.equal(I.plan(ctx({ family: "rain", condition: "rainy" })).speed, 35, "the parade goes on in rain");
    assert.equal(I.plan(ctx({ family: "fog", condition: "fog" })).fade, 1200);
    assert.deepEqual([ctx(), ctx({ family: "partly", condition: "windy" }), ctx({ family: "storm", condition: "lightning-rainy" }), ctx({ family: "rain", condition: "rainy" })].map((c) => I.plan(c).petals), [0, 2, 4, 0]);
  });
  test("every part, weather, band and time of day has a plan", () => {
    for (const p of [THU, FRI, { part: "day" }, SUN]) for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ ...p, family: f, condition: cond, band })) {
      const P = I.plan(c);
      assert.ok(I.SCENES[P.scene], `${p.part} ${f} ${band} ${c.phase}`);
      assert.ok(P.vehicles.length >= (["lit", "parade", "arrive", "leave"].includes(P.scene) ? 1 : 0));
    }
  });
});

describe("the pictures", () => {
  const same = (frames, w, h) => frames.every((f) => f.length === h && f.every((r) => r.length === w));
  test("every sheet has its declared size", () => {
    for (const k of Object.keys(I.STEKER)) assert.ok(same(I.STEKER[k], 16, 22), k);
    assert.ok(same(I.KIJKER, 16, 22));
    assert.ok(same(I.KIND, 12, 16));
    for (const k of I.FLOAT_KINDS) { assert.ok(same(I.FLOATS[k], 44, 26), k); assert.ok(same(I.LAMPS[k], 46, 28), `${k} lamps`); assert.equal(I.LAMPS[k].length, 1, `${k}: one frame of lamps`); }
    assert.ok(same(I.FILL, 44, 26));
    assert.ok(same(I.CAR, 22, 12));
    assert.ok(same(I.HAL, 60, 36));
    assert.equal(I.STEKER.stekerA.length, 14);
    assert.equal(I.KIJKER.length, 14);
    assert.equal(I.KIND.length, 10);
  });
  test("exactly three float shapes, all invented: a snail, a teapot and a swan", () => {
    assert.deepEqual([...I.FLOAT_KINDS].sort(), ["slak", "theepot", "zwaan"]);
  });
  test("the lamps are about forty amber dots, those on the upper edge with a dark rim above", () => {
    for (const k of I.FLOAT_KINDS) {
      const f = I.LAMPS[k][0], n = (chars(f).match(/L/g) || []).length;
      assert.ok(n >= 25 && n <= 50, `${k}: ${n}`);
      assert.match(chars(f), /^[.Lm]+$/);
      f.forEach((r, y) => [...r].forEach((c, x) => { if (c === "m") assert.equal(f[y + 1][x], "L", `${k}: rim at ${x},${y}`); }));
      assert.ok((chars(f).match(/m/g) || []).length >= 15, `${k}: rims`);
    }
  });
  test("a float rolls with its driver in the slot and parks with the slot empty", () => {
    for (const k of I.FLOAT_KINDS) {
      assert.equal(I.FLOATS[k].length, 3);
      assert.deepEqual(I.FLOATS[k].map((f) => f[16].slice(37, 39)), ["aa", "aa", "kk"], k);
      assert.equal(I.PARKED, 2);
    }
  });
  test("the hall's float: step k shows the first k colours, the rest the bare frame", () => {
    assert.equal(I.FILL.length, 7);
    I.FILL.forEach((f, k) => {
      for (let i = 0; i < 6; i++) assert.equal(chars(f).includes(I.ORDER[i]), i < k, `step ${k}: ${I.ORDER[i]}`);
      assert.equal(/F/.test(chars(f)), k < 6, `step ${k}: bare frame`);
    });
  });
  test("the wind's petals: a loose petal in each flower colour, several pixels, big enough to read", () => {
    assert.equal(I.BLAD.length, 4);
    I.BLAD.forEach((f, i) => { assert.equal(new Set(chars(f).replace(/\./g, "")).size, 1); assert.ok(chars(f).replace(/\./g, "").length >= 5, `petal ${i}`); });
    assert.ok(I.ART.blad);
  });
  test("the hall's lamp is lit only in its second frame", () => {
    assert.deepEqual(I.HAL.map((f) => /L/.test(chars(f))), [false, true]);
  });
  test("faces use the shared skin colour, with two eyes, and the clothes are the people's own colours", () => {
    const pals = Object.fromEntries(Object.entries(I.ART).map(([k, v]) => [k, v.pal]));
    for (const k of ["stekerA", "stekerB", "kijkerA", "kijkerB", "kijkerC", "kind"]) {
      assert.equal(pals[k].s, T.PAL ? T.PAL.s : pals[k].s);
      for (const d of ["1", "2", "3", "4"]) assert.notEqual(pals[k][d], pals[k].s, `${k}: ${d}`);
    }
    // the faces: rows with eyes hold only skin and the eyes
    for (const frames of [I.STEKER.stekerA, I.KIJKER, I.KIND]) for (const f of frames) assert.ok(f.some((r) => /sksks/.test(r)), "a face with two eyes");
  });
  test("the volunteer carries the armful only in its carrying frames; the watcher's chair only when carried or sat on", () => {
    I.STEKER.stekerA.forEach((f, i) => assert.equal(/Y/.test(chars(f)), [I.SF.carry, I.SF.carry + 1].includes(i), `steker ${i}`));
    I.KIJKER.forEach((f, i) => assert.equal(/M/.test(chars(f)), [I.WF.seat, I.WF.seatWave, I.WF.chair, I.WF.chair + 1].includes(i), `kijker ${i}`));
  });
});
