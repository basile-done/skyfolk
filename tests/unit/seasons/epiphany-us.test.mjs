// Epiphany in Tarpon Springs (6 January): the dates, one scene list for each
// time of day (the dove, the dive, the docks), the scene in every weather, the
// room the water needs beside the weather strip, the ways of the cross and of
// the boys, and the sprite rules (the cross small, pale and plain).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "epiphany-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, noon: false, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Epiphany in Tarpon Springs on the calendar", () => {
  test("2027 to 2031: 6 January plays, 5 and 7 January do not", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 5), null, `${y}`);
      assert.deepEqual(beat(y, 1, 6), [ID, "day", 0]);
      assert.equal(beat(y, 1, 7), null, `${y}`);
    }
  });
  test("the facts: one day, the United States, Florida", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 1, 6]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Florida"]);
    assert.equal(S.name, "Epiphany in Tarpon Springs");
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("by the time of day: boats in the morning, the dove, the dive and the docks in that order in the afternoon, quiet otherwise", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))),
      [["night"], ["daybreak"], ["boats"], ["dove", "dive", "docks"], ["lamps"], ["lamps"]]);
  });
  test("a window of the afternoon: the dove, the dive, the docks, and the docks stay; around noon in turns", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.stateOf(ctx(), n).scene), ["dove", "dive", "docks", "docks", "docks"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.stateOf(ctx({ noon: true }), n).scene), ["dove", "dive", "dove", "dive"]);
  });
  test("from solar noon the dove, then the dive, also in a polar night", () => {
    for (const phase of ["afternoon", "night"]) assert.deepEqual(I.sceneOf(ctx({ phase, noon: true })), ["dove", "dive"]);
    assert.deepEqual([0, 1, 2].map((n) => I.stateOf(ctx({ noon: true }), n).scene), ["dove", "dive", "dove"]);
  });
  test("every scene has its sequence, for every condition and band", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) for (const [phase, rising] of CELLS) for (let n = 0; n < 3; n++) {
      const P = I.stateOf(ctx({ family, condition, band, phase, rising }), n);
      assert.equal(typeof I.SCENES[P.scene].play, "function", `${family} ${band} ${phase} ${n}`);
    }
  });
  test("weather: pale water in fog, dark water from dusk, snow on the boats, rougher water in wind and storm", () => {
    assert.equal(I.stateOf(ctx({ family: "fog", condition: "fog" })).water, "waterFog");
    assert.equal(I.stateOf(ctx({ phase: "dusk" })).water, "waterNight");
    assert.equal(I.stateOf(ctx({ phase: "night", family: "fog", condition: "fog" })).water, "waterNight", "no pale band under a dark sky");
    assert.equal(I.stateOf(ctx()).water, "water");
    assert.equal(I.stateOf(ctx({ family: "snow", condition: "snowy" })).snow, true);
    assert.equal(I.stateOf(ctx({ family: "partly", condition: "windy" })).rough, true);
    assert.equal(I.stateOf(ctx({ family: "storm", condition: "lightning" })).storm, true);
  });
  test("the water lies at the bottom, above a low weather strip, or not at all", () => {
    assert.deepEqual(I.frameOfScreen(800, null), { lift: 0, top: 4 });
    assert.deepEqual(I.frameOfScreen(800, { top: 60, bottom: 120 }), { lift: 0, top: 124 });
    assert.deepEqual(I.frameOfScreen(800, { top: 700, bottom: 780 }), { lift: 102, top: 58 });
    assert.equal(I.frameOfScreen(220, { top: 100, bottom: 160 }), null);
  });
  test("every scene says how much height it needs, and every list of scenes has one for the least room there is", () => {
    // sprites are drawn at 2 px a pixel, with an outline of one all round
    const h = (k) => (I.ART[k].frames[0].length + (I.ART[k].ring === false ? 0 : 2)) * 2, water = h("waterFront") - 1, deck = water + 20;
    const least = {
      boats: Math.max(water - 6 + h("sponge"), deck - 2 + h("folk0") + 16), // the umbrella's top
      dove: deck + 30 + h("dove") + 20, // from her hands, and a climb that can be seen
      dive: Math.max(water + 60 + h("cross"), water + 8 + 40 + h("boy0")),
      docks: deck - 2 + h("lamp"), daybreak: water - 6 + h("sponge"), lamps: deck - 2 + h("lamp"), night: deck - 2 + h("lamp"),
    };
    assert.deepEqual(Object.keys(least).sort(), Object.keys(I.SCENES).sort());
    for (const [k, px] of Object.entries(least)) assert.ok(I.SCENES[k].needs >= px, `${k} needs ${px} px, says ${I.SCENES[k].needs}`);
    for (const [phase, rising] of CELLS) for (const noon of [false, true]) {
      const list = I.sceneOf(ctx({ phase, rising, noon }));
      assert.ok(list.some((s) => I.SCENES[s].needs <= (noon ? 108 : I.NEED_H)), `${list}`);
    }
    // the room frameOfScreen grants is never less than NEED_H
    for (let b = 60; b < 800; b++) for (const strip of [{ top: b - 36, bottom: b }, { top: b, bottom: b + 36.5 }]) {
      const F = I.frameOfScreen(800, strip);
      if (F) assert.ok(800 - F.lift - F.top >= I.NEED_H, `${JSON.stringify(strip)}: ${JSON.stringify(F)}`);
    }
  });
});

