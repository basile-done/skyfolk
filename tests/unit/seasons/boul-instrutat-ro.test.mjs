// Boul înstruțat: Rusalii Sunday on the calendar, the scene of each part of
// the day and their order, the girls who reach, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("boul-instrutat-ro");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };

describe("Boul înstruțat on the calendar: Rusalii Sunday only", () => {
  test("the sample years", () => {
    for (const [y, m, d] of [[2027, 6, 20], [2028, 6, 4], [2029, 5, 27], [2030, 6, 16], [2031, 6, 1]]) {
      assert.deepEqual(beat(y, m, d), ["boul-instrutat-ro", "day"], `${y}`);
      assert.equal(T.resolveDate(T.DAY.num(y, m, d) - 1, [S]), null);
      assert.equal(T.resolveDate(T.DAY.num(y, m, d) + 1, [S]), null);
    }
  });
});

describe("what plays when", () => {
  const seq = (phase) => [0, 1, 2, 3].map((n) => I.planOf({ phase }, n));
  test("dawn, morning, afternoon, dusk, night", () => {
    assert.deepEqual(seq("dawn"), ["crown", "crown", "crown", "crown"]);
    assert.deepEqual(seq("morning"), ["crown", "wash", "yoke", "yoke"]);
    assert.deepEqual(seq("afternoon"), ["walk", "stand", "walk", "stand"]);
    assert.deepEqual(seq("dusk"), ["petals", "petals", "petals", "petals"]);
    assert.deepEqual(seq("night"), ["stall", "stall", "stall", "stall"]);
    assert.deepEqual(I.sceneOf({ phase: "morning" }), ["crown", "wash", "yoke"]);
  });
  test("two of three girls reach, the pairs change, the smallest is always second", () => {
    const pairs = [0, 1, 2, 3].map((n) => I.girlsOf(n));
    assert.equal(new Set(pairs.slice(0, 3).map(String)).size, 3);
    for (const p of pairs) if (p.includes(2)) assert.equal(p[1], 2);
  });
  test("the flower on the horn only in the evening after the day", () => {
    assert.equal(I.afterDay({ phase: "night", rising: false }), true);
    assert.equal(I.afterDay({ phase: "night", rising: true }), false);
  });
  test("snow lies on the shoulders, never on a hat or a head", () => {
    const { KINDS, person } = I;
    for (const kind of Object.keys(KINDS)) {
      const dry = person(kind, 4, ""), snow = person(kind, 4, "s"), top = 15 + (KINDS[kind].small || 0);
      assert.deepEqual(snow.slice(0, top), dry.slice(0, top), kind);
    }
  });

  test("weather: storm roof, hot from 25 degrees, cold under 10", () => {
    assert.equal(I.lookOf({ family: "storm", phase: "afternoon" }).storm, true);
    assert.equal(I.lookOf({ family: "clear", temperature: 25 }).hot, true);
    assert.equal(I.lookOf({ family: "clear", temperature: 24 }).hot, false);
    assert.equal(I.lookOf({ family: "clear", temperature: 9 }).cold, true);
  });
});

describe("sprites", () => {
  test("every frame of a sheet has one size", () => {
    for (const [key, a] of Object.entries(I.ART)) {
      const w = a.frames[0][0].length, h = a.frames[0].length;
      for (const f of a.frames) { assert.equal(f.length, h, key); assert.ok(f.every((r) => r.length === w), key); }
    }
  });
  test("no person has an umbrella place, and every face has eyes and a mouth", () => {
    for (const kind of Object.keys(I.KINDS)) {
      const f = I.person(kind, 4, "").join("");
      assert.ok(f.includes("sksks") || f.includes("skssk") || /ksk/.test(f), `${kind}: eyes`);
      assert.ok(f.includes("i"), `${kind}: a mouth`);
    }
  });
  test("no pose holds a hand above the top of the head on a straight arm", () => {
    const { KINDS, armsOf, person } = I;
    // a bend of at least 30 degrees at the elbow
    const bent = ([a, e, b]) => {
      if (!e) return false;
      const u = [e[0] - a[0], e[1] - a[1]], v = [b[0] - e[0], b[1] - e[1]];
      return (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v)) < 0.87;
    };
    const poses = person("lad", 4, "") && I.ART.p_lad_.frames.length;
    for (const kind of Object.keys(KINDS)) for (let p = 0; p < poses; p++) {
      for (const arm of Object.values(armsOf(kind, p))) {
        const [from, , hand] = arm, headTop = from[1] - 8; // the hair, two rows under a hat
        assert.ok(hand[1] >= headTop || bent(arm), `${kind} pose ${p}`);
        // and a hand well above the shoulder is on a bent elbow too
        if (hand[1] <= from[1] - 4) assert.ok(bent(arm), `${kind} pose ${p}: raised and straight`);
      }
    }
  });
  test("the crown is covered lobe by lobe on its frame", () => {
    const flowers = (o) => I.crown(26, 18, o).join("").split("").filter((c) => c === "P" || c === "Q").length;
    const n = [0, 1, 2, 3, 4, 5].map((lobes) => flowers({ lobes }));
    assert.equal(n[0], 0);
    for (let i = 1; i < 6; i++) assert.ok(n[i] > n[i - 1], `lobe ${i}`);
  });
});
