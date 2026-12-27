// Boboteaza and Sf. Ion: the dates (lead-up 4–5 Jan, the days 6–7 Jan,
// afterglow 8–9 Jan), which scene plays when, the weather choices (ice,
// shivering, a mild winter), the card choices and the sprite data (the
// small plain wooden cross the swimmers race for; the winner holds it up,
// the others clap; the river and the swimmers in it big enough to read; the mug).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("boboteaza-ro");
const I = S.internals;
// Boboteaza alone: other holidays must not change these tests; the overlaps are the conformance suite's.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Boboteaza on the calendar", () => {
  test("lead-up 4–5 Jan, Boboteaza 6 Jan and Sf. Ion 7 Jan, afterglow 8–9 Jan", () => {
    assert.equal(beat(2027, 1, 3), null);
    assert.deepEqual(beat(2027, 1, 4), ["boboteaza-ro", "lead", 0]);
    assert.deepEqual(beat(2027, 1, 5), ["boboteaza-ro", "lead", 1]);
    assert.deepEqual(beat(2027, 1, 6), ["boboteaza-ro", "day", 0]);
    assert.deepEqual(beat(2027, 1, 7), ["boboteaza-ro", "day", 1]);
    assert.deepEqual(beat(2027, 1, 8), ["boboteaza-ro", "after", 0]);
    assert.deepEqual(beat(2027, 1, 9), ["boboteaza-ro", "after", 1]);
    assert.equal(beat(2027, 1, 10), null);
  });
  test("every year the same (2026–2045), the first and last day of every part", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.deepEqual([4, 5, 8, 9].map((d) => beat(y, 1, d).slice(1)), [["lead", 0], ["lead", 1], ["after", 0], ["after", 1]], `${y}`);
      assert.deepEqual(beat(y, 1, 6), ["boboteaza-ro", "day", 0], `${y}`);
      assert.deepEqual(beat(y, 1, 7), ["boboteaza-ro", "day", 1], `${y}`);
      assert.equal(beat(y, 1, 3), null, `${y}`);
      assert.equal(beat(y, 1, 10), null, `${y}`);
    }
  });
  test("countdown and count-up; seasonal_preview picks each beat", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-07-01" } })); return [b.part, b.dayIndex, b.daysToDay, b.daysFromDay]; };
    assert.deepEqual(pick("boboteaza-ro:lead"), ["lead", 0, 2, 0]);
    assert.deepEqual(pick("boboteaza-ro:lead:1"), ["lead", 1, 1, 0]);
    assert.deepEqual(pick("boboteaza-ro:day"), ["day", 0, 0, 0]);
    assert.deepEqual(pick("boboteaza-ro:day:1"), ["day", 1, 0, 0]);
    assert.deepEqual(pick("boboteaza-ro:after"), ["after", 0, 0, 1]);
    assert.deepEqual(pick("boboteaza-ro:after:1"), ["after", 1, 0, 2]);
  });
  test("snow caps in snow only", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    for (const f of ["clear", "rain", "fog", "cloudy"]) assert.equal(S.caps({ family: f }), false, f);
  });
});

