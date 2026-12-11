// Caloianul (the clay rain-doll): the six-day window on the calendar (the
// Monday before the third Tuesday after Orthodox Easter to the Saturday), the
// story's choices per part, phase and weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("caloianul-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "morning", dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BEATS = [["lead", 0], ["day", 0], ["day", 1], ["day", 2], ["after", 0], ["after", 1]];
const wx = (family, extra = {}) => ({ family, condition: FAMILIES[family], ...extra });

describe("Caloianul on the calendar: the third Tuesday after Orthodox Easter to the Thursday", () => {
  test("2027: lead 17 May, the days 18–20 May, afterglow 21–22 May", () => {
    assert.equal(beat(2027, 5, 16), null);
    assert.deepEqual(beat(2027, 5, 17), ["caloianul-ro", "lead", 0]);
    assert.deepEqual(beat(2027, 5, 18), ["caloianul-ro", "day", 0]);
    assert.deepEqual(beat(2027, 5, 19), ["caloianul-ro", "day", 1]);
    assert.deepEqual(beat(2027, 5, 20), ["caloianul-ro", "day", 2]);
    assert.deepEqual(beat(2027, 5, 21), ["caloianul-ro", "after", 0]);
    assert.deepEqual(beat(2027, 5, 22), ["caloianul-ro", "after", 1]);
    assert.equal(beat(2027, 5, 23), null);
  });
  test("2029: lead 23 Apr, the days 24–26 Apr, afterglow 27–28 Apr; 2031: 1 May is the Thursday", () => {
    assert.deepEqual(beat(2029, 4, 23), ["caloianul-ro", "lead", 0]);
    for (const [d, i] of [[24, 0], [25, 1], [26, 2]]) assert.deepEqual(beat(2029, 4, d), ["caloianul-ro", "day", i]);
    assert.deepEqual(beat(2029, 4, 27), ["caloianul-ro", "after", 0]);
    assert.deepEqual(beat(2029, 4, 28), ["caloianul-ro", "after", 1]);
    assert.deepEqual(beat(2031, 5, 1), ["caloianul-ro", "day", 2]);
  });
  test("day 0 is a Tuesday every year 2026–2040", () => {
    for (let y = 2026; y <= 2040; y++) {
      let n = null;
      for (let d = T.DAY.num(y, 4, 1); d <= T.DAY.num(y, 6, 15) && n == null; d++) { const b = T.resolveDate(d, [S]); if (b && b.part === "day" && b.dayIndex === 0) n = d; }
      assert.ok(n != null, `${y}`);
      assert.equal(T.DAY.date(n).getDay(), 2, `${y}`);
    }
  });
  test("a one-day show on the Thursday (Easter + 18) takes turns with it", () => {
    const other = T.makeSeason({ id: "stand-in-thursday", date: T.DATE.orthodoxEaster(18), play: async () => {} });
    const on = (m, d) => T.resolveAll(T.DAY.num(2028, m, d), [other, S]).map((b) => [b.id, b.part]);
    assert.deepEqual(on(5, 4), [["caloianul-ro", "day"], ["stand-in-thursday", "day"]]);
    assert.deepEqual(on(5, 3), [["caloianul-ro", "day"]], "the Wednesday beats the other's lead-up");
  });
  test("seasonal_preview picks each beat; the facts", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("caloianul-ro:lead"), ["lead", 0]);
    assert.deepEqual(pick("caloianul-ro:day:2"), ["day", 2]);
    assert.deepEqual(pick("caloianul-ro:after:1"), ["after", 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 2]);
    assert.equal(S.name, "Caloianul");
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.region, ["Muntenia", "Dobrogea"]);
  });
});

