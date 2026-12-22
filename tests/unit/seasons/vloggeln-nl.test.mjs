// Vlöggeln: its two Easter days, the scene by time of day, the pile that
// never gets lower, the places beside a decoration and the chain's spacing.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, only } from "../env.mjs";

const ID = "vloggeln-nl";
const S = T.season(ID);
const { plan, sides, places, lineUp, square, levelOf, PITCH, F, PEOPLE, KIDS, WAGON, PILE, CHURCH, HOUSE } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const base = { family: "clear", band: "mild", condition: "sunny", part: "day", rising: null };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const SCENES = ["kerkgang", "kerkgang", "houtwagens", "sliert", "optillen", "avond"];

describe("vloggeln-nl on the calendar", () => {
  test("Easter Sunday and Monday 2027–2031, nothing the day before or after", () => {
    for (const [y, m, d] of [[2027, 3, 28], [2028, 4, 16], [2029, 4, 1], [2030, 4, 21], [2031, 4, 13]]) {
      const at = (k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return beat(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()); };
      assert.deepEqual(at(0), [ID, "day", 0]);
      assert.deepEqual(at(1), [ID, "day", 1]);
      assert.equal(at(-1), null);
      assert.equal(at(2), null);
    }
  });
  test("a regional Dutch show in Overijssel", () => {
    assert.equal(S.name, "Vlöggeln");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual([...S.cultures], ["netherlands"]);
    assert.deepEqual([...S.region], ["Overijssel"]);
    assert.ok(only(ID));
  });
});

describe("vloggeln-nl: the plan", () => {
  test("one scene per time of day, in every weather", () => {
    for (const family of ["clear", "rain", "storm", "snow", "fog", "exceptional"]) CELLS.forEach(([phase, rising], i) => assert.equal(plan({ ...base, family, phase, rising }).scene, SCENES[i], `${family} ${phase}`));
  });
  test("children only from dusk on, never in the small hours, at dawn or in the morning", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => plan({ ...base, phase, rising }).children), [false, false, false, false, true, true]);
  });
  test("the pile rises with the wagons seen and is full from the afternoon", () => {
    const am = (wagons) => plan({ ...base, phase: "morning", rising: true }, { wagons }).pile;
    assert.deepEqual([0, 1, 2, 3].map(am), [0, 1, 1, 2]);
    assert.deepEqual([0, 1, 2, 3].map(levelOf), [0, 1, 1, 2]);
    for (const [phase, rising] of CELLS.slice(3)) assert.equal(plan({ ...base, phase, rising }, {}).pile, 2);
  });
});

describe("vloggeln-nl: places", () => {
  const apart = (list, gap) => list.every((a, i) => list.every((b, j) => i === j || Math.abs(a.x - b.x) >= gap - 0.01));
  test("beside the decoration at the left, the middle and the right: never on it or on each other, inside the card", () => {
    for (const x of [0, 164, 328]) for (const n of [4, 8]) {
      const box = { x, w: 72 }, at = places(0, 400, box, n);
      assert.equal(at.length, n, `${x} ${n}`);
      assert.ok(apart(at, PITCH));
      for (const q of at) {
        assert.ok(q.x + 12 <= box.x - 7 || q.x - 12 >= box.x + box.w + 7, `${q.x} on the box at ${x}`);
        assert.ok(q.x - 12 >= 0 && q.x + 12 <= 400);
      }
    }
    const z = sides(0, 400, { x: 160, w: 80 });
    assert.deepEqual([z.left, z.right], [[0, 152], [248, 400]]);
  });
  test("the square: eight and three families on a wide card, the house left, middle or right", () => {
    for (const x of [0, 110, 178, 260, 356]) {
      const box = { x, w: 44 }, { xs, fx } = square(0, 400, box), all = [...xs, ...fx];
      assert.ok(xs.length === 8 && fx.length >= 2, `${x}: ${xs.length} ${fx.length}`);
      for (const q of all) assert.ok(q >= 10 && q <= 390 && (q + 12 <= x - 7 || q - 12 >= x + 51), `${q} at ${x}`);
      assert.ok(all.every((a, i) => all.every((b, j) => i === j || Math.abs(a - b) >= PITCH)), `${x}`);
    }
    assert.deepEqual([square(0, 400, { x: 356, w: 44 }).xs.length, square(0, 400, { x: 356, w: 44 }).fx.length], [8, 3]);
  });
  test("the chain: one pitch from link to link, the late ones behind the last", () => {
    for (const d of [1, -1]) {
      const line = lineUp(100, d, 5, 12);
      // where each is once it has walked s px: standing ones at once, the others after their wait
      const at = line.map((m) => m.x + d * (600 - m.wait));
      for (let i = 1; i < at.length; i++) assert.equal((at[i - 1] - at[i]) * d, PITCH, `${d} ${i}`);
    }
  });
});

describe("vloggeln-nl: sprites", () => {
  test("every frame used exists", () => {
    for (const f of Object.values(F)) for (const [k, v] of Object.entries(PEOPLE)) assert.ok(f < v.length, `${k} ${f}`);
    assert.ok(F.free + 3 < PEOPLE.a.length && F.walk + 3 < PEOPLE.a.length);
    assert.equal(KIDS.red.length, 2);
    assert.equal(WAGON.length, 8);
    assert.deepEqual([PILE.length, CHURCH.length, HOUSE.length], [6, 4, 4]);
  });
  test("linked hands reach both edges of the sprite", () => {
    for (const f of [0, 1, 2, 3, F.hands]) assert.ok(PEOPLE.poaskearl[f][10][0] === "s" && PEOPLE.poaskearl[f][10][11] === "s", `frame ${f}`);
  });
});
