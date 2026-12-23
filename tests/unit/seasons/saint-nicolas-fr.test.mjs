// saint-nicolas-fr: the window on the calendar (the eve 5 Dec, the day 6 Dec,
// nothing after), the plan per part and phase, what the weather changes, the
// layout by the door and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("saint-nicolas-fr");
const { ART, SCENES, BOX, SPOT, ITEMS, INSIDE, MUZZLE, HOUSE_W, WIDE, sideOf, REACH, HELD, UMB_AT, CROUCH, KID, BISHOP, APART, GIVE, GIFT_DOWN, PRINT, BAKER, BAKER_AT, SLOT, place, printsTo, plan, houseFrame, shopFrame } = S.internals;
const px = (a, f, x, y) => ART[a].frames[f][y][x];
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["small", "dawn", "morning", "afternoon", "dusk", "night"];
const ph = (phase) => (phase === "small" ? { phase: "night", rising: true } : phase === "night" ? { phase: "night", rising: false } : { phase });
const c = (part, phase, o = {}) => plan({ part, ...ph(phase), family: "clear", condition: "sunny", band: "mild", ...o });

describe("Saint-Nicolas on the calendar", () => {
  test("5 and 6 December 2027 to 2031, nothing on the 4th or the 7th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 4), null, `${y}-12-04`);
      assert.deepEqual(beat(y, 12, 5), ["saint-nicolas-fr", "lead", 0], `${y}-12-05`);
      assert.deepEqual(beat(y, 12, 6), ["saint-nicolas-fr", "day", 0], `${y}-12-06`);
      assert.equal(beat(y, 12, 7), null, `${y}-12-07`);
    }
  });
  test("through the card with the others switched off", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only("saint-nicolas-fr"), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-12-05"), ["saint-nicolas-fr", "lead"]);
    assert.deepEqual(at("2028-12-06"), ["saint-nicolas-fr", "day"]);
  });
  test("regional, French, under its other names; snow caps in snow", () => {
    assert.deepEqual(S.region, ["Grand Est", "Hauts-de-France"]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.equal(S.caps({ family: "snow" }), true);
  });
});

describe("Saint-Nicolas: the plan", () => {
  test("the 5th: the window by day, the shoes set out at dusk, the donkey at night", () => {
    assert.deepEqual(PHASES.map((p) => c("lead", p).scene), ["bakery", "bakery", "bakery", "bakery", "set", "donkey"]);
  });
  test("the 6th: the donkey before dawn, the find, the brioche, the visit, home", () => {
    assert.deepEqual(PHASES.map((p) => c("day", p).scene), ["donkey", "found", "brioche", "visit", "home", "home"]);
    assert.equal(c("day", "morning").opener, "found", "the find plays before the baker");
  });
  test("every scene named is played by some part and phase", () => {
    const names = new Set();
    for (const part of ["lead", "day"]) for (const p of PHASES) { const q = c(part, p); names.add(q.scene); if (q.opener) names.add(q.opener); }
    assert.deepEqual([...names].sort(), [...SCENES].sort());
  });
  test("what the weather changes", () => {
    const w = (family, o = {}) => c("day", "night", { family, ...o });
    assert.equal(w("rain").rain, true);
    assert.equal(w("storm").rain, true);
    assert.equal(w("snow").snow, true);
    assert.equal(w("clear", { band: "freezing" }).ice, true);
    assert.equal(w("clear", { condition: "windy" }).wind, true);
    assert.equal(w("clear").wind, false);
    assert.equal(w("fog").lit, true);
  });
});

