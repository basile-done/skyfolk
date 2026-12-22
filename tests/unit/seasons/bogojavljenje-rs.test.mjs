// Bogojavljenje: the dates (Krstovdan 18 Jan, the day 19 Jan), which scene
// plays in which part and phase, the eve's wind deciding the trees' lean,
// the cross of ice or of wood, the cross held still and never let go, what is
// never drawn, and the sprite data.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("bogojavljenje-rs");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", phase: "morning", rising: true, family: "clear", condition: "sunny", band: "cold", ...o });
const P = (o) => I.plan(ctx(o));
const W = 180;
const scene = (o, t) => I.compose(t, W, P(o));
const byKey = (items, k) => items.find((d) => d.k === k);
const times = (from, to, step = 0.25) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);
const WINDY = { family: "partly", condition: "windy" };

describe("Bogojavljenje on the calendar", () => {
  test("18 Jan the eve, 19 Jan the day, nothing on 17 and 20 Jan (2027–2031)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 17), null, `${y}`);
      assert.deepEqual(beat(y, 1, 18), ["bogojavljenje-rs", "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 1, 19), ["bogojavljenje-rs", "day", 0], `${y}`);
      assert.equal(beat(y, 1, 20), null, `${y}`);
    }
  });
  test("seasonal_preview picks each beat; there is no afterglow", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-07-01" } })); return b && [b.part, b.daysToDay]; };
    assert.deepEqual(pick("bogojavljenje-rs:lead"), ["lead", 1]);
    assert.deepEqual(pick("bogojavljenje-rs:day"), ["day", 0]);
    assert.equal(S.parts.after.days, 0);
  });
  test("its calendar facts", () => {
    assert.deepEqual([S.cultures, S.region, S.since], [["serbia"], ["nationwide"], "0.3.4"]);
    assert.equal(S.snowCaps, true);
  });
});

describe("Bogojavljenje: which scene plays", () => {
  const PHASES = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
  const scenes = (part) => PHASES.map(([phase, rising]) => I.sceneOf({ part, phase, rising }));
  test("the eve: the winds gather, wrestle, settle; a scene in every phase", () => {
    assert.deepEqual(scenes("lead"), ["gather", "gather", "wrestle", "wrestle", "settle", "settle"]);
  });
  test("the day: the window, the cold bank, the swim, water carried home, the empty river", () => {
    assert.deepEqual(scenes("day"), ["window", "bank", "swim", "water", "empty", "empty"]);
  });
  test("every scene draws something for its whole length", () => {
    for (const part of ["lead", "day"]) for (const [phase, rising] of PHASES) {
      const p = P({ part, phase, rising });
      for (const t of times(0, I.DUR[p.scene], 0.5)) assert.ok(I.compose(t, W, p).length > 0, `${part} ${phase} ${t}`);
    }
  });
});

describe("Bogojavljenje: the eve's winds", () => {
  test("in a real wind one wind wins and the trees stay leaning; with none the wrestle ends in stillness", () => {
    for (const kind of ["gather", "wrestle", "settle"]) {
      const at = I.verdictAt(kind), after = times(at + 2, I.DUR[kind]);
      for (const w of [WINDY, { family: "storm", condition: "lightning-rainy" }]) {
        const p = P({ part: "lead", ...w });
        assert.equal(p.verdict, "wind");
        for (const t of after) assert.ok(I.lean(kind, t, p) > 15, `${kind} ${t}: leaning one way`);
      }
      for (const c of [{}, { family: "fog", condition: "fog" }, { family: "rain", condition: "rainy" }]) {
        const p = P({ part: "lead", ...c });
        assert.equal(p.verdict, "still");
        for (const t of after) assert.equal(I.lean(kind, t, p), 0, `${kind} ${t}: upright`);
      }
      // before the verdict the trees go both ways
      const leans = times(2, at, 0.2).map((t) => I.lean(kind, t, P({ part: "lead" })));
      assert.ok(Math.min(...leans) < -6 && Math.max(...leans) > 6, `${kind}: to and fro`);
    }
  });
  test("four winds wrestle; after the verdict one is left in a wind, none in stillness", () => {
    const winds = (o, t) => scene({ part: "lead", ...o }, t).filter((d) => d.k.startsWith("wind"));
    const mid = 10, end = I.verdictAt("wrestle") + 3;
    assert.equal(winds(WINDY, mid).length, 4);
    assert.equal(winds({}, mid).length, 4);
    assert.equal(winds(WINDY, end).length, 1);
    assert.equal(winds({}, end).length, 0);
  });
  test("water is carried home past the hill (not while the winds only gather); no food on a fast day", () => {
    assert.ok(byKey(scene({ part: "lead" }, 6), "w0"));
    assert.ok(!byKey(scene({ part: "lead", phase: "dawn" }, 6), "w0"));
    assert.match(byKey(scene({ part: "lead" }, 6), "w0").s, /^carry/);
  });
});

