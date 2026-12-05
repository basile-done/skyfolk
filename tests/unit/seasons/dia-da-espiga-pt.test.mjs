// Dia da Espiga (the bunch of wheat, olive, poppies and daisies): its one
// day on the calendar (Western Easter + 39, a Thursday), the scene of every
// phase (the Hour only when the context says noon), the plan in every
// weather and band, the birds' steps (still and asleep never move), the
// roles of the cards, and the sprite rules (a dry bunch is dry and filled,
// the bell gable carries a small plain cross, the seller has no beard, a
// clump is never a strip).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "dia-da-espiga-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
const wx = (family) => ({ family, condition: FAMILIES[family] });
// The six rows of the scene table: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Dia da Espiga on the calendar", () => {
  test("2027 to 2031: the day alone; nothing the day before or after", () => {
    for (const [y, m, d] of [[2027, 5, 6], [2028, 5, 25], [2029, 5, 10], [2030, 5, 30], [2031, 5, 22]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      const n = T.DAY.num(y, m, d);
      for (const k of [n - 1, n + 1]) { const b = T.resolveDate(k, [S]); assert.equal(b, null, `${y} ${k - n}`); }
    }
  });
  test("every main day 1950 to 2100 is a Thursday", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [{ start }] = S.date.occ(y);
      assert.equal(new Date(Date.UTC(1970, 0, 1 + start)).getUTCDay(), 4, `${y}`);
    }
  });
  test("the facts: Western Easter + 39, one day, no phases, Portugal, nationwide, snow caps, its name", () => {
    assert.deepEqual(S.date.how, ["westernEaster", 39, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Dia da Espiga");
  });
  test("seasonal_preview plays the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual(b && [b.id, b.part], [ID, "day"]);
  });
});

describe("the story: a scene for every phase", () => {
  test("the 12 cells: the six rows, without and with noon", () => {
    const of = (noon) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising, noon })));
    assert.deepEqual(of(undefined), ["vigil", "stalls", "gather", "home", "evening", "night"]);
    assert.deepEqual(of(true), ["vigil", "hora", "hora", "hora", "hora", "night"]);
    for (const noon of [false, null, undefined, 1, "yes"]) assert.deepEqual(of(noon), of(undefined), `noon ${noon}`);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: null })), "night", "an unknown rising is the evening");
  });
  test("the hush at the turn: the morning ends it, the afternoon opens in it", () => {
    assert.equal(I.plan(ctx({ phase: "morning" })).birds, "lively");
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false })).birds, "still");
  });
});

describe("weather and temperature", () => {
  const all = [];
  for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) for (const noon of [true, undefined]) all.push(ctx({ phase, rising, band, noon, ...wx(f) }));
  test("the plan in every family, band and phase", () => {
    for (const c of all) {
      const p = I.plan(c), at = `${c.family} ${c.band} ${c.phase} ${c.rising} ${c.noon}`;
      if (p.scene === "hora") assert.equal(p.birds, "still", at);
      assert.equal(p.field === "none", c.family === "snow", at);
      assert.equal(p.ember, c.family === "storm", at);
      assert.equal(p.halo, p.scene === "hora" && (c.family === "clear" || c.family === "partly"), at);
      assert.equal(p.work, c.family !== "storm" && c.family !== "exceptional", at);
      assert.equal(p.lamp, c.phase === "night" || c.phase === "dusk" || c.family === "fog", at);
      assert.equal(p.door, p.scene === "evening" || p.scene === "night" ? "new" : "old", at);
      if (c.family !== "snow") assert.equal(p.field, ["vigil", "stalls", "gather"].includes(p.scene) ? "full" : "picked", at);
      if (c.phase === "night") assert.equal(p.birds, "asleep", at);
      if (["rain", "storm", "snow", "exceptional"].includes(c.family)) assert.notEqual(p.birds, "lively", at);
      assert.equal(p.bow, c.family === "rain" || c.family === "storm", at);
    }
  });
  test("in rain the bunch stays at the chest under the umbrella; the afternoon's hand held out", () => {
    assert.equal(I.plan(ctx(wx("rain"))).raise, I.G.tie);
    assert.equal(I.plan(ctx(wx("clear"))).raise, I.G.hold);
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false, ...wx("rain") })).palm, true);
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false })).palm, false);
  });
  test("the seller: by lamp in the small hours, at dawn, at dusk; in the Hour one sequence in three", () => {
    const seller = ([phase, rising], seq = 0) => I.plan(ctx({ phase, rising }), seq).seller;
    assert.deepEqual(CELLS.map((c) => seller(c)), [true, true, false, false, true, false]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((q) => I.plan(ctx({ noon: true }), q).seller), [false, false, true, false, false, true]);
  });
  test("two bird flights when warm, else one; a cloudy sky gets the shrug", () => {
    assert.deepEqual(BANDS.map((band) => I.plan(ctx({ band })).flights), [1, 1, 1, 1, 2, 1]);
    assert.equal(I.plan(ctx(wx("cloudy"))).look, "shrug");
  });
});