describe("the dive", () => {
  test("the cross comes down on a low arc from the side, falling faster and faster, to under the waves", () => {
    const at = Array.from({ length: 25 }, (_, i) => I.crossAt(i / 24, 108)), top = at.findIndex((p) => p.up === Math.max(...at.map((q) => q.up)));
    assert.ok(at[0].x > 20 && at[24].x === 0, "a little from the side to the place where it goes in");
    assert.equal(top, 0, "already falling when it is first seen");
    for (const p of at) for (const b of I.BOYS_AT) assert.ok(Math.abs(b.x - p.x) > 60, `clear of every boy: ${p.x} and ${b.x}`);
    assert.ok(at[24].up <= -26, "under the front waves, not left on them");
    const falls = at.slice(top + 1).map((p, i) => at[top + i].up - p.up);
    for (let i = 1; i < falls.length; i++) assert.ok(falls[i] > falls[i - 1] && falls[i] < falls[i - 1] + 2, `an even fall: ${falls.map((v) => v.toFixed(1))}`);
  });
  test("every boy leaps towards the place where the cross went in, and none lands on another", () => {
    assert.equal(I.BOYS_AT.length, 6);
    for (const b of I.BOYS_AT) {
      assert.ok(Math.sign(b.x) === Math.sign(b.to) && Math.abs(b.to) < Math.abs(b.x) - 40, `from ${b.x} to ${b.to}`);
      assert.ok(Math.abs(b.to) > 20, "the place itself stays free");
    }
    const xs = I.BOYS_AT.map((b) => b.to).sort((a, b) => a - b);
    for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 20, `${xs}`);
  });
});

