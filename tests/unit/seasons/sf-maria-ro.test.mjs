// Sfânta Maria and Ziua Marinei (15 August): the five-day window on the
// calendar, the story's choices per part and weather (pilgrims, the monastery
// and its candles, sailors, the ship), the card picks, and the sprite rules
// (sizes, frames, no crosses but the plain one on the monastery, no image on it).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("sf-maria-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Sfânta Maria on the calendar: lead-up 13–14 Aug, the day 15 Aug, afterglow 16–17 Aug", () => {
  test("every date from 11 to 19 Aug", () => {
    assert.equal(beat(2026, 8, 12), null);
    assert.deepEqual(beat(2026, 8, 13), ["sf-maria-ro", "lead", 0]);
    assert.deepEqual(beat(2026, 8, 14), ["sf-maria-ro", "lead", 1]);
    assert.deepEqual(beat(2026, 8, 15), ["sf-maria-ro", "day", 0]);
    assert.deepEqual(beat(2026, 8, 16), ["sf-maria-ro", "after", 0]);
    assert.deepEqual(beat(2026, 8, 17), ["sf-maria-ro", "after", 1]);
    assert.equal(beat(2026, 8, 18), null);
    assert.equal(beat(2026, 8, 11), null);
  });
  test("every year 2026–2040: the day is 15 Aug", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.deepEqual(beat(y, 8, 15), ["sf-maria-ro", "day", 0], `${y}`);
      assert.equal(beat(y, 8, 18), null);
    }
  });
  test("the countdown and the count from the day", () => {
    const l = T.resolveDate(T.DAY.num(2026, 8, 13), [S]), a = T.resolveDate(T.DAY.num(2026, 8, 17), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [2, 2]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("seasonal_preview picks each beat; snow caps whenever it snows (southern winter)", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-03-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("sf-maria-ro:lead:1"), ["lead", 1]);
    assert.deepEqual(pick("sf-maria-ro:after:1"), ["after", 1]);
    assert.deepEqual(pick("sf-maria-ro"), ["day", 0]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Sfânta Maria");
    assert.deepEqual([S.selftest.part, S.selftest.weather.condition, S.selftest.caps], ["day", "snowy", true]);
  });
});

