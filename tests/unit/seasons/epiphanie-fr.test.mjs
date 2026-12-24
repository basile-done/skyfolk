// Épiphanie in France: the Sunday after 1 January only (no lead-up, no
// afterglow), how it meets Jour de l'An, the scene per phase, who finds the
// charm and who is crowned, the window behind the table and the shop front,
// and the sprite and content rules (no crib figures, no wine, a bean for the
// charm, the brioche ring once).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("epiphanie-fr");
const I = S.internals;
const { ART, TABLE, SHOP, RING, CHARM, CROWN, GALETTE, SLICE, PIECE, FOUND, MINI, SLICES, CALLED, CALLS, CAKE_X, CAKE_Y, SIDE_X, sceneOf, plan, windowOf, shopOf, PAPER, WHOLE, CUT, ASIDE, SERVED, AFTER, SETTING, FULL, SOLD } = I;
const beat = (y, m, d, list = [S]) => { const b = T.resolveDate(T.DAY.num(y, m, d), list); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const ctx = (phase, o = {}) => ({ part: "day", phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, ...o });

describe("epiphanie-fr on the calendar", () => {
  test("the sample Sundays", () => {
    for (const [y, d] of [[2027, 3], [2028, 2], [2029, 7], [2030, 6], [2031, 5]]) assert.deepEqual(beat(y, 1, d), ["epiphanie-fr", "day", 0], String(y));
  });
  test("one day a year, a Sunday from 2 to 8 January, 2026–2060: no lead-up, no afterglow, not 6 January unless it is that Sunday", () => {
    for (let y = 2026; y <= 2060; y++) {
      const hits = [];
      for (let d = 1; d <= 15; d++) if (beat(y, 1, d)) hits.push(d);
      assert.equal(hits.length, 1, String(y));
      assert.ok(hits[0] >= 2 && hits[0] <= 8, `${y}: ${hits[0]}`);
      assert.equal(new Date(Date.UTC(y, 0, hits[0])).getUTCDay(), 0, `${y}: a Sunday`);
    }
  });
  test("with Jour de l'An: 2027 no overlap (its afterglow is 2 January, ours the 3rd); 2028 the day of 2 January beats its afterglow", () => {
    const both = [S, T.season("jour-de-l-an-fr")];
    assert.deepEqual(beat(2027, 1, 2, both), ["jour-de-l-an-fr", "after", 0]);
    assert.deepEqual(beat(2027, 1, 3, both), ["epiphanie-fr", "day", 0]);
    assert.deepEqual(beat(2028, 1, 2, both), ["epiphanie-fr", "day", 0]);
    assert.deepEqual(beat(2028, 1, 1, both), ["jour-de-l-an-fr", "day", 1]);
    assert.deepEqual(beat(2028, 1, 3, both), null);
  });
  test("a French show, nationwide, named Épiphanie; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Épiphanie");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only("epiphanie-fr")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-01-03"), ["epiphanie-fr", "day"]);
    assert.equal(at("2027-01-06"), null);
    assert.equal(at("2027-01-03", { seasons: { ...only("epiphanie-fr").seasons, "epiphanie-fr": false } }), null);
  });
});

