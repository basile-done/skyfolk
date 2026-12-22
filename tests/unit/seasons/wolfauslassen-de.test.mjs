// Wolfauslassen (the Bavarian Forest, 10 November): one evening, at dusk and
// night; the plan by time of day and weather, where the herdsman and the
// pairs stand beside the farmhouse, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "wolfauslassen-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", phase: "dusk", rising: false, dark: false, ...extra });

describe("Wolfauslassen on the calendar", () => {
  test("2027 to 2031: 10 November only, no lead-up, no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 11, 10), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 11, 9), null, `${y}: the 9th`);
      assert.equal(beat(y, 11, 11), null, `${y}: the 11th`);
    }
  });
  test("the facts: dusk and night, Germany, Bavaria, its other name", () => {
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.cultures, S.region, S.aka], [["germany"], ["Bavaria"], ["Wolfausläuten"]]);
    assert.equal(S.since, "0.3.3");
  });
});

describe("the plan", () => {
  test("the small hours wait; dusk and the evening ring from house to house", () => {
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).scene, "wait");
    assert.equal(I.plan(ctx({ phase: "dusk" })).scene, "round");
    assert.equal(I.plan(ctx({ phase: "night", rising: false })).scene, "round");
  });
  test("weather: two pairs and a shorter silence in wild weather, dull marks in snow and fog, the row bent in wind, drops in rain, an open sash when warm", () => {
    const plain = I.plan(ctx());
    assert.deepEqual([plain.pairs, plain.dull, plain.windy, plain.drops, plain.warm], [3, false, false, false, false]);
    const storm = I.plan(ctx({ family: "storm", condition: "lightning-rainy" }));
    assert.equal(storm.pairs, 2);
    assert.ok(storm.silence < plain.silence && storm.silence >= 3000 && storm.speed > plain.speed);
    for (const f of ["snow", "fog"]) assert.ok(I.plan(ctx({ family: f })).dull, f);
    assert.ok(I.plan(ctx({ condition: "windy", family: "partly" })).windy);
    assert.ok(I.plan(ctx({ family: "rain", condition: "rainy" })).drops);
    assert.ok(I.plan(ctx({ band: "warm" })).warm);
    assert.ok(I.plan(ctx({ band: "hot" })).speed < plain.speed);
  });
});

describe("where they stand", () => {
  // a card 0..540 with the house (its sprite's width) at its left end, middle
  // and right end; the herdsman and the pairs as wide as their sprites
  const half = (name) => I.ART[name].frames[0][0].length; // 2 px an art pixel: half the width in px
  const HW = 2 * half("haus"), card = { l: 0, r: 540 };
  const at = { left: 4, middle: 244, right: 536 - HW };
  const spots = (p) => [[p.hirte - half("hirte"), p.hirte + half("hirte")], ...p.pairs.map((x) => [x - half("pairA"), x + half("pairA")])];
  for (const [where, x] of Object.entries(at)) {
    test(`the house at the ${where}: nobody on it, on another or off the card, from the side with room`, () => {
      for (const prefer of [1, -1]) {
        const p = I.layout({ ...card, L: x, R: x + HW, prefer });
        assert.ok(p && p.pairs.length >= 2, `${where}: ${JSON.stringify(p)}`);
        if (where === "left") assert.equal(p.d, -1);
        if (where === "right") assert.equal(p.d, 1);
        if (where === "middle") assert.equal(p.d, prefer);
        const all = [[x, x + HW], ...spots(p)].sort((a, b) => a[0] - b[0]);
        for (let i = 1; i < all.length; i++) assert.ok(all[i][0] >= all[i - 1][1], `${where}: ${JSON.stringify(all)}`);
        assert.ok(all[0][0] >= card.l && all[all.length - 1][1] <= card.r, JSON.stringify(all));
        // they walk in from the far end of that side and never pass the house
        for (const s of [p.start, p.hirte, ...p.pairs]) assert.ok((x + HW / 2 - s) * p.d > 0, `${where}: ${s}`);
      }
    });
  }
  test("the pairs a side holds, at most three; none when neither side holds one; the herdsman alone needs less", () => {
    const n = (r, o = {}) => { const p = I.layout({ l: 0, r, L: r - 52, R: r, ...o }); return p && p.pairs.length; };
    assert.deepEqual([n(150), n(175), n(225), n(290), n(900)], [null, 1, 2, 3, 3]);
    assert.equal(n(900, { max: 2 }), 2);
    assert.deepEqual(I.layout({ l: 0, r: 150, L: 98, R: 150, solo: true }).pairs, []);
  });
});

