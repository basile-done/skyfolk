// Božić (the Serbian Christmas): the window on the calendar (Badnji dan,
// 6 January, then 7–9 January), the scene each part plays by phase and
// sequence, the hearth and its embers in every weather, the churchyard's
// steady fire and the church's looks, the slip that never comes while the
// oak or a twig is carried, snow's punchline, the special days with missing
// phases, the sprite rules and the content rules of the source.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("bozic-rs");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex, b.daysToDay]; };
const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BEATS = [["lead", 0], ["day", 0], ["day", 1], ["day", 2]];
const wx = (family, extra = {}) => ({ family, condition: FAMILIES[family], ...extra });

describe("Božić on the calendar: Badnji dan, then 7–9 January", () => {
  test("2027–2031: 5 Jan nothing, 6 Jan the lead-up (1 day to go), 7–9 Jan the days, 10 Jan nothing", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 5), null, `${y}`);
      assert.deepEqual(beat(y, 1, 6), ["bozic-rs", "lead", 0, 1], `${y}`);
      assert.deepEqual(beat(y, 1, 7).slice(0, 3), ["bozic-rs", "day", 0], `${y}`);
      assert.deepEqual(beat(y, 1, 8).slice(0, 3), ["bozic-rs", "day", 1], `${y}`);
      assert.deepEqual(beat(y, 1, 9).slice(0, 3), ["bozic-rs", "day", 2], `${y}`);
      assert.equal(beat(y, 1, 10), null, `${y}`);
    }
  });
  test("the facts: Serbia, nationwide, lead 1, no afterglow, snow caps, no phases", () => {
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Božić");
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.snowCaps, true);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
  });
  test("seasonal_preview picks each beat", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-08-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("bozic-rs:lead"), ["lead", 0]);
    assert.deepEqual(pick("bozic-rs:day"), ["day", 0]);
    assert.deepEqual(pick("bozic-rs:day:2"), ["day", 2]);
  });
});

