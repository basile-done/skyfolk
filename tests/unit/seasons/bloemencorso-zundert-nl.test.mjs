// Bloemencorso Zundert (Noord-Brabant; the first Sunday of September, two
// lead-up days and the Monday after): the calendar 2027 to 2031, the scene
// for each part and time of day, the float's level of colour (it never
// falls, a diary mark raises a GAIN cell by one and no other), the parade's
// judging (never in wild weather, the prize only with the window's draw),
// the four day shapes, and the art rules (the float in the six dahlia
// colours, a bare papier-mache frame 0, faces in the shared skin, the jury
// member in skin and clothes).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T } from "../env.mjs";

const ID = "bloemencorso-zundert-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, daysFromDay: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const PARTS = { fri: { part: "lead", dayIndex: 0, daysToDay: 2 }, sat: { part: "lead", dayIndex: 1, daysToDay: 1 }, sun: { part: "day" }, mon: { part: "after", daysFromDay: 1 } };
const cells = (p, extra = {}) => CELLS.map(([phase, rising]) => ctx({ ...PARTS[p], phase, rising, ...extra }));
const chars = (frames) => new Set(frames.flat().join(""));

describe("Bloemencorso Zundert on the calendar", () => {
  // by hand, the first Sunday of September: 5 Sep 2027, 3 Sep 2028, 2 Sep 2029, 1 Sep 2030, 7 Sep 2031
  const TABLE = [[2027, [9, 3], [9, 4], [9, 5], [9, 6]], [2028, [9, 1], [9, 2], [9, 3], [9, 4]], [2029, [8, 31], [9, 1], [9, 2], [9, 3]], [2030, [8, 30], [8, 31], [9, 1], [9, 2]], [2031, [9, 5], [9, 6], [9, 7], [9, 8]]];
  test("2027 to 2031: Friday and Saturday the lead-up, Sunday the parade, Monday the after; nothing on the Thursday or the Tuesday", () => {
    for (const [y, fri, sat, sun, mon] of TABLE) {
      const thu = new Date(Date.UTC(y, fri[0] - 1, fri[1] - 1)), tue = new Date(Date.UTC(y, mon[0] - 1, mon[1] + 1));
      assert.equal(beat(y, thu.getUTCMonth() + 1, thu.getUTCDate()), null, `${y} Thursday`);
      assert.deepEqual(beat(y, ...fri), ["lead", 0], `${y} Friday`);
      assert.deepEqual(beat(y, ...sat), ["lead", 1], `${y} Saturday`);
      assert.deepEqual(beat(y, ...sun), ["day", 0], `${y} Sunday`);
      assert.deepEqual(beat(y, ...mon), ["after", 0], `${y} Monday`);
      assert.equal(beat(y, tue.getUTCMonth() + 1, tue.getUTCDate()), null, `${y} Tuesday`);
    }
  });
  test("the facts: the first Sunday of September, lead 2, after 1, no phase limits, Noord-Brabant, the Netherlands, 0.3.1", () => {
    assert.deepEqual(S.date.how.slice(0, 4), ["nthWeekday", 9, 0, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 1]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.region, ["Noord-Brabant"]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Bloemencorso Zundert");
  });
});

describe("the story", () => {
  const sc = (c, o) => { const p = I.plan(c, {}, o); return [p.opener, p.scene]; };
  test("the lead-up: the pinning in every cell, the crates opening dawn and the morning", () => {
    for (const p of ["fri", "sat"]) assert.deepEqual(cells(p).map((c) => sc(c)), [[null, "pin"], ["crates", "pin"], ["crates", "pin"], [null, "pin"], [null, "pin"], [null, "pin"]]);
    const dawn = cells("fri")[1];
    assert.deepEqual([0, 1, 2, 3].map((seq) => I.plan(dawn, {}, { seq }).play), ["crates", "pin", "crates", "pin"]);
  });
  test("Sunday: the last zone in the small hours, out then the parade at dawn, the parade by day, the parade then the float at rest in the evening", () => {
    assert.deepEqual(cells("sun").map((c) => sc(c)), [[null, "last"], ["out", "parade"], [null, "parade"], [null, "parade"], [null, "parade"], ["parade", "stand"]]);
    const [, dawn, , , , eve] = cells("sun");
    assert.deepEqual([0, 1, 2].map((seq) => I.plan(dawn, {}, { seq }).play), ["out", "parade", "parade"]);
    assert.deepEqual([0, 1, 2].map((seq) => I.plan(eve, {}, { seq }).play), ["parade", "stand", "stand"]);
  });
  test("Monday: the float on show in every cell, a builder standing by it; one onlooker at a time from dusk to the small hours", () => {
    assert.deepEqual(cells("mon").map((c) => I.plan(c).scene), Array(6).fill("show"));
    assert.deepEqual(cells("mon").map((c) => I.plan(c).crowd), [1, 2, 2, 2, 1, 1]);
    assert.deepEqual(cells("mon").map((c) => I.plan(c).builders), Array(6).fill(1), "a builder by the float");
    assert.deepEqual(cells("mon").map((c) => I.plan(c).child), Array(6).fill(false));
  });
  test("the about file's scenes are the plan's", () => {
    const about = JSON.parse(readFileSync(new URL(`../../../src/about/${ID}.json`, import.meta.url), "utf8"));
    const seen = new Set();
    for (const p of Object.keys(PARTS)) for (const c of cells(p)) for (const seq of [0, 1]) seen.add(I.plan(c, {}, { seq }).play);
    assert.deepEqual([...seen].sort(), Object.keys(about.scenes).sort());
  });
  test("the cast: two builders and the child by day, one builder at night, the lamp lit from dusk and in fog", () => {
    assert.deepEqual(cells("fri").map((c) => I.plan(c, {}, { seq: 1 }).builders), [1, 1, 1, 2, 2, 1]);
    assert.deepEqual(cells("fri").map((c) => I.plan(c, {}, { seq: 1 }).child), [false, true, true, true, true, false]);
    assert.deepEqual(cells("sat").map((c) => I.plan(c).lamp), [true, false, false, false, true, true]);
    assert.equal(I.plan(ctx({ ...PARTS.fri, phase: "morning", rising: true, family: "fog", condition: "fog" })).lamp, true);
    assert.equal(I.plan(cells("sun")[0]).lamp, true);
    assert.deepEqual(cells("sun").slice(1).map((c) => I.plan(c).lamp), [false, false, false, false, false], "no lamp on the float");
  });
});

describe("the float's level of colour", () => {
  const ALL = [...cells("fri"), ...cells("sat"), ...cells("sun")];
  test("Friday starts at 2, it never falls from Friday's small hours to Sunday's evening, below 8 in the lead-up, 8 from Sunday's dawn", () => {
    for (const st of [{}, { z0: true, z2: true, z3: true, z5: true }]) {
      const lv = ALL.map((c) => I.plan(c, st).level);
      for (let i = 1; i < lv.length; i++) assert.ok(lv[i] >= lv[i - 1], `${lv}`);
    }
    assert.equal(I.plan(cells("fri")[0]).level, 2);
    for (const c of [...cells("fri"), ...cells("sat")]) assert.ok(I.plan(c, { z0: true, z2: true, z3: true, z5: true }).level < 8);
    for (const c of cells("sun").slice(1)) assert.equal(I.plan(c).level, 8);
    for (const c of cells("mon")) assert.equal(I.plan(c).level, 8);
  });
  test("a diary mark raises a GAIN cell by one and no other; a GAIN cell not yet marked fills one zone", () => {
    for (const p of ["fri", "sat", "sun"]) cells(p).forEach((c, k) => {
      const i = { fri: 0, sat: 1, sun: 2 }[p], gain = I.GAIN[i].includes(k), bare = I.plan(c), marked = I.plan(c, { [`z${k}`]: true });
      assert.equal(bare.level, I.FROM[i][k]);
      assert.equal(marked.level, bare.level + (gain ? 1 : 0), `${p} ${k}`);
      assert.equal(bare.gain, gain);
      assert.equal(marked.gain, false);
      for (let o = 0; o < 6; o++) if (o !== k) assert.equal(I.plan(c, { [`z${o}`]: true }).level, bare.level, `${p} ${k} by z${o}`);
    });
  });
});

describe("the weather", () => {
  const at = (family, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family], ...extra }), {}, { prize: true });
  test("the judging only in the parade, never in wild weather; the float stands still in wild weather", () => {
    for (const f of Object.keys(FAMILIES)) {
      const p = at(f), wild = f === "storm" || f === "exceptional";
      assert.equal(p.judging, !wild, f);
      assert.equal(p.prize, !wild, f);
      assert.equal(p.roll, !wild, f);
    }
    for (const p of ["fri", "sat", "sun", "mon"]) for (const c of cells(p)) for (const seq of [0, 1]) { const q = I.plan(c, {}, { seq, prize: true }); if (q.play !== "parade") assert.equal(q.judging, false, q.play); }
  });
  test("the prize: only with the window's draw, and only at the first parade of the window", () => {
    assert.equal(I.plan(ctx()).prize, false);
    assert.equal(I.plan(ctx(), {}, { prize: true }).prize, true);
    assert.equal(I.plan(ctx(), {}, { prize: true, first: false }).prize, false);
  });
  test("petals blow off the float only out of doors in wind; snow; the slip on ice", () => {
    assert.equal(at("partly", { condition: "windy" }).petals, true);
    assert.equal(at("clear").petals, false);
    assert.equal(I.plan(ctx({ ...PARTS.fri, condition: "windy", family: "partly" })).petals, false, "not under the tent");
    assert.equal(at("snow").snow, true);
    assert.equal(at("clear", { band: "freezing" }).slip, true);
  });
});

