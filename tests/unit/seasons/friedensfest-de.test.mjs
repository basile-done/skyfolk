// Friedensfest (Augsburg, 8 August): the calendar day, one scene for each
// time of day, the plan in every weather, what the date has seen carried
// into the next scene, and the pictures (the long table with people on
// both sides, handoffs with arms stretched and faces turned, the two
// clergy places free then taken, the living sign's ring and lines).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "friedensfest-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");
const count = (rows, c) => chars(rows).split(c).length - 1;
const frame = (stage, head = "L") => I.FF_TABLE_FRAMES[I.ffTableFrameOf(stage, head)];

describe("Friedensfest on the calendar", () => {
  test("2027 to 2031: 8 August is the day, the days before and after play nothing of it", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(beat(y, 8, 8), [ID, "day", 0], `${y}-08-08`);
      assert.equal(beat(y, 8, 7), null, `${y}-08-07`);
      assert.equal(beat(y, 8, 9), null, `${y}-08-09`);
    }
  });
  test("the facts: fixed 8 August, no lead-up or afterglow, Germany, Bavaria (regional), Friedenstafel", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 8, 8]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Friedensfest");
    assert.deepEqual(S.aka, ["Friedenstafel"]);
    assert.equal(S.since, "0.3.3");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-08-08" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
  });
});

describe("the story", () => {
  test("one scene for each time of day: carry out, set up, the table, the children, clearing, the last load", () => {
    assert.deepEqual(cells().map(I.ffSceneOf), ["carryout", "setup", "table", "children", "clearing", "lastload"]);
    assert.equal(I.ffSceneOf(ctx({ phase: "night", rising: null })), "lastload", "an unknown rising at night is the evening");
    assert.equal(I.ffSceneOf(ctx({ phase: "night", rising: true })), "carryout", "the small hours are before dawn");
  });
  test("every weather, band and time of day has a plan for one of the six scenes, in one of the wet looks", () => {
    for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family: f, condition: cond, band })) {
      const P = I.ffPlan(c);
      assert.ok(I.FF_SCENES.includes(P.scene), `${f} ${band} ${c.phase}`);
      assert.ok(["dry", "rain", "storm", "snow", "lit", "hot"].includes(P.wet), `${f}: ${P.wet}`);
    }
  });
  test("the plan reads what the date has seen: pieces carried in stay built on, the clergy stay seated, the bowl continues", () => {
    assert.equal(I.ffPlan(ctx(), {}).piecesIn, 0);
    assert.equal(I.ffPlan(ctx(), { topIn: true }).piecesIn, 1);
    assert.equal(I.ffPlan(ctx(), { topIn: true, benchIn: true }).piecesIn, 2);
    assert.equal(I.ffPlan(ctx(), { tableUp: true }).tableUp, true);
    assert.equal(I.ffPlan(ctx(), {}).tableUp, false);
    const seated = I.ffPlan(ctx(), { greeted: true, clergySeated: true, bowlAt: 3 });
    assert.deepEqual([seated.greeted, seated.clergySeated, seated.bowlAt], [true, true, 3]);
    assert.equal(I.ffPlan(ctx(), {}).bowlAt, 0);
    const kids = I.ffPlan(ctx({ phase: "afternoon", rising: false }), { signFormed: true, rollGiven: true });
    assert.deepEqual([kids.signFormed, kids.rollGiven], [true, true]);
    const cleared = I.ffPlan(ctx({ phase: "dusk", rising: false }), { bowlsIn: true, tableDown: true });
    assert.deepEqual([cleared.bowlsIn, cleared.tableDown], [true, true]);
    assert.equal(I.ffPlan(ctx({ phase: "night", rising: false }), { lastBenchIn: true }).lastBenchIn, true);
  });
  test("the weather looks: umbrellas in rain, the bowl waits in a storm, snow and steam in the cold, lanterns when lit", () => {
    const at = (family, band = "mild", extra = {}) => I.ffWeatherOf(ctx({ family, condition: FAMILIES[family], band, ...extra }));
    assert.equal(at("rain").rain, true);
    assert.equal(at("storm").storm, true);
    assert.equal(at("exceptional").storm, true);
    assert.equal(at("snow").snow, true);
    assert.equal(at("clear", "freezing").steam, true);
    assert.equal(at("clear", "hot").steam, false);
    assert.equal(I.ffWetKey(at("storm")), "storm");
    assert.equal(I.ffWetKey(at("rain")), "rain");
    assert.equal(I.ffWeatherOf(ctx({ family: "fog", condition: "fog", phase: "afternoon", rising: false })).lit, true);
    assert.equal(I.ffWeatherOf(ctx({ family: "clear", band: "hot" })).hot, true);
  });
});

