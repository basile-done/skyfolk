// Convite de Locos: the Sunday on or after 13 June; which scene plays in which
// time of day, the weather's choices, the bags, the cast and its sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "convite-de-locos-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 22, phase: "morning", rising: false, ...extra });

describe("Convite de Locos on the calendar", () => {
  test("2027 to 2031: the Sunday on or after 13 June, that day only", () => {
    for (const [y, d] of [[2027, 13], [2028, 18], [2029, 17], [2030, 16], [2031, 15]]) {
      assert.deepEqual(beat(y, 6, d), [ID, "day", 0]);
      assert.equal(beat(y, 6, d - 1), null);
      assert.equal(beat(y, 6, d + 1), null);
    }
  });
  test("its facts", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.region, S.cultures, S.since, S.aka], [["Guanajuato"], ["mexico"], "0.3.7", ["Desfile de los Locos"]]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    const at = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
    assert.deepEqual(at("night", true), ["costume-on-chair"]);
    assert.deepEqual(at("dawn", true), ["dressing"]);
    assert.deepEqual(at("morning", true), ["setting-out", "sweets", "pulled-in"]);
    assert.deepEqual(at("afternoon"), ["sweets", "pulled-in", "rest"]);
    assert.deepEqual(at("dusk"), ["counting"]);
    assert.deepEqual(at("night"), ["costume-on-chair"]);
    for (const list of Object.values(I.SEQ)) for (const s of list) assert.equal(typeof I.SCENES[s], "function", s);
  });
  test("the morning sets out once, then sweets and pulled-in in turn; the afternoon's three in turn", () => {
    const run = (phase) => [0, 1, 2, 3, 4].map((n) => I.pickScene(ctx({ phase }), n));
    assert.deepEqual(run("morning"), ["setting-out", "sweets", "pulled-in", "sweets", "pulled-in"]);
    assert.deepEqual(run("afternoon"), ["sweets", "pulled-in", "rest", "sweets", "pulled-in"]);
  });
  test("the locos' bags grow flat, the catchers' things fill", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.bagOf("morning", n)), [2, 1, 0, 0]);
    assert.deepEqual([I.bagOf("afternoon", 0), I.bagOf("dusk", 0), I.bagOf("night", 2)], [1, 0, 0]);
    assert.deepEqual([0, 1, 5].map(I.fillOf), [0, 1, 2]);
  });
  test("the weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).wx, p({}).hot], ["mild", false]);
    assert.equal(p({ family: "rain", condition: "rainy" }).wx, "rain");
    assert.deepEqual([p({ family: "storm" }).storm, p({ family: "storm" }).wx], [true, "rain"]);
    assert.deepEqual([p({ family: "snow", temperature: -3 }).wx, p({ family: "snow" }).snow, p({ temperature: 5 }).wx], ["cold", true, "cold"]);
    assert.deepEqual([p({ temperature: 28 }).hot, p({ temperature: 27 }).hot], [true, false]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.deepEqual([p({ phase: "night", rising: true }).after, p({ phase: "night" }).after], [false, true]);
  });
  test("how many play on how wide a card", () => {
    const c = {};
    assert.deepEqual([I.castOf(360, c), I.castOf(230, c), I.castOf(150, c), I.castOf(390, null)], ["full", "mid", "narrow", "bottom"]);
  });
});