describe("the story, part by part", () => {
  const P = (part, i, extra, s) => I.plan(ctx(part, i, extra), s);
  test("lead-up: the making; C leads with flowers, B carries the clay lump", () => {
    const p = P("lead", 0, {}, { r2: 0.1, r3: 0.1 });
    assert.equal(p.making, true);
    assert.equal(p.bed, null);
    assert.deepEqual(p.cast.map((m) => [m.girl, m.carry, m.f]), [["C", "basket", 0], ["B", "board", 0], ["A", null, 0]]);
    assert.equal(p.cloud, null);
  });
  test("day 0: the bed from empty to the blanket in the first sequence; A with the banner, B with the doll on its board, C with the basket; flowers strewn later", () => {
    const p = P("day", 0, {}, { fresh: true, r2: 0.1, r3: 0.1 });
    assert.deepEqual([p.bed.from, p.bed.to, p.bed.banner], [0, 3, false]);
    assert.deepEqual(p.cast.map((m) => [m.girl, m.carry]), [["A", "banner"], ["B", "board"], ["C", "basket"]]);
    assert.equal(p.cast[1].f, 2, "the doll with its cap and flowers");
    assert.ok(p.flowers >= 2 && p.flowersAt > 0);
    const later = P("day", 0, {}, { fresh: false, r2: 0.1 });
    assert.deepEqual([later.bed.from, later.bed.banner, later.flowersAt], [3, true, 0], "later: tucked in, the reed planted");
    assert.ok(!later.cast.some((m) => m.carry === "banner" || m.carry === "board"), "one banner and one doll on screen");
    const bare = P("day", 0, {}, { fresh: false, bare: true, r2: 0.1, r3: 0.1 });
    assert.deepEqual(bare.cast.map((m) => m.carry), ["banner", "board", "basket"], "no decorations: what they carry tells the day");
  });
  test("day 1: the blanket from the start, the pie basket, the look-up pause; a dry cloud by chance, never at night", () => {
    const p = P("day", 1, {}, { r: 0.1 });
    assert.deepEqual([p.bed.from, p.bed.to, p.bed.banner], [3, 3, true]);
    assert.deepEqual([p.cast[0].girl, p.cast[0].carry, p.cast[0].f], ["C", "basket", 1]);
    assert.deepEqual(p.pause, { frame: I.FR.look, ms: 1200 });
    assert.equal(p.nod, true);
    assert.deepEqual([p.cloud.drops, p.cloud.small], [false, true]);
    assert.equal(P("day", 1, {}, { r: 0.9 }).cloud, null);
    assert.ok(P("day", 1, wx("partly"), { r: 0.9 }).cloud, "partly: certain");
    assert.equal(P("day", 1, wx("cloudy")).cloud, null);
    assert.equal(P("day", 1, { phase: "night" }, { r: 0.1 }).cloud, null);
    assert.equal(p.stream, null);
    assert.equal(p.raft, null);
  });
  test("day 2: the water on a row, the board with the doll drifting, the bed emptied; the banner leads; the cloud with drops", () => {
    const p = P("day", 2);
    assert.deepEqual([p.stream.look, p.stream.cards], ["normal", 3]);
    assert.deepEqual([p.raft.frame, p.raft.bob, p.raft.ms], [0, true, 5000]);
    assert.deepEqual([p.bed.from, p.bed.to], [I.BED_EMPTIED, I.BED_EMPTIED]);
    assert.equal(p.cast[0].carry, "banner");
    assert.equal(p.joy, "leader");
    assert.deepEqual([p.cloud.drops, p.cloud.passes], [true, 1]);
    assert.equal(P("day", 2, wx("partly")).cloud.passes, 2);
    for (const f of ["rain", "storm", "snow", "fog", "exceptional"]) assert.equal(P("day", 2, wx(f)).cloud, null, f);
  });
  test("afterglow 0: the pie cut and the board drifting with two flowers; two girls, B leads; afterglow 1: the board without the doll", () => {
    const p = P("after", 0, {}, { r: 0.1, r2: 0.1 });
    assert.equal(p.pie, I.PIE_CUT);
    assert.ok(p.crumbs > 0);
    assert.equal(P("after", 0, {}, { r: 0.9 }).crumbs, 0);
    assert.equal(p.raft.frame, 2);
    assert.deepEqual(p.cast.map((m) => m.girl), ["B", "C"]);
    assert.equal(p.cast[1].carry, "basket");
    assert.ok(p.cloud && p.cloud.drops);
    const q = P("after", 1, {}, { r: 0.1 });
    assert.equal(q.raft.frame, 3);
    assert.equal(q.cast.length, 1);
    assert.ok(q.pause);
    assert.equal(q.pie, I.PIE_CRUMBS);
    assert.equal(P("after", 1, {}, { r: 0.9 }).pie, null);
    assert.ok(P("after", 1).cloud.low);
  });
  test("the cast: three girls or two by chance; the second and third swap", () => {
    assert.equal(I.castOf(ctx("day", 1), { r2: 0.1 }).length, 3);
    assert.equal(I.castOf(ctx("day", 1), { r2: 0.9 }).length, 2);
    assert.deepEqual(I.castOf(ctx("day", 1), { r2: 0.1, r3: 0.9 }).map((m) => m.girl), ["C", "A", "B"]);
  });
});

