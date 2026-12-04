// Paște: the window on the calendar (Orthodox Easter: lead-up Good Friday
// and Holy Saturday, the day Sunday–Tuesday, afterglow Wednesday and
// Thursday), the beat each part plays, how the hunt follows the daylight and
// the weather, the counts that build up through a day, the egg spots and the
// hare's choice of eggs, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("paste");
const {
  ART, EGG, HAND_EGG, HARE, HARE_WIND, BASKET, BASKET_WIND, LEAF, LAMB, LAMB_SLEEP, HEN, BOY, GIRL, GRAN, POT, COZONAC, BOWL, FRIENDS, PAIRS, KID_COLOURS,
  WHITE, BLUSH, RED, PAINTED, CRACKED, SHELLS, JUMP, SNIFF, REST, ASLEEP, HOLD, CHEER, SAD, FULL, BAKED, DYE_EGGS,
  WOMAN, MAN, CHILD, CANDLE, CHURCH, HOUSE, STAND, HANDS, LIT, OUT, CUPPED, JAR, candleAt, easterNight, candlePlan,
  weatherOf, plan, huntMode, dyedBase, paintedBase, cozonacStage, basketBase, basketFill, spotsOn, chooseTargets, hiddenFrame,
} = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const size = (frames) => [frames[0][0].length, frames[0].length];
const ink = (f) => f.join("").replace(/\./g, "").length;
const has = (f, ch) => f.join("").includes(ch);
const count = (f, ch) => f.join("").split(ch).length - 1;
// Orthodox Easter Sundays (published dates).
const EASTER = { 2026: [4, 12], 2027: [5, 2], 2028: [4, 16], 2029: [4, 8], 2030: [4, 28], 2031: [4, 13], 2032: [5, 2], 2033: [4, 24], 2034: [4, 9], 2035: [4, 29] };
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];

describe("Paște on the calendar", () => {
  test("Good Friday and Saturday lead up; Sunday, Monday, Tuesday are the day; Wednesday and Thursday the afterglow (2026–2035)", () => {
    for (const [y, [m, d]] of Object.entries(EASTER)) {
      const at = (k) => { const [yy, mm, dd] = T.DAY.ymd(T.DAY.num(+y, m, d) + k); return beat(yy, mm, dd); };
      assert.equal(T.DAY.weekday(T.DAY.num(+y, m, d)), 0, `${y}: a Sunday`);
      assert.equal(at(-3), null, `${y}: Thursday before`);
      assert.deepEqual(at(-2), ["paste", "lead", 0], `${y}: Good Friday`);
      assert.deepEqual(at(-1), ["paste", "lead", 1]);
      assert.deepEqual(at(0), ["paste", "day", 0]);
      assert.deepEqual(at(1), ["paste", "day", 1]);
      assert.deepEqual(at(2), ["paste", "day", 2]);
      assert.deepEqual(at(3), ["paste", "after", 0]);
      assert.deepEqual(at(4), ["paste", "after", 1]);
      assert.equal(at(5), null, `${y}: Friday after`);
    }
  });
  test("the brief's examples: Sunday 2 May 2027, Sunday 16 April 2028", () => {
    assert.deepEqual(beat(2027, 4, 30), ["paste", "lead", 0]);
    assert.deepEqual(beat(2027, 5, 2), ["paste", "day", 0]);
    assert.deepEqual(beat(2027, 5, 4), ["paste", "day", 2]);
    assert.deepEqual(beat(2028, 4, 16), ["paste", "day", 0]);
    assert.deepEqual(beat(2028, 4, 20), ["paste", "after", 1]);
  });
  test("countdown and afterglow counters", () => {
    const f = T.resolveDate(T.DAY.num(2027, 4, 30), [S]);
    assert.deepEqual([f.partDays, f.daysToDay], [2, 2]);
    const m = T.resolveDate(T.DAY.num(2027, 5, 3), [S]);
    assert.deepEqual([m.partDays, m.dayIndex], [3, 1]);
    const a = T.resolveDate(T.DAY.num(2027, 5, 6), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("through the card with the others switched off; seasons: { paste: false } turns it off", () => {
    const at = (date, cfg = only("paste")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2027-05-03"), ["paste", "day", 1]);
    assert.deepEqual(at("2027-05-01"), ["paste", "lead", 1]);
    assert.equal(at("2027-05-02", { seasons: { ...only("paste").seasons, paste: false } }), null);
  });
  test("snow caps in a late snow (an April season that asks for them)", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "rain" }), false);
  });
});

