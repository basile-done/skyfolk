// Florii: the window on the calendar (Orthodox Palm Sunday, lead-up Friday
// and Saturday, afterglow Monday and Tuesday of Holy Week), the beat each
// part plays (the afterglow stays quiet), what the weather and the daylight
// change, and the sprite rules (the grandmother and the child, the willow,
// the twigs budding, the bundles, the small things).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card, only } from "../env.mjs";

const S = T.season("florii-ro");
const {
  ART, FL_PAL, FL_PAL2, CHURCH_PAL, SHELF_PAL, CHURCH, BELL, BELL_AT, PICTURE, SHELF, GRAN_STAND, KID, KID_GIVE, PAIR, CARRY, VIOLET, TWIGS, TWIG_FULL, BUNDLE, DRY, BEADED, SNOWY, WILLOW, WILLOW_TIPS,
  BEE, SW_UP, SW_DOWN, SWALLOWS, SHELF_SHARE_W, shelfCard, TUCKS_PER_PASS, MAX_BUNDLES, weatherOf, twigStages, bundleLook, plan, tuckEnd, restingSpots,
} = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const size = (frames) => [frames[0][0].length, frames[0].length];
const ink = (f) => f.join("").replace(/\./g, "").length;
const count = (f, ch) => f.join("").split(ch).length - 1;
const has = (f, ch) => f.join("").includes(ch);
// Orthodox Palm Sundays (Orthodox Easter − 7), from the published Easter dates.
const PALM = { 2026: [4, 5], 2027: [4, 25], 2028: [4, 9], 2029: [4, 1], 2030: [4, 21], 2031: [4, 6], 2032: [4, 25], 2033: [4, 17], 2034: [4, 2], 2035: [4, 22] };

describe("Florii on the calendar", () => {
  test("Palm Sunday = Orthodox Easter − 7: 5 Apr 2026, 25 Apr 2027, 9 Apr 2028 … always a Sunday", () => {
    for (const [y, [m, d]] of Object.entries(PALM)) {
      const n = T.DAY.num(+y, m, d);
      assert.deepEqual(beat(+y, m, d), ["florii-ro", "day", 0], `${y}-${m}-${d}`);
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
      assert.equal(n, T.CALENDAR.orthodoxEaster(+y) - 7);
    }
  });
  test("lead-up Friday and Saturday (Sâmbăta lui Lazăr), afterglow Monday and Tuesday, nothing either side", () => {
    for (const [y, [m, d]] of Object.entries(PALM)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.part, b.dayIndex]; };
      assert.equal(at(-3), null, `${y}: Thursday`);
      assert.deepEqual(at(-2), ["lead", 0]);
      assert.deepEqual(at(-1), ["lead", 1]);
      assert.deepEqual(at(1), ["after", 0]);
      assert.deepEqual(at(2), ["after", 1]);
      assert.equal(at(3), null, `${y}: Wednesday`);
    }
  });
  test("countdown and afterglow counters", () => {
    const b = T.resolveDate(T.DAY.num(2027, 4, 24), [S]);
    assert.deepEqual([b.part, b.partDays, b.daysToDay], ["lead", 2, 1]);
    const a = T.resolveDate(T.DAY.num(2027, 4, 27), [S]);
    assert.deepEqual([a.part, a.partDays, a.daysFromDay], ["after", 2, 2]);
  });
  test("through the card with the others switched off; seasons: { florii-ro: false } turns it off", () => {
    const at = (date, cfg = only("florii-ro")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-04-25"), ["florii-ro", "day"]);
    assert.deepEqual(at("2027-04-23"), ["florii-ro", "lead"]);
    assert.deepEqual(at("2027-04-26"), ["florii-ro", "after"]);
    assert.equal(at("2027-04-25", { seasons: { ...only("florii-ro").seasons, "florii-ro": false } }), null);
  });
  test("snow caps while it snows (late April snow happens), never otherwise", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "rain" }), false);
    assert.equal(S.caps({ family: "clear" }), false);
  });
});

