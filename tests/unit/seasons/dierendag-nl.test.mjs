// Dierendag: one day, 4 October, nothing around it; the scene per phase,
// the walk and the weather touches per family and band, the homes' cards,
// the sprites (sizes, overlays, the walkers built from the owner and the
// dog), the cat and its "z" drawn fresh (not the fireflies'), and no saint,
// church or shop in the source.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const S = T.season("dierendag-nl");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, partDays: 1, family: "clear", band: "mild", phase: "morning", rising: true, ...o });

describe("Dierendag on the calendar", () => {
  test("4 October, every year, and nothing the day before or after", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 10, 3), null, `${y}-10-03`);
      assert.deepEqual(beat(y, 10, 4), ["dierendag-nl", "day", 0]);
      assert.equal(beat(y, 10, 5), null, `${y}-10-05`);
    }
  });
  test("facts: the Netherlands, nationwide, one day, no phases, snow caps, a fixed rule", () => {
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    for (const k of ["lead", "day", "after"]) assert.equal(S.parts[k].phases, undefined, k);
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 10, 4]);
  });
  test("through the card, with the others switched off", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only("dierendag-nl"), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-10-04"), ["dierendag-nl", "day"]);
    assert.equal(at("2027-10-03"), null);
    assert.equal(at("2027-10-05"), null);
  });
});

describe("Dierendag: the plan", () => {
  test("a scene for every phase; a forced night without rising is the evening", () => {
    const sc = (phase, rising) => I.plan(ctx({ phase, rising })).scene;
    assert.equal(sc("night", false), "bedtime");
    assert.equal(sc("night", null), "bedtime");
    assert.equal(sc("night", true), "asleep");
    assert.equal(sc("dawn", true), "wake");
    assert.equal(sc("morning", true), "toy");
    assert.equal(sc("afternoon", false), "walk");
    assert.equal(sc("dusk", false), "home");
  });
  test("the walk, the shake, the buried bone and the panting, per family and band", () => {
    for (const family of FAMILIES) for (const band of BANDS) {
      const p = I.plan(ctx({ family, band, phase: "afternoon", rising: false })), k = `${family} ${band}`;
      const want = family === "storm" || family === "exceptional" ? "none" : family === "rain" || band === "hot" ? "short" : "long";
      assert.equal(p.walk, want, k);
      assert.equal(p.shake, family === "rain", k);
      assert.equal(p.bury, family === "snow", k);
      assert.equal(p.pant, band === "warm" || band === "hot", k);
      assert.equal(p.hurry, family === "storm" || family === "exceptional", k);
    }
  });
  test("the cat basks only in sun or heat by day, curls in the cold", () => {
    assert.equal(I.plan(ctx({ family: "clear", phase: "afternoon" })).bask, true);
    assert.equal(I.plan(ctx({ family: "cloudy", phase: "afternoon" })).bask, false);
    assert.equal(I.plan(ctx({ family: "clear", band: "cold" })).rest, I.CT.curl);
    assert.equal(I.plan(ctx({ family: "cloudy" })).rest, I.CT.sit);
  });
  test("people in every scene but the small hours", () => {
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(I.plan(ctx({ phase })).people, true);
    assert.equal(I.plan(ctx({ phase: "night", rising: false })).people, true);
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).people, false);
  });
  test("cast: three homes on three cards, plate and hutch sharing B on two, none on fewer", () => {
    const cards = [1, 2, 3, 4].map((i) => ({ el: { i } }));
    const three = I.cast(cards.slice(0, 3));
    assert.deepEqual([three.A, three.B, three.C], cards.slice(0, 3));
    assert.deepEqual(I.cast(cards.slice(0, 3)), three, "stable for the same list");
    const two = I.cast(cards.slice(0, 2));
    assert.equal(two.C, two.B);
    assert.deepEqual([two.plate, two.hutch], [0.3, 0.8]);
    assert.equal(I.cast(cards.slice(0, 1)), null);
    assert.equal(I.cast([]), null);
  });
});

describe("Dierendag: sprites", () => {
  const size = (fs) => [fs[0][0].length, fs[0].length, fs.length];
  test("sizes and frame counts", () => {
    assert.deepEqual(size(I.DOG), [18, 12, 17]);
    assert.deepEqual(size(I.CAT), [16, 12, 14]);
    assert.deepEqual(size(I.RAB), [12, 10, 11]);
    assert.deepEqual(size(I.OWNER), [12, 20, 12]);
    assert.deepEqual(size(I.CHILD), [10, 15, 10]);
    assert.deepEqual(size(I.WALKERS), [34, 20, 7]);
    assert.deepEqual(size(I.PLATE), [12, 5, 5]);
    assert.deepEqual(size(I.CARROT), [10, 4, 4]);
    assert.deepEqual(size(I.BASKET), [20, 6, 4]);
    assert.deepEqual(size(I.HUTCH), [16, 14, 2]);
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, k);
      for (const r of f) assert.equal(r.length, a.frames[0][0].length, k);
    }
  });
  test("every overlay is on its base's outlined grid, frame for frame", () => {
    for (const [o, b] of [["ownerSnow", "owner"], ["childSnow", "child"], ["walkersSnow", "walkers"], ["dogSnow", "dog"], ["catSnow", "cat"], ["rabbitSnow", "rabbit"],
      ["ownerShades", "owner"], ["childShades", "child"], ["walkersShades", "walkers"]]) {
      const O = I.ART[o].frames, B = I.ART[b].frames;
      assert.equal(I.ART[o].ring, false, o);
      assert.equal(O.length, B.length, o);
      assert.deepEqual([O[0][0].length, O[0].length], [B[0][0].length + 2, B[0].length + 2], o);
    }
  });
  test("the walkers are built from the owner and the dog", () => {
    for (let f = 0; f < 4; f++) {
      for (let y = 0; y < 11; y++) assert.equal(I.WALKERS[f][y].slice(0, 11), I.OWNER[f][y].slice(0, 11), `owner ${f}:${y}`);
      for (let y = 0; y < 3; y++) assert.equal(I.WALKERS[f][8 + y].slice(16).replace(/r/g, "."), I.DOG[f][y].replace(/r/g, "."), `dog ${f}:${y}`);
    }
  });
  test("its own cat and its own sleep sign, not the fireflies'", () => {
    const F = T.season("fireflies").internals;
    for (const a of I.CAT) for (const b of F.CAT) assert.notDeepEqual(a, b);
    assert.notDeepEqual([I.CAT[0][0].length, I.CAT[0].length], [F.CAT[0][0].length, F.CAT[0].length]);
    const theirs = new Set(Object.values(F.FF_PAL).map((v) => v.toLowerCase()));
    for (const [k, v] of Object.entries(I.DD_PAL)) if (!(k in T.PAL)) assert.ok(!theirs.has(v.toLowerCase()), `${k} ${v}`);
    assert.notDeepEqual(I.ZEE, F.ZED);
  });
});

describe("Dierendag: content", () => {
  test("no saint, church, shop or brand in the source", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/dierendag-nl.js", import.meta.url), "utf8").split("\n").slice(1).join("\n");
    const code = src.replace(/No saint, no church, no shop, no campaign\./, "");
    for (const w of [/Francis/i, /Franciscus/i, /church/i, /kerk/i]) assert.doesNotMatch(code, w);
  });
});
