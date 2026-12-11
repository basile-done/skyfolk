// Paște: the window on the calendar (Orthodox Easter: lead-up Good Friday
// and Holy Saturday, the day Sunday–Tuesday, afterglow Wednesday and
// Thursday), the beat each part plays, how the hunt follows the daylight and
// the weather, the counts that build up through a day, the egg spots, the
// eggs, hare and basket taken from the eggs family, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("paste-ro");
const {
  ART, EGG_LOOK, HAND_LOOK, PE_BASKET, LEAF, LAMB, LAMB_SLEEP, HEN, BOY, GIRL, GRAN, POT, COZONAC, BOWL, FRIENDS, PAIRS, KID_COLOURS,
  WHITE, BLUSH, RED, PAINTED, CRACKED, SHELLS, HOLD, CHEER, SAD, BAKED, DYE_EGGS, eggSprite, handSprite,
  WOMAN, MAN, CHILD, CANDLE, CHURCH, HOUSE, STAND, HANDS, LIT, OUT, CUPPED, JAR, candleAt, easterNight, candlePlan,
  weatherOf, plan, huntMode, dyedBase, paintedBase, cozonacStage, basketBase, fillOf, spotsFor, hiddenFrame, bangRise, henRoom, HEN_LAYS,
} = S.internals;
// The eggs family, loaded with the show (dev/SEASONS.md, "Eggs and the hare").
const E = T.LOADER.helpers.get("eggs");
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
      assert.deepEqual(at(-2), ["paste-ro", "lead", 0], `${y}: Good Friday`);
      assert.deepEqual(at(-1), ["paste-ro", "lead", 1]);
      assert.deepEqual(at(0), ["paste-ro", "day", 0]);
      assert.deepEqual(at(1), ["paste-ro", "day", 1]);
      assert.deepEqual(at(2), ["paste-ro", "day", 2]);
      assert.deepEqual(at(3), ["paste-ro", "after", 0]);
      assert.deepEqual(at(4), ["paste-ro", "after", 1]);
      assert.equal(at(5), null, `${y}: Friday after`);
    }
  });
  test("the brief's examples: Sunday 2 May 2027, Sunday 16 April 2028", () => {
    assert.deepEqual(beat(2027, 4, 30), ["paste-ro", "lead", 0]);
    assert.deepEqual(beat(2027, 5, 2), ["paste-ro", "day", 0]);
    assert.deepEqual(beat(2027, 5, 4), ["paste-ro", "day", 2]);
    assert.deepEqual(beat(2028, 4, 16), ["paste-ro", "day", 0]);
    assert.deepEqual(beat(2028, 4, 20), ["paste-ro", "after", 1]);
  });
  test("countdown and afterglow counters", () => {
    const f = T.resolveDate(T.DAY.num(2027, 4, 30), [S]);
    assert.deepEqual([f.partDays, f.daysToDay], [2, 2]);
    const m = T.resolveDate(T.DAY.num(2027, 5, 3), [S]);
    assert.deepEqual([m.partDays, m.dayIndex], [3, 1]);
    const a = T.resolveDate(T.DAY.num(2027, 5, 6), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("through the card with the others switched off; seasons: { paste-ro: false } turns it off", () => {
    const at = (date, cfg = only("paste-ro")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2027-05-03"), ["paste-ro", "day", 1]);
    assert.deepEqual(at("2027-05-01"), ["paste-ro", "lead", 1]);
    assert.equal(at("2027-05-02", { seasons: { ...only("paste-ro").seasons, "paste-ro": false } }), null);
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
  test("Easter night: the light is carried home in Sunday's small hours, after the midnight service; Saturday evening and the small hours after Good Friday stay quiet", () => {
    for (const rising of [false, null, undefined, true]) {
      const p = c("lead", 1, "night", { rising });
      assert.deepEqual([p.scene, p.characters, p.hen], ["paint", false, false], `Holy Saturday's night, rising ${rising}: before the light is given`);
    }
    const sun = c("day", 0, "night", { rising: true });
    assert.deepEqual([sun.scene, sun.characters], ["candles", true], "Sunday's small hours: the walk home");
    for (const rising of [false, null, undefined]) assert.deepEqual([c("day", 0, "night", { rising }).scene, c("day", 0, "night", { rising }).characters], ["knock", false], `Sunday evening or unknown (rising ${rising}): the lamb asleep, no candles`);
    for (const [part, i] of [["lead", 0], ["lead", 1], ["day", 1], ["day", 2], ["after", 0], ["after", 1]]) for (const rising of [true, false, null]) assert.notEqual(c(part, i, "night", { rising }).scene, "candles", `${part} ${i}`);
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(easterNight({ part: "day", dayIndex: 0, phase, rising: true }), false, phase);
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
  test("the basket fills over Monday and Tuesday and, as the family's hunt fills it, one egg fuller for each found, up to heaped", () => {
    assert.equal(basketBase(1, "morning"), 0);
    assert.ok(basketBase(2, "morning") > basketBase(1, "dusk") - 1);
    for (const ph of PHASES) assert.ok(basketBase(2, ph) >= basketBase(1, ph), ph);
    assert.ok(basketBase(2, "dusk") < E.BASKET_FULL, "still eggs to find on Tuesday evening");
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => fillOf(0, n)), [0, 1, 2, 3, 4]);
    assert.equal(fillOf(4, 20), E.BASKET_FULL);
  });
});

describe("Paște: the hunt follows the daylight and the weather", () => {
  const m = (phase, family = "clear", band = "mild", condition = "sunny") => huntMode({ phase, family, band, condition });
  test("the family's sense of the light: by sight in the morning and afternoon (quick), by the glint at dawn and dusk (slower); in fog by day he comes upon them", () => {
    for (const ph of ["morning", "afternoon"]) assert.deepEqual([m(ph).sense, m(ph).speed], ["sight", 1]);
    for (const ph of ["dawn", "dusk"]) {
      assert.equal(m(ph).sense, "glint");
      assert.ok(m(ph).speed < m("morning").speed);
    }
    assert.deepEqual([m("afternoon", "fog").sense, m("afternoon", "fog").speed < 1], ["near", true]);
    for (const ph of PHASES.slice(0, 4)) for (const family of ["clear", "fog", "rain", "snow"]) assert.equal(m(ph, family).sense, E.eggSense({ phase: ph, family }), `${ph} ${family}: the family's`);
  });
  test("night: asleep; clearly unlike the day", () => {
    assert.deepEqual([m("night").sense, m("night").speed], ["asleep", 0]);
  });
  test("rain: tucked under the bottoms; heat: a rest between finds", () => {
    assert.equal(m("afternoon", "rain").hide, "below");
    assert.equal(m("afternoon", "storm").hide, "below");
    assert.equal(m("night", "rain").hide, "below");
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
  test("spots: the family's (eggSpots), each with its frame and not found; the cards it is told to avoid left free", () => {
    const cards = [k(0, 150), k(1, 320), k(2, 150), k(3, 400)];
    const a = spotsFor(cards, 6, [], (i) => (i < 2 ? RED : -1));
    assert.deepEqual(a.map(({ el, frac, i }) => ({ el, frac, i })), E.eggSpots(cards, 6));
    assert.deepEqual(a.map((s) => [s.frame, s.found]), [[RED, false], [RED, false], [-1, false], [-1, false], [-1, false], [-1, false]]);
    assert.ok(spotsFor(cards, 2, [cards[0].el], () => RED).every((s) => s.el !== cards[0].el), "avoids the cards it is told to");
  });
  test("the fog's \"!\" over the hare: 16 px of rise with room; less on a card just under the strip, never into the keep-clear zone; none with under 8 px", () => {
    const h = 14, line = T.KEEP.y;
    assert.equal(bangRise(line + 200, h), 16);
    for (let top = line; top < line + 60; top++) {
      const up = bangRise(top, h);
      assert.ok(up === 0 || (up >= 8 && up <= 16), `${top}: ${up}`);
      if (up) assert.ok(top - 2 - h - up >= line, `${top}: its top at the peak (${top - 2 - h - up}) under the line (${line})`);
    }
    assert.equal(bangRise(line + 2 + h + 7, h), 0, "7 px of room: no mark");
    assert.equal(bangRise(line + 2 + h + 10, h), 10);
    assert.equal(bangRise(100, h, 50), 16, "the line given");
  });
  test("the hen lays HEN_LAYS (2) eggs at most, never within an egg's width of another egg there on that card", () => {
    assert.equal(HEN_LAYS, 2);
    const a = { id: "a" }, b = { id: "b" }, spots = [{ el: a, cx: 100, frame: WHITE, found: false }, { el: a, cx: 200, frame: RED, found: true }, { el: a, cx: 300, frame: -1, found: false }];
    assert.equal(henRoom(spots, a, 110, 16), false, "by an egg");
    assert.equal(henRoom(spots, a, 84, 16), true, "an egg's width away");
    assert.equal(henRoom(spots, b, 100, 16), true, "another card");
    assert.equal(henRoom(spots, a, 200, 16), true, "a taken one is not there");
    assert.equal(henRoom(spots, a, 300, 16), true, "nor one not there yet");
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
  test("the eggs are the family's: white, blushing, red (red is the tradition), three painted on two colours each; cracked and shells of the red; the red egg in a hand is the small one", () => {
    const f = E.eggFrames(EGG_LOOK);
    assert.equal(f.k, 6);
    assert.deepEqual([f.frames[0][0].length, f.frames[0].length], [6, 7], "6 × 7 art");
    const base = (i) => f.pal[E.EGG_LETTERS[4 * i]];
    assert.deepEqual([WHITE, BLUSH, RED].map(base), ["#f6f6f2", "#f4a49a", "#d63a33"]);
    for (const i of PAINTED) assert.ok(f.frames[i].join("").includes(E.EGG_LETTERS[4 * i + 2]), `painted egg ${i}: a pattern`);
    assert.deepEqual([CRACKED, SHELLS], [E.eggFrame({ k: f.k }, RED, "cracked"), E.eggFrame({ k: f.k }, RED, "shells")]);
    assert.equal(typeof eggSprite, "function", "painted on first use, in play");
    const h = E.eggFrames(HAND_LOOK);
    assert.deepEqual([h.k, h.frames[0][0].length, h.frames[0].length, h.pal[E.EGG_LETTERS[0]]], [1, 4, 5, "#d63a33"], "small and red; cracked is frame 1");
    assert.equal(typeof handSprite, "function");
  });
  test("the hare and his basket are the family's: the plain brown hare, the basket with a red ribbon heaped with red, yellow, blue and blushing eggs", () => {
    const b = E.basketFrames(PE_BASKET);
    assert.equal(b.frames.length, E.BASKET_FULL + 1);
    assert.deepEqual([b.pal.L, b.pal.W, b.pal.R], ["#c99a63", "#8b5a2e", "#d63a33"], "the wicker and the red ribbon");
    assert.deepEqual(E.BASKET_EGGS.flat().map(([x, y]) => b.frames[E.BASKET_FULL][y][x]).map((ch) => b.pal[ch]), PE_BASKET.eggs, "the eggs heaped in it, as before");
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
    assert.ok(FRIENDS.every((f) => count(f, "n") > 40 && has(f, "F")), "the lamb's wool and the family's hare");
    assert.equal(ART.friends.pal.F, E.hareFrames().pal.F);
    assert.deepEqual(FRIENDS[0].map((r) => r.slice(17)).join(""), E.hareFrames().frames[0].join(""), "the hare as the family draws him");
    assert.ok(FRIENDS[4].join("") !== FRIENDS[0].join(""), "a jump frame of their own");
    assert.equal(E.HARE_F.jump, 4);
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