describe("the story", () => {
  const ctx = (o) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", ...o });
  test("wind: still in rain, a breeze, windy, storm", () => {
    assert.equal(T.TOOLKIT.windOf(ctx({ family: "rain", condition: "rainy" })), 0);
    assert.equal(T.TOOLKIT.windOf(ctx()), 1);
    assert.equal(T.TOOLKIT.windOf(ctx({ family: "partly", condition: "windy" })), 2);
    assert.equal(T.TOOLKIT.windOf(ctx({ family: "partly", condition: "windy-variant" })), 2);
    assert.equal(T.TOOLKIT.windOf(ctx({ family: "storm", condition: "lightning-rainy" })), 3);
    assert.equal(T.TOOLKIT.windOf(null), 1);
  });
  test("sails: reefed in a storm, full in the wind, slack in calm heat (towed), else normal; the ship's speed follows", () => {
    assert.equal(I.sailsOf(ctx({ family: "storm", condition: "lightning-rainy", band: "hot" })), "reef");
    assert.equal(I.sailsOf(ctx({ family: "partly", condition: "windy", band: "hot" })), "full");
    assert.equal(I.sailsOf(ctx({ band: "hot" })), "slack");
    assert.equal(I.sailsOf(ctx({ band: "hot", family: "cloudy", condition: "cloudy" })), "normal", "hot under clouds: not the calm of a blazing day");
    assert.equal(I.sailsOf(ctx({ band: "warm" })), "normal");
    const M = I.SHIP_MS;
    assert.ok(M.full < M.reef && M.reef < M.normal && M.normal < M.slack && M.slack <= M.far, "faster in the wind, slowest when towed or far off");
    for (const ms of Object.values(M)) assert.ok(ms >= 10000 && ms <= 25000, "a sequence of 10–25 s");
  });
  test("daylight: lanterns from dusk and in fog; the quiet beat of the day at dusk and night only", () => {
    for (const phase of ["dusk", "night"]) { assert.equal(I.lampOn(ctx({ phase })), true); assert.equal(I.quiet(ctx({ phase })), true); }
    for (const phase of ["dawn", "morning", "afternoon"]) { assert.equal(I.lampOn(ctx({ phase })), false); assert.equal(I.quiet(ctx({ phase })), false); }
    assert.equal(I.lampOn(ctx({ family: "fog", condition: "fog" })), true);
    assert.equal(I.quiet(ctx({ part: "lead", phase: "night" })), false, "only the day has the quiet beat");
  });
  test("the sailors' clothes: oilskins in rain and storm, pea coats in the cold, else stripes", () => {
    assert.equal(I.dressOf(ctx({ family: "rain" })), "oilskin");
    assert.equal(I.dressOf(ctx({ family: "storm", band: "cold" })), "oilskin");
    assert.equal(I.dressOf(ctx({ band: "cold" })), "peacoat");
    assert.equal(I.dressOf(ctx({ band: "freezing", family: "snow" })), "peacoat");
    for (const band of ["cool", "mild", "warm", "hot"]) assert.equal(I.dressOf(ctx({ band })), "stripes", band);
  });
  test("the bunting goes up (2, then 4 cards), is on 6 on the day, comes down the day after and is gone on the last day", () => {
    assert.deepEqual(I.flagPlan(ctx({ part: "lead", dayIndex: 0 })), { max: 2, down: false });
    assert.deepEqual(I.flagPlan(ctx({ part: "lead", dayIndex: 1 })), { max: 4, down: false });
    assert.deepEqual(I.flagPlan(ctx({ part: "day" })), { max: 6, down: false });
    assert.deepEqual(I.flagPlan(ctx({ part: "after", dayIndex: 0 })), { max: 4, down: true });
    assert.equal(I.flagPlan(ctx({ part: "after", dayIndex: 1 })).max, 0);
  });
  test("the walkers: always left to right on the way there, home right to left; more of them as the day nears; the woman walks last", () => {
    assert.equal(I.walkDir(ctx({ part: "lead" })), 1);
    assert.equal(I.walkDir(ctx({ part: "day" })), 1);
    assert.equal(I.walkDir(ctx({ part: "after" })), -1);
    const n = (o, pass) => I.walkersFor(ctx(o), pass);
    assert.deepEqual([n({ part: "lead", dayIndex: 0 }, 1).length, n({ part: "lead", dayIndex: 0 }, 2).length], [1, 2], "one, then two");
    assert.deepEqual([n({ part: "lead", dayIndex: 1 }, 1).length, n({ part: "lead", dayIndex: 1 }, 2).length], [3, 2], "two or three");
    assert.equal(n({ part: "day", phase: "night" }, 1).length, 3);
    for (const [o, p] of [[{ part: "lead", dayIndex: 1 }, 1], [{ part: "day" }, 2], [{ part: "lead", dayIndex: 0 }, 2]]) assert.equal(n(o, p).at(-1), "woman", "she lays the flowers: last in line");
    assert.deepEqual([n({ part: "after", dayIndex: 1 }, 1), n({ part: "after", dayIndex: 1 }, 2)], [["manCap"], ["manCap", "woman0"]], "going home: the man in his cap, the flowers laid");
  });
  test("the day's scenes rotate (climb, the change of hats, tug-of-war, wave); no tug-of-war in a storm", () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6].map((p) => I.dayScene(ctx(), p)), ["climb", "hat", "tug", "wave", "climb", "hat"]);
    const storm = ctx({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([1, 2, 3, 4].map((p) => I.dayScene(storm, p)), ["climb", "hat", "wave", "wave"]);
  });
  test("the straw hat is changed for the cap on 15 August itself: the post stands on the day only, and the man wears the hat before and the cap after", () => {
    const F = I.POST_FRAME, day = (o) => I.postFrame(ctx({ part: "day", ...o }));
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(day({ phase }), F.cap, `${phase}: the cap waits`);
    for (const phase of ["dusk", "night"]) assert.equal(day({ phase, rising: false }), F.hat, `${phase}: the hat hangs`);
    assert.equal(day({ phase: "night", rising: true }), null, "the small hours: not yet");
    const man = (o) => I.walkersFor(ctx(o), 1).find((k) => k.startsWith("man"));
    for (const phase of ["dawn", "morning", "afternoon", "dusk", "night"]) {
      for (const [part, dayIndex] of [["lead", 0], ["lead", 1], ["after", 0], ["after", 1]]) assert.equal(I.postFrame(ctx({ part, dayIndex, phase })), null, `${part} ${dayIndex} ${phase}: no change of hats`);
      assert.equal(man({ part: "lead", dayIndex: 1, phase }), "man");
      assert.equal(man({ part: "after", dayIndex: 0, phase }), "manCap");
    }
    assert.equal(man({ part: "day", phase: "night", rising: true }), "man");
    assert.equal(man({ part: "day", phase: "dusk", rising: false }), "manCap");
  });
  test("the swallows gather on the wire after the day: a few, then more, and on the last day they take off together", () => {
    assert.equal(I.swallowsFor(ctx({ part: "day" })), null);
    const a = I.swallowsFor(ctx({ part: "after", dayIndex: 0 })), b = I.swallowsFor(ctx({ part: "after", dayIndex: 1 }));
    assert.ok(a.start < a.max && a.max <= b.start + 1 && b.start < b.max, JSON.stringify([a, b]));
    assert.deepEqual([a.fly, b.fly], [false, true]);
  });
  test("flags along a string: spaced, inside, the patterns mixed; they stream harder in the wind", () => {
    const f = I.flagsAlong(300, 0);
    assert.equal(f.length, Math.floor(288 / 14));
    for (let i = 1; i < f.length; i++) { assert.ok(f[i].x - f[i - 1].x >= 13); assert.notEqual(f[i].k, f[i - 1].k); }
    assert.ok(f[0].x > 2 && f.at(-1).x < 298);
    assert.ok(I.flagsAlong(40).length >= 2);
    assert.notEqual(I.flagsAlong(300, 0)[0].k, I.flagsAlong(300, 1)[0].k, "cards differ");
    for (let i = 1; i < I.FLAP.length; i++) assert.ok(I.FLAP[i].ms < I.FLAP[i - 1].ms && I.FLAP[i].base >= I.FLAP[i - 1].base);
    assert.equal(I.FLAP[0].base, 0, "limp in the rain");
  });
  test("the candles: on the eve and on the day, at dusk and night only; in glass jars in rain and storm", () => {
    for (const phase of ["dusk", "night"]) {
      assert.equal(I.candleTime(ctx({ phase })), true, phase);
      assert.equal(I.candleTime(ctx({ part: "lead", dayIndex: 1, phase })), true, `the eve, ${phase}`);
      assert.equal(I.candleTime(ctx({ part: "lead", dayIndex: 0, phase })), false, "not two days before");
      assert.equal(I.candleTime(ctx({ part: "after", dayIndex: 0, phase })), false, "not after the feast");
    }
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(I.candleTime(ctx({ phase })), false, phase);
    assert.equal(I.candleTime(ctx({ family: "fog", condition: "fog", phase: "morning" })), false, "fog by day: lanterns, not candles");
    assert.equal(I.candleKind(ctx({ family: "rain", condition: "rainy" })), "jar");
    assert.equal(I.candleKind(ctx({ family: "storm", condition: "lightning-rainy" })), "jar");
    for (const family of ["clear", "partly", "cloudy", "snow", "fog", "exceptional"]) assert.equal(I.candleKind(ctx({ family })), "open", family);
  });
});