describe("Paște: the beat per part", () => {
  const c = (part, dayIndex, phase = "afternoon", o = {}) => plan({ part, dayIndex, partDays: part === "day" ? 3 : 2, phase, family: "clear", band: "mild", condition: "sunny", ...o });
  test("Good Friday: only the quiet dyeing, never a character, in any weather or light", () => {
    for (const phase of PHASES) for (const family of ["clear", "rain", "snow", "fog"]) {
      const p = c("lead", 0, phase, { family });
      assert.deepEqual([p.scene, p.characters], ["dye", false], `${phase} ${family}`);
      assert.equal(p.hen, undefined);
      assert.equal(p.lamb, undefined);
    }
  });
  test("Holy Saturday: painting (the grandmother and the child), the hen wanders except at night and in the rain", () => {
    assert.deepEqual([c("lead", 1).scene, c("lead", 1).characters, c("lead", 1).hen], ["paint", true, true]);
    assert.equal(c("lead", 1, "afternoon", { family: "rain" }).hen, false);
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(c("lead", 1, phase).scene, "paint", phase);
  });
  test("Easter night: Holy Saturday's evening and Sunday's small hours carry the light home; the small hours after Good Friday stay quiet", () => {
    for (const rising of [false, null, undefined]) {
      const p = c("lead", 1, "night", { rising });
      assert.deepEqual([p.scene, p.characters, p.eve], ["candles", true, true], `Saturday evening, rising ${rising}`);
    }
    const sat = c("lead", 1, "night", { rising: true });
    assert.deepEqual([sat.scene, sat.characters, sat.hen], ["paint", false, false], "Saturday's small hours follow Good Friday");
    const sun = c("day", 0, "night", { rising: true });
    assert.deepEqual([sun.scene, sun.characters, sun.eve], ["candles", true, false], "Sunday's small hours: the walk home");
    for (const rising of [false, null]) assert.deepEqual([c("day", 0, "night", { rising }).scene, c("day", 0, "night", { rising }).characters], ["knock", false], "Sunday evening: the lamb asleep");
    for (const [part, i] of [["lead", 0], ["day", 1], ["day", 2], ["after", 0], ["after", 1]]) for (const rising of [true, false]) assert.notEqual(c(part, i, "night", { rising }).scene, "candles", `${part} ${i}`);
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(easterNight({ part: "lead", dayIndex: 1, phase, rising: false }), false, phase);
  });
  test("the candles in the weather: shielded in the rain (hands cupped, the child's in a jam jar); in wind or a storm one goes out and is lit again", () => {
    const k = (family, condition, band = "mild") => candlePlan({ family, condition, band, phase: "night" });
    const dry = k("clear", "clear-night");
    assert.deepEqual([dry.kinds.woman, dry.kinds.man, dry.kinds.child, dry.gust, dry.out], [LIT, LIT, LIT, false, -1]);
    assert.equal(dry.unlit, 1, "the man's candle is lit from hers");
    const wet = k("rain", "rainy");
    assert.deepEqual([wet.kinds.woman, wet.kinds.man, wet.kinds.child, wet.gust], [CUPPED, CUPPED, JAR, false]);
    const windy = k("partly", "windy");
    assert.deepEqual([windy.gust, windy.out], [true, 2], "the child's goes out; the man lights it again");
    const storm = k("storm", "lightning-rainy");
    assert.deepEqual([storm.gust, storm.out, storm.kinds.child], [true, 1, JAR], "in a storm the man's goes out (the jar keeps the child's)");
    for (const p of [dry, wet, windy, storm]) assert.ok(p.out < 0 || p.out >= 1, "a neighbour in front lights it again");
  });
  test("Sunday: egg knocking and the lamb; at night only the table and the lamb asleep", () => {
    assert.deepEqual([c("day", 0).scene, c("day", 0).characters, c("day", 0).lamb], ["knock", true, true]);
    assert.deepEqual([c("day", 0, "night").scene, c("day", 0, "night").characters], ["knock", false]);
  });
  test("Monday and Tuesday: the hunt (by night the hare sleeps); the hen lays one more, not in the rain", () => {
    for (const i of [1, 2]) {
      assert.deepEqual([c("day", i).scene, c("day", i).hen], ["hunt", true]);
      assert.equal(c("day", i, "night").scene, "hunt-night");
      assert.equal(c("day", i, "morning", { family: "rain" }).hen, false);
    }
  });
  test("afterglow: the nap on Wednesday; on Thursday the farewell (still the nap at night); the lamb only by day", () => {
    assert.deepEqual([c("after", 0).scene, c("after", 0).lamb, c("after", 0).last], ["nap", true, false]);
    assert.deepEqual([c("after", 1).scene, c("after", 1).last], ["farewell", true]);
    assert.deepEqual([c("after", 1, "night").scene, c("after", 1, "night").lamb], ["nap", false]);
  });
  test("Good Friday: more eggs red as the day goes on, all six by night", () => {
    const v = PHASES.slice(0, 4).map(dyedBase);
    assert.deepEqual([...v].sort((a, b) => a - b), v);
    assert.equal(dyedBase("dawn"), 0);
    assert.ok(dyedBase("dusk") < DYE_EGGS);
    assert.equal(dyedBase("night"), DYE_EGGS);
  });
  test("Saturday: more eggs painted through the day; the cozonac rises one stage a sequence, baked by night", () => {
    const v = PHASES.map(paintedBase);
    assert.deepEqual([...v].sort((a, b) => a - b), v);
    assert.equal(paintedBase("night"), DYE_EGGS);
    assert.deepEqual([1, 2, 3, 4, 5].map((s) => cozonacStage("morning", s)), [0, 1, 2, 3, 3]);
    assert.equal(cozonacStage("afternoon", 1), 1);
    assert.equal(cozonacStage("night", 1), BAKED);
  });
  test("the basket fills over Monday and Tuesday and as eggs are found, up to heaped", () => {
    assert.equal(basketBase(1, "morning"), 0);
    assert.ok(basketBase(2, "morning") > basketBase(1, "dusk") - 1);
    for (const ph of PHASES) assert.ok(basketBase(2, ph) >= basketBase(1, ph), ph);
    assert.ok(basketBase(2, "dusk") < FULL, "still eggs to find on Tuesday evening");
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => basketFill(0, n)), [0, 1, 1, 2, 2]);
    assert.equal(basketFill(4, 20), FULL);
  });
});

