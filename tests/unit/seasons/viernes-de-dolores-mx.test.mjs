// Viernes de Dolores (Mexico): the Friday before Palm Sunday alone, the
// scenes per time of day and their turns, the altar as the date has built
// it, the waters' levels, the visitors in turn, and the art's rules (the
// image without a face, every flag one plain colour, nothing of a Day of the
// Dead altar, no umbrella).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "viernes-de-dolores-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (k, extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[k][0], rising: CELLS[k][1], ...extra });
const DATES = [[2027, 3, 19], [2028, 4, 7], [2029, 3, 23], [2030, 4, 12], [2031, 4, 4]];
const turns = (k, st) => [0, 1, 2, 3].map((n) => I.planOf(at(k), { ...st, n: { [k]: n } }).scene);

describe("Viernes de Dolores on the calendar", () => {
  test("2027 to 2031: the Friday before Palm Sunday alone", () => {
    for (const [y, m, d] of DATES) {
      assert.equal(new Date(Date.UTC(y, m - 1, d)).getUTCDay(), 5, `${y}: a Friday`);
      assert.equal(beat(y, m, d - 1), null);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Viernes de Dolores");
    assert.deepEqual([...S.aka], ["Altar de Dolores"]);
    assert.deepEqual([...S.cultures], ["mexico"]);
    assert.deepEqual([].concat(S.region), ["nationwide"]);
    assert.equal(S.since, "0.3.7");
    assert.equal(S.version, undefined);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
  });
});

describe("the story", () => {
  test("the scenes of each time of day, in their order", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => [...I.sceneOf(at(k))]),
      [["sill"], ["sill", "build"], ["build", "flags"], ["visit", "still"], ["visit", "candles"], ["candles"]]);
  });
  test("A then B, and in turn", () => {
    assert.deepEqual(turns(1), ["sill", "build", "build", "build"]);
    assert.deepEqual(turns(2), ["build", "flags", "build", "flags"]);
    assert.deepEqual(turns(3), ["visit", "still", "visit", "still"]);
    assert.deepEqual(turns(4), ["visit", "candles", "candles", "candles"]);
  });
  test("once everything is set, still plays in place of build and flags", () => {
    assert.deepEqual(turns(2, { builds: 4, flags: 4 }), ["still", "still", "still", "still"]);
    assert.equal(I.planOf(at(2), { builds: 4, flags: 3 }).scene, "build");
  });
  test("the visitors in turn, the neighbour first in the afternoon and at dusk", () => {
    assert.deepEqual([0, 1, 2, 3].map((vis) => I.planOf(at(3), { vis }).who), ["neighbour", "oldman", "mother", "neighbour"]);
    assert.equal(I.planOf(at(4), { vis: 2 }).who, "neighbour");
  });
  test("the first dusk lights the candles, later ones do not", () => {
    assert.equal(I.planOf(at(4), {}).light, true);
    assert.equal(I.planOf(at(4), { lit: true }).light, false);
  });
  test("the altar grows by the record in the morning; none at dawn", () => {
    const none = I.altarState(at(1), {});
    assert.deepEqual([none.jars, none.pots, none.oranges, none.frame, none.paper], [0, 0, 0, false, false]);
    assert.deepEqual([1, 2, 3, 4].map((b) => I.altarState(at(2), { builds: b }).jars), [1, 2, 3, 4]);
    assert.deepEqual([1, 2, 3, 4].map((b) => I.altarState(at(2), { builds: b }).pots), [2, 4, 6, 6]);
    assert.equal(I.altarState(at(2), { builds: 3 }).paper, false);
    assert.equal(I.altarState(at(2), { builds: 4 }).paper, true);
    assert.equal(I.altarState(at(2), { flags: 2 }).oranges, 2);
    // the candles and the glasses are brought in later turns
    assert.deepEqual([0, 1, 2, 3, 4].map((b) => I.altarState(at(2), { builds: b }).candles), [0, 0, 2, 4, 4]);
    assert.deepEqual([3, 4].map((b) => I.altarState(at(2), { builds: b }).glasses), [false, true]);
  });
  test("complete from the afternoon; a finger lower for each visitor; the red half at dusk and night", () => {
    const a = I.altarState(at(3), {});
    assert.deepEqual([a.jars, a.pots, a.oranges, a.frame, a.flowers, a.paper], [4, 6, 4, true, true, true]);
    assert.deepEqual([...I.altarState(at(3), { served: [3, 0, 3] }).levels], [5, 6, 6, 4]);
    for (const k of [4, 5, 0]) if (k) assert.equal(I.altarState(at(k), {}).levels[3], 3);
    assert.deepEqual([...I.altarState(at(2), { builds: 4 }).levels], [6, 6, 6, 6]);
  });
  test("the window follows the sky: rain, snow, frost, fog", () => {
    const f = (x) => I.windowFrame(at(3, x), x.cold);
    assert.equal(f({ family: "rain" }) % 4, 1);
    assert.equal(f({ family: "snow", cold: true }) % 4, 3);
    assert.equal(f({ family: "fog" }), I.SKIES.fog * 4);
    assert.equal(I.windowFrame(at(0), false), I.SKIES.night * 4);
  });
});