describe("Florii: the beat per part", () => {
  const c = (part, o = {}) => plan({ part, phase: "afternoon", family: "clear", band: "mild", condition: "sunny", dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });
  test("lead-up: gathering at the willow by day, not at night; the twigs bud on Friday and are fat with catkins on Saturday", () => {
    assert.deepEqual([c("lead").scene, c("lead").gather], ["gather", true]);
    assert.equal(c("lead", { phase: "night" }).gather, false);
    const fri = twigStages(0), sat = twigStages(1);
    assert.ok(Math.max(...fri.start) <= 1 && fri.max <= 1, "Friday: bare buds, the first silver at most");
    assert.equal(sat.max, TWIG_FULL);
    assert.ok(sat.start.length > fri.start.length, "more twigs on Saturday");
    assert.ok(Math.min(...sat.start) >= fri.max, "Saturday starts where Friday could end");
  });
  test("lead-up: bees and a butterfly only on Saturday (open catkins), in fair mild weather", () => {
    assert.equal(c("lead", { dayIndex: 0 }).bees, false);
    assert.equal(c("lead", { dayIndex: 1 }).bees, true);
    assert.equal(c("lead", { dayIndex: 1 }).butterfly, true);
    assert.equal(c("lead", { dayIndex: 1, band: "cold" }).bees, false);
  });
  test("the day: the child tucks bundles (a few per walk), the name-day greeting by daylight, swallows, bees in the sun", () => {
    const d = c("day");
    assert.deepEqual([d.scene, d.greet, d.swallows, d.bees, d.shelf], ["tuck", true, true, true, true]);
    assert.equal(c("day", { phase: "dawn" }).shelf, false, "before church the shelf is not shown yet");
    assert.equal(c("day", { phase: "night" }).greet, false);
    assert.ok(TUCKS_PER_PASS >= 1 && TUCKS_PER_PASS <= 3 && MAX_BUNDLES >= 4);
    assert.equal(tuckEnd(1), 1);
    assert.equal(tuckEnd(-1), -1);
  });
  test("the morning of the day: to church and home again (the bell, the families with the branches, the bundle put up at home); in every weather", () => {
    for (const [family, condition] of [["clear", "sunny"], ["rain", "rainy"], ["snow", "snowy"], ["fog", "fog"], ["partly", "windy"], ["storm", "lightning-rainy"]]) {
      const m = c("day", { phase: "morning", family, condition });
      assert.deepEqual([m.scene, m.shelf], ["church", true], condition);
      assert.equal("greet" in m, false, "the greeting is for later in the day");
    }
    for (const phase of ["dawn", "afternoon", "dusk", "night"]) assert.equal(c("day", { phase }).scene, "tuck", phase);
    for (const part of ["lead", "after"]) assert.notEqual(c(part, { phase: "morning" }).scene, "church", part);
  });
  test("afterglow (Holy Week): quiet, only the bundles: no characters, bees, swallows, butterflies or fluff in any weather", () => {
    for (const [family, condition, phase] of [["clear", "sunny", "afternoon"], ["partly", "windy", "morning"], ["rain", "rainy", "morning"], ["snow", "snowy", "dusk"], ["clear", "clear-night", "night"]]) {
      const a = c("after", { family, condition, phase });
      assert.equal(a.scene, "rest");
      assert.deepEqual([a.bees, a.butterfly, a.swallows, a.fluff], [false, false, false, false], condition);
      assert.equal("gather" in a || "greet" in a, false);
    }
    assert.equal(c("after", { family: "partly", condition: "windy" }).sway, true, "the catkins sway in the wind");
    assert.equal(c("after").sway, false);
    assert.equal(c("after").shelf, true, "the bundle stays put up at home");
  });
  test("afterglow bundles: spread over the upper cards, alternating ends, at most MAX_BUNDLES", () => {
    const cards = Array.from({ length: 12 }, (_, i) => ({ el: { i }, left: (i % 4) * 300, top: 120 + Math.floor(i / 4) * 150, width: 280 }));
    const s = restingSpots(cards);
    assert.equal(s.length, MAX_BUNDLES);
    assert.equal(new Set(s.map((x) => x.el)).size, s.length);
    assert.deepEqual(s.slice(0, 4).map((x) => x.end), [-1, 1, -1, 1]);
    assert.ok(new Set(s.map((x) => cards.find((k) => k.el === x.el).top)).size >= 2, "not all in one row");
    assert.equal(restingSpots(cards.slice(0, 2)).length, 2);
  });
  test("the shelf's card is never the first upper card, where the day's first bundle goes, unless that card is wide enough for both (the same choice morning and afternoon)", () => {
    const cards = [100, 100, 100].map((width, i) => ({ el: { i }, left: i * 120, top: 120, width }));
    assert.equal(shelfCard(cards), cards[1], "the next upper card");
    assert.equal(shelfCard(cards, [cards[1].el]), cards[2], "and not one it is told to avoid (the church's)");
    assert.equal(shelfCard(cards.slice(0, 1)), null, "a narrow first card alone: no shelf");
    const wide = [{ el: {}, left: 0, top: 120, width: SHELF_SHARE_W }];
    assert.equal(shelfCard(wide), wide[0], "a wide first card holds both");
  });
});