describe("Boboteaza: the story's beats", () => {
  const scenes = (ctx) => [1, 2, 3, 4].map((p) => I.sceneFor(ctx, p));
  test("each part tells its own beat, two scenes taking turns", () => {
    assert.deepEqual(scenes({ part: "lead", dayIndex: 0 }), ["check", "groom", "check", "groom"]);
    assert.deepEqual(scenes({ part: "day", dayIndex: 0 }), ["dive", "race", "dive", "race"], "Boboteaza: the dive first (the self-test looks for the swimmers)");
    assert.deepEqual(scenes({ part: "day", dayIndex: 1 }), ["wish", "trot", "wish", "trot"], "Sf. Ion: the name day, the horses relaxed");
    assert.deepEqual(scenes({ part: "after", dayIndex: 1 }), ["tea", "stroll", "tea", "stroll"]);
  });
  const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
  test("the eve (5 Jan): the children call by day, from dawn to dusk; no ice tested, no horse groomed", () => {
    for (const phase of PHASES.slice(0, 4)) assert.deepEqual(scenes({ part: "lead", dayIndex: 1, phase }), Array(4).fill("call"), phase);
    for (const phase of PHASES) assert.ok(!scenes({ part: "lead", dayIndex: 0, phase }).includes("call"), "not on the 4th");
  });
  test("the basil goes under the pillow in the night of the eve: the evening of the 5th and the small hours of the 6th, and at no other time", () => {
    const night = (part, dayIndex, rising) => scenes({ part, dayIndex, phase: "night", rising });
    assert.deepEqual(night("lead", 1, false), Array(4).fill("basil"), "the evening of the 5th");
    assert.deepEqual(night("lead", 1, null), Array(4).fill("basil"), "a night whose half is unknown is the evening");
    assert.deepEqual(night("day", 0, true), Array(4).fill("basil"), "the small hours of the 6th");
    const rest = [night("lead", 0, false), night("lead", 0, true), night("lead", 1, true), night("day", 0, false), night("day", 1, false), night("day", 1, true),
      ...[0, 1].flatMap((d) => [night("after", d, false), night("after", d, true)]),
      ...PHASES.slice(0, 4).flatMap((phase) => ["lead", "day", "after"].flatMap((part) => [0, 1].map((dayIndex) => scenes({ part, dayIndex, phase }))))];
    for (const r of rest) assert.ok(!r.includes("basil"), r.join());
  });
  test("no water is poured over Ion: no bucket in the art, the code or the text; the text names no river custom of 7 January", () => {
    const read = (f) => readFileSync(new URL(`../../../${f}`, import.meta.url), "utf8");
    assert.ok(!Object.keys(I.ART).some((k) => /bucket/i.test(k)));
    assert.doesNotMatch(read("src/seasons/boboteaza-ro.js"), /bucket/i);
    assert.doesNotMatch(read("src/about/boboteaza-ro.json"), /bucket|Transylvania|Bucovina|taken to the river/i);
    assert.match(JSON.parse(read("src/about/boboteaza-ro.json")).scenes.call, /Chiraleisa/);
  });
  test("how cold the story is: freezing, cold, cool, a mild winter", () => {
    assert.deepEqual(["freezing", "cold", "cool", "mild", "warm", "hot"].map((band) => I.chill({ band })), [2, 1, 0, -1, -1, -1]);
  });
  test("the ice grows over the lead-up, holds on the day, shrinks after; thicker when freezing; none when it is not cold", () => {
    const ice = (part, band, o = {}) => I.iceLevel({ part, band, dayIndex: 0, daysFromDay: 0, ...o });
    assert.deepEqual([ice("lead", "cold"), ice("lead", "cold", { dayIndex: 1 })], [1, 2]);
    assert.deepEqual([ice("lead", "freezing"), ice("lead", "freezing", { dayIndex: 1 })], [2, 3]);
    assert.deepEqual([ice("day", "cold"), ice("day", "freezing")], [2, 3]);
    assert.deepEqual([ice("after", "cold", { daysFromDay: 1 }), ice("after", "cold", { daysFromDay: 2 })], [2, 1]);
    assert.equal(ice("after", "freezing", { daysFromDay: 2 }), 3, "still freezing: the ice holds");
    for (const band of ["cool", "mild", "warm", "hot"]) for (const part of ["lead", "day", "after"]) assert.equal(ice(part, band), 0, `${part} ${band}`);
    // the knock tightens the frost only from 5 Jan, so 4 and 5 Jan never look the same
    const top = (o) => I.iceTop({ part: "lead", band: "freezing", daysFromDay: 0, ...o });
    assert.ok(top({ dayIndex: 0 }) < ice("lead", "freezing", { dayIndex: 1 }) + 1 && top({ dayIndex: 0 }) === ice("lead", "freezing"));
    assert.equal(top({ dayIndex: 1 }), 4);
  });
  test("ribbons in the mane: none on 4 January, one before dawn on the 5th", () => {
    assert.deepEqual([I.ribbonsAt({ daysToDay: 2 }), I.ribbonsAt({ daysToDay: 1 })], [0, 1]);
  });
  test("icicles: none at level 0, more with every level, inside the card, the same for the same card", () => {
    assert.deepEqual(I.icicleRow(300, 7, 0), []);
    const n = [1, 2, 3, 4].map((l) => I.icicleRow(300, 7, l).length);
    for (let i = 1; i < n.length; i++) assert.ok(n[i] > n[i - 1], `level ${i + 1}: ${n}`);
    for (const ic of I.icicleRow(300, 7, 4)) { assert.ok(ic.x >= 6 && ic.x < 290, `${ic.x}`); assert.ok([0, 1, 2].includes(ic.k)); }
    assert.deepEqual(I.icicleRow(300, 7, 3), I.icicleRow(300, 7, 3));
    const long = (l) => I.icicleRow(1000, 3, l).filter((ic) => ic.k === 2).length / I.icicleRow(1000, 3, l).length;
    assert.ok(long(3) > long(1), "longer icicles as the frost hardens");
  });
});