describe("the art", () => {
  test("the image is a plain dark shape in its frame: no face, no eyes, no tears", () => {
    assert.deepEqual([...new Set(I.IMAGE.join(""))].sort(), ["F", "d", "f"]);
  });
  test("every little flag is one plain colour: purple, gold or white", () => {
    assert.equal(I.FLAGS.length, 5);
    assert.deepEqual([...new Set(I.FLAGS.map((f) => f[0]))].sort(), ["u", "w", "y"]);
  });
  test("everybody's clothes are well apart from the skin", () => {
    const rgb = (k) => [1, 3, 5].map((i) => parseInt(I.VD_PAL[k].slice(i, i + 2), 16)), skin = rgb("s");
    for (const [who, f] of Object.entries(I.FIGS)) for (const k of [f.dress, f.sleeve]) {
      const d = Math.hypot(...rgb(k).map((v, i) => v - skin[i]));
      assert.ok(d > 55, `${who} ${k}: ${Math.round(d)}`);
    }
  });
  test("a flag from the bundle is the flag that then stands in the orange", () => {
    assert.equal(I.ONEFLAG.length, I.FLAGS.length);
    assert.equal(I.FLAGBUNCH.length, I.FLAGS.length + 1);
    I.ONEFLAG.forEach((f, i) => {
      const [c, x, y, , , side] = I.FLAGS[i], full = I.ORANGES[i + 1], l = side > 0 ? x + 1 : x - 2;
      assert.equal(f[y][l], c);
      assert.equal(full[y][l], c);
      assert.equal(full[y][x], "r", "its own dark stick");
    });
  });
  test("the cut paper is a lace of eight small pale holes with a straight edge: nothing like a face", () => {
    // the first two sheets of the string that hangs still
    for (const [x, c] of [[3, "u"], [11, "w"]]) {
      const rows = I.PAPER[0].slice(1).map((r) => r.slice(x, x + 7));
      const holes = rows.flatMap((r, y) => [...r].flatMap((ch, i) => (ch !== c && ch !== "." ? [[i, y, ch]] : [])));
      assert.equal(holes.length, 8);
      for (const [i, y, ch] of holes) {
        assert.ok(["i", "e"].includes(ch), "pale, not dark");
        assert.ok(!holes.some(([a, b]) => Math.abs(a - i) + Math.abs(b - y) === 1), "each hole one pixel, alone");
      }
      assert.ok(rows.slice(0, 5).every((r) => !r.includes(".")), "nothing cut right through");
      assert.equal(rows[5], `.${c.repeat(5)}.`, "no teeth along the edge");
    }
  });
  test("each orange stands alone between two pots, clear of the jars' lids", () => {
    const fruit = I.ORANGE_X.map((x) => [x + 2, x + 6]);
    for (const [l, r] of fruit) {
      for (const x of I.POT_X) assert.ok(x + 5 < l || x > r, `pot ${x} and orange ${l}`);
      for (const x of I.JAR_X) assert.ok(x + 8 < l || x + 1 > r, `lid ${x} and orange ${l}`);
    }
    fruit.slice(1).forEach(([l], i) => assert.ok(I.POT_X.some((x) => x > fruit[i][1] && x + 5 < l)));
  });
  test("the old man: short hair off the neck, and a moustache", () => {
    const f = I.PEOPLE.oldman[Object.keys(I.POSES).indexOf("stand")], g = I.PEOPLE.gran[Object.keys(I.POSES).indexOf("stand")];
    const grey = (fr, y) => [...fr[y]].filter((c) => c === "G").length;
    assert.equal(grey(f, 5), 0, "the ear is free");
    assert.equal(grey(f, 6), 3, "the moustache");
    assert.equal(grey(f, 7) + grey(f, 8) + grey(f, 9), 0);
    assert.ok(grey(g, 5) >= 2);
  });
  test("the brow is wiped above the eyes", () => {
    for (const p of ["browA", "browB"]) {
      const f = I.PEOPLE.neighbour[Object.keys(I.POSES).indexOf(p)];
      assert.equal([...f[I.FIGS.neighbour.top + 4]].filter((c) => c === "k").length, 2, p);
    }
  });
  test("four jars of water: white, green, orange, red", () => {
    assert.deepEqual(["1", "2", "3", "4"].map((c) => I.VD_PAL[c]), ["#eceee2", "#74bd55", "#f29234", "#c52f3c"]);
  });
  test("no skull, marigold, food, photograph or umbrella among the things", () => {
    for (const k of Object.keys(I.ART)) assert.doesNotMatch(k, /skull|marigold|bread|photo|umbrella|cross|heart|sword/i);
  });
  test("every pose of every figure has the size of its sheet", () => {
    for (const [who, frames] of Object.entries(I.PEOPLE)) {
      assert.equal(frames.length, Object.keys(I.POSES).length, who);
      for (const f of frames) assert.deepEqual([f.length, f[0].length], [I.FIGS[who].H, I.FIGS[who].W], who);
    }
  });
});
