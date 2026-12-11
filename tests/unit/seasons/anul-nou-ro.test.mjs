// Anul Nou: the window on the calendar (lead-up 29–30 Dec, the days 31 Dec
// and 1 Jan, afterglow 2–3 Jan, across the turn of the year), the beat each
// part plays (the midnight family's beat: the evening of the 31st is the eve,
// the small hours of 1 Jan still the fireworks), the fireworks' colours, the
// cards chosen for fountains and rockets, and the sprite rules. The bursts,
// the weather's rule for them, the clock and the confetti are the families'
// (tests/unit/fireworks.test.mjs, tests/unit/midnight.test.mjs).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("anul-nou-ro");
const {
  ART, BOY_TOP, GIRL_TOP, SORCOVA, MAKING, MAKE_FLOWERS, PAD, EMPTY, FOUNTAIN, UNSET, READY, SPENT, SPARKS, SHAPES, FLOWER, LEFTOVERS, WITH_GLASS, NO_GLASS,
  boy, girl, ploughKid, plan, windy, fountainCards, padCards, clockCard, bottleTop, KIDS, PROPS,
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
  test("31 Dec: Plugușorul by day (the whole troupe, wheat), rockets set up at dusk, fireworks at night", () => {
    for (const [phase, rising] of [["dawn"], ["morning"], ["afternoon"], ["night", true]]) {
      const p = c("day", phase, { rising });
      assert.equal(p.scene, "plugusor");
      assert.deepEqual(p.troupe, ["plough", "bell", "whip"]);
      assert.equal(p.grains, true);
      assert.deepEqual(p.making, [5, 5], "the sorcova lies finished");
    }
    assert.deepEqual(c("day", "dusk"), { scene: "setup", pads: 3, fountains: 2, clock: "almost" });
    for (const rising of [false, null]) {
      const p = c("day", "night", { rising });
      assert.deepEqual(p, { scene: "fireworks", pads: 3, fountains: 2, volley: 8, clock: "midnight" }, "the eve's night: the clock strikes, the bottles and then the town's volley");
    }
  });
  test("1 Jan: the small hours are still the fireworks (the clock past twelve); the sorcova among confetti by day; a late rocket or two at night", () => {
    assert.deepEqual(c("day", "night", { dayIndex: 1, rising: true }), { scene: "fireworks", pads: 3, fountains: 2, volley: 6, clock: "past" });
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.deepEqual(c("day", phase, { dayIndex: 1 }), { scene: "sorcova", confetti: 1 });
    const late = c("day", "night", { dayIndex: 1 });
    assert.equal(late.scene, "late");
    assert.ok(late.pads <= 2 && late.pads >= 1, "a rocket or two");
    assert.equal(late.volley, undefined, "no volley on the evening of 1 Jan");
  });
  test("afterglow: sweeping; the confetti thins out, the glass is gone on the second day", () => {
    assert.deepEqual(c("after", "afternoon", { daysFromDay: 1 }), { scene: "sweep", confetti: 0.6, leftovers: WITH_GLASS });
    assert.deepEqual(c("after", "night", { daysFromDay: 2 }), { scene: "sweep", confetti: 0.3, leftovers: NO_GLASS });
  });
  test("fireworks only at night (by day paper poppers instead)", () => {
    for (const part of ["lead", "day", "after"]) for (const dayIndex of [0, 1]) for (const phase of ["dawn", "morning", "afternoon", "dusk"])
      assert.ok(!["fireworks", "late"].includes(c(part, phase, { dayIndex, daysToDay: 2 - dayIndex, daysFromDay: dayIndex + 1 }).scene), `${part} ${dayIndex} ${phase}`);
  });
});

