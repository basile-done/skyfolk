// Equinoccio de primavera: 20 and 21 March only; which scene plays when,
// the weather's choices, who stands where on each width, the pyramid's shape.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "equinoccio-de-primavera-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "dawn", rising: true, ...o });

describe("on the calendar", () => {
  test("2027 to 2031: 20 and 21 March, no lead-up, no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 3, 19), null);
      assert.deepEqual(beat(y, 3, 20), [ID, "day", 0]);
      assert.deepEqual(beat(y, 3, 21), [ID, "day", 1]);
      assert.equal(beat(y, 3, 22), null);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Estado de México"]);
    assert.deepEqual(S.cultures, ["mexico"]);
  });
});

describe("the story", () => {
  test("each part of the day has its scenes, both days the same", () => {
    const of = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
    assert.deepEqual(of("night", true), ["walk-in"]);
    assert.deepEqual(of("dawn", true), ["sunrise"]);
    assert.deepEqual(of("morning", true), ["after-sun", "shade"]);
    assert.deepEqual(of("afternoon", false), ["shade", "plaza"]);
    assert.deepEqual(of("dusk", false), ["leaving"]);
    assert.deepEqual(of("night", false), ["pyramid-night"]);
  });
  test("morning: after-sun first and then shade; afternoon: in turn", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.pickScene("morning", n)), ["after-sun", "shade", "shade", "shade"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.pickScene("afternoon", n)), ["shade", "plaza", "shade", "plaza"]);
  });
  test("weather: the warm line only under a clear sky, sunshades and water by the sky and the cold", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).warm, p({}).sunshade, p({}).water], [true, true, true]);
    assert.deepEqual([p({ family: "cloudy" }).warm, p({ family: "cloudy" }).sunshade, p({ family: "cloudy" }).cloud], [false, false, true]);
    assert.deepEqual([p({ family: "rain" }).rain, p({ family: "rain" }).water, p({ family: "rain" }).v], [true, false, "r"]);
    assert.deepEqual([p({ family: "storm" }).storm, p({ family: "storm" }).wind], [true, false]);
    assert.deepEqual([p({ condition: "windy" }).wind, p({ condition: "windy" }).v], [true, "w"]);
    assert.equal(p({ temperature: 28 }).hot, true);
    assert.deepEqual([p({ temperature: 5 }).cold, p({ temperature: 5 }).water, p({ temperature: 5 }).frost], [true, false, true]);
    assert.equal(p({ family: "snow", temperature: -3 }).v, "s");
    assert.equal(p({ family: "fog" }).fog, true);
  });
});

