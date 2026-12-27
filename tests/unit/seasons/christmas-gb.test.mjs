// Christmas in the United Kingdom: the window on the calendar (24, 25 and 26
// Dec, all main days), the scene each part and phase plays, where the figures stand
// on cards of every width, and the sprite and content rules (hands level
// across the table, what lies on it, Father Christmas's long gown).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("christmas-gb");
const I = S.internals;
const { plan, PEOPLE, FATHER, TABLE, HEARTHS, CRACKER, HAND, PULL, XG_PAL } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const c = (part, phase, o = {}) => plan({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, daysToDay: part === "lead" ? 1 : 0, daysFromDay: 0, ...o });
// [small hours, dawn, morning, afternoon, dusk, evening]
const row = (part, o) => [c(part, "night", { ...o, rising: true }), ...["dawn", "morning", "afternoon", "dusk"].map((p) => c(part, p, o)), c(part, "night", { ...o, rising: false })].map((p) => p.scene);

describe("christmas-gb on the calendar", () => {
  test("24, 25 and 26 Dec the days, nothing on 23 or 27 Dec, 2026–2035", () => {
    for (let y = 2026; y <= 2035; y++) {
      assert.equal(beat(y, 12, 23), null, `${y} 23`);
      assert.deepEqual(beat(y, 12, 24), ["christmas-gb", "day", 0]);
      assert.deepEqual(beat(y, 12, 25), ["christmas-gb", "day", 1]);
      assert.deepEqual(beat(y, 12, 26), ["christmas-gb", "day", 2]);
      assert.equal(beat(y, 12, 27), null, `${y} 27`);
    }
  });
  test("a United Kingdom show, nationwide; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["nationwide"]);
    const at = (date, cfg = only("christmas-gb")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-12-25"), ["christmas-gb", "day"]);
    assert.deepEqual(at("2027-12-24"), ["christmas-gb", "day"]);
    assert.equal(at("2027-12-27"), null);
    assert.equal(at("2027-12-25", { seasons: { ...only("christmas-gb").seasons, "christmas-gb": false } }), null);
  });
});

describe("christmas-gb: the scene per part and phase", () => {
  test("24 Dec", () => assert.deepEqual(row("day"), ["tree", "tree", "tree", "pies", "hang", "visit"]));
  test("25 Dec (the small hours are still the Eve's night)", () => assert.deepEqual(row("day", { dayIndex: 1 }), ["visit", "stocking", "stocking", "cracker", "pudding", "evening"]));
  test("26 Dec", () => assert.deepEqual(row("day", { dayIndex: 2 }), ["tree", "leftovers", "leftovers", "walk", "leftovers", "leftovers"]));
  test("a lead-up day, should there be one, has no stocking and no Father Christmas", () => {
    assert.ok(row("lead").every((s) => s === "tree"));
  });
  test("crowns: none before the crackers, on from dusk on the 25th, askew all the 26th", () => {
    assert.equal(c("day", "afternoon", { dayIndex: 1 }).crown, "");
    for (const phase of ["dusk", "night"]) assert.equal(c("day", phase, { dayIndex: 1 }).crown, "Crown");
    for (const phase of PHASES) assert.equal(c("day", phase, { dayIndex: 2 }).crown, "Askew");
  });
});

// Every card from the narrowest that holds the thing to 700 px, the thing anywhere on it.
function* cards(w) {
  for (let width = w + 2 * I.EDGE; width <= 700; width += width < 260 ? 3 : 40) {
    const lo = 20 + I.EDGE, hi = 20 + width - I.EDGE - w;
    for (let k = 0; k <= 4; k++) if (hi >= lo) { const l = lo + ((hi - lo) * k) / 4; yield { t: { l, r: l + w }, L: { x0: 20 + 18, x1: 20 + width - 18 }, width }; }
  }
}
describe("christmas-gb: where they stand, cards of 98 to 700 px", () => {
  test("the table: one at each end, and what is carried is walked in 56 px or more", () => {
    let n = 0;
    for (const { t, L, width } of cards(92)) {
      const g = I.atTable(t, L), mid = (t.l + t.r) / 2;
      assert.deepEqual([...g.x].sort((a, b) => a - b), [mid - 28, mid + 28], `card ${width}`);
      const from = g.door < 0 ? L.x0 : L.x1;
      assert.ok(Math.abs(g.x[1] - from) >= 56, `card ${width}: the carrier walks ${Math.abs(g.x[1] - from)} px`);
      assert.ok((g.x[1] - from) * g.door < 0, `card ${width}: in from the door`);
      n++;
    }
    assert.ok(n > 200, "cards tried");
  });
  test("the stocking: nobody in front of it, the two apart and on the card", () => {
    const W = 48;
    let alone = 0, two = 0;
    assert.ok(I.atStocking({ l: 20 + 118 - I.EDGE - W, r: 20 + 118 - I.EDGE }, { x0: 38, x1: 120 }).x[1] != null, "at the right end of a 118 px card there is room for both");
    for (let width = W + I.BY + 2 * I.EDGE; width <= 700; width += 3) {
      for (const l of [20 + I.EDGE + I.BY, 20 + width - I.EDGE - W]) { // the fireplace as far left and as far right as it goes
        const L = { x0: 38, x1: 20 + width - 18 }, { x } = I.atStocking({ l, r: l + W }, L);
        assert.ok(x[0] + 12 <= l + 4, `card ${width}: the first stands clear of the stocking`);
        assert.ok(x[0] - 16 >= 20, `card ${width}: on the card`);
        if (x[1] == null) { alone++; continue; }
        two++;
        assert.ok(x[0] - x[1] >= 32 && x[1] >= L.x0, `card ${width}: apart, both on the card`);
      }
    }
    assert.ok(alone && two, "both cases met");
  });
  test("the tree: both beside it, or the child alone", () => {
    const g = I.atTree({ l: 200, r: 240 }, { x0: 30, x1: 260 });
    assert.deepEqual([g.door, ...g.x], [-1, 188, 154]);
    assert.deepEqual(I.atTree({ l: 80, r: 120 }, { x0: 38, x1: 130 }).x, [68, null]);
  });
});

