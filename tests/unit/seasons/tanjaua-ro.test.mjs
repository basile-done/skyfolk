// Tânjaua de pe Mara (the ploughman's day): the four-day window on the
// calendar (Friday to Monday around the second Sunday of May), the story's
// choices per part, phase and weather, the line's stops, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("tanjaua-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "morning", dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BEATS = [["lead", 0], ["lead", 1], ["day", 0], ["after", 0]];
const wx = (family, extra = {}) => ({ family, condition: FAMILIES[family], ...extra });
const P = (part, i, extra, s) => I.plan(ctx(part, i, extra), s);
const kinds = (p) => p.steps.map((w) => (w.kind === "team" ? "team" : w.who));

describe("Tânjaua on the calendar: the second Sunday of May", () => {
  test("2027: lead-up 7–8 May, the day 9 May, afterglow 10 May", () => {
    assert.equal(beat(2027, 5, 6), null);
    assert.deepEqual(beat(2027, 5, 7), ["tanjaua-ro", "lead", 0]);
    assert.deepEqual(beat(2027, 5, 8), ["tanjaua-ro", "lead", 1]);
    assert.deepEqual(beat(2027, 5, 9), ["tanjaua-ro", "day", 0]);
    assert.deepEqual(beat(2027, 5, 10), ["tanjaua-ro", "after", 0]);
    assert.equal(beat(2027, 5, 11), null);
  });
  test("the day: 14 May 2028, 13 May 2029, 12 May 2030, 11 May 2031", () => {
    for (const [y, d] of [[2028, 14], [2029, 13], [2030, 12], [2031, 11]]) assert.deepEqual(beat(y, 5, d), ["tanjaua-ro", "day", 0], `${y}`);
  });
  test("always a Sunday between 8 and 14 May, 1950–2100", () => {
    for (let y = 1950; y <= 2100; y++) {
      const days = [];
      for (let d = 1; d <= 31; d++) { const b = beat(y, 5, d); if (b && b[1] === "day") days.push(d); }
      assert.equal(days.length, 1, `${y}`);
      assert.ok(days[0] >= 8 && days[0] <= 14, `${y}: ${days[0]}`);
      assert.equal(new Date(y, 4, days[0]).getDay(), 0, `${y}`);
    }
  });
  test("a one-day show a week after Orthodox Easter takes turns with it in 2027 (both on 9 May)", () => {
    const other = T.makeSeason({ id: "stand-in-easter-7", date: T.DATE.orthodoxEaster(7), play: async () => {} });
    const on = (m, d) => T.resolveAll(T.DAY.num(2027, m, d), [other, S]).map((b) => [b.id, b.part]);
    assert.deepEqual(on(5, 9), [["stand-in-easter-7", "day"], ["tanjaua-ro", "day"]]);
  });
  test("seasonal_preview picks each beat; the facts", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("tanjaua-ro:lead"), ["lead", 0]);
    assert.deepEqual(pick("tanjaua-ro:lead:1"), ["lead", 1]);
    assert.deepEqual(pick("tanjaua-ro:day"), ["day", 0]);
    assert.deepEqual(pick("tanjaua-ro:after"), ["after", 0]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 1]);
    assert.equal(S.name, "Tânjaua de pe Mara");
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.region, ["Maramureș"]);
  });
});

