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
    const seated = I.ffPlan(ctx(), { clergySeated: true });
    assert.equal(seated.clergySeated, true);
    assert.equal(I.ffPlan(ctx(), { headLeft: true }).headLeft, true, "the head end is kept once chosen");
    assert.equal(I.ffPlan(ctx(), { headLeft: false }).headLeft, false);
    assert.equal(I.ffPlan(ctx(), {}).headLeft, null, "not chosen yet");
    const kids = I.ffPlan(ctx({ phase: "afternoon", rising: false }), { signFormed: true, rollGiven: true });
    assert.deepEqual([kids.signFormed, kids.rollGiven], [true, true]);
    const cleared = I.ffPlan(ctx({ phase: "dusk", rising: false }), { bowlsIn: true, tableDown: true, stackLeft: 1 });
    assert.deepEqual([cleared.bowlsIn, cleared.tableDown, cleared.stackLeft], [true, true, 1]);
    // the carriers' ways: pieces stay in, the stack comes away piece by piece
    assert.equal(I.ffPlan(ctx({ phase: "night", rising: false }), {}).stackLeft, 2, "a folded stack of two stands in the evening");
    assert.equal(I.ffPlan(ctx({ phase: "night", rising: false }), { tableDown: true }).stackLeft, 1, "one piece already carried off at dusk");
    assert.equal(I.ffPlan(ctx({ phase: "night", rising: false }), { stackLeft: 0 }).stackLeft, 0, "the square ends empty");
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
    assert.equal(seated.length, 20);
    assert.equal(seated[0].length, 88);
    const bare = frame("bare");
    for (let r = 12; r <= 13; r++) assert.equal(count([bare[r]], "c"), 84, `row ${r}: one white cloth`);
    assert.ok(count(seated.slice(1, 7), "k") >= 6, "heads behind the cloth");
    assert.ok(count(seated.slice(8, 13), "k") >= 8, "the backs of heads in front of the cloth");
    assert.ok(count(seated, "b") > 20, "trestles and the front bench");
    // sizes agree: a seated head stands about two thirds as high above the
    // card top as a standing figure (table sunk 6 px into its card)
    const topRow = seated.findIndex((r) => /[^.]/.test(r));
    const seatedHigh = I.FF_TABLE_H - (topRow + 1) * 2 - 6, standingHigh = (I.ART.pastor.scale || 2) * I.ART.pastor.frames[0].length + 4;
    const ratio = seatedHigh / standingHigh;
    assert.ok(ratio > 0.55 && ratio < 0.8, `seated head ${seatedHigh}px of standing ${standingHigh}px`);
    // the front bench figure reads from behind: hair, neck, shoulders, collar
    const priest = frame("seated");
    assert.ok(priest.slice(8, 13).join("").includes("k"), "front hair above the cloth edge");
    assert.ok(priest[13].slice(21, 24).includes("n"), "the white collar at the neck");
  });
  test("the two near places stand empty first (a chair, a bench gap), then the clergy in black sit there", () => {
    const empty = frame("empty"), seated = frame("seated");
    assert.ok(count(empty, "K") < count(seated, "K"), "no black coats among the seated crowd at first");
    assert.ok(count(seated.slice(8, 10), "n") >= 4, "white collars once seated");
    assert.ok(count(empty.slice(5, 12), "b") > 6, "the empty chair shows");
    const one = frame("oneSeated");
    assert.ok(count(one, "K") > count(empty, "K") && count(one, "K") < count(seated, "K"),
      "one seated first (behind clergy in, front place still empty), then both: nobody seated twice");
    const emptyR = frame("empty", "R"), seatedR = frame("seated", "R");
    assert.ok(count(seatedR, "K") > count(emptyR, "K"), "the head end mirrored: still the two places taken");
    assert.notEqual(chars(empty), chars(emptyR));
  });
  test("a handoff: both neighbours stretch an arm hand to hand to the midway and turn their faces", () => {
    const seated = frame("seated"), pass = frame("pass2");
    assert.notEqual(chars(pass), chars(seated));
    // seats 2 (x40) and 3 (x54): hands at 51 and 43, arms meeting at the midway x47
    const row = 10;
    assert.ok(!pass[row].slice(43, 52).includes("."), `arm to arm hand to hand: ${pass[row].slice(43, 52)}`);
    assert.equal(pass[row][43], "3", "the receiving hand reaches to the giver");
    assert.ok(seated[row].slice(43, 52).includes("."), "at rest the arms are down");
    // the bowl actor travels seat to seat (browser test)
    // The front clergy (front place 0, art x22) reaches only at the
    // nearest handoff (pass0, seats 12-26), a row below ear and hair.
    const pass0 = frame("pass0");
    assert.equal(pass0[13][26], "3", "the front clergy hand reaches to the cloth at pass0");
    assert.equal(pass0[12][19], "3", "the ear at the hair's foot is not covered by the arm");
    assert.equal(pass0[11][22], "k", "the hair above the arm is not covered");
    assert.equal(pass[13][26], "c", "at pass2 the front clergy does not reach (bare cloth there)");
    assert.equal(seated[13][26], "c", "at rest the front hand is down (bare cloth there)");
    for (const st of ["pass0", "pass1", "pass3", "pass4"]) assert.notEqual(chars(frame(st)), chars(seated), st);
  });
  test("nobody frozen: between bowls one breaks bread, one turns a head, one nods, one at a time", () => {
    const seated = chars(frame("seated"));
    for (const st of ["idleBreak", "idleTurn", "idleNod"]) assert.notEqual(chars(frame(st)), seated, st);
    assert.notEqual(chars(frame("idleBreak")), chars(frame("idleTurn")));
    assert.notEqual(chars(frame("idleTurn")), chars(frame("idleNod")));
    assert.ok(frame("idleBreak").join("").includes("q"), "the broken piece in the hands");
  });
  test("in a storm the guests duck and one holds the cloth's left corner; weather is drawn only over people who are there", () => {
    const storm = frame("storm"), seated = frame("seated");
    assert.notEqual(chars(storm), chars(seated), "ducked heads in the storm");
    const topRow = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(topRow(storm) > topRow(seated), "heads ducked down");
    assert.ok("1234".includes(storm[11][3]), "a visible hand on the left cloth corner");
    assert.equal(storm[11][86], "h", "no right-corner hand inside the last guest's own torso");
    assert.equal(seated[11][3], ".", "no hand there at rest");
    const hud = (stage, wet, head = "L") => { const i = I.ffOverlayOf(stage, wet, head); return i < 0 ? null : I.ART.tHud.frames[i]; };
    const snow = hud("seated", "snow");
    assert.equal(snow[1][13], "n", "snow on the first seated head");
    assert.equal(hud("empty", "snow")[1][13], ".", "no snow over the empty clergy place");
    assert.equal(hud("empty", "snow")[1][27], "n", "snow still on the next seated head");
    assert.equal(hud("bare", "snow"), null, "no snow caps over a bare table");
    assert.equal(hud("stack1", "rain"), null, "no umbrellas over the stack");
    assert.ok(hud("seated", "rain").join("").includes("u"), "umbrellas over the pairs");
    assert.ok(!hud("empty", "rain")[1].slice(10, 28).includes("u"), "no umbrella over the pair with the empty place");
    assert.ok(hud("bare", "lit").join("").includes("y"), "lanterns stand on the cloth ends");
    assert.equal(hud("seated", "lit")[10][85], ".", "the right lantern is clear of the last guest's chest");
    assert.equal(hud("seated", "lit")[14][85], "y", "the right lantern stands below their torso, at the cloth's end");
    const hot = hud("bare", "hot");
    assert.ok(chars(hot).includes("v") && !chars(hot).includes("r"), "a jug on the cloth, no parasol over nobody");
    assert.equal(hud("seated", "hot")[2][17], "r", "the parasol over seated people");
  });
  test("set up and cleared away in order: stack grows piece by piece, the bare table, emptied bowls, folded again", () => {
    const n = (rows, c) => count(rows, c);
    assert.ok(n(frame("stack1"), "t") < n(frame("stack2"), "t"), "the second piece is on the stack");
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
    assert.ok(Math.min(...dl.map((p) => p.x)) <= 26 && Math.max(...dr.map((p) => p.x)) >= 66, "the arms reach toward the ring low down");
    for (const p of pts) {
      const norm = Math.pow((p.x - 46) / 37, 2) + Math.pow((p.y - 28) / 18, 2);
      if (p.zone === "ring") assert.ok(norm <= 1.06, `ring figure on the ring: ${p.x},${p.y}`);
      else assert.ok(norm <= 1.0, `centre and arm figures inside the ring: ${p.zone} ${p.x},${p.y} (${norm.toFixed(2)})`);
    }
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

describe("places, exits and the second side", () => {
  test("narrow cards: places are counted where they really fit, never clamped onto one spot", () => {
    // The box is where ffTableAt really puts it (flush opposite the
    // head, inset 4, clamped like zoneBox0), the leg is the card 26 px
    // in at each end: the places at the head end for that real box.
    const leg = (w) => ({ x0: 26, x1: w - 26 });
    const boxAt = (w, headLeft) => {
      const x = Math.min(w - 4 - 180, Math.max(4, w * I.ffTableAt(w, headLeft) - 90));
      return { x, w: 180 };
    };
    for (const w of [220, 260, 300, 350, 400, 480, 600]) {
      for (const headLeft of [true, false]) {
        const L = leg(w), box = boxAt(w, headLeft), side = headLeft ? "L" : "R";
        const spots = I.ffSideSpots(L, box, side, 4);
        assert.equal(new Set(spots).size, spots.length, `${w} head@${box.x} ${side}: no two on one spot`);
        for (let i = 1; i < spots.length; i++) assert.ok(Math.abs(spots[i] - spots[i - 1]) >= 30, `${w} ${side}: at least 30 px apart`);
        for (const x of spots) {
          assert.ok(x >= L.x0 + 18 && x <= L.x1 - 18, `${w} ${side} x${x}: on the leg, not clamped past its end`);
          assert.ok(x <= box.x - 20 || x >= box.x + box.w + 20, `${w} ${side} x${x}: clear of the table`);
        }
      }
    }
    assert.ok(I.ffSideSpots(leg(600), boxAt(600, true), "L", 4).length >= 2, "a wide card has two head places");
    assert.ok(I.ffSideSpots(leg(400), boxAt(400, false), "R", 4).length >= 2, "a 400 px card has two places at the right end");
    assert.equal(I.ffSideSpots(leg(220), boxAt(220, true), "L", 4).length, 0, "a 220 px card: nobody fits at the head");
    assert.equal(I.FF_TABLE_MINW, 260, "cards under 260 px are never decorated (no flicker)");
    assert.equal(I.ffSideSpots(leg(260), boxAt(260, true), "L", 4).length, 1, "a 260 px card, head left: one place, greetings in turn");
    assert.equal(I.ffSideSpots(leg(260), boxAt(260, false), "R", 4).length, 1, "a 260 px card, head right: one place");
    assert.ok(I.ffRoomFor(false) >= I.FF_FIG_H, "a dry card has room for the tallest figure");
    assert.ok(I.FF_FIG_H + 16 === I.ffRoomFor(true), "a wet card also fits the umbrella over that figure");
  });
  test("the second side: head right puts the clergy places and the bowl's start at the far end", () => {
    assert.deepEqual(I.ffBowlOrder(true), [0, 1, 2, 3, 4, 5], "head left: the bowl starts at place 0");
    assert.deepEqual(I.ffBowlOrder(false), [5, 4, 3, 2, 1, 0], "head right: the bowl starts at place 5 and travels the whole table");
  });
  test("exits use both ends of the way: a reversed leg leaves by its smaller and larger end", () => {
    const fwd = { x0: 26, x1: 374 }, rev = { x0: 374, x1: 26 };
    assert.equal(I.ffExitEnd(fwd, 1), 374); assert.equal(I.ffExitEnd(fwd, -1), 26);
    assert.equal(I.ffExitEnd(rev, 1), 374, "leaving rightwards on a right-to-left leg ends at its right end");
    assert.equal(I.ffExitEnd(rev, -1), 26, "leaving leftwards ends at its left end");
    const row = I.ffRowSpots(rev, 4);
    assert.ok(row.length >= 2 && row.every((x, i) => i === 0 || x < row[i - 1]), "the roll-alone row follows the leg's own direction");
    for (let i = 1; i < row.length; i++) assert.ok(row[i - 1] - row[i] >= 30, "the row stands apart");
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
      assert.deepEqual([f[0][0].length, f[0].length], adult ? [12, 25] : [10, 18], who);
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
