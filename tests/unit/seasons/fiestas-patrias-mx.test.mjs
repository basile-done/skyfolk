// Fiestas Patrias: its two dates, which scene plays when, who stands on a
// narrow card, what the weather changes, and the figure rules (every raised
// arm ends in a hand, no foot under the paving, nothing written).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "fiestas-patrias-mx";
const S = T.season(ID);
const I = S.internals;
const at = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "morning", rising: true, lastPhase: "night", ...extra });

describe("Fiestas Patrias on the calendar", () => {
  test("15 and 16 September, 2027 to 2031, nothing around them", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(at(y, 9, 15), [ID, "day", 0], `${y}`);
      assert.deepEqual(at(y, 9, 16), [ID, "day", 1], `${y}`);
      assert.equal(at(y, 9, 14), null);
      assert.equal(at(y, 9, 17), null);
    }
  });
  test("nationwide in Mexico", () => {
    assert.deepEqual([S.name, S.region, S.cultures, S.since], ["Fiestas Patrias", ["nationwide"], ["mexico"], "0.3.7"]);
  });
});

describe("which scene plays when", () => {
  const of = (dayIndex, phase, rising, more) => I.sceneOf(ctx({ dayIndex, phase, rising, ...more }));
  test("the 15th", () => {
    assert.deepEqual(of(0, "night", true), ["square-empty"]);
    assert.deepEqual(of(0, "dawn", true), ["square-empty"]);
    assert.deepEqual(of(0, "morning", true), ["dress-up"]);
    assert.deepEqual(of(0, "afternoon", false), ["bunting", "dress-up"]);
    assert.deepEqual(of(0, "dusk", false), ["gather"]);
    assert.deepEqual(of(0, "dusk", false, { lastPhase: "dusk" }), ["gather", "grito"]);
    assert.deepEqual(of(0, "night", false), ["grito", "fireworks"]);
  });
  test("the 16th", () => {
    assert.deepEqual(of(1, "night", true), ["pozole", "square-after"]);
    assert.deepEqual(of(1, "dawn", true), ["square-after"]);
    assert.deepEqual(of(1, "morning", true), ["day-off"]);
    assert.deepEqual(of(1, "afternoon", false), ["day-off", "leftovers"]);
    assert.deepEqual(of(1, "dusk", false), ["leftovers"]);
    assert.deepEqual(of(1, "night", false), ["square-after"]);
  });
  test("then, and in turn", () => {
    const seq = (o) => [0, 1, 2, 3].map((n) => I.pickScene(ctx(o), n));
    assert.deepEqual(seq({ dayIndex: 1, phase: "night", rising: true }), ["pozole", "square-after", "square-after", "square-after"]);
    assert.deepEqual(seq({ phase: "dusk", rising: false, lastPhase: "dusk" }), ["gather", "grito", "grito", "grito"]);
    assert.deepEqual(seq({ phase: "night", rising: false }), ["grito", "fireworks", "grito", "fireworks"]);
    assert.deepEqual(seq({ phase: "afternoon", rising: false }), ["bunting", "dress-up", "bunting", "dress-up"]);
  });
});