describe("Florii: weather and daylight", () => {
  const w = (family, band, phase, condition = "x") => weatherOf({ family, band, phase, condition });
  test("rain: beads on the catkins; snow: a pinch of snow; otherwise dry", () => {
    assert.equal(bundleLook(w("rain", "cool", "morning")), BEADED);
    assert.equal(bundleLook(w("storm", "cool", "morning")), BEADED);
    assert.equal(bundleLook(w("snow", "cold", "morning")), SNOWY);
    assert.equal(bundleLook(w("clear", "mild", "morning")), DRY);
  });
  test("wind: catkin fluff (windy conditions only, not in the rain)", () => {
    assert.equal(w("partly", "mild", "afternoon", "windy").wind, true);
    assert.equal(w("partly", "mild", "afternoon", "windy-variant").wind, true);
    assert.equal(w("partly", "mild", "afternoon", "partlycloudy").wind, false);
    assert.equal(w("rain", "mild", "afternoon", "windy").wind, false);
  });
  test("bees and the butterfly: sunny or bright, mild or warmer, by day", () => {
    assert.equal(w("clear", "mild", "afternoon").bees, true);
    assert.equal(w("partly", "warm", "morning").bees, true);
    assert.equal(w("cloudy", "mild", "afternoon").bees, false);
    assert.equal(w("clear", "cool", "afternoon").bees, false);
    assert.equal(w("clear", "mild", "night").bees, false);
    assert.equal(w("clear", "mild", "dawn").butterfly, false);
  });
  test("swallows: not at night, not in rain, snow or fog; breath in the frost", () => {
    assert.equal(w("partly", "cool", "morning").swallows, true);
    for (const [f, p] of [["clear", "night"], ["rain", "morning"], ["snow", "morning"], ["fog", "morning"]]) assert.equal(w(f, "cool", p).swallows, false, `${f} ${p}`);
    assert.equal(w("clear", "freezing", "morning").breath, true);
    assert.equal(w("clear", "cold", "morning").breath, false);
  });
});