describe("the birds", () => {
  const rnd = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  test("still and asleep: one frame, no next step, in 200 draws", () => {
    const r = rnd(7);
    for (let i = 0; i < 200; i++) {
      assert.deepEqual(I.birdStep("still", r, { band: "hot" }, i % 9), { f: 4, ms: 0 });
      assert.deepEqual(I.birdStep("asleep", r, {}, i % 9), { f: 5, ms: 0 });
      assert.deepEqual(I.birdStep("asleep", r, { snow: true }, i % 9), { f: 8, ms: 0 });
    }
  });
  test("lively: never still, asleep or empty; a chirp or stretch is short and followed by a look about", () => {
    for (const band of BANDS) {
      const r = rnd(11);
      let prev = 0;
      for (let i = 0; i < 400; i++) {
        const n = I.birdStep("lively", r, { band }, prev);
        assert.ok(![4, 5, 6].includes(n.f), `${band}: ${n.f}`);
        assert.ok(n.ms > 0, band);
        if (n.f === 3 || (n.f === 2 && band !== "hot")) assert.ok(n.ms <= 400, `${band}: ${n.ms}`);
        if (n.f === 2) assert.ok(n.ms <= 900, `${band}: ${n.ms}`);
        if (prev === 2 || prev === 3) assert.ok(n.f === 0 || n.f === 1, `${band}: after ${prev} ${n.f}`);
        if (n.f === 7) assert.ok(band === "freezing" || band === "cold", band);
        prev = n.f;
      }
    }
  });
  test("hunched: hunched (7, 8 in snow), a head turn of 600 ms between", () => {
    const r = rnd(3);
    assert.equal(I.birdStep("hunched", r, {}, 0).f, 7);
    assert.equal(I.birdStep("hunched", r, { snow: true }, 1).f, 8);
    const t = I.birdStep("hunched", r, {}, 7);
    assert.ok([0, 1].includes(t.f) && t.ms === 600);
    assert.deepEqual(I.birdStep("hunched", r, { snow: true }, 8), { f: 8, ms: 0 }, "in snow no head turn: frames 0 and 1 have no snow rim");
  });
});

describe("the cards' roles", () => {
  const c = (w, i) => ({ el: { i }, width: w });
  test("one card: field, door and one nest on it; no bell", () => {
    const R = I.rolesOf([c(300, 0)]);
    assert.equal(R.field, R.door);
    assert.equal(R.bell, null);
    assert.equal(R.nests.length, 1);
  });
  test("two cards: the field, then a nest, the gable and the door bunch; a nest on the field only from 220 px", () => {
    let R = I.rolesOf([c(200, 0), c(300, 1)]);
    assert.deepEqual([R.field.i, R.door.i, R.bell.i, R.nests.map((n) => n.el.i)], [0, 1, 1, [1]]);
    R = I.rolesOf([c(220, 0), c(300, 1)]);
    assert.deepEqual(R.nests.map((n) => n.el.i), [0, 1]);
  });
  test("three cards: a nest on the field card only from 220 px, clear of its first clump", () => {
    assert.ok(!I.rolesOf([c(200, 0), c(300, 1), c(300, 2)]).nests.some((n) => n.el.i === 0));
    assert.ok(I.rolesOf([c(220, 0), c(300, 1), c(300, 2)]).nests.some((n) => n.el.i === 0));
  });
  test("five cards: up to three nests, the bell on a card of its own", () => {
    const R = I.rolesOf([0, 1, 2, 3, 4].map((i) => c(300, i)));
    assert.equal(R.nests.length, 3);
    assert.equal(new Set([R.field.i, R.door.i, R.bell.i]).size, 3);
    assert.equal(I.rolesOf([]), null);
  });
});

