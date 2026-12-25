// Mladenci: the window on the calendar (22 March only), the scene each phase
// plays (the night's kneading, the forty rounds at dawn, the honey and the
// children in the morning, the presents in the afternoon, the shelf at dusk,
// the quiet evening), the day as one story (each scene starts where the last
// one left the shelf), where the group stands on cards of any width, what
// each weather asks at the door, and the art and content rules (forty buns,
// counted; only a sheep and a chicken as shapes; no drink, no weapon; a wife,
// a husband, godparents and two children).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "mladenci-rs";
const S = T.season(ID);
const I = S.internals;
const { ART, SCENES, STATES, SERVED, TABLE, SERVER, BUN, SHEEP, CHICKEN, SHELF, COOKER, HELD_NAMES, GROWN, CHILD, tray, frameOf, serverOf, layout, placeFor, plan, sceneOf, DEPTH, LEGS, arrival, holds, sunny } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const DAY = [["night", true], ["dawn"], ["morning"], ["afternoon"], ["dusk"], ["night", false]];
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
    const at = DAY.map(([p, rising]) => sceneOf(ctx(p, { rising })));
    assert.deepEqual(at, ["knead", "rounds", "honey", "gifts", "shelf", "rest"]);
    assert.deepEqual(at, SCENES);
    assert.equal(sceneOf(ctx("night", { rising: null })), "rest", "an unknown night is the evening");
  });
  test("a day without some phases still tells its story", () => {
    const day = (cells) => cells.map(([p, rising]) => sceneOf(ctx(p, { rising })));
    assert.deepEqual(day([["night", true], ["night", false]]), ["knead", "rest"]);
    assert.deepEqual(day([["morning"], ["afternoon"]]), ["honey", "gifts"]);
  });
  test("what stands where: the cooker while she bakes and still there in the morning, the shelf once presents come; the door only for callers, the tall lamp only without them", () => {
    const rows = Object.fromEntries(DAY.map(([p, rising]) => {
      const q = plan(ctx(p, { rising }));
      return [q.scene, [q.table, q.side || q.end, q.shelf, q.door, q.lamp]];
    }));
    assert.deepEqual(rows, {
      knead: ["bowl", "cooker", 0, false, true], rounds: ["risen", "cooker", 0, false, true], honey: ["baked", "cooker", 0, true, false],
      gifts: ["shapes", "shelf", 1, true, false], shelf: ["few7", "shelf", 7, false, true], rest: ["few3", "shelf", 15, false, true],
    });
  });
  test("one story: a present once on the shelf stays there, and the buns only grow fewer", () => {
    const masks = DAY.map(([p, rising]) => plan(ctx(p, { rising })).shelf);
    masks.reduce((a, b) => { assert.equal(a & b, a, `${masks}`); return b; });
    assert.equal(masks[4], masks[3] | 2 | 4, "dusk opens with the vase and the pot the afternoon put there");
    const n = (name) => (STATES[name] || SERVED[name]).cells.filter(Boolean).length;
    const left = ["honey5", "gave1", "gave2", "shapes", "few7", "few3", "few2"].map(n);
    left.reduce((a, b) => { assert.ok(b < a, `${left}`); return b; });
  });
  test("a lamp is lit in the night and at dawn, not in a clear morning or afternoon, again from dusk, and by day in fog", () => {
    const lit = (p, o) => plan(ctx(p, o)).lit;
    assert.deepEqual([lit("night", { rising: true }), lit("dawn"), lit("morning"), lit("afternoon"), lit("dusk"), lit("night")], [true, true, false, false, true, true]);
    assert.equal(lit("morning", { family: "fog" }), true);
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
    assert.equal(sunny(ctx("morning", { condition: "windy", family: "partly" })), false);
    assert.equal(sunny(ctx("afternoon")), false, "no child comes in the afternoon");
    for (const family of ["rain", "snow", "cloudy", "fog", "storm"]) assert.equal(sunny(ctx("morning", { family })), false, family);
  });
});