describe("Paște: the hunt follows the daylight and the weather", () => {
  const m = (phase, family = "clear", band = "mild", condition = "sunny") => huntMode({ phase, family, band, condition });
  test("morning and afternoon: by sight, quick, three finds", () => {
    for (const ph of ["morning", "afternoon"]) assert.deepEqual([m(ph).sense, m(ph).finds, m(ph).speed, m(ph).glint, m(ph).glow], ["sight", 3, 1, false, false]);
  });
  test("dawn and dusk: the eggs glint; slower, sniffing longer, two finds", () => {
    for (const ph of ["dawn", "dusk"]) {
      assert.deepEqual([m(ph).sense, m(ph).glint, m(ph).finds], ["glint", true, 2]);
      assert.ok(m(ph).speed < m("morning").speed && m(ph).sniff > m("morning").sniff);
    }
  });
  test("night: asleep, the eggs glow; clearly unlike the day", () => {
    assert.deepEqual([m("night").sense, m("night").finds, m("night").glow], ["asleep", 0, true]);
  });
  test("fog: he finds them by bumping into them; rain: tucked under the bottoms; heat: a rest between finds", () => {
    assert.deepEqual([m("afternoon", "fog").sense, m("afternoon", "fog").sniff, m("afternoon", "fog").glint], ["bump", 0, false]);
    assert.equal(m("dusk", "fog").sense, "bump");
    assert.equal(m("afternoon", "rain").hide, "bottom");
    assert.equal(m("afternoon", "storm").hide, "bottom");
    assert.equal(m("afternoon").hide, "top");
    assert.ok(m("afternoon", "clear", "hot").rest > 0);
    assert.equal(m("afternoon").rest, 0);
  });
  test("weather flags: wind only in windy conditions and never in the rain; freezing; snow", () => {
    const w = (family, band, condition, phase = "afternoon") => weatherOf({ family, band, condition, phase });
    assert.equal(w("partly", "mild", "windy").wind, true);
    assert.equal(w("partly", "mild", "windy-variant").wind, true);
    assert.equal(w("partly", "mild", "partlycloudy").wind, false);
    assert.equal(w("rain", "mild", "windy").wind, false);
    assert.equal(w("clear", "freezing", "sunny").freezing, true);
    assert.equal(w("snow", "cold", "snowy").snow, true);
    assert.deepEqual([w("clear", "mild", "sunny", "dusk").low, w("clear", "mild", "sunny", "night").night], [true, true]);
  });
});

