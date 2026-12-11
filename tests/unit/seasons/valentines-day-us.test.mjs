// Valentine's Day (United States): 14 February with one lead-up day, the
// 13th; the scene of every part and time of day, the pile's floors, the
// letterbox and the doves; Cupid kept out of wild weather; the sprites
// (every sheet's frames one size, Cupid's arrow always resting on his bow,
// nothing that reads as letters on the cards).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "valentines-day-us";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const at = (n) => { const b = T.resolveDate(n, [S]); return b && [b.id, b.part, b.dayIndex]; };
// the design's date table: the lead-up and the day, 2027 to 2031
const DATES = { 2027: [13, 14], 2028: [13, 14], 2029: [13, 14], 2030: [13, 14], 2031: [13, 14] };

describe("Valentine's Day on the calendar", () => {
  test("2027 to 2031: the lead-up on 13 February, the day on the 14th, nothing on the 12th or the 15th", () => {
    for (const [y, [lead, day]] of Object.entries(DATES)) {
      assert.equal(at(T.DAY.num(+y, 2, lead - 1)), null, `${y}: 12 Feb`);
      assert.deepEqual(at(T.DAY.num(+y, 2, lead)), [ID, "lead", 0], `${y}: 13 Feb`);
      assert.deepEqual(at(T.DAY.num(+y, 2, day)), [ID, "day", 0], `${y}: 14 Feb`);
      assert.equal(at(T.DAY.num(+y, 2, day + 1)), null, `${y}: 15 Feb`);
    }
  });
  test("the facts: fixed 14 Feb, lead 1 and after 0, no phase limits, the United States, nationwide, 0.3.1", () => {
    assert.deepEqual(S.date.how, ["fixed", 2, 14, 2, 14]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.parts.lead.phases, undefined);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Valentine's Day");
    assert.equal(S.aka, undefined);
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the lead-up and the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:lead`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "lead"]);
    const d = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([d.id, d.part], [ID, "day"]);
  });
});

describe("the plan", () => {
  test("the 13th: write in the small hours, make from dawn to the afternoon, seal at dusk and in the evening", () => {
    assert.deepEqual(cells({ part: "lead" }).map((c) => I.plan(c).scene), ["write", "make", "make", "make", "seal", "seal"]);
    assert.ok(cells({ part: "lead" }).every((c) => I.plan(c).opener === undefined && I.plan(c).doves === null && I.plan(c).cupid === false));
  });
  test("the 14th: roost; mail then class; class; class then hand; hand then sweet; sweet then hand", () => {
    assert.deepEqual(cells().map((c) => [I.plan(c).opener, I.plan(c).scene]), [
      [undefined, "roost"], ["mail", "class"], [undefined, "class"], ["class", "hand"], ["hand", "sweet"], ["sweet", "hand"],
    ]);
  });
  test("the card is taken from the letterbox once: after it, dawn plays the class alone and the box stands empty", () => {
    const p = I.plan(ctx({ phase: "dawn", rising: true }), { taken: true });
    assert.deepEqual([p.opener, p.scene, p.box], [undefined, "class", 0]);
    assert.equal(I.plan(ctx({ phase: "night", rising: true }), { taken: true }).box, 0);
  });
  test("the pile's floors: 0 at dawn, 2 in the morning, 4 in the afternoon; the bundle (7) at dusk and in the evening; never waiting", () => {
    assert.deepEqual(cells({ part: "lead" }).map((c) => I.plan(c).pile), [0, 0, 2, 4, 7, 7]);
    assert.deepEqual([0, 1, 2, 3].map(I.pileFloor), [0, 0, 2, 4]);
    assert.equal(I.plan(ctx({ part: "lead", phase: "morning", rising: true }), { pile: 5 }).pile, 5, "what the date has seen");
    assert.equal(I.plan(ctx({ part: "lead", phase: "morning", rising: true }), { pile: 9 }).pile, I.PILE_MAX, "six at most");
    assert.equal(I.plan(ctx({ part: "lead", phase: "afternoon" }), { pile: 1 }).pile, 4, "the floor wins");
  });
  test("the teacher's table (8) wherever the class plays, no table elsewhere on the 14th", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).pile), [null, 8, 8, 8, null, null]);
  });
  test("the letterbox only on the 13th at dusk and in the evening and on the 14th in the small hours and at dawn", () => {
    assert.deepEqual(cells({ part: "lead" }).map((c) => I.plan(c).box), [null, null, null, null, 0, 0]);
    assert.deepEqual(cells({ part: "lead" }).map((c) => I.plan(c, { posted: true }).box), [null, null, null, null, 1, 1]);
    assert.deepEqual(cells().map((c) => I.plan(c).box), [1, 1, null, null, null, null]);
  });
  test("the doves: asleep at night, hunched in rain, storm, frost and the exceptional, standing otherwise", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).doves), [4, 0, 0, 0, 0, 4]);
    for (const f of ["rain", "storm", "exceptional"]) assert.equal(I.plan(ctx({ family: f, condition: FAMILIES[f] })).doves, I.DV.hunched, f);
    assert.equal(I.plan(ctx({ band: "freezing" })).doves, I.DV.hunched);
    assert.equal(I.plan(ctx({ family: "snow", condition: "snowy", band: "cold" })).doves, I.DV.stand);
  });
  test("every part, cell, weather family and band: a scene; Cupid never in a storm or exceptional weather", () => {
    for (const part of ["lead", "day"]) for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ part, family: f, condition, band })) {
      const p = I.plan(c);
      assert.ok(I.SCENES.includes(p.scene) && (!p.opener || I.SCENES.includes(p.opener)), `${part} ${f} ${band} ${c.phase}`);
      if (f === "storm" || f === "exceptional" || part === "lead") assert.equal(p.cupid, false);
      else assert.equal(p.cupid, true);
    }
  });
  test("the lamp over the table from dusk", () => {
    assert.deepEqual(cells({ part: "lead" }).map(I.lampOn), [true, false, false, false, true, true]);
  });
  test("whoever gives in turn: children and friends first, then sweethearts; one couple elderly", () => {
    assert.ok(I.PAIRS.every(([g, t, thing]) => thing === "card" && I.PEOPLE[g] && I.PEOPLE[t]));
    assert.deepEqual(I.COUPLES.map((x) => x[2]), ["roses", "box"]);
    assert.ok(I.COUPLES.some(([g, t]) => g.startsWith("elder") && t.startsWith("elder")));
  });
});

describe("the sprites", () => {
  test("every sheet's frames are one size", () => {
    for (const [k, d] of Object.entries(I.ART)) {
      const h = d.frames[0].length, w = d.frames[0][0].length;
      for (const f of d.frames) { assert.equal(f.length, h, k); for (const r of f) assert.equal(r.length, w, k); }
    }
  });
  test("the cast: children 10 × 14 in twelve frames, grown-ups 12 × 18 in eleven; four children, two with a cap, three skin tones", () => {
    for (const k of Object.keys(I.KIDS)) assert.deepEqual([I.PEOPLE[k].length, I.PEOPLE[k][0][0].length, I.PEOPLE[k][0].length], [12, 10, 14], k);
    for (const k of Object.keys(I.GROWN)) assert.deepEqual([I.PEOPLE[k].length, I.PEOPLE[k][0][0].length, I.PEOPLE[k][0].length], [11, 12, 18], k);
    assert.equal(Object.values(I.KIDS).filter((m) => m.C !== m.H).length, 2);
    assert.equal(new Set(Object.values(I.KIDS).map((m) => m.s || "s")).size, 3);
  });
  test("Cupid's arrow rests on the bow in every frame: across the grip, the string straight, nothing drawn back", () => {
    for (const f of I.CUPID) {
      const row = f[I.ARROW];
      assert.equal(row[15], "k", "the arrowhead past the bow");
      assert.match(row.slice(9, 15), /^p?l+$/, "the shaft across the bow and the string");
      assert.equal(f[I.ARROW + 1][I.BOW], "s", "the leading hand on the grip");
      for (let y = 2; y <= 10; y++) if (y !== I.ARROW && y !== I.ARROW + 1) {
        assert.equal(f[y][I.BOW], "a", `the bow at row ${y}`);
        assert.equal(f[y][I.STRING], "w", `the string straight at row ${y}`);
      }
      assert.ok(f.every((r, y) => y === I.ARROW || !r.includes("k") || r.indexOf("k") < 9), "one arrowhead only, nothing else pointed");
    }
  });
  test("cards, envelopes, the table and the box carry hearts and lace only (no marks that read as letters)", () => {
    for (const k of ["card", "small", "envelope", "heartBox", "table"]) for (const f of I.ART[k].frames) assert.match(f.join(""), /^[.cLRpnwdabDljk]+$/, k);
  });
  test("the table: tools, one to six cards, the bundle, the teacher's table with 0 to 9 small cards, one at a time", () => {
    assert.equal(I.TABLE.length, 18);
    for (let n = 1; n <= 6; n++) { // the newest card on top of the pile, whole
      const x = 1 + 2 * (n - 1), y = 3 - ((n - 1) % 2), card = I.TABLE[n].slice(y, y + 4).map((r) => r.slice(x, x + 5));
      assert.deepEqual(card.map((r) => r.replace(/p/g, "R")), ["LcLcL", "cRcRc", "cRRRc", "LcRcL"], `${n} cards`);
      assert.notDeepEqual(I.TABLE[n], I.TABLE[n - 1]);
    }
    const smalls = (f) => I.TABLE[f].slice(0, 7).join("|").split("cRc").length - 1;
    assert.deepEqual([8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(smalls), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], "one small card laid at a time");
  });
  test("the letterbox: shut, an envelope in the slot, open; and the same with a row of snow", () => {
    assert.equal(I.LETTERBOX.length, 6);
    assert.ok(!I.LETTERBOX[0].join("").includes("c") && I.LETTERBOX[1].join("").includes("c"));
    for (const f of I.LETTERBOX.slice(3)) assert.ok(f[1].includes("n"));
    for (const f of I.LETTERBOX.slice(0, 3)) assert.ok(!f.join("").includes("n"));
  });
  test("the doves: a pair facing each other in seven frames", () => {
    assert.equal(I.DOVES.length, 7);
    for (const f of I.DOVES) for (const r of f) assert.equal(r.length, 19);
  });
});
