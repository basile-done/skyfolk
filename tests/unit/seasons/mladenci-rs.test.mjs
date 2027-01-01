// Mladenci: the date 2027 to 2031, which scene plays when, and the scenes'
// own rules read from their pictures: forty buns in five rows of eight, one
// gap, the chicken that fills it, the callers, the board and the vases.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "mladenci-rs";
const S = T.season(ID);
const I = S.internals;
const MID = (scene) => I.layout(150, scene);
const ctx = (phase, rising, extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", temperature: 10, phase, rising, ...extra });
const at = (scene, t, o = {}) => I.layers(MID(scene), scene, t, { cell: I.CELLS.findIndex((l) => l.includes(scene)), ...o });
const get = (L, k) => L.find((l) => l.k === k);
const buns = (L) => L.filter((l) => /^bun-\d+$/.test(l.k));
const people = (scene, t, again) => I.state(scene, t, MID(scene), again).people;

describe("Mladenci on the calendar", () => {
  test("22 March 2027 to 2031, one day, nothing before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      const n = T.DAY.num(y, 3, 22), of = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part]; };
      assert.deepEqual(of(0), [ID, "day"]);
      assert.equal(of(-1), null);
      assert.equal(of(1), null);
    }
  });
  test("its fields", () => {
    assert.equal(S.name, "Mladenci");
    assert.equal(S.version, 3);
    assert.equal(S.since, "0.3.4");
  });
});

describe("which scene plays", () => {
  const seq = (c, n) => Array.from({ length: n }, (_, i) => I.planOf(c, i));
  test("by part of the day: A then B, or B and C in turn", () => {
    assert.deepEqual(seq(ctx("night", true), 2), ["dough", "dough"]);
    assert.deepEqual(seq(ctx("dawn", true), 2), ["glass", "glass"]);
    assert.deepEqual(seq(ctx("morning", true), 5), ["honey", "door", "postman", "door", "postman"]);
    assert.deepEqual(seq(ctx("afternoon", false), 5), ["gifts", "board", "postman", "board", "postman"]);
    assert.deepEqual(seq(ctx("dusk", false), 2), ["vases", "vases"]);
    assert.deepEqual(seq(ctx("night", false), 3), ["half", "lamp", "lamp"]);
  });
  test("the heat starts at 25 degrees, whatever the band", () => {
    assert.equal(I.weatherOf(ctx("morning", true, { temperature: 24, band: "warm" })).hot, false);
    assert.equal(I.weatherOf(ctx("morning", true, { temperature: 25, band: "warm" })).hot, true);
  });
});

describe("the buns", () => {
  test("morning: thirty-nine on the tray in five rows, the last place empty, the chicken on its edge", () => {
    const L = at("honey", 0);
    assert.equal(buns(L).length, 39);
    assert.equal(get(L, "bun-39"), undefined);
    assert.equal(new Set(buns(L).map((b) => b.y)).size, 5);
    assert.ok(get(L, "chick"));
  });
  test("honey goes row by row, and the chicken ends in the gap", () => {
    const shining = (t) => buns(at("honey", t)).filter((b) => b.f === 3).length;
    assert.equal(shining(1000), 0);
    assert.equal(shining(3400), 8);
    assert.equal(shining(14000), 39);
    const c = get(at("honey", 37500), "chick"), s = I.slot(39, MID("honey").tray);
    assert.ok(Math.abs(c.x + 3 - (s.x + 1)) <= 3 && Math.abs(c.y + 4 - (s.y + 1)) <= 3, `${c.x},${c.y} ${s.x},${s.y}`);
  });
  test("dawn: thirty-seven raw at the start, forty before the oven", () => {
    assert.equal(buns(at("glass", 0)).length, 37);
    assert.equal(buns(at("glass", 20000)).length, 40);
    assert.ok(buns(at("glass", 0)).every((b) => b.f < 2));
    assert.ok(get(at("glass", 25500), "chick"));
    assert.equal(buns(at("glass", 31500)).length, 0, "in the oven");
    assert.equal(get(at("glass", 31500), "oven").f, 1);
  });
});

describe("the people", () => {
  test("the husband stands behind her with full cheeks, looking up", () => {
    const [m, w] = people("honey", 24000);
    assert.equal(m.face, "full");
    assert.ok(m.x < w.x);
  });
  test("at the door the smallest is in front, and a later door finds him holding the chicken already", () => {
    const P = people("door", 14000), x = (who) => P.find((p) => p.who === who).x;
    assert.ok(x("wife") < x("tiny") && x("tiny") < x("girl") && x("girl") < x("boy"));
    assert.ok(Math.abs(get(at("door", 14000), "chick").x - get(at("door", 14000), "plate").x + 2) <= 3, "on the plate's rim, nearest the apron");
    const later = at("door", 14000, { again: true }), hand = I.hand(people("door", 14000, true).find((p) => p.who === "tiny"), "l");
    assert.ok(Math.abs(get(later, "chick").x + 3 - hand.x) <= 2);
  });
  test("they leave in file, the big boy first", () => {
    const lay = MID("door"), P = people("door", 23600), x = (who) => P.find((p) => p.who === who).x;
    assert.ok(x("boy") > lay.step[2], "the big boy has gone first");
    assert.ok(x("boy") - x("girl") >= 11 && x("girl") - x("tiny") >= 11);
  });
  test("gifts: six people, three vases, nobody inside another", () => {
    const P = people("gifts", 32000).map((p) => p.x).sort((a, b) => a - b);
    assert.equal(P.length, 6);
    for (let i = 1; i < P.length; i++) assert.ok(P[i] - P[i - 1] >= 11, `${P}`);
    for (const c of I.COLOURS) assert.ok(get(at("gifts", 32000), `vase-${c}`));
  });
  test("narrow cards: three look at the vases", () => {
    assert.equal(I.state("gifts", 32000, I.layout(88, "gifts")).people.length, 3);
    assert.equal(I.state("door", 14000, I.layout(88, "door")).people.length, 3);
  });
});

