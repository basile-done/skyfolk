// Mariä Himmelfahrt (the herb bundle): its three days (14 to 16 August,
// 2027 to 2031), the scene of every part and time of day, what the date
// has seen moving the story on and never back, the plan in every weather
// and band, where the figures stand beside a decoration (at the left end,
// the middle and the right end of a card, in both directions), and the
// sprite rules (seven kinds and a ribbon in the tied bundle, the mullein
// rising above it, the hung bundle upside down, the frames the scenes use).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "mariae-himmelfahrt-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (part, c, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[c][0], rising: CELLS[c][1], ...extra });

describe("Mariä Himmelfahrt on the calendar", () => {
  test("2027 to 2031: the lead-up on 14 August, the day on the 15th, the afterglow on the 16th; nothing on the 13th or 17th", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.equal(beat(y, 8, 13), null, `${y}-08-13`);
      assert.deepEqual(beat(y, 8, 14), [ID, "lead", 0], `${y}-08-14`);
      assert.deepEqual(beat(y, 8, 15), [ID, "day", 0], `${y}-08-15`);
      assert.deepEqual(beat(y, 8, 16), [ID, "after", 0], `${y}-08-16`);
      assert.equal(beat(y, 8, 17), null, `${y}-08-17`);
    }
  });
  test("the facts: 15 August, one day each side, Germany, Bavaria and Saarland, its other names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 8, 15]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 1]);
    const f = T.factsOf(S);
    assert.deepEqual(f.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria", "Saarland"]);
    assert.equal(S.name, "Mariä Himmelfahrt");
    assert.deepEqual(S.aka, ["Kräuterbuschen", "Kräuterbüschel", "Kräuterstrauß", "Kräuterweihe"]);
  });
});

