// touloulou-fr: Dimanche gras (Western Easter − 49) to Ash Wednesday with the
// Friday and Saturday before; the scene per day and time of day; the covered
// figures' frames.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "touloulou-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ROWS = [{ part: "lead", dayIndex: 0, daysToDay: 2 }, { part: "lead", dayIndex: 1, daysToDay: 1 }, { dayIndex: 0 }, { dayIndex: 1 }, { dayIndex: 2 }, { dayIndex: 3 }];

describe("the calendar", () => {
  const FIRST = { 2027: [2, 7], 2028: [2, 27], 2029: [2, 11], 2030: [3, 3], 2031: [2, 23] };
  test("2027 to 2031: two days before as lead, four days, nothing after", () => {
    for (const [y, [m, d]] of Object.entries(FIRST)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.part, b.dayIndex]; };
      assert.deepEqual(beat(+y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
      assert.deepEqual([-3, -2, -1, 1, 2, 3, 4].map(at), [null, ["lead", 0], ["lead", 1], ["day", 1], ["day", 2], ["day", 3], null], `${y}`);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.date.how, ["westernEaster", -49, 4]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Guyane"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["bal paré-masqué"]);
    const pick = (pv) => { const b = T.seasonFor(card({ shows: { cultures: ["france"] }, seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead:1`), [ID, "lead", 1]);
    assert.deepEqual(pick(`${ID}:day:3`), [ID, "day", 3]);
  });
});

describe("the story", () => {
  const row = (r) => CELLS.map(([phase, rising]) => { const p = I.plan(ctx({ ...r, phase, rising })); return p.opener ? [p.opener, p.scene] : p.scene; });
  test("the scene table by day and time of day", () => {
    assert.deepEqual(ROWS.map(row), [
      ["band", "band", "cake", "cake", "cake", "arrive"],
      ["ball", "home", "dress", "dress", "arrive", "ball"],
      ["ball", "home", "band", ["parade", "jefarin"], "parade", "home"],
      ["ball", "home", "band", "band", "band", "band"],
      ["redblack", "redblack", "redblack", "redblack", "redblack", "redball"],
      ["redball", "vaval", "vaval", "vaval", "vaval", "vaval"],
    ]);
  });
  test("Sunday afternoon: the parade and Jé farin in turn, by the scenes seen; one stage for both", () => {
    assert.deepEqual([0, 1, 2, 3].map((turns) => I.sceneOf(ctx(), { turns })), ["parade", "jefarin", "parade", "jefarin"]);
    assert.equal(I.sceneOf(ctx(), { n: 5 }), "parade", "the morning's scenes do not count");
    assert.equal(I.plan(ctx(), { n: 0 }).stage, "jefarin");
  });
  test("children stand and play on Sunday afternoon only, never in the small hours", () => {
    for (const r of ROWS) for (const [phase, rising] of CELLS) for (const turns of [0, 1]) {
      const c = ctx({ ...r, phase, rising }), p = I.plan(c, { turns });
      const kids = I.layout(p, {}).res.some((q) => q.kid) || p.now === "jefarin";
      assert.equal(kids, r.dayIndex === 0 && !r.part && phase === "afternoon", `${p.row} ${phase}`);
    }
  });
  test("the dress: red and black on Mardi gras and in the red ball, black and white for Vaval", () => {
    assert.equal(I.plan(ctx({ dayIndex: 2 })).dress, "red");
    assert.equal(I.plan(ctx({ dayIndex: 3, phase: "night", rising: true })).dress, "red");
    assert.equal(I.plan(ctx({ dayIndex: 3 })).dress, "bw");
    assert.equal(I.plan(ctx()).dress, "pink");
  });
  test("a cut cake and a ribbon stay on the stage", () => {
    const at = (r, st) => I.layout(I.plan(ctx({ ...r, phase: "morning", rising: true })), st).props;
    assert.equal(at(ROWS[0], {}).find((p) => p.sp === "table").f, 0);
    assert.equal(at(ROWS[0], { cake: true }).find((p) => p.sp === "table").f, 1);
    assert.equal(at(ROWS[1], { ribbon: true }).find((p) => p.sp === "dress").f, 1);
  });
  test("Vaval lower in a storm; the cart only in calm weather and not on a phone", () => {
    const P = I.plan(ctx({ dayIndex: 3 })), Q = I.plan(ctx());
    assert.equal(I.walkersOf(P, ctx({ family: "storm" }), false)[0].kind, "vavalLow");
    assert.equal(I.walkersOf(P, ctx(), false)[0].kind, "vaval");
    const cart = (c, phone) => I.walkersOf(Q, c, phone).some((w) => w.kind === "cart");
    assert.deepEqual([cart(ctx(), false), cart(ctx({ family: "storm" }), false), cart(ctx(), true)], [true, false, false]);
  });
});

describe("the figures", () => {
  // every colour a covered figure is painted with, overlays included
  const keys = (frames) => new Set(frames.flatMap((f) => f.join("").split("")));
  const COVERED = ["lady_pink", "lady_red", "lady_bw", "jefarin", "vaval", "vavalLow"];
  test("no skin colour in any frame of a Touloulou or of Jé farin, their snow and their umbrella included", () => {
    const skin = new Set(["s", "x", "z"]);
    // the strips a covered figure can wear (snow; no shades on a covered face) and the shared umbrella
    for (const k of ["lady_pink", "lady_red", "lady_bw", "jefarin"]) assert.ok(I.umbOf(k), `${k} carries the umbrella in the rain`);
    const all = [...COVERED, "ladySnow", "jeSnow", "vavalSnow", "vavalLowSnow"].map((k) => [k, I.ART[k] && I.ART[k].frames]).concat([["UMBRELLA", [T.UMBRELLA]]]);
    for (const [k, frames] of all) {
      assert.ok(frames, k);
      for (const c of keys(frames)) {
        assert.ok(!skin.has(c), `${k}: ${c}`);
        // by colour too: no other key painted in a skin tone
        if (c !== ".") assert.ok(![...skin].some((s) => I.TL_PAL[s].toLowerCase() === String(I.TL_PAL[c]).toLowerCase()), `${k}: ${c} is a skin colour`);
      }
    }
    assert.ok(keys(I.ART.man0.frames).has("s"), "the check sees skin where there is some");
  });
  // The umbrella on a figure: its shaft (column 8 of the 17 × 17 picture, one
  // art px wide with an outline px on each side) at sprite column x/2 + 8,
  // rows y/2 + 5 to y/2 + 16; the canopy's lowest row (its outline) y/2 + 6.
  const umb = (u) => ({ col: u[0] / 2 + 8, top: u[1] / 2 + 5, end: u[1] / 2 + 16, low: u[1] / 2 + 6 });
  const at = (f, x, y) => (f[y] && f[y][x]) || ".";
  test("the shared umbrella's shaft is column 8, rows 5 to 16", () => {
    for (let y = 6; y < 17; y++) assert.equal(T.UMBRELLA[y][8], "k");
    assert.equal(T.UMBRELLA[17], undefined);
  });
  test("a Touloulou's umbrella: the shaft runs beside her hood and mask, never over her face (rows 4–6), and ends at her gloved hand", () => {
    const u = umb(I.UMB.lady);
    for (const k of ["lady_pink", "lady_red", "lady_bw"]) {
      assert.deepEqual(I.umbOf(k), I.UMB.lady, k);
      I.ART[k].frames.forEach((f, i) => {
        for (let y = Math.max(0, u.top); y <= Math.min(6, u.end); y++) for (const x of [u.col - 1, u.col, u.col + 1]) assert.equal(at(f, x, y), ".", `${k} frame ${i}: the shaft over ${x},${y}`);
        for (let y = 4; y <= 6; y++) for (const x of [u.col - 1, u.col, u.col + 1]) assert.equal(at(f, x, y), ".", `${k} frame ${i}: face row ${y}`);
      });
      for (const i of [0, 1, 2, 3, I.STAND]) {
        const f = I.ART[k].frames[i], near = [[u.col - 1, u.end + 1], [u.col, u.end + 1], [u.col - 1, u.end]];
        assert.ok(near.some(([x, y]) => at(f, x, y) !== "."), `${k} frame ${i}: the hand at the shaft's end`);
      }
    }
  });
  test("Jé farin's umbrella: held in his raised hand, the canopy above his cone, the shaft clear of hat and head", () => {
    const u = umb(I.UMB.jefarin), f = I.ART.jefarin.frames[I.ACT];
    const top = f.findIndex((r) => /[^.]/.test(r));
    assert.ok(u.low < top, `the canopy's lowest row ${u.low} above the cone's tip ${top}`);
    for (let y = 0; y <= u.end; y++) for (const x of [u.col - 1, u.col, u.col + 1]) assert.equal(at(f, x, y), ".", `the shaft over ${x},${y}`);
    assert.ok([[u.col - 1, u.end + 1], [u.col, u.end + 1]].some(([x, y]) => at(f, x, y) === "C"), "his hand at the shaft's end");
  });
  test("a child's and a grown-up's umbrella: the shaft beside the head", () => {
    for (const [k, rows] of [["k0", [0, 4]], ["k1", [0, 4]], ["man0", [0, 5]], ["guest2", [0, 5]]]) {
      const u = umb(I.umbOf(k));
      // (a child's hands up, frame 4, take hold of the shaft)
      for (const f of I.ART[k].frames.filter((f, i) => !(k[0] === "k" && i === I.ACT))) for (let y = rows[0]; y <= rows[1]; y++) for (const x of [u.col - 1, u.col, u.col + 1]) assert.equal(at(f, x, y), ".", `${k}: ${x},${y}`);
    }
    for (const k of ["drum0", "horn1", "vaval", "cart"]) assert.equal(I.umbOf(k), null, k);
  });
  test("Jé farin is a baker: a cone hat with a band and a brim wider than his head, a mask with an eye, a large apron", () => {
    const f = I.ART.jefarin.frames[I.STAND], span = (r) => { const m = [...r].map((c, x) => (c !== "." ? x : -1)).filter((x) => x >= 0); return m.length ? m[m.length - 1] - m[0] + 1 : 0; };
    const brim = f.findIndex((r, y) => y > 0 && span(r) > span(f[y - 1]) + 2);
    assert.ok(brim > 0 && /G/.test(f[brim - 1]), "a gold band on the cone, above the brim");
    assert.ok(span(f[brim]) > Math.max(...f.slice(brim + 1, brim + 6).map(span)), "the brim wider than the hood");
    assert.ok(/C+k/.test(f.slice(brim + 1, brim + 6).join("|")), "a pale mask with a dot eye");
    assert.ok(f.filter((r) => /CCCC/.test(r)).length >= 5, "a large apron");
  });
  test("every figure has the eight frames the scenes pose", () => {
    for (const k of ["lady_pink", "lady_red", "lady_bw", "jefarin", "man0", "manRed2", "drum0", "horn0", "horn1", "host1", "guest2", "seam2", "k0", "k1", "cart", "vaval", "vavalLow"]) assert.equal(I.ART[k].frames.length, 8, k);
  });
});