describe("the story, part by part", () => {
  test("Friday: the plough team, then the ploughman with a stop on his second leg; the furrow on 1–3 cards (one on phones)", () => {
    const p = P("lead", 0, {}, { r: 0.9 });
    assert.deepEqual(kinds(p), ["team", "plugar"]);
    assert.deepEqual([p.steps[1].stop.frame, p.steps[1].stop.leg, p.steps[1].follower], [I.FR.brow, 1, null]);
    assert.equal(p.furrow.frame, I.FUR.fresh);
    assert.equal(P("lead", 0, {}, { r3: 0.1 }).furrow.n, 1);
    assert.equal(P("lead", 0, {}, { r3: 0.9 }).furrow.n, 3);
    assert.equal(P("lead", 0, {}, { r3: 0.9, vw: 390 }).furrow.n, 1);
    assert.equal(P("lead", 0, {}, { r: 0.1 }).steps[1].follower, "fata", "one sequence in three: a girl follows him");
    assert.equal(p.gate, null);
    assert.equal(p.procession, null);
  });
  test("Saturday: the gate, three or four poles, a lad with birch and a girl, the other way; the peek by chance", () => {
    const p = P("lead", 1, {}, { r: 0.1, r2: 0.1 });
    assert.deepEqual(kinds(p), ["fecior", "fata"]);
    assert.deepEqual([p.steps[0].carry, p.steps[0].act, p.steps[1].act, p.steps[1].dir], ["birch", "dress", "finish", -1]);
    assert.deepEqual(kinds(P("lead", 1, {}, { r: 0.9 })), ["fata", "fecior"]);
    assert.equal(p.poles.n, 4);
    assert.equal(P("lead", 1, {}, { vw: 390 }).poles.n, 3);
    assert.equal(p.peek, true);
    assert.equal(P("lead", 1, {}, { r2: 0.9 }).peek, false);
    assert.equal(p.gate.fiddler, null);
    assert.equal(P("lead", 1, { phase: "dusk" }).gate.fiddler, "tune");
  });
  test("the day: the gate with the table and the fiddler, the stream, the procession of pairs, the water, the dance", () => {
    const p = P("day", 0, {}, { r: 0.9, r3: 0.9 });
    assert.deepEqual([p.gate.table, p.gate.fiddler, p.stream.iced, p.quiet], [true, "play", false, false]);
    assert.ok(p.procession && p.water && p.dance);
    assert.equal(p.water.kind, "splash");
    assert.equal(p.dance.pairs, 2);
    assert.equal(P("day", 0, {}, { vw: 390 }).dance.pairs, 1);
    assert.equal(p.axe, false);
    assert.equal(P("day", 0, {}, { r3: 0.1 }).axe, true, "one window in three: the axe by the gate");
  });
  test("the number of yoke pairs by width: 2, 3, 4", () => {
    assert.deepEqual([390, 800, 1280].map((vw) => P("day", 0, {}, { vw }).procession.pairs), [2, 3, 4]);
    assert.deepEqual([I.pairsFor(699), I.pairsFor(700), I.pairsFor(1099), I.pairsFor(1100)], [2, 3, 3, 4]);
  });
  test("the escape: one sequence in three, twice as likely in the morning; never in a storm or exceptional weather", () => {
    assert.equal(P("day", 0, { phase: "afternoon" }, { r: 0.2 }).procession.escape, true);
    assert.equal(P("day", 0, { phase: "afternoon" }, { r: 0.5 }).procession.escape, false);
    assert.equal(P("day", 0, { phase: "morning" }, { r: 0.5 }).procession.escape, true);
    assert.equal(P("day", 0, wx("storm"), { r: 0 }).procession.escape, false);
    assert.equal(P("day", 0, wx("exceptional"), { r: 0 }).procession, null);
  });
  test("Monday: shoots in the furrow, the poles undressed and carried home, the cart parked; only the ploughman once they are gone", () => {
    const p = P("after", 0, {}, { r: 0.1 });
    assert.equal(p.furrow.frame, I.FUR.shoots);
    assert.equal(p.poles.frame, I.POLE_AFTER);
    assert.equal(p.gate.cart, true);
    assert.deepEqual(kinds(p), ["fecior", "plugar"]);
    assert.deepEqual([p.steps[0].carry, p.steps[0].act, p.steps[1].stop.at], ["poleCarry", "take", "furrow"]);
    assert.deepEqual(kinds(P("after", 0, {}, { polesLeft: 0, r2: 0.9 })), ["plugar"]);
    assert.deepEqual(kinds(P("after", 0, {}, { polesLeft: 0, r2: 0.1 })), ["plugar", "fata"]);
  });
});