describe("epiphanie-fr: the scene per phase", () => {
  test("the baker before dawn, the shop at dawn, the waiting cake in the morning, the sharing in the afternoon, the evening after", () => {
    assert.equal(sceneOf(ctx("night", { rising: true })), "baking");
    assert.equal(sceneOf(ctx("dawn")), "bakery");
    assert.equal(sceneOf(ctx("morning")), "waiting");
    assert.equal(sceneOf(ctx("afternoon")), "sharing");
    assert.equal(sceneOf(ctx("dusk")), "evening");
    for (const rising of [null, false]) assert.equal(sceneOf(ctx("night", { rising })), "evening");
  });
  test("the table and the shop are never both shown, and one of them always is", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) {
      const p = plan(ctx(phase, { rising }));
      assert.equal((p.table == null) !== (p.shop == null), true, `${phase} ${rising}`);
    }
    assert.deepEqual([plan(ctx("morning")).table, plan(ctx("afternoon")).table, plan(ctx("dusk")).table], [PAPER, WHOLE, AFTER]);
    assert.deepEqual([plan(ctx("night", { rising: true })).shop, plan(ctx("dawn")).shop], [SETTING, FULL]);
  });
  test("the finder changes from one sharing to the next: first a grown-up wears the crown, then a grown-up sets it on the child", () => {
    const at = (n) => { const p = plan(ctx("afternoon"), n); return [p.finder, p.crowned]; };
    assert.deepEqual([at(0), at(1), at(2)], [["partner", "partner"], ["parent", "child"], ["partner", "partner"]]);
  });
  test("the evening keeps who was crowned (the child when nobody was seen)", () => {
    assert.equal(plan(ctx("dusk"), 0, {}).crowned, "child");
    assert.equal(plan(ctx("night"), 0, { crowned: "partner" }).crowned, "partner");
  });
  test("the window: the sky by phase, the weather in it", () => {
    assert.deepEqual(windowOf(ctx("afternoon")), { sky: "day", on: "sun", frost: false });
    assert.deepEqual(windowOf(ctx("night")), { sky: "night", on: "stars", frost: false });
    assert.deepEqual(windowOf(ctx("dusk", { family: "cloudy" })), { sky: "dusk", on: "none", frost: false });
    assert.deepEqual(windowOf(ctx("afternoon", { family: "partly" })), { sky: "day", on: "cloud", frost: false });
    assert.deepEqual(windowOf(ctx("morning", { family: "snow", band: "freezing" })), { sky: "grey", on: "snow", frost: true });
    for (const family of ["rain", "storm"]) assert.equal(windowOf(ctx("morning", { family })).on, "rain");
    assert.equal(windowOf(ctx("morning", { family: "fog" })).on, "fog");
    assert.equal(windowOf(ctx("night", { family: "fog" })).on, "fognight");
    assert.deepEqual(windowOf(ctx("morning", { band: "freezing" })), { sky: "day", on: "sun", frost: true }, "a clear frost: the sun too");
    assert.deepEqual(windowOf(ctx("afternoon", { family: "exceptional", band: "hot" })), { sky: "grey", on: "none", frost: false });
  });
  test("the shop front and the paper bag in the weather", () => {
    assert.deepEqual(["rain", "storm", "snow", "fog", "clear"].map((family) => shopOf(ctx("dawn", { family }))), ["rain", "rain", "snow", "fog", "none"]);
    assert.equal(shopOf(ctx("dawn", { band: "freezing" })), "frost");
    assert.equal(plan(ctx("dawn", { family: "rain" })).wet, true);
    assert.equal(plan(ctx("dawn")).wet, false);
  });
});

