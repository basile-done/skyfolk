// Paște: the window on the calendar (Orthodox Easter: lead-up Holy Thursday
// to Holy Saturday, the day Sunday–Tuesday, afterglow Wednesday and
// Thursday), the beat each part plays (eggs knocked on all three days, the
// hare's presents on Sunday morning, no egg hunt), who knocks, the weather,
// the counts that build up through a day, the egg spots, the eggs, hare and
// basket taken from the eggs family, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card, only } from "../env.mjs";

const S = T.season("paste-ro");
const {
  ART, EGG_LOOK, HAND_LOOK, PANNIER, PRESENT, LEAF, LAMB, LAMB_SLEEP, HEN, BOY, GIRL, GRAN, ELDER, ELDER_HAND, KID_HAND, POT, COZONAC, BOWL, FRIENDS, PAIRS, ELDER_PAIRS, pairFor, KID_COLOURS,
  WHITE, BLUSH, RED, PAINTED, CRACKED, SHELLS, HOLD, CHEER, SAD, BAKED, DYE_EGGS, eggSprite, handSprite,
  WOMAN, MAN, CHILD, CANDLE, CHURCH, HOUSE, STAND, HANDS, LIT, OUT, CUPPED, JAR, candleAt, easterNight, candlePlan,
  weatherOf, plan, dyedBase, paintedBase, cozonacStage, spotsFor,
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
  test("Holy Thursday, Good Friday and Holy Saturday lead up; Sunday, Monday, Tuesday are the day; Wednesday and Thursday the afterglow (2026–2035)", () => {
    for (const [y, [m, d]] of Object.entries(EASTER)) {
      const at = (k) => { const [yy, mm, dd] = T.DAY.ymd(T.DAY.num(+y, m, d) + k); return beat(yy, mm, dd); };
      assert.equal(T.DAY.weekday(T.DAY.num(+y, m, d)), 0, `${y}: a Sunday`);
      assert.equal(at(-4), null, `${y}: Wednesday before`);
      assert.deepEqual(at(-3), ["paste-ro", "lead", 0], `${y}: Holy Thursday`);
      assert.deepEqual(at(-2), ["paste-ro", "lead", 1], `${y}: Good Friday`);
      assert.deepEqual(at(-1), ["paste-ro", "lead", 2]);
      assert.deepEqual(at(0), ["paste-ro", "day", 0]);
      assert.deepEqual(at(1), ["paste-ro", "day", 1]);
      assert.deepEqual(at(2), ["paste-ro", "day", 2]);
      assert.deepEqual(at(3), ["paste-ro", "after", 0]);
      assert.deepEqual(at(4), ["paste-ro", "after", 1]);
      assert.equal(at(5), null, `${y}: Friday after`);
    }
  });
  test("the brief's examples: Sunday 2 May 2027, Sunday 16 April 2028", () => {
    assert.deepEqual(beat(2027, 4, 29), ["paste-ro", "lead", 0]);
    assert.deepEqual(beat(2027, 5, 2), ["paste-ro", "day", 0]);
    assert.deepEqual(beat(2027, 5, 4), ["paste-ro", "day", 2]);
    assert.deepEqual(beat(2028, 4, 16), ["paste-ro", "day", 0]);
    assert.deepEqual(beat(2028, 4, 20), ["paste-ro", "after", 1]);
  });
  test("countdown and afterglow counters", () => {
    const f = T.resolveDate(T.DAY.num(2027, 4, 29), [S]);
    assert.deepEqual([f.partDays, f.daysToDay], [3, 3]);
    const m = T.resolveDate(T.DAY.num(2027, 5, 3), [S]);
    assert.deepEqual([m.partDays, m.dayIndex], [3, 1]);
    const a = T.resolveDate(T.DAY.num(2027, 5, 6), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("through the card with the others switched off; seasons: { paste-ro: false } turns it off", () => {
    const at = (date, cfg = only("paste-ro")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2027-05-03"), ["paste-ro", "day", 1]);
    assert.deepEqual(at("2027-05-01"), ["paste-ro", "lead", 2]);
    assert.equal(at("2027-05-02", { seasons: { ...only("paste-ro").seasons, "paste-ro": false } }), null);
  });
  test("with the other Romanian shows the overlap rule decides: Holy Thursday and Good Friday yield only to another show's main day and to Armindeni, whose eve is nearer its day; no other show's day is hidden", () => {
    const RO = T.SEASONS.filter((x) => x.date && (x.cultures || []).includes("romania")), rest = RO.filter((x) => x !== S);
    const ids = (n, list) => T.resolveAll(n, list).map((b) => `${b.id}:${b.part}`);
    for (let y = 2026; y <= 2045; y++) {
      const e = T.CALENDAR.orthodoxEaster(y);
      for (const k of [-3, -2, -1]) {
        const now = ids(e + k, RO), had = ids(e + k, rest);
        if (had.some((x) => /:day$/.test(x))) assert.deepEqual(now, had, `${y} ${k}: another's main day keeps its date`);
        else if (!now.includes("paste-ro:lead")) assert.deepEqual(now, ["armindeni-ro:lead"], `${y} ${k}`);
      }
      for (const k of [0, 1, 2]) assert.ok(ids(e + k, RO).includes("paste-ro:day"), `${y} ${k}: Easter plays`);
    }
    const e27 = T.CALENDAR.orthodoxEaster(2027);
    assert.deepEqual([-3, -2, -1].map((k) => ids(e27 + k, RO)), [["pesah-ro:day"], ["armindeni-ro:lead"], ["armindeni-ro:day", "maiblasen-ro:day", "unu-mai-ro:day"]], "2027: Thursday 29 April is the last day of Pesah, then Armindeni, sharing 1 May with Maiblasen and 1 Mai");
  });
  test("snow caps in a late snow (an April season that asks for them)", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "rain" }), false);
  });
});

