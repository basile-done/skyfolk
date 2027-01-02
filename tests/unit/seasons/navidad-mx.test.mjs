// Navidad: 24 and 25 December; which scene plays in which time of day, the
// manger and the presents, the weather's choices, the cast and its sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "navidad-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 12, phase: "night", rising: false, lastPhase: "night", ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })));

describe("Navidad on the calendar", () => {
  test("2027 to 2031: the eve and the day, and no day more", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 23), null);
      assert.deepEqual(beat(y, 12, 24), [ID, "day", 0]);
      assert.deepEqual(beat(y, 12, 25), [ID, "day", 1]);
      assert.equal(beat(y, 12, 26), null);
    }
  });
  test("nationwide, Mexico, no lead and no afterglow, the other name", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.region, S.cultures, S.since, S.aka], [["nationwide"], ["mexico"], "0.3.7", ["Nochebuena"]]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    assert.deepEqual(scenes(0), [["empty-manger"], ["empty-manger"], ["cooking"], ["cooking", "set-table"], ["set-table"], ["arrullo", "dinner"]]);
    assert.deepEqual(scenes(1), [["presents", "room-night"], ["room-night"], ["slow-morning"], ["leftovers", "slow-morning"], ["leftovers"], ["room-night"]]);
    for (const list of [...scenes(0), ...scenes(1)]) for (const s of list) assert.equal(typeof I.SCENES[s], "function", s);
  });
  test("the heart opens the night; the presents open the small hours once", () => {
    assert.deepEqual([0, 1, 2].map((k) => I.pickScene(ctx(), k)), ["arrullo", "dinner", "arrullo"]);
    assert.deepEqual([0, 1, 2].map((k) => I.pickScene(ctx({ dayIndex: 1, rising: true }), k)), ["presents", "room-night", "room-night"]);
  });
  test("where no night comes, the lullaby and the table in turn in the last light", () => {
    const c = ctx({ phase: "dusk", lastPhase: "dusk" });
    assert.deepEqual([0, 1, 2].map((k) => I.pickScene(c, k)), ["arrullo", "set-table", "arrullo"]);
    assert.deepEqual(I.sceneOf(ctx({ dayIndex: 1, phase: "dusk", lastPhase: "dusk" })), ["leftovers"]);
  });
  test("the manger is empty on the 24th until it has been laid, filled on the 25th", () => {
    for (const scene of ["empty-manger", "cooking", "arrullo"]) assert.equal(I.filled(scene, 0, true), false, scene);
    assert.equal(I.filled("empty-manger", 0, false), false);
    for (const scene of ["dinner", "set-table"]) assert.deepEqual([I.filled(scene, 0, false), I.filled(scene, 0, true)], [false, true], scene);
    for (const scene of Object.keys(I.SCENES)) assert.equal(I.filled(scene, 1, false), true, scene);
  });
  test("presents by the tree from dusk, opened after midnight, none left lying", () => {
    assert.equal(I.parcelsAt("empty-manger", 0, "dawn"), false);
    assert.equal(I.parcelsAt("set-table", 0, "dusk"), true);
    assert.equal(I.parcelsAt("arrullo", 0, "night"), true);
    assert.equal(I.parcelsAt("presents", 1, "night"), true);
    assert.equal(I.parcelsAt("room-night", 1, "night"), false);
  });
  test("the uncle's two pots are there from the lullaby on", () => {
    assert.deepEqual(["empty-manger", "cooking", "set-table", "arrullo", "dinner"].map((s) => I.morePots(s, 0)), [false, false, false, true, true]);
    assert.equal(I.morePots("room-night", 1), true);
  });
  test("weather: the window, a coat on who comes in, a blanket in the cold", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).coat, p({}).cold, p({}).hot], ["plain", false, false]);
    assert.equal(p({ family: "rain" }).coat, "rain");
    assert.deepEqual([p({ family: "storm" }).storm, p({ family: "storm" }).rain], [true, true]);
    assert.equal(p({ family: "snow", temperature: -3 }).coat, "snow");
    assert.deepEqual([p({ temperature: 3 }).cold, p({ temperature: 4 }).cold, p({ temperature: 26 }).hot, p({ temperature: 25 }).hot], [true, false, true, false]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "fog" }).fog, true);
  });
  test("the stage by its width: everyone, then mother and children, then the grandmother", () => {
    assert.deepEqual(Object.keys(I.placesOf(374).ring).sort(), ["aunt", "brother", "cousin", "father", "girl", "mother", "uncle"]);
    assert.deepEqual(Object.keys(I.placesOf(230).ring), ["girl", "brother", "mother"]);
    assert.deepEqual(Object.keys(I.placesOf(180).ring), []);
    for (const W of [374, 230]) {
      const xs = Object.values(I.placesOf(W).ring);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 18);
      assert.ok(xs.every((x) => x <= W - 20), `${W}`);
    }
  });
  test("laid where she holds it: the figure of the pose lies exactly over the one in the manger", () => {
    const { lean, baby: [bx, by] } = I.POSES.lay;
    for (const W of [374, 230, 150]) {
      const Q = I.placesOf(W), ahead = (I.HX + lean + bx) * 2 + I.BABY_W - I.PW;
      assert.equal(Q.lay - ahead, Q.manger, `${W}`);
    }
    assert.equal(23 - (by + I.BABY_H), I.LAID + 1, "the same height over the floor (a thing of the room has its dark line under it)");
  });
  test("the figure never covers a face, hers or a child's", () => {
    for (const [name, p] of Object.entries(I.POSES)) if (p.baby) {
      const chin = 7 + (p.nodHead || 0), [bx, by] = p.baby, head = (p.lean || 0) + 7;
      assert.ok(by > chin || bx - 1 > head - 3, `${name}: under her chin`);
      // (the nearest child's face starts 13 sprite pixels from her middle)
      if (name !== "lay") for (const W of [374, 230]) { const Q = I.placesOf(W); assert.ok(I.HX + (p.lean || 0) + bx + I.BABY_W - I.PW / 2 <= (Q.ring.girl - Q.hold) / 2 - 4, `${name} ${W}`); }
    }
  });
  test("both children's hands are on the cloth, over its edge", () => {
    for (const W of [374, 230]) {
      const Q = I.placesOf(W);
      for (const [who, kind, h, hold, touch] of [["girl", "child", 19, "offerHigh", "girlTouch"], ["brother", "small", 17, "offerLow", "boyTouch"]]) {
        const o = I.POSES[hold], left = I.HX + o.lean + o.baby[0] - I.PW / 2, right = left + I.BABY_W - 1, top = 23 - o.baby[1], low = top - I.BABY_H;
        const path = I.ARM[I.POSES[touch].f], [hx, hy] = path[path.length - 1], tip = (Q.ring.girl - Q.hold) / 2 - (I.HX + hx + 1 - I.PW / 2) - 1;
        assert.ok(tip >= left && tip <= right, `${who} ${W}: ${tip} in ${left}..${right}`);
        assert.ok(h - hy <= top && h - hy - 2 >= low, `${who}: ${h - hy} in ${low}..${top}`);
        assert.ok(I.PEOPLE[who].kind === kind);
      }
    }
  });
  test("the girl's hand lies on the white of the cloth", () => {
    const Q = I.placesOf(374), o = I.POSES.offerHigh, path = I.ARM.girlTouch, hand = (Q.ring.girl - Q.hold) / 2 - (I.HX + path[path.length - 1][0] - I.PW / 2) - 1;
    assert.ok(hand <= I.HX + o.lean + o.baby[0] + I.BABY_W - 2 - I.PW / 2, `${hand}`);
  });
  test("the uncle tells with both hands, before his own chest; she holds the fish with both, below her face", () => {
    for (const [sheet, name] of [["uncle-plain", "sitTalk"], ["uncle-plain", "sitTalk2"], ["grandma-plain", "shred"], ["grandma-plain", "shred2"]]) {
      const o = I.POSES[name], far = I.ARM[o.f], near = I.NEAR[o.near];
      assert.ok(far && near, name);
      for (const p of [far, near]) assert.ok(p[p.length - 1][1] >= 8, `${name}: below the chin`);
      if (/Talk/.test(name)) assert.ok((I.HX + far[far.length - 1][0] + 2 - I.PW / 2) * 2 <= 12, `${name}: nowhere near the next face`);
    }
    const f = I.ART["grandma-plain"].frames[I.NAMES.indexOf("shred")][I.PTOP + 8].slice(I.HX + 7, I.HX + 18);
    assert.equal(f, "ssnnnnnssn6", "hand, fish, hand, tail");
  });
  test("the small one leans over in two steps, his eyes shut and his mouth in sight", () => {
    const row = (name) => I.ART["brother-plain"].frames[I.NAMES.indexOf(name)].map((r) => r.match(/^[.]*/)[0].length);
    const first = (name) => Math.min(...row(name).map((n, i) => (n < I.PW ? i : 99)));
    assert.ok(I.POSES.sitDrowse.lean < I.POSES.sitDoze.lean && I.POSES.sitDrowse.tilt < I.POSES.sitDoze.tilt);
    for (const name of ["sitDrowse", "sitDoze"]) {
      const f = I.ART["brother-plain"].frames[I.NAMES.indexOf(name)].slice(first(name), first(name) + 9).join("");
      assert.ok(f.includes("cc") && f.includes("m") && f.includes("H") && !f.includes("k"), name);
    }
  });
  test("on the 25th a small bowl, a few tortillas and food on the plates", () => {
    for (const k of ["small", "greenSmall", "tortillasSmall"]) assert.ok(I.ART[k], k);
    assert.ok(I.ART.greenSmall.frames[0][0].length < I.ART.green.frames[0][0].length && I.ART.small.frames[0][0].length < I.ART.plate.frames[0][0].length);
  });
  test("the parcels lie low: the tree's upper half is free", () => {
    for (const W of [374, 230, 150]) { const Q = I.placesOf(W); assert.equal(Q.parcels.length, 6); assert.ok(Q.parcels.every(([, up]) => up <= (W < 216 ? 24 : 12))); }
  });
  test("the room is the same in every scene: a table with a chair for everybody, clear of the back doorway", () => {
    for (const W of [344, 374, 460, 230, 300]) {
      const Q = I.placesOf(W), seats = Object.values(Q.seats);
      assert.equal(seats.length, W >= 340 ? 7 : 3);
      for (let i = 1; i < seats.length; i++) assert.ok(seats[i] - seats[i - 1] >= 17, `${W}: ${seats}`);
      assert.ok(seats.every((x) => x > Q.l && x < Q.r) && Q.l > Q.jamb - 3 && Q.r <= W - 20, `${W}`);
      const D = { phase: "night", people: [], things: [], taken: [] }, S = Object.fromEntries(Object.keys(I.ART).map((k) => [k, { w: 20, h: 20, n: 1, url: k }]));
      const html = I.roomHtml(S, { ...D, table: { cloth: true, up: 0 } }, W);
      for (const k of ["doorway", "window", "panel", "floor", "tree", "head", "nativity", "walltable"]) assert.ok(html.includes(`data-nv="${k}"`), `${W}: ${k}`);
      assert.equal(html.split('data-nv="seat"').length - 1, seats.length);
    }
  });
  test("on a card of 146 px most of the parcels lie above the dog's back", () => {
    assert.ok(I.placesOf(146).parcels.filter(([, up]) => up >= 12).length >= 4);
  });
  test("the floor covers the snow on the card's edge", () => {
    const S = Object.fromEntries(Object.keys(I.ART).map((k) => [k, { w: 20, h: 20, n: 1, url: k }])), html = I.roomHtml(S, { phase: "night", snow: true }, 374);
    assert.match(html, /bottom:-3px;width:374px;height:13px[^>]*data-nv="floor"/);
  });
  test("nobody in the half ring stands before the window; while she lays the figure they stand close, and leave the manger free", () => {
    for (const W of [374, 230]) {
      const Q = I.placesOf(W), xs = Object.values(Q.ring);
      if (Q.sill < 46) assert.ok(xs.every((x) => x + 12 <= Q.window - 15), `${W}`);
      assert.deepEqual(Object.keys(Q.near).sort(), Object.keys(Q.ring).sort());
      assert.ok(Q.near.brother < Q.ring.girl && Q.back - 14 >= Q.manger + I.BABY_W, `${W}: the figure stays in sight`);
    }
  });
  test("the shepherds have a head with a face, a cloak and a staff", () => {
    const g = I.nativityArt(), part = (x0, x1, y0, y1) => g.slice(y0, y1 + 1).map((r) => r.slice(x0, x1 + 1)).join("");
    for (const [x0, x1, y0, y1, cloak] of [[0, 5, 9, 19, "P"], [5, 9, 15, 23, "R"], [40, 45, 9, 19, "E"]]) { const p = part(x0, x1, y0, y1); assert.ok(p.includes("k") && (p.match(/s/g) || []).length >= 4 && p.includes("t") && (p.match(new RegExp(cloak, "g")) || []).length >= 7, cloak); }
  });
  test("the open door shows the window's weather", () => {
    const clear = I.skyOf({ phase: "afternoon" });
    for (const o of [{ rain: true }, { snow: true }, { fog: true }, { cloudy: true }]) assert.notEqual(I.skyOf({ phase: "afternoon", ...o }), clear);
  });
});