describe("epiphanie-fr: sprites and content", () => {
  test("every frame of a sprite the same size; every palette letter defined", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      for (const r of f) {
        assert.equal(r.length, v.frames[0][0].length, k);
        for (const ch of r) if (ch !== ".") assert.ok(ch === "o" || ch in I.EF_PAL, `${k}: ${ch}`);
      }
    }
    assert.deepEqual([TABLE.length, SHOP.length, ART.under.frames.length, ART.pane.frames.length, ART.view.frames.length], [8, 3, 5, I.SKIES.length, I.ONS.length]);
  });
  // the quarters of the cake seen on the table, read from the picture
  const quarters = (g) => [[5, 2], [16, 2], [5, 7], [16, 7]].filter(([x, y]) => "LGQa".includes(g[CAKE_Y + y][CAKE_X + x])).length;
  test("the slices add up: one for each person called and one more; the cake empties one by one", () => {
    assert.deepEqual([...CALLED].sort(), ["child", "parent", "partner"]);
    assert.equal(SLICES[CUT], CALLED.length + 1);
    assert.equal(SLICES[ASIDE], CALLED.length);
    assert.deepEqual(SLICES.slice(ASIDE, SERVED + 1), [3, 2, 1, 0]);
    for (let f = CUT; f <= AFTER; f++) assert.equal(quarters(TABLE[f]), SLICES[f], `frame ${f}`);
    assert.equal(quarters(TABLE[WHOLE]), 4, "whole");
  });
  test("the extra slice lies on a plate that shows below it, untouched to the end", () => {
    const side = (g) => g.slice(CAKE_Y + 2, 19).map((r) => r.slice(SIDE_X + 1));
    const plate = (g) => g.slice(16, 19).map((r) => r.slice(SIDE_X)).join("").split("n").length - 1;
    for (const f of [PAPER, WHOLE, CUT]) assert.equal(plate(TABLE[f]), 0, `${f}`);
    for (let f = ASIDE; f <= AFTER; f++) {
      assert.ok(plate(TABLE[f]) >= 12, `${f}: ${plate(TABLE[f])}`);
      assert.deepEqual(side(TABLE[f]), side(TABLE[ASIDE]), `${f}`);
    }
  });
  test("a flat round, scored on top; nothing see-through where slices are gone", () => {
    assert.ok(GALETTE[0].length >= 2 * GALETTE.length, "flat");
    const wide = GALETTE.map((r) => r.replace(/\./g, "").length);
    assert.ok(wide[0] < wide[4] && wide[8] < wide[4], "round");
    assert.ok(GALETTE.join("").split("Q").length > 20, "scored");
    assert.ok(SLICE.join("").includes("c"), "its cream shows");
    for (const g of TABLE) for (const r of g.slice(14, 21)) assert.ok(!r.includes("."), r);
  });
  test("a slice in the hand: of the same cake as the one on its plate, and smaller", () => {
    assert.ok(PIECE.length < SLICE.length && PIECE[0].length < SLICE[0].length);
    assert.deepEqual([...new Set(PIECE.join(""))].sort(), [...new Set(SLICE.join(""))].sort());
  });
  test("the sun stands in an upper pane, above the cake and the table", () => {
    const rows = I.VIEW[I.ONS.indexOf("sun")].flatMap((r, y) => (/[^.]/.test(r) ? [y] : []));
    assert.ok(Math.max(...rows) < 6, `${rows}`);
  });
  test("weather seen at a glance: frost all round the shop's glass, the bag's foot soaked", () => {
    const lit = (g) => g.join("").replace(/\./g, "").length;
    assert.ok(lit(I.SHOP_VIEW[I.SHOP_ONS.indexOf("frost")]) > 60);
    const [dry, wet] = [ART.bag.frames[0], ART.bagWet.frames[0]];
    assert.ok(wet.slice(4).join("").split("b").length > 15 && !dry.join("").includes("b"));
  });
  test("the crown on the table until it is given", () => {
    const left = (g) => g.slice(8, 15).map((r) => r.slice(0, 11)).join("");
    for (let f = WHOLE; f <= SERVED; f++) assert.ok(left(TABLE[f]).includes("y"), `${f}`);
    assert.ok(!left(TABLE[AFTER]).includes("y"));
  });
  test("the baker's shelves are full but for one place, which the carried cake fills; one is sold", () => {
    const area = (a, b) => { const xs = [], ys = []; a.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== b[y][x]) { xs.push(x); ys.push(y); } })); return [Math.max(...xs) - Math.min(...xs) + 1, Math.max(...ys) - Math.min(...ys) + 1]; };
    for (const f of [SETTING, SOLD]) assert.deepEqual(area(SHOP[f], SHOP[FULL]), [MINI[0].length, MINI.length]);
    assert.notDeepEqual(SHOP[SETTING], SHOP[SOLD]);
  });
  test("a call shows the head of the one it names, from either side", () => {
    assert.equal(CALLS.length, 2 * CALLED.length);
    assert.equal(new Set(CALLS.map((g) => g.join())).size, CALLS.length);
  });
  test("room under the table: nothing between the legs", () => {
    for (const g of TABLE) for (const r of g.slice(21)) assert.match(r.slice(5, 41), /^\.+$/);
  });
  test("the charm is a small plain bean in two fingers, first seen in a slice; the crown is gold", () => {
    assert.ok(CHARM.length <= 5 && CHARM[0].length <= 5, "smaller than a head");
    const beans = CHARM.join("").match(/n/g).length;
    assert.ok(beans >= 4 && beans <= 8 && CHARM.join("").includes("s"));
    assert.ok(FOUND.join("").includes("nn") && !SLICE.join("").includes("n") && !PIECE.join("").includes("n"));
    assert.ok(CROWN.every((r) => /^[yq.]+$/.test(r)));
  });
  test("the brioche ring with its candied fruit stands once, in the shop window only", () => {
    const has = (g) => { let n = 0; for (let y = 0; y <= g.length - RING.length; y++) for (let x = 0; x <= g[0].length - RING[0].length; x++) if (RING.every((r, j) => [...r].every((ch, i) => ch === "." || g[y + j][x + i] === ch))) n++; return n; };
    for (const g of SHOP) assert.equal(has(g), 1);
    for (const g of TABLE) assert.equal(has(g), 0);
  });
});