describe("Mariä Himmelfahrt: the plan", () => {
  test("the scene of every part and time of day, for someone who remembers nothing", () => {
    const want = {
      lead: ["basket", "dew", "gather", "bind", "bound", "bound"],
      day: ["ready", "first", "church", "rest", "home", "home"],
      after: ["waiting", "waiting", "hang", "drying", "drying", "drying"],
    };
    for (const part of ["lead", "day", "after"]) for (let c = 0; c < 6; c++) assert.equal(I.plan(ctx(part, c)).scene, want[part][c], `${part} ${c}`);
  });
  test("no child in the small hours; the elder only at the morning's church; the woman alone in the evening but at the church", () => {
    for (const part of ["lead", "day", "after"]) for (let c = 0; c < 6; c++) {
      const p = I.plan(ctx(part, c));
      if (c === 0) assert.equal(p.child, false, `${part} small hours`);
      if (c === 5) assert.equal(p.child, false, `${part} evening`);
      assert.equal(p.elder, p.scene === "church", `${part} ${c}`);
    }
    assert.equal(I.plan(ctx("day", 2)).child, true);
    assert.equal(I.plan(ctx("after", 2)).child, true);
  });
  test("what the date has seen moves the story on: tufts stay picked, two bundles bound then only tended, two hung then drying", () => {
    assert.equal(I.plan(ctx("lead", 1)).picked, 0);
    assert.equal(I.plan(ctx("lead", 1), { picked: 2 }).picked, 2);
    assert.equal(I.plan(ctx("lead", 2)).picked, 2, "the morning starts after the dawn's picking");
    assert.equal(I.plan(ctx("lead", 2), { picked: 3 }).picked, 3);
    assert.equal(I.plan(ctx("lead", 3)).picked, 4);
    assert.equal(I.plan(ctx("lead", 3), { binds: 1 }).scene, "bind");
    assert.equal(I.plan(ctx("lead", 3), { binds: 1 }).jug, 1, "the first bundle stays in the jug");
    assert.equal(I.plan(ctx("lead", 3), { binds: 2 }).scene, "bound");
    assert.equal(I.plan(ctx("lead", 4)).jug, 2);
    assert.equal(I.plan(ctx("after", 2), { hangs: 1 }).scene, "hang");
    assert.deepEqual([I.plan(ctx("after", 2), { hangs: 1 }).hung, I.plan(ctx("after", 2), { hangs: 1 }).jug], [1, 1]);
    assert.equal(I.plan(ctx("after", 2), { hangs: 2 }).scene, "drying");
    assert.deepEqual([I.plan(ctx("after", 3)).hung, I.plan(ctx("after", 3)).jug], [2, 0]);
    assert.equal(I.plan(ctx("day", 3)).jug, 0, "the afternoon starts with the bundles still in the hand");
    assert.equal(I.plan(ctx("day", 3), { home: true }).jug, 2, "once put in the jug they stay there");
    assert.equal(I.plan(ctx("lead", 0), { basket: true }).basket, true);
    assert.equal(I.plan(ctx("after", 3)).pinch, false);
    assert.equal(I.plan(ctx("after", 3), { pinch: true }).pinch, true, "the pinch taken stays taken");
  });
  test("with only two tufts (one herb card) dawn picks one and the morning the other: each picks something real", () => {
    assert.deepEqual([I.plan(ctx("lead", 1), {}, 2).picked, I.plan(ctx("lead", 1), {}, 2).picks], [0, 1]);
    assert.deepEqual([I.plan(ctx("lead", 2), {}, 2).picked, I.plan(ctx("lead", 2), {}, 2).picks], [1, 2]);
    assert.deepEqual([I.plan(ctx("lead", 2), { picked: 1 }, 2).picked, I.plan(ctx("lead", 2)).picks], [1, 4]);
    assert.equal(I.plan(ctx("lead", 2), { picked: 3 }, 2).picked, 2, "never more picked than there are tufts");
    assert.deepEqual([0, 1, 2].map((n) => I.basketFrame(n, false, 2)), [0, 1, 2], "two of two fill the basket");
  });
  test("the bundle is in the hand only where they arrive with it; everywhere else it is taken from the jug", () => {
    const want = { first: true, church: true, rest: true };
    for (const part of ["lead", "day", "after"]) for (let c = 0; c < 6; c++) {
      const p = I.plan(ctx(part, c));
      assert.equal(p.carry, !!want[p.scene], `${part} ${c} ${p.scene}`);
    }
    assert.equal(I.plan(ctx("day", 3), { home: true }).carry, false, "once in the jug, they come home empty-handed");
  });
  test("every weather and band: a scene for every cell, the hearth only in a storm on the day after, the tufts' look by the weather", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const part of ["lead", "day", "after"]) for (let c = 0; c < 6; c++) {
      const p = I.plan(ctx(part, c, { family, condition, band }));
      assert.ok(I.SCENE[part].includes(p.scene) || p.scene === "bound" || p.scene === "drying", `${part} ${c} ${family}`);
      assert.equal(p.hearth, part === "after" && family === "storm", `${part} ${family}`);
      assert.equal(p.tufts, family === "snow" ? 3 : family === "rain" || family === "storm" ? 2 : 0);
      assert.equal(p.cover, family === "rain" || family === "storm");
    }
  });
  test("the basket fills as the tufts are picked, and is covered in the wet", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.basketFrame(n, false)), [0, 1, 1, 2, 2]);
    assert.equal(I.basketFrame(2, true), 3);
  });
  test("the cards: the house or church on the first, the herbs on the others (on the first when it is alone), the hearth on the second", () => {
    const c = (n) => Array.from({ length: n }, (_, i) => ({ el: `c${i}` }));
    assert.deepEqual(I.rolesOf(c(1)), { main: "c0", herbs: ["c0"], hearth: null });
    assert.deepEqual(I.rolesOf(c(3)), { main: "c0", herbs: ["c1", "c2"], hearth: "c1" });
    assert.equal(I.tuftPlan(1).length, 2);
    assert.deepEqual(I.tuftPlan(2).map((t) => t.kind), ["camomile", "mullein", "stjohn", "wormwood"]);
  });
});

