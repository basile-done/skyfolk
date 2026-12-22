// Mladenci: the window on the calendar (22 March only), the scene each phase
// plays (the night's kneading, the forty rounds at dawn, the honey and the
// children in the morning, the presents in the afternoon, the shelf at dusk,
// the quiet evening), what each weather asks at the door, and the art and
// content rules (forty buns, counted; only a sheep and a chicken as shapes;
// no drink, no weapon; a wife, a husband, godparents and two children).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "mladenci-rs";
const S = T.season(ID);
const I = S.internals;
const { ART, SCENES, STATES, TABLE, SHEEP, CHICKEN, HELD_NAMES, GROWN, CHILD, tray, frameOf, plan, sceneOf, arrival, holds, sunny } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
const ctx = (phase, o = {}) => ({ part: "day", phase, rising: phase === "night" ? false : null, dayIndex: 0, family: "clear", condition: "sunny", band: "cool", ...o });
const count = (g, ch) => g.join("").split(ch).length - 1;
// Where the pricks of a picture are: every bun has exactly one.
const pricks = (g) => g.flatMap((r, y) => [...r].flatMap((c, x) => (c === "P" ? [[x, y]] : [])));

describe("mladenci-rs on the calendar", () => {
  test("22 March of 2027 to 2031 is the day; nothing on the 21st or the 23rd", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 3, 21), null, `${y}-03-21`);
      assert.deepEqual(beat(y, 3, 22), [ID, "day", 0], `${y}-03-22`);
      assert.equal(beat(y, 3, 23), null, `${y}-03-23`);
    }
  });
  test("the facts: a fixed rule on 22 March, one day, Serbia, nationwide, its names, its release", () => {
    assert.deepEqual([...S.date.how], ["fixed", 3, 22, 3, 22]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Mladenci");
    assert.deepEqual(S.aka, ["Младенци", "Mladenčići"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.snowCaps, true);
  });
  test("through the card, on its own date only", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-22"), [ID, "day"]);
    assert.equal(at("2027-03-21"), null);
    assert.equal(at("2027-03-23"), null);
  });
});

describe("mladenci-rs: the story", () => {
  test("each part of the day has its own scene", () => {
    const at = [["night", true], ["dawn"], ["morning"], ["afternoon"], ["dusk"], ["night", false]].map(([p, rising]) => sceneOf(ctx(p, { rising })));
    assert.deepEqual(at, ["knead", "rounds", "honey", "gifts", "shelf", "rest"]);
    assert.deepEqual(at, SCENES);
    assert.equal(sceneOf(ctx("night", { rising: null })), "rest", "an unknown night is the evening");
  });
  test("a day without some phases still tells its story", () => {
    const day = (cells) => cells.map(([p, rising]) => sceneOf(ctx(p, { rising })));
    assert.deepEqual(day([["night", true], ["night", false]]), ["knead", "rest"]);
    assert.deepEqual(day([["morning"], ["afternoon"]]), ["honey", "gifts"]);
  });
  test("what stands where: the cooker while she bakes, the shelf once presents come; the door only for callers", () => {
    const rows = Object.fromEntries([["night", true], ["dawn"], ["morning"], ["afternoon"], ["dusk"], ["night", false]].map(([p, rising]) => {
      const q = plan(ctx(p, { rising }));
      return [q.scene, [q.table, q.side, q.shelf, q.door]];
    }));
    assert.deepEqual(rows, {
      knead: ["bowl", "cooker", 0, false], rounds: ["risen", "cooker", 0, false], honey: ["baked", "cooker", 0, true],
      gifts: ["shapes", "shelf", 1, true], shelf: ["few7", "shelf", 1, false], rest: ["few3", "shelf", 7, false],
    });
  });
  test("the lamp: on in the night and at dawn, off in a clear morning and afternoon, on again from dusk", () => {
    const lamp = (p, o) => plan(ctx(p, o)).lamp;
    assert.deepEqual([lamp("night", { rising: true }), lamp("dawn"), lamp("morning"), lamp("afternoon"), lamp("dusk"), lamp("night")], [true, true, false, false, true, true]);
    assert.equal(lamp("morning", { family: "fog" }), true);
  });
  test("the weather never changes the scene", () => {
    for (const ph of PHASES) for (const family of FAMILIES) for (const band of BANDS) assert.equal(sceneOf(ctx(ph, { family, band })), sceneOf(ctx(ph)), `${ph} ${family} ${band}`);
  });
  test("on the step: rain and storm shaken off, snow brushed, feet stamped in a dry frost; the door held in wind; a face to the sun", () => {
    for (const family of FAMILIES) for (const band of BANDS) {
      const want = family === "rain" || family === "storm" ? "shake" : family === "snow" ? "brush" : band === "freezing" ? "stamp" : null;
      assert.equal(arrival({ family, band }), want, `${family} ${band}`);
    }
    assert.equal(holds({ family: "clear", condition: "windy" }), true);
    assert.equal(holds({ family: "storm", condition: "lightning-rainy" }), true);
    assert.equal(holds({ family: "clear", condition: "sunny" }), false);
    assert.equal(sunny(ctx("morning")), true);
    assert.equal(sunny(ctx("morning", { condition: "windy" })), false);
    for (const family of ["rain", "snow", "cloudy", "fog", "storm"]) assert.equal(sunny(ctx("morning", { family })), false, family);
  });
});

