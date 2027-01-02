// Día de Reyes: 6 January with its eve; which scene plays in which time of day,
// what lies on the sill, what is worn, the stage by its width, the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "dia-de-reyes-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 14, phase: "night", rising: false, lastPhase: "night", ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (part) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ part, phase, rising })));

describe("Día de Reyes on the calendar", () => {
  test("2027 to 2031: the eve and the day, and no day more", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 4), null);
      assert.deepEqual(beat(y, 1, 5).slice(0, 2), [ID, "lead"]);
      assert.deepEqual(beat(y, 1, 6), [ID, "day", 0]);
      assert.equal(beat(y, 1, 7), null);
    }
  });
  test("nationwide, Mexico, one day of lead, no afterglow, the other names", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual([S.region, S.cultures, S.since, S.aka], [["nationwide"], ["mexico"], "0.3.7", ["Día de los Reyes Magos", "Santos Reyes"]]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    assert.deepEqual(scenes("lead"), [["sill"], ["sill"], ["letter"], ["letter"], ["shoe"], ["shoe", "sill"]]);
    assert.deepEqual(scenes("day"), [["sill"], ["toys"], ["toys", "play"], ["rosca", "play"], ["rosca"], ["crumbs"]]);
    for (const list of [...scenes("lead"), ...scenes("day")]) for (const s of list) assert.equal(typeof I.SCENES[s], "function", s);
  });
  test("on the eve the shoe once, then the sill; by day the two take turns", () => {
    const night = ctx({ part: "lead" });
    assert.deepEqual([0, 1, 2].map((k) => I.pickScene(night, k)), ["shoe", "sill", "sill"]);
    assert.deepEqual([0, 1, 2].map((k) => I.pickScene(ctx({ phase: "afternoon" }), k)), ["rosca", "play", "rosca"]);
  });
  test("the sill: empty until the evening of the 5th, the shoe, then the toys", () => {
    const lead = (phase, rising, scene = "sill") => I.sillOf(ctx({ part: "lead", phase, rising }), scene);
    assert.deepEqual([lead("dawn", true), lead("morning", true), lead("afternoon", false)], ["empty", "empty", "empty"]);
    assert.deepEqual([lead("night", false), lead("dusk", false, "shoe"), lead("night", false, "shoe")], ["shoe", "empty", "empty"]);
    assert.equal(I.sillOf(ctx({ phase: "night", rising: true }), "sill"), "shoe");
    for (const [phase, rising] of CELLS.slice(1)) assert.equal(I.sillOf(ctx({ phase, rising }), "toys"), "toys", phase);
  });
  test("pyjamas at night and at dawn, clothes after; a blanket in the cold", () => {
    const P = (o) => I.planOf(ctx(o));
    assert.equal(I.wearFor(P({ phase: "night" }), "girl", "shoe"), "pj");
    assert.equal(I.wearFor(P({ phase: "dawn" }), "brother", "toys"), "pj");
    assert.equal(I.wearFor(P({ phase: "afternoon" }), "girl", "rosca"), "plain");
    assert.equal(I.wearFor(P({ phase: "night", temperature: 2 }), "girl", "shoe"), "wrap");
    assert.equal(I.wearFor(P({ phase: "night" }), "mother", "shoe"), "plain");
    assert.equal(I.wearFor(P({ temperature: 28, phase: "afternoon" }), "uncle", "rosca"), "hot");
  });
  test("the weather, all of it in the window", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "storm" }).rain, p({ family: "rain" }).rain, p({ family: "snow" }).snow, p({ family: "fog" }).fog], [true, true, true, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.deepEqual([p({ temperature: 3 }).cold, p({ temperature: 4 }).cold, p({ temperature: 26 }).hot, p({ temperature: 25 }).hot], [true, false, true, false]);
  });
  test("the stage by its width: six, then four, then the girl and the uncle", () => {
    assert.deepEqual(I.placesOf(374).order.slice().sort(), ["brother", "father", "girl", "grandma", "mother", "uncle"]);
    assert.deepEqual(I.placesOf(270).order, ["mother", "girl", "uncle", "brother"]);
    assert.deepEqual(I.placesOf(200).order, ["girl", "uncle"]);
    assert.equal(I.placesOf(374).nat != null, true);
    assert.equal(I.placesOf(340).nat, null);
    for (const w of [170, 200, 240, 270, 320, 374, 600]) {
      const Q = I.placesOf(w);
      assert.ok(Q.edge > Q.ring + Q.ringW / 2, `the table's free end, right of the ring, at ${w}`);
    }
  });
});