describe("Saint-Nicolas: by the door", () => {
  test("every item is inside the box; side by side they hardly overlap, the milk and the shoes clear of what is beside them", () => {
    for (const [name, [x, w]] of Object.entries(SPOT)) assert.ok(x >= 0 && x + w <= BOX.w, name);
    for (const [scene, names] of Object.entries(ITEMS)) {
      const at = names.map((n) => SPOT[n]).sort((a, b) => a[0] - b[0]);
      for (let i = 1; i < at.length; i++) assert.ok(at[i - 1][0] + at[i - 1][1] <= at[i][0] + 3, `${scene}: ${names}`);
    }
    // 3 art px between two things: their two outlines and a clear pixel
    assert.ok(SPOT.milk[0] - (SPOT.house[0] + SPOT.house[1]) >= 3 && SPOT.shoes[0] - (SPOT.milk[0] + SPOT.milk[1]) >= 3);
    assert.ok(SPOT.rack[0] >= SPOT.house[0] + SPOT.house[1], "the rack is never in front of the door");
  });
  test("the things' sprites are as wide as their spots", () => {
    for (const [name, art] of [["house", "house"], ["shoes", "shoes"], ["milk", "milk"], ["oats", "bowl"], ["carrot", "carrot"], ["ginger", "ginger"], ["orange", "orange"], ["rack", "rack"], ["peel", "peel"]]) {
      assert.equal(ART[art].frames[0][0].length, SPOT[name][1], name);
    }
  });
  test("a carrot and shoes by the door at night; a gingerbread and an orange where the carrot was in the morning", () => {
    for (const n of ["shoes", "carrot", "oats", "milk"]) assert.ok(ITEMS.donkey.includes(n), n);
    assert.ok(ITEMS.found.includes("ginger") && ITEMS.found.includes("orange") && !ITEMS.found.includes("carrot"));
    const [cx, cw] = SPOT.carrot;
    for (const n of ["ginger", "orange"]) assert.ok(Math.min(SPOT[n][0] + SPOT[n][1], cx + cw) - Math.max(SPOT[n][0], cx) >= SPOT[n][1] * 0.7, `${n} where the carrot was`);
  });
  test("a child at a thing has it at its hands, in front of it, in rain too", () => {
    for (const rain of [false, true]) for (const n of ["shoes", "milk", "oats", "carrot", "ginger"]) {
      const at = place(n, { rain }), near = at.face > 0 ? (at.x - 1) * 2 : (at.x + at.w + 1) * 2;
      assert.equal((near - at.stand) * at.face, REACH, `${n}, rain ${rain}`);
      assert.ok(at.stand >= 8 && at.stand <= BOX.w * 2, `${n}: beside the door or before it`);
    }
  });
  test("in rain the shoes stand inside the doorway, the child before the door and turned to it; nothing else moves", () => {
    const wet = place("shoes", { rain: true }), dry = place("shoes", { rain: false });
    assert.deepEqual([wet.x, wet.w], INSIDE);
    assert.ok(wet.x + wet.w <= SPOT.house[0] + SPOT.house[1] && wet.face === -1 && dry.face === 1);
    for (const n of Object.keys(SPOT).filter((k) => k !== "shoes")) assert.deepEqual(place(n, { rain: true }), place(n, { rain: false }), n);
  });
  test("the donkey at the bowl and at the carrot is clear of the shoes and the milk; the prints end where it stood", () => {
    const half = ART.donkey.frames[0][0].length + 2, right = (n) => (SPOT[n][0] + SPOT[n][1]) * 2 + 2; // half its picture, the edge of a thing with its outline
    for (const n of ["oats", "carrot"]) {
      const at = (SPOT[n][0] + SPOT[n][1] / 2) * 2 + MUZZLE;
      for (const thing of ["shoes", "milk"]) assert.ok(at - half >= right(thing), `at the ${n}: ${at - half} px, the ${thing} up to ${right(thing)}`);
    }
    assert.ok(PRINT.from >= right("oats") && PRINT.from <= right("carrot"), "past the shoes, the milk and the bowl");
  });
  test("the things lie on the side of the house with more room; on a wide card they fit wherever it stands", () => {
    const at = (x, w = HOUSE_W) => sideOf({ x, w, card: { l: 0, r: WIDE } });
    assert.deepEqual(at(6), { side: 1, edge: 6 });
    assert.deepEqual(at(WIDE - 6 - HOUSE_W), { side: -1, edge: WIDE - 6 });
    for (let x = 6; x <= WIDE - 6 - HOUSE_W; x++) { const { side, edge } = at(x), end = edge + side * BOX.w * 2; assert.ok(end >= 0 && end <= WIDE, `the house at ${x}: the things to ${end}`); }
  });
  test("the hoof prints: from the things by the door outwards, in two rows, no more than a card holds", () => {
    const list = printsTo(400);
    assert.equal(list[0][0], PRINT.from);
    assert.ok(list.length >= 10 && list.every(([u], i) => u <= 400 && (!i || u > list[i - 1][0])));
    assert.equal(new Set(list.map(([, y]) => y)).size, 2);
    assert.equal(printsTo(20).length, 0);
    assert.equal(printsTo(9999).length, PRINT.max);
  });
});