describe("the art", () => {
  const A = I.ART, has = (rows, re) => re.test(rows.join(""));
  test("sizes and frame counts", () => {
    const want = { gatherer: [14, 20, 11], seller: [14, 19, 8], bird: [9, 7, 2], posy: [7, 10, 7], basin: [12, 7, 2], coin: [3, 3, 1], lamp: [4, 6, 1], clump: [13, 13, 4], olive: [16, 20, 3], nest: [14, 11, 9], bunch: [11, 17, 3], bell: [14, 18, 3], saucer: [11, 6, 1], ding: [5, 3, 1] };
    for (const [n, [w, h, k]] of Object.entries(want)) {
      assert.deepEqual([A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length], [w, h, k], n);
      for (const f of A[n].frames) for (const r of f) assert.equal(r.length, w, n);
    }
  });
  test("the snow and shades strips are overlays on the characters' grids", () => {
    for (const k of ["gatherer", "seller"]) for (const s of ["Snow", "Shades"]) {
      const o = A[k + s];
      assert.equal(o.ring, false, k + s);
      assert.equal(o.frames.length, A[k].frames.length, k + s);
      assert.deepEqual([o.frames[0][0].length, o.frames[0].length], [A[k].frames[0][0].length + 2, A[k].frames[0].length + 2], k + s);
    }
  });
  test("the still bird differs from the sitting ones by its silhouette", () => {
    const shape = (f) => f.map((r) => r.replace(/[^.]/g, "#")).join("|");
    assert.notEqual(shape(I.NEST[4]), shape(I.NEST[0]));
    assert.notEqual(shape(I.NEST[4]), shape(I.NEST[1]));
    assert.equal(I.NEST[4].slice(0, 2).join(""), ".".repeat(28), "sunk low");
  });
  test("last year's bunch and the dry posy are dry: no wheat gold, poppy red, white or olive", () => {
    assert.ok(!has(I.BUNCH[1], /[WrnO]/));
    assert.ok(!has(I.POSY[6], /[WrnO]/));
    assert.ok(has(I.BUNCH[0], /W/) && has(I.BUNCH[0], /r/) && has(I.BUNCH[0], /O/));
  });
  test("the bell gable carries a small plain cross on its top: one upright taller than the bar is wide, nothing else above the wall", () => {
    for (const f of I.BELL) {
      const wall = f.findIndex((r) => /B{4}/.test(r)), top = f.slice(0, wall);
      assert.ok(wall >= 3, "a cross above the wall");
      const cols = [...new Set(top.flatMap((r) => [...r].flatMap((c, x) => (c === "." ? [] : [x]))))];
      const upright = cols.find((x) => top.every((r) => r[x] !== "."));
      assert.ok(upright != null, "an upright through every row above the wall");
      const bars = top.filter((r) => r.replace(/\./g, "").length > 1);
      assert.equal(bars.length, 1, "one bar");
      const bar = bars[0].replace(/^\.+|\.+$/g, "");
      assert.ok(!bar.includes(".") && bar.length >= 3 && bar.length < top.length, `bar ${bar.length}, upright ${top.length}`);
      assert.ok(bars[0][upright] !== ".", "the bar crosses the upright");
      for (const r of top) if (r !== bars[0]) assert.equal(r.replace(/\./g, "").length, 1, "nothing else above the wall");
      assert.ok(!/k/.test(top.join("")), "drawn light, so the outline ring draws its shape");
    }
  });
  test("the saucer smoulders: a 2-pixel ember (a lit frame for the embers family)", () => {
    assert.equal(I.SAUCER.join("").split("").filter((c) => /[EF]/.test(c)).length, 2);
  });
  test("last year's bunch is one filled shape: no gap between its stalks for the outline to fill", () => {
    for (const r of I.BUNCH[1].slice(4, 13)) assert.doesNotMatch(r.replace(/^\.+|\.+$/g, ""), /\./, r);
  });
  test("the seller's shirt shows under the chin (no beard)", () => {
    for (const f of I.SELLER) assert.match(f[5].slice(5, 9), /^u+$/);
  });
  test("a clump is never a strip", () => {
    assert.ok(A.clump.frames[0][0].length <= 13);
  });
  test("the characters face right and are told apart: red kerchief on her, a cap on him", () => {
    assert.ok(I.GATHERER.every((f) => /r/.test(f.slice(0, 7).join(""))));
    assert.ok(I.SELLER.every((f) => !/r/.test(f.join("")) && /a/.test(f[0])));
  });
});