describe("the long table", () => {
  test("at least 150 px on screen, one cloth, people behind from the chest up and two in front seen from behind", () => {
    assert.ok(I.FF_TABLE_W >= 150, "long");
    assert.ok(I.FF_LAWN_H >= 90, "the sign has room to stand tall");
    const seated = frame("seated");
    assert.equal(seated.length, 30);
    assert.equal(seated[0].length, 88);
    for (let r = 15; r <= 16; r++) assert.equal(count([seated[r]], "c"), 84, `row ${r}: one white cloth`);
    assert.ok(count(seated.slice(2, 8), "k") >= 6, "heads behind the cloth");
    assert.ok(count(seated.slice(17, 22), "k") >= 8, "the backs of heads in front of the cloth");
    assert.ok(count(seated, "b") > 20, "trestles and the front bench");
  });
  test("the two near places stand empty first (a chair, a bench gap), then the clergy in black sit there", () => {
    const empty = frame("empty"), seated = frame("seated");
    assert.ok(count(empty, "K") < count(seated, "K"), "no black coats among the seated crowd at first");
    assert.ok(count(seated.slice(9, 13), "n") >= 4, "white collars once seated");
    assert.ok(count(empty.slice(9, 15), "b") > 6, "the empty chair shows");
    const emptyR = frame("empty", "R"), seatedR = frame("seated", "R");
    assert.ok(count(seatedR, "K") > count(emptyR, "K"), "the head end mirrored: still the two places taken");
    assert.notEqual(chars(empty), chars(emptyR));
  });
  test("a handoff: both neighbours stretch an arm toward each other and turn their faces, the bowl at the midway", () => {
    const seated = frame("seated"), pass = frame("pass2");
    assert.notEqual(chars(pass), chars(seated));
    const row = 11, between = pass[row].slice(44, 55);
    assert.ok(!between.includes("."), `arm to arm between the places: ${between}`);
    assert.ok(seated[row].slice(44, 55).includes("."), "at rest the arms are down");
    for (const st of ["pass0", "pass1", "pass3", "pass4"]) assert.notEqual(chars(frame(st)), chars(seated), st);
  });
  test("nobody frozen: between bowls one breaks bread, one turns a head, one nods, one at a time", () => {
    const seated = chars(frame("seated"));
    for (const st of ["idleBreak", "idleTurn", "idleNod"]) assert.notEqual(chars(frame(st)), seated, st);
    assert.notEqual(chars(frame("idleBreak")), chars(frame("idleTurn")));
    assert.notEqual(chars(frame("idleTurn")), chars(frame("idleNod")));
    assert.ok(frame("idleBreak").join("").includes("q"), "the broken piece in the hands");
  });
  test("in a storm the guests duck and hold the cloth corners; in snow, rain, heat and lit hours the table wears it", () => {
    assert.notEqual(chars(frame("storm")), chars(frame("seated")), "ducked heads in the storm");
    const hud = (k) => I.ART.tHud.frames[I.FF_TABLE_FRAMES && { snow: 0, rain: 1, lit: 2, hot: 3 }[k]];
    assert.ok(chars(hud("snow")).includes("n"), "snow on the heads");
    assert.ok(chars(hud("rain")).includes("u"), "umbrellas over the pairs");
    assert.ok(chars(hud("lit")).includes("y"), "lanterns at the ends");
    assert.ok(chars(hud("hot")).includes("r") && chars(hud("hot")).includes("v"), "parasol and jug");
  });
  test("set up and cleared away in order: stack grows piece by piece, the bare table, emptied bowls, folded again", () => {
    const n = (rows, c) => count(rows, c);
    assert.ok(n(frame("stack1"), "t") < n(frame("stack2"), "t"), "the second piece is on the stack");
    assert.ok(n(frame("stack2"), "c") < n(frame("stack3"), "c"), "the top piece folds on last");
    assert.equal(count(frame("stack0"), "c"), 0, "nothing carried in yet");
    assert.ok(count(frame("bare"), "c") >= 84, "the unfolded cloth");
    assert.ok(count(frame("cleared"), "i") >= 6, "emptied bowls left on the cloth");
    assert.equal(count(frame("cleared"), "K"), 0, "the people have gone home");
  });
});

