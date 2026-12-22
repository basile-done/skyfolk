// sveti-trifun-rs: Sveti Trifun on 14 February and no other day, the scene of
// each part of the day (the morning's pruning, the afternoon's walk to the
// cellar wall, the vineyard resting at every other time), the omen read from
// the real sky, and the sprite and content rules (the pruned vine with its
// fresh cuts and the wine on it, the round loaf without stamp or lettering,
// the glass held at the waist).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "sveti-trifun-rs";
const S = T.season(ID);
const { ART, ST_PAL, PEOPLE, GROWER, VINE, SMALL, LOAF, CLOTH, GLASS, TIPPED, CLAY_JUG, F, plan, omenOf, geo, boxWidth, farRow } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
const ctx = (phase, o = {}) => ({ part: "day", phase, rising: phase === "night" ? false : null, dayIndex: 0, family: "clear", condition: "sunny", band: "cool", ...o });
const count = (g, ch) => g.join("").split(ch).length - 1;

describe("sveti-trifun-rs on the calendar", () => {
  test("14 February 2027–2031 is the day; nothing on the 13th or the 15th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 2, 13), null, `${y}-02-13`);
      assert.deepEqual(beat(y, 2, 14), [ID, "day", 0], `${y}-02-14`);
      assert.equal(beat(y, 2, 15), null, `${y}-02-15`);
    }
  });
  test("the facts: a fixed rule, no lead-up, no afterglow, Serbia's wine districts, snow caps on, its names", () => {
    assert.deepEqual([...S.date.how], ["fixed", 2, 14, 2, 14]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Wine-growing districts"]);
    assert.equal(S.name, "Sveti Trifun");
    assert.equal(S.since, "0.3.4");
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.aka, ["Свети Трифун", "Trifundan", "Трифундан"]);
  });
  test("through the card, on its own date only", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-02-14"), [ID, "day"]);
    assert.equal(at("2027-02-13"), null);
    assert.equal(at("2027-02-15"), null);
  });
});

describe("sveti-trifun-rs: the story", () => {
  test("the morning prunes, the afternoon walks to the cellar, every other time rests", () => {
    assert.equal(plan(ctx("morning")).scene, "pruning");
    assert.equal(plan(ctx("afternoon")).scene, "cellar");
    for (const ph of ["dawn", "dusk", "night"]) assert.equal(plan(ctx(ph)).scene, "resting", ph);
    assert.equal(plan(ctx("night", { rising: true })).scene, "resting", "the small hours");
  });
  test("the heart vine as a sequence starts: uncut in the morning, given wine in the afternoon, pruned when it rests", () => {
    assert.deepEqual(PHASES.map((ph) => plan(ctx(ph)).vine), [2, 0, 3, 2, 2]);
    assert.deepEqual(PHASES.map((ph) => plan(ctx(ph)).cloth !== null), [false, true, false, false, false], "the cloth for the bread in the morning only");
  });
  test("the omen: snow or rain, a nod; clear, heads shaken; any other sky, no sign; none while the vineyard rests", () => {
    assert.equal(omenOf({ family: "rain", condition: "rainy" }), "glad");
    assert.equal(omenOf({ family: "snow", condition: "snowy" }), "glad");
    assert.equal(omenOf({ family: "storm", condition: "lightning-rainy" }), "glad");
    assert.equal(omenOf({ family: "storm", condition: "lightning" }), null);
    assert.equal(omenOf({ family: "clear", condition: "sunny" }), "worry");
    for (const family of ["partly", "cloudy", "fog", "exceptional"]) assert.equal(omenOf({ family, condition: family }), null, family);
    assert.equal(plan(ctx("dawn", { family: "rain", condition: "rainy" })).omen, null);
  });
  test("every weather and band keeps the scene of the time of day; a warm day changes nothing", () => {
    for (const ph of PHASES) for (const family of FAMILIES) for (const band of BANDS) assert.equal(plan(ctx(ph, { family, band })).scene, plan(ctx(ph)).scene, `${ph} ${family} ${band}`);
    for (const ph of PHASES) assert.deepEqual(plan(ctx(ph, { band: "warm" })), plan(ctx(ph)));
  });
  test("in wind the cloth is weighed down; fog and snow reach the vineyard", () => {
    assert.equal(plan(ctx("morning", { condition: "windy", family: "partly" })).cloth, 1);
    assert.equal(plan(ctx("morning")).cloth, 0);
    assert.ok(count(CLOTH[1], "G") > 0 && count(CLOTH[0], "G") === 0, "the stones");
    assert.equal(plan(ctx("morning", { family: "fog" })).fog, true);
    assert.equal(plan(ctx("morning", { family: "snow" })).snow, true);
  });
  test("the vineyard's places: the heart vine clear of the far row, the growers either side of it, all inside the box", () => {
    for (const w of [150, 200, 244, 400]) {
      const G = geo(boxWidth(w));
      assert.ok(G.W >= 180 && G.W <= 232, `${w}: ${G.W}`);
      assert.ok(G.host < G.cloth && G.cloth < G.pruner && G.pruner < G.vine && G.vine < G.pourer && G.pourer < G.W, JSON.stringify(G));
      for (const x of farRow(G.W, G.vine)) assert.ok(Math.abs(x + 12 - G.vine) > 34, `far vine at ${x}`);
    }
  });
});

