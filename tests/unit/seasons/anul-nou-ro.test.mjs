// Anul Nou: the window on the calendar (lead-up 29–30 Dec, the days 31 Dec
// and 1 Jan, afterglow 2–3 Jan, across the turn of the year), the beat each
// part plays (the midnight family's beat: the evening of the 31st is the eve,
// the small hours of 1 Jan still the fireworks), the fireworks' colours, the
// clock's card, and the sprite rules. The bursts, the weather's rule for
// them, the clock and the confetti are the families'
// (tests/unit/fireworks.test.mjs, tests/unit/midnight.test.mjs).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("anul-nou-ro");
const {
  ART, BOY_TOP, GIRL_TOP, SORCOVA, MAKING, MAKE_FLOWERS, SPARKS, SHAPES, FLOWER, LEFTOVERS, WITH_GLASS, NO_GLASS,
  GOAT_HEAD, GOAT_OPEN, CAPRA, CAPRA_SNOW, BEAR, BEAR_SNOW, DRUM, BUHAI, boy, girl, ploughKid, plan, windy, clockCard, KIDS, PROPS, MASKS,
} = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const size = (frames) => [frames[0][0].length, frames[0].length];
const ink = (f) => f.join("").replace(/\./g, "").length;

describe("Anul Nou on the calendar", () => {
  test("lead-up 29–30 Dec, the days 31 Dec and 1 Jan, afterglow 2–3 Jan, every year", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 12, 28), null, `${y}-12-28`);
      assert.deepEqual(beat(y, 12, 29), ["anul-nou-ro", "lead", 0]);
      assert.deepEqual(beat(y, 12, 30), ["anul-nou-ro", "lead", 1]);
      assert.deepEqual(beat(y, 12, 31), ["anul-nou-ro", "day", 0]);
      assert.deepEqual(beat(y + 1, 1, 1), ["anul-nou-ro", "day", 1]);
      assert.deepEqual(beat(y + 1, 1, 2), ["anul-nou-ro", "after", 0]);
      assert.deepEqual(beat(y + 1, 1, 3), ["anul-nou-ro", "after", 1]);
      assert.equal(beat(y + 1, 1, 4), null, `${y + 1}-01-04`);
    }
  });
  test("countdown and afterglow counters", () => {
    const l = T.resolveDate(T.DAY.num(2026, 12, 29), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [2, 2]);
    const a = T.resolveDate(T.DAY.num(2027, 1, 3), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
    const d = T.resolveDate(T.DAY.num(2027, 1, 1), [S]);
    assert.deepEqual([d.part, d.dayIndex, d.partDays], ["day", 1, 2]);
  });
  test("through the card with the others switched off; seasons: { anul-nou-ro: false } turns it off", () => {
    const at = (date, cfg = only("anul-nou-ro")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2026-12-31"), ["anul-nou-ro", "day", 0]);
    assert.deepEqual(at("2027-01-01"), ["anul-nou-ro", "day", 1]);
    assert.equal(at("2026-12-31", { seasons: { ...only("anul-nou-ro").seasons, "anul-nou-ro": false } }), null);
  });
  test("snow caps in snow (a winter season)", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "clear" }), false);
  });
});