describe("the living sign and the roll", () => {
  test("the centre line goes all the way down and the two arms slant down and outwards from the centre", () => {
    const pts = I.ffSignPoints();
    const centre = pts.filter((p) => p.zone === "centre");
    assert.ok(Math.min(...centre.map((p) => p.y)) <= 14 && Math.max(...centre.map((p) => p.y)) >= 42, "the line spans the ring");
    assert.ok(centre.every((p) => p.x === 46), "one straight line");
    const dl = pts.filter((p) => p.zone === "diagL"), dr = pts.filter((p) => p.zone === "diagR");
    assert.ok(dl.length >= 5 && dr.length >= 5, "both arms are there");
    assert.ok(dl.every((p) => p.y > 28 && p.x < 46) && dr.every((p) => p.y > 28 && p.x > 46), "down and outwards");
    assert.ok(Math.min(...dl.map((p) => p.x)) <= 20 && Math.max(...dr.map((p) => p.x)) >= 72, "the arms reach the ring low down");
    assert.ok(pts.filter((p) => p.zone === "ring").length >= 24, "the ring of people");
  });
  test("the people come first: empty lawn, figures walking in from both sides, then the formed sign, then holding", () => {
    const people = (stage, wet = "dry") => I.FF_LAWN_FRAMES[I.ffLawnFrameOf(stage, wet)].join("");
    const tops = "ruypxvjs";
    const nTops = (s) => [...s].filter((c) => tops.includes(c)).length;
    assert.equal(nTops(people("empty")), 0, "an empty lawn first");
    assert.ok(nTops(people("gather1")) > 0 && nTops(people("gather1")) < nTops(people("formed")), "figures walk in");
    assert.ok(nTops(people("gather2")) > nTops(people("gather1")) && nTops(people("gather2")) < nTops(people("formed")), "in steps");
    assert.notEqual(people("formed"), people("wave"), "then they hold, some waving");
    assert.ok(people("formed", "rain").includes("u"), "umbrellas over the sign in rain");
    assert.ok(people("formed", "snow").includes("n"), "snow on the sign's people");
    assert.ok(people("wave", "lit").includes("y"), "lights at the ring when lit");
  });
  test("the roll and the passing bowl are drawn plain, and every frame the code poses exists", () => {
    assert.equal(I.ART.roll.frames.length, 7);
    assert.equal(I.ART.dish.frames.length, 7);
    assert.ok(chars(I.ART.roll.frames[0]).includes("q"), "a plain round roll");
    for (const who of Object.keys(I.FF_PEOPLE)) {
      const f = I.ffFrames(who);
      assert.ok(f.length > I.FF_UP, `${who}: up frame`);
      assert.ok(f.length > I.FF_CARRY + 1, `${who}: both laden steps`);
    }
  });
});

describe("the cast", () => {
  test("every figure is drawn once: no two alike, the clergy the same size in black with white collars", () => {
    const kinds = Object.keys(I.FF_PEOPLE);
    const seen = new Set();
    for (const who of kinds) {
      const f = I.ffFrames(who), key = chars(f);
      assert.ok(!seen.has(key), `${who}: nobody beside their double`);
      seen.add(key);
      assert.equal(f.length, 11, who);
      const adult = I.FF_PEOPLE[who][2] === "adult";
      assert.deepEqual([f[0][0].length, f[0].length], adult ? [12, 17] : [10, 14], who);
      const all = chars(f);
      assert.ok(!/[A-Z]/.test(all.replace(/K/g, "")), `${who}: every template letter tinted`);
    }
    for (const who of ["pastor", "priest"]) {
      const f = I.ffFrames(who);
      assert.ok(count(f, "K") > 120, `${who}: the black coat in every frame`);
      assert.ok(f.slice(6, 9).join("").includes("n"), `${who}: the white collar`);
      assert.equal(count(f[6], "K"), count(I.ffFrames(who === "pastor" ? "priest" : "pastor")[6], "K"), "same size, same line");
    }
    assert.notEqual(chars(I.ffFrames("pastor")), chars(I.ffFrames("priest")), "two men, told apart by hair and skin");
  });
  test("every sprite: frames of one size, only palette colours", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const [w, h] = [a.frames[0][0].length, a.frames[0].length];
      assert.ok(a.frames.every((fr) => fr.length === h && fr.every((r) => r.length === w)), `${name}: frames of one size`);
      for (const ch of new Set(a.frames.flat().join(""))) assert.ok(ch === "." || ch in (a.pal || {}), `${name}: ${ch}`);
    }
  });
});