describe("sveti-trifun-rs: the art and the content rules", () => {
  test("every frame of a sprite the same size; palette letters all known", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || (v.pal || ST_PAL)[ch], `${k}: ${ch}`);
    }
    assert.equal(GROWER.length, 15);
    assert.equal(SMALL.length, 3);
  });
  test("the growers bend low over the vine; no robe and no tall cap", () => {
    const top = (g) => g.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(GROWER[F.OPEN]) >= top(GROWER[F.STAND]) + 5, "bent over");
    for (const g of GROWER) {
      const t = top(g), cap = g.slice(t, t + 4).filter((r) => /H/.test(r)).length;
      assert.ok(cap <= 3, "a low cap");
      assert.ok(count(g, "T") >= 4, "trousers, not a robe");
    }
    assert.ok(Object.values(PEOPLE).every((p) => p.T), "everyone in trousers");
  });
  test("the vine: leafless canes; cut to short spurs with pale fresh cuts; wine only once it is given", () => {
    assert.deepEqual(VINE.map((g) => count(g, "x")), [0, 1, 4, 4]);
    assert.deepEqual(VINE.map((g) => count(g, "W") > 0), [false, false, false, true]);
    assert.ok(count(VINE[0].slice(0, 9), "h") > 10, "long canes up high");
    assert.equal(count(VINE[2].slice(0, 8).map((r) => r.slice(0, 17) + r.slice(18)), "h"), 0, "none left up there but the stake");
    for (const g of VINE) assert.ok(!/e/.test(g.join("")), "no leaf");
  });
  test("the loaf: round, no stamp and no lettering, no cross", () => {
    assert.deepEqual([LOAF[0].length, LOAF.length], [16, 9]);
    assert.ok(/^[mMz.]+$/.test(LOAF.join("")), "bread colours only");
    for (const r of LOAF) assert.equal(r, [...r].reverse().join(""), "symmetric: no letter");
  });
  test("the glass is held at the waist, well below the face; the jug is the core's plain clay jug", () => {
    const hand = GROWER[F.HOLD].findIndex((r) => r.slice(15, 17) === "ss");
    assert.ok(hand >= 14, `the hand at row ${hand}`);
    assert.equal(GLASS.length, 7);
    assert.deepEqual(ART.jug.frames[0], CLAY_JUG);
    assert.equal(TIPPED.length, CLAY_JUG[0].length, "the same jug, turned");
    assert.equal(count(TIPPED, "."), count(CLAY_JUG, "."));
  });
});