describe("Anul Nou: the beat per part", () => {
  const c = (part, phase, o = {}) => plan({ part, phase, dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });
  test("lead-up: 29 Dec the bell and the whip rehearse, the sorcova gets its first flowers; 30 Dec the plough, more flowers", () => {
    for (const phase of ["morning", "night"]) assert.deepEqual(c("lead", phase, { daysToDay: 2 }), { scene: "rehearse", troupe: ["bell", "whip"], making: [0, 2] });
    assert.deepEqual(c("lead", "afternoon", { daysToDay: 1 }), { scene: "plough", troupe: ["plough", "bell"], making: [3, 5] });
  });
  const DAYTIME = [["dawn"], ["morning"], ["afternoon"], ["night", true]];
  test("31 Dec: Plugușorul by day, the plough, the bell and the whip, on every daylight phase", () => {
    for (const [phase, rising] of DAYTIME) assert.deepEqual(c("day", phase, { rising }), { scene: "plugusor", troupe: ["plough", "bell", "whip"], making: [5, 5] }, `${phase}: the sorcova lies finished`);
  });
  test("31 Dec at nightfall, and only then: the drummer, the goat and the bear, and Plugușorul again with the buhai", () => {
    assert.deepEqual(c("day", "dusk"), { scene: "masks", troupe: ["drum", "capra", "ursul"], stops: 2, between: ["plough", "bell", "whip", "buhai"] });
    const seen = [];
    for (const part of ["lead", "day", "after"]) for (const dayIndex of [0, 1]) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [true, false]) {
      const p = c(part, phase, { dayIndex, rising, daysToDay: 2 - dayIndex, daysFromDay: dayIndex + 1 });
      if ((p.troupe || []).some((w) => MASKS[w] && !KIDS[w])) seen.push([part, dayIndex, phase].join());
    }
    assert.deepEqual([...new Set(seen)], ["day,0,dusk"]);
  });
  test("31 Dec at night: the clock strikes and the town's volley; no rockets or fountains of the show's own", () => {
    for (const rising of [false, null]) assert.deepEqual(c("day", "night", { rising }), { scene: "fireworks", volley: 8, clock: "midnight" });
    assert.deepEqual(Object.keys(ART).filter((k) => /rocket|pad|fountain|bottle/i.test(k)), []);
    assert.ok(ART.sparklerProp, "a sparkler in a child's hand");
  });
  test("1 Jan: the small hours are still the fireworks (the clock past twelve); the sorcova in the morning only; then the children play; a last sparkler at night", () => {
    assert.deepEqual(c("day", "night", { dayIndex: 1, rising: true }), { scene: "fireworks", volley: 6, clock: "past" });
    for (const phase of ["dawn", "morning"]) assert.deepEqual(c("day", phase, { dayIndex: 1 }), { scene: "sorcova", confetti: 1 });
    for (const phase of ["afternoon", "dusk"]) assert.deepEqual(c("day", phase, { dayIndex: 1 }), { scene: "paper", troupe: ["friend", "mate"], confetti: 1, flowers: 3 }, `${phase}: over at noon`);
    assert.deepEqual(c("day", "night", { dayIndex: 1 }), { scene: "sparkler", confetti: 1, flowers: 3 }, "no fireworks on the evening of 1 Jan");
    for (const who of ["friend", "mate"]) assert.equal(KIDS[who].prop, null, "empty hands");
  });
  test("afterglow: sweeping; the confetti thins out, the glass is gone on the second day", () => {
    assert.deepEqual(c("after", "afternoon", { daysFromDay: 1 }), { scene: "sweep", confetti: 0.6, leftovers: WITH_GLASS });
    assert.deepEqual(c("after", "night", { daysFromDay: 2 }), { scene: "sweep", confetti: 0.3, leftovers: NO_GLASS });
  });
  test("fireworks only at night (by day paper poppers instead)", () => {
    for (const part of ["lead", "day", "after"]) for (const dayIndex of [0, 1]) for (const phase of ["dawn", "morning", "afternoon", "dusk"])
      assert.notEqual(c(part, phase, { dayIndex, daysToDay: 2 - dayIndex, daysFromDay: dayIndex + 1 }).scene, "fireworks", `${part} ${dayIndex} ${phase}`);
  });
});