describe("the story: the scene by part, phase and sequence", () => {
  const P = (part, i, extra, seq = 0, mem = null) => I.sceneOf(ctx(part, i, extra), seq, mem);
  test("lead-up: the cutting at dawn and in the small hours, to the door by day, carrying in at dusk (then the churchyard and the straw hunt in turn), the straw hunt in the evening", () => {
    assert.equal(P("lead", 0, { phase: "dawn" }), "cutting");
    assert.equal(P("lead", 0, { phase: "night", rising: true }), "cutting");
    assert.equal(P("lead", 0, { phase: "morning" }), "toDoor");
    assert.equal(P("lead", 0, { phase: "afternoon", rising: false }), "toDoor");
    assert.equal(P("lead", 0, { phase: "dusk", rising: false }), "carryIn");
    assert.deepEqual([1, 2, 3, 4].map((s) => P("lead", 0, { phase: "dusk", rising: false }, s, { lit: true })), ["churchyard", "strawHunt", "churchyard", "strawHunt"], "once the oak is in, the churchyard and the hunt take turns");
    for (const ph of ["dawn", "morning", "afternoon"]) for (const s of [0, 1, 2, 3]) assert.notEqual(P("lead", 0, { phase: ph }, s, { lit: true, cut: true }), "churchyard", `${ph} ${s}`);
    for (const s of [0, 1, 2, 3]) assert.notEqual(P("lead", 0, { phase: "night", rising: false }, s, { lit: true }), "churchyard", "only at dusk");
    for (const [part, i] of [["day", 0], ["day", 1], ["day", 2]]) for (const s of [0, 1, 2, 3]) assert.notEqual(P(part, i, { phase: "dusk" }, s, { lit: true }), "churchyard", `${part}:${i}`);
    assert.equal(P("lead", 0, { phase: "night", rising: false }), "strawHunt");
    assert.equal(P("lead", 0, { phase: "night", rising: null }), "strawHunt");
  });
  test("the oak is felled once a window: later sequences at dawn and in the small hours take it to the door", () => {
    for (const ex of [{ phase: "dawn" }, { phase: "night", rising: true }]) {
      assert.equal(P("lead", 0, ex, 1, { cut: false }), "cutting", "not yet felled (cut short)");
      for (const seq of [1, 2, 3]) assert.equal(P("lead", 0, ex, seq, { cut: true }), "toDoor", `${ex.phase} ${seq}`);
    }
  });
  test("day 0: the visitor first in the morning (then the bread), the bread first later in the day (then the farewell)", () => {
    for (const ex of [{ phase: "dawn" }, { phase: "morning" }, { phase: "night", rising: true }]) {
      assert.deepEqual([0, 1, 2, 3].map((s) => P("day", 0, ex, s)), ["visitor", "bread", "visitor", "bread"], JSON.stringify(ex));
    }
    for (const ex of [{ phase: "afternoon", rising: false }, { phase: "dusk", rising: false }, { phase: "night", rising: false }, { phase: "night", rising: null }]) {
      assert.deepEqual([0, 1, 2, 3].map((s) => P("day", 0, ex, s)), ["bread", "farewell", "bread", "farewell"], JSON.stringify(ex));
    }
  });
  test("day 1 the neighbours, day 2 the straw to the tree, in every phase; exceptional weather the calm minimum in every part", () => {
    for (const ph of PHASES) {
      assert.equal(P("day", 1, { phase: ph }), "neighbours");
      assert.equal(P("day", 2, { phase: ph }), "strawOut");
      for (const [part, i] of BEATS) assert.equal(P(part, i, { ...wx("exceptional"), phase: ph }), "calm", `${part}:${i} ${ph}`);
    }
  });
  test("a window's memory: the oak, the fire and the straw as the first scene finds them", () => {
    const m = (part, i, ex) => { const c = ctx(part, i, ex); return I.memOf(c, I.sceneOf(c)); };
    assert.deepEqual(m("lead", 0, { phase: "dawn" }), { lit: false, oak: "none", straw: 0, bundles: 0, broken: false });
    assert.equal(m("lead", 0, { phase: "morning" }).oak, "none", "the first sequence brings it");
    assert.deepEqual([m("lead", 0, { phase: "dusk" }).oak, m("lead", 0, { phase: "dusk" }).lit], ["leaning", false]);
    assert.deepEqual([m("lead", 0, { phase: "night", rising: false }).oak, m("lead", 0, { phase: "night", rising: false }).straw], ["in", 1]);
    assert.deepEqual([m("day", 2, { phase: "morning" }).bundles, m("day", 2, { phase: "afternoon" }).bundles, m("day", 2, { phase: "dusk" }).bundles], [0, 2, 2]);
    assert.ok(m("day", 2, { phase: "afternoon" }).straw < 1, "the straw was partly carried out already");
    assert.equal(I.bundlesPer(ctx("day", 2, { phase: "night" })), 1);
    assert.equal(I.bundlesPer(ctx("day", 2, wx("storm"))), 1);
    assert.equal(I.bundlesPer(ctx("day", 2)), 2);
  });
});