describe("christmas-gb: the pictures", () => {
  test("every frame of a figure has one size; both hold their end of the cracker at one height", () => {
    for (const [name, frames] of [...Object.entries(PEOPLE), ["father", FATHER], ["table", TABLE], ["hearth", HEARTHS], ["cracker", CRACKER]]) {
      for (const f of frames) assert.deepEqual([f.length, ...new Set(f.map((r) => r.length))], [frames[0].length, frames[0][0].length], name);
    }
    for (const who of ["grown", "child", "childCrown"]) assert.equal(PEOPLE[who][PULL][HAND[1]][HAND[0]], "s", who);
  });
  test("the hand on the cracker is under both chins, and the cracker lies below the turkey's back", () => {
    for (const who of ["grown", "child", "childCrown"]) {
      const f = PEOPLE[who][PULL], face = f.map((r, y) => (r.slice(3, 9).includes("s") ? y : -1));
      assert.ok(Math.max(...face) < HAND[1], `${who}: chin at row ${Math.max(...face)}`);
    }
    // the cracker's seven rows round the hand's, on the table's grid (six rows lower)
    const top = HAND[1] - 3 - (PEOPLE.grown[PULL].length - TABLE[1].length), free = TABLE[1].slice(0, top).join("");
    assert.ok(free.split("").filter((ch) => ch === "x" || ch === "z").length >= 15, "most of the bird shows above it");
  });
  test("on the table: turkey, potatoes and sprouts; the toy and the slip only after the crackers; blue flame along the pudding's plate", () => {
    const n = (f, ch) => TABLE[f].join("").split(ch).length - 1;
    for (const f of [1, 5]) assert.ok(n(f, "x") > 20 && n(f, "f") >= 4 && n(f, "7") >= 8, `frame ${f}`);
    assert.deepEqual([0, 1, 2, 3, 4].map((f) => n(f, "8")), [0, 0, 0, 0, 0]);
    assert.ok(n(5, "8") >= 8 && n(5, "u") >= 4, "the slip and the toy lie on the cloth");
    assert.ok(I.PUDDING.at(-2).split("").filter((ch) => ch === "4" || ch === "5").length >= 10);
  });
  test("the cloth in front of a passer-by is the table without its chairs", () => {
    I.FRONT.forEach((f, k) => f.forEach((r, y) => [...r].forEach((ch, x) => assert.equal(ch, x >= 13 && x <= 30 ? TABLE[k][y][x] : ".", `${k}: ${x}, ${y}`))));
  });
  test("snow on Father Christmas leaves his holly in view", () => {
    I.ART.fatherSnow.frames.forEach((f, k) => {
      let n = 0;
      f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== "n") return; n++; assert.ok(!"3r".includes(FATHER[k][y - 1][x - 1]), `${k}: ${x}, ${y}`); }));
      assert.ok(n >= 3, `frame ${k}: snow on him`);
    });
  });
  test("every ink is in the palette", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      for (const ch of new Set(a.frames.flat().join(""))) assert.ok(ch === "." || ch === "o" || XG_PAL[ch], `${name}: ${ch}`);
    }
  });
  test("a paper crown changes only the head, and the child's is the wider one", () => {
    const crownWidth = (who, k) => Math.max(...PEOPLE[who + "Crown"][6].slice(0, 9).map((r) => r.split(k).length - 1));
    assert.ok(crownWidth("child", "y") > crownWidth("grown", "p"));
    assert.deepEqual(PEOPLE.childCrown[6].slice(12), PEOPLE.child[6].slice(12));
  });
  test("Father Christmas: a gown to the feet in green, white fur at the hem, holly on his head", () => {
    const f = FATHER[6], green = (r) => [...r].filter((ch) => ch === "1" || ch === "2").length;
    for (let y = 16; y <= 21; y++) assert.ok(green(f[y]) >= 7, `row ${y}`);
    assert.ok(f[22].includes("n".repeat(10)), "the fur hem just above the feet");
    assert.ok(f.slice(0, 5).some((r) => r.includes("3")) && f.slice(0, 5).some((r) => r.includes("r")), "holly and its berries");
    assert.ok(!f.some((r) => r.includes("rrr")), "no red coat");
  });
});