describe("the table", () => {
  const WIDTHS = Array.from({ length: 431 }, (_, i) => 170 + i), size = (n) => { const d = I.ART[n], k = d.ring === false ? 0 : 2; return [(d.frames[0][0].length + k) * 2, (d.frames[0].length + k) * 2]; };
  const span = (n, x) => [x - size(n)[0] / 2, x + size(n)[0] / 2];
  test("at every width the figure's place is clear of cup, glass, bread and board, wholly on the table", () => {
    for (const W of WIDTHS) for (const hot of [false, true]) {
      const Q = I.placesOf(W), [a, b] = span("speck", Q.edge);
      assert.ok(a >= Q.l && b <= Q.r, `${W}: on the table`);
      const things = [span(`board_${Q.ringName}`, Q.ring), ...Q.cups.map((x) => span("cup", x)), ...(hot ? I.glassesOf(Q).map((x) => span("water", x)) : [])];
      for (const [l, r] of things) { assert.ok(l >= Q.l && r <= Q.r, `${W}: everything on the table`); assert.ok(l - b >= 4 || a - r >= 4, `${W}: clear of the figure`); }
    }
  });
  test("the cups stand beside the bread; four glasses on a hot day", () => {
    for (const W of WIDTHS.filter((w) => w >= 250)) {
      const Q = I.placesOf(W), [l, r] = span(`board_${Q.ringName}`, Q.ring);
      assert.equal(I.glassesOf(Q).length, 4);
      for (const [a, b] of Q.cups.map((x) => span("cup", x))) assert.ok(b <= l || a >= r, `${W}`);
    }
  });
  test("bread, board and cups lie on the cloth: never over the front edge, never as high as a face", () => {
    for (const k of Object.keys(I.RING_W)) assert.ok(size(`board_${k}`)[1] <= I.DEPTH && I.ART[`rosca_${k}`].frames[0].length * 2 + 2 <= I.DEPTH, k);
    const chin = I.FAR + (I.BODY.child.h - 8) * 2;
    assert.ok(I.ON >= I.FRONT && I.BACKROW + size("water")[1] <= chin && I.ON + size("cup")[1] <= chin);
  });
  test("steam rises beside the faces", () => {
    for (const W of WIDTHS.filter((w) => w >= 250)) {
      const Q = I.placesOf(W);
      for (const x of Q.cups) for (const [who, sx] of Object.entries(Q.seats)) if (who !== "brother") assert.ok(Math.abs(x - 1 - sx) >= 8 + I.STEAM.w / 2, `${W}: ${who}`);
    }
  });
  test("the children's corner: at night and at dawn only; its window on the card, no nativity", () => {
    for (const s of ["sill", "shoe", "toys"]) assert.deepEqual(["night", "dawn", "morning", "afternoon", "dusk"].map((phase) => I.cornerTime(ctx({ phase }), s)), [true, true, false, false, false]);
    for (const s of ["rosca", "crumbs", "play", "letter"]) assert.equal(I.cornerTime(ctx(), s), false);
    for (const W of WIDTHS.filter((w) => w >= 200)) { const Q = I.placesOf(W, true); assert.ok(Q.sill[0] > 0 && Q.sill[1] <= W && Q.nat == null, `${W}`); }
  });
});

