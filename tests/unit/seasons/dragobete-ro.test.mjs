// Dragobete: the window on the calendar (lead-up 22–23 Feb, the day 24 Feb,
// afterglow 25–26 Feb), the beat each part plays, what the weather and the
// daylight change, and the sprite rules (folk costume, the hand-in-hand
// couple, the tits, the nest growing, the flowers).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("dragobete-ro");
const {
  ART, LAD, GIRL_UP, SUITOR, MAIDEN, COUPLE, TIT, HEN, NEST, NEST_SNOW, FLOWERS, FLOWERS_SNOW, POSY, HEART, FLOCK,
  SIT, SING, FLAP, FLUFF, SLEEP, NEST_DONE, PICKED, pickable, weatherOf, flowerPlan, nestBase, leadGap, plan,
} = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const size = (frames) => [frames[0][0].length, frames[0].length];
const ink = (f) => f.join("").replace(/\./g, "").length;
const has = (f, ch) => f.join("").includes(ch);

describe("Dragobete on the calendar", () => {
  test("lead-up 22–23 Feb, the day 24 Feb, afterglow 25–26 Feb, every year (leap years too)", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 2, 21), null, `${y}-02-21`);
      assert.deepEqual(beat(y, 2, 22), ["dragobete-ro", "lead", 0]);
      assert.deepEqual(beat(y, 2, 23), ["dragobete-ro", "lead", 1]);
      assert.deepEqual(beat(y, 2, 24), ["dragobete-ro", "day", 0]);
      assert.deepEqual(beat(y, 2, 25), ["dragobete-ro", "after", 0]);
      assert.deepEqual(beat(y, 2, 26), ["dragobete-ro", "after", 1]);
      assert.equal(beat(y, 2, 27), null, `${y}-02-27`);
    }
  });
  test("countdown and afterglow counters", () => {
    const b = T.resolveDate(T.DAY.num(2027, 2, 23), [S]);
    assert.deepEqual([b.partDays, b.daysToDay], [2, 1]);
    const a = T.resolveDate(T.DAY.num(2027, 2, 26), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("through the card with the others switched off; seasons: { dragobete-ro: false } turns it off", () => {
    const at = (date, cfg = only("dragobete-ro")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-02-24"), ["dragobete-ro", "day"]);
    assert.deepEqual(at("2027-02-22"), ["dragobete-ro", "lead"]);
    assert.equal(at("2027-02-24", { seasons: { ...only("dragobete-ro").seasons, "dragobete-ro": false } }), null);
  });
  test("snow caps in snow (a February season)", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "rain" }), false);
  });
});

describe("Dragobete: the beat per part", () => {
  const c = (part, phase, o = {}) => plan({ part, phase, family: "clear", band: "cool", condition: "sunny", dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });
  test("lead-up: the birds court (they sing, except at night); shoots, more of them on the second day, a first snowdrop to pick", () => {
    assert.equal(c("lead", "morning", { daysToDay: 2 }).scene, "court");
    assert.equal(c("lead", "morning").sing, true);
    assert.equal(c("lead", "night").sing, false);
    const d0 = flowerPlan("lead", 0), d1 = flowerPlan("lead", 1);
    assert.ok(d1.length > d0.length, "more shoots on the second day");
    assert.ok(d0.includes(0), "the very first shoots on 22 Feb");
    assert.ok(d0.some(pickable) && d1.some(pickable), "snowdrops for the lad to pick");
    assert.ok(d1.filter(pickable).length > d0.filter(pickable).length);
  });
  test("the birds start far apart on 22 Feb, nearer on the 23rd, never on the same card before the day", () => {
    for (const n of [2, 3, 6, 10]) {
      assert.ok(leadGap(2, n) >= leadGap(1, n));
      for (const d of [1, 2]) assert.ok(leadGap(d, n) >= 1 && leadGap(d, n) <= n - 1, `${d} ${n}`);
    }
    assert.ok(leadGap(2, 8) > leadGap(1, 8));
  });
  test("the day: the nest grows through the day (complete by night, the pair asleep); she meets him by day", () => {
    const order = ["dawn", "morning", "afternoon", "dusk"].map(nestBase);
    assert.deepEqual([...order].sort((a, b) => a - b), order, "grows from dawn to dusk");
    assert.ok(order[3] < NEST_DONE, "still twigs to bring at dusk");
    assert.equal(nestBase("night"), NEST_DONE);
    assert.deepEqual([c("day", "afternoon").scene, c("day", "afternoon").meet], ["nest", true]);
    assert.deepEqual([c("day", "night").scene, c("day", "night").meet], ["night", false]);
    assert.ok(flowerPlan("day", 0).includes(PICKED), "some already picked for the posy");
  });
  test("afterglow: the nest is full; eggs only on the second day; snowdrops in bloom, crocuses join on the 26th", () => {
    const a0 = c("after", "morning", { daysFromDay: 1 }), a1 = c("after", "afternoon", { dayIndex: 1, daysFromDay: 2 });
    assert.deepEqual([a0.scene, a0.nest, a0.eggs], ["brood", NEST_DONE, 0]);
    assert.deepEqual([a1.scene, a1.eggs], ["brood", 2]);
    assert.equal(c("after", "night", { daysFromDay: 2 }).scene, "night");
    const f0 = flowerPlan("after", 0), f1 = flowerPlan("after", 1);
    assert.ok(f0.length >= 4 && f0.every(pickable), "in bloom on several cards");
    assert.ok(f1.length > f0.length && f1.includes(5) && !f0.includes(5), "crocuses on the second day");
  });
});

