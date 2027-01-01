// Pesah: the window on the calendar (the Seder day before, eight days from
// 15 Nisan), the scene each part and phase plays, what the date remembers,
// the weather's touches and the rules of the pictures.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("pesah-ro"), I = S.internals;
const { sceneOf, pickScene, walkOf, sheetsOn, eightAt, weatherOf, layoutOf, SEATS, BFAST, STACK, BASKET, SILLSTACKS, PLATE, figure, sheetOf, WHO, POSES } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.part, b.dayIndex]; };
const addDays = (y, m, d, n) => { const t = new Date(Date.UTC(y, m - 1, d + n)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };
const ctx = (part, phase, o = {}) => ({ part, phase, dayIndex: 0, rising: phase === "dawn" || phase === "morning", lastPhase: "night", family: "clear", condition: "sunny", band: "mild", temperature: 14, ...o });
const day = (d, phase, o) => ctx("day", phase, { dayIndex: d - 1, ...o });

describe("Pesah on the calendar", () => {
  test("the research's first days, the eve before and the eighth day, 2027 to 2031", () => {
    for (const [y, m, d] of [[2027, 4, 22], [2028, 4, 11], [2029, 3, 31], [2030, 4, 18], [2031, 4, 8]]) {
      assert.deepEqual(beat(y, m, d), ["day", 0], `${y}`);
      assert.deepEqual(beat(...addDays(y, m, d, -1)), ["lead", 0], `${y} eve`);
      assert.equal(beat(...addDays(y, m, d, -2)), null);
      assert.deepEqual(beat(...addDays(y, m, d, 7)), ["day", 7], `${y} last`);
      assert.equal(beat(...addDays(y, m, d, 8)), null);
    }
  });
  test("the card's fields", () => {
    assert.equal(S.name, "Pesah");
    assert.deepEqual(S.aka, ["Paștele evreiesc", "Pesach"]);
    assert.deepEqual(S.cultures, ["romania"]);
    assert.deepEqual(S.region, ["București", "Transilvania", "Moldova", "Oltenia"]);
  });
});

describe("Pesah: which scene when", () => {
  test("the Seder day", () => {
    const got = ["night:true", "dawn", "morning", "afternoon", "dusk", "night"].map((p) => sceneOf(ctx("lead", p.split(":")[0], p.endsWith("true") ? { rising: true } : p === "night" ? { rising: false } : {})));
    assert.deepEqual(got, [["quiet"], ["quiet"], ["clear"], ["set"], ["arrive"], ["seder"]]);
  });
  test("no night coming: dusk plays arrive, then seder", () => {
    const list = sceneOf(ctx("lead", "dusk", { lastPhase: "dusk" }));
    assert.deepEqual(list, ["arrive", "seder"]);
    assert.deepEqual([0, 1, 2].map((n) => pickScene(list, n, false)), ["arrive", "seder", "seder"]);
  });
  test("days 1 and 8, day 2, the quiet days", () => {
    for (const d of [1, 8]) {
      assert.deepEqual(sceneOf(day(d, "morning")), ["breakfast"]);
      assert.deepEqual(sceneOf(day(d, "afternoon")), ["parcel", "bench"]);
      assert.deepEqual(sceneOf(day(d, "dusk")), ["breakfast"]);
    }
    assert.deepEqual(sceneOf(day(2, "afternoon")), ["bench"]);
    for (let d = 3; d <= 7; d++) {
      assert.deepEqual(sceneOf(day(d, "morning")), ["breakfast", "sill"]);
      assert.deepEqual(sceneOf(day(d, "afternoon")), ["sill"]);
      assert.deepEqual(sceneOf(day(d, "dusk")), ["sill"]);
    }
    for (let d = 1; d <= 8; d++) {
      assert.deepEqual(sceneOf(day(d, "night", { rising: false })), ["quiet"]);
      assert.deepEqual(sceneOf(day(d, "dawn")), ["quiet"]);
    }
    assert.deepEqual(["parcel", "bench", "parcel"], [0, 1, 2].map((n) => pickScene(["parcel", "bench"], n, false)));
    assert.deepEqual(["breakfast", "sill"], [false, true].map((seen) => pickScene(["breakfast", "sill"], 0, seen)));
  });
  test("the walk along the bottom", () => {
    assert.equal(walkOf(ctx("lead", "dusk")), "family");
    assert.equal(walkOf(ctx("lead", "night", { rising: false })), "family");
    assert.equal(walkOf(ctx("lead", "afternoon")), "sparrow");
    assert.equal(walkOf(day(1, "afternoon")), "parcel");
    assert.equal(walkOf(day(8, "dusk")), "parcel");
    assert.equal(walkOf(day(2, "morning")), "children");
    assert.equal(walkOf(day(4, "morning")), "sparrow");
    assert.equal(walkOf(day(1, "night", { rising: false })), "sparrow");
  });
  test("one sheet lower each day, two on day 8; eight at breakfast on day 2", () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8].map((d) => sheetsOn(day(d, "afternoon"))), [9, 8, 7, 6, 5, 4, 3, 2]);
    assert.equal(sheetsOn(ctx("lead", "dawn")), 0, "no bread on the sill on the Seder day");
    assert.deepEqual([1, 2, 3].map((d) => eightAt(day(d, "morning"))), [false, true, false]);
    assert.equal(Object.keys(BFAST.full.seats).length, 8);
    assert.equal(Object.keys(SEATS.full.seats).length, 8);
    assert.equal(Object.keys(SEATS.half.seats).length, 4);
    assert.equal(Object.keys(SEATS.end.seats).length, 2);
  });
  test("the room by the card's width", () => {
    assert.deepEqual([360, 230, 180, 100].map(layoutOf), ["full", "half", "end", null]);
  });
});

