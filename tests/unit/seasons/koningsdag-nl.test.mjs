// Koningsdag (27 April; the 26th when the 27th is a Sunday): the eve and the
// day on the calendar, the scene of each part and phase, what the weather
// changes, the stock on the blankets, and the sprite rules (no crown, the
// flag colours only in the flag, skin everywhere).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("koningsdag-nl");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Koningsdag on the calendar", () => {
  test("2027–2031: the eve, the day, nothing two days before or the day after", () => {
    for (const [y, m, eve, day] of [[2027, 4, 26, 27], [2028, 4, 26, 27], [2029, 4, 26, 27], [2030, 4, 26, 27], [2031, 4, 25, 26]]) {
      assert.equal(beat(y, m, eve - 1), null, `${y}`);
      assert.deepEqual(beat(y, m, eve), ["koningsdag-nl", "lead", 0], `${y}`);
      assert.deepEqual(beat(y, m, day), ["koningsdag-nl", "day", 0], `${y}`);
      assert.equal(beat(y, m, day + 1), null, `${y}`);
    }
  });
  test("the 26th when the 27th is a Sunday (2014, 2025, 2031); never a Sunday; never 4 May (1950–2100)", () => {
    for (const y of [2014, 2025, 2031]) assert.deepEqual(beat(y, 4, 26), ["koningsdag-nl", "day", 0], `${y}`);
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.start, o.end);
      assert.notEqual(T.DAY.weekday(o.start), 0, `${y}`);
      const [, m, d] = T.DAY.ymd(o.start);
      assert.ok(m === 4 && (d === 27 || (d === 26 && T.DAY.weekday(T.DAY.num(y, 4, 27)) === 0)), `${y}: ${m}/${d}`);
      assert.equal(beat(y, 5, 4), null, `${y}: 4 May`);
    }
  });
  test("the rule, the parts, the facts", () => {
    assert.deepEqual([...S.date.how], ["fixedMoved", 4, 27, 0, -1, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.equal(S.name, "Koningsdag");
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2027-01-10" } })); return b && [b.id, b.part]; };
    assert.deepEqual(pick("koningsdag-nl:lead"), ["koningsdag-nl", "lead"]);
    assert.deepEqual(pick("koningsdag-nl"), ["koningsdag-nl", "day"]);
  });
});