describe("cast and sprites", () => {
  test("the family and nobody else; no crown, no king", () => {
    assert.deepEqual(Object.keys(I.PEOPLE).sort(), ["brother", "father", "girl", "grandma", "mother", "uncle"]);
    assert.equal(Object.keys(I.ART).filter((k) => /king|crown|mask/i.test(k)).length, 0);
  });
  test("pyjamas reach wrists and ankles, in a colour far from skin", () => {
    for (const who of ["girl", "brother"]) {
      const pj = I.PEOPLE[who].pj;
      assert.equal(pj.length, 2);
      assert.ok(!pj.includes(I.PEOPLE[who].skin));
    }
  });
  test("every sheet's frames are one size and of known colours; every pose is drawn", () => {
    for (const [name, d] of Object.entries(I.ART)) for (const f of d.frames) {
      assert.equal(f.length, d.frames[0].length, name);
      for (const r of f) { assert.equal(r.length, d.frames[0][0].length, name); for (const c of r) assert.ok(c === "." || d.pal[c] || T.TOOLKIT.PAL[c], `${name}: ${c}`); }
    }
    for (const who of Object.keys(I.PEOPLE)) assert.equal(I.ART[`${who}-plain`].frames.length, I.NAMES.length, who);
  });
  test("the ring: whole, a gap more at every cut, then a third", () => {
    const pixels = (a) => a.join("").replace(/\./g, "").length;
    const frames = [[], ...I.CUTS.full.map((_, i) => I.CUTS.full.slice(0, i + 1))].map((g) => I.roscaArt(I.RING_W.full, g));
    for (let i = 1; i < frames.length; i++) assert.ok(pixels(frames[i]) < pixels(frames[i - 1]));
    assert.ok(pixels(I.roscaArt(I.RING_W.full, [], true)) < pixels(frames[0]) / 2);
    assert.equal(I.CUTS.narrow.length, 2);
  });
  test("the ring lies flat: much wider than high, a hole, clean gaps with pale crumb at both sides", () => {
    for (const [size, w] of Object.entries(I.RING_W)) {
      const whole = I.roscaArt(w, []), cut = I.roscaArt(w, I.CUTS[size]), count = (r, c) => [...r].filter((x) => x === c).length;
      const rows = whole.filter((r) => /[^.]/.test(r));
      assert.ok(rows.length <= 5 && w >= rows.length * 3, size);
      assert.match(whole[3], /[^.]\.{4,}[^.]/, "the hole");
      for (const f of I.CUTS[size]) {
        const x = I.cutAt(w, f);
        for (const y of [4, 5]) { assert.equal(cut[y].slice(x - 1, x + 2), "...", `${size}: an open gap`); assert.equal(cut[y][x - 2] + cut[y][x + 2], "77", `${size}: crumb at both sides`); }
        for (const r of whole) assert.ok(!r.includes("n"), "nothing white on the uncut ring");
      }
      assert.ok(count(whole.join(""), "R") && count(whole.join(""), "e") && count(whole.join(""), "p"), "red, green and pale strips");
      // (the board's rim is seen round it)
      assert.ok(I.boardArt(w + I.RIM).every((r) => r.length === w + I.RIM));
    }
  });
  test("one dark brown line round every figure and thing: the core's own colour", () => {
    for (const [name, d] of Object.entries(I.ART)) assert.ok(!d.pal.o || d.pal.o === T.TOOLKIT.PAL.o, name);
  });
  test("the doll has two eyes apart and a mouth; held, it stays under the chin", () => {
    const eyes = I.DOLL.findIndex((r) => r === "sksks");
    assert.ok(eyes > 0 && I.DOLL[eyes + 1].includes("m"));
    const n = (o) => I.person({ look: I.PEOPLE.girl, pj: 1, f: "chest", ...o }), bare = n({}), held = n({ hold: "doll" });
    for (let y = 0; y < I.PTOP + 8; y++) assert.equal(held[y], bare[y], `row ${y}: her face is free`);
  });
  test("the tongue while she writes: one pink pixel", () => {
    for (const p of ["freeTongue", "sitWrite"]) assert.equal(I.person({ ...I.POSES[p], look: I.PEOPLE.girl }).join("").split("5").length - 1, 1, p);
  });
  test("the cup at the uncle's mouth leaves his eyes free", () => {
    const at = (r) => r.slice(0, I.PTOP + 6), look = I.PEOPLE.uncle;
    assert.deepEqual(at(I.person({ ...I.POSES.sip, look })), at(I.person({ ...I.POSES.sip, hold: null, look })));
  });
  test("the sleeping dog lifts an ear and nothing else: its back keeps its line", () => {
    const [a, b] = I.ART.dog.frames;
    for (let y = 0; y < a.length; y++) assert.equal(b[y].slice(0, 11), a[y].slice(0, 11));
    assert.notDeepEqual(a, b);
  });
  test("an arm is whole from the shoulder to the hand, wherever it reaches", () => {
    for (const [dx, dy] of [[0, 8], [14, 9], [-16, 3], [5, -6], [-3, 11]]) {
      const { rows, hand: [hx, hy] } = I.armArt(dx, dy, "B"), on = (x, y) => "Bs".includes((rows[y] || "")[x] || "-");
      const seen = new Set([`${hx},${hy}`]), todo = [[hx, hy]];
      while (todo.length) { const [x, y] = todo.pop(); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const k = `${x + i},${y + j}`; if (on(x + i, y + j) && !seen.has(k)) { seen.add(k); todo.push([x + i, y + j]); } } }
      assert.ok(seen.has(`${hx - dx},${hy - dy}`), `${dx}, ${dy}`);
      assert.equal(rows.join("").split("s").length - 1, 4, "a hand at its end");
    }
  });
});