describe("Bogojavljenje: the day", () => {
  test("ice or wood: in frost or snow the cross is ice and the bank white; in rain and in a thaw, wood and earth", () => {
    const look = (o) => { const i = scene(o, 0.5); return [byKey(i, "cross").s, byKey(i, "bank").s]; };
    for (const o of [{ family: "snow", condition: "snowy" }, { band: "freezing" }, { family: "snow", band: "cool" }]) assert.deepEqual(look(o), ["crossIce", "bankSnow"], JSON.stringify(o));
    for (const o of [{}, { family: "rain", condition: "rainy" }, { band: "warm" }, { band: "hot" }]) assert.deepEqual(look(o), ["crossWood", "bankEarth"], JSON.stringify(o));
  });
  test("the swim goes on in every weather", () => {
    for (const o of [{ family: "rain" }, { family: "storm" }, { family: "snow" }, { family: "fog" }, { family: "exceptional" }, { band: "hot" }, { band: "freezing" }])
      assert.equal(I.plan(ctx(o)).scene, "swim", JSON.stringify(o));
  });
  test("three swimmers, men and a woman, go in and swim for the cross, which stands far out from the bank", () => {
    const i = scene({}, 7);
    for (const k of ["s0", "s1", "s2"]) assert.match(byKey(i, k).s, /^swim/, k);
    assert.ok(i.some((d) => d.s === "swimWoman") && i.some((d) => d.s === "swimMan"));
    assert.ok(byKey(i, "cross").x > W - 30, "far out");
    assert.equal(byKey(scene({}, 0.5), "s1").s, "woman");
  });
  test("the first to reach it lifts it with both hands and holds it still; it never leaves his hands", () => {
    for (const o of [{}, { band: "freezing" }]) {
      const hold = o.band ? "holdIce" : "holdWood";
      const still = times(I.SWIM.still[0], I.SWIM.still[1]).map((t) => byKey(scene(o, t), "s0"));
      for (const d of still) assert.deepEqual([d.s, d.x, d.y, d.f, d.rot], [hold, still[0].x, still[0].y, 0, undefined]);
      for (const t of times(I.SWIM.reach, I.DUR.swim)) {
        const i = scene(o, t);
        assert.equal(byKey(i, "cross"), undefined, `${t}: not left on the water as well`);
        assert.equal(i.filter((d) => d.held).length, 1, `${t}: in one pair of hands`);
        assert.equal(byKey(i, "s0").held, true, `${t}: the same swimmer`);
        assert.equal(byKey(i, "s0").rot, undefined, `${t}: never tipped or waved`);
      }
      assert.equal(byKey(scene(o, I.DUR.swim), "s0").s, o.band ? "holdWrapIce" : "holdWrapWood", "on the bank, a blanket round him");
    }
  });
  test("all come back to blankets on the bank", () => {
    const i = scene({}, I.DUR.swim);
    assert.match(byKey(i, "s1").s, /^wrap/);
    assert.match(byKey(i, "s2").s, /^wrap/);
    for (const k of ["s0", "s1", "s2"]) assert.ok(byKey(i, k).x < 60, `${k} on the bank`);
  });
  test("water is carried home; the river is empty at dusk and at night, the bank trodden", () => {
    const home = scene({ phase: "afternoon" }, 6);
    assert.ok(home.filter((d) => /^carry|^child/.test(d.s)).length >= 2);
    assert.ok(byKey(home, "house"));
    for (const [phase, rising] of [["dusk", false], ["night", false]]) for (const t of times(0, I.DUR.empty, 0.5)) {
      const i = scene({ phase, rising }, t);
      assert.match(byKey(i, "bank").s, /Trod$/);
      assert.ok(!i.some((d) => /swim|hold|cross|^man|^woman/.test(d.s || "")), `${phase} ${t}`);
    }
  });
  test("a child at a lit window in the small hours; a wish rises", () => {
    const o = { phase: "night", rising: true };
    assert.match(byKey(scene(o, 1), "house").s, /^houseLit/);
    assert.equal(byKey(scene(o, 1), "child").s, "looker");
    assert.equal(byKey(scene(o, 1), "wish"), undefined);
    assert.ok(byKey(scene(o, 9), "wish"));
  });
  test("breath steams on the cold bank, not in a mild or warm January", () => {
    const n = (band) => times(0, 8, 0.2).reduce((a, t) => a + scene({ phase: "dawn", band }, t).filter((d) => d.s === "breath").length, 0);
    for (const b of ["freezing", "cold", "cool"]) assert.ok(n(b) > 0, b);
    for (const b of ["mild", "warm", "hot"]) assert.equal(n(b), 0, b);
  });
  test("the weather on those waiting: umbrellas, snow on the head, shades, a lantern", () => {
    const has = (o, f) => scene({ phase: "dawn", ...o }, 1).some(f);
    assert.ok(has({ family: "rain" }, (d) => d.s === "umbrella"));
    assert.ok(has({ family: "snow" }, (d) => /Snow$/.test(d.s) && d.over));
    assert.ok(has({ band: "hot" }, (d) => /Shades$/.test(d.s)));
    assert.ok(has({ family: "fog" }, (d) => d.s === "lamp"));
    assert.ok(!has({}, (d) => d.s === "umbrella" || d.s === "lamp" || d.over));
  });
});