describe("the sprites", () => {
  test("every frame the story poses exists, all frames of one size", () => {
    for (const name of ["pairA", "pairB", "windA", "windB", "pairSnow"]) assert.equal(I.ART[name].frames.length, I.PAIR_POSES.length, name);
    for (const name of ["hirte", "hirteSnow", "hirteShades"]) assert.equal(I.ART[name].frames.length, I.HIRTE_POSES.length, name);
    assert.ok(I.PAIR_POSES.length > 7 && I.HIRTE_POSES.length > 9);
    for (const [name, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, name);
      for (const r of f) assert.equal(r.length, a.frames[0][0].length, name);
    }
    assert.equal(I.ART.haus.frames.length, 6);
    assert.equal(I.ART.hausWarm.frames.length, 6);
  });
  test("every ringer carries a great bell: the bells' metals show in every frame, thrown forward and back", () => {
    for (const name of ["pairA", "pairB", "windA", "windB"]) for (const f of I.ART[name].frames) {
      const s = f.join("");
      assert.ok((s.match(/[Tt]/g) || []).length > 10 && (s.match(/[Cc]/g) || []).length > 10, name);
    }
    assert.notDeepEqual(I.ART.pairA.frames[5], I.ART.pairA.frames[6]);
    assert.notDeepEqual(I.ART.pairA.frames[5], I.ART.pairA.frames[7]);
  });
  test("the herdsman's raised stick stands higher than his hat; frame 7, the stand every walk ends with, has it down", () => {
    const top = (f) => f.findIndex((r) => /[PQ]/.test(r)), hat = (f) => f.findIndex((r) => r.includes("k"));
    for (const i of [6, 8, 9]) assert.ok(top(I.ART.hirte.frames[i]) < hat(I.ART.hirte.frames[i]) - 5, `${i}`);
    assert.ok(top(I.ART.hirte.frames[7]) > hat(I.ART.hirte.frames[7]));
  });
  test("the door faces the group: drawn on the right, mirrored for a group on the left; the coin hand comes straight out of it", () => {
    const f3 = I.ART.haus.frames[3], f4 = I.ART.haus.frames[4], mid = 15, arm = 18; // rows: the window's and door's middle, the arm
    const win = f3[mid].indexOf("G"), door = f3[mid].lastIndexOf("G");
    assert.ok(win < 10 && door > 18, f3[mid]);
    // in frame 4 the hand (skin) is outside the house's right wall; over the wall and the window nothing changes
    const hand = [...f4[arm]].map((c, x) => (c === "s" ? x : -1)).filter((x) => x >= 0);
    assert.ok(hand.length && Math.min(...hand) >= 24, f4.join("\n"));
    assert.equal(f4[arm].slice(0, 15), f3[arm].slice(0, 15), "nothing crosses the wall to the window");
    assert.deepEqual([I.doorFlip(1), I.doorFlip(-1)], [true, false]);
  });
  test("snow on both heads of a pair", () => {
    for (const f of I.ART.pairSnow.frames) {
      assert.ok(f.slice(0, 4).some((r) => /n/.test(r.slice(0, 12))), "the rear head");
      assert.ok(f.slice(4, 8).some((r) => /n/.test(r.slice(14))), "the front head");
    }
  });
});