describe("Dragobete: weather and daylight", () => {
  const w = (family, band, phase, condition = "x") => weatherOf({ family, band, phase, condition });
  test("snow and frost: the birds fluff up; frost: they huddle together", () => {
    assert.equal(w("snow", "cold", "morning").fluff, true);
    assert.equal(w("clear", "freezing", "morning").fluff, true);
    assert.equal(w("clear", "freezing", "morning").huddle, true);
    assert.equal(w("clear", "cool", "morning").fluff, false);
  });
  test("rain and storm: they shelter (no flock over, no wind games); night: asleep, no flock, no butterflies", () => {
    for (const f of ["rain", "storm"]) assert.deepEqual([w(f, "cool", "afternoon", "windy").shelter, w(f, "cool", "afternoon", "windy").wind, w(f, "cool", "afternoon").flock], [true, false, false]);
    const n = w("clear", "mild", "night");
    assert.deepEqual([n.sleep, n.flock, n.butterflies], [true, false, false]);
  });
  test("wind: a twig blows off (windy conditions only)", () => {
    assert.equal(w("partly", "mild", "afternoon", "windy").wind, true);
    assert.equal(w("partly", "mild", "afternoon", "windy-variant").wind, true);
    assert.equal(w("partly", "mild", "afternoon", "partlycloudy").wind, false);
  });
  test("butterflies only on a sunny or bright mild day", () => {
    assert.equal(w("clear", "mild", "afternoon").butterflies, true);
    assert.equal(w("partly", "warm", "morning").butterflies, true);
    assert.equal(w("clear", "cold", "afternoon").butterflies, false);
    assert.equal(w("cloudy", "mild", "afternoon").butterflies, false);
    assert.equal(w("clear", "mild", "dawn").butterflies, false);
  });
});