describe("phases", () => {
  test("no plough team at night, in a storm or in exceptional weather; at dawn two passes of it; at dusk it goes home last", () => {
    for (const extra of [{ phase: "night" }, wx("storm"), wx("exceptional")]) assert.deepEqual(kinds(P("lead", 0, extra)), ["plugar"], JSON.stringify(extra));
    assert.deepEqual(kinds(P("lead", 0, { phase: "dawn" })), ["team", "team"]);
    assert.deepEqual(kinds(P("lead", 0, { phase: "dusk" })), ["plugar", "team"]);
  });
  test("the lantern at the gate: at night, at dusk and in fog; the day's table glows at dusk; no bell glints at night", () => {
    assert.equal(P("lead", 1, { phase: "night" }).gate.lit, true);
    assert.equal(P("day", 0, wx("fog")).gate.lit, true);
    assert.equal(P("day", 0).gate.lit, false);
    assert.equal(P("day", 0, { phase: "dusk" }).gate.glow, true);
    assert.equal(P("day", 0, { phase: "night" }).sparks, false);
    assert.equal(P("day", 0).sparks, true);
  });
  test("the day's shape per phase: the dawn gathering and a short dance, the dusk feast, the longer night dance; never more than 6.5 s of dance", () => {
    assert.deepEqual([P("day", 0, { phase: "dawn" }).procession.gather, P("day", 0, { phase: "dawn" }).dance.ms], [true, 3000]);
    assert.equal(P("day", 0, { phase: "dusk" }).dance.ms, 6500);
    assert.ok(P("day", 0, { phase: "night" }).dance.ms > P("day", 0).dance.ms);
    for (const phase of PHASES) for (const band of BANDS) assert.ok(P("day", 0, { phase, band }).dance.ms <= 6500, `${phase} ${band}`);
    assert.ok(P("day", 0, { phase: "dusk" }).procession.legs < P("day", 0).procession.legs);
  });
  test("no part waits for a phase", () => {
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
  });
  const days = { "(a) night only": ["night"], "(b) morning and afternoon": ["morning", "afternoon"], "(c) night, dawn, dusk, night": ["night", "dawn", "dusk", "night"], "(d) dawn to dusk, no night": ["dawn", "morning", "afternoon", "dusk"] };
  for (const [name, list] of Object.entries(days)) {
    test(`${name}: every day has its scene; the day always has the procession (or the quiet splash), the water and the music`, () => {
      for (const [part, i] of BEATS) for (const phase of list) {
        const p = P(part, i, { phase }), at = `${part}:${i} ${phase}`;
        if (part === "day") {
          assert.ok(p.procession && p.water && p.gate.fiddler === "play" && p.dance, at);
        } else {
          assert.ok(p.steps.some((w) => w.kind === "walk" || w.kind === "team"), at);
          assert.ok(p.furrow, at);
        }
      }
    });
  }
});