describe("the sprites", () => {
  test("every sheet's frames are one size and of known colours", () => {
    for (const [name, d] of Object.entries(I.ART)) for (const f of d.frames) {
      assert.equal(f.length, d.frames[0].length, name);
      for (const r of f) { assert.equal(r.length, d.frames[0][0].length, name); for (const c of r) assert.ok(c === "." || d.pal[c] || T.TOOLKIT.PAL[c], `${name}: ${c}`); }
    }
  });
  test("the cast: the family, an aunt and a cousin; no present-bringer", () => {
    assert.deepEqual(Object.keys(I.PEOPLE), ["girl", "brother", "mother", "grandma", "father", "uncle", "aunt", "cousin"]);
    assert.ok(Object.keys(I.ART).every((k) => !/santa|stocking|chimney|sleigh|reindeer|bottle/i.test(k)));
  });
  test("the figure: no face, a round head apart from the body, the same size folded and not", () => {
    for (const f of [I.babyArt(false), I.babyArt(true)]) {
      assert.deepEqual([f.length, f[0].length], [I.BABY_H, I.BABY_W]);
      assert.ok(f.every((r) => !/[kcm]/.test(r)), "no face");
      assert.ok(f.every((r) => !/9[n]/.test(r)), "head and cloth never run together");
      assert.ok(f.slice(1, 5).every((r) => r.slice(0, 4).includes("9")) && f.every((r) => !r.slice(4).includes("9")));
    }
    assert.ok(!I.NAMES.some((n) => n.startsWith("baby")));
  });
  test("the uncle has two eyes apart from his moustache", () => {
    const f = I.ART["uncle-plain"].frames[I.NAMES.indexOf("stand")], eye = I.PTOP + 4;
    assert.equal(f[eye][I.HX + 3], "k"); assert.equal(f[eye][I.HX + 6], "k");
    assert.ok(/^s+$/.test(f[eye + 1].slice(I.HX + 3, I.HX + 7)), "skin under the eyes");
    assert.equal(f[eye + 2].slice(I.HX + 3, I.HX + 7), "HHHH");
  });
  test("laid down, the figure's head is free: no hand and no sleeve on it or under it", () => {
    const f = I.ART["grandma-plain"].frames[I.NAMES.indexOf("lay")], { lean, baby: [bx, by] } = I.POSES.lay, x = I.HX + lean + bx, y = I.PTOP + by;
    I.babyArt(true).forEach((r, j) => [...r.slice(0, 4)].forEach((c, i) => { if (c !== ".") assert.equal(f[y + j][x + i], c); }));
    assert.equal(f[y + I.BABY_H - 1][x + 10], "s", "a hand at the feet end");
    assert.equal(f[y + I.BABY_H][x + 5], "s", "a hand under the body");
  });
  test("the nativity's table has a cloth down to the floor; no white ball on the tree; the dog lies on the floor", () => {
    assert.ok(/^[78]+$/.test(I.nativityArt()[I.NAT_H - 1]));
    assert.ok(I.treeArt().every((r) => !/[nv]/.test(r)));
    assert.ok(I.ART.dog.frames.every((f) => /[^.]/.test(f[f.length - 1])));
  });
  test("ox and donkey stand beside the manger, not behind the figure", () => {
    const g = I.nativityArt(), x0 = I.MANGER_X, x1 = x0 + I.BABY_W - 1;
    for (const r of g) assert.ok(!/[hx]/.test(r.slice(x0, x1 + 1)));
    assert.equal(g[0].length, I.NAT_W);
  });
});