describe("cards for the scenes", () => {
  const c = (l, top, w = 150, h = 100) => ({ l, r: l + w, left: l, top, width: w, height: h, el: {} });
  test("tug-of-war: two cards side by side with a gap; the upper pair; none if they are far apart or at different heights", () => {
    const a = c(20, 120), b = c(180, 122), d = c(20, 300), e = c(180, 300), far = c(500, 120);
    assert.deepEqual(I.tugPair([d, e, a, b, far]), { A: a, B: b });
    assert.equal(I.tugPair([a, c(180, 170)]), null, "different heights");
    assert.equal(I.tugPair([a, far]), null, "too far apart");
    assert.equal(I.tugPair([a, c(172, 120)]), null, "no gap: they touch");
    assert.equal(I.tugPair([c(20, 120, 50), b]), null, "too narrow to stand on");
  });
  test("climbing: a tall card whose edge is on screen; the top-most", () => {
    const low = c(100, 720), short = c(100, 100, 150, 40), top = c(300, 150), edge = c(0, 120);
    assert.equal(I.climbable([low, short, top, edge], 1, 1280, 800), top, "the card at the screen edge cannot be climbed from the left");
    assert.equal(I.climbable([edge], -1, 1280, 800), edge, "but from the right");
    assert.equal(I.climbable([low, short], 1, 1280, 800), null);
  });
  test("the monastery's card: the right-most of the top row, wide enough", () => {
    const a = c(20, 120), b = c(180, 124), d = c(340, 300), narrow = c(500, 120, 90);
    assert.equal(I.lastCard([a, b, d, narrow], 130), b, "the lower card further right is not on the top row; the narrow one is too small");
    assert.equal(I.lastCard([a, c(180, 170)], 130), a, "a card 50 px lower is another row");
    assert.equal(I.lastCard([narrow], 130), null);
  });
  test("a route to the monastery ends on its card; home starts from it; never turning round", () => {
    const M = {}, g = (x0, x1, el = {}) => ({ x0, x1, y: 100, c: { el } });
    const L = [g(10, 100), g(130, 200, M), g(230, 300)];
    assert.deepEqual(I.toMonastery(L, 1, M), L.slice(0, 2), "cut at the monastery: they go in at the gate");
    assert.equal(I.toMonastery([g(10, 100), g(130, 60), g(230, 300, M)], 1, M), null, "not on the way (the route turns before it)");
    assert.equal(I.toMonastery(L, 1, {}), null);
    const H = [g(300, 200, M), g(170, 60)];
    assert.deepEqual(I.fromMonastery(H, -1, M), H);
    assert.equal(I.fromMonastery([g(300, 200), g(170, 60, M)], -1, M), null, "home starts at the monastery");
  });
  test("the walkers never turn round: the route is cut at the first leg the other way", () => {
    const g = (x0, x1) => ({ x0, x1, y: 100 });
    assert.deepEqual(I.sameWay([g(10, 100), g(130, 200), g(180, 90), g(240, 300)], 1), [g(10, 100), g(130, 200)]);
    assert.deepEqual(I.sameWay([g(300, 200), g(170, 60)], -1), [g(300, 200), g(170, 60)]);
    assert.equal(I.sameWay([g(10, 100)], -1), null);
    assert.equal(I.sameWay(null, 1), null);
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("characters at Santa's scale: walkers 12 × 20 (the child 10 × 16), six frames for the walk, and the man's arm up at the post", () => {
    for (const k of ["WOMAN", "WOMAN0", "MAN", "MAN0", "MAN_CAP"]) { assert.deepEqual(size(I[k]), [12, 20], k); assert.equal(I[k].length, k.startsWith("MAN") ? 7 : 6, k); }
    assert.deepEqual(size(I.KID), [10, 16]);
    assert.notDeepEqual(I.WOMAN[0], I.WOMAN0[0], "the flowers are laid down");
    assert.ok(I.WOMAN[0].join("").includes("p") && !I.WOMAN0[0].join("").includes("p"));
    assert.ok(I.MAN[0].join("").includes("t") && !I.MAN0[0].join("").includes("t"), "bare-headed");
    assert.ok(I.MAN_CAP[0].join("").includes("M") && !I.MAN_CAP[0].join("").includes("t"), "in the fur cap");
    const wide = (r) => r.replace(/^\.+|\.+$/g, "").length;
    assert.ok(wide(I.MAN_CAP[1][2]) > wide(I.MAN0[1][2]), "the cap stands out from the head, it is not hair");
    for (const k of ["MAN", "MAN0", "MAN_CAP"]) assert.ok("s" === I[k][6][2][10] && I[k][1][2][10] === ".", `${k}: the hand up`);
  });
  test("the sailor: 12 × 20, walk, jump, slip, wave, climb, pull and hold-on frames; oilskins and the pea coat only recolour him", () => {
    assert.deepEqual(size(I.SAILOR), [12, 20]);
    assert.equal(I.SAILOR.length, 13);
    assert.deepEqual(I.SF, { walk: 4, jump: 4, slip: 5, wave: 6, climb: 8, pull: 10, hold: 12 });
    assert.notDeepEqual(I.SAILOR[I.SF.wave], I.SAILOR[I.SF.wave + 1], "the wave moves");
    assert.notDeepEqual(I.SAILOR[I.SF.pull], I.SAILOR[I.SF.pull + 1]);
    for (const k of Object.keys(I.SM_PAL)) if (I.OILSKIN[k] !== I.SM_PAL[k] || I.PEACOAT[k] !== I.SM_PAL[k]) assert.ok("cmxNG".includes(k), `only the clothes change (${k})`);
    assert.equal(I.ART.sailorRain.frames, I.ART.sailor.frames);
    assert.notEqual(I.OILSKIN.m, I.SM_PAL.m);
    assert.notEqual(I.PEACOAT.G, I.SM_PAL.G, "gold buttons on the pea coat");
  });
  test("the brig: 46 × 30, two frames (the flags flutter) for each sail plan; dressed with flags; the night palette lights the portholes", () => {
    for (const k of ["full", "normal", "slack", "reef"]) {
      assert.equal(I.SHIP[k].length, 2, k);
      assert.deepEqual(size(I.SHIP[k]), [I.SHIP_W, I.SHIP_H], k);
    }
    assert.notDeepEqual(I.SHIP.full[0], I.SHIP.full[1], "flags flutter");
    const sail = (f) => f.join("").split("").filter((ch) => ch === "c" || ch === "C").length;
    assert.ok(sail(I.SHIP.reef[0]) < sail(I.SHIP.normal[0]) / 2, "reefed: much less sail");
    assert.ok(sail(I.SHIP.full[0]) > sail(I.SHIP.normal[0]), "full: bellied");
    assert.ok(I.SHIP.normal[0].join("").split("j").length - 1 >= 7, "a row of portholes");
    assert.notEqual(I.NIGHT.j, I.SM_PAL.j);
    assert.equal(I.ART.shipFar.scale, 1, "far off: small");
  });
  test("signal flags: patterns without crosses (Oscar, Papa, November, Uniform, Yankee, Bravo), 5 × 4", () => {
    assert.deepEqual(I.SIGNAL_KEYS, ["O", "P", "N", "U", "Y", "B"]);
    for (const k of ["M", "V", "X"]) assert.ok(!(k in I.SIGNALS), `no cross flag ${k}`);
    for (const [k, f] of Object.entries(I.SIGNALS)) {
      assert.deepEqual(size([f]), [5, 4], k);
      // no row and column both filled with one colour through the middle (a cross)
      const mid = f[1][2];
      assert.ok(!(f.every((r) => r[2] === mid) && f[1] === mid.repeat(5)), `${k}: a cross`);
    }
  });
  test("small things fit on a card: 5–16 px wide", () => {
    for (const k of ["PAPER_BOAT", "BASKET", "BOUQUET", "BASIL", "LANTERN", "SWALLOW"]) {
      const [w, h] = size([I[k]]);
      assert.ok(w >= 4 && w <= 16 && h >= 4 && h <= 10, `${k}: ${w} × ${h}`);
    }
    // the hat and the cap: the ones on the man's head and on the post
    for (const [thing, man] of [[I.HAT, I.MAN], [I.CAP, I.MAN_CAP]]) for (const [y, r] of thing.entries()) assert.ok(man[1][y].includes(r.replace(/\./g, "")), `row ${y}: ${r}`);
    const [cap, both, hat] = I.HAT_POST.map((f) => f.slice(0, 3).join(""));
    assert.deepEqual([cap, both, hat].map((f) => [f.includes("t"), f.includes("M")]), [[false, true], [true, true], [true, false]], "the cap, both, the hat");
    assert.deepEqual(size([I.LIGHTHOUSE]), [8, 17]);
    assert.deepEqual(size([I.WAVES]), [16, 8]);
  });
  test("the lighthouse's beam reads (#4): a band up to 56 px tall and 300 px long that turns, never brighter or dimmer; it fits under the keep-clear line", () => {
    const B = I.BEAM;
    assert.ok(B.h >= 48 && B.l >= 260, `${B.h} × ${B.l}`);
    assert.ok(B.ms >= 5000, "a slow turn");
    assert.ok(B.back > 0 && B.back < 1, "shorter on the far side of its turn");
    const sp = { w: 20, h: 38 }; // the lighthouse as painted (8 × 17, outlined, at 2×)
    // the band is centred on the lamp, BEAM.lamp px under the box top; the box stands 2 px into the card
    const lamp = (top) => top + 2 - sp.h + B.lamp;
    for (const top of [180, 240, 400]) {
      const h = I.beamRoom(top, sp, 120);
      assert.equal(lamp(top) - h / 2, 122, `the room ends 2 px under the line (card at ${top})`);
    }
    assert.ok(I.beamRoom(240, sp, 120) >= B.h, "a card in the second row has room for the whole band");
    assert.ok(I.beamRoom(173, sp, 123) < B.h, "a first-row card right under the strip does not");
  });
  test("the monastery: 35 × 29, white walls, a shingle roof, a gate and a sand tray; the small plain cross on its tower and no picture; snow whitens only the roofs", () => {
    assert.deepEqual([I.MON_W, I.MON_H], [35, 29]);
    assert.deepEqual(size([I.MONASTERY]), [I.MON_W, I.MON_H]);
    assert.deepEqual(size([I.MONASTERY_SNOW]), [I.MON_W, I.MON_H]);
    const all = I.MONASTERY.join("");
    for (const ch of ["W", "f", "F", "Y", "j", "k"]) assert.ok(all.includes(ch), `has ${ch}`);
    assert.match(all, /^[.WSfFYjkab]*$/, "walls, shingles, sand, windows, the gateway and wood only");
    // the small plain cross on the tower's cap, and nothing else above it: the cap's top row is two shingles
    assert.deepEqual(I.MONASTERY.slice(0, I.MON_TOP).map((r) => r.replace(/\./g, "")), ["F", "FFF", "F"]);
    assert.deepEqual([0, 1, 2].map((y) => I.MONASTERY[y].indexOf("F")), [30, 29, 30]);
    assert.equal(I.MONASTERY[I.MON_TOP].replace(/\./g, ""), "FF");
    // the gate is open and the tray stands left of it, where the walkers come from
    assert.equal(I.MONASTERY[25][I.MON_GATE], "k");
    assert.equal(I.MONASTERY[23][I.MON_TRAY], "Y");
    assert.ok(I.MON_TRAY < I.MON_GATE);
    for (let y = 0; y < I.MON_H; y++) for (let x = 0; x < I.MON_W; x++) {
      const a = I.MONASTERY[y][x], b = I.MONASTERY_SNOW[y][x];
      if (a !== b) assert.ok("fF".includes(a) && b === "n" && y >= I.MON_TOP, `snow on the roofs only, never on the cross (${x}, ${y})`);
    }
    assert.ok(I.MONASTERY_SNOW.join("").includes("n"));
  });
  test("the candles: small and steady, in the tray's sand; no more than the slots", () => {
    assert.deepEqual(size([I.CANDLE]), [2, 3]);
    assert.deepEqual(size([I.CANDLE_SHORT]), [2, 2]);
    for (const f of [I.CANDLE, I.CANDLE_SHORT]) assert.ok(f.every((r) => r[1] === "."), "one pixel wide (the second column is clear)");
    assert.deepEqual(size([I.CANDLE_JAR]), [3, 3]);
    for (const f of [I.CANDLE, I.CANDLE_SHORT, I.CANDLE_JAR]) assert.equal(f.join("").split("L").length - 1, 1, "one flame pixel");
    for (const k of ["candle", "candleShort", "candleJar", "flicker"]) { assert.equal(I.ART[k].ring, false, k); assert.ok(!I.ART[k].scale || I.ART[k].scale === 2); }
    for (const [kind, slots] of Object.entries(I.MON_SLOTS)) {
      assert.ok(slots.length >= 3 && slots.length <= 5, kind);
      for (const p of slots) {
        const f = { candle: I.CANDLE, candleShort: I.CANDLE_SHORT, candleJar: I.CANDLE_JAR }[p.k];
        assert.equal(p.y + f.length, 23, `${kind}: stands on the sand (row 23)`);
        for (let x = p.x; x < p.x + f[0].length; x++) if (f.some((r) => r[x - p.x] !== ".")) assert.equal(I.MONASTERY[23][x], "Y", `${kind}: over the tray`);
      }
      const xs = slots.flatMap((p) => Array.from({ length: { candleJar: 3 }[p.k] || 1 }, (_, i) => p.x + i));
      assert.equal(new Set(xs).size, xs.length, `${kind}: never one on another`);
    }
  });
  test("no wayside shrine: the sources for the walk name the monastery and the candles only", () => {
    assert.equal(I.SHRINE, undefined);
    assert.ok(!Object.keys(I.ART).some((k) => /shrine/i.test(k)));
  });
  test("snow overlays: on the outlined grid of their character, only white, only near the top", () => {
    for (const [base, snow] of [["woman", "womanSnow"], ["man", "manSnow"], ["man0", "man0Snow"], ["manCap", "manCapSnow"], ["kid", "kidSnow"], ["sailor", "sailorSnow"]]) {
      const b = I.ART[base].frames, s = I.ART[snow].frames;
      assert.equal(s.length, b.length, snow);
      assert.deepEqual(size(s), [b[0][0].length + 2, b[0].length + 2], snow);
      for (const f of s) for (const [y, r] of f.entries()) { assert.match(r, /^[.n]*$/); if (r.includes("n")) assert.ok(y <= 8, `${snow}: row ${y}`); }
    }
  });
});