describe("the square and the people", () => {
  test("weather flags", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.equal(w({ family: "rain" }).wet, true);
    assert.equal(w({ family: "storm" }).storm, true);
    assert.equal(w({ family: "fog" }).fog, true);
    assert.equal(w({ temperature: 3 }).cold, true);
    assert.equal(w({ temperature: 30 }).hot, true);
  });
  test("a narrow card leaves the mother out; a wide one has more people than a narrow one", () => {
    const who = (w) => I.lineUp(w, false).map((p) => p.who || p[0]);
    assert.ok(!who(115).includes("mother") && who(115).includes("girl"));
    assert.ok(who(190).length > who(115).length);
  });
  test("every arm ends in a skin-coloured hand, and no foot is under the paving", () => {
    const W = I.weatherOf(ctx());
    for (const who of Object.keys(I.FOLK)) {
      for (const view of ["front", "back", "side"]) {
        const g = I.composeFigure(I.person(who, 0, { view, d: 1, l: "up", r: "up" }), W);
        const cells = [...g].map(([k, ch]) => [...k.split(",").map(Number), ch]);
        const top = Math.min(...cells.map((c) => c[1]));
        assert.ok(cells.some(([, y, ch]) => y <= top + 3 && "STU".includes(ch)), `${who} ${view}: a hand at the top`);
        assert.ok(cells.every(([, y]) => y <= 0), `${who} ${view}: feet on the paving`);
      }
    }
  });
  const cellsOf = (p, W = I.weatherOf(ctx())) => [...I.composeFigure(p, W)].map(([k, ch]) => [...k.split(",").map(Number), ch]);
  test("nobody's feet or hands are below the ground, walking, standing or sitting up", () => {
    for (const who of Object.keys(I.FOLK)) for (const view of ["front", "back", "side"]) for (const step of [null, 0, 1, 2, 3]) {
      assert.ok(cellsOf(I.person(who, 0, { view, step })).every(([, y]) => y < 0), `${who} ${view} ${step}`);
    }
  });
  test("heads back: the crown is lower, and the face shows from behind", () => {
    for (const who of ["father", "mother", "c1", "c6"]) for (const d of [1, -1]) {
      const level = cellsOf(I.person(who, 0)), back = cellsOf(I.person(who, 0, { look: true, d })), top = (c) => Math.min(...c.map((q) => q[1]));
      assert.ok(top(back) > top(level), who);
      const face = back.filter(([, y, ch]) => y <= top(back) + 3 && "STU".includes(ch));
      assert.ok(face.length >= 4 && face.every(([x]) => (d > 0 ? x >= 0 : x < 0)), `${who}: face to the side of ${d}`);
    }
  });
  test("an umbrella goes up with the arm that holds it, and never over the head", () => {
    const W = I.weatherOf(ctx({ family: "rain" }));
    for (const view of ["back", "side"]) {
      const at = (l) => cellsOf(I.person("gran", 0, { view, l, hold: { l: "umbrella" } }), W);
      const rest = at(view === "side" ? "umbSide" : "umb"), up = at(view === "side" ? "umbSideUp" : "umbUp"), top = (c) => Math.min(...c.map((q) => q[1]));
      assert.ok(top(rest) - top(up) >= 5, view);
      const canopy = rest.filter(([x, y]) => y <= top(rest) + 5 && x >= -3 && x <= 2), head = -I.heightOf("gran");
      assert.ok(canopy.every(([, y]) => y < head), `${view}: the cloth ends above the head`);
      assert.ok(rest.filter((q) => q[2] === "|").every(([x]) => x < -3 || x > 2), `${view}: the shaft beside the head`);
    }
  });
  test("the ring marks: three thin arcs on each side of the bell, with clear gaps, clear of the flag", () => {
    const rings = [0, 1, 2].map((i) => [...I.ringCells(i, false).keys()].map((k) => k.split(",").map(Number)));
    const row = rings.flatMap((r) => r.filter(([, y]) => y === 0).map(([x]) => x)).sort((a, b) => a - b);
    assert.equal(row.length, 6);
    for (let i = 1; i < 6; i++) assert.ok(row[i] - row[i - 1] >= 3, "two pixels of wall between two arcs");
    assert.ok(Math.min(...row) >= -18 && -(I.BALCONY - 2) + 13 < Math.min(...row));
  });
  test("the bell has three drawn positions", () => {
    assert.equal(I.bellPose({ bell: 0 }, 5000), 0);
    assert.deepEqual([0, 260, 520, 780, 1040].map((t) => I.bellPose({ bell: 1000 }, 1000 + t)), [1, 0, 2, 0, 1]);
  });
  // What is painted, pixel by pixel, on a canvas that only counts.
  const paint = (w, more, at = 5000) => {
    const px = new Map(), c = { globalAlpha: 1, fillStyle: "", clearRect() {}, save() {}, restore() {}, beginPath() {}, rect() {}, clip() {} };
    c.fillRect = (x, y, a, b) => { for (let i = x; i < x + a; i++) for (let j = y; j < y + b; j++) { const q = px.get(`${i},${j}`) || { a: 0 }; px.set(`${i},${j}`, { a: Math.max(q.a, c.globalAlpha), colour: c.globalAlpha === 1 ? c.fillStyle : q.colour }); } };
    const st = Object.assign(I.bareStage("square", w), { canvas: { isConnected: true, width: w, height: I.BOX_H, dataset: {}, getContext: () => c } }, more);
    I.render(st, at);
    return px;
  };
  test("the palace front and the arcade are solid, from the roof to the foot, in every weather and at every width", () => {
    for (const w of [90, 115, 187, 240]) for (const family of ["clear", "fog", "rain", "storm", "snow"]) {
      const W = I.weatherOf(ctx({ family, phase: "night" })), px = paint(w, { W, sp: I.spots(w, { storm: family === "storm" && w >= 150 }) });
      for (let x = 0; x < w; x++) for (let y = I.GY - I.WING; y < I.BOX_H; y++) assert.equal(px.get(`${x},${y}`)?.a, 1, `${family} ${w}: ${x},${y}`);
    }
  });
  test("flag and pole stay whole inside the card while the pole tips", () => {
    for (const [w, storm] of [[90, false], [115, false], [187, true], [187, false]]) {
      const W = I.weatherOf(ctx({ family: storm ? "storm" : "clear" })), sp = I.spots(w, { storm });
      let least = 99;
      for (let t = 0; t < 1050; t += 50) for (const [k, q] of paint(w, { W, sp, tip: 5000 }, 5000 + t)) if (q.colour === "#c9a24a") least = Math.min(least, +k.split(",")[0]);
      assert.ok(least >= 1, `${w}: ${least}`);
    }
  });
  test("the boy's free hand is on the side where the blossoms of the fireworks open", () => {
    for (const w of [90, 115, 187, 240]) { const st = I.bareStage("square", w), boy = I.lineUp(w, false).find((p) => p[0] === "father")[1]; assert.ok(I.bloomSpots(st, true).every((x) => x > boy + 8 && x < w), `${w}`); }
    assert.equal(I.restOf(I.person("boy", 0), "l"), "hold");
  });
  const shiftOf = (p) => (k) => { const [x, y] = k.split(",").map(Number); return [(p.view === "side" && p.d < 0 ? -x - 1 : x) + Math.round(p.x), Math.round(I.GY - (p.y || 0) + y)]; };
  test("the boy's pinwheel stays clear of the flag, of the arcade's cornice and of his own face, at every width and in every pose", () => {
    for (let w = 90; w <= 260; w += 1) for (const family of ["clear", "rain", "storm"]) {
      const storm = family === "storm" && w >= 150, W = I.weatherOf(ctx({ family, phase: "night" })), sp = I.spots(w, { storm });
      if (family === "storm" && !storm) W.wet = true;
      const st = Object.assign(I.bareStage("square", w), { W, sp }), boy = I.crowdOf(st).find((p) => p.who === "boy"), flag = new Set();
      const c = { globalAlpha: 1, fillStyle: "", fillRect: (x, y) => flag.add(`${x},${y}`) };
      for (let t = 0; t < 4200; t += 70) for (const tip of [0, 5000]) I.drawFlag(c, Object.assign(st, { tip }), 5000 + t);
      for (const l of [I.restOf(boy, "l"), I.upOf(boy, "l", false), I.upOf(boy, "l", true)]) for (const look of [false, true]) for (W.spin of [0, 1]) {
        const p = { ...boy, l, look }, bare = I.composeFigure({ ...p, hold: {} }, W), at = shiftOf(p);
        const pin = [...I.composeFigure(p, W)].filter(([k, ch]) => bare.get(k) !== ch).map(([k]) => at(k));
        assert.ok(pin.length > 20, `${w} ${family}: a pinwheel`);
        assert.ok(pin.every(([x, y]) => ![[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => flag.has(`${x + a},${y + b}`))), `${w} ${family} ${l}: clear of the flag`);
        if (storm) assert.ok(pin.every(([, y]) => y > I.GY - I.ARCADE + 7), `${w}: under the cornice`);
      }
    }
  });
  test("in a storm everybody under the arcade looks along it to the balcony, and the bell's side is free of people", () => {
    for (const w of [150, 187, 220, 260]) {
      const st = Object.assign(I.bareStage("square", w), { W: I.weatherOf(ctx({ family: "storm" })), sp: I.spots(w, { storm: true }) }), all = I.crowdOf(st);
      assert.ok(all.length >= 6 && all.every((p) => p.d === -1 && (p.who === "dog" || p.view === "side")), `${w}`);
      assert.ok(all.every((p) => p.x > st.sp.bx + I.BALCONY), `${w}`);
    }
  });
  test("no arm is longer than an arm, and a pointing arm has a sleeve and ends in a hand", () => {
    const W = I.weatherOf(ctx());
    for (const who of Object.keys(I.FOLK)) for (const view of ["front", "back"]) {
      const cells = [...I.composeFigure(I.person(who, 0, { view, r: [40, 0] }), W).keys()].map((k) => +k.split(",")[0]);
      assert.ok(Math.max(...cells) <= 4 + 1 + I.REACH[I.FOLK[who].age], `${who} ${view}`);
    }
    const arm = [...I.composeFigure(I.person("boy", 0, { r: [7, -4], point: "r" }), W)].map(([k, ch]) => [...k.split(",").map(Number), ch]).filter(([x]) => x > 3).sort((a, b) => a[0] - b[0]);
    assert.ok(arm.slice(0, 2).every((q) => q[2] === "W") && arm.slice(-4).every((q) => q[2] === I.FOLK.boy.skin), JSON.stringify(arm));
  });
  test("the blossoms: green, white with a pale warm grey edge, red; they open without a flash", () => {
    const [cr, cg, cb] = [1, 3, 5].map((i) => parseInt(I.EDGE.slice(i, i + 2), 16));
    assert.ok(cr >= cg && cg >= cb && cr - cb < 40 && cb > 130, "a pale warm grey");
    const seen = [0, 1, 2].map((colour) => {
      const used = new Set(); let was = 0;
      for (let age = 0; age <= I.LIFE; age += 50) {
        let most = 0; const c = { globalAlpha: 1, fillStyle: "", fillRect() { used.add(c.fillStyle); most = Math.max(most, c.globalAlpha); } };
        I.drawBlossom(c, { x: 50, y: 20, colour, t0: 0 }, age, false);
        assert.ok(Math.abs(most - was) < 0.1, `${colour} at ${age}: ${was} to ${most}`); was = most;
      }
      return used;
    });
    assert.deepEqual([...seen[1]].sort(), [I.EDGE, "#ffffff"].sort());
    for (const k of [0, 2]) for (const q of seen[k]) { if (q === "#33334a") continue; const [x, g, b] = [1, 3, 5].map((i) => parseInt(q.slice(i, i + 2), 16)); assert.ok(k ? x > g + 80 && x > b + 80 : g > x + 80 && g > b + 40, q); }
  });
  test("the shout stands over the middle of the crowd, above the heads, beside the boy", () => {
    for (let w = 90; w <= 260; w += 5) for (const family of ["clear", "rain", "storm"]) {
      const st = Object.assign(I.bareStage("square", w), { W: I.weatherOf(ctx({ family })), sp: I.spots(w, { storm: family === "storm" && w >= 150 }) });
      st.people = I.crowdOf(st);
      const m = I.shoutAt(st), xs = st.people.filter((p) => p.who !== "dog").map((p) => p.x), lo = Math.min(...xs), hi = Math.max(...xs), boy = st.people.find((p) => p.who === "boy");
      assert.ok(m.x > lo && m.x < hi && Math.abs(m.x - (lo + hi) / 2) <= 21, `${w} ${family}`);
      assert.ok(m.y <= I.GY - 22 && Math.abs(m.x - boy.x) >= 21, `${w} ${family}`);
    }
  });
  test("breath only beside a face that is seen, with free air before it", () => {
    const st = { people: [] }, side = I.person("gran", 50, { view: "side", d: -1 });
    st.people = [side]; assert.equal(I.breathes(st, side), true);
    st.people = [side, I.person("c1", 40)]; assert.equal(I.breathes(st, side), false);
    const back = I.person("c1", 10, { look: true }); st.people = [back]; assert.equal(I.breathes(st, back), false);
  });
  test("the tuba: a wide bell above the shoulder, coils round the body; the dog's ribbon: a knot with ends", () => {
    const row = I.THINGS.tuba, g = I.composeFigure(I.person("tuba", 0, { view: "side", l: [3, 3], r: [4, 5], hold: { r: "tuba" } }), I.weatherOf(ctx()));
    const gold = [...g].filter(([, ch]) => "yf".includes(ch)).map(([k]) => k.split(",").map(Number)), top = Math.min(...gold.map((q) => q[1]));
    assert.ok(row[0].replace(/\./g, "").length >= 9 && top < -I.heightOf("tuba"), "the bell over the head");
    assert.ok(gold.some(([x, y]) => x < -3 && y > -12) && gold.some(([x, y]) => x > 2 && y > -12), "before and behind the body");
    assert.ok(/^(.)\1\..*/.test(I.THINGS.knot[0]) && I.THINGS.knot[1][2] === "W" && I.THINGS.knot[2].replace(/\./g, "").length === 3);
  });
  test("the short string of the screen's edge ends above the edge", () => {
    const px = new Map(), c = { globalAlpha: 1, fillStyle: "", clearRect() {}, fillRect: (x, y, a, b) => { for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) px.set(`${i},${j}`, 1); } };
    const st = Object.assign(I.bareStage("square", 160), { edge: true, lying: true, W: I.weatherOf(ctx()), canvas: { isConnected: true, width: 160, height: I.BOX_H, dataset: {}, getContext: () => c } });
    I.render(st, 5000);
    assert.ok(px.size > 100 && [...px.keys()].every((k) => +k.split(",")[1] < I.BOX_H - 2));
  });
  test("a square that waits is never still for two seconds, and calms down whole", () => {
    for (const [w, family] of [[115, "clear"], [187, "clear"], [187, "rain"], [187, "storm"]]) {
      const st = Object.assign(I.bareStage("square", w), { W: I.weatherOf(ctx({ family })), sp: I.spots(w, { storm: family === "storm" }), lively: { k: 4, next: 0 } });
      st.people = I.crowdOf(st);
      const look = () => JSON.stringify(st.people.map((p) => [p.who, p.view, p.d, p.look, p.sit, p.until])) + st.tw.length, before = st.people.map((p) => [p.view, p.d]);
      let was = look(), since = 0;
      for (let t = 1000; t < 21000; t += 50) { I.liven(st, t); const is = look(); if (is !== was) { was = is; since = t; } assert.ok(!since || t - since < 2000, `${w} ${family} at ${t}`); }
      I.calm(st);
      assert.deepEqual(st.people.map((p) => [p.view, p.d]), before);
    }
  });
  test("nothing is written on the canvas", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/fiestas-patrias-mx.js", import.meta.url), "utf8");
    assert.ok(!/fillText|strokeText|innerText|textContent/.test(src));
  });
});