describe("Paște: egg spots and the hare's choice", () => {
  const k = (i, width, left = i * 160, top = 120) => ({ el: { id: i }, width, left, top });
  test("spots: deterministic, at most one per card first, a second only on wide cards, well apart, spread over every other card first", () => {
    const cards = [k(0, 150), k(1, 320), k(2, 150), k(3, 400)];
    const a = spotsOn(cards, 6), b = spotsOn(cards, 6);
    assert.deepEqual(a, b);
    assert.deepEqual(a.slice(0, 4).map((s) => s.el.id), [0, 2, 1, 3], "every other card first");
    assert.equal(a.length, 6);
    for (const c of cards) {
      const on = a.filter((s) => s.el === c.el);
      if (c.width < 200) assert.ok(on.length <= 1, `card ${c.el.id}`);
      if (on.length === 2) assert.ok(Math.abs(on[0].frac - on[1].frac) * c.width >= 50, `card ${c.el.id}: apart`);
      for (const s of on) assert.ok(s.frac >= 0 && s.frac <= 1);
    }
    assert.ok(spotsOn(cards, 2, [cards[0].el]).every((s) => s.el !== cards[0].el), "avoids the cards it is told to");
  });
  test("the hare starts from his side and goes to the nearest egg each time", () => {
    const e = (cx, top = 100) => ({ cx, top });
    const eggs = [e(500), e(100), e(900), e(300), e(120, 400)];
    assert.deepEqual(chooseTargets(eggs, 1, 3).map((x) => x.cx), [100, 300, 500]);
    assert.deepEqual(chooseTargets(eggs, -1, 2).map((x) => x.cx), [900, 500]);
    assert.equal(chooseTargets(eggs, 1, 9).length, 5);
    assert.equal(chooseTargets([], 1, 3).length, 0);
  });
  test("hidden eggs: mostly red, some painted", () => {
    for (const d of [1, 2]) {
      const f = [0, 1, 2, 3, 4, 5].map((i) => hiddenFrame(i, d));
      assert.equal(f.filter((x) => x === RED).length, 3);
      assert.ok(f.every((x) => x === RED || PAINTED.includes(x)));
    }
  });
});