describe("weather and temperature", () => {
  test("the dressed poles: streaming in wind and storms, wet in rain, snow in snow, else hanging", () => {
    assert.equal(I.tanjaLook(ctx("day", 0, wx("storm"))), "stream");
    assert.equal(I.tanjaLook(ctx("day", 0, { condition: "windy", family: "partly" })), "stream");
    assert.equal(I.tanjaLook(ctx("day", 0, wx("rain"))), "wet");
    assert.equal(I.tanjaLook(ctx("day", 0, wx("snow"))), "snow");
    for (const f of ["clear", "partly", "cloudy", "fog", "exceptional"]) assert.equal(I.tanjaLook(ctx("day", 0, wx(f))), "hang", f);
  });
  test("the water: rain gives the empty pail; freezing the ice and the dab; hot the whole line; a storm one quick splash", () => {
    assert.equal(P("day", 0, wx("rain")).water.kind, "rain");
    assert.equal(P("day", 0, wx("rain", { band: "freezing" })).water.kind, "rain");
    assert.equal(P("day", 0, { band: "freezing" }).water.kind, "ice");
    assert.equal(P("day", 0, { band: "freezing" }).stream.iced, true);
    assert.equal(P("day", 0, wx("rain", { band: "freezing" })).stream.iced, false);
    assert.equal(P("day", 0, { band: "hot" }).water.kind, "line");
    assert.equal(P("day", 0, wx("storm", { band: "hot" })).water.kind, "quick");
    assert.equal(P("day", 0, { band: "cold" }).water.rub, 2);
    assert.equal(P("day", 0, wx("snow")).water.shiver, true);
  });
  test("the girl's splash only from mild up, never in rain (always in the afternoon); a second pail when warm", () => {
    for (const band of ["freezing", "cold", "cool"]) assert.equal(P("day", 0, { band, phase: "afternoon" }).water.girl, false, band);
    for (const band of ["mild", "warm", "hot"]) assert.equal(P("day", 0, { band, phase: "afternoon" }).water.girl, true, band);
    assert.equal(P("day", 0, wx("rain", { band: "warm", phase: "afternoon" })).water.girl, false);
    assert.equal(P("day", 0, { phase: "morning" }, { r2: 0.9 }).water.girl, false);
    assert.equal(P("day", 0, { band: "warm" }).water.second, true);
    assert.equal(P("day", 0, { band: "mild" }).water.second, false);
  });
  test("a storm: the axe always, two pairs, a short route, no escape, a huddle instead of the dance", () => {
    const p = P("day", 0, wx("storm"), { r3: 0.9, vw: 1600 });
    assert.deepEqual([p.axe, p.procession.pairs, p.procession.legs, p.procession.escape, p.dance.huddle], [true, 2, 2, false, true]);
  });
  test("exceptional weather: the quiet version (no procession; the poles by the gate, the axe, a splash and a tune)", () => {
    const p = P("day", 0, wx("exceptional"));
    assert.deepEqual([p.quiet, p.procession, p.gate.poles, p.gate.table, p.axe, p.dance.tune], [true, null, true, false, true, true]);
  });
  test("snow: the furrow under snow before the day, shoots through it on Monday; rain: taller shoots", () => {
    assert.equal(P("lead", 0, wx("snow")).furrow.frame, I.FUR.snow);
    assert.equal(P("after", 0, wx("snow")).furrow.frame, I.FUR.snowShoots);
    assert.equal(P("after", 0, wx("rain")).furrow.frame, I.FUR.tall);
    assert.equal(P("lead", 0, wx("cloudy")).steps[1].stop.frame, I.FR.palm, "cloudy: a palm held out for rain");
    assert.equal(P("lead", 0, { band: "hot" }).steps[1].stop.twice, true, "hot: the brow wiped twice");
    assert.equal(P("lead", 0, { band: "freezing" }).trail, "#ddd3c6", "a frost: pale clods behind the plough");
  });
  test("every family, band and phase gives a plan for every day", () => {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; // the same draws every run
    for (const [part, i] of BEATS) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) {
      const p = I.plan(ctx(part, i, { family, condition, band, phase }), { r: rnd(), r2: rnd(), r3: rnd(), vw: 390 + rnd() * 1500 });
      const at = `${part}:${i} ${family} ${band} ${phase}`;
      if (part === "day") assert.ok(p.water && p.dance && p.gate, at);
      else assert.ok(p.steps.length >= 1, at);
    }
  });
});