describe("Florii: sprites", () => {
  test("the grandmother: 13 × 18, a dark kerchief, cardigan, long skirt with an embroidered hem; she holds the violet only once given", () => {
    assert.equal(GRAN_STAND.length, 3);
    assert.deepEqual(size(GRAN_STAND), [13, 18]);
    assert.ok(GRAN_STAND[0].slice(0, 3).every((r) => /^[.h]+$/.test(r)), "the kerchief on top");
    assert.ok(has(GRAN_STAND[0], "m") && has(GRAN_STAND[0], "f") && GRAN_STAND[0][15].includes("r"));
    assert.ok(GRAN_STAND.every((f) => !has(f, "q")), "the violet she holds is drawn on top (data-look=\"violet\"), not in her frames");
  });
  test("the child: 6 frames (walk, jump, slip) of 11 × 14, shorter than the grandmother; gives a violet in the last greeting frame", () => {
    assert.equal(KID.length, 6);
    assert.deepEqual(size(KID), [11, 14]);
    assert.equal(KID_GIVE.length, 5);
    assert.ok(KID_GIVE.every((f) => !has(f, "q")), "the violet held out is drawn on top, not in the frames");
    assert.notDeepEqual(KID_GIVE[4], KID[1], "the arm held out");
    assert.ok(KID.every((f) => has(f, "e") && has(f, "l")), "green coat, brown hair");
  });
  test("the two hand in hand: 6 frames of 23 × 18 with the hands joined while walking", () => {
    assert.equal(PAIR.length, 6);
    assert.deepEqual(size(PAIR), [23, 18]);
    for (const f of PAIR.slice(0, 4)) assert.deepEqual([f[11][11], f[12][12]], ["s", "s"]);
    assert.ok(PAIR.every((f) => has(f, "h") && has(f, "e")));
  });
  test("snow overlays sit on the outlined grids", () => {
    for (const [base, ov] of [[KID, ART.kidSnow], [PAIR, ART.pairSnow]]) {
      assert.deepEqual(size(ov.frames), [base[0][0].length + 2, base[0].length + 2]);
      assert.equal(ov.frames.length, base.length);
      assert.equal(ov.ring, false);
    }
  });
  test("the twigs bud in four stages: red-brown buds, then more and more silver catkin", () => {
    assert.equal(TWIGS.length, 4);
    assert.deepEqual(size(TWIGS), [10, 15]);
    assert.ok(!has(TWIGS[0], "c") && has(TWIGS[0], "x") && has(TWIGS[0], "t"), "bare: buds only");
    for (let s = 1; s < 4; s++) assert.ok(count(TWIGS[s], "c") + count(TWIGS[s], "n") + count(TWIGS[s], "z") > count(TWIGS[s - 1], "c") + count(TWIGS[s - 1], "n") + count(TWIGS[s - 1], "z"), `stage ${s} fatter`);
    assert.ok(has(TWIGS[TWIG_FULL], "n"), "fluffy highlights when full");
  });
  test("the bundle: silver catkins tied with a red thread; rain beads only when wet, a pinch of snow only when snowy", () => {
    assert.equal(BUNDLE.length, 3);
    assert.deepEqual(size(BUNDLE), [12, 16]);
    for (const f of BUNDLE) assert.ok(has(f, "r") && has(f, "c") && has(f, "t"));
    assert.ok(!has(BUNDLE[DRY], "v") && has(BUNDLE[BEADED], "v"));
    assert.ok(count(BUNDLE[SNOWY], "n") > count(BUNDLE[DRY], "n"));
  });
  test("the willow: a leaning trunk and strands with catkins; strand tips low enough to reach; carried bundles grow", () => {
    assert.deepEqual(size([WILLOW]), [40, 60]);
    assert.ok(has(WILLOW, "a") && has(WILLOW, "i") && has(WILLOW, "c"));
    assert.ok(WILLOW[59].includes("a"), "the trunk reaches the bottom edge");
    assert.ok(WILLOW_TIPS.some(([x, y]) => x >= 24 && y >= 32), "a tip over the gathering spot");
    assert.equal(CARRY.length, 3);
    for (let i = 1; i < 3; i++) assert.ok(ink(CARRY[i]) > ink(CARRY[i - 1]));
  });
  test("small things: a violet, a bee, three swallows; only palette colours of the season (and the few added for the second family, the church and the shelf)", () => {
    assert.ok(has([VIOLET[0], VIOLET[1]], "q") && has(VIOLET, "y"));
    assert.equal(BEE.length, 2);
    assert.equal(SWALLOWS.length, 2);
    assert.deepEqual(size(SWALLOWS), [62, 25]);
    assert.ok(SWALLOWS.every((f) => has(f, "R") && has(f, "w")), "rust throats, pale bellies");
    for (const d of Object.values(ART)) if (d.pal) assert.ok([FL_PAL, FL_PAL2, CHURCH_PAL, SHELF_PAL].includes(d.pal));
    for (const pal of [CHURCH_PAL, SHELF_PAL]) for (const [k, v] of Object.entries(FL_PAL)) assert.equal(pal[k], v, `${k}: the season's colours kept`);
    assert.deepEqual(Object.keys(FL_PAL2).filter((k) => FL_PAL2[k] !== FL_PAL[k]).sort(), ["e", "f", "h", "m"], "the second family: other clothes only");
  });
  test("the headline small things read at phone width: a violet of five petals round a yellow eye, a striped bee with wings, swallows with swept wings and a forked tail", () => {
    assert.deepEqual(size([VIOLET]), [5, 7]);
    assert.ok(count(VIOLET.slice(0, 4), "q") + count(VIOLET.slice(0, 4), "Q") >= 12 && count(VIOLET, "y") === 1, "petals round the eye");
    assert.ok(VIOLET.slice(4).every((r) => /^[.e]+$/.test(r)), "a stem under it");
    for (const f of BEE) {
      assert.deepEqual(size([f]), [9, 7]);
      const body = f.slice(3, 6);
      assert.ok(body.every((r) => r.includes("y") && r.includes("k")) && has(f, "g") && has(f, "n"), "stripes, wings, an eye");
    }
    // Each swallow 20 × 13 (was 12 × 8): a wing four rows above or below the body, a tail of two streamers.
    for (const f of SWALLOWS) {
      assert.ok(count(f, "u") >= 3 * 11 && count(f, "R") >= 3 * 3 && count(f, "w") >= 20, "three birds: blue backs, rust throats, white bellies");
    }
    const first = (r) => r.search(/[^.]/), last = (r) => r.length - 1 - [...r].reverse().join("").search(/[^.]/);
    for (const [name, f, wing, clear] of [["up", SW_UP, [0, 1, 2, 3], [10, 11, 12]], ["down", SW_DOWN, [9, 10, 11, 12], [0, 1, 2]]]) {
      assert.deepEqual(size([f]), [20, 13], name);
      // The forked tail: a streamer tip at the left edge above and below the body, the notch open between them.
      assert.ok(f[3][0] !== "." && f[9][0] !== ".", `${name}: two streamer tips`);
      assert.ok([4, 5, 6, 7, 8].every((y) => f[y][0] === ".") && /^\.{4}/.test(f[6]), `${name}: the fork open between them`);
      // The wing: four rows from the shoulder (x ≥ 10) out to a tip swept back to the tail (x ≤ 3), nothing on the other side.
      const tip = name === "up" ? f[0] : f[12], root = name === "up" ? f[3] : f[9];
      assert.ok(wing.every((y) => /u/.test(f[y])), `${name}: the wing on rows ${wing}`);
      assert.ok(first(tip) <= 3 && last(root) >= 12 && first(root.replace(/^u/, ".")) >= 8, `${name}: a wingspan from the shoulder back to the tip`);
      assert.ok(clear.every((y) => f[y] === ".".repeat(20)), `${name}: no wing on the other side`);
      // The body: a blue back, a white belly, a rust throat, the beak at the front.
      assert.ok(/u/.test(f[5]) && /w/.test(f[7]) && /R/.test(f[6]) && f[6][18] === "k", `${name}: back, belly, throat, beak`);
    }
  });
  test("the church far off: a plain outline (walls, roof, openings) with a small plain cross on its tower and the bell in an open belfry", () => {
    assert.deepEqual(size([CHURCH]), [19, 23]);
    assert.ok(/^[.UVKC]+$/.test(CHURCH.join("")), "an outline only");
    assert.equal(count(CHURCH, "C"), 5, "a small plain cross");
    assert.ok(CHURCH.slice(0, 3).join("").replace(/\./g, "").split("").every((c) => c === "C"), "on top of the tower only");
    const [bx, by] = BELL_AT.map((v) => v / 2 - 1); // the belfry opening on the art grid
    for (let y = by; y < by + 3; y++) for (let x = bx; x < bx + 3; x++) assert.equal(CHURCH[y][x], "K", `the belfry is open at ${x},${y}`);
    assert.deepEqual(size([BELL]), [3, 3]);
    assert.equal(ART.bell.ring, false);
  });
  test("at home: the shelf with a gold-framed picture too small to read; the bundle put up behind it (dry, rain beads, snow)", () => {
    assert.equal(SHELF.length, 4);
    assert.deepEqual(size(SHELF), [16, 20]);
    assert.deepEqual(size([PICTURE]), [6, 7]);
    assert.ok(!has(SHELF[0], "c") && SHELF.slice(1).every((f) => has(f, "c") && has(f, "t")), "bare, then the catkins behind the frame");
    for (const f of SHELF) assert.equal(f.slice(8, 15).map((r) => r.slice(5, 11)).join(), PICTURE.join(), "the picture stays in front");
    assert.ok(has(SHELF[2], "v") && has(SHELF[3], "n"));
  });
  test("the only cross is the small plain one on the church's tower: nothing else is cross-shaped", () => {
    // A plus-shaped run of 3 × 3 in one colour would read as a cross on these tiny sprites.
    for (const [name, d] of Object.entries(ART)) for (const f of name === "church" ? [] : d.frames) {
      for (let y = 1; y < f.length - 2; y++) for (let x = 1; x < f[0].length - 1; x++) {
        const ch = f[y][x];
        if (ch === "." || ch === "n" || ch === "c") continue;
        const plus = f[y - 1][x] === ch && f[y + 1][x] === ch && f[y + 2] && f[y + 2][x] === ch && f[y][x - 1] === ch && f[y][x + 1] === ch
          && f[y - 1][x - 1] !== ch && f[y - 1][x + 1] !== ch && f[y + 1][x - 1] !== ch && f[y + 1][x + 1] !== ch && f[y + 2][x - 1] !== ch && f[y + 2][x + 1] !== ch;
        assert.ok(!plus, `${name}: a cross-like shape at ${x},${y}`);
      }
    }
  });
});

test("draws on the core's grid (grid, px, hl, line, out), with no grid of its own", () => {
  const src = readFileSync(new URL("../../../src/seasons/florii-ro.js", import.meta.url), "utf8");
  assert.doesNotMatch(src, /\b(function|const|let)\s+(grid|put|rowsOf)\b/);
  assert.doesNotMatch(src, /\bg\.(set|row|line|rows)\(/);
});
