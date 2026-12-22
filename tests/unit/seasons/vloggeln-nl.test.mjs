// Vlöggeln: its two Easter days, the scene by time of day, the pile that
// never gets lower, the places beside a decoration and the chain's spacing.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, only } from "../env.mjs";

const ID = "vloggeln-nl";
const S = T.season(ID);
const { plan, sides, places, pairs, round, lineUp, standRow, eightAt, square, yard, levelOf, PITCH, FAM, KID, LIFT, TOP, F, PEOPLE, KIDS, WAGON, PILE, CHURCH, HOUSE, CARD, CROSS, ROLL } = S.internals;
// The demo's measures (the card the scenes stand on, 4 px in from each end):
// at 1280 px a card 36-412 with the church at 173 (72 wide); at 390 px one
// 8-382 with the church at 144; the pile at 157 and the house at 364.
const DEMO = { l: 40, r: 408, church: { x: 173, w: 72 } }, PHONE = { l: 12, r: 378, church: { x: 144, w: 72 } };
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
    // the narrowest card a scene takes: all eight and a family, the house anywhere on it
    for (let x = 0; x <= CARD - 8 - 48; x += 4) { const q = square(0, CARD - 8, { x, w: 48 }); assert.ok(q.xs.length === 8 && q.fx.length >= 1, `${x}: ${q.xs.length} ${q.fx.length}`); }
  });
  test("a scene takes only a card that holds its cast: 188, 280 and 320 px cards go to the bottom edge", () => {
    for (const w of [188, 280, 320]) assert.ok(w < CARD, `${w}`);
    // on the narrowest card it takes, the eight find room beside the church wherever it stands
    for (let x = 0; x <= CARD - 8 - 72; x += 4) assert.equal(pairs(0, CARD - 8, { x, w: 72 }, 8).length, 8, `${x}`);
    // the man and a wagon beside the pile: clear of each other and of the pile, on the card, with room to roll;
    // where the pile leaves no such room (null) the wagons come along the bottom edge
    const half = 46, bottom = yard(8, 312, null, half);
    assert.ok(bottom && (bottom.start - bottom.stop) * bottom.s >= ROLL, "the bottom edge of a 320 px screen");
    let fit = 0;
    for (let x = 0; x <= CARD - 8 - 72; x += 4) {
      const box = { x, w: 72 }, Y = yard(0, CARD - 8, box, half);
      if (!Y) continue;
      fit++;
      const { s, edge, stop, start } = Y, man = [edge + s * 12 - 12, edge + s * 12 + 12], wagon = (c) => [c - half, c + half];
      assert.ok(man[0] >= box.x + box.w + 8 || man[1] <= box.x - 8, `${x}: the man on the pile`);
      for (const c of [stop, start]) {
        const [a, b] = wagon(c);
        assert.ok(a >= 0 && b <= CARD - 8, `${x}: the wagon off the card at ${c}`);
        assert.ok(b <= man[0] || a >= man[1], `${x}: the wagon on the man at ${c}`);
      }
      assert.ok((start - stop) * s >= ROLL, `${x}: rolls ${(start - stop) * s}`);
    }
    assert.ok(fit > 0);
    // the demo: the pile at 157
    assert.ok(yard(DEMO.l, DEMO.r, { x: 157, w: 72 }, half));
  });
  test("round the church: in behind one flank, out of the other, in the same order; all eight on the card again", () => {
    const check = (l, r, box, swap) => {
      const mid = box.x + box.w / 2, men = pairs(l, r, box, 8), to = round(l, r, box, men), tag = `${l}-${r} ${box.x}`;
      assert.equal(men.length, 8, tag);
      assert.equal(to.length, 8, tag);
      if (swap) men.forEach((m, i) => assert.equal(to[i].s, -m.s, `${tag}: man ${i} comes out on the other side`));
      for (const s of [-1, 1]) {
        const file = men.map((m, i) => i).filter((i) => men[i].s === s).sort((i, j) => to[i].k - to[j].k);
        // the order out is the order in: the nearest to the church first
        const dist = file.map((i) => Math.abs(men[i].x - mid));
        assert.deepEqual(dist, [...dist].sort((a, b) => a - b), `${tag} ${s}`);
        // the first out walks furthest
        const far = file.map((i) => Math.abs(to[i].x - mid));
        assert.deepEqual(far, [...far].sort((a, b) => b - a), `${tag} ${s}: ${far}`);
      }
      // every one on the card, clear of the church and of each other
      for (const q of to) assert.ok(q.s < 0 ? q.x + 12 <= box.x - 8 + 4 && q.x - 12 >= l : q.x - 12 >= box.x + box.w + 8 - 4 && q.x + 12 <= r, `${tag}: ${q.x}`);
      const xs = to.map((q) => q.x);
      assert.ok(xs.every((a, i) => xs.every((b, j) => i === j || Math.abs(a - b) >= PITCH)), `${tag}: ${xs}`);
    };
    // the demo at 1280 and at 390 px: four and four, each side holds the other's four
    for (const D of [DEMO, PHONE]) {
      const men = pairs(D.l, D.r, D.church, 8);
      assert.deepEqual([men.filter((m) => m.s < 0).length, men.filter((m) => m.s > 0).length], [4, 4]);
      check(D.l, D.r, D.church, true);
    }
    // the church anywhere on the narrowest card a scene takes, and on a wider one
    for (const r of [CARD - 8, 400]) for (let x = 0; x <= r - 72; x += 6) check(0, r, { x, w: 72 }, false);
  });
  test("the chain: one pitch from link to link once all walk, the late ones behind the last", () => {
    for (const d of [1, -1]) {
      // one row, and two rows with the pile between them
      for (const xs of [standRow(100 + d * 96, 100, d, 5), [...standRow(100 + d * 72, 100, d, 4), ...standRow(100 - d * 112, 0, d, 4)]]) {
        const line = lineUp(xs, d, 12);
        assert.ok(line.every((m) => m.wait >= 0) && line.slice(0, xs.length).some((m) => m.wait === 0));
        // where each is once all have set off (walked past every wait)
        const W = Math.max(...line.map((m) => m.wait)) + 10, at = line.map((m) => m.x + d * (W - m.wait));
        for (let i = 1; i < at.length; i++) assert.equal((at[i - 1] - at[i]) * d, PITCH, `${d} ${i}`);
        // nobody walks back, and the late ones come in at the last one's place
        line.slice(xs.length).forEach((m) => assert.equal(m.x, xs[xs.length - 1]));
      }
    }
  });
  test("the eight stand by the pile on the demo card: a row to the house, the rest beyond the pile", () => {
    const pb = { x: 157, w: 72 }, xs = eightAt(DEMO.l, DEMO.r, pb, pb.x + pb.w + 20, 364, 1);
    assert.equal(xs.length, 8, `${xs}`);
    for (const x of xs) assert.ok((x + 12 <= pb.x - 8 || x - 12 >= pb.x + pb.w + 8) && x - 12 >= DEMO.l && x + 12 <= 364 - 8, `${x}`);
    assert.ok(xs.every((a, i) => i === 0 || xs[i - 1] - a >= PITCH), `${xs}`);
    // the same mirrored
    const ys = eightAt(DEMO.l, DEMO.r, { x: 219, w: 72 }, 199, 84, -1);
    assert.equal(ys.length, 8, `${ys}`);
    assert.ok(ys.every((a, i) => i === 0 || a - ys[i - 1] >= PITCH), `${ys}`);
    for (const x of ys) assert.ok((x + 12 <= 219 - 8 || x - 12 >= 219 + 72 + 8) && x + 12 <= DEMO.r && x - 12 >= 84 + 8, `${x}`);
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
  test("the church carries the plain cross on its tower, bare in the snow too", () => {
    for (const f of CHURCH) {
      assert.deepEqual(f.slice(0, CROSS).map((row) => row.slice(6, 9)), [".k.", "kkk", ".k."]);
      assert.ok(f.slice(0, CROSS).every((row) => row.replace(/k/g, ".") === ".".repeat(row.length)), "nothing else above the roof");
      assert.ok(/[Vn]/.test(f[CROSS].slice(7, 9)), "the roof right under it");
    }
    assert.ok(CHURCH.slice(2).every((f) => f.some((row) => row.includes("n"))), "snow on the roofs");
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