describe("the hearth and its embers", () => {
  const H = (part, i, extra, scene) => I.hearthFrame(ctx(part, i, extra), scene);
  test("laid (unlit) on the lead-up before the oak is in; lit for the straw hunt and on every main day", () => {
    for (const ph of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(H("lead", 0, { phase: ph }).lit, false, ph);
    assert.equal(H("lead", 0, { phase: "night", rising: false }).lit, true);
    assert.equal(H("lead", 0, { phase: "night", rising: true }).lit, false, "the small hours: the cutting");
    assert.equal(I.hearthFrame(ctx("lead", 0, { phase: "dusk" }), "carryIn", true).lit, true, "once lit in the window");
    for (const i of [0, 1, 2]) for (const ph of PHASES) assert.equal(H("day", i, { phase: ph }).lit, true, `${i} ${ph}`);
  });
  test("low in rain, storm, heat, warm by day and on the third day; full at a warm dusk; snow and frost on the stones", () => {
    for (const f of ["rain", "storm"]) assert.equal(H("day", 0, wx(f)).low, true, f);
    assert.equal(H("day", 0, { band: "hot", phase: "night" }).low, true);
    assert.equal(H("day", 0, { band: "warm", phase: "morning" }).low, true);
    assert.equal(H("day", 0, { band: "warm", phase: "dusk" }).low, false);
    assert.equal(H("day", 0, {}).low, false);
    assert.equal(H("day", 2, {}).low, true);
    assert.equal(H("day", 0, wx("snow", { band: "freezing" })).cover, "snow");
    assert.equal(H("day", 0, { band: "freezing" }).cover, "frost");
    assert.equal(H("day", 0, {}).cover, null);
  });
  test("the household's fire is lit while the churchyard plays (it was lit before)", () => {
    assert.equal(H("lead", 0, { phase: "dusk" }, "churchyard").lit, true);
  });
  test("the glow breathes at dusk, at night and in fog, and is still by day", () => {
    assert.equal(H("day", 0, { phase: "morning" }).breathe, false);
    for (const ph of ["dusk", "night"]) assert.equal(H("day", 0, { phase: ph }).breathe, true, ph);
    assert.equal(H("day", 0, wx("fog")).breathe, true);
  });
  test("embers: one every 900 ms, 1400 in rain, heat and on the third day, 1200 in a storm; a stir never below 300 ms", () => {
    assert.equal(I.emberGap(ctx("day", 0)), 900);
    assert.equal(I.emberGap(ctx("day", 0, wx("rain"))), 1400);
    assert.equal(I.emberGap(ctx("day", 0, { band: "hot" })), 1400);
    assert.equal(I.emberGap(ctx("day", 2)), 1400);
    assert.equal(I.emberGap(ctx("day", 0, wx("storm"))), 1200);
    assert.equal(I.STIR, 300);
    for (const f of Object.keys(FAMILIES)) for (const b of BANDS) assert.ok(I.emberGap(ctx("day", 0, wx(f, { band: b }))) >= I.STIR);
    assert.equal(I.emberRise(ctx("day", 0, wx("fog"))).up, 14);
    assert.deepEqual([wx("rain"), wx("clear"), { condition: "windy", family: "partly" }, wx("storm")].map((w) => I.emberRise(ctx("day", 0, w)).dx), [0, 6, 14, 22]);
  });
});

describe("the churchyard: the church and the town's steady fire", () => {
  test("the fire is low in rain, storm and heat; its glow a fixed faint opacity in every weather, band and phase", () => {
    for (const f of ["rain", "storm"]) assert.equal(I.yardFire(ctx("lead", 0, wx(f, { phase: "dusk" }))).low, true, f);
    assert.equal(I.yardFire(ctx("lead", 0, { band: "hot", phase: "dusk" })).low, true);
    assert.equal(I.yardFire(ctx("lead", 0, { phase: "dusk" })).low, false);
    for (const f of Object.keys(FAMILIES)) for (const b of BANDS) for (const ph of PHASES) {
      const F = I.yardFire(ctx("lead", 0, wx(f, { band: b, phase: ph })));
      assert.ok(F.glow > 0 && F.glow <= 0.5, `${f} ${b} ${ph}: ${F.glow}`);
      assert.ok(F.gap >= 1600, `${f} ${b} ${ph}: one ember at a time`);
    }
  });
  test("the church's look: snow on the roofs > wet walls > frost > plain", () => {
    assert.deepEqual(["snow", "rain", "clear"].map((f) => I.churchFrame(ctx("lead", 0, wx(f, { band: "freezing" })))), [1, 3, 2]);
    assert.equal(I.churchFrame(ctx("lead", 0)), 0);
    const snowy = I.CHURCH[1].join("").split("n").length - 1;
    assert.ok(snowy >= 15, `snow on the roofs: ${snowy} px`);
    assert.ok(I.CHURCH[1].every((r, y) => [...r].every((c, x) => c !== "n" || I.CHURCH[0][y][x] === "G")), "snow only where the roofs are");
  });
  test("each twig makes the pile bigger, never the flames: the pile's top rows (under the flames) are the same in every frame", () => {
    assert.equal(I.PILE.length, 5);
    const count = (f) => f.join("").replace(/\./g, "").length;
    for (let k = 1; k < 5; k++) assert.ok(count(I.PILE[k]) > count(I.PILE[k - 1]), `frame ${k}`);
    for (const f of I.PILE) assert.deepEqual(f.slice(0, 8), I.PILE[0].slice(0, 8));
    assert.ok(!I.ART.pile.frames.flat().join("").match(/[fFE]/), "no flame in the pile itself");
  });
  test("three townspeople with a twig each: the household's drawings recoloured", () => {
    assert.deepEqual(I.TOWN, ["gradjanin", "gradjanka", "dete"]);
    assert.equal(I.ART.gradjanin.frames, I.POLO);
    assert.equal(I.ART.gradjanka.frames, I.BAKA);
    assert.equal(I.ART.dete.frames, I.UNUK);
    assert.notEqual(I.TOWN_PAL.c, I.BZ_PAL.c);
    assert.notEqual(I.TOWNW_PAL.m, I.BZ_PAL.m);
    assert.notEqual(I.TOWNW_PAL.m, I.NB_PAL.m);
    assert.notEqual(I.TOWNK_PAL.m, I.BZ_PAL.m);
  });
  test("the churchyard's box holds the church and the fire side by side, under its height", () => {
    // painted size: one outline pixel each side, scale 2
    const size = (k) => { const f = I.ART[k].frames[0]; return { w: (f[0].length + 2) * 2, h: (f.length + 2) * 2 }; };
    const S = { church: size("church"), pile: size("pile") };
    assert.deepEqual([I.CHURCH[0][0].length, I.CHURCH[0].length], [22, 28]);
    assert.ok(S.church.h <= I.YARD_H && S.pile.h <= I.YARD_H);
    assert.ok(S.church.w <= I.FIRE_X && I.FIRE_X + S.pile.w <= I.YARD_W);
  });
  test("the church carries the plain cross (the shared one) on its dome, with no snow on it", () => {
    const cross = [[10, 0], [9, 1], [10, 1], [11, 1], [10, 2]];
    for (const [x, y] of cross) assert.equal(I.CHURCH[0][y][x], "k", `${x},${y}`);
    assert.equal(I.CHURCH[0].slice(0, 3).join("").replace(/\./g, "").length, cross.length, "nothing else above the dome");
    for (const [x, y] of cross) assert.equal(I.CHURCH[1][y][x], "k", "the cross stays bare in snow");
  });
  test("the churchyard's card has room above it: never the lower card of a stack, nor one whose measured room is short", () => {
    const card = (top, left = 0, extra = {}) => ({ el: { top, left }, top, left, width: 300, height: 120, ...extra });
    const upper = card(100), lower = card(230), beside = card(230, 400);
    assert.equal(I.yardRoom(lower, [upper, lower]), false, "the card above is within the churchyard's height");
    assert.equal(I.yardRoom(upper, [upper, lower]), true);
    assert.equal(I.yardRoom(beside, [upper, lower, beside]), true, "a card above only to the side does not count");
    assert.equal(I.yardRoom(card(300, 0, { room: 20 }), []), false, "its own room under the strip too short");
    const hearth = card(100, 0, { width: 400 }), door = card(100, 420, { width: 150 }), stacked = card(200, 420);
    const st = { hearthEl: hearth.el, doorEl: door.el, thirdEl: door.el };
    I.chooseRoles([hearth, door, stacked], st, null);
    assert.equal(st.churchEl, null, "the only other wide card is under another: no churchyard (the straw hunt instead)");
    const free = card(100, 900), st2 = { hearthEl: hearth.el, doorEl: door.el, thirdEl: door.el };
    I.chooseRoles([hearth, door, stacked, free], st2, null);
    assert.equal(st2.churchEl, free.el, "a wide card with room above it");
  });
  test("the three townspeople stand by the churchyard's fire side by side without overlapping, inside the room right of it", () => {
    const w = (k) => (I.ART[k].frames[0][0].length + 2) * 2;
    const gap = (a, b) => (w(a) + w(b)) / 2 + 4;
    const far = 12 + gap("dete", "gradjanka") + gap("gradjanka", "gradjanin") + w("gradjanin") / 2;
    assert.ok(I.FIRE_X + (I.ART.pile.frames[0][0].length + 2) * 2 + far <= I.YARD_W + I.YARD_ROOM - 8, `the furthest stands ${far} px right of the fire`);
  });
});

describe("weather", () => {
  test("no slip while the oak is carried or on the visitor's arrival, in every band; the shared slip elsewhere", () => {
    for (const b of BANDS) {
      const c = ctx("lead", 0, { band: b });
      for (const scene of ["cutting", "carryIn", "visitor", "churchyard"]) assert.equal(I.slipFor(c, scene), false, `${scene} ${b}`);
      assert.equal(I.slipFor(c, "toDoor", true), false);
      assert.equal(I.slipFor(c, "bread"), b === "freezing", `bread ${b}`);
    }
  });
  test("the punchline: palm up then a jump only on day 0 in snow; palm up alone in rain and storm; nothing else", () => {
    assert.deepEqual(I.punchline(ctx("day", 0, wx("snow"))), [I.D.palm, I.D.jump]);
    assert.deepEqual([I.D.palm, I.D.jump], [10, 4]);
    assert.deepEqual(I.punchline(ctx("day", 0, wx("rain"))), [I.D.palm]);
    assert.deepEqual(I.punchline(ctx("day", 0, wx("storm"))), [I.D.palm]);
    assert.equal(I.punchline(ctx("day", 0)), null);
    assert.equal(I.punchline(ctx("day", 1, wx("snow"))), null);
    assert.equal(I.punchline(ctx("lead", 0, wx("snow"))), null);
  });
  test("the looks: snow > wet > wind > frost > plain", () => {
    assert.deepEqual(["snow", "rain", "storm", "clear"].map((f) => I.oakFrame(ctx("lead", 0, wx(f, { band: "freezing" })))), [3, 2, 1, 4]);
    assert.equal(I.oakFrame(ctx("lead", 0)), 0);
    assert.equal(I.oakFrame(ctx("lead", 0, { condition: "windy", family: "partly" })), 1);
    assert.deepEqual(["snow", "rain", "clear"].map((f) => I.strawFrame(ctx("day", 0, wx(f, { band: "freezing" })))), [2, 1, 3]);
    assert.deepEqual(["snow", "rain", "clear"].map((f) => I.treeFrame(ctx("day", 2, wx(f, { band: "freezing" })))), [1, 3, 2]);
    assert.deepEqual(["snow", "rain", "clear"].map((f) => I.bundleFrame(ctx("day", 2, wx(f)))), [2, 1, 0]);
    assert.deepEqual(["snow", "clear"].map((f) => I.saplingFrame(ctx("lead", 0, wx(f, { band: "freezing" })))), [1, 2]);
    assert.deepEqual([I.tableFrame(ctx("day", 0)), I.tableFrame(ctx("day", 0), true), I.tableFrame(ctx("day", 1)), I.tableFrame(ctx("day", 1, wx("snow")))], [0, 1, 2, 3]);
    assert.equal(I.strokes(ctx("lead", 0, wx("storm"))), 2);
    assert.equal(I.strokes(ctx("lead", 0)), 3);
  });
});

describe("days with phases that may not come: every phase list plays a scene with an actor and the hearth", () => {
  const DAYS = { a: [["night", false], ["night", true]], b: [["morning", true], ["afternoon", false]], c: [["night", true], ["dawn", true], ["dusk", false], ["night", false]], d: [["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]] };
  for (const [k, list] of Object.entries(DAYS)) test(`(${k}) ${list.map((p) => p[0]).join(", ")}`, () => {
    for (const [part, i] of BEATS) for (const [phase, rising] of list) {
      const c = ctx(part, i, { phase, rising }), scene = I.sceneOf(c);
      assert.ok(["cutting", "toDoor", "carryIn", "strawHunt", "churchyard", "visitor", "bread", "farewell", "neighbours", "strawOut"].includes(scene), `${part}:${i} ${phase}: ${scene}`);
      assert.equal(typeof I.hearthFrame(c, scene).lit, "boolean");
    }
    // the visitor is always seen on day 0 when only night comes
    if (k === "a") for (const [phase, rising] of list) assert.ok([0, 1].map((s) => I.sceneOf(ctx("day", 0, { phase, rising }), s)).some((s) => s === "visitor" || s === "farewell"));
  });
});

describe("sprites", () => {
  test("every figure has frames 0–5 (walk, jump, slip) and more; all frames of a sprite the same size; palette keys known", () => {
    const art = I.ART;
    for (const k of ["deda", "polozajnik", "baka", "komsinica", "unuk", "unuka"]) assert.ok(art[k].frames.length >= 6, k);
    assert.equal(I.DEDA.length, 14);
    assert.equal(I.POLO.length, 12);
    assert.equal(I.BAKA.length, 12);
    assert.equal(I.UNUK.length, 10);
    for (const [name, d] of Object.entries(art)) {
      const pal = d.pal || T.PAL, rows = d.frames[0].length, cols = d.frames[0][0].length;
      for (const f of d.frames) { assert.equal(f.length, rows, name); for (const r of f) { assert.equal(r.length, cols, name); for (const ch of r) assert.ok(ch === "." || pal[ch], `${name}: ${ch}`); } }
    }
    assert.deepEqual([I.DEDA[0][0].length, I.DEDA[0].length], [14, 21]);
    assert.deepEqual([I.BAKA[0][0].length, I.BAKA[0].length], [14, 20]);
    assert.deepEqual([I.UNUK[0][0].length, I.UNUK[0].length], [10, 15]);
  });
  test("the neighbour woman is the grandmother recoloured, the granddaughter the grandson remapped; the strips fit their figures", () => {
    assert.equal(I.KOMSINICA, I.BAKA);
    assert.notEqual(I.NB_PAL.m, I.BZ_PAL.m);
    I.UNUK.forEach((f, i) => {
      const last = f.reduce((k, r, y) => (r.includes("m") ? y : k), -1);
      assert.deepEqual(I.UNUKA[i], f.map((r, y) => (y === last ? r.replace(/m/g, "x") : r.replace(/[yl]/g, "n"))), `frame ${i}`);
    });
    for (const [fig, strips] of [["deda", ["dedaSnow", "dedaShades", "dedaAxe"]], ["polozajnik", ["polozajnikSnow", "towel"]], ["baka", ["bakaSnow"]], ["unuk", ["unukSnow", "unukShades"]]]) {
      const f = I.ART[fig].frames;
      for (const s of strips) {
        const g = I.ART[s].frames;
        assert.equal(g.length, f.length, s);
        assert.deepEqual([g[0][0].length, g[0].length], [f[0][0].length + 2, f[0].length + 2], s);
        assert.equal(I.ART[s].ring, false, s);
      }
    }
  });
});

describe("content rules", () => {
  const src = readFileSync(new URL("../../../src/seasons/bozic-rs.js", import.meta.url), "utf8").toLowerCase();
  test("none of the words for what is left out", () => {
    for (const w of ["hristos", "nativity", "jesus", "priest", "gun", "pig", "prase", "rakija"]) assert.ok(!src.includes(w), w);
  });
  test("the church is drawn from outside only, and the churchyard plays no rite: no clergy among the sprites", () => {
    assert.ok(!Object.keys(I.ART).some((k) => /pop|svestenik|clergy/.test(k.toLowerCase())));
  });
  test("nothing at the churchyard fire that the sources do not record: no drink, no steam", () => {
    assert.ok(!Object.keys(I.ART).some((k) => /cup|steam|drink/.test(k.toLowerCase())));
    assert.ok(!/hot_cup|steamup/.test(src));
  });
  test("no clock-hour reads", () => assert.ok(!/gethours|getminutes|getutchours/.test(src)));
});
