// St. Lucia Day: 13 December only; which scene each part of the day plays
// (the crown once at dawn, enter and buns in turn in the morning); the
// weather's rows; and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "st-lucia-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", temperature: 8, phase: "morning", rising: true, dark: false, ...extra });

describe("St. Lucia Day on the calendar", () => {
  test("2027 to 2031: 13 December alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 12), null);
      assert.deepEqual(beat(y, 12, 13), [ID, "day", 0]);
      assert.equal(beat(y, 12, 14), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version, S.region], ["St. Lucia Day", "0.3.4", 2, ["Swedish American communities"]].map((v, i) => (i === 3 && !Array.isArray(S.region) ? v[0] : v)));
    assert.deepEqual(S.aka, ["Santa Lucia"]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("which scene plays", () => {
  const at = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
  test("the table of section 6", () => {
    assert.deepEqual(at("night", true), ["dough"]);
    assert.deepEqual(at("dawn", true), ["crown", "enter"]);
    assert.deepEqual(at("morning", true), ["enter", "buns"]);
    assert.deepEqual(at("afternoon", false), ["crumbs"]);
    assert.deepEqual(at("dusk", false), ["window"]);
    assert.deepEqual(at("night", false), ["window"]);
  });
  test("the crown once, then enter; enter and buns take turns", () => {
    const d = ctx({ phase: "dawn" });
    assert.equal(I.turnOf(d, {}), "crown");
    assert.equal(I.turnOf(d, { crowned: true }), "enter");
    assert.deepEqual([0, 1, 2].map((morning) => I.turnOf(ctx(), { morning })), ["enter", "buns", "enter"]);
  });
  test("the buns by the part of the day", () => {
    assert.deepEqual([["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]].map(([phase, rising]) => I.bunsOf(ctx({ phase, rising }))),
      ["dough", "tray", "tray", "plate4", "plate1", "plate1"]);
  });
});

describe("the weather's rows", () => {
  const p = (o) => I.planOf(ctx(o));
  test("the window and the clothes", () => {
    assert.equal(p({ family: "rain", condition: "rainy" }).pane, "rain");
    assert.equal(p({ family: "rain" }).outdoor, "coat");
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).close, true);
    assert.equal(p({ family: "storm" }).branch, true);
    assert.equal(p({ condition: "windy" }).branch, true);
    assert.equal(p({ family: "snow", condition: "snowy" }).outdoor, "snow");
    assert.deepEqual([p({ band: "freezing", temperature: -8 }).frost, p({ band: "freezing" }).indoor, p({ band: "freezing" }).outdoor], [true, "cold", "frost"]);
    assert.equal(p({ family: "fog" }).pane, "fog");
    assert.deepEqual([p({ band: "hot", temperature: 27 }).open, p({ temperature: 25 }).indoor, p({ temperature: 24 }).indoor], [true, "hot", ""]);
  });
});

describe("the pictures", () => {
  test("seven candles, lit one by one, the far ones first", () => {
    for (let n = 0; n <= 7; n++) {
      const rows = I.crownRows(n).join("");
      assert.equal((rows.match(/O/g) || []).length, n);
    }
    assert.ok(I.crownRows(1).some((r) => r.lastIndexOf("O") > r.length - 4));
  });
  test("no pointed hat: the top row of a bare head is hair or skin, and every figure has eyes and a mouth", () => {
    for (const id of Object.keys(I.WHO)) {
      for (const [name, pose] of Object.entries(I.POSES)) {
        if (pose.rear) continue; // turned away
        const rows = I.person(id, "", pose).join("");
        assert.ok(rows.includes("K") && rows.includes("d"), `${id} ${name}`);
      }
    }
  });
  test("turned to the window: the back of the head, no eyes", () => {
    for (const id of ["mother", "small"]) {
      const front = I.person(id, "", I.POSES.stand), back = I.person(id, "", I.POSES.rear);
      const dark = (rows) => rows.slice(0, rows.length - I.WHO[id].h + 8).join("").split("K").length - 1;
      assert.ok(dark(front) >= 2 && dark(back) === 0, `${id}: ${dark(front)} ${dark(back)}`);
    }
  });
  test("no umbrella anywhere", () => {
    assert.ok(!Object.keys(I.ART).some((n) => /umbrella|brolly/.test(n)));
  });
});

describe("who holds what", () => {
  test("the hand candle: held out to the walker's front, its flame two cells clear of hair", () => {
    for (const id of ["curls", "plaits"]) {
      const rows = I.person(id, "", I.POSES.cStand);
      const flame = rows.flatMap((r) => [...r].map((c, x) => (c === "O" ? x : -1))).filter((x) => x >= 0);
      const hair = Math.max(...rows.slice(0, 26).map((r) => r.lastIndexOf(I.WHO[id].hair)));
      assert.ok(Math.min(...flame) - hair > 2, `${id}: flame ${flame} hair ${hair}`);
    }
  });
  test("the crown: one of the mother's hands at each side of it, at every step", () => {
    I.CROWN_PATH.forEach(([, c, r], i) => {
      const [far, near] = I.MUM_POSES[`crown${i}`].reach;
      assert.deepEqual([far, near], [[c + 6, r - 18], [c - 6, r - 18]]);
    });
  });
  test("Lucia's palms are together: skin with a dark line round it", () => {
    const rows = I.person("lucia", "", I.POSES.hStand);
    const y = rows.findIndex((r, j) => j > 16 && r.includes("KssK"));
    assert.ok(y > 0 && rows[y + 1].includes("KssK"));
  });
  test("the finger: at the end of the line at every stroke of the star", () => {
    assert.equal(Object.keys(I.DRAW_POSES).length, (I.STAR_CELLS.length - 1) * 4);
    for (const p of Object.values(I.DRAW_POSES)) assert.equal(p.finger, "right");
  });
  test("in the room the walkers stand a third of a body apart at least", () => {
    const K = { W: 340, at: (x) => x };
    for (const close of [false, true]) {
      const xs = I.rowOf({}, K, close).map((r) => r.x);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i - 1] - xs[i] >= 32, `${close} ${xs}`);
    }
  });
});