describe("mladenci-rs: where the group stands", () => {
  const sizeOf = (k) => (ART[k].frames[0][0].length + 2) * 2;
  const sizes = Object.fromEntries(["door", "cooker", "shelf", "table", "server", "lamp"].map((k) => [k, sizeOf(k)]));
  const plans = DAY.map(([p, rising]) => plan(ctx(p, { rising })));
  test("in every scene the things stand side by side, none on another, callers always on the door's outer side", () => {
    for (const p of plans) for (const out of [undefined, 40]) {
      const L = layout(p, sizes, out), spans = [];
      if (p.door) spans.push([L.door, L.door + sizes.door]);
      if (p.side) spans.push([L.side, L.side + sizes[p.side]]);
      spans.push([L.table, L.tableEnd]);
      if (p.end) spans.push([L.end, L.end + sizes[p.end]]);
      if (p.lamp) spans.push([L.lamp, L.lamp + sizes.lamp]);
      spans.sort((a, b) => a[0] - b[0]).reduce((a, b) => { assert.ok(b[0] >= a[1], `${p.scene}: ${JSON.stringify(spans)}`); return b; });
      for (const [l, r] of spans) assert.ok(L.cook + 14 <= l || L.cook - 14 >= r, `${p.scene}: the cook has a place of her own`);
      // where two of them are at home alone, his place is his own too, beside hers
      if (p.scene === "shelf" || p.scene === "rest") {
        for (const [l, r] of spans) assert.ok(L.by + 14 <= l || L.by - 14 >= r, `${p.scene}: nobody stands before the table or the shelf`);
        assert.ok(L.cook - L.by >= 32 && L.side < L.by && L.cook < L.table, `${p.scene}: side by side, between the shelf and the table`);
      }
      assert.equal(L.w, Math.max(...spans.map((s) => s[1])));
      if (p.door) assert.ok(L.door >= 40 && spans[0][0] === L.door, "room outside the door, and nothing of the house there");
    }
  });
  const card = (left, width, top = 200, o = {}) => ({ el: `${left},${top}`, left, width, top, height: 90, l: left, r: left + width, room: 150, ...o });
  const put = (cards, p) => placeFor(cards, p, sizes, 80, 800);
  test("the morning's cooker stands past the table where the card has room for it, and is left out where not", () => {
    const p = plan(ctx("morning"));
    const roomy = put([card(8, 384)], p), narrow = put([card(8, 316)], p), pair = put([card(16, 175), card(199, 175)], p);
    assert.ok(roomy.L.end >= roomy.L.tableEnd && roomy.w <= 384 - 12);
    assert.equal(plan(ctx("morning", { band: "freezing" })).end, null, "on ice the callers have the length of the card for the slip");
    assert.equal(plan(ctx("morning", { band: "freezing", family: "snow" })).end, "cooker");
    assert.equal(narrow.L.end, undefined);
    assert.equal(pair.L.end, undefined);
  });
  test("on a wide card the second guest waits a figure and a present behind the first", () => {
    const L = layout(plan(ctx("afternoon")), sizes);
    assert.ok(L.step - 44 - 16 >= 0, "both on the card");
    assert.ok(L.doorway - L.step >= 40, "the present clear of the wife in the doorway");
  });
  test("it fits whole on one card from 316 px, a 320 px phone's row of tiles included", () => {
    for (const p of plans) {
      for (const w of [316, 344, 400, 900]) { const z = put([card(8, w)], p); assert.ok(z && z.over === 0 && z.w <= w - 12, `${p.scene} ${w}`); }
      const pair = put([card(16, 175), card(199, 175)], p);
      assert.equal(pair.el, "199,200", p.scene);
      assert.ok(199 + 175 - 6 - pair.w >= 16, `${p.scene}: on the two tiles together`);
    }
  });
  test("a card that holds it all comes before a row of tiles higher up; tiles not level are no row", () => {
    for (const p of plans) {
      assert.equal(put([card(16, 175, 200), card(199, 175, 200), card(16, 358, 330)], p).el, "16,330", p.scene);
      assert.equal(put([card(16, 175, 200), card(199, 175, 240), card(16, 175, 400), card(199, 175, 400)], p).el, "199,400", p.scene);
      assert.equal(put([], p), null);
    }
  });
});

