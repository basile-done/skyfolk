// Mărțișor and Baba Dochia: the window on the calendar (lead-up the two days
// before 1 Mar, leap years too; the day part 1–9 Mar; afterglow 10–11 Mar),
// the beat of each part and day, Baba Dochia's coats and her reaction to the
// weather, and the sprite rules (her silhouette shrinking coat by coat, the
// sheep, the child, the charms, the swallows, the stork).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card, only } from "../env.mjs";

const S = T.season("martisor-ro");
const {
  ART, BABA, F, BW, BH, TOP, CX, ROOF, SNOW_ON, SHEEP, SH, CHILD, CHILD_SIT, CORD, CHARMS, FLOWERS, FLOWERS_SNOW, OPEN, COATS, COAT_FLY,
  SWALLOW, CORD_SWALLOW, SWALLOWS, STORK, NEST, STORK_FLY, MUCENICI, CORD_MAX,
  torsoHw, widest, staffX, mood, coatsAtStart, coatsAfter, cordSpan, flowerPlan, charmsAtStart, plan, dayStep, coatSlots,
} = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const size = (frames) => [frames[0][0].length, frames[0].length];
const ink = (f) => f.join("").replace(/\./g, "").length;
const has = (f, ch) => f.join("").includes(ch);
// Columns that hold anything in a frame (its drawn width).
const span = (f) => { const cols = [...f[0]].map((_, x) => f.some((r) => r[x] !== ".")); return cols.lastIndexOf(true) - cols.indexOf(true) + 1; };
const torsoWidth = (f) => Math.max(...f.slice(TOP + 6, TOP + 15).map((r) => r.slice(0, staffXFor(f) - 1).replace(/^\.+|\.+$/g, "").length));
const staffXFor = (f) => f[TOP + 15].lastIndexOf("b");

describe("Mărțișor on the calendar", () => {
  test("lead-up 27–28 Feb, the days 1–9 Mar, afterglow 10–11 Mar (2026–2040)", () => {
    for (let y = 2026; y <= 2040; y++) {
      const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
      const lead0 = leap ? [y, 2, 28] : [y, 2, 27], lead1 = leap ? [y, 2, 29] : [y, 2, 28];
      assert.equal(beat(...(leap ? [y, 2, 27] : [y, 2, 26])), null, `${y}: nothing before the lead-up`);
      assert.deepEqual(beat(...lead0), ["martisor-ro", "lead", 0], `${y} lead 0`);
      assert.deepEqual(beat(...lead1), ["martisor-ro", "lead", 1], `${y} lead 1`);
      for (let d = 1; d <= 9; d++) assert.deepEqual(beat(y, 3, d), ["martisor-ro", "day", d - 1], `${y}-03-0${d}`);
      assert.deepEqual(beat(y, 3, 10), ["martisor-ro", "after", 0]);
      assert.deepEqual(beat(y, 3, 11), ["martisor-ro", "after", 1]);
      assert.equal(beat(y, 3, 12), null);
    }
  });
  test("in a leap year the lead-up is 28–29 Feb (always the two days before 1 March)", () => {
    assert.deepEqual(beat(2028, 2, 28), ["martisor-ro", "lead", 0]);
    assert.deepEqual(beat(2028, 2, 29), ["martisor-ro", "lead", 1]);
    assert.equal(beat(2028, 2, 27), null);
  });
  test("countdown, the nine days and the afterglow counters", () => {
    const l = T.resolveDate(T.DAY.num(2027, 2, 28), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [2, 1]);
    const d = T.resolveDate(T.DAY.num(2027, 3, 9), [S]);
    assert.deepEqual([d.part, d.dayIndex, d.partDays], ["day", 8, 9]);
    const a = T.resolveDate(T.DAY.num(2027, 3, 11), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("through the card with the others switched off; seasons: { martisor-ro: false } turns it off", () => {
    const at = (date, cfg = only("martisor-ro")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2027-03-01"), ["martisor-ro", "day", 0]);
    assert.deepEqual(at("2027-03-05"), ["martisor-ro", "day", 4]);
    assert.deepEqual(at("2027-02-27"), ["martisor-ro", "lead", 0]);
    assert.deepEqual(at("2027-03-11"), ["martisor-ro", "after", 1]);
    assert.equal(at("2027-03-01", { seasons: { ...only("martisor-ro").seasons, "martisor-ro": false } }), null);
  });
  test("snow caps in snow even though it is a March season", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "rain" }), false);
  });
});