// what a scene starts with, at a width; low: on the screen's edge
const stage = (W, scene, o = {}, corner = false) => { const c = ctx(o.ctx || {}), low = !!o.low; return { ...I.startOf({ Q: I.placesOf(W, corner), P: I.planOf(c), ctx: c, st: { W, D: { low, corner } } }, scene), Q: I.placesOf(W, corner) }; };
const WIDE = Array.from({ length: 431 }, (_, i) => 170 + i);
const sizeOf = (n) => { const d = I.ART[n], k = d.ring === false ? 0 : 2; return [(Math.max(...d.frames.flat().map((r) => r.length)) + k) * (d.scale || 2), (d.frames[0].length + k) * (d.scale || 2)]; };

describe("nothing on the bread before it is cut", () => {
  // how light a colour is, 0 to 255
  const light = (c) => { const h = I.RY_PAL[c].slice(1).replace(/^(.)(.)(.)$/, "$1$1$2$2$3$3"); return [0, 2, 4].reduce((n, k, i) => n + parseInt(h.slice(k, k + 2), 16) * [0.3, 0.59, 0.11][i], 0); };
  test("the ring's hole and its gaps show the board in its own dark wood, nothing light", () => {
    for (const [size, w] of Object.entries(I.RING_W)) for (const cuts of [[], I.CUTS[size]]) {
      const ring = I.roscaArt(w, cuts), board = I.boardArt(w + I.RIM);
      let hole = 0;
      for (let y = 2; y <= 3; y++) { const a = ring[y].search(/[^.]/), b = w - 1 - [...ring[y]].reverse().join("").search(/[^.]/); for (let x = a; x <= b; x++) if (ring[y][x] === ".") { hole++; assert.ok("234".includes(board[y][x + 2]) && light(board[y][x + 2]) < 160, `${size}: ${board[y][x + 2]}`); } }
      assert.ok(hole >= 8, `${size}: a hole`);
      // (sugar paste is a band across the bread, the height of its crust: never a shape of its own in white)
      assert.ok(ring.every((r) => !/[n9v6]/.test(r)), size);
    }
  });
  test("at every width the knife lies beside the board at the start and after the last cut; on or in the ring lies nothing", () => {
    for (const W of WIDE) for (const temperature of [14, 30]) {
      const { Q, things } = stage(W, "rosca", { ctx: { phase: "afternoon", temperature } }), l = Q.ring - Q.half, r = Q.ring + Q.half;
      // (the knife is drawn on a wider sheet: what is painted of it is 8 px wide)
      const span = (t) => (t.n === "knife" ? [t.x - 4, t.x + 4] : [t.x - sizeOf(t.n)[0] / 2, t.x + sizeOf(t.n)[0] / 2]);
      assert.equal(things.filter((t) => t.n === "knife").length, 1);
      assert.equal(things.filter((t) => t.n === "speck").length, 0, "the figure is unseen");
      for (const t of things.filter((t) => t.up >= I.FRONT && t.x > Q.l && t.x < Q.r && !/^(rosca|board)/.test(t.n))) { const [a, b] = span(t); assert.ok(b <= l || a >= r, `${W}: ${t.n} beside the board`); }
      for (const k of Q.knife) assert.ok((k + 4 <= l || k - 4 >= r) && k - 4 >= Q.l && k + 4 <= Q.edge - 4, `${W}: the knife's place`);
    }
    const painted = I.THING_ART.knife[0].flatMap((r) => [...r].map((c, x) => (c === "." ? -1 : x))).filter((x) => x >= 0);
    assert.ok(Math.max(...painted) - Math.min(...painted) + 3 <= 4, "8 px with its line");
  });
});