describe("the procession's stops", () => {
  const legs = [{ x0: 100, x1: 260 }, { x0: 300, x1: 460 }, { x0: 480, x1: 640 }];
  test("along the route: a jump between legs counts a little", () => {
    assert.deepEqual(I.along(legs, 0), { j: 0, x: 100 });
    assert.deepEqual(I.along(legs, 160), { j: 0, x: 260 });
    assert.deepEqual(I.along(legs, 180), { j: 1, x: 306 });
    assert.deepEqual(I.along(legs, 9999), { j: 2, x: 640 });
  });
  test("the cart stops on the stream's leg; the others in line ahead of it, in order; none past the end", () => {
    const at = I.stops(legs, 1, 5);
    assert.equal(at[4].j, 1, "the cart on the stream's leg");
    for (let i = 1; i < at.length; i++) assert.ok(at[i].j < at[i - 1].j || (at[i].j === at[i - 1].j && at[i].x < at[i - 1].x), `${i} behind ${i - 1}`);
    assert.ok(at[0].x <= 640);
    const none = I.stops(legs, -1, 4);
    assert.deepEqual(none[0], { j: 2, x: 640 }, "no stream on the route: the leader to its end");
  });
  test("the others stand behind the leader on the route, gap by gap, onto the legs before when a leg is short", () => {
    const short = [{ x0: 100, x1: 160 }, { x0: 200, x1: 300 }];
    const at = I.stops(short, 1, 4);
    assert.deepEqual(at.map((q) => q.j), [1, 1, 1, 0]);
    assert.ok(Math.abs(at[0].x - at[1].x - 36) < 1e-9, "36 px behind the leader");
  });
  test("a leftward route works the same", () => {
    const back = [{ x0: 600, x1: 440 }, { x0: 400, x1: 240 }];
    const at = I.stops(back, 0, 3);
    assert.equal(at[2].j, 0);
    assert.ok(at[1].x < at[2].x || at[1].j > at[2].j);
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("every frame of every sprite the same size; only palette colours", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = size(d.frames), pal = d.pal;
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const ch of r) assert.ok(ch === "." || ch in pal, `${name}: ${ch}`); }
      }
    }
  });
  test("the cast's sizes and frames: the ploughman 10 frames, the lads 9, the girl 9, the pairs 6, the cart 6", () => {
    assert.deepEqual([size(I.PLUGAR), I.PLUGAR.length], [[14, 20], 10]);
    assert.deepEqual([size(I.FECIOR), I.FECIOR.length], [[14, 20], 9]);
    assert.deepEqual([size(I.FATA), I.FATA.length], [[13, 20], 9]);
    assert.deepEqual([size(I.YOKE), I.YOKE.length], [[18, 22], 6]);
    assert.deepEqual([size(I.CART), I.CART.length], [[20, 22], 6]);
    assert.deepEqual(size(I.TEAM), [50, 18]);
    assert.deepEqual([size(I.GATE), size(I.POLE), I.POLE.length], [[26, 24], [9, 22], 5]);
  });
  test("the cart and the empty cart share one grid (a swap); the empty cart has no one on it", () => {
    assert.deepEqual([size(I.CART_EMPTY), I.CART_EMPTY.length], [size(I.CART), I.CART.length]);
    assert.ok(I.CART[0].join("").includes("s") && !I.CART_EMPTY[0].join("").includes("s"));
  });
  test("the yoke pole strips sit on the pairs' outlined grid, in four looks and three colourways", () => {
    const [w, h] = size(I.YOKE);
    for (const l of I.TANJA_LOOKS) {
      assert.deepEqual(size(I.TANJA[l]), [w + 2, h + 2], l);
      assert.equal(I.TANJA[l].length, I.YOKE.length, l);
      for (let k = 0; k < 3; k++) assert.equal(I.ART[`tanja_${l}_${k}`].ring, false);
    }
    assert.ok(I.TANJA.wet[0].join("").includes("d") && !I.TANJA.wet[0].join("").includes("X"), "wet: dark, limp ribbons");
  });
  test("the gate has no cross: nothing on the ridge above the roof, a round sun rosette", () => {
    for (const g of I.GATE) {
      const top = g[0].replace(/\./g, " ").trim();
      assert.ok(top.length >= 20 && !top.includes(" "), "one unbroken ridge");
      const rows = g.slice(0, 10).filter((r) => r.includes("y")).map((r) => /y+/.exec(r)[0].length);
      assert.ok(rows.length >= 3 && rows.every((n) => n >= 3), `a round rosette, no thin bars: ${rows}`);
      const at = g.findIndex((r) => r.includes("y")), x = g[at].indexOf("y");
      assert.deepEqual(g.slice(at, at + 3).map((r) => r.slice(x, x + 3)), ["yyy", "yyy", "yyy"], "the sun's middle is round and filled: no plus");
    }
  });
  test("the gate's carving: the sun's ring of rays on the lintel and the twisted rope down both posts, mirrored", () => {
    const g = I.GATE[0], at = g.findIndex((r) => r.includes("y")), x = g[at].indexOf("y");
    assert.equal(g[at - 1].slice(x - 1, x + 4), "lblbl", "rays above the sun");
    assert.equal(g[at + 3].slice(x - 1, x + 4), "lblbl", "rays below it");
    assert.deepEqual([g[at + 1][x - 1], g[at + 1][x + 3]], ["l", "l"], "rays at its sides");
    const posts = g.slice(9).map((r) => [r.slice(2, 5), r.slice(21, 24)]);
    for (const [i, [L, R]] of posts.entries()) {
      assert.equal(R, [...L].reverse().join(""), `row ${i + 9}: the right post mirrors the left`);
      assert.equal([...L].sort().join(""), "abl", `row ${i + 9}: a light strand, its shadow and the wood`);
      if (i) assert.equal(L.indexOf("l"), (posts[i - 1][0].indexOf("l") + 1) % 3, "the strand runs on a diagonal: twisted, not banded");
    }
  });
  test("the yoke poles read as no cross: no wooden bar crossing a shaft with wood above and below it, stood or carried", () => {
    // a plus: a wood pixel with wood left and right of it and wood above and below it
    const plus = (f, wood) => f.some((r, y) => [...r].some((ch, x) => wood.includes(ch) && wood.includes(r[x - 1]) && wood.includes(r[x + 1]) && wood.includes((f[y - 1] || "")[x]) && wood.includes((f[y + 1] || "")[x])));
    I.POLE.forEach((f, k) => {
      assert.equal(plus(f, "ab"), false, `stood pole, stage ${k}`);
      const bars = f.filter((r) => /[ab]{3,}/.test(r)).length;
      assert.equal(bars, 0, `stage ${k}: no bar across the shaft at all`);
    });
    for (const l of I.TANJA_LOOKS) assert.equal(plus(I.TANJA[l][0], "ab"), false, `carried, ${l}`);
  });
  test("the furrow and the stream tile along an edge; the stream's last frame is the ice", () => {
    assert.deepEqual(size(I.FURROW), [12, 4]);
    assert.deepEqual(size(I.STREAM), [16, 4]);
    assert.ok(I.STREAM[I.ICE].join("").includes("I") && !I.STREAM[0].join("").includes("I"));
  });
});

describe("content", () => {
  test("no art, actor or decoration named after what is left out", () => {
    const banned = /priest|church|cross|bless|holy|bottle|glass|whip/i;
    for (const k of Object.keys(I.ART)) assert.ok(!banned.test(k), k);
    const text = readFileSync(new URL("../../../src/seasons/tanjaua-ro.js", import.meta.url), "utf8");
    for (const m of text.matchAll(/(?:C\.actor|run\.decorate|edgeStrip)\([^,]*,\s*"([^"]+)"|id:\s*"([^"]+)"|name:\s*"([^"]+)"/g)) {
      const n = m[1] || m[2] || m[3];
      assert.ok(!banned.test(n), n);
    }
  });
});