const ctx = (o) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...o });
describe("the story", () => {
  test("a scene for every part, phase and half of the night", () => {
    const want = {
      lead: { "night+": "quiet", dawn: "claim", morning: "claim", afternoon: "claim", dusk: "unroll", "night-": "guard" },
      day: { "night+": "nightMarket", dawn: "setout", morning: "market", afternoon: "koek", dusk: "pack", "night-": "home" },
    };
    for (const part of ["lead", "day"]) for (const [k, scene] of Object.entries(want[part])) {
      const phase = k.replace(/[+-]$/, ""), rising = k.endsWith("+") ? true : k.endsWith("-") ? false : phase !== "afternoon" && phase !== "dusk";
      assert.equal(I.plan(ctx({ part, phase, rising })).scene, scene, `${part} ${k}`);
      if (k === "night-") assert.equal(I.plan(ctx({ part, phase, rising: null })).scene, scene, `${part} night, rising unknown`);
    }
  });
  test("the weather: tarpaulin, bricks, trades, koekhappen, chalk, parasol, lamps, cold", () => {
    const F = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
    for (const [family, condition] of Object.entries(F)) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      const p = I.plan(ctx({ family, condition, band, phase: "afternoon", rising: false })), at = `${family} ${band}`;
      const wild = family === "storm" || family === "exceptional";
      assert.equal(p.cover, family === "rain" || wild ? "tarp" : family === "snow" ? "tarpSnow" : "none", at);
      assert.equal(p.bricks, family === "storm" ? 3 : 0, at);
      assert.equal(p.trades, wild ? 0 : 1, at);
      assert.equal(p.koek, !wild, at);
      assert.equal(p.chalk, family === "rain" || family === "storm" ? "wash" : "keep", at);
      assert.equal(p.parasol, band === "hot" && !["rain", "storm", "snow"].includes(family), at);
      assert.equal(p.lamps, family === "fog", at);
      assert.equal(p.cold, band === "freezing" || band === "cold", at);
    }
    assert.equal(I.plan(ctx({ family: "partly", condition: "windy" })).bricks, 2);
    assert.equal(I.plan(ctx({ family: "partly", condition: "windy-variant" })).wind, 2);
    assert.equal(I.plan(ctx({ phase: "dusk", rising: false })).lamps, true);
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).lamps, true);
    assert.equal(I.plan(ctx({ part: "lead" })).trades, 0, "no trading on the eve");
  });
  test("the toys on the blankets and the tompouces on the tray, per phase", () => {
    const st = (o, i) => I.stockOf(ctx(o), i);
    assert.deepEqual([st({ phase: "night", rising: true }, 0), st({ phase: "night", rising: true }, 1)], [0, 2]);
    assert.deepEqual([st({ phase: "dawn" }, 0), st({ phase: "dawn" }, 2)], [0, 2]);
    assert.equal(st({ phase: "morning" }, 1), 4);
    assert.equal(st({ phase: "afternoon", rising: false }, 0), 2);
    assert.equal(st({ phase: "dusk", rising: false }, 0), 1);
    assert.equal(st({ phase: "night", rising: false }, 0), 0);
    assert.deepEqual(["nightMarket", "setout", "unroll", "market"].map(I.setOutOf), [3, 3, 2, 0]);
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk", "night"].map((phase) => I.trayOf(ctx({ phase }))), [4, 3, 1, 0, 0]);
    assert.deepEqual(["dawn", "morning", "afternoon"].map((phase) => I.claimedOf(ctx({ part: "lead", phase }))), [0, 1, 2]);
    // the eve's small hours come before its dawn: nothing claimed, no blanket
    const sh = ctx({ part: "lead", phase: "night", rising: true });
    assert.deepEqual([I.claimedOf(sh), I.stockOf(sh)], [0, 0]);
    assert.equal(I.claimedOf(ctx({ part: "lead", phase: "night", rising: false })), 3);
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes and frame counts", () => {
    assert.deepEqual(size("seller"), [14, 18, 12]);
    assert.deepEqual(size("sellerCarry"), [14, 18, 6]);
    for (const n of ["seller2", "seller3"]) assert.deepEqual(size(n), [14, 18, 12], n);
    assert.deepEqual(size("buyer"), [12, 16, 11]);
    assert.deepEqual(size("buyer2"), [12, 16, 13]);
    assert.deepEqual(size("neighbour"), [14, 22, 10]);
    assert.deepEqual(size("toys"), [7, 7, 6]);
    assert.deepEqual(size("blanket"), [28, 5, 6]);
    assert.deepEqual(size("flag"), [12, 10, 5]);
    assert.deepEqual(size("claim"), [34, 6, 3]);
    assert.deepEqual(size("tin"), [6, 5, 3]);
    assert.deepEqual(size("tray"), [20, 8, 5]);
    for (const n of ["seller", "seller2", "seller3", "buyer", "buyer2", "neighbour"]) for (const k of ["Snow", "Shades"]) {
      const [w, h, f] = size(n);
      assert.deepEqual(size(n + k), [w + 2, h + 2, f], n + k);
      assert.equal(A[n + k].ring, false);
    }
  });
  test("the flag colours only in the flag; no crown, no king, no fireworks; skin is skin", () => {
    for (const [name, d] of Object.entries(A)) {
      assert.doesNotMatch(name, /crown|kroon|king|firework|rocket/i);
      if (name !== "flag") for (const f of d.frames) for (const r of f) assert.doesNotMatch(r, /[FB]/, `${name}: the flag's red and blue`);
    }
    for (const n of ["seller", "seller2", "seller3", "buyer", "buyer2", "neighbour", "sellerCarry", "neighbourCarry"]) A[n].frames.forEach((f, i) => {
      const top = f.findIndex((r) => /[^.]/.test(r));
      for (const r of f.slice(top, top + 4)) assert.doesNotMatch(r, /y/, `${n}[${i}]: nothing yellow on the head`);
      assert.ok(f.some((r) => r.includes("s")), `${n}[${i}]: skin`);
    });
    assert.equal(I.KD_PAL.s, T.PAL.s, "skin is the shared skin");
    assert.ok(A.flag.frames.every((f) => f.join("").includes("O")), "the orange pennant on every frame");
  });
});