describe("Mărțișor: the beat per part and per day", () => {
  const ctx = (part, o = {}) => ({ part, dayIndex: 0, phase: "afternoon", family: "clear", band: "cool", condition: "sunny", daysToDay: 0, daysFromDay: 0, ...o });
  test("lead-up: the cord is half twisted on the first day, finished and tied on the second; snowdrops, more on the second day", () => {
    assert.deepEqual(cordSpan(0), [0, 0.5]);
    assert.deepEqual(cordSpan(1), [0.5, 1]);
    const p0 = plan(ctx("lead")), p1 = plan(ctx("lead", { dayIndex: 1 }));
    assert.deepEqual([p0.cordFrom, p0.cordTo, p0.tie], [0, 0.5, false]);
    assert.deepEqual([p1.cordFrom, p1.cordTo, p1.tie], [0.5, 1, true]);
    const f0 = flowerPlan("lead", 0), f1 = flowerPlan("lead", 1);
    assert.ok(f1.length > f0.length, "more clusters on the second day");
    assert.ok(f0.every((f) => f < OPEN), "only shoots and leaves at first");
    assert.ok(f1.some((f) => f >= OPEN - 1), "buds and a first flower on the second day");
    assert.ok(CORD_MAX * 2 <= ART.cord.frames[0][0].length * 2, "the cord strip is long enough for the finished cord");
  });
  test("1 March opens with the swallow and the child pinning charms, then the coat of the day; other days start with the coat", () => {
    const p0 = plan(ctx("day"));
    assert.equal(p0.martisor, true);
    assert.deepEqual([1, 2, 3, 4, 5].map((n) => dayStep(p0, n)), ["martisor", "shed", "martisor", "walk", "martisor"]);
    const p3 = plan(ctx("day", { dayIndex: 3 }));
    assert.equal(p3.martisor, false);
    assert.deepEqual([1, 2, 3].map((n) => dayStep(p3, n)), ["shed", "walk", "walk"]);
    const p8 = plan(ctx("day", { dayIndex: 8 }));
    assert.deepEqual([1, 2, 3].map((n) => dayStep(p8, n)), ["shed", "rest", "rest"]);
  });
  test("Baba Dochia: all nine coats on 1 March, one fewer each day; the shed coats hang on the cards; in her blouse on the 9th, sitting, mucenici", () => {
    for (let d = 0; d <= 8; d++) {
      const p = plan(ctx("day", { dayIndex: d }));
      assert.equal(p.coatsStart, 9 - d, `day ${d}`);
      assert.equal(p.coatsEnd, 8 - d);
      assert.equal(p.hung, d, "one coat already hanging for every day before");
      assert.equal(p.sit, d === 8);
      assert.equal(p.mucenici, d === 8);
    }
    assert.equal(coatsAtStart(0), 9);
    assert.equal(coatsAfter(8), 0);
  });
  test("8 March (another season's day) skipped: the count goes by the date, so 9 March still ends in the blouse", () => {
    const p7 = plan(ctx("day", { dayIndex: 7 })), p8 = plan(ctx("day", { dayIndex: 8 }));
    assert.equal(p8.coatsStart, p7.coatsEnd, "the 9th starts where the 8th would have ended");
    assert.equal(p8.hung, 8, "the coat of the 8th is on its peg");
    assert.equal(p8.coatsEnd, 0);
  });
  test("charms: two to start on 1 March (the child pins more), a few on the days after; they thin out in the afterglow", () => {
    assert.equal(charmsAtStart("day", 0), 2);
    assert.ok(charmsAtStart("day", 4) >= 2);
    assert.ok(charmsAtStart("after", 0) > charmsAtStart("after", 1));
    assert.ok(charmsAtStart("after", 1) >= 1);
    assert.equal(charmsAtStart("lead", 0), 0);
  });
  test("afterglow: crocuses join the snowdrops on the 10th, violets on the 11th; the stork flies in on the 10th, the nest complete on the 11th", () => {
    const has = (list, f) => list.includes(f);
    const a0 = flowerPlan("after", 0), a1 = flowerPlan("after", 1);
    assert.ok(has(a0, 5) && !a0.some((f) => f >= 6), "crocus first");
    assert.ok(a1.some((f) => f >= 6), "violets next");
    const p0 = plan(ctx("after", { daysFromDay: 1 })), p1 = plan(ctx("after", { dayIndex: 1, daysFromDay: 2 }));
    assert.deepEqual([p0.storkFlies, p0.nest], [true, 1]);
    assert.deepEqual([p1.storkFlies, p1.nest], [false, 2]);
    assert.equal(plan(ctx("after", { phase: "night" })).sleep, true);
  });
});