describe("mladenci-rs: the buns", () => {
  const whole = ["dough5", "baked", "honey5", "honey1", "honey3"];
  test("forty on a whole tray, eight across and five down: dough, baked, honeyed", () => {
    for (const name of whole) {
      const p = pricks(TABLE[frameOf(name)]);
      assert.equal(p.length, 40, name);
      assert.equal(new Set(p.map(([x]) => x)).size, 8, `${name}: columns`);
      assert.equal(new Set(p.map(([, y]) => y)).size, 5, `${name}: rows`);
    }
  });
  test("cut eight at a time, honeyed a row at a time, given one by one", () => {
    for (let r = 0; r <= 5; r++) assert.equal(pricks(TABLE[frameOf(`dough${r}`)]).length, r * 8, `dough${r}`);
    const shine = (name) => STATES[name].cells.filter((c) => c === "H").length;
    for (let r = 1; r <= 5; r++) assert.equal(shine(`honey${r}`), r * 8);
    assert.deepEqual([shine("gave1"), shine("gave2")], [39, 38]);
    assert.deepEqual(["few7", "few5", "few4", "few3", "few2", "few1"].map(shine), [7, 5, 4, 3, 2, 1]);
  });
  test("honey shines: every honeyed bun has its white gleam, a baked one none", () => {
    assert.equal(count(tray(Array(40).fill("H")), "W"), 40);
    assert.equal(count(tray(Array(40).fill("M")), "W"), 0);
  });
  test("the shapes are a sheep and a chicken and nothing else: no knife, scissors or sabre", () => {
    assert.ok(count(SHEEP, "Y") > 15 && count(CHICKEN, "Y") > 10);
    assert.deepEqual(Object.entries(STATES).filter(([, s]) => s.shapes).map(([k]) => k), ["shapes"]);
    assert.equal(STATES.shapes.cells.filter(Boolean).length, 24);
    assert.equal(tray(STATES.shapes.cells, true).join("").includes("S"), false, "no steel on the tray");
  });
  test("what is held: the bun, the glass, the brush, two wrapped presents, a vase, a pot, the cloth; no drink, no blade", () => {
    assert.deepEqual(HELD_NAMES, ["bun", "glass", "brush", "redGift", "tealGift", "vase", "pot", "cloth"]);
  });
});

describe("mladenci-rs: the people and the art", () => {
  test("a wife, a husband, a godmother and a godfather, a boy and a girl, each told apart", () => {
    assert.deepEqual(Object.keys(GROWN), ["wife", "husband", "kuma", "kum"]);
    assert.deepEqual(Object.keys(CHILD), ["boy", "girl"]);
    const pals = [...Object.keys(GROWN), ...Object.keys(CHILD)].map((k) => `${ART[k].pal.H} ${ART[k].pal.T}`);
    assert.equal(new Set(pals).size, 6);
    for (const k of Object.keys(GROWN)) assert.equal(GROWN[k].length, 14, k);
    for (const k of Object.keys(CHILD)) assert.equal(CHILD[k].length, 15, k);
    assert.ok(CHILD.boy[6].length < GROWN.wife[6].length - 4, "a child is clearly smaller");
    assert.ok(count(GROWN.wife[6], "A") > 8 && count(GROWN.kuma[6], "A") === 0, "the apron is the wife's");
  });
  test("everyone stands on the bottom row, walking or still", () => {
    for (const F of [...Object.values(GROWN), ...Object.values(CHILD)]) for (const i of [0, 1, 2, 3, 6]) {
      assert.ok(F[i][F[i].length - 1].includes("B"), "shoes on the ground");
    }
  });
  test("every frame of a sprite has one size, and every letter a colour", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || v.pal[ch] || T.PAL[ch] || ch === "o", `${k}: ${ch}`);
    }
  });
});