describe("the sprites", () => {
  test("the boys come up side by side: three heads on one side, two and the finder on the other", () => {
    const own = I.BOYS_AT.filter((b) => b.side === Math.sign(I.FINDER_X)).length, right = I.HEADS_X.filter((x) => Math.sign(x) === Math.sign(I.FINDER_X)).length;
    assert.deepEqual([right, I.HEADS_X.length - right], [own - 1, 3]);
    const all = [...I.HEADS_X.map((x) => [x, 28]), [I.FINDER_X, 36]].sort((a, b) => a[0] - b[0]);
    for (let i = 1; i < all.length; i++) assert.ok(all[i][0] - all[i - 1][0] >= (all[i][1] + all[i - 1][1]) / 2 - 2, `${all[i - 1]} and ${all[i]}`);
  });
  test("the dove bearer: her robe is one dark cloth up to the neck, no collar, no trim", () => {
    for (const rows of [0, 1, 2].map(I.bearer)) {
      const neck = rows.findIndex((r) => /RRR/.test(r.slice(3, 9)));
      assert.equal(neck, 8, "the robe begins at her neck");
      const robe = new Set(rows.slice(neck).map((r) => r.slice(3, 9)).join(""));
      for (const ch of robe) assert.ok(".Rqsjk".includes(ch), `${ch} on her robe`);
      assert.ok(rows.join("").includes("j"), "her hair shows");
    }
  });
  test("a note shows on a white card", () => {
    assert.ok(!/[nw]/.test(I.ART.note.frames[0].join("")));
  });
  test("the cross is plain: two pale bars and nothing else, in flight and in the finder's hand", () => {
    const own = [...new Set(I.crossArt().join("").replace(/[.o]/g, ""))].sort();
    assert.deepEqual(own, ["T", "t"]);
    const held = I.finderArt().join("");
    assert.ok(held.includes("T") && held.includes("t"));
    for (const [k, a] of Object.entries(I.ART)) if (!["cross", "finder"].includes(k)) for (const f of a.frames) assert.ok(!/[Tt]/.test(f.join("")) || k.startsWith("water"), `${k} has no cross`);
  });
  test("the cross stands above the finder's head", () => {
    const rows = I.finderArt(), first = (ch) => rows.findIndex((r) => r.includes(ch));
    assert.ok(first("h") - first("T") >= 8);
  });
  test("the dove's wings stand clear of its body in every frame, with a shade that holds on white", () => {
    for (const f of [0, 1, 2]) {
      const rows = I.dove(f), ys = rows.flatMap((r, y) => (/[^.]/.test(r) ? [y] : []));
      const clear = rows.filter((r, y) => (y < 8 || y > 14) && /[^.]/.test(r)).length;
      assert.ok(clear >= 3, `frame ${f}: ${clear} rows of wing above or below the body (${ys[0]}-${ys.at(-1)})`);
      assert.ok(rows.join("").split("B").length > 10, `frame ${f}: the blue-grey shade`);
    }
  });
  test("everybody has hair: a colour letter the clothes do not wipe out", () => {
    const hair = I.ART.boy0.pal.h;
    assert.ok(hair);
    for (const k of ["boy0", "boy1", "boy2", "head0", "head1", "head2", "folk0", "folk1", "folk2", "folk3"]) for (const f of I.ART[k].frames) assert.ok(f.join("").includes("h"), k);
  });
  test("snow lies on the thing: on the boat's own pixels with a shaded underside, none on the bare mast; on the dock's planks", () => {
    for (const [k, boat] of [["spongeSnow", "sponge"], ["rowSnow", "row"]]) {
      const rows = I.ART[k].frames[0], hull = I.ART[boat].frames[0];
      let n = 0;
      for (let x = 0; x < rows[0].length; x++) {
        const ys = rows.flatMap((r, y) => (r[x] !== "." ? [y] : []));
        if (!ys.length) continue;
        n++;
        for (const y of ys) assert.notEqual(hull[y - 1]?.[x - 1] ?? ".", ".", `${k}: ${x}, ${y} lies on nothing`);
        if (ys.length > 1) assert.equal(rows[ys.at(-1)][x], "B", `${k}, column ${x}: its underside`);
      }
      assert.ok(n > 25, `${k}: ${n} columns`);
    }
    const mast = I.SPONGE[8].search(/[^.]/) + 1;
    assert.ok(I.ART.spongeSnow.frames[0].every((r) => r[mast] === "."), "the mast stays bare");
    const dock = I.ART.dockSnow.frames[0];
    for (let x = 0; x < 16; x++) { const col = dock.map((r) => r[x]).join("").replace(/\.+$/, ""); assert.match(col, /^BW+B$/, `column ${x}: an edge, snow, its underside, no gap`); }
  });
  test("three wing beats of the dove, three states of the bearer, five of a boy", () => {
    assert.equal(I.ART.dove.frames.length, 3);
    assert.equal(I.ART.bearer.frames.length, 3);
    assert.equal(I.BOYS.length, 5);
    assert.equal(new Set(I.BOYS.map((f) => f.join())).size, 5);
  });
});