describe("Mărțișor: weather and daylight", () => {
  const m = (family, band, phase, condition = "x") => mood({ family, band, phase, condition });
  test("rain and storm: the coat over her head", () => {
    assert.equal(m("rain", "cool", "afternoon"), "rain");
    assert.equal(m("storm", "cold", "night", "lightning-rainy"), "rain");
  });
  test("snow, or frost: she shivers and grumbles (and reaches for the coat)", () => {
    assert.equal(m("snow", "cold", "morning"), "cold");
    assert.equal(m("clear", "freezing", "morning", "sunny"), "cold");
    assert.equal(m("cloudy", "freezing", "afternoon"), "cold");
  });
  test("wind: the coat blows off (windy conditions only)", () => {
    assert.equal(m("partly", "mild", "afternoon", "windy"), "wind");
    assert.equal(m("partly", "mild", "afternoon", "windy-variant"), "wind");
    assert.equal(m("partly", "mild", "afternoon", "partlycloudy"), "sun");
  });
  test("fog or night: she peers about with a lantern on her staff", () => {
    assert.equal(m("fog", "cool", "morning"), "lantern");
    assert.equal(m("clear", "cool", "night"), "lantern");
    assert.equal(plan({ part: "day", dayIndex: 2, phase: "night", family: "clear", band: "cool", condition: "clear-night" }).lantern, true);
    assert.equal(plan({ part: "lead", dayIndex: 0, phase: "dusk", family: "fog", band: "cool", condition: "fog" }).lantern, true);
  });
  test("sun: she fans herself and sheds the coat happily; a grey day: a shrug", () => {
    assert.equal(m("clear", "cool", "afternoon", "sunny"), "sun");
    assert.equal(m("clear", "cold", "dawn", "sunny"), "sun");
    assert.equal(m("cloudy", "cool", "afternoon"), "plain");
  });
  test("swallows fly over only on a fine, not freezing day", () => {
    const p = (o) => plan({ part: "day", dayIndex: 3, phase: "afternoon", family: "clear", band: "cool", condition: "sunny", ...o }).swallows;
    assert.equal(p({}), true);
    assert.equal(p({ family: "rain" }), false);
    assert.equal(p({ phase: "night" }), false);
    assert.equal(p({ band: "freezing" }), false);
  });
});