describe("the stage", () => {
  const people = (L) => L.groups.reduce((n, [k]) => n + I.people(k), 0);
  test("nine on a wide card and along the bottom edge, four on 200 to 300 px, three below", () => {
    for (const scene of ["walk-in", "sunrise", "leaving"]) {
      assert.equal(people(I.layout(370, scene)), 9);
      assert.equal(people(I.layout(390, scene, true)), 9);
      assert.equal(people(I.layout(230, scene)), 4);
      assert.equal(people(I.layout(170, scene)), 3);
    }
  });
  test("the guard: from 240 px, and always after sunrise and at night", () => {
    assert.equal(I.layout(230, "sunrise").guard, null);
    assert.ok(I.layout(250, "sunrise").guard != null);
    for (const w of [170, 230, 370]) for (const scene of ["after-sun", "pyramid-night"]) assert.ok(I.layout(w, scene).guard != null, `${w} ${scene}`);
  });
  test("five tiers and twice a grown-up's height where there is room, only the lower tiers where the band is low", () => {
    const high = (up, mode) => { const t = I.tiersFor(up, mode); return t.n * t.th; };
    assert.equal(I.tiersFor(140, "wide").n, 5);
    assert.ok(high(108, "wide") >= 80 && high(90, "mid") >= 78, "twice a figure of 40 px");
    assert.deepEqual([I.tiersFor(60, "wide").n, I.tiersFor(72, "wide").n], [3, 4]);
    assert.equal(I.tiersFor(140, "mid").n, 3);
    for (const up of [40, 60, 70, 100]) assert.ok(high(up, "wide") + 8 <= up, `${up}`);
    const tiers = I.tiersOf(340, 5);
    tiers.forEach((t, i) => { assert.ok(t.t < t.b, "sloping"); if (i) assert.ok(t.b < tiers[i - 1].t, "stepped"); });
    assert.ok(tiers[4].t > 20, "a flat top, not a point");
  });
  test("the pyramid ends under text, buttons and sliders; an empty card's edge does not count", () => {
    const c = { top: 500, ink: [{ l: 0, r: 300, t: 440, b: 460, k: 1 }, { l: 0, r: 300, t: 380, b: 490, k: 0.3 }] };
    assert.equal(I.clearUp(c, 50, 200), 40);
    assert.equal(I.clearUp(c, 310, 50), 128);
    assert.equal(I.clearUp({ top: 500, ink: [{ l: 0, r: 300, t: 447, b: 453, k: 1 }] }, 0, 200, [{ top: 450 }]), 128);
  });
  test("the rope closes the stair and the guard stands beside it, on every width", () => {
    for (const w of [150, 175, 195]) for (const scene of ["after-sun", "pyramid-night"]) {
      const L = I.layout(w, scene);
      assert.ok(Math.abs(L.rope - (L.pyr[0] + L.pyr[1] / 2)) <= 1, `${w}`);
      assert.ok(L.guard - L.rope <= 32 && L.guard - L.rope >= 20, `${w}`);
    }
  });
  test("with the boy on his shoulders the father stands clear of the pyramid and far from its stair", () => {
    for (let w = 200; w <= 900; w += 10) for (const scene of ["walk-in", "sunrise", "after-sun", "shade", "leaving"]) for (const wet of [false, true]) {
      if (!wet && (scene === "after-sun" || scene === "shade")) continue; // he stands beside the boy on the ground
      const L = I.layout(w, scene, false, wet), dad = L.groups.find(([k]) => k === "dad");
      if (!dad) continue;
      assert.ok(dad[1] + 14 <= L.pyr[0] && dad[1] - 14 >= 0, `${w} ${scene}: ${dad[1]}, the pyramid from ${L.pyr[0]}`);
      assert.ok(L.rope - dad[1] > 80, `${w} ${scene}`);
      assert.ok(L.groups.every(([k, x]) => k === "dad" || x > dad[1]), "nobody farther out");
    }
    const L = I.layout(390, "sunrise", true);
    assert.ok(L.groups.every(([, x]) => x + 14 < L.pyr[0]), "along the bottom all stand before it");
  });
  test("the guard is clear of the rope's post, and of the sunshade beside him", () => {
    for (const w of [300, 340, 370, 420, 700]) {
      const L = I.layout(w, "sunrise"), S = I.layout(w, "shade"), lone = S.groups.find(([k]) => k === "lone")[1];
      assert.ok(L.guard - 8 > L.rope + I.stairOf(L.pyr[1]) + 6, `${w}`);
      assert.ok(S.guard - 10 >= lone + 4 + 21, `${w}`);
    }
  });
  test("snow lies along the whole top edge of every step", () => {
    const svg = I.pyramidSvg({ pw: 326, n: 5, th: 16, H: 88, cx: 180, lit: 0, snow: true, fog: null, rope: 180 });
    const xs = [...svg.matchAll(/data-snow d="M(-?\d+) -?\d+H(\d+)/g)].map((m) => m[2] - m[1]);
    assert.deepEqual(xs, I.tiersOf(326, 5).map((t) => 2 * t.t + 2));
  });
  test("the warm line belongs to the sunrise: later the edge is pale, and nothing warm lies on the ground", () => {
    const svg = (pale) => I.pyramidSvg({ pw: 340, n: 5, th: 16, H: 88, cx: 180, night: false, lit: 5, pale, snow: false, fog: null, ink: false, rope: 180, ground: "", shelter: null });
    assert.ok(svg(false).includes("#ffd488") && !svg(true).includes("#ffd488"));
    assert.ok(!I.groundSvg(370, 88, { platforms: [], cloths: [[10, 60]], light: false }).includes("data-ground-light"));
  });
  test("the lit edge and the way the people look follow the sky's sun: a phone, a wide screen, along the bottom", () => {
    const of = (cell, w, left, vw, band) => { const { flip, lit } = I.facing(cell, I.layout(w, "sunrise", band), left, vw); return [flip, lit]; };
    // a phone of 390 px: the morning sun stands at 101 px, left of the card's middle; after noon at 289 px, right of it
    for (const cell of ["small", "dawn", "morning"]) assert.deepEqual(of(cell, 370, 10, 390), [true, -1], cell);
    assert.deepEqual(of("afternoon", 370, 10, 390), [false, 1]);
    // 1280 px: the sun stands at 333 px, right of the first column's card and left of the others
    assert.deepEqual(of("dawn", 400, 16, 1280), [false, 1]);
    assert.deepEqual(of("dawn", 400, 440, 1280), [true, -1]);
    assert.deepEqual(of("afternoon", 400, 440, 1280), [false, 1]);
    assert.deepEqual(of("afternoon", 400, 864, 1280), [false, -1]);
    // along the bottom edge: the pyramid at the left end until noon, the light on its far edge, before the people's eyes
    for (const vw of [390, 1280]) assert.deepEqual(of("dawn", vw, 0, vw, true), [true, -1], `${vw}`);
    assert.equal(I.sunSide(true, 100, 390), 1);
    assert.equal(I.sunSide(true, 102, 390), -1);
  });
  test("the lit edge and the first light on the ground are drawn on the side asked for", () => {
    const xs = (side) => [...I.pyramidSvg({ pw: 340, n: 5, th: 16, H: 88, cx: 180, lit: 5, fog: null, rope: 180, side }).matchAll(/data-lit d="M(\d+)/g)].map((m) => +m[1]);
    assert.ok(xs(1).length === 5 && xs(1).every((x) => x > 180) && xs(-1).every((x) => x < 180));
    const g = (side) => +I.groundSvg(370, 88, { platforms: [], cloths: [], light: true, side }).match(/data-ground-light><rect x="(\d+)/)[1];
    assert.ok(g(1) < 185 && g(-1) > 150 && g(1) + g(-1) + 44 === 370);
  });
  test("nothing but the pyramid, the stair and the rope: no temple, no carving", () => {
    const svg = I.pyramidSvg({ pw: 340, n: 5, th: 16, H: 88, cx: 180, night: false, lit: 5, snow: false, fog: null, ink: false, rope: 180, ground: "", shelter: null });
    assert.equal(svg.match(/data-tier/g).length, 5);
    assert.ok(svg.includes("data-stair") && svg.includes("data-rope"));
    assert.ok(!/<text|<circle|<ellipse/.test(svg));
  });
});

describe("the figures", () => {
  test("every sheet's frames are whole, and only the show's own colours are used", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const frames = a.frames;
      for (const f of frames) {
        assert.ok(f.every((row) => row.length === f[0].length), name);
        for (const ch of f.join("")) assert.ok(ch === "." || a.pal[ch], `${name}: ${ch}`);
      }
    }
  });
  test("only raisers lift their arms: the mother's sheet is the same up and down", () => {
    assert.deepEqual(I.ART.mum.frames[I.F.up], I.ART.mum.frames[I.F.face]);
    assert.notDeepEqual(I.ART.friends.frames[I.F.up], I.ART.friends.frames[I.F.face]);
    assert.notDeepEqual(I.ART.lone.frames[I.F.up], I.ART.lone.frames[I.F.face]);
    assert.notDeepEqual(I.ART.dad.frames[I.F.up], I.ART.dad.frames[I.F.face]);
  });
  test("umbrellas: the shaft stands beside every head, in the fist of one of the group", () => {
    for (const [kind, rain] of [["old", true], ["old", false], ["friends", false], ["mum", true], ["mum", false], ["mumS", true], ["mumS", false], ["lone", false]]) {
      const q = I.poleOf(kind, rain, false);
      for (const [who, c] of I.GROUPS[kind].members) {
        assert.ok(Math.abs(q.col - c) >= 4, `${kind}: ${who}`);
        if (q.by.includes(who)) assert.ok(Math.abs(q.col - c) <= 6, `${kind}: ${who} reaches it`);
      }
    }
    assert.deepEqual(I.poleOf("old", true).by, ["grandpa", "gran"]);
  });
  test("along the bottom of the screen three lift their arms facing the pyramid's side", () => {
    for (const k of ["friends", "lone", "dad"]) assert.notDeepEqual(I.ART[k].frames[I.F.sideUp], I.ART[k].frames[I.F.side], k);
    assert.deepEqual(I.ART.mum.frames[I.F.sideUp].slice(0, 9), I.ART.mum.frames[I.F.side].slice(0, 9));
  });
  test("breath only from a face that is seen", () => {
    for (const k of ["mum", "old", "friends", "lone", "dad"]) { assert.equal(I.faceIn(k, I.F.face), false, k); assert.equal(I.faceIn(k, I.F.side), true, k); }
    assert.ok(I.faceIn("guard", 5) && I.faceIn("girl", 5));
  });
  test("the boy on the shoulders is smaller than his father, and his shoes hang at the father's chest", () => {
    const width = (f, y) => f[y].replace(/^\.+|\.+$/g, "").length;
    for (const v of ["", "r", "s"]) {
      const f = I.ART["dad" + v].frames[I.F.a];
      assert.ok(Math.max(...[7, 8, 10, 11].map((y) => width(f, y))) <= 6, v);
      assert.ok(f[21].includes("MM") && f[22].includes("MM"), v);
    }
  });
  test("in the cold the guard and the water seller have coats too", () => {
    for (const k of ["guard", "seller"]) assert.notDeepEqual(I.ART[k + "c"].frames[4], I.ART[k].frames[4]);
  });
});