describe("Paște: the beat per part", () => {
  const c = (part, dayIndex, phase = "afternoon", o = {}) => plan({ part, dayIndex, partDays: part === "after" ? 2 : 3, phase, family: "clear", band: "mild", condition: "sunny", ...o });
  test("Holy Thursday: the dyeing; Good Friday: only the quiet rising of the cozonac; never a character, in any weather or light", () => {
    for (const [i, scene] of [[0, "dye"], [1, "rise"]]) for (const phase of PHASES) for (const family of ["clear", "rain", "snow", "fog"]) {
      const p = c("lead", i, phase, { family });
      assert.deepEqual([p.scene, p.characters], [scene, false], `${phase} ${family}`);
      assert.deepEqual([p.hen, p.lamb, p.presents], [undefined, undefined, undefined]);
    }
  });
  test("Holy Saturday: painting (the grandmother and the child), the hen wanders except at night and in the rain", () => {
    assert.deepEqual([c("lead", 2).scene, c("lead", 2).characters, c("lead", 2).hen], ["paint", true, true]);
    assert.equal(c("lead", 2, "afternoon", { family: "rain" }).hen, false);
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(c("lead", 2, phase).scene, "paint", phase);
  });
  test("Easter night: the light is carried home in Sunday's small hours, after the midnight service; Saturday evening stays quiet", () => {
    for (const rising of [false, null, undefined, true]) {
      const p = c("lead", 2, "night", { rising });
      assert.deepEqual([p.scene, p.characters, p.hen], ["paint", false, false], `Holy Saturday's night, rising ${rising}: before the light is given`);
    }
    const sun = c("day", 0, "night", { rising: true });
    assert.deepEqual([sun.scene, sun.characters], ["candles", true], "Sunday's small hours: the walk home");
    for (const rising of [false, null, undefined]) assert.deepEqual([c("day", 0, "night", { rising }).scene, c("day", 0, "night", { rising }).characters], ["knock", false], `Sunday evening or unknown (rising ${rising}): the lamb asleep, no candles`);
    for (const [part, i] of [["lead", 0], ["lead", 1], ["lead", 2], ["day", 1], ["day", 2], ["after", 0], ["after", 1]]) for (const rising of [true, false, null]) assert.notEqual(c(part, i, "night", { rising }).scene, "candles", `${part} ${i}`);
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
  test("Sunday, Monday and Tuesday: egg knocking is the heart in every light of day and every weather; at night only the table and the lamb asleep", () => {
    for (const i of [0, 1, 2]) {
      for (const phase of PHASES.slice(0, 4)) for (const family of ["clear", "rain", "snow", "fog", "storm"]) {
        const p = c("day", i, phase, { family });
        assert.deepEqual([p.scene, p.characters, p.lamb, p.hen], ["knock", true, true, i > 0 && family !== "rain" && family !== "storm"], `${i} ${phase} ${family}`);
      }
      assert.deepEqual([c("day", i, "night").scene, c("day", i, "night").characters, c("day", i, "night").hen], ["knock", false, false]);
    }
  });
  test("the hare's presents: set down on Sunday at dawn, there in the morning, at no other time", () => {
    for (const [part, n] of [["lead", 3], ["day", 3], ["after", 2]]) for (let i = 0; i < n; i++) for (const phase of PHASES) {
      const want = part === "day" && i === 0 ? { dawn: "leave", morning: "there" }[phase] || null : null;
      assert.equal(c(part, i, phase).presents || null, want, `${part} ${i} ${phase}`);
    }
  });
  test("nobody hides eggs or hunts for them, on any day, in any light or weather; the about file tells of no hunt", () => {
    for (const [part, n] of [["lead", 3], ["day", 3], ["after", 2]]) for (let i = 0; i < n; i++) for (const phase of PHASES) for (const family of ["clear", "rain", "fog", "snow"]) assert.ok(!/hunt|hid/.test(c(part, i, phase, { family }).scene), `${part} ${i} ${phase}`);
    const src = readFileSync(new URL("../../../src/seasons/paste-ro.js", import.meta.url), "utf8");
    assert.ok(!/eggHunt|hidden: true|below: true/.test(src), "no hunt, no egg tucked away");
    const about = readFileSync(new URL("../../../src/about/paste-ro.json", import.meta.url), "utf8");
    assert.ok(!/hunt|hidden|1590|German/i.test(about));
  });
  test("who knocks: children on Sunday; the grandmother, striking first, with a child on Monday; both in turn on Tuesday", () => {
    const seqs = [1, 2, 3, 4, 5, 6, 7, 8], elder = (i) => seqs.map((q) => pairFor(i, q)[0] === "elder");
    assert.ok(elder(0).every((x) => !x) && elder(1).every((x) => x));
    assert.deepEqual(elder(2), [true, false, true, false, true, false, true, false]);
    for (const i of [0, 1, 2]) for (const q of seqs) { const [a, b] = pairFor(i, q); assert.ok(a !== b && b !== "elder" && ART[a] && ART[b], `${i} ${q}`); }
    for (const i of [0, 1, 2]) assert.ok(new Set(seqs.map((q) => pairFor(i, q).join())).size >= 4, "they change");
    assert.equal(ELDER_PAIRS.length, PAIRS.length);
  });
  test("afterglow: the nap on Wednesday; on Thursday the farewell (still the nap at night); the lamb only by day", () => {
    assert.deepEqual([c("after", 0).scene, c("after", 0).lamb, c("after", 0).last], ["nap", true, false]);
    assert.deepEqual([c("after", 1).scene, c("after", 1).last], ["farewell", true]);
    assert.deepEqual([c("after", 1, "night").scene, c("after", 1, "night").lamb], ["nap", false]);
  });
  test("Holy Thursday: more eggs red as the day goes on, all six by night", () => {
    const v = PHASES.slice(0, 4).map((p) => dyedBase(p));
    assert.deepEqual([...v].sort((a, b) => a - b), v);
    assert.equal(dyedBase("dawn"), 0);
    assert.ok(dyedBase("dusk") < DYE_EGGS);
    for (const rising of [false, null]) assert.equal(dyedBase("night", rising), DYE_EGGS);
    assert.equal(dyedBase("night", true), 0, "the small hours: before the work starts");
  });
  test("Saturday: more eggs painted through the day; Good Friday: the cozonac rises one stage a sequence, baked by the evening, dough in the small hours", () => {
    const v = PHASES.map((p) => paintedBase(p));
    assert.deepEqual([...v].sort((a, b) => a - b), v);
    for (const rising of [false, null]) assert.equal(paintedBase("night", rising), DYE_EGGS);
    assert.equal(paintedBase("night", true), 0, "the small hours: before the work starts");
    assert.deepEqual([1, 2, 3, 4, 5].map((s) => cozonacStage("morning", s)), [0, 1, 2, 3, 3]);
    assert.equal(cozonacStage("afternoon", 1), 1);
    for (const rising of [false, null]) assert.equal(cozonacStage("night", 1, rising), BAKED);
    assert.deepEqual([cozonacStage("night", 1, true), cozonacStage("night", 5, true)], [0, 0]);
  });
});

describe("Paște: the weather", () => {
  test("weather flags: wind only in windy conditions and never in the rain; wet; hot; night", () => {
    const w = (family, band, condition, phase = "afternoon") => weatherOf({ family, band, condition, phase });
    assert.equal(w("partly", "mild", "windy").wind, true);
    assert.equal(w("partly", "mild", "windy-variant").wind, true);
    assert.equal(w("partly", "mild", "partlycloudy").wind, false);
    assert.equal(w("rain", "mild", "windy").wind, false);
    assert.deepEqual([w("storm", "mild", "lightning").wet, w("clear", "hot", "sunny").hot, w("clear", "mild", "sunny", "night").night], [true, true, true]);
  });
});

describe("Paște: egg spots", () => {
  const k = (i, width, left = i * 160, top = 120) => ({ el: { id: i }, width, left, top });
  test("spots: the family's (eggSpots), each with its frame and not found; the cards it is told to avoid left free", () => {
    const cards = [k(0, 150), k(1, 320), k(2, 150), k(3, 400)];
    const a = spotsFor(cards, 6, [], (i) => (i < 2 ? RED : -1));
    assert.deepEqual(a.map(({ el, frac, i }) => ({ el, frac, i })), E.eggSpots(cards, 6));
    assert.deepEqual(a.map((s) => [s.frame, s.found]), [[RED, false], [RED, false], [-1, false], [-1, false], [-1, false], [-1, false]]);
    assert.ok(spotsFor(cards, 2, [cards[0].el], () => RED).every((s) => s.el !== cards[0].el), "avoids the cards it is told to");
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
  test("the basket on the hare's back is the family's with a red ribbon, one more present in it per frame; the presents are boxes with a bow, no eggs", () => {
    const b = E.basketFrames();
    assert.deepEqual(PANNIER.frames[0], b.frames[0], "empty: the family's basket");
    assert.deepEqual([PANNIER.frames.length, PANNIER.wind.length], [PRESENT.length + 1, PRESENT.length + 1]);
    for (let i = 1; i < PANNIER.frames.length; i++) assert.notDeepEqual(PANNIER.frames[i], PANNIER.frames[i - 1], `${i} presents`);
    assert.notDeepEqual(PANNIER.wind[0], PANNIER.frames[0], "the ribbon streams");
    assert.equal(PRESENT.length, 3);
    assert.deepEqual(size(PRESENT), [8, 7]);
    assert.equal(new Set(PRESENT.map((f) => f.join())).size, 3);
    assert.equal(LEAF[5][6], "k", "the burdock leaf's stem in column 6");
  });
  test("the grandmother knocking: the size of the grandmother, her egg as high as a child's, so the two meet", () => {
    assert.equal(ELDER.length, 3);
    assert.deepEqual(size(ELDER), size(GRAN));
    const up = (rows, y) => (rows + 2) * 2 - y; // px over the foot, on the outlined grid
    assert.equal(up(ELDER[HOLD].length, ELDER_HAND[HOLD][1]), up(BOY[HOLD].length, KID_HAND[HOLD][1]));
    assert.equal(ELDER[HOLD][11].slice(10), "ss", "the hand");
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