describe("Mariä Himmelfahrt: where the figures stand", () => {
  const card = { l: 100, r: 500 };
  const W = 28;
  const clear = (x, w, b) => x + w / 2 <= b.x0 - 6 || x - w / 2 >= b.x1 + 6;
  test("beside a box at the card's left end, in the middle and at the right end, never on it, on the card", () => {
    for (const b of [{ x0: 104, x1: 176 }, { x0: 264, x1: 336 }, { x0: 424, x1: 496 }]) for (const prefer of [1, -1, null]) {
      const s = I.standAt(b, card, W, prefer);
      assert.ok(s, `${b.x0} ${prefer}`);
      assert.ok(clear(s.x, W, b), `clear of the box: ${b.x0} ${prefer} ${s.x}`);
      assert.ok(s.x - W / 2 >= card.l && s.x + W / 2 <= card.r, `on the card: ${s.x}`);
    }
    // at the left end only the right side has room, at the right end only the left
    assert.equal(I.standAt({ x0: 104, x1: 176 }, card, W, -1).s, 1);
    assert.equal(I.standAt({ x0: 424, x1: 496 }, card, W, 1).s, -1);
  });
  test("a queue stays on the card and nobody stands on another, in both directions", () => {
    for (const s of [1, -1]) {
      const q = I.queueAt(s > 0 ? 200 : 400, s, [28, 20, 28], card);
      assert.equal(q.length, 3);
      for (let i = 1; i < q.length; i++) assert.ok(Math.abs(q[i] - q[i - 1]) >= 24 + 6, `${s} ${i}`);
    }
    assert.equal(I.queueAt(480, 1, [28, 20, 28], card).length, 1, "no room behind at the card's end: one alone");
  });
  test("the church's queue: on its side of the box, its end behind the last spot, on the card", () => {
    for (const q of [1, -1]) {
      const Q = I.queueOf({ x0: 270, x1: 330 }, card, q, [28, 20, 28]);
      assert.ok(Q, `${q}`);
      assert.ok(clear(Q.front, 28, { x0: 270, x1: 330 }), `clear of the church: ${q}`);
      assert.equal(Q.spots.length, 3);
      assert.ok((Q.far - Q.spots[2]) * q >= 24, `the end behind the last: ${q}`);
      assert.ok(Q.far >= card.l && Q.far <= card.r);
    }
    assert.equal(I.queueOf({ x0: 104, x1: 176 }, card, -1, [28]), null, "no room on the side of the card's end");
  });
  test("the way back is the way in walked the other way, from the church, cut to its length", () => {
    const legs = [{ x0: 10, x1: 150, y: 100 }, { x0: 180, x1: 320, y: 140 }, { x0: 300, x1: 440, y: 200 }];
    const b = I.wayBack(legs, 200);
    assert.deepEqual(b.map((L) => [L.x0, L.x1, L.y]), [[440, 300, 200], [320, 180, 140]]);
    assert.equal(I.wayBack(legs, 1000).length, 3);
  });
  test("an obstacle is never stood on and never crossed", () => {
    const b = { x0: 200, x1: 220 }, other = { x0: 236, x1: 256 };
    assert.equal(I.besideAt(b, card, W, 1, [other]), null);
    assert.equal(I.standAt(b, card, W, 1, [other]).s, -1);
    assert.equal(I.clearWay(180, 300, W, [other]), false);
    assert.equal(I.clearWay(180, 190, W, [other]), true);
  });
});

describe("Mariä Himmelfahrt: the sprites", () => {
  const sameSize = (frames, name) => { const w = frames[0][0].length, h = frames[0].length; for (const f of frames) { assert.equal(f.length, h, name); for (const r of f) assert.equal(r.length, w, name); } };
  test("every sheet has frames of one size", () => {
    for (const [k, v] of Object.entries(I.ART)) sameSize(v.frames, k);
  });
  test("the woman, the elder and the girl have every frame the scenes pose; the hands are on the sheet", () => {
    assert.equal(I.WOMAN.length, 13);
    assert.equal(I.ELDER.length, 13);
    assert.equal(I.GIRL.length, 10);
    for (const f of Object.values(I.F)) assert.ok(f < I.WOMAN.length, `${f}`);
    for (const [f, [x, y]] of Object.entries(I.HAND)) assert.ok(+f < I.WOMAN.length && x >= 0 && y >= 0, f);
    for (const f of Object.keys(I.KHAND)) assert.ok(+f < I.GIRL.length, f);
  });
  test("the tied bundle: the yellow mullein rises above a green head of seven kinds, the stems in a red and blue ribbon", () => {
    const b = I.BUNDLE[7];
    assert.ok(b.slice(0, 5).every((r) => r.includes("y")), "the spike");
    assert.ok(b.slice(0, 5).every((r) => !r.includes("Q")), "nothing green beside the spike");
    const head = b.slice(6, 11).join("");
    for (const c of ["n", "y", "x", "Q", "T", "Z"]) assert.ok(head.includes(c), c);
    assert.ok(b[12].includes("r") && b[13].includes("u"), "the ribbon");
    assert.ok(!I.BUNDLE[0].slice(6, 11).join("").includes("Q"), "the mullein alone first");
  });
  test("the hung bundle hangs from its string, blossoms down; drying dulls it", () => {
    for (const h of I.HUNG) { assert.ok(h[0].includes("a")); assert.ok(h.slice(-6).some((r) => /[yZ]/.test(r)), "the spike at the bottom"); }
    assert.ok(!I.HUNG[1].join("").includes("Q"), "dry");
  });
  test("the church carries the plain cross on its tower and the door at the tower's foot", () => {
    const c = I.CHURCH[0];
    assert.equal(c[0][4], "C");
    assert.ok(c[c.length - 1].slice(3, 6) === "KKK");
  });
  test("the priest has no face detail; the hearth's fire is steady embers", () => {
    assert.ok(I.PRIEST[0].slice(2, 4).every((r) => !/s.*k.*s/.test(r)), "no eye");
    assert.ok(I.HEARTH[0].join("").includes("E"));
  });
});