describe("Boboteaza: cards", () => {
  const c = (left, top, width, height = 60, el = {}) => ({ left, top, width, height, el, l: left, r: left + width });
  test("climbCard: a low card over the cross, not one under the river", () => {
    const a = c(0, 200, 300), low = c(320, 600, 300), lowFar = c(800, 640, 300), under = c(0, 760, 300);
    assert.equal(I.climbCard([a, low, lowFar, under], 450, 800), low, "over the cross");
    assert.equal(I.climbCard([a, low, lowFar, under], 300, 800), low, "the nearer of the lowest two");
    assert.equal(I.climbCard([under], 100, 800), null);
  });
});

describe("Boboteaza: sprites", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length, frames.length];
  test("characters at Santa's scale: villagers 16 × 17, swimmers 12 × 17, horse and rider 24 × 20", () => {
    assert.deepEqual(size(I.VILLAGER), [16, 17, 12]);
    assert.deepEqual(size(I.ION), [16, 17, 12]);
    assert.deepEqual(size(I.IOANA), [16, 17, 10]);
    for (const f of I.CHILD) assert.deepEqual(size(f), [12, 15, 9], "the children are smaller");
    assert.deepEqual(size(I.DOOR), [18, 20, 4]);
    assert.deepEqual(size(I.BED), [32, 20, 5]);
    assert.deepEqual(size(I.SWIMMER), [12, 17, 9]);
    assert.deepEqual(size(I.SWIMMER_HAT), [12, 17, 9], "the hat comes off on the same frame grid");
    assert.deepEqual(size(I.BLANKET), [12, 17, 3]);
    assert.deepEqual(size(I.HORSE), [24, 20, 6]);
    assert.deepEqual(size(I.GROOM_HORSE), [24, 20, 8], "0–3 ribbons, tail still / swishing");
  });
  test("walk cycles bob: the passing frames ride 1 px higher", () => {
    for (const fs of [I.VILLAGER, I.SWIMMER_HAT]) {
      const empty = (f) => !/[^.]/.test(f[0]);
      assert.deepEqual(fs.slice(0, 4).map(empty), [true, false, true, false]);
    }
  });
  test("the cross they race for: small, plain wood (two bars, nothing on it: no figure, no other colour)", () => {
    const x = I.ART.cross.frames[0];
    assert.deepEqual([x[0].length, x.length], [8, 10], "small, and big enough to read on the river (20 × 24 px with its outline)");
    assert.match(x.join(""), /^[.Ta]*$/, "wood colours only");
    const wide = x.map((r) => r.replace(/\./g, "").length);
    assert.deepEqual(wide, [3, 3, 8, 8, 3, 3, 3, 3, 3, 3], "an upright and one crossbar");
    // wrapped in the blanket: the same top (the upright's tip and the crossbar) above a fold of the blanket's colours
    assert.deepEqual(I.CROSS_WRAP.slice(0, 3), [x[0], x[2], x[3]]);
    assert.match(I.CROSS_WRAP.slice(3).join(""), /^[mcTa]*$/);
  });
  test("in the water: the winner holds the cross up above his head, his hand on it and clear of his hair; the others clap, hands up; the stroke frames have no cross", () => {
    assert.deepEqual(size(I.SWIM), [18, 20, 5]);
    const wood = (f) => f.join("").replace(/[^T]/g, "").length;
    assert.equal(wood(I.SWIM[0]) + wood(I.SWIM[1]) + wood(I.SWIM[3]) + wood(I.SWIM[4]), 0);
    const won = I.SWIM[I.SWIM_FR.won];
    assert.ok(wood(won) >= 6, "the cross in his hand");
    const head = won.findIndex((r) => r.includes("aaaa."));
    assert.ok(won.slice(0, head).join("").includes("TTTTTaTT"), "held up high, the crossbar above his head");
    const foot = won.reduce((y, r, i) => (/T/.test(r) ? i : y), -1);
    assert.ok(head - foot >= 3, "his arm between the cross and his hair");
    assert.match(won[foot], /sT/, "his hand on it");
    // the others: the swimming rows below the hands are the same; the hands open, then together
    const [open, shut] = [I.SWIM[I.SWIM_FR.clap], I.SWIM[I.SWIM_FR.clap + 1]];
    assert.deepEqual(open.slice(7), shut.slice(7));
    assert.equal(open[6], "......s......s....");
    assert.equal(shut[5], "........ssss......", "the hands meet");
  });
  test("the dive reads on the river: a 44 px band, the swimmers waist-deep with head, shoulders and the suit's top above the water", () => {
    assert.ok(I.WAVES.length * 2 >= 44, `the river ${I.WAVES.length * 2} px tall`);
    assert.ok(I.WAVES.length * 2 > (I.SWIM[0].length - I.SWIM_WET) * 2 + 8, "the river covers the swimmers from the waist down");
    for (const [i, f] of I.SWIM.entries()) {
      const top = f.findIndex((r) => /[as]/.test(r) && r.includes("aaaaa")), dry = I.SWIM_WET - top;
      assert.ok(dry >= 9, `frame ${i}: ${dry} rows (${dry * 2} px) of the swimmer above the water`);
      assert.ok(f.slice(I.SWIM_WET).every((r) => /^[.Ans]*$/.test(r)), `frame ${i}: only the suit and the arms under the water line`);
    }
    assert.deepEqual(I.SPLASH.map((f) => [f[0].length, f.length]), [[12, 12], [12, 12], [12, 12]], "the splash: crown, column, drops");
    assert.ok(I.SPLASH[1][0].includes("i"), "the column rises the splash's full height");
  });
  test("the warm-up's mug reads as a mug: white enamel, a blue rim, the tea, a handle; at the mouth when sipping", () => {
    const [hold, sip] = I.SIT;
    const count = (f, ch) => f.join("").split(ch).length - 1;
    for (const f of [hold, sip]) assert.ok(count(f, "w") >= 12 && count(f, "u") >= 2 && count(f, "h") >= 2, f.join("/"));
    const rim = (f) => f.findIndex((r) => r.includes("uhhu"));
    assert.ok(rim(sip) < rim(hold) && rim(sip) <= 5, "raised to the mouth");
  });
  test("the children call with the mouth open and the hand up; at rest it is shut", () => {
    for (const f of I.CHILD) {
      for (const k of [I.CF.call, I.CF.ring]) assert.match(f[k].join(""), /dd/);
      assert.doesNotMatch(f[I.CF.stand].join(""), /d/);
    }
  });
  test("the basil: tied with red thread in the girl's hand, then under the pillow for good", () => {
    const green = (f) => f.join("").replace(/[^ep]/g, "").length;
    assert.ok(green(I.BED[0]) >= 25 && I.BED[0].slice(0, 9).join("").includes("rrr"), "the sprig held up");
    for (const f of I.BED.slice(1)) assert.ok(green(f) >= 6 && !/[ep]/.test(f.slice(0, 13).join("")), "its tips under the pillow");
  });
  test("ribbons go into the mane one by one", () => {
    const red = (f) => f.join("").split("r").length - 1;
    const n = [0, 2, 4, 6].map((i) => red(I.GROOM_HORSE[i]));
    assert.equal(n[0], 0);
    assert.ok(n[1] > 0 && n[3] > n[1]);
  });
  test("recolour keeps the grid's size", () => {
    assert.deepEqual(I.recolour(["ab", "ab"], [["a", "c"]], [1]), ["ab", "cb"]);
  });
  test("every sprite uses the season's palette and has same-size frames", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const ok = new Set([".", ...Object.keys(d.pal)]), [w, h] = size(d.frames);
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const row of f) { assert.equal(row.length, w, name); for (const ch of row) assert.ok(ok.has(ch), `${name}: ${ch}`); }
      }
    }
  });
});