describe("Bogojavljenje: what is drawn", () => {
  test("nothing but the show's own people, things and winds: no priest, officials, flags, icon, coin or table", () => {
    const seen = new Set();
    for (const part of ["lead", "day"]) for (const [phase, rising] of [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]])
      for (const o of [{}, { family: "rain" }, { family: "snow" }, WINDY]) {
        const p = P({ part, phase, rising, ...o });
        for (const t of times(0, I.DUR[p.scene], 0.5)) for (const d of I.compose(t, W, p)) seen.add(d.s || "glow");
      }
    const ok = /^(bank(Earth|Snow)(Trod)?|water(Ice)?(Dusk|Night)?|reeds|wake|splash|breath|lamp|glow|umbrella|cross(Wood|Ice)|hold(Wrap)?(Wood|Ice)|(swim)?(Man2?|Woman)|man2?|woman|wrap(Man|Woman)|(carry|help)(Man|Woman)B?(Snow|Shades)?|waitMan(Snow|Shades)?|child|looker|house(Lit)?(Snow)?|star|hill(Earth|Snow)|tree|wind[0-3]|leaf)$/;
    for (const s of seen) assert.match(s, ok);
  });
  test("the cross is small and plain: an upright and one crossbar, nothing on it", () => {
    const x = I.CROSS;
    assert.deepEqual([x[0].length, x.length], [8, 9]);
    assert.match(x.join(""), /^[.CD]*$/, "wood only, recoloured to ice");
    assert.deepEqual(x.map((r) => r.replace(/\./g, "").length), [2, 2, 8, 8, 2, 2, 2, 2, 2]);
    // the same cross in the swimmer's hands
    for (const [i, row] of x.slice(0, 5).entries()) assert.equal(I.HOLD[i].slice(4, 12).replace(/s/g, "."), row, `row ${i}`);
  });
  test("held with both hands: a hand on each side of the upright, his face clear below it", () => {
    assert.match(I.HOLD[5], /sCDs/);
    const face = I.HOLD.findIndex((r) => r.includes("skssks"));
    assert.ok(face > 6, "the face is under the cross");
  });
  test("people at the model shows' scale; every frame the same size, only the palette's colours", () => {
    const size = (f) => [f[0][0].length, f[0].length];
    assert.deepEqual(size(I.MAN), [12, 18]);
    assert.deepEqual(size(I.WOMAN), [12, 18]);
    assert.deepEqual(size(I.CARRY_MAN), [13, 18]);
    assert.deepEqual(size([I.HOLD]), [16, 24]);
    for (const [name, d] of Object.entries(I.ART)) {
      const ok = new Set([".", ...Object.keys(d.pal)]), [w, h] = size(d.frames);
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const row of f) { assert.equal(row.length, w, name); for (const ch of row) assert.ok(ok.has(ch), `${name}: ${ch}`); }
      }
    }
  });
  test("plain swimwear: trunks for the men, a one-piece for the woman", () => {
    assert.match(I.MAN[0].join(""), /U/);
    assert.match(I.WOMAN[0].join(""), /R{4}/);
    assert.doesNotMatch(I.MAN[0].join(""), /R/);
  });
});