describe("Paște: sprites", () => {
  test("eggs, 6 × 7: white, blushing, red (red is the tradition), three painted, cracked, shells", () => {
    assert.equal(EGG.length, 8);
    assert.deepEqual(size(EGG), [6, 7]);
    assert.ok(!has(EGG[WHITE], "r") && has(EGG[BLUSH], "p") && count(EGG[RED], "r") >= 18);
    for (const f of PAINTED) assert.ok(new Set(EGG[f].join("").replace(/\./g, "")).size >= 3, `painted egg ${f}: a pattern`);
    assert.ok(has(EGG[CRACKED], "k") && has(EGG[CRACKED], "w"), "a cracked tip");
    assert.ok(ink(EGG[SHELLS]) < ink(EGG[RED]) / 2, "only bits of shell");
    assert.deepEqual(size(HAND_EGG), [4, 5]);
    assert.ok(has(HAND_EGG[1], "k") && !has(HAND_EGG[0], "k"));
  });
  test("the hare: 9 frames of 16 × 16 (hop cycle, jump, slip, sniff, rest, asleep), long ears, cream tail, pink nose", () => {
    for (const h of [HARE, HARE_WIND]) { assert.equal(h.length, 9); assert.deepEqual(size(h), [16, 16]); }
    assert.ok(HARE.slice(0, 8).every((f) => has(f, "m") && has(f, "f") && has(f, "h")));
    assert.ok(HARE.slice(0, 7).every((f) => has(f, "k")), "eyes open while hunting");
    assert.ok(!has(HARE[REST], "k") && !has(HARE[ASLEEP], "k"), "eyes shut resting and asleep");
    assert.ok(HARE[0].slice(0, 4).join("").includes("m"), "ears up");
    const top = (f) => f.findIndex((r) => r !== ".".repeat(16));
    assert.ok(top(HARE[SNIFF]) > top(HARE[0]), "head down to sniff");
    assert.ok(top(HARE[ASLEEP]) >= 7, "curled up low");
    assert.ok(HARE_WIND[0].slice(0, 3).every((r) => r.indexOf("h") < HARE[0][1].indexOf("h")), "ears streaming back in the wind");
    assert.deepEqual(size(ART.hareSnow.frames), [18, 18]);
    assert.equal(ART.hareSnow.ring, false);
  });
  test("the basket fills (0 empty … 5 heaped) and has a red ribbon that streams in the wind", () => {
    assert.equal(BASKET.length, FULL + 1);
    for (let i = 1; i <= FULL; i++) assert.ok(ink(BASKET[i]) > ink(BASKET[i - 1]), `fill ${i}`);
    assert.ok(BASKET.every((f) => has(f, "r") && has(f, "l")));
    assert.deepEqual(size(BASKET_WIND), size(BASKET));
    assert.ok(BASKET_WIND.every((f, i) => f[0].indexOf("r") < BASKET[i][0].indexOf("r")), "the ribbon out behind");
    assert.equal(LEAF[5][6], "k", "the burdock leaf's stem in column 6");
  });
  test("the lamb (16 × 13, walk, jump, slip; asleep 16 × 9) is woolly white; the hen is 12 × 11", () => {
    assert.equal(LAMB.length, 6);
    assert.deepEqual(size(LAMB), [16, 13]);
    assert.ok(LAMB.every((f) => count(f, "n") > 40));
    assert.deepEqual(size([LAMB_SLEEP]), [16, 9]);
    assert.equal(HEN.length, 6);
    assert.deepEqual(size(HEN), [12, 11]);
    assert.ok(HEN.every((f) => has(f, "r") && has(f, "y")), "comb and beak");
  });
  test("the children in new clothes: boy and girl, 10 × 15, hold / cheer / sad; four colourings; pairs of two different children", () => {
    for (const k of [BOY, GIRL]) { assert.equal(k.length, 3); assert.deepEqual(size(k), [10, 15]); }
    for (const f of [...BOY, ...GIRL]) assert.ok(has(f, "c") && has(f, "x") && has(f, "q") && has(f, "n"), "clothes, embroidery, hair, white shirt");
    assert.deepEqual([HOLD, CHEER, SAD], [0, 1, 2]);
    assert.notDeepEqual(BOY[CHEER], BOY[HOLD]);
    assert.equal(Object.keys(KID_COLOURS).length, 4);
    for (const [a, b] of PAIRS) { assert.notEqual(a, b); assert.ok(ART[a] && ART[b], `${a} ${b}`); }
  });
  test("the grandmother (12 × 18, headscarf, brush up and dabbing), the pot of red dye (lid in the rain), cozonac stages, the bowl of red eggs", () => {
    assert.equal(GRAN.length, 2);
    assert.deepEqual(size(GRAN), [12, 18]);
    assert.ok(GRAN[0].slice(0, 3).every((r) => /^[.kr]+$/.test(r)), "a headscarf");
    assert.equal(POT.length, 2);
    assert.ok(has(POT[0], "r") && !POT[1].slice(0, 2).join("").includes("r"), "red dye, covered by the lid");
    assert.equal(COZONAC.length, BAKED + 1);
    for (let i = 1; i <= BAKED; i++) assert.ok(ink(COZONAC[i]) > ink(COZONAC[i - 1]), `stage ${i} higher`);
    assert.ok(has(COZONAC[BAKED], "t") && !has(COZONAC[0], "t"), "golden crust only when baked");
    assert.ok(count(BOWL, "r") >= 15, "red eggs in the bowl");
  });
  test("the friends walking off: the lamb and the hare side by side, 33 × 16, 6 frames", () => {
    assert.equal(FRIENDS.length, 6);
    assert.deepEqual(size(FRIENDS), [33, 16]);
    assert.ok(FRIENDS.every((f) => count(f, "n") > 40 && has(f, "h")));
    assert.ok(FRIENDS[4].join("") !== FRIENDS[0].join(""), "a jump frame of their own");
    assert.equal(JUMP, 4);
  });
  test("Easter night: the villagers (walk, jump, slip, standing) hold a candle out in the front hand; the candle (lit with a small flame, out, cupped, in a jam jar)", () => {
    for (const [f, w, h] of [[WOMAN, 12, 18], [MAN, 12, 19], [CHILD, 10, 15]]) { assert.equal(f.length, 7); assert.deepEqual(size(f), [w, h]); }
    assert.equal(STAND, 6);
    for (const [k, f] of [["woman", WOMAN], ["man", MAN], ["child", CHILD]]) {
      const [x, y] = HANDS[k];
      assert.ok(f.every((fr) => fr[y][x] === "s"), `${k}: the hand at ${x},${y}`);
    }
    assert.equal(CANDLE.length, 7);
    assert.deepEqual(size(CANDLE), [7, 15]);
    for (const f of [LIT, LIT + 1, CUPPED, CUPPED + 1, JAR, JAR + 1]) assert.ok(has(CANDLE[f], "y") && count(CANDLE[f], "y") + count(CANDLE[f], "n") <= 8, `frame ${f}: a small flame`);
    assert.ok(!has(CANDLE[OUT], "y") && has(CANDLE[OUT], "k"), "out: the wick only");
    assert.ok(has(CANDLE[CUPPED], "s") && has(CANDLE[JAR], "g"), "a cupped hand; a glass jar");
    for (const f of [LIT, CUPPED]) assert.ok(CANDLE[f].slice(8).every((r) => r === "......."), "held up from the hand");
    assert.ok(CANDLE[JAR].slice(0, 8).every((r) => r === "......."), "the jar hangs from the hand");
    assert.deepEqual(candleAt([10, 8]), [14, 0]);
    for (const k of ["woman", "man", "child"]) { assert.equal(ART[`${k}Snow`].ring, false); assert.ok(ART[k]); }
  });
  test("Easter night: a small far church (a plain outline, a small plain cross, one window lit) and the houses whose windows warm", () => {
    assert.deepEqual(size([CHURCH]), [19, 23]);
    assert.equal(count(CHURCH, "L"), 2, "one lit window");
    assert.ok(count(CHURCH, "C") <= 5, "a small plain cross");
    assert.ok(/^[.CVUKL]+$/.test(CHURCH.join("")), "an outline only: walls, roof, openings");
    assert.equal(HOUSE.length, 2);
    assert.deepEqual(size(HOUSE), [14, 9]);
    assert.ok(!has(HOUSE[0], "L") && count(HOUSE[1], "L") === 6, "dark, then a warm window");
    assert.deepEqual(HOUSE[0].map((r) => r.replace(/L/g, "K")), HOUSE[1].map((r) => r.replace(/L/g, "K")), "only the window changes");
  });
  test("the self-test looks for the Sunday table and the lamb", () => {
    assert.equal(S.selftest.part, "day");
    assert.equal(S.selftest.decor.id, "table");
    assert.match(S.selftest.actor.select, /lamb/);
  });
});