describe("the cast", () => {
  const frame = (who, pose, o) => I.person(who, pose, o);
  const height = (f) => f.filter((r) => /[^.]/.test(r)).length;
  const count = (f, re) => (f.join("").match(re) || []).length;
  test("the child of nine is clearly shorter than the grown scarecrow", () => {
    assert.ok(height(frame("s1", "stand")) - height(frame("s2", "stand")) >= 4);
  });
  test("every pose of every figure is a picture of one size, and each loco dances in his own way", () => {
    for (const [who, list] of Object.entries(I.POSE_LIST)) {
      const sizes = new Set(list.map((p) => { const f = frame(who, p); return `${f[0].length}x${f.length}`; }));
      assert.equal(sizes.size, 1, who);
    }
    const dances = [["c1", "a1", "a2"], ["c2", "b1", "b2"], ["c3", "k1", "k2"], ["s1", "f1", "f2"], ["s2", "h1", "h2"]];
    for (const [who, a, b] of dances) assert.notDeepEqual(frame(who, a), frame(who, b), who);
  });
  const cellsOf = (who, pose, o) => { const f = frame(who, pose, o), x0 = (f[0].length - 8) / 2; return (x, y) => (f[f.length - I.TALL[I.KIND[who]] + y] || "")[x0 + x]; };
  test("a mask pushed up shows its blank back and its edge, nothing painted", () => {
    for (const who of ["c1", "s1"]) {
      const up = frame(who, "stand", { mask: "up", flush: true }).slice(0, 9).join("");
      assert.ok(count([up], /T/g) >= 12 && count([up], who === "c1" ? /C/g : /F/g) >= 8, who);
      assert.equal(count([up], /[kurPqx]/g), 0, who);
    }
  });
  test("the toddler keeps both eyes to the front, and holds the handful in two hands away from the father", () => {
    for (const toddler of [undefined, "reach", "got", "ast", "held"]) for (const wx of ["mild", "cold", "rain"]) {
      const at = cellsOf("father", "stand", { toddler, wx });
      assert.deepEqual([at(-8, 9), at(-5, 9)], ["k", "k"], `${toddler} ${wx}`);
    }
    const ast = cellsOf("father", "stand", { toddler: "ast" }), held = cellsOf("father", "stand", { toddler: "held" });
    assert.deepEqual([ast(-9, 7), ast(-4, 7), ast(-7, 10), ast(-6, 11), ast(-8, 11)], ["b", "b", "d", "d", "s"], "brows up, a small round mouth");
    for (let x = -8; x <= -4; x++) assert.ok(/[ryun]/.test(held(x, 15)) && held(x, 16) === "s");
  });
  test("a scarecrow's mask, hat, shirt, trousers and straw have a colour each; the stitched smile is one thin line", () => {
    for (const who of ["s1", "s2"]) {
      const at = cellsOf(who, "stand", { bag: 0 }), hip = who === "s1" ? 19 : 14;
      assert.equal(new Set([at(3, 6), at(3, -2), I.suitAt(who, 6, 11), I.suitAt(who, 6, hip + 2)]).size, 4, who);
      for (const x of [2, 3, 4, 5]) assert.deepEqual([at(x, 6), at(x, 7), at(x, 8)], ["F", "b", "F"], who);
    }
  });
  test("two pull the cart, each with a hand on its shaft; one where the card is narrow", () => {
    // the cart's picture stands 70 px after the drummer, the two at 102 and 140
    const H = I.CART[0].length, W2 = I.CART[0][0].length, shaft = I.CART[0].findIndex((r) => /b{15}\.?$/.test(r.slice(36)));
    for (const [at, cart] of [[102, I.CART[0]], [140, I.CART[0]], [102, I.CART[6]]]) for (const p of ["haul", "haul2"]) {
      const f = frame("puller", p), y = f.length - (H - shaft), hand = [...f[y]].findIndex((c) => c === "s"), x = at + (hand - f[0].length / 2) * 2, col = Math.round((x - 70) / 2 + W2 / 2);
      assert.equal(cart[shaft][col], "b", `${at} ${p}: ${col}`);
    }
  });
  test("at rest each hat lies beside them, on the card and clear of the other hat or upon it", () => {
    for (let W = 130; W <= 560; W += 10) {
      const s = I.restSpots(W);
      assert.ok(s.scare - s.clown >= 44 && s.straw <= W - 14 && s.straw > s.scare && s.child < s.clown, `${W}`);
      assert.ok(s.cone === s.straw || (s.cone - s.child >= 20 && s.clown - s.cone >= 26), `${W}`);
    }
  });
  test("the red and yellow suit is in halves, from sleeve to shoe", () => {
    for (let y = 9; y < 23; y++) for (let x = -3; x <= 12; x++) assert.equal(I.suitAt("c1", x, y), x < 4 ? "y" : "r");
    const at = cellsOf("c1", "stand", { bag: 0 });
    assert.deepEqual([at(1, 19), at(6, 19), at(-2, 12), at(10, 12)], ["y", "r", "y", "r"]);
  });
  test("wet masks stay clown masks: red nose and mouth, soft cheeks, one smile smudged sideways, nothing red below", () => {
    for (const who of ["c1", "c2", "c3"]) {
      const at = cellsOf(who, "stand", { wx: "rain" }), dry = cellsOf(who, "stand");
      for (const [x, y] of [[3, 4], [4, 4], [3, 5], [4, 5], [1, 6], [2, 7], [3, 7], [4, 7], [5, 7]]) assert.deepEqual([at(x, y), dry(x, y)], ["r", "r"], who);
      assert.deepEqual([at(0, 5), dry(0, 5)], ["U", "P"], who);
      for (let x = 0; x <= 7; x++) { assert.notEqual(at(x, 8), "r"); assert.ok(/[Tq]/.test(at(x, 9)) || x === 0 || x === 7, `${who}: the edge ends where the dry one does`); }
      assert.equal(at(7, 6) === "r" && at(8, 6) === "r", who === "c2", who);
    }
  });
  test("they grin at rest and laugh in the dance; the clown bends to look in", () => {
    for (const f of [frame("c1", "jugLow", { mask: "up", flush: true }), frame("s1", "cup", { mask: "up", flush: true }), frame("teen", "d1"), frame("teen", "d2"), frame("grandma", "d1")]) assert.ok(count(f, /d/g) >= 8);
    assert.equal(count(frame("teen", "stand"), /d/g), 0);
    assert.ok(height(frame("c2", "stand")) - height(frame("c2", "peer")) >= 3);
  });
  test("the man has his umbrella in every pose, in every weather", () => {
    for (const wx of ["mild", "cold", "rain"]) for (const p of I.POSE_LIST.man) assert.notDeepEqual(frame("man", p, { wx }), frame("man", p, { wx, umbrella: false }), `${wx} ${p}`);
  });
  test("at every width no sweet comes down past a loco's face, and nobody stands in another", () => {
    for (let W = 180; W <= 560; W += 10) {
      const k = I.castOf(W, {}), places = I.crowdSpots(k, W), xs = places.map(([, x]) => x);
      xs.forEach((x, i) => assert.ok(i === 0 || x - xs[i - 1] >= 38, `${W}: ${xs}`));
      const cols = places.filter(([n]) => I.FALL[n]).map(([n, x]) => x + I.FALL[n]), n = k === "full" ? 5 : 3;
      const spots = I.clearOf(Array.from({ length: n }, (_, i) => Math.round(28 + (i * (W - 68)) / (n - 1))), cols, W);
      for (const s of W >= 340 || k === "mid" ? spots : []) for (const c of cols) assert.ok(Math.abs(s - c) >= 19, `${W}: ${spots} / ${cols}`);
      for (const g of I.guttersOf(places, [], W)) for (const x of xs) assert.ok(Math.abs(g - x) >= 22, `${W}: gutter ${g}`);
    }
  });
  test("the rain hoods the onlookers, and the man's umbrella turns over", () => {
    for (const who of ["kid1", "kid2", "grandma", "teen", "father"]) assert.notDeepEqual(frame(who, "stand", { wx: "rain" }), frame(who, "stand"), who);
    assert.notDeepEqual(frame("man", "stand", { wx: "rain" }), frame("man", "umbUp", { wx: "rain" }));
  });
  test("the bag flattens", () => {
    assert.ok(count(frame("c1", "stand", { bag: 2 }), /p/g) > count(frame("c1", "stand", { bag: 0 }), /p/g));
  });
});