describe("Anul Nou: weather and the fireworks' colours", () => {
  test("a pair of \"#rrggbb\" colours per rocket picture (red, blue, green), none whose first colour is near white; the three shapes", () => {
    assert.equal(SPARKS.length, 3);
    for (const pair of SPARKS) {
      assert.equal(pair.length, 2);
      for (const c of pair) assert.match(c, /^#[0-9a-f]{6}$/i);
      const v = parseInt(pair[0].slice(1), 16);
      assert.ok(Math.min(v >> 16, (v >> 8) & 255, v & 255) < 0xc0, `${pair[0]} is not near white`);
    }
    assert.deepEqual(SHAPES, ["ring", "double", "willow"]);
    for (const i of [0, 1, 2]) assert.ok(ART[`rocket${i}`], `the rocket picture ${i}`);
  });
  test("wind: the windy conditions", () => {
    assert.equal(windy({ condition: "windy" }), true);
    assert.equal(windy({ condition: "windy-variant" }), true);
    assert.equal(windy({ condition: "sunny" }), false);
  });
});

describe("Anul Nou: where things go", () => {
  const k = (left, top, width) => ({ left, top, width, l: left, r: left + width, el: { id: `${left},${top}` } });
  const row = [0, 160, 320, 480, 640, 800].map((x) => k(x, 120, 146));
  const lower = [0, 160, 320, 480, 640, 800].map((x) => k(x, 300, 146));
  test("fountains: the third card from each end of the first row (the sparkler child walks inwards over them)", () => {
    assert.deepEqual(fountainCards([...lower, ...row], 2).map((c) => c.left), [320, 480]);
    assert.deepEqual(fountainCards([k(0, 120, 300), k(0, 220, 300)], 2).map((c) => c.left), [0], "one card in the first row: one fountain");
  });
  test("the clock: a card off the rockets and fountains with nothing just above its top-right corner (#6), else none (the family's first card)", () => {
    const kk = (left, top, width, height) => ({ ...k(left, top, width), height });
    const top = [kk(0, 120, 146, 60), kk(160, 120, 146, 60), kk(320, 120, 146, 140)];
    const under = [kk(0, 188, 146, 100), kk(160, 188, 146, 100), kk(320, 300, 146, 100)];
    const cards = [...top, ...under], c = clockCard(cards, cards, [top[0].el, top[1].el, top[2].el], 24, 26);
    assert.equal(c, under[2], "the stacked cards right under another are passed over; the one with a gap above it is taken");
    assert.equal(clockCard(under.slice(0, 2), cards, [], 24, 26), undefined, "every card has one just above: none");
    assert.equal(clockCard(cards, cards, [], 24, 26), top[0], "the first card when nothing stands above it");
  });
  test("rockets: lower cards with room above for the burst, spread across, never on a fountain's card", () => {
    const cones = fountainCards([...row, ...lower], 2).map((c) => c.el);
    const pads = padCards([...row, ...lower], 3, cones);
    assert.equal(pads.length, 3);
    assert.ok(pads.every((c) => c.top === 300), "below the first row");
    assert.ok(pads.every((c) => !cones.includes(c.el)));
    assert.ok(Math.max(...pads.map((c) => c.left)) - Math.min(...pads.map((c) => c.left)) >= 400, "spread across the width");
  });
  test("rockets: only on cards from where a rocket can climb, when there are any; a bottle too near the strip keeps its rocket", () => {
    const near = [0, 160, 320].map((x) => k(x, 150, 146)), far = [480, 640].map((x) => k(x, 330, 146));
    assert.deepEqual(padCards([...near, ...far], 2, [], 300).map((c) => c.left), [480, 640], "the cards with room to climb");
    assert.equal(padCards(near, 2, [], 300).length, 2, "none with room: the others (their rockets stay in the bottles)");
    const room = { y0: 140, y1: 400, bottom: 806 }, min = T.TOOLKIT.FW_CLIMB_MIN;
    assert.equal(min, 60);
    for (const y0 of [140, 160, 199]) assert.equal(bottleTop(room, y0, () => 0.5), null, `a bottle at ${y0}: no climb of ${min} px`);
    for (const y0 of [200, 260, 500, 700]) for (const r of [0, 0.5, 0.999]) {
      const y = bottleTop(room, y0, () => r);
      assert.ok(y >= room.y0 && y <= room.y1 && y0 - y >= min, `a bottle at ${y0}: opens at ${y}`);
    }
  });
});

describe("Anul Nou: sprites", () => {
  test("the children: 6 frames (walk, jump, slip) of 12 × 16; the plough boy 26 × 16; snow on their hats in snow", () => {
    for (const style of ["bell", "whip", "plough"]) for (const snow of [null, "...nnnnn...."]) {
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
  test("rockets: in a bottle (red, blue, green) or the empty bottle; a fountain not set, ready, spent", () => {
    assert.equal(PAD.length, 4);
    assert.deepEqual(size(PAD), [7, 16]);
    assert.ok(!PAD[EMPTY].slice(0, 7).join("").replace(/\./g, ""), "nothing above an empty bottle");
    assert.ok([0, 1, 2].every((i) => PAD[i][1].includes("y")), "a rocket's cone");
    assert.deepEqual(FOUNTAIN.map(ink).map((n) => n > 0), [false, true, true]);
    assert.ok(FOUNTAIN[SPENT].join("").includes("x") && !FOUNTAIN[READY].join("").includes("x"), "blackened when spent");
    assert.equal(UNSET, 0);
  });
  test("the sorcova being made gains a flower per frame; the one in hand has five flowers on a stick", () => {
    assert.equal(MAKING.length, MAKE_FLOWERS.length);
    for (let i = 1; i < MAKING.length; i++) assert.ok(ink(MAKING[i]) > ink(MAKING[i - 1]), `frame ${i}`);
    assert.deepEqual(size([SORCOVA]), [7, 14]);
    assert.ok(SORCOVA.slice(7).every((r) => r === "...b..."), "the stick");
    for (const c of ["r", "u", "p", "y", "i"]) assert.ok(SORCOVA.join("").includes(c), `a ${c} flower`);
  });
  test("left after the party: hat, glass and spent stick, then the glass is gone; flowers in four colours", () => {
    assert.deepEqual(size(LEFTOVERS), [29, 9]);
    assert.ok(LEFTOVERS[WITH_GLASS].join("").includes("g") && !LEFTOVERS[NO_GLASS].join("").includes("g"));
    assert.ok(LEFTOVERS.every((f) => f.join("").includes("p") && f.join("").includes("x")), "the hat and the burnt rocket stay");
    assert.equal(FLOWER.length, 4);
    assert.equal(new Set(FLOWER.map((f) => f[1])).size, 4);
  });
});