describe("arms", () => {
  const kinds = Object.keys(I.BODY);
  test("one cap for everybody: the height of the body without the head", () => {
    for (const k of kinds) assert.equal(I.armOf(k), (I.BODY[k].h - 8) * 2, k);
  });
  test("no arm of a pose is longer", () => {
    for (const k of kinds) for (const [set, from] of [[I.ARM, [5, 9]], [I.BACK, [2, 9]], [I.NEAR, [2, 9]]]) for (const [name, path] of Object.entries(set)) {
      if (/^bear/.test(name) && k !== "adult") continue; // (only the two women carry the board)
      const end = I.shorten(path, I.REACH[k]).pop();
      assert.ok(Math.hypot(end[0] - from[0], end[1] - from[1]) * 2 <= I.armOf(k), `${k}: ${name}`);
    }
  });
  test("who cannot reach takes a step, no longer than needed: from anywhere, the hand is within the cap", () => {
    for (const k of kinds) for (const d of [1, -1]) for (let hx = -120; hx <= 120; hx += 7) for (let dy = -I.armOf(k); dy <= I.armOf(k); dy += 3) {
      const x = I.standFor(k, 0, 30, d, hx, 30 + dy), far = Math.hypot(hx - x - d * 2, dy);
      assert.ok(far <= I.armOf(k) + 0.01, `${k}: ${far}`);
      if (x !== 0) assert.ok(far >= I.armOf(k) - 0.01);
    }
  });
  test("at the rosca nobody walks into a neighbour to cut: at most a step of 24 px", () => {
    for (const W of WIDE) {
      const Q = I.placesOf(W), cuts = I.CUTS[Q.ringName], who = Q.size === "full" ? ["father", "girl", "grandma", "uncle"] : ["girl", "uncle"];
      who.forEach((n, i) => {
        const kind = I.PEOPLE[n].kind, gx = Q.ring - Q.ringW / 2 + (I.cutAt(Q.ringW / 2, cuts[i]) + 0.5) * 2, su = I.FAR + (I.BODY[kind].h - 10) * 2;
        assert.ok(Math.abs(I.standFor(kind, Q.seats[n], su, Math.sign(gx - Q.seats[n]), gx, I.FRONT + 19) - Q.seats[n]) <= 24, `${W}: ${n}`);
      });
    }
  });
});

