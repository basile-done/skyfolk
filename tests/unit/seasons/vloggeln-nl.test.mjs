// Vlöggeln: its two Easter days, the scene by time of day, the pile that
// never gets lower, the places beside a decoration and the chain's spacing.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, only } from "../env.mjs";

const ID = "vloggeln-nl";
const S = T.season(ID);
const { plan, sides, places, round, lineUp, square, levelOf, PITCH, FAM, KID, LIFT, TOP, F, PEOPLE, KIDS, WAGON, PILE, CHURCH, HOUSE } = S.internals;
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
  test("the square: eight and three families on a wide card, the house left, middle or right; each child beside its grown-up", () => {
    assert.ok(KID >= 7 && KID <= 8, "the child 14-16 px from its grown-up");
    for (const x of [0, 110, 178, 260, 356]) {
      const box = { x, w: 44 }, { xs, fx } = square(0, 400, box);
      assert.ok(xs.length === 8 && fx.length >= 2, `${x}: ${xs.length} ${fx.length}`);
      // what each takes up: one of the eight 24 px, a grown-up and its child side by side
      const spans = [...xs.map((q) => [q - PITCH / 2, q + PITCH / 2]), ...fx.map((q) => [q - KID - 10, q + KID + 8])];
      for (const [a, b] of spans) assert.ok(a >= 0 && b <= 400 && (b <= x - 7 || a >= x + 51), `${a}-${b} at ${x}`);
      assert.ok(spans.every(([a, b], i) => spans.every(([c, d], j) => i === j || b <= c || d <= a)), `${x}: ${spans.map((v) => v.join("-"))}`);
      assert.ok(fx.every((q) => fx.every((r) => r === q || Math.abs(r - q) >= FAM)));
    }
    assert.deepEqual([square(0, 400, { x: 356, w: 44 }).xs.length, square(0, 400, { x: 356, w: 44 }).fx.length], [8, 3]);
    // a short card: fewer of the eight, room for two families
    for (const x of [0, 120, 248]) { const q = square(0, 292, { x, w: 44 }); assert.ok(q.fx.length >= 2 && q.xs.length >= 4, `${x}: ${q.xs.length} ${q.fx.length}`); }
  });
  test("round the church: in behind one flank, out of the other, in the same order, the church left, middle or right", () => {
    for (const x of [0, 60, 166, 270, 332]) {
      const box = { x, w: 68 }, men = places(0, 400, box, 8), to = round(0, 400, box, men);
      assert.equal(to.length, 8);
      men.forEach((m, i) => assert.equal(to[i].s, -m.s, `${x}: man ${i} comes out on the other side`));
      for (const s of [-1, 1]) {
        const file = men.map((m, i) => i).filter((i) => men[i].s === s).sort((i, j) => to[i].k - to[j].k);
        // the order out is the order in: the nearest to the church first
        const dist = file.map((i) => Math.abs(men[i].x - (x + 34)));
        assert.deepEqual(dist, [...dist].sort((a, b) => a - b), `${x} ${s}`);
        const stay = file.filter((i) => !to[i].fade);
        for (const i of stay) assert.ok(to[i].s < 0 ? to[i].x + 12 <= x - 8 && to[i].x - 12 >= 0 : to[i].x - 12 >= x + 76 && to[i].x + 12 <= 400, `${x}: ${to[i].x}`);
        // the first out walks furthest, the faded ones at the card's end
        const far = file.map((i) => Math.abs(to[i].x - (x + 34)));
        assert.deepEqual(far, [...far].sort((a, b) => b - a), `${x} ${s}: ${far}`);
        for (const i of file.filter((i) => to[i].fade)) assert.equal(to[i].x, to[i].s < 0 ? 0 : 400);
      }
      const xs = to.filter((q) => !q.fade).map((q) => q.x);
      assert.ok(xs.every((a, i) => xs.every((b, j) => i === j || Math.abs(a - b) >= PITCH)), `${x}: ${xs}`);
    }
    // the church in the middle: all eight find a place on the other side
    assert.equal(round(0, 400, { x: 166, w: 68 }, places(0, 400, { x: 166, w: 68 }, 8)).filter((q) => q.fade).length, 0);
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
    for (const f of [0, 1, 2, 3, F.hands]) assert.ok(PEOPLE.poaskearl[f][10 + TOP][0] === "s" && PEOPLE.poaskearl[f][10 + TOP][11] === "s", `frame ${f}`);
  });
  test("a lifted child: its feet at its grown-up's head top, its waist at the raised hands", () => {
    const up = PEOPLE.a[F.lift], stand = PEOPLE.a[F.stand], feet = up.length - 1;
    const head = stand.findIndex((row) => /[^.]/.test(row)), hands = up.findIndex((row) => row.includes("s"));
    assert.ok(up[hands][2] === "s" && up[hands][9] === "s", "both hands raised");
    assert.ok(hands < head, "the hands over the head");
    // css px over the ground (2 a pixel, the outline 2 more)
    assert.ok(LIFT >= (feet - head + 1) * 2 + 2, `the feet at ${LIFT} px, the head top at ${(feet - head + 1) * 2 + 2}`);
    // the waist: the last row of the child's coat
    const kid = KIDS.red[1], waist = kid.reduce((w, row, y) => (row.includes("r") ? y : w), 0);
    const at = LIFT + (kid.length - waist) * 2, top = (feet - hands + 1) * 2;
    assert.ok(Math.abs(at - top) <= 4, `the waist at ${at} px, the hands at ${top} px`);
  });
});