describe("mladenci-rs: the buns", () => {
  // the pictures of buns on a table's frame: how often each kind's rows are there
  const find = (g, pic) => { let n = 0; for (let y = 0; y + pic.length <= g.length; y++) for (let x = 0; x + pic[0].length <= g[0].length; x++) if (pic.every((r, j) => [...r].every((c, i) => c === "." || g[y + j][x + i] === c))) n++; return n; };
  test("forty on a whole tray, eight across and five down: dough, baked, honeyed", () => {
    for (const [name, kind] of [["dough5", "D"], ["baked", "M"], ["honey5", "H"]]) {
      const g = TABLE[frameOf(name)], p = pricks(g);
      assert.equal(p.length, 40, name);
      for (let r = 0; r < 5; r++) assert.equal(new Set(p.slice(r * 8, r * 8 + 8).map(([x]) => x)).size, 8, `${name}: columns`);
      assert.equal(new Set(p.map(([, y]) => y)).size, 5, `${name}: rows`);
      assert.equal(find(g, BUN[kind]), 40, `${name}: whole buns`);
    }
  });
  test("the tray lies on the table: the cloth shows behind it, before it and on both sides, and each row further back leans the same way", () => {
    for (const [F, name, g] of [["big", "honey5", TABLE[frameOf("honey5")]], ["small", "few3", SERVER[serverOf("few3")]]]) {
      const top = g.slice(0, DEPTH), bed = top.map((r) => [r.indexOf("V"), r.lastIndexOf("V")]), rows = bed.flatMap(([a], y) => (a >= 0 ? [y] : []));
      assert.equal(g.length, DEPTH + LEGS);
      assert.ok(rows[0] >= 2 && rows[rows.length - 1] <= DEPTH - 3, `${F} ${name}: cloth behind and before`);
      for (const y of rows) assert.ok(top[y].slice(0, bed[y][0]).includes("c") && top[y].slice(bed[y][1]).includes("c"), `${F} ${name}: cloth on both sides, row ${y}`);
      assert.ok(bed[rows[0]][0] > bed[rows[rows.length - 1]][0], `${F} ${name}: it recedes`);
    }
    const p = pricks(TABLE[frameOf("honey5")]), line = (r) => p.slice(r * 8, r * 8 + 8);
    for (let r = 1; r < 5; r++) for (let k = 0; k < 8; k++) assert.deepEqual([line(r - 1)[k][0] - line(r)[k][0], line(r)[k][1] - line(r - 1)[k][1]], [2, 4], `row ${r}`);
  });
  test("cut eight at a time while the dough shrinks, on a tray still clean; honeyed a row at a time from the brush's row up", () => {
    const at = (name) => STATES[name].cells.map((c, i) => (c ? i : -1)).filter((i) => i >= 0);
    for (let r = 0; r <= 5; r++) {
      assert.deepEqual(at(`dough${r}`), Array.from({ length: r * 8 }, (_, i) => i), `dough${r}`);
      assert.equal(STATES[`dough${r}`].slab, 5 - r);
      assert.equal(count(TABLE[frameOf(`dough${r}`)], "m"), 0, "no crumbs before anything is baked");
    }
    const shiny = (name) => STATES[name].cells.map((c, i) => (c === "H" ? i : -1)).filter((i) => i >= 0);
    for (let r = 1; r <= 5; r++) assert.deepEqual(shiny(`honey${r}`), Array.from({ length: r * 8 }, (_, i) => 40 - r * 8 + i), `honey${r}`);
  });
  test("the first two given away are the two at her hand, front left; the last few lie together", () => {
    const gone = (name) => STATES[name].cells.map((c, i) => (c ? -1 : i)).filter((i) => i >= 0);
    assert.deepEqual([gone("gave1"), gone("gave2")], [[32], [32, 33]]);
    for (const [name, n] of [["few7", 7], ["few3", 3], ["few2", 2]]) {
      const c = SERVED[name].cells, front = c.slice(20), back = c.slice(15, 20);
      assert.ok(!c.slice(0, 15).some(Boolean), `${name}: the rest of the tray empty`);
      assert.equal(find(SERVER[serverOf(name)], BUN.H), n, name);
      assert.ok(front.filter(Boolean).length === Math.min(5, n) && front.slice(0, Math.min(5, n)).every(Boolean), `${name}: no gaps in the front row`);
      assert.equal(back.filter(Boolean).length, Math.max(0, n - 5));
    }
  });
  test("honey shines: every honeyed bun has its white gleam, a baked one none", () => {
    assert.equal(count(tray(Array(40).fill("H")), "W"), 40);
    assert.equal(count(tray(Array(40).fill("M")), "W"), 0);
  });
  test("the shapes on the guests' tray are one sheep and one chicken and nothing else: no knife, scissors or sabre", () => {
    const g = SERVED.shapes.tray;
    assert.deepEqual([find(g, SHEEP), find(g, CHICKEN), find(g, BUN.H)], [1, 1, 10]);
    // with those taken off, nothing baked is left on it
    const own = (pic) => count(pic, "Y") + count(pic, "y") + count(pic, "W") + count(pic, "m") + count(pic, "P") + count(pic, "M");
    const baked = ["Y", "y", "W", "m", "P", "M"].reduce((n, ch) => n + count(g, ch), 0);
    assert.equal(baked, own(SHEEP) + own(CHICKEN) + 10 * own(BUN.H));
    for (const name of [...Object.keys(STATES), ...Object.keys(SERVED)]) if (name !== "shapes") {
      const s = STATES[name] || SERVED[name];
      if (s.tray) assert.equal(find(s.tray, SHEEP) + find(s.tray, CHICKEN), 0, name);
    }
  });
  test("what is held: the bun, whole and bitten, the glass, the brush, two wrapped presents, a vase, a pot, the cloth; no drink, no blade", () => {
    assert.deepEqual(HELD_NAMES, ["bun", "bite", "glass", "brush", "redGift", "tealGift", "vase", "pot", "cloth"]);
  });
  test("the oven: empty before the tray goes in, dough in it after; the shelf: plates, then the vase and the pot", () => {
    assert.deepEqual(COOKER.map((g) => count(g, "D") > 0), [false, false, false, true, true]);
    assert.equal(new Set([1, 3, 7, 15].map((m) => SHELF[m].join())).size, 4);
    assert.equal(count(SHELF[1], "Z") < count(SHELF[7], "Z"), true, "the red pot");
  });
});

describe("mladenci-rs: the people and the art", () => {
  test("a wife, a husband, a godmother and a godfather, a boy and a girl, each told apart", () => {
    assert.deepEqual(Object.keys(GROWN), ["wife", "husband", "kuma", "kum"]);
    assert.deepEqual(Object.keys(CHILD), ["boy", "girl"]);
    const pals = [...Object.keys(GROWN), ...Object.keys(CHILD)].map((k) => `${ART[k].pal.H} ${ART[k].pal.T}`);
    assert.equal(new Set(pals).size, 6);
    for (const k of Object.keys(GROWN)) assert.equal(GROWN[k].length, 15, k);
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