describe("Anul Nou: weather and the fireworks' colours", () => {
  test("pairs of \"#rrggbb\" colours (red, blue, green), none whose first colour is near white; the three shapes", () => {
    assert.equal(SPARKS.length, 3);
    for (const pair of SPARKS) {
      assert.equal(pair.length, 2);
      for (const c of pair) assert.match(c, /^#[0-9a-f]{6}$/i);
      const v = parseInt(pair[0].slice(1), 16);
      assert.ok(Math.min(v >> 16, (v >> 8) & 255, v & 255) < 0xc0, `${pair[0]} is not near white`);
    }
    assert.deepEqual(SHAPES, ["ring", "double", "willow"]);
  });
  test("wind: the windy conditions", () => {
    assert.equal(windy({ condition: "windy" }), true);
    assert.equal(windy({ condition: "windy-variant" }), true);
    assert.equal(windy({ condition: "sunny" }), false);
  });
});

describe("Anul Nou: where things go", () => {
  const k = (left, top, width) => ({ left, top, width, l: left, r: left + width, el: { id: `${left},${top}` } });
  test("the clock: the first card with nothing just above its top-right corner (#6), else none (the family's first card)", () => {
    const kk = (left, top, width, height) => ({ ...k(left, top, width), height });
    const top = [kk(0, 120, 146, 60), kk(160, 120, 146, 60), kk(320, 120, 146, 140)];
    const under = [kk(0, 188, 146, 100), kk(160, 188, 146, 100), kk(320, 300, 146, 100)];
    const cards = [...top, ...under], c = clockCard([...under, ...top], cards, 24, 26);
    assert.ok(c === under[2] || top.includes(c), "the stacked cards right under another are passed over");
    assert.equal(clockCard(under, cards, 24, 26), under[2], "the one with a gap above it is taken");
    assert.equal(clockCard(under.slice(0, 2), cards, 24, 26), undefined, "every card has one just above: none");
    assert.equal(clockCard(cards, cards, 24, 26), top[0], "the first card when nothing stands above it");
  });
});

describe("Anul Nou: sprites", () => {
  test("the children: 6 frames (walk, jump, slip) of 12 × 16; the plough boy 26 × 16; snow on their hats in snow", () => {
    for (const style of ["bell", "whip", "plough", "buhai", "drum"]) for (const snow of [null, "...nnnnn...."]) {
      const fs = boy(style, { snow });
      assert.equal(fs.length, 6);
      assert.deepEqual(size(fs), [12, 16]);
      if (snow) assert.ok(fs.every((f) => f[0].includes("n")));
    }
    assert.deepEqual(size(girl()), [12, 16]);
    for (const snow of [false, true]) { const fs = ploughKid(snow); assert.equal(fs.length, 6); assert.deepEqual(size(fs), [26, 16]); }
    assert.ok(ploughKid(false).every((f) => f[10].slice(10, 15).includes("l")), "the rope runs from the plough to the boy's hand");
    assert.ok(ploughKid(false)[0].slice(6, 9).join("").includes("e"), "the plough carries a fir sprig");
  });
  test("the boys are told apart by their căciulă: fur, black, cream; the girl wears a red headscarf", () => {
    const hat = (style) => boy(style)[0][1];
    assert.notEqual(hat("bell"), hat("whip"));
    assert.notEqual(hat("whip"), hat("plough"));
    assert.ok(GIRL_TOP.slice(0, 3).every((r) => /^[.rn]+$/.test(r)));
    assert.ok(BOY_TOP.slice(0, 3).every((r) => /^[.HF]+$/.test(r)), "a plain fur hat");
  });
  test("every child named in the story has a sprite; every prop has one", () => {
    for (const K of Object.values(KIDS)) assert.ok(ART[K.key] && ART[K.key + "Snow"], K.name);
    for (const P of Object.values(PROPS)) assert.ok(ART[P.key], P.key);
  });
  test("Capra: a goat's head on a cloth, its jaw opens; Ursul: a person in a costume, the face under the bear's head, red tassels by the ears, his own boots; snow on both", () => {
    assert.deepEqual([size(CAPRA), size(BEAR)], [[20, 16], [16, 20]]);
    assert.deepEqual([CAPRA.length, BEAR.length], [8, 8]);
    assert.notDeepEqual(GOAT_HEAD, GOAT_OPEN);
    assert.notDeepEqual(CAPRA[6], CAPRA[7], "the jaw clacks");
    for (const f of BEAR) {
      assert.match(f.slice(6, 8).join(""), /ss/, "the dancer's face");
      assert.ok(f.slice(1, 4).every((r) => r.startsWith("r") || r.startsWith(".r")), "a tassel by the ear");
      assert.match(f.slice(17).join(""), /kk/, "his own boots");
    }
    for (const [plain, snowy] of [[CAPRA, CAPRA_SNOW], [BEAR, BEAR_SNOW]]) snowy.forEach((f, i) => assert.ok(f.join("").split("n").length > plain[i].join("").split("n").length));
    for (const who of ["capra", "ursul"]) assert.ok(ART[who] && ART[who + "Snow"]);
  });
  test("the drum: the stick up and on the skin; the buhai: a tub with a tuft of dark horsehair at its front", () => {
    assert.deepEqual(size(DRUM), [5, 7]);
    assert.ok(DRUM[0][0].includes("b") && !DRUM[1][0].includes("b") && DRUM[1][2].includes("b"));
    assert.ok(BUHAI.slice(2).every((r) => r.endsWith("k")));
  });
  test("the sorcova being made gains a flower per frame; the one in hand has five flowers on a stick", () => {
    assert.equal(MAKING.length, MAKE_FLOWERS.length);
    for (let i = 1; i < MAKING.length; i++) assert.ok(ink(MAKING[i]) > ink(MAKING[i - 1]), `frame ${i}`);
    assert.deepEqual(size([SORCOVA]), [7, 14]);
    assert.ok(SORCOVA.slice(7).every((r) => r === "...b..."), "the stick");
    for (const c of ["r", "u", "p", "y", "i"]) assert.ok(SORCOVA.join("").includes(c), `a ${c} flower`);
  });
  test("left after the party: hat, glass and burnt-out sparkler, then the glass is gone; flowers in four colours", () => {
    assert.deepEqual(size(LEFTOVERS), [29, 9]);
    assert.ok(LEFTOVERS[WITH_GLASS].join("").includes("g") && !LEFTOVERS[NO_GLASS].join("").includes("g"));
    assert.ok(LEFTOVERS.every((f) => f.join("").includes("p") && f.join("").includes("x")), "the hat and the sparkler stay");
    assert.equal(FLOWER.length, 4);
    assert.equal(new Set(FLOWER.map((f) => f[1])).size, 4);
  });
});