describe("phases", () => {
  test("night: one girl (the day's leader, with what she carries), the board glows, the cloud with drops still comes on the Thursday", () => {
    for (const [part, i] of BEATS) {
      const p = I.plan(ctx(part, i, { phase: "night" }), { r2: 0.1 });
      assert.equal(p.cast.length, 1, `${part}:${i}`);
      assert.equal(p.look.glow, true);
      if (p.raft) assert.equal(p.raft.glow, true);
    }
    assert.equal(I.plan(ctx("day", 2, { phase: "night" })).cast[0].carry, "banner");
    assert.ok(I.plan(ctx("day", 2, { phase: "night" })).cloud.drops);
    assert.equal(I.plan(ctx("day", 2)).raft.glow, false);
  });
  test("dawn on the Thursday: the bed starts at the blanket, then the doll is lifted out; dusk: the feast pie is up", () => {
    const d = I.plan(ctx("day", 2, { phase: "dawn" }), { fresh: true });
    assert.deepEqual([d.bed.from, d.bed.to, d.bed.at3, d.bed.banner], [3, I.BED_EMPTIED, true, true]);
    assert.equal(d.dew, true);
    assert.equal(I.plan(ctx("day", 2, { phase: "dawn" }), { fresh: false }).bed.from, I.BED_EMPTIED);
    assert.equal(I.plan(ctx("day", 2, { phase: "dusk" })).pie, I.PIE_STEAM);
    assert.equal(I.plan(ctx("day", 2, { phase: "dusk", band: "hot" })).pie, I.PIE_WHOLE, "no steam in the heat");
    assert.equal(I.plan(ctx("day", 2)).pie, null);
    assert.equal(I.plan(ctx("after", 0, { phase: "dusk" })).pie, I.PIE_CRUMBS);
    // the pie is only eaten further: crumbs stay crumbs when a later sequence plans it cut
    assert.equal(I.pieNext(I.PIE_CRUMBS, I.PIE_CUT), I.PIE_CRUMBS);
    assert.equal(I.pieNext(I.PIE_CUT, I.PIE_STEAM), I.PIE_CUT);
    assert.equal(I.pieNext(I.PIE_STEAM, I.PIE_CUT), I.PIE_CUT);
    assert.equal(I.pieNext(I.PIE_WHOLE, I.PIE_CRUMBS), I.PIE_CRUMBS);
    assert.equal(I.plan(ctx("day", 1, { phase: "dawn", family: "rain", condition: "rainy" })).dew, false, "no dew in the rain");
  });
  test("no part waits for a phase", () => {
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
  });
  const days = { "(a) night only": ["night"], "(b) morning and afternoon": ["morning", "afternoon"], "(c) night, dawn, dusk, night": ["night", "dawn", "dusk", "night"], "(d) dawn to dusk, no night": ["dawn", "morning", "afternoon", "dusk"] };
  for (const [name, list] of Object.entries(days)) {
    test(`${name}: every phase shows the doll's place and a girl on every day`, () => {
      for (const [part, i] of BEATS) for (const phase of list) for (const fresh of [true, false]) {
        const p = I.plan(ctx(part, i, { phase }), { fresh }), at = `${part}:${i} ${phase}`;
        assert.ok(p.cast.length >= 1, at);
        if (part === "lead") assert.ok(p.making, at);
        if (part === "day" && i < 2) assert.ok(p.bed, at);
        if (part === "day" && i === 2) assert.ok(p.raft && p.raft.frame === 0, at);
        if (part === "after") assert.ok(p.raft, at);
      }
    });
  }
});