describe("Mărțișor: sprites", () => {
  test("Baba Dochia: 12 frames (walk ×4, jump, slip, stand, fan ×2, hug, reach, sit) of 26 × 24 for every coat count 0–9", () => {
    assert.equal(BABA.length, 10);
    for (const frames of BABA) { assert.equal(frames.length, 12); assert.deepEqual(size(frames), [BW, BH]); }
    assert.deepEqual(F, { stand: 6, fan: 7, fan2: 8, hug: 9, reach: 10, sit: 11 });
  });
  test("one coat fewer each day: she is visibly slimmer coat by coat (very round with nine)", () => {
    for (let n = 1; n <= 9; n++) assert.ok(widest(n) >= widest(n - 1), `${n}`);
    assert.ok(widest(9) - widest(0) >= 4);
    for (let n = 2; n <= 9; n++) assert.ok(ink(BABA[n][F.stand]) > ink(BABA[n - 1][F.stand]), `more of her with ${n} coats`);
    for (let n = 1; n <= 9; n++) assert.ok(torsoWidth(BABA[n][F.stand]) >= torsoWidth(BABA[n - 1][F.stand]), `no slimmer with ${n} coats`);
    assert.ok(torsoWidth(BABA[9][F.stand]) >= torsoWidth(BABA[0][F.stand]) + 8, "very round on 1 March");
    assert.ok(span(BABA[9][F.stand]) <= BW);
  });
  test("costume: basma, grey fringe, rosy cheeks; cojoc (leather, fleece trim, red flowers) with coats, the embroidered ie and dark fotă without", () => {
    for (const frames of BABA) {
      const f = frames[F.stand];
      assert.ok(f[TOP].includes("h") && f[TOP + 2].includes("j") && f[TOP + 4].includes("m"));
    }
    for (let n = 1; n <= 9; n++) { const f = BABA[n][F.stand]; assert.ok(has(f, "c") && has(f, "f") && has(f, "r"), `${n}`); }
    const blouse = BABA[0][F.stand];
    assert.ok(!has(blouse, "c") && has(blouse, "w") && has(blouse, "r"), "the ie");
    assert.ok(blouse[TOP + 15].includes("k"), "the fotă");
  });
  test("the staff in her hand while standing and walking, laid down when she sits; eyes shut when shivering or content", () => {
    for (const frames of BABA) {
      for (let i = 0; i < F.sit; i++) assert.ok(frames[i][TOP + 10].includes("b"), `staff in frame ${i}`);
      assert.ok(!frames[F.sit].slice(TOP, TOP + 15).some((r) => r[staffXFor(frames[F.stand])] === "b"), "no upright staff when sitting");
      assert.ok(frames[F.hug][TOP + 3].includes("kk"), "squinting in the cold");
    }
    for (const n of [0, 5, 9]) assert.equal(staffX(n), CX + widest(n) + 2);
  });
  test("the walk frames differ in the legs only; fan frames wave a white kerchief by her face", () => {
    const f = BABA[4];
    for (let i = 1; i < 4; i++) assert.deepEqual(f[i].slice(0, TOP + 17), f[0].slice(0, TOP + 17));
    assert.notDeepEqual(f[0].slice(TOP + 17), f[1].slice(TOP + 17));
    assert.ok(has(f[F.fan].slice(0, TOP + 6), "n") && has(f[F.fan2].slice(0, TOP + 6), "n"));
    assert.notDeepEqual(f[F.fan], f[F.fan2]);
    assert.ok(f[F.reach][TOP + 7].endsWith("s"), "her hand reaching out");
  });
  test("overlays on her outlined grid: the coat held overhead (with arms up), snow on her head and shoulders", () => {
    for (let n = 0; n <= 9; n++) {
      assert.deepEqual(size(ROOF[n]), [BW + 2, BH + 2]);
      assert.deepEqual(size(SNOW_ON[n]), [BW + 2, BH + 2]);
      assert.ok(has(ROOF[n][0], "c") && has(ROOF[n][0], "o"), "the coat, outlined");
      assert.ok(ROOF[n][0].slice(0, 2).join("").includes("c"), "held above her head");
      assert.ok(has(SNOW_ON[n][0], "n"));
      assert.equal(ART[`roof${n}`].ring, false);
    }
    assert.ok(ROOF[9][0][1].indexOf("c") < ROOF[0][0][1].indexOf("c"), "a bigger coat over a rounder Baba");
  });
  test("the sheep: 12 × 9, stand / graze ×2 / walk ×4 / jump / lying down; the snow strips on the same grid", () => {
    assert.equal(SHEEP.length, 9);
    assert.deepEqual(size(SHEEP), [12, 9]);
    assert.deepEqual(SH, { stand: 0, graze: 1, graze2: 2, walk: 3, jump: 7, lie: 8 });
    assert.ok(SHEEP.every((f) => has(f, "n")));
    assert.ok(SHEEP[SH.stand][3].includes("k") && SHEEP[SH.graze][6].includes("k"), "head up, head down");
    assert.ok(!SHEEP[SH.lie].slice(7).join("").includes("q"), "no legs while lying down");
    assert.deepEqual(size(ART.sheepSnow.frames), [14, 11]);
  });
  test("the child: 11 × 16, striped red-and-white cap, a mărțișor on her coat; sitting and twisting (2 frames), then holding it up", () => {
    assert.equal(CHILD.length, 6);
    assert.deepEqual(size(CHILD), [11, 16]);
    assert.ok(CHILD[0][3].includes("rn") && CHILD[0][9].includes("rnn"));
    assert.equal(CHILD_SIT.length, 3);
    assert.deepEqual(size(CHILD_SIT), [13, 13]);
    assert.notDeepEqual(CHILD_SIT[0], CHILD_SIT[1]);
    assert.ok(CHILD_SIT[2].slice(2, 7).every((r) => r[10] !== "."), "arm raised");
  });
  test("the cord: two strands, red and white, twisted", () => {
    const [a, b] = CORD[0];
    assert.ok(/^(rrnn|nnrr|rnnr|nrrn)/.test(a));
    for (let x = 0; x < a.length; x++) assert.notEqual(a[x], b[x], `strands cross at ${x}`);
  });
  test("charms: five kinds (7 × 9), each on a pin with a red-and-white bow", () => {
    assert.equal(CHARMS.length, 5);
    for (const [f] of CHARMS) {
      assert.deepEqual(size([f]), [7, 9]);
      assert.equal(f[0], "...k...");
      assert.ok(f.slice(1, 4).join("").includes("r") && f.slice(1, 4).join("").includes("n"));
    }
    const charms = CHARMS.map(([f]) => f.slice(4).join(""));
    assert.equal(new Set(charms).size, 5);
  });
  test("flowers: shoot → leaves → bud → open; crocus and violet only in their frames; snowy: stems through a mound", () => {
    assert.equal(FLOWERS.length, 8);
    assert.deepEqual(size(FLOWERS), [11, 12]);
    assert.ok(ink(FLOWERS[0]) < ink(FLOWERS[1]) && ink(FLOWERS[1]) < ink(FLOWERS[2]));
    FLOWERS.forEach((f, i) => assert.equal(has(f, "nnn"), i >= OPEN && i < 7, `frame ${i}: a snowdrop open`));
    assert.ok(FLOWERS.every((f, i) => has(f, "z") === (i === 5 || i === 7)), "crocus");
    assert.ok(FLOWERS.every((f, i) => has(f, "pp.pp") === (i === 6 || i === 7)), "violet");
    assert.ok(FLOWERS_SNOW.every((f) => !f[11].includes(".")));
  });
  test("a snowdrop reads as a snowdrop: a white bell 3 wide and 4 tall under a green cap, hanging from its arched stem", () => {
    for (const i of [OPEN, OPEN + 1]) {
      const f = FLOWERS[i], y = f.findIndex((r) => r.startsWith("nnn"));
      assert.ok(y > 0, `frame ${i}: a bell`);
      for (let k = 0; k < 3; k++) assert.equal(f[y + k].slice(0, 3), "nnn", `frame ${i}: bell row ${k}`);
      assert.equal(f[y + 3][0] + f[y + 3][2], "nn", `frame ${i}: the outer petals' tips`);
      assert.match(f[y + 3][1], /[xe]/, `frame ${i}: the green tip between them`);
      assert.match(f[y - 1][1], /[xe]/, `frame ${i}: the green cap above`);
    }
  });

  test("the coats on their pegs: three embroideries (11 × 10), sleeves dangling; the coat in flight", () => {
    assert.equal(COATS.length, 3);
    for (const [f] of COATS) { assert.deepEqual(size([f]), [11, 10]); assert.equal(f[0][5], "a"); assert.ok(has(f, "c") && has(f, "f")); }
    assert.deepEqual(COATS.map(([f]) => f[4][3]), ["r", "u", "e"]);
    assert.deepEqual(size(COAT_FLY), [9, 6]);
  });
  test("the swallow (13 × 8, forked tail, red throat, white belly); on 1 March with a long twisted cord (47 × 13); three back from the south", () => {
    assert.deepEqual(size(SWALLOW), [13, 8]);
    assert.ok(SWALLOW.every((f) => has(f, "t") && has(f, "r") && has(f, "n") && f[3].startsWith("tt")));
    assert.equal(CORD_SWALLOW.length, 2);
    assert.deepEqual(size(CORD_SWALLOW), [47, 13]);
    for (const f of CORD_SWALLOW) assert.ok(f.join("").split("r").length > 20 && f.join("").split("n").length > 20, "a long red-and-white cord");
    assert.notDeepEqual(CORD_SWALLOW[0], CORD_SWALLOW[1]);
    assert.deepEqual(size(SWALLOWS), [34, 14]);
  });
  test("the stork: 14 × 12 (stand, clattering, asleep), a nest that grows in three stages, the stork flying in with a twig", () => {
    assert.equal(STORK.length, 3);
    assert.deepEqual(size(STORK), [14, 12]);
    assert.ok(STORK[0][2].endsWith("rrrrr"), "a long red beak");
    assert.ok(STORK.every((f) => has(f, "k") && has(f, "n")));
    assert.equal(NEST.length, 3);
    assert.ok(ink(NEST[0]) < ink(NEST[1]) && ink(NEST[1]) < ink(NEST[2]));
    assert.deepEqual(size(STORK_FLY), [28, 9]);
    assert.ok(STORK_FLY.every((f) => has(f, "bbbbb")), "the twig");
  });
  test("mucenici: figure-eight pastries with honey on a plate", () => {
    assert.deepEqual(size([MUCENICI]), [16, 7]);
    assert.ok(MUCENICI.slice(0, 5).join("").split("l").length - 1 >= 18 && has(MUCENICI, "y"));
    assert.equal(MUCENICI[5], "n".repeat(16));
  });
  test("coat pegs: the scene card's right corner first (today's coat), then other cards' right corners, then left corners", () => {
    const k = (left, top, width, el) => ({ left, top, width, el });
    const a = k(0, 120, 150, "a"), b = k(170, 120, 150, "b"), c = k(0, 260, 320, "c");
    const slots = coatSlots([a, b, c], "c");
    assert.deepEqual(slots.map((s) => [s.el, s.side]), [["c", 1], ["a", 1], ["b", 1], ["a", -1], ["b", -1], ["c", -1]]);
    assert.ok(torsoHw(9, 4) > torsoHw(0, 4));
  });
});

test("draws on the core's grid (grid, px, hl, line, out), with no grid of its own", () => {
  const src = readFileSync(new URL("../../../src/seasons/martisor-ro.js", import.meta.url), "utf8");
  assert.doesNotMatch(src, /\b(function|const|let)\s+(grid|put|rowsOf)\b/);
  assert.doesNotMatch(src, /\bg\.(set|row|line|rows)\(/);
});