describe("from scene to scene", () => {
  test("only these go on in the same room; before any other the room fades and is told from its start", () => {
    const on = Object.keys(I.SCENES).flatMap((a) => Object.keys(I.SCENES).filter((b) => I.goesOn(a, b)).map((b) => `${a}-${b}`));
    assert.deepEqual(on.sort(), ["crumbs-crumbs", "letter-letter", "rosca-play", "shoe-sill", "sill-sill", "toys-play"]);
  });
  test("every toy has one place in toys, play and rosca; only the car is on the floor in two of them", () => {
    for (const [W, low] of [[390, true], [374, false], [270, false], [200, false]]) {
      const at = (s) => Object.fromEntries(stage(W, s, { low, ctx: { phase: "afternoon" } }).things.filter((t) => /^(top|ball|shoe|doll|car|wisps)$/.test(t.n)).map((t) => [t.n, [t.x, t.up]]));
      const [a, b, c] = ["toys", "play", "rosca"].map(at);
      for (const n of ["top", "ball", "shoe", "wisps"]) { assert.deepEqual(a[n], b[n], n); assert.deepEqual(a[n], c[n], n); }
      if (!low) assert.deepEqual([a.doll, b.car], [b.doll, c.car]);
      else assert.ok(!c.doll && !c.car, "those two are in the children's hands");
    }
  });
  test("whoever leaves with something takes it along", () => {
    assert.deepEqual(["laughS", "smileS", "heldLaugh", "two", "doll", "sitDoll", "sitCar", "car", "laugh"].map(I.leaving), ["smileS", "smileS", "heldS", "two", "doll", "doll", "car", "car", "smile"]);
    for (const n of ["smileS", "heldS", "two", "doll", "car", "smile"]) assert.ok(I.NAMES.includes(`${n}.w`), `${n}: walking`);
  });
  test("a table only in the room with its window, never in the children's corner or on the screen's edge", () => {
    for (const s of Object.keys(I.SCENES)) assert.equal(stage(374, s).table, true, s);
    for (const s of ["sill", "shoe", "toys"]) assert.equal(stage(300, s, {}, true).table, false, s);
    for (const s of Object.keys(I.SCENES)) assert.equal(stage(390, s, { low: true }).table, false, s);
  });
  test("the last evening: the tiny figure lies on the table, or on the bench top on the screen's edge, clear of the toys", () => {
    const { things } = stage(390, "crumbs", { low: true }), speck = things.find((t) => t.n === "speck");
    assert.equal(speck.up, I.SILL);
    for (const t of things.filter((x) => x !== speck)) { assert.equal(t.up, I.SILL, t.n); assert.ok(Math.abs(t.x - speck.x) >= (sizeOf(t.n)[0] + sizeOf("speck")[0]) / 2, t.n); }
    const Q = I.placesOf(390);
    assert.ok(speck.x - 4 >= Q.win - I.LEDGE);
  });
});

describe("what things read as", () => {
  test("the three riders together are smaller than the shoe", () => {
    const [w, h] = sizeOf("shoe"), r = I.ART.rider;
    assert.ok(r.frames[0][0].length < w && r.frames[0].length < h / 2);
  });
  test("the doll has a head and a body below it, and stands on the sill as high as the shoe or more", () => {
    const face = I.DOLL.findIndex((r) => r.includes("m"));
    assert.ok(I.DOLL.length - 1 - face >= 4, "dress and legs");
    assert.ok(sizeOf("doll")[1] >= sizeOf("shoe")[1]);
    const held = stage(374, "toys").things.find((t) => t.n === "doll");
    assert.equal(held.up, I.SILL);
  });
  test("grandmother on her chair: the legs never above the seat, lifted or not", () => {
    for (const f of ["chair", "feetUp"]) {
      const rows = I.person({ ...I.POSES[f], look: I.PEOPLE.grandma }), seat = I.PTOP + 1 + 7 + I.BODY.adult.torso;
      rows.forEach((r, y) => { if (y < seat - 1) assert.ok(!/k/.test(r.slice(I.HX + 9)), `${f}: no shoe at row ${y}`); });
      assert.ok(rows.slice(seat).some((r) => /k/.test(r.slice(I.HX + 8))), `${f}: a shoe`);
    }
    const up = I.person({ ...I.POSES.feetUp, look: I.PEOPLE.grandma });
    assert.ok(!/k/.test(up[up.length - 1]), "off the floor");
  });
  test("the two balls of the letter are round, the second one smaller", () => {
    const sheet = I.THING_ART.paper[3], box = (c) => { const p = sheet.flatMap((r, y) => [...r].map((x, i) => (x === c ? [i, y] : null)).filter(Boolean)); const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]); return { w: Math.max(...xs) - Math.min(...xs) + 1, h: Math.max(...ys) - Math.min(...ys) + 1, corner: p.some(([x, y]) => x === Math.min(...xs) && y === Math.min(...ys)) }; };
    const a = box("r"), b = box("u");
    assert.ok(a.w === a.h && b.w === b.h && b.w < a.w && !a.corner && !b.corner);
  });
});
