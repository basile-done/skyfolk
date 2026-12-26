// L'omelette géante de Bessières: its dates 2027 to 2031, its facts, one
// scene for each time of day, what the date remembers (nothing runs
// backwards), the weather and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "omelette-de-bessieres-fr";
const S = T.season(ID);
const I = S.internals;
const DATES = { 2027: [3, 29], 2028: [4, 17], 2029: [4, 2], 2030: [4, 22], 2031: [4, 14] };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (i, extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", phase: CELLS[i][0], rising: CELLS[i][1], ...extra });

describe("the calendar", () => {
  test("Easter Monday 2027 to 2031 only", () => {
    for (const [y, [m, d]] of Object.entries(DATES)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part]; };
      assert.deepEqual([at(-1), at(0), at(1)], [null, [ID, "day"], null], y);
      assert.equal(new Date(+y, m - 1, d).getDay(), 1, `${y}: a Monday`);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.date.how, ["westernEaster", 1, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Occitanie"]);
    assert.equal(S.since, "0.3.4");
  });
});

describe("the story", () => {
  test("one scene for each time of day", () => {
    assert.deepEqual(CELLS.map((_, i) => I.plan(ctx(i)).scene), ["ready", "setup", "cook", "serve", "empty", "rest"]);
    for (const k of I.SCENE_OF) assert.equal(typeof I.SCENES[k], "function", k);
  });
  test("the pan, the fire, the table and the shells from hour to hour", () => {
    const P = CELLS.map((_, i) => I.plan(ctx(i)));
    assert.deepEqual(P.map((p) => p.fire), ["laid", "embers", "embers", "embers", "dying", "ash"]);
    assert.deepEqual(P.map((p) => p.fill), [0, 0, 0, 3, 0, 0]);
    assert.deepEqual(P.map((p) => p.heap), [0, 0, 0, 3, 3, 3]);
    assert.deepEqual(P.map((p) => p.table), [1, 2, 3, 9, 7, 5]);
  });
  test("what was seen stays", () => {
    assert.equal(I.plan(ctx(0), { crate: true }).table, 6);
    assert.equal(I.plan(ctx(4), { stacked: true }).table, 5);
    assert.equal(I.plan(ctx(1), { bowls: true }).table, 3);
    assert.equal(I.plan(ctx(2), { served: true }).table, 10, "a later morning opens with the plates still on the table");
    assert.deepEqual([I.plan(ctx(2), { poured: true, heap: 2 }).fill, I.plan(ctx(2), { poured: true, heap: 2 }).heap], [2, 2]);
    assert.equal(I.plan(ctx(2), { poured: true, level: 1 }).fill, 3);
    assert.equal(I.plan(ctx(3), { level: 3 }).fill, 5);
    assert.equal(I.plan(ctx(3), { level: 9 }).fill, 5);
  });
  test("no weather cancels the custom", () => {
    for (const family of ["rain", "storm", "snow", "fog", "exceptional"]) assert.equal(I.plan(ctx(2, { family })).scene, "cook", family);
    assert.ok(I.plan(ctx(2, { condition: "windy", family: "partly" })).wind > I.plan(ctx(2)).wind, "wind leans the steam");
    assert.ok(I.plan(ctx(2, { family: "storm", condition: "lightning-rainy" })).wind > I.plan(ctx(2, { condition: "windy", family: "partly" })).wind);
    for (const band of ["cool", "cold", "freezing"]) assert.equal(I.plan(ctx(2, { band })).thick, true, band);
    assert.equal(I.plan(ctx(2, { family: "fog", condition: "fog" })).thick, true, "fog");
    assert.equal(I.plan(ctx(2)).thick, false);
  });
});

describe("the sprites", () => {
  const xs = (rows, re) => rows.flatMap((r) => [...r].map((c, x) => (re.test(c) ? x : -1)).filter((x) => x >= 0));
  test("embers only on lit frames, well away from the cook's spot, never beyond the pan", () => {
    assert.deepEqual(I.STAND.map((f) => /[EF]/.test(f.join(""))), [false, true, true, false]);
    for (const f of I.STAND) for (const x of xs(f, /[EF]/)) {
      assert.ok(x * 2 - (I.SPOT_A + 14) >= 28, `ember at ${x * 2}`);
      assert.ok(I.SPOT_B - 14 - (x * 2 + 2) >= 28, `ember at ${x * 2}`);
      assert.ok(x * 2 >= 34 && x * 2 <= 138, "under the pan");
    }
  });
  test("every ember pixel is hidden by the pan's silhouette, none below its foot", () => {
    const sh = I.STAND[0].length * 2, h = I.PAN_H;
    for (const pan of I.PAN) {
      // the painted pan: one ring pixel round the art, 2 px a pixel, its foot PAN_FOOT above the box's
      const at = (x, y) => (pan[y] && pan[y][x] && pan[y][x] !== "." ? 1 : 0);
      const solid = (c, k) => at(c - 1, k - 1) || at(c - 2, k - 1) || at(c, k - 1) || at(c - 1, k - 2) || at(c - 1, k);
      const top = h - I.PAN_FOOT - (pan.length + 2) * 2;
      I.STAND.forEach((f, i) => f.forEach((r, y) => [...r].forEach((ch, x) => {
        if (!/[EF]/.test(ch)) return;
        const c = (x * 2 - I.PAN_AT) / 2, k = (h - sh + y * 2 - top) / 2;
        assert.ok(Number.isInteger(c) && Number.isInteger(k) && solid(c, k), `ember ${x},${y} of fire frame ${i} shows beyond the pan`);
      })));
    }
  });
  test("the cook's tall white hat; the volunteers bare-headed in yellow and white", () => {
    const cook = I.PEOPLE.cook[I.F.stand], vol = I.PEOPLE.volunteer[I.F.stand];
    assert.equal(cook.length - vol.length, 6, "the hat adds six rows");
    for (const r of cook.slice(0, 6)) assert.match(r, /^[.nw]+$/);
    assert.match(vol.join(""), /y/);
    assert.match(vol.join(""), /n/);
  });
  test("a later morning's table keeps the bowl the eggs go into, beside the plates", () => {
    const bowl = (f) => I.TABLE[f].slice(2, 5).map((r) => r.slice(9, 17)).join("/");
    for (const f of [8, 10]) {
      assert.equal(bowl(f), bowl(3));
      assert.match(I.TABLE[f].join(""), /N/, "plates of omelette");
    }
  });
  test("the table a tray fills: one plate with room for more, then three", () => {
    const yolk = (f) => (I.TABLE[f] ? I.TABLE[f].join("").split("Y").length - 1 : -1);
    const omelette = (f) => I.TABLE[f].join("").split("N").length - 1;
    assert.equal(I.plan(ctx(3)).table, 9);
    assert.equal(omelette(4), 3 * omelette(9));
    assert.ok(yolk(4) > yolk(9) && omelette(8) > omelette(10));
  });
  test("the steam: upright, leaning and blown flat, thin and thick, each a different picture, all of it pale", () => {
    assert.equal(I.STEAM.length, 6);
    assert.equal(new Set(I.STEAM.map((f) => f.join("/"))).size, 6);
    const reach = (f) => Math.max(...f.map((r) => r.lastIndexOf("Q")));
    assert.ok(reach(I.STEAM[0]) < reach(I.STEAM[1]) && reach(I.STEAM[1]) < reach(I.STEAM[2]), "leans further with the wind");
    for (let k = 0; k < 3; k++) assert.ok(I.STEAM[k + 3].join("").replace(/\./g, "").length > I.STEAM[k].join("").replace(/\./g, "").length * 1.3, "thicker");
    for (const f of I.STEAM) assert.match(f.join(""), /^[.Qq]+$/);
  });
  test("each pan filling and each heap stage is a different picture", () => {
    assert.equal(new Set(I.PAN.map((f) => f.join("/"))).size, 10);
    // a later bowl: a pale patch of raw egg on each golden filling
    for (let f = 2; f <= 5; f++) assert.ok(I.PAN[I.RAW + f].join("").split("Y").length > I.PAN[f].join("").split("Y").length + 20, `raw patch on ${f}`);
    assert.equal(new Set(I.HEAP.map((f) => f.join("/"))).size, 7, "the empty heap has no snow");
  });
});