describe("the four day shapes", () => {
  const SHAPES = { night: [0, 5], day: [2, 3], ndn: [0, 1, 4, 5], light: [1, 2, 3, 4] };
  test("every date plays a scene at every step, and Sunday reaches the parade in each", () => {
    for (const [name, list] of Object.entries(SHAPES)) {
      let parade = false;
      for (const p of Object.keys(PARTS)) for (const k of list) for (const seq of [0, 1, 2]) {
        const q = I.plan(cells(p)[k], {}, { seq });
        assert.ok(["crates", "pin", "last", "out", "parade", "stand", "show"].includes(q.play), `${name} ${p} ${k}`);
        if (p === "sun" && q.play === "parade") parade = true;
      }
      assert.ok(parade, name);
    }
  });
});

describe("the art", () => {
  const FULL = new Set([..."rdyhjpczxwkt"]);
  test("the float in full colour: the six dahlia colours and their shades only; frame 0 bare papier-mache", () => {
    for (const ch of chars([I.WAGEN[I.ZONES]])) if (ch !== ".") assert.ok(FULL.has(ch), ch);
    for (const ch of chars(I.RIJDT)) if (ch !== ".") assert.ok(FULL.has(ch), ch);
    for (const ch of chars([I.WAGEN[0]])) if (ch !== ".") assert.ok("mqtk".includes(ch), ch);
    for (const f of I.WAGEN) for (const ch of "uvg") assert.ok(!f.join("").includes(ch));
    assert.equal(I.WAGEN.length, I.ZONES + 1);
    for (let l = 1; l <= I.ZONES; l++) assert.notDeepEqual(I.WAGEN[l], I.WAGEN[l - 1], `level ${l} adds colour`);
  });
  test("the finished owl is warm: every coloured dahlia is red, orange or yellow (no pink, no purple), some of it deep red", () => {
    const hsl = (hex) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
      if (!d) return { h: 0, s: 0, l: mx };
      const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      return { h: (h * 60 + 360) % 360, s: d, l: (mx + mn) / 2 };
    };
    const warm = (hex) => { const { h } = hsl(hex); return h <= 55 || h >= 345; };
    const used = new Set([...chars([I.WAGEN[I.ZONES]])].filter((ch) => !".wkt".includes(ch)));
    for (const ch of used) assert.ok(warm(I.BZ_PAL[ch]), `${ch} ${I.BZ_PAL[ch]}`);
    assert.ok([...used].some((ch) => { const c = hsl(I.BZ_PAL[ch]); return (c.h < 10 || c.h > 350) && c.l < 0.4; }), "a deep red");
    for (const ch of chars(I.ART.dahlia.frames)) if (!".wj".includes(ch)) assert.ok(warm(I.BZ_PAL[ch]), `dahlia ${ch}`);
  });
  test("the float's sprites are its dahlias and papier-mache in the show's palette, dressed with a glow of 0", () => {
    for (const k of ["wagen", "wagenRijdt"]) {
      assert.equal(I.ART[k].pal, I.BZ_PAL);
      assert.deepEqual(Object.keys(I.ART[k]).sort(), ["frames", "pal"], k);
      for (const ch of chars(I.ART[k].frames)) if (ch !== ".") assert.ok(FULL.has(ch) || "mqtk".includes(ch), `${k}: ${ch}`);
    }
    assert.equal(I.FLOAT_DRESS.glow, 0);
  });
  test("every face is the shared skin; the jury member is skin, hair and clothes", () => {
    assert.ok(T.PAL && T.PAL.s);
    assert.equal(I.BZ_PAL.s, T.PAL.s);
    for (const f of [...I.BOUWER, ...I.TELER, ...I.PERSON, ...I.KIND]) assert.ok(f.join("").includes("s"));
    const jury = I.ART.jury.frames;
    for (const ch of chars(jury)) if (ch !== ".") assert.ok("sk6905".includes(ch), `jury: ${ch}`);
  });
  test("sprite sizes: people 12 × 16, the child 10 × 13, the float 52 × 34", () => {
    for (const f of [...I.BOUWER, ...I.TELER, ...I.PERSON]) assert.deepEqual([f[0].length, f.length], [12, 16]);
    for (const f of I.KIND) assert.deepEqual([f[0].length, f.length], [10, 13]);
    for (const f of [...I.WAGEN, ...I.RIJDT]) assert.deepEqual([f[0].length, f.length], [52, 34]);
  });
});