describe("Dragobete: sprites", () => {
  test("the lad: 6 frames (walk, jump, slip) of 13 × 18 in folk costume: căciulă, embroidered shirt, sheepskin vest, opinci", () => {
    assert.equal(LAD.length, 6);
    assert.deepEqual(size(LAD), [13, 18]);
    const f = LAD[0];
    assert.ok(f.slice(0, 4).every((r) => /^[.hk]+$/.test(r)), "a lamb's-wool căciulă on top");
    assert.ok(has(f, "r") && has(f, "w") && has(f, "l") && has(f, "b"));
  });
  test("the girl: braid with a red flower, embroidered ie and a dark fotă", () => {
    assert.ok(GIRL_UP.join("").includes("r") && GIRL_UP.join("").includes("k") && GIRL_UP.join("").includes("w"));
    assert.equal(MAIDEN.length, 3);
    assert.deepEqual(size(MAIDEN), [12, 18]);
    assert.ok(!has(MAIDEN[0], "n") && has(MAIDEN[1], "n") && has(MAIDEN[2], "n"), "she holds the snowdrops once given");
    assert.ok(has(MAIDEN[2], "m") && !has(MAIDEN[1], "m"), "a blush after the kiss on the cheek");
  });
  test("the meeting: he walks with the posy (4 frames), offers it, leans in (17 × 18)", () => {
    assert.equal(SUITOR.length, 6);
    assert.deepEqual(size(SUITOR), [17, 18]);
    for (let i = 0; i < 5; i++) assert.ok(has(SUITOR[i], "n"), `posy in frame ${i}`);
    assert.ok(!has(SUITOR[5], "n"), "empty-handed after giving it");
    assert.ok(POSY.join("").includes("r"), "a red thread round the posy");
  });
  test("the couple: 6 frames of 25 × 18, hands joined in every frame, her posy, the same height as the lad", () => {
    assert.equal(COUPLE.length, 6);
    assert.deepEqual(size(COUPLE), [25, 18]);
    for (const f of COUPLE) assert.equal(f[13][11], "s", "the joined hands");
    assert.ok(COUPLE.every((f) => has(f, "n")));
  });
  test("snow overlays sit on the outlined grid", () => {
    for (const [base, ov] of [[LAD, ART.ladSnow.frames], [COUPLE, ART.coupleSnow.frames]]) {
      assert.deepEqual(size(ov), [base[0][0].length + 2, base[0].length + 2]);
      assert.equal(ov.length, base.length);
      assert.equal(ART.ladSnow.ring, false);
    }
  });
  test("the great tits: 10 × 9, sit / sing / two flaps / fluffed / asleep; cock bold black stripe, hen paler", () => {
    for (const b of [TIT, HEN]) { assert.equal(b.length, 6); assert.deepEqual(size(b), [10, 9]); }
    assert.deepEqual([SIT, SING, FLAP, FLUFF, SLEEP], [0, 1, 2, 4, 5]);
    assert.ok(TIT.every((f) => has(f, "y")) && HEN.every((f) => !has(f, "y") && has(f, "f")));
    assert.ok(TIT.every((f) => has(f, "n")), "white cheeks");
    assert.ok(ink(TIT[FLUFF]) >= ink(TIT[SIT]) - 2, "fluffed up: as round as sitting");
    assert.ok(TIT[SIT][2].includes("n") && !TIT[SLEEP].join("").replace(/kkkkk/, "").includes("knk"), "eye shut when asleep");
  });
  test("the nest grows twig by twig to full, then shows one or two eggs; snowy rim in snow", () => {
    assert.equal(NEST.length, 8);
    assert.deepEqual(size(NEST), [16, 8]);
    for (let s = 1; s <= NEST_DONE; s++) assert.ok(ink(NEST[s]) > ink(NEST[s - 1]), `stage ${s} adds twigs`);
    assert.ok(NEST.slice(0, 6).every((f) => !has(f, "E")) && has(NEST[6], "E") && ink(NEST[7]) > ink(NEST[6]));
    // Each egg 5 wide and 3 tall over the full rim (was a 2 × 2 dot), cream, speckled and shaded.
    const shell = (f) => f.slice(0, 3).join("").split("").filter((ch) => "EFd".includes(ch)).length;
    assert.ok(shell(NEST[6]) >= 12 && shell(NEST[7]) >= 24, `shell over the rim: ${shell(NEST[6])}, ${shell(NEST[7])}`);
    assert.ok(has(NEST[6].slice(0, 3), "d") && has(NEST[6], "F"), "speckles and a shaded side");
    assert.equal(NEST[6][3], NEST[NEST_DONE][3], "the rim stays whole in front of them");
    assert.ok(has(NEST_SNOW[NEST_DONE], "n") && !has(NEST[NEST_DONE], "n"));
  });
  test("flowers: shoot → leaves → bud → open; crocus only in its frame; picked: no flower left; snowy: stems through a mound", () => {
    assert.equal(FLOWERS.length, 7);
    assert.deepEqual(size(FLOWERS), [11, 12]);
    assert.ok(ink(FLOWERS[0]) < ink(FLOWERS[1]) && ink(FLOWERS[1]) < ink(FLOWERS[2]));
    for (let i = 0; i < FLOWERS.length; i++) assert.equal(pickable(i), has(FLOWERS[i], "nnn"), `frame ${i}: open snowdrop iff pickable`);
    assert.ok(!has(FLOWERS[PICKED], "n"));
    assert.ok(FLOWERS.every((f, i) => has(f, "c") === (i === 5)));
    assert.ok(FLOWERS_SNOW.every((f) => !f[11].includes(".") && f[11].includes("n") && /[ie]/.test(f[11] + f[10])), "snow round the stems");
  });
  test("a snowdrop reads as a snowdrop: a white bell 3 wide and 4 tall under a green cap, hanging from its arched stem", () => {
    for (const i of [3, 3 + 1]) {
      const f = FLOWERS[i], y = f.findIndex((r) => r.startsWith("nnn"));
      assert.ok(y > 0, `frame ${i}: a bell`);
      for (let k = 0; k < 3; k++) assert.equal(f[y + k].slice(0, 3), "nnn", `frame ${i}: bell row ${k}`);
      assert.equal(f[y + 3][0] + f[y + 3][2], "nn", `frame ${i}: the outer petals' tips`);
      assert.match(f[y + 3][1], /[ie]/, `frame ${i}: the green tip between them`);
      assert.match(f[y - 1][1], /[ie]/, `frame ${i}: the green cap above`);
    }
  });

  test("the twig the wind takes off the nest is big enough to follow: 11 × 4 (was 7 × 3), forked, with a bud", () => {
    const [f] = ART.twig.frames;
    assert.deepEqual(size([f]), [11, 4]);
    assert.ok(ink(f) >= 14 && has(f, "x") && has(f, "i"));
  });
  test("small things: a heart for the one moment, pairs in the flock", () => {
    assert.deepEqual(size([HEART]), [5, 4]);
    assert.equal(FLOCK.length, 2);
    assert.deepEqual(size(FLOCK), [42, 14]);
    assert.ok(ART.flock.frames === FLOCK && ART.heart.frames[0] === HEART);
  });
});
