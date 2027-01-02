// Jueves de Corpus (Día de las Mulas): the Thursday sixty days after Easter, which scene plays when, the
// weather's choices, how the shelves empty, and the rules of the mules' pictures.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "jueves-de-corpus-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 21, phase: "morning", rising: true, ...o });

describe("the calendar", () => {
  test("2027 to 2031: the Thursday sixty days after Easter, one day alone", () => {
    for (const [y, m, d] of [[2027, 5, 27], [2028, 6, 15], [2029, 5, 31], [2030, 6, 20], [2031, 6, 12]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(new Date(y, m - 1, d).getDay(), 4);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("the fields of the show", () => {
    assert.equal(S.name, "Jueves de Corpus (Día de las Mulas)");
    assert.deepEqual(S.aka, ["Día de las Mulas", "Día de las Mulitas"]);
    assert.deepEqual([S.since, S.version, S.cultures, S.region], ["0.3.7", undefined, ["mexico"], ["nationwide"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  const turns = (o, n = 7) => Array.from({ length: n }, (_, i) => I.nthScene(ctx(o), i));
  test("each part of the day plays its own scenes", () => {
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", rising: true })), ["shelf-night"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "dawn" })), ["set-up"]);
    assert.deepEqual(turns({}, 4), ["stall", "plait", "stall", "plait"]);
    assert.deepEqual(turns({ phase: "afternoon", rising: false }), ["gift", "stall", "plait", "lapel", "stall", "plait", "lapel"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "dusk", rising: false })), ["pack"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", rising: false })), ["shelf-night"]);
    assert.equal(I.planOf(ctx({ phase: "night", rising: true })).cell, "small");
    assert.equal(I.planOf(ctx({ phase: "night", rising: false })).cell, "night");
  });
  test("the weather rows: hoods, shawls, the roof", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).wear, p({}).roof], ["", 0]);
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).wear, p({ family: "rain", condition: "rainy" }).roof], ["w", 1]);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(p({ condition: "windy" }).roof, 2);
    assert.deepEqual([p({ temperature: 3, band: "cold" }).cold, p({ temperature: 3, band: "cold" }).wear], [true, "c"]);
    assert.equal(p({ family: "snow", condition: "snowy", temperature: -3, band: "freezing" }).roof, 3);
    assert.equal(p({ temperature: 28 }).hot, true);
    assert.equal(p({ temperature: 27 }).hot, false);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("the shelves: nine places in three sizes; at most four empty; the smallest size stays", () => {
    const wide = Object.values(I.SLOTS.wide);
    assert.deepEqual(["L", "M", "S"].map((s) => wide.filter((k) => k[2] === s).length), [2, 3, 4]);
    assert.equal(I.AFTERNOON_GONE.length, 2); // seven at the start of the afternoon
    let gone = [...I.AFTERNOON_GONE];
    for (const size of ["L", "M", "L", "M", "S", "S"]) { const k = I.takeable(gone, false, size); if (k != null) gone.push(k); }
    assert.equal(gone.length, 4); // never fewer than five
    assert.ok(wide.some((k, i) => k[2] === "S" && !gone.includes(+Object.keys(I.SLOTS.wide)[i])));
    assert.equal(I.takeable([5, 6, 7], false, "S"), null);
    assert.equal(I.plaitSlot([1, 6], false), 6); // a plaited one fills an empty place
    assert.equal(I.plaitSlot([], false), null);
    assert.equal(I.plaitSlot([1, 6, 3], false, "M"), 3); // of the size that was begun
    assert.equal(I.plaitSlot([1, 6], false, "M"), null);
    assert.deepEqual([I.nextSize([], false, true), I.nextSize([], false, false), I.nextSize([8], false, false), I.nextSize([1, 4], false, false)], ["S", "M", "S", "M"]);
  });
  test("what is sold stood there before: another size when the one asked for is gone, nothing when nothing may go", () => {
    assert.equal(I.sizeFor([6, 3], false, "L"), "L");
    assert.equal(I.sizeFor([0, 1], false, "L"), "M");
    assert.equal(I.sizeFor([6], true, "L"), "L");
    assert.equal(I.sizeFor([6, 0], true, "M"), null);
    assert.equal(I.sizeFor([1, 2, 3, 4], false, "M"), null);
  });
  test("the stall: the table and two raised shelves, from a cat's size down to the smallest on top; four poles under the roof", () => {
    const at = {};
    for (const [, v, size] of Object.values(I.SLOTS.wide)) at[size] = v;
    assert.ok(at.L < at.M && at.M < at.S);
    for (const k of ["wide", "narrow"]) {
      const L = I.STALL[k], row = (art) => I.ART[art].frames[I.ART[art].frames.length > 1 ? 2 : 0], h = L.roof + 6, pix = (rows, sx, v) => rows[h - 1 - v][sx + 2];
      const front = row(k === "wide" ? "stall" : "stallN"), back = row(k === "wide" ? "back" : "backN");
      for (const sx of [0, L.table]) for (const v of [1, 20, L.roof - 3]) assert.notEqual(pix(front, sx, v), ".", `${k} front pole ${sx} ${v}`);
      for (const sx of [4, L.table - 4]) { assert.notEqual(pix(back, sx, L.roof - 2), "."); assert.notEqual(pix(front, sx, L.roof + 1), ".", "the roof lies on it"); }
      assert.ok(L.home > 0 && L.home < L.table && L.buyer <= L.table + 4, "she and the buyer are at the table");
    }
  });
  test("ages: the girl is clearly smaller than the grown-ups", () => {
    const height = (rows) => rows.length - rows.findIndex((r) => /[^.]/.test(r));
    const h = (who) => height(I.ART[who].frames[I.JCF[who].stand]);
    assert.ok(h("girl") + 4 <= h("holder"), `${h("girl")} ${h("holder")}`);
    assert.ok(h("girl") + 4 <= h("man"));
  });
  test("a mule: two upright ears, four legs, two crates with coloured dots", () => {
    for (const rows of [I.MULE_L, I.MULE_M, I.MULE_S]) {
      assert.ok((rows[0].match(/H/g) || []).length === 2, "two ears");
      assert.equal(rows[rows.length - 1].replace(/\./g, "").length, 4);
      assert.ok(/[ryOGp]/.test(rows.join("")));
    }
    assert.ok(I.MULE_L.length > I.MULE_M.length && I.MULE_M.length > I.MULE_S.length);
  });
  test("the smallest mule is one picture: no other one for the lapel, and the finished one from the lap is as big", () => {
    assert.deepEqual(Object.keys(I.ART).filter((k) => /^(mule|pin)/.test(k)).sort(), ["muleL", "muleM", "muleS"]);
    assert.ok(I.MULE_S[0].length <= 7 && I.MULE_S.length <= 6);
    const last = I.ART.halfS.frames[3];
    assert.deepEqual([last.length, last[0].length], [I.MULE_S.length, I.MULE_S[0].length]);
    assert.deepEqual(last.slice(0, 2), I.MULE_S.slice(0, 2)); // the same two ears
  });
  test("every face is free: eyes and mouth in every pose, no sleeve, strap or shawl over the chin", () => {
    for (const [who, list] of Object.entries(I.JC_POSES)) for (const v of ["", "w", "c"]) Object.entries(list).forEach(([name, p], i) => {
      const rows = I.ART[who + v].frames[i], y = rows.findIndex((r) => r.includes("m")), at = `${who}${v} ${name}`;
      assert.ok(y > 0, `${at}: a mouth`);
      const x = rows[y].indexOf("m");
      assert.equal(rows.slice(y - 4, y).join("").replace(p.shut ? /[^e]/g : /[^k]/g, "").length, 2, `${at}: two eyes`);
      assert.ok(/^[sSmP]{2}/.test(rows[y + 1].slice(x - 1)), `${at}: a chin under it, ${rows[y + 1]}`);
    });
    const tray = I.ART.tray.frames[0]; // its top row is 15 px above the ground; her chin is at 17
    assert.ok(tray.length + 6 <= 17);
  });
  test("in the jacket: two separate upright ears with dark between and beside them, below her chin", () => {
    for (const name of ["inside", "hug1", "hug2", "clutch1", "clutch2"]) {
      const rows = I.ART.girlw.frames[I.JCF.girl[name]], ears = rows.filter((r) => /63636/.test(r));
      assert.ok(ears.length >= 2, name);
      assert.ok(rows.findIndex((r) => /63636/.test(r)) > rows.findIndex((r) => r.includes("m")) + 1, `${name}: under the chin`);
      assert.ok(rows.some((r) => /ssS?s/.test(r.slice(0, 30)) && /c/.test(r)), `${name}: her hands on it`);
    }
  });
  test("the fog thins out at every edge", () => {
    const rows = I.ART.fog.frames[0], col = (x) => rows.map((r) => r[x]).join("");
    for (const edge of [rows[0], rows[rows.length - 1], col(0), col(rows[0].length - 1)]) assert.ok(!/[^.]/.test(edge));
  });
  test("no umbrella in the art", () => assert.ok(!Object.keys(I.ART).some((k) => /umbrella/.test(k))));
});