describe("the board and the vases", () => {
  test("it hangs at a slant, the blue vase goes to its low end with her hands up under it", () => {
    const L = at("board", 16300), v = get(L, "vase-blue"), w = people("board", 16300).find((p) => p.who === "wife");
    assert.equal(get(L, "board").f, 1);
    assert.equal(w.l, "up");
    assert.equal(w.r, "up");
    assert.ok(Math.abs(v.x + 3 - w.x) <= 1);
  });
  test("by the end it is level with all three on it; a later time the yellow one slides", () => {
    const L = at("board", 33900);
    assert.equal(get(L, "board").f, 0);
    for (const c of I.COLOURS) assert.equal(get(L, `vase-${c}`).z, 8);
    const y = (t) => get(at("board", t, { again: true }), "vase-yellow").x;
    assert.ok(y(12500) > y(8000));
  });
  test("dusk: a thing in each vase; night: the thread and the brush", () => {
    const L = at("vases", 27000);
    for (const k of ["spoons", "brush", "towel"]) assert.ok(get(L, k), k);
    assert.ok(get(at("half", 17000), "thread"));
    const [m, w] = [people("lamp", 15500).find((p) => p.who === "pj"), people("lamp", 15500).find((p) => p.who === "wife")];
    assert.equal(w.face, "right");
    assert.ok(m);
  });
});

describe("hands", () => {
  test("the pointing arm is drawn before the chicken", () => {
    const L = at("door", 17000);
    assert.ok(get(L, "arml-tiny").z > get(L, "chick").z);
  });
  test("the later door: the bun leaves the plate under the smallest one's hand", () => {
    const lay = at("door", 18000, { again: true }), held = at("door", 19400, { again: true });
    assert.deepEqual([get(lay, "plate").f, get(held, "plate").f], [2, 2]);
    const a = get(at("door", 19100, { again: true }), "bun-tiny"), b = get(held, "bun-tiny");
    assert.ok(Math.abs(a.x - b.x) <= 1 && Math.abs(a.y - b.y) <= 1, "it does not jump");
    assert.ok(get(held, "armr-tiny").z > b.z);
  });
  test("the honey thread reaches from one half to the other, and grows", () => {
    const wide = [];
    for (let t = 15000; t < 21600; t += 100) {
      const L = at("half", t), l = get(L, "half-l"), r = get(L, "half-r"), th = get(L, "thread");
      const n = r.x - (l.x + 2) + 1;
      assert.ok(th, `no thread at ${t}`);
      assert.equal(th.x + ((18 - n) >> 1), l.x + 2, `free end at ${t}`);
      wide.push(n);
    }
    assert.ok(Math.max(...wide) >= wide[0] + 8);
  });
  test("a vase off the board is before the wall, never behind a head", () => {
    const home = (c) => get(at("vases", 0), `vase-${c}`).y;
    for (let t = 0; t < 28000; t += 100) for (const c of ["blue", "yellow", "green"]) {
      const v = get(at("vases", t), `vase-${c}`);
      assert.ok(v.y === home(c) || v.z > 20, `${c} at ${t}`);
    }
  });
  const hand = (scene, t, who, side, again) => I.hand(people(scene, t, again).find((p) => p.who === who), side);
  const near = (a, b, dx = 4, dy = 5) => assert.ok(Math.abs(a.x - b.x) <= dx && Math.abs(a.y - b.y) <= dy, `${JSON.stringify(a)} ${JSON.stringify(b)}`);
  test("a bun is held by both before one lets go", () => {
    near(hand("postman", 7300, "wife", "l"), hand("postman", 7300, "post", "l"));
  });
  test("the smallest one's arms end above his shoes", () => {
    const p = people("door", 5000).find((q) => q.who === "tiny");
    assert.ok(I.hand(p, "l").y < 52 - 2);
  });
  test("the plate goes from hand to hand and each takes a bun", () => {
    const L = at("gifts", 39950);
    for (const who of ["godma", "godpa", "friend", "man", "aunt"]) assert.ok(get(L, `bun-${who}`), who);
  });
  test("the tray is never gold before the oven", () => {
    assert.equal(get(at("glass", 28300), "flat").f, 3);
  });
});

describe("weather", () => {
  test("rain: hoods on the callers outside, no umbrella anywhere", () => {
    const L = at("gifts", 2000, { wx: I.weatherOf(ctx("afternoon", false, { family: "rain" })) });
    assert.ok(get(L, "hood-godma"));
    assert.ok(get(L, "pane-rain") === undefined, "no window at 150 art px");
    assert.ok(!L.some((l) => /umbrella/.test(l.sp)));
  });
  test("freezing: breath on the step, none in the room", () => {
    const wx = I.weatherOf(ctx("morning", true, { band: "freezing", temperature: -3, family: "snow" }));
    const some = Array.from({ length: 30 }, (_, i) => at("door", 14000, { wx, amb: i * 100 })).flat().filter((l) => l.k.startsWith("breath-"));
    assert.ok(some.length);
    assert.ok(!at("honey", 5000, { wx }).some((l) => l.k.startsWith("breath-")));
  });
});