describe("Saint-Nicolas: what is held", () => {
  const w = (a) => (ART[a].frames[0][0].length + 2) * 2, h = (a) => (ART[a].frames[0].length + 2) * 2;
  test("the gingerbread bishop: a pointed mitre, two eyes, a white beard, a hem as wide as any row", () => {
    const g = ART.ginger.frames[0], solid = (r) => [...r.slice(1)].filter((ch) => ch !== ".").length;
    assert.equal(ART.ginger.frames.length, 1, "one picture for the door and both hands");
    assert.ok(solid(g[0]) === 1 && solid(g[1]) === 3, "a point");
    assert.ok(g.some((r) => (r.match(/k/g) || []).length === 2) && g.some((r) => /I{5}/.test(r.slice(2))));
    assert.equal(solid(g[g.length - 1]), Math.max(...g.map(solid)));
    assert.ok(g.length >= 14 && g[0].length >= 11, "large enough to read");
  });
  test("whatever the child holds is clear of its mouth", () => {
    const mouth = 5, face = ART.kid.frames[KID.hold][mouth].lastIndexOf("s"); // the lowest row of the face, its last pixel
    assert.ok(HELD.kid.x / 2 - 1 - face >= 2, "a gap in front of the face");
    assert.ok(HELD.kid.foot.milk - h("milk") >= (mouth + 1) * 2 - 2, "the milk is carried below it");
  });
  test("the gingerbread changes hands where it is", () => {
    // from the middle of the child towards the bishop, px: where each one's gingerbread is
    const kid = [HELD.kid.x - w("kid") / 2, h("kid") - HELD.kid.foot.ginger];
    const his = [GIVE - (HELD.bishop.x - w("bishop") / 2) - w("ginger"), h("bishop") - HELD.bishop.y - h("ginger")];
    assert.deepEqual(his, [kid[0], kid[1] + GIFT_DOWN]);
    assert.equal(px("bishop", BISHOP.give, HELD.bishop.x / 2 - 1, 21), "s", "his hand at its edge");
  });
  test("the umbrella's shaft ends in the hand, standing, walking and bent down", () => {
    const U = T.TOOLKIT.UMBRELLA, col = U[U.length - 1].indexOf("k"), x = UMB_AT[0] / 2 + col, foot = UMB_AT[1] / 2 + U.length - 1;
    for (let f = 0; f < ART.kidUmb.frames.length; f++) assert.equal(px("kidUmb", f, x, foot + 1 + (f === KID.crouch ? CROUCH / 2 : 0)), "s", `frame ${f}`);
    assert.equal(ART.kidUmb.frames.length, ART.kid.frames.length);
    assert.ok(x > 9, "in front of the face, not down the back");
  });
  test("the donkey walks clear of the crook", () => {
    assert.ok(APART - w("bishop") / 2 - w("donkey") / 2 >= 4);
  });
});

describe("Saint-Nicolas: the sprites", () => {
  test("every frame index is a frame", () => {
    for (const open of [false, true]) for (const o of [{}, { snow: true }, { ice: true }, { snow: true, ice: true }]) assert.ok(ART.house.frames[houseFrame(open, o)]);
    for (let n = 0; n <= 3; n++) for (const b of [false, true]) for (const snow of [false, true]) assert.ok(ART.shop.frames[shopFrame(n, b, snow)]);
    for (const f of Object.values(BAKER)) assert.ok(ART.baker.frames[f]);
    for (const [body, over] of [["kid", "kidSnow"], ["kid", "kidShades"], ["donkey", "donkeySnow"], ["bishop", "bishopSnow"], ["back", "backSnow"]]) assert.equal(ART[over].frames.length, ART[body].frames.length, over);
  });
  test("the ice on the milk: a blue lid, wall to wall, that plain milk has nothing of", () => {
    const [plain, ice] = ART.milk.frames, blue = (f) => f.join("").split("B").length - 1;
    assert.equal(blue(plain), 0);
    assert.ok(blue(ice) >= 12);
  });
  test("the baker's hand reaches what he has just set out; two gingerbreads do not touch", () => {
    for (let i = 0; i < 3; i++) assert.ok(BAKER_AT(i) - (SLOT(i) + 7) <= 1 && BAKER_AT(i) >= SLOT(i) + 7, `place ${i}`);
    assert.equal(px("baker", BAKER.shelf, 0, 8), "s");
    assert.equal(px("baker", BAKER.counter, 0, 15), "s");
    for (const x of [SLOT(1) - 2]) assert.ok(ART.shop.frames[3].slice(9, 20).every((r) => r[x] === "H"), "the lit shop shows between them");
  });
  test("the shelf on the morning of the 6th: the eve's three gingerbreads, whatever the counter holds", () => {
    for (let n = 0; n <= 3; n++) assert.equal(shopFrame(n, true, false), shopFrame(3, false, false));
  });
  test("a hand on the mitre in wind only", () => {
    assert.equal(px("bishopWind", BISHOP.stand, 15, 6), "s");
    assert.notEqual(px("bishop", BISHOP.stand, 15, 6), "s");
    assert.equal(px("backWind", 0, 15, 6), "s");
    assert.notEqual(px("back", 0, 15, 6), "s");
  });
  test("no sprite wider than 120 px on screen", () => {
    for (const [name, a] of Object.entries(ART)) assert.ok(a.frames[0][0].length * (a.scale || 2) <= 120, name);
  });
});