describe("weather and temperature", () => {
  const P = (part, i, extra, s) => I.plan(ctx(part, i, extra), s);
  test("rain is the punchline: no umbrella, arms up at every leg end, the bed in bloom, full water with ripples, a faster board, no cloud", () => {
    const p = P("day", 2, wx("rain"));
    assert.equal(p.look.acc, null);
    assert.equal(p.joy, "every");
    assert.deepEqual([p.stream.look, p.ripples, p.cloud], ["full", true, null]);
    assert.ok(p.raft.ms < P("day", 2).raft.ms);
    assert.equal(I.bedFrame(ctx("day", 0, wx("rain"))), 4);
    assert.equal(I.bedFrame(ctx("day", 0, wx("rain", { band: "cold" }))), 4);
    assert.equal(P("day", 0, wx("rain")).joy, "every", "the rain came early: the same joy");
  });
  test("a storm keeps the shared umbrellas and hurry; the banner blown; a fast board; two girls at most; no cloud", () => {
    const p = P("day", 2, wx("storm"), { r2: 0.1 });
    assert.deepEqual([p.look.acc, p.look.hurry], ["umbrella", true]);
    assert.equal(p.cast.length, 2);
    assert.equal(p.cast[0].f, I.BAN.blown);
    assert.deepEqual([p.raft.ms, p.stream.look, p.cloud], [3000, "full", null]);
  });
  test("snow: the bed snowy, the banner's snow frame, arms up once; fog: two girls and glows; exceptional: banner blown, petals, two girls", () => {
    assert.equal(I.bedFrame(ctx("day", 1, wx("snow"))), 6);
    assert.equal(I.bannerFrame(ctx("day", 1, wx("snow"))), I.BAN.snow);
    assert.equal(P("day", 1, wx("snow")).joy, "first");
    assert.equal(P("day", 2, wx("snow", { band: "freezing" })).stream.look, "normal", "the water flows under the caps");
    const f = P("day", 2, wx("fog"), { r2: 0.1 });
    assert.deepEqual([f.cast.length, f.bannerGlow, f.raft.glow, f.look.glow], [2, true, true, true]);
    const e = P("day", 0, wx("exceptional"), { r2: 0.1 });
    assert.deepEqual([e.cast.length, e.petals, e.cast[0].f], [2, true, I.BAN.blown]);
  });
  test("the bands: freezing (iced water, half speed, shawl), cold (shawl, buds), warm and hot in dry weather (thirsty bed, look-up), hot (kerchief), mild (one more flower)", () => {
    const fz = P("day", 2, { band: "freezing" });
    assert.deepEqual([fz.stream.look, fz.raft.bob, fz.raft.ms, fz.shawl, fz.look.slip], ["iced", false, 10000, true, true]);
    assert.equal(P("day", 2, wx("rain", { band: "freezing" })).stream.look, "full");
    assert.equal(P("day", 0, { band: "cold" }).shawl, true);
    assert.equal(I.bedFrame(ctx("day", 0, { band: "cold" })), 3);
    for (const band of ["warm", "hot"]) for (const f of ["clear", "partly", "cloudy"]) {
      assert.equal(I.bedFrame(ctx("day", 0, wx(f, { band }))), 5, `${f} ${band}`);
      assert.ok(P("day", 0, wx(f, { band })).pause, `${f} ${band}: look-up`);
    }
    assert.equal(I.bedFrame(ctx("day", 0, wx("fog", { band: "hot" }))), 3);
    assert.equal(P("day", 0, { band: "hot" }).look.acc, "shades", "the kerchief goes in the shades slot");
    assert.ok(P("day", 0, { band: "mild" }, { r: 0 }).flowers > P("day", 0, { band: "cool" }, { r: 0 }).flowers);
  });
  test("the banner sways only in a breeze, hangs limp in rain", () => {
    assert.equal(I.bannerSways(ctx("day", 1)), true);
    assert.equal(I.bannerSways(ctx("day", 1, wx("rain"))), false);
    assert.equal(I.bannerFrame(ctx("day", 1, { condition: "windy", family: "partly" })), I.BAN.blown);
  });
  test("every family, band and phase gives a sequence with at least one girl on every day", () => {
    for (const [part, i] of BEATS) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) for (const fresh of [true, false]) {
      const p = I.plan(ctx(part, i, { family, condition, band, phase }), { fresh, r: Math.random(), r2: Math.random(), r3: Math.random() });
      assert.ok(p.cast.length >= 1 && p.cast.length <= 3, `${part}:${i} ${family} ${band} ${phase}`);
      if (family === "rain") assert.notEqual(p.look.acc, "umbrella");
    }
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("the girls: three palettes over one drawing of 8 frames, 14 × 20; overlays on the outlined grid", () => {
    for (const g of ["girlA", "girlB", "girlC"]) {
      assert.equal(I.ART[g].frames.length, 8, g);
      assert.deepEqual(size(I.ART[g].frames), [14, 20], g);
    }
    for (const o of ["girlSnow", "girlKerchief", "girlShawl"]) {
      assert.equal(I.ART[o].ring, false, o);
      assert.equal(I.ART[o].frames.length, 8, o);
      assert.deepEqual(size(I.ART[o].frames), [16, 22], o);
      assert.ok(I.ART[o].frames.every((f) => f.some((r) => /[^.]/.test(r))), `${o}: something on every frame`);
    }
  });
  test("every frame of every sprite the same size; only palette colours", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = size(d.frames), pal = d.pal;
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const ch of r) assert.ok(ch === "." || ch in pal, `${name}: ${ch}`); }
      }
    }
  });
  test("the sizes the design gives: bed 30 × 22 in 8 frames, banner 7 × 22, board 13 × 7, basket 7 × 6, doll 11 × 6, raft 15 × 9, water tiles 16 wide", () => {
    assert.deepEqual([size(I.BED), I.BED.length], [[30, 22], 8]);
    assert.deepEqual(size(I.BANNER), [7, 22]);
    assert.deepEqual([size(I.BOARD), I.BOARD.length], [[13, 7], 4]);
    assert.ok(!/[cCdr]/.test(I.BOARD[3].slice(0, 5).join("")), "board frame 3: empty (the doll laid in the bed)");
    assert.deepEqual([size(I.BASKET), I.BASKET.length], [[7, 6], 2]);
    assert.deepEqual([size(I.DOLL), I.DOLL.length], [[11, 6], 3]);
    assert.deepEqual([size(I.RAFT), I.RAFT.length], [[15, 9], 4]);
    for (const look of ["normal", "full", "iced"]) assert.equal(I.STREAM[look][0][0].length, 16, look);
    assert.deepEqual(size(I.PIE), [15, 10]);
    assert.deepEqual(size(I.CLOUD), [34, 14]);
  });
  test("the doll only lies (6 px tall frames, wider than tall), the cap is red, and the board without a doll in the last raft frame", () => {
    for (const f of I.DOLL) { assert.equal(f.length, 6); assert.ok(f[0].length > f.length); }
    assert.ok(I.DOLL[2].join("").includes("r") && !I.DOLL[1].join("").includes("r"));
    assert.ok(!I.RAFT[3].join("").includes("C"), "no clay on the last raft frame");
    assert.ok(I.RAFT[0].join("").includes("C"));
  });
  test("the pie: steam only on the whole steaming frame", () => {
    assert.ok(I.PIE[I.PIE_STEAM].slice(0, 2).join("").includes("n"));
    for (const f of [I.PIE_CUT, I.PIE_CRUMBS, I.PIE_WHOLE]) assert.ok(!I.PIE[f].join("").includes("n"), `${f}`);
  });
});

