// 22 mé: 22 May only; which scene plays in which time of day, the weather's
// dress and flames, the places on a card, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "vingt-deux-me-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", temperature: 24, phase: "morning", rising: true, ...extra });

describe("22 mé on the calendar", () => {
  test("2027 to 2031: 22 May alone, Martinique", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 5, 21), null);
      assert.deepEqual(beat(y, 5, 22), [ID, "day", 0]);
      assert.equal(beat(y, 5, 23), null);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Martinique"]);
  });
});

describe("the story", () => {
  test("small hours wait, dawn conch, morning drums and march in turn, afternoon dance, dusk and night torches", () => {
    const at = (phase, rising) => { const p = I.plan(ctx({ phase, rising })); return p.opener ? [p.opener, p.scene] : p.scene; };
    assert.deepEqual([at("night", true), at("dawn", true), at("morning", true), at("afternoon", false), at("dusk", false), at("night", false)],
      ["wait", "conch", ["drums", "march"], "dance", "torches", "torches"]);
  });
  test("weather: hoods in rain, lanterns in an evening storm, sheltered flames in wind, hats by day in the heat", () => {
    const p = (o) => I.plan(ctx(o));
    assert.equal(p({ family: "rain", condition: "rainy" }).dress, "R");
    assert.equal(p({ family: "storm", condition: "lightning-rainy", phase: "dusk" }).flame, "lant");
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).flame, "torch");
    assert.equal(p({ condition: "windy", phase: "dusk" }).flame, "shelter");
    assert.equal(p({ family: "snow", condition: "snowy", band: "freezing", temperature: -2 }).dress, "CN");
    assert.equal(p({ temperature: 25 }).walkerDress, "HT");
    assert.equal(p({ temperature: 25, phase: "dusk" }).walkerDress, "H");
    assert.equal(p({ family: "rain", temperature: 28 }).walkerDress, "RH");
    for (const d of ["R", "C", "RC", "N", "CN", "H", "HT", "RH"]) assert.ok(I.DRESS.includes(d));
  });
  test("five drummers from 260 px, three on 200 to 260, none below; a body's width between them", () => {
    assert.equal(I.stageOn(199), null);
    for (const w of [200, 259, 260, 358, 600, 1200]) {
      const at = I.stageOn(w), xs = at.keys.map((k) => at.row[k]);
      assert.equal(xs.length, w < 260 ? 3 : 5, `${w}`);
      assert.ok(xs.every((x, i) => x >= 18 && x <= w - 18 && (!i || x - xs[i - 1] >= 38)), `${w}: ${xs}`);
      assert.equal(at.walkers.length, w < 260 ? 3 : 6);
    }
  });
});

describe("the sprites", () => {
  test("every figure has every pose in every dress, on one grid", () => {
    for (const n of Object.keys(I.PEOPLE)) for (const v of I.DRESS) {
      const frames = I.ART[`${n}${v}`].frames;
      assert.equal(frames.length, Object.keys(I.IX[n]).length, n + v);
      assert.ok(frames.every((f) => f.length === 36 && f.every((r) => r.length === 40)), n + v);
    }
  });
  test("hands up and hands down differ, and a drum is in both", () => {
    const f = I.ART.d1.frames, up = f[I.IX.d1.up], down = f[I.IX.d1.down];
    assert.notDeepEqual(up, down);
    assert.ok(up.join("").includes("x") && down.join("").includes("x"));
  });
  test("a torch has a flame, a lantern none", () => {
    const f = I.ART.w1.frames;
    assert.ok(f[I.IX.w1.lift].join("").includes("f"));
    assert.ok(!f[I.IX.w1.liftL].join("").includes("f"));
  });
  test("every face has eyes and a mouth in every pose and dress; the old man has no beard", () => {
    for (const n of Object.keys(I.PEOPLE)) for (const v of I.DRESS) {
      const mouth = I.MOUTH[I.PEOPLE[n].skin];
      I.ART[`${n}${v}`].frames.forEach((f, i) => {
        const pose = Object.keys(I.IX[n])[i], all = f.join("");
        assert.ok(all.includes("k"), `${n}${v} ${pose}: eyes`);
        assert.ok(all.includes(mouth) || /^k/.test(pose) || pose === "sing", `${n}${v} ${pose}: mouth`);
      });
    }
    const f = I.ART.old.frames[I.IX.old.down], row = f.findIndex((r) => r.includes(I.MOUTH.M));
    assert.ok(!f.join("").includes("4"), "no beard");
    assert.ok(f.slice(row - 2, row + 2).every((r) => !r.slice(16, 25).includes("G")), "no hair beside the face or under it");
  });
  test("at the drums the hands rise no higher than the chest, never beside the head", () => {
    for (const n of ["old", "d1", "d2", "d3", "boy"]) {
      const f = I.ART[n].frames[I.IX[n].up], shoulder = n === "boy" ? 25 : 22;
      for (let y = 0; y < shoulder; y++) assert.ok(![8, 9, 10, 11, 12, 28, 29, 30, 31, 32].some((x) => f[y][x] !== "."), `${n}: row ${y}`);
    }
  });
  test("no coat or garment near its wearer's skin tone", () => {
    const rgb = (c) => [1, 3, 5].map((i) => parseInt(I.VM_PAL[c].slice(i, i + 2), 16));
    for (const n of Object.keys(I.PEOPLE)) for (const v of I.DRESS) {
      const o = I.dressed(n, v);
      for (const c of [o.top, o.bottom]) assert.ok(Math.hypot(...rgb(c).map((x, i) => x - rgb(o.skin)[i])) > 60, `${n}${v}: ${c} on ${o.skin}`);
    }
  });
  test("in the wind the flame blows on ahead of its bearer", () => {
    for (const n of ["w1", "w2", "w4"]) {
      const f = I.ART[n].frames[I.IX[n].hs], at = f.flatMap((r) => [...r].flatMap((c, x) => (c === "f" ? [x] : [])));
      assert.ok(Math.min(...at) >= 26, `${n}: ${Math.min(...at)}`);
    }
  });
  test("a stool is wider than its sitter's legs, so both its legs show", () => {
    const legs = (row) => [row.search(/[^.]/), row.length - 1 - [...row].reverse().findIndex((c) => c !== ".")];
    for (const [n, i] of [["d1", 0], ["boy", 2]]) {
      const sitter = legs(I.ART[n].frames[I.IX[n].down][33]), stool = legs(I.ART.stool.frames[i][6]);
      assert.ok(stool[1] - stool[0] >= sitter[1] - sitter[0] + 4, `${n}: ${stool} / ${sitter}`);
    }
  });
  test("the hill never hangs past its card", () => {
    for (const w of [200, 230, 259, 260, 347, 348, 600]) assert.ok((I.ART[I.hillFor(w)].frames[0][0].length) * 3 <= w, `${w}`);
  });
});