describe("Pesah: weather and pictures", () => {
  test("hoods in rain and storm, snow and frost coats, hot from 25 degrees", () => {
    const w = (o) => weatherOf(ctx("lead", "dusk", o));
    assert.equal(w({ family: "rain" }).wear, "h");
    assert.equal(w({ family: "storm" }).wear, "h");
    assert.equal(w({ family: "exceptional" }).storm, true);
    assert.equal(w({ family: "snow" }).wear, "s");
    assert.equal(w({ band: "freezing" }).wear, "c");
    assert.equal(w({ temperature: 25 }).hot, true);
    assert.equal(w({ temperature: 24 }).hot, false);
    assert.equal(w({}).wear, "");
  });
  test("every figure in every pose has a sheet of one size; two eyes seen from the front", () => {
    for (const name of Object.keys(WHO)) for (const wear of ["", "c", "s", "h"]) {
      const frames = sheetOf(name, wear);
      assert.equal(frames.length, POSES.length);
      assert.ok(frames.every((f) => f.length === 28 && f.every((r) => r.length === 23)), `${name}${wear}`);
    }
    for (const name of Object.keys(WHO)) assert.ok(figure(name, "sit").some((r) => /sksssks|kssss*k/.test(r.replace(/[^sk]/g, "."))), name);
  });
  test("one face for everybody: one muted pixel of a mouth in every pose", () => {
    for (const name of Object.keys(WHO)) for (const wear of ["", "c", "s", "h"]) for (const pose of POSES)
      assert.equal(figure(name, pose, wear).join("").split("M").length - 1, pose === "laugh" ? 4 : 1, `${name}${wear} ${pose}`);
  });
  test("the mouth is painted in its own colour and stays off the face's edge and the jaw", () => {
    for (const name of Object.keys(WHO)) for (const pose of POSES) {
      assert.ok(sheetOf(name, "")[I.P[pose]].join("").includes("M"), `${name} ${pose}`);
      if (pose === "laugh") continue;
      const g = figure(name, pose), y = g.findIndex((r) => r.includes("M")), x = g[y].indexOf("M");
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1]]) assert.equal(g[y + dy][x + dx], "s", `${name} ${pose}`);
    }
  });
  test("no hat in snow or frost carries snow, and none is blue or white", () => {
    for (const name of Object.keys(WHO)) {
      const head = (wear) => figure(name, "stand", wear).slice(0, 8).join("");
      assert.equal(head("s"), head("c"), name);
      if (WHO[name].dress) assert.ok(!["u", "v", "g", "n", "w"].includes(WHO[name].col.R), name);
    }
  });
  test("one root on the plain plate; nothing risen but the loaf that leaves", () => {
    // root and leaves are one unbroken piece in every row: one root, nothing beside it
    assert.ok(PLATE.every((r) => (r.match(/[peh]+/g) || []).length <= 1));
    assert.equal(BASKET.length, 3);
    assert.ok(!BASKET[1].join("").includes("lll") && !BASKET[2].join("").includes("lll"), "the later baskets hold no loaf");
    assert.equal(STACK.length, 2);
    assert.equal(SILLSTACKS.length, 10);
    assert.ok(SILLSTACKS.every((s) => s.length === 18));
  });
});