describe("the girls' route", () => {
  const card = (l, top, w, h) => ({ l, r: l + w, top, height: h });
  const leg = (c, x0, x1) => ({ c, x0, x1, y: c.top });
  // a wide camera card over two tiles; a row of cards beside it
  const cam = card(864, 237, 384, 248), chime = card(864, 493, 188, 56), robin = card(1060, 493, 188, 56), heat = card(448, 237, 384, 312);
  const all = [cam, chime, robin, heat];
  test("a jump from a leg cut short mid-card down onto the card under it goes through that card; along a row or into the gap it does not", () => {
    assert.equal(I.throughCard(leg(cam, 888, 1048), leg(chime, 1026, 890), all), true, "down the face of the camera card");
    assert.equal(I.throughCard(leg(heat, 650, 806), leg(cam, 890, 1050), all), false, "across the gap to the next card in the row");
    assert.equal(I.throughCard(leg(chime, 890, 1026), leg(robin, 1086, 1222), all), false, "along the lower row");
    // over the water's row: from the row above it to the row below it
    const top = card(32, 173, 188, 56), water = card(32, 237, 384, 120), low = card(32, 365, 384, 184);
    assert.equal(I.throughCard(leg(top, 58, 194), leg(low, 218, 378), [top, water, low]), true, "over the water's card");
  });
  test("a hop up onto a neighbouring card: the arc the core draws clears its top, a straight line would not", () => {
    // from a lower card up 50 px onto the next one, 24 px across the gap
    const lo = card(32, 300, 188, 120), hi = card(244, 250, 188, 120);
    assert.equal(I.throughCard(leg(lo, 58, 194), leg(hi, 268, 400), [lo, hi]), false, "up 50 px: the arc clears the card's top");
    // far up and far in: the arc cannot clear the card's face
    const tall = card(244, 140, 188, 240);
    assert.equal(I.throughCard(leg(lo, 58, 194), leg(tall, 400, 420), [lo, tall]), true, "up 160 px to the card's far side: through its face");
  });
  test("the route is cut before its first jump through a card, never to nothing", () => {
    const legs = [leg(heat, 474, 634), leg(cam, 890, 1048), leg(chime, 1026, 890), leg(robin, 1086, 1222)];
    const cut = I.cleanLegs(legs, all);
    assert.deepEqual(cut.length, 2);
    assert.deepEqual(cut[0], legs[0]);
    assert.deepEqual([cut[1].x0, cut[1].x1], [890, 890 + I.maxWalk()], "the last leg walked on towards its card's end, no longer than the core's maxWalk");
    assert.equal(I.maxWalk(1280), 160);
    assert.equal(I.maxWalk(390), 110);
    // a short leg near its card's end: walked on to the end (under maxWalk)
    const near = I.cleanLegs([leg(cam, 1100, 1150), leg(chime, 1026, 890)], all);
    assert.deepEqual([near[0].x0, near[0].x1], [1100, cam.r - 26]);
    // going left: capped the same way
    const left = I.cleanLegs([leg(cam, 1200, 1150), leg(chime, 1026, 890)], all, 26, 390);
    assert.deepEqual([left[0].x0, left[0].x1], [1200, 1200 - 110]);
    assert.deepEqual(I.cleanLegs([leg(cam, 888, 1048), leg(chime, 1026, 890)], all).length, 1);
    const two = legs.slice(0, 2);
    assert.equal(I.cleanLegs(two, all), two, "an uncut route is kept as it is");
    assert.equal(I.cleanLegs(null, all), null);
  });
  test("the sky: the dry cloud keeps a clear margin under the strip (more than the core's 6 px); the cloud with drops rides just above the water", () => {
    assert.ok(I.CLOUD_CLEAR >= 16);
    assert.ok(I.CLOUD_OVER >= 2 && I.CLOUD_OVER <= 8);
  });
  test("the cloud's heights: high under the strip with CLOUD_CLEAR to spare, over the water just above its top row", () => {
    const vh = innerHeight, h = 14;
    // the dry cloud's top (centre − h/2) is CLOUD_CLEAR px under the strip, plus 3 vh
    for (const y of [100, 200, 300]) {
      const top = (I.cloudHigh(y, h) / 100) * vh - h / 2;
      assert.ok(Math.abs(top - (y + I.CLOUD_CLEAR + 0.03 * vh)) < 0.01, `strip ${y}: top ${top}`);
      assert.ok(top - y >= I.CLOUD_CLEAR);
    }
    assert.equal(I.cloudHigh(0, h), 12, "never above 12 vh");
    // over the water: the cloud's bottom CLOUD_OVER px above the topmost water box
    const st = (ys) => ({ stream: { boxes: new Map(ys.map((y, i) => [i, { x: 0, y, w: 100, h: 40 }])) } });
    const mid = I.overWater(st([500, 420, 610]), h);
    assert.ok(Math.abs((mid / 100) * vh + h / 2 - (420 - I.CLOUD_OVER)) < 0.01, `bottom at ${(mid / 100) * vh + h / 2}`);
    assert.equal(I.overWater(st([]), h), null, "no water: null");
    assert.equal(I.overWater({ stream: null }, h), null);
    assert.equal(I.overWater({ stream: { dead: true, boxes: new Map([[0, { y: 300 }]]) } }, h), null, "a dead stream: null");
  });
});

describe("content", () => {
  test("no art, actor or decoration named after what is left out", () => {
    const banned = /priest|deacon|coffin|candle|cross|censer/i;
    for (const k of Object.keys(I.ART)) assert.ok(!banned.test(k), k);
    const text = readFileSync(new URL("../../../src/seasons/caloianul-ro.js", import.meta.url), "utf8");
    for (const m of text.matchAll(/(?:run\.actor|C\.actor|run\.decorate|edgeStrip)\([^,]*,\s*"([^"]+)"|id:\s*"([^"]+)"|name:\s*"([^"]+)"/g)) {
      const n = m[1] || m[2] || m[3];
      assert.ok(!banned.test(n), n);
    }
  });
});
