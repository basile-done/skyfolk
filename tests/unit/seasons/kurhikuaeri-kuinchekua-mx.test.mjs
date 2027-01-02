// Kurhíkuaeri K'uínchekua: 1 February; which scene plays when, the dress and
// the fire's distance, the weather's sheets.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "kurhikuaeri-kuinchekua-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "clear-night", band: "mild", temperature: 10, phase: "night", rising: false, ...extra });

describe("on the calendar", () => {
  test("2027 to 2031: 1 February alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 31), null);
      assert.deepEqual(beat(y, 2, 1), [ID, "day", 0]);
      assert.equal(beat(y, 2, 2), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Michoacán", "P'urhépecha communities"]);
    assert.deepEqual(S.cultures, ["mexico"]);
    assert.deepEqual(S.aka, ["Año Nuevo Purépecha", "Fuego Nuevo"]);
    assert.equal(S.since, "0.3.7");
  });
});

describe("the story", () => {
  test("by part of the day", () => {
    const of = (phase, rising, lastPhase = "night") => I.sceneOf(ctx({ phase, rising, lastPhase }));
    assert.deepEqual(of("night", true), ["road"]);
    assert.deepEqual(of("dawn", true), ["road-dawn"]);
    assert.deepEqual(of("morning", true), ["waiting", "sticks"]);
    assert.deepEqual(of("afternoon", false), ["waiting", "sticks", "band"]);
    assert.deepEqual(of("dusk", false), ["grandmothers"]);
    assert.deepEqual(of("dusk", false, "dusk"), ["arrival", "new-fire"]);
    assert.deepEqual(of("night", false), ["arrival", "new-fire", "song"]);
  });
  test("in turn, and arrival only first", () => {
    const run = (o, n) => I.nextScene(ctx(o), { [I.recordKey(ctx(o))]: n });
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => run({}, n)), ["arrival", "new-fire", "song", "new-fire", "song"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => run({ phase: "afternoon" }, n)), ["waiting", "sticks", "band", "waiting"]);
    assert.deepEqual([0, 1, 2].map((n) => run({ phase: "dusk", lastPhase: "dusk" }, n)), ["arrival", "new-fire", "new-fire"]);
  });
  test("nobody within two body widths of the fire, at any width", () => {
    for (const windy of [false, true]) for (let w = 200; w <= 1200; w += 10) {
      const R = I.ringOf(w, windy);
      for (const s of [...R.L, ...R.R]) assert.ok(Math.abs(s.x - R.c) >= I.GAP, `${w} ${s.who} ${s.x}`);
      if (windy) assert.equal(R.L.length, 0, "all on the windward side");
    }
    const R = I.ringOf(366, false);
    assert.ok(R.L.filter((s) => I.isGran(s.who)).length === 3 && R.L.some((s) => s.who === "elder") && R.R.some((s) => s.who === "mgirl") && R.R.some((s) => s.who === "father"));
    const small = I.ringOf(230, false);
    assert.deepEqual([small.L.length, small.R.map((s) => s.who)], [2, ["mgirl"]], "two each side: mother and girl are two");
    assert.deepEqual([I.layoutOf(320, 390), I.layoutOf(230, 500), I.layoutOf(210, 500), I.layoutOf(150, 1280), I.layoutOf(90, 390)], ["square", "small", "pair", "pair", "edge"]);
  });
  test("the ring: nobody stands in a neighbour, nobody past the card's end", () => {
    for (const windy of [false, true]) for (let w = 230; w <= 1200; w += 2) {
      if ((w < 354 && w >= 340) || (w >= 366 && w < 374)) continue; // the elder a little closer there, so that three grandmothers stand
      const R = I.ringOf(w, windy);
      // facing the fire, each figure's front is towards it
      for (const S of [R.L, R.R]) for (let i = 1; i < S.length; i++) {
        const need = I.back(S[i - 1].who) + I.front(S[i].who);
        assert.ok(Math.abs(S[i].x - S[i - 1].x) >= need - (w < 300 ? 4 : 1), `${w} ${S[i - 1].who} ${S[i].who}`);
      }
      for (const s of R.R) assert.ok(s.x + Math.min(24, I.back(s.who)) <= w + 1, `${w} ${s.who}`);
    }
    assert.ok(I.ringOf(374, true).R.some((s) => s.who === "father") && I.ringOf(374, false).R.some((s) => s.who === "trumpet"));
  });
  test("the arrival: on a card of 374 px the whole walk comes into the square", () => {
    const A = I.arrivalOf(374);
    assert.deepEqual(A.walk.map((a) => a.who), ["cop", "cop", "elder", "carrier", "woman", "girl", "father"]);
    assert.ok(A.walk.every((a) => a.first), "all at once");
    assert.equal(A.grans.length, 3);
    for (let w = 226; w <= 1200; w += 2) {
      const B = I.arrivalOf(w), order = ["cop", "cop", "elder", "carrier", "woman", "girl", "father"];
      assert.deepEqual(B.walk.map((a) => a.who), w < 300 ? order.slice(1, 1 + B.walk.length) : order.slice(0, B.walk.length), `${w}`);
      assert.ok(B.walk.length >= (w >= 342 ? 7 : w >= 300 ? 5 : 3), `${w}`);
      for (const a of B.walk) assert.ok(a.first || B.up[a.who], `${w}: ${a.who} comes in later`);
      assert.ok(Math.min(...B.grans.map((a) => a.x)) - B.c >= 44 && B.keeper + I.back("granB") <= w + 1);
      for (const a of B.walk) if (!["cop", "elder"].includes(a.who)) assert.ok(a.x - B.c >= I.GAP && B.up[a.who] - B.c >= I.GAP, `${w}: ${a.who} far from the stand`);
      for (let i = 1; i < B.walk.length; i++) assert.ok(B.walk[i].x - B.walk[i - 1].x >= I.back(B.walk[i - 1].who) + I.front(B.walk[i].who) - 2, `${w} ${B.walk[i].who}`);
    }
    assert.ok(I.arrivalOf(230).walk.some((a) => a.who === "carrier" && a.first), "the large torch on a small card too");
  });
  test("a flame burns above the hats, away from hair and brims", () => {
    for (const k of ["man", "father", "carrier", "gran", "gran2", "gran3", "woman", "townM"]) for (const p of ["st", "bow", "clasp", "turned", "w0"]) {
      const rows = I.ART[`${k}_dry`].frames[I.POSE[p]];
      const flame = [], head = [];
      rows.forEach((r, y) => [...r].forEach((c, x) => { if (c === "r" || c === "F") flame.push([x, y]); else if ((c === "T" || c === "g" || c === "h" || c === "P") && y < 20) head.push([x, y]); }));
      assert.ok(flame.length && head.length, `${k} ${p}`);
      for (const [x, y] of flame) for (const [a, b] of head) assert.ok(Math.abs(x - a) > 2 || Math.abs(y - b) > 2, `${k} ${p}`);
    }
  });
  test("fog: a light for each flame, none where nothing burns", () => {
    const n = (who, pose, v = "dry") => I.flamesOf(who, pose, v).length;
    assert.deepEqual([n("cop", "st"), n("elder", "st"), n("gran", "st", "bare"), n("gran", "st"), n("carrier", "w0"), n("mgirl", "up"), n("girl", "new")], [0, 0, 0, 1, 1, 2, 0]);
  });
  test("the heat: no cape and no blanket worn, the basket empty after the last stick", () => {
    for (const k of ["man", "woman"]) for (const p of ["sit", "st"]) assert.ok(I.ART[`${k}_barehot`].frames[I.POSE[p]].every((r) => !/C{6}|J{5}|S{5}/.test(r)), `${k} ${p}`);
    assert.equal(I.variantOf(I.planOf(ctx({ temperature: 29 })), 1, "bare"), "barehot");
    const sticks = (k) => I.ART[`${k}_un`].frames[I.POSE.none].slice(22, 28).some((r) => /E/.test(r.slice(3, 10)));
    assert.deepEqual([sticks("granB"), sticks("granE")], [true, false]);
  });
  test("weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ family: "rain", condition: "rainy" }).look, "rain");
    assert.equal(p({ family: "snow", condition: "snowy", temperature: -3 }).look, "snow");
    assert.equal(p({ temperature: 29 }).look, "hot");
    assert.equal(I.variantOf(p({ family: "rain", condition: "rainy" }), 1, false), "unrain");
    assert.deepEqual([I.walkLit(p({ family: "rain", condition: "rainy" }), "carrier"), I.walkLit(p({ family: "storm", condition: "lightning" }), "woman")], [true, false]);
    const wind = p({ condition: "windy" });
    assert.deepEqual([I.variantOf(wind, 1), I.variantOf(wind, -1)], ["windL", "windR"]);
  });
  test("the walk: two walkers on a short card, the whole file on a long one", () => {
    assert.deepEqual(I.fileOf(100).map(([k]) => k), ["carrier", "woman"]);
    assert.deepEqual(I.fileOf(340).map(([k]) => k), ["cop", "cop", "elder", "carrier", "woman", "girl", "father"]);
  });
  test("the fire is a stack without a flame until it burns; no flag, no stone", () => {
    const [unlit, burning] = I.THINGS.stand.frames;
    assert.ok(!/[rfF]/.test(unlit.join("")) && /[rfF]/.test(burning.join("")));
    assert.ok(!Object.keys(I.ART).some((k) => /flag|banner|calendar|umbrella/i.test(k)));
  });
  test("every pose of every figure has its frame", () => {
    for (const k of [...Object.keys(I.KINDS), "mgirl"]) for (const v of I.VARIANTS) {
      const a = I.ART[`${k}_${v}`];
      assert.equal(a.frames.length, I.POSES.length, `${k}_${v}`);
    }
  });
});

// ---- every scene played on a clock of its own, with the show's own stage
// manager and a cast that only keeps where everybody is; `look(people, things)`
// sees it every 200 ms
const TICK = 200;
function fakeDom() {
  const make = document.createElement, style = globalThis.getComputedStyle;
  globalThis.getComputedStyle = () => ({ transform: "none", opacity: "0" });
  document.createElement = (t) => {
    const e = make(t);
    if (t === "canvas") Object.assign(e, { getContext: () => ({ createImageData: () => ({ data: { set() {} } }), putImageData() {} }), toDataURL: () => "" });
    if (t === "template") e.content = { firstChild: make("div") };
    return Object.assign(e, { isConnected: false, insertAdjacentHTML() {}, querySelectorAll: () => [], querySelector: () => null });
  };
  return () => { document.createElement = make; globalThis.getComputedStyle = style; };
}
async function playScene(scene, c, w, look, where = "card") {
  const late = [], actors = [], el = () => Object.assign(document.createElement("div"), { isConnected: true, fl: document.createElement("div") });
  let now = 0;
  const at = (ms, fn) => late.push({ t: now + Math.max(0, ms), fn }), wait = (ms) => new Promise((ok) => at(ms, () => ok(true)));
  const C = {
    halted: false, wait, move: (e, kf, ms) => wait(ms), at: () => ({}),
    actor: (sp, name, o = {}) => { const a = { el: el(), w: sp.w, h: sp.h, name, speed: o.speed || 40, x: -999, y: 0, d: 1 }; actors.push(a); return a; },
    place: (a, x, y, d) => { Object.assign(a, { x, y, d }); }, pose: (a, f, d) => { a.f = f; a.d = d; }, swap() {},
    walk: (a, leg, x) => { a.go = { x0: a.x, x1: x, t: now, ms: (Math.abs(x - a.x) / a.speed) * 1000 }; return wait(a.go.ms).then(() => { a.x = x; a.go = null; return true; }); },
  };
  const fx = () => ({ finished: Promise.resolve() }), run = { stage: document.createElement("div"), later: at, fx, dead: false };
  globalThis.innerWidth = Math.max(w, 390);
  const card = where === "edge" ? null : { l: 0, width: w, left: 0 }, leg = { y: 600 };
  const X = I.stageOf(run, c, C, leg, card);
  X.breathe = X.note = () => {};
  let over = false;
  const done = (where === "edge" ? I.edgeScene(X, scene) : where === "pair" && scene !== "road" ? I.pairScene(X) : I.SCENES[scene](X)).then((ok) => { over = true; assert.notEqual(ok, false, scene); });
  for (let tick = 0; !over && tick < 120000; tick += TICK) {
    for (;;) {
      await new Promise((ok) => setImmediate(ok));
      late.sort((a, b) => a.t - b.t);
      if (over || !late.length || late[0].t > tick) break;
      now = late[0].t;
      late.shift().fn();
    }
    now = tick;
    const on = actors.filter((a) => a.el.style.opacity !== "0" && a.x > -900).map((a) => ({ ...a, x: a.go ? a.go.x0 + Math.sign(a.go.x1 - a.go.x0) * Math.min(Math.abs(a.go.x1 - a.go.x0), ((now - a.go.t) * a.speed) / 1000) : a.x, pose: a.go ? "w" + (Math.floor(now / 260) % 2) : a.at, dy: a.y - leg.y }));
    look(on.filter((a) => a.who), on.filter((a) => !a.who), now, X.P, actors.map((a) => a.name));
  }
  assert.ok(over, `${scene} ends`);
  await done;
}
// a figure's parts as boxes, in the show's own pixels: u from its middle
// (the way it faces), v up from the ground; the thread of copal smoke is nobody's hair
const boxes = new Map();
function partsOf(a, P) {
  const v = a.sheet || I.variantOf(P, a.d, a.is), key = `${a.who} ${a.pose} ${v}`;
  if (boxes.has(key)) return boxes.get(key);
  const rows = I.ART[`${a.who}_${v}`].frames[I.POSE[a.pose]], o = { ...I.lookOpts(v), armless: true };
  const plain = a.who === "mgirl" ? I.motherGirl(a.pose, o) : I.person(a.who, a.pose, o), half = rows[0].length / 2;
  const flame = [], body = [], all = [];
  const each = (R, fn) => R.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") fn(ch, x - half, R.length - 1 - y); }));
  each(rows, (ch, x, y) => { if (/[rfF]/.test(ch)) flame.push([x, y]); if (!/[rfFzEe]/.test(ch)) all.push([x, y]); });
  each(plain, (ch, x, y) => { if (!(a.who === "cop" ? /[rfFzEev]/ : /[rfFzEe]/).test(ch)) body.push([x, y]); });
  const res = { flame, body, all };
  boxes.set(key, res);
  return res;
}
// The clear pixels (the show's own) between the flames of A and the people of B.
const FLAMES = ["stuck", "stub"];
function flameOf(t, chars = /[rfF]/) {
  const R = I.THINGS[t.name]?.frames[t.f] || [], L = [];
  R.forEach((r, y) => [...r].forEach((c, x) => { if (chars.test(c)) L.push([x - r.length / 2, R.length - 1 - y]); }));
  return L;
}
const gaps = new Map();
function gapOf(fa, da, fb, db, dx, dy, key) {
  if (gaps.has(key)) return gaps.get(key);
  let g = 99;
  for (const [x, y] of fa) for (const [u, v] of fb) g = Math.min(g, Math.max(Math.abs(da * (x + 0.5) - dx - db * (u + 0.5)) - 1, Math.abs(y + dy - v) - 1));
  gaps.set(key, g);
  return g;
}
function flameGaps(people, things, P) {
  const res = [];
  const B = people.map((a) => [a, partsOf(a, P)]);
  for (const [a, pa] of B) if (pa.flame.length) for (const [b, pb] of B) {
    const dx = Math.round(b.x - a.x) / 2;
    if (Math.abs(dx) < 40) res.push([gapOf(pa.flame, a.d, pb.body, b.d, dx, 0, [a.who, a.pose, a.is, a.d, b.who, b.pose, b.is, b.d, dx, P.look, P.wind].join()), a, b]);
  }
  for (const t of things) if (FLAMES.includes(t.name)) {
    const fl = flameOf(t, /[rfFz]/); // with its smoke
    if (flameOf(t).length) for (const [b, pb] of B) { const dx = Math.round(b.x - t.x) / 2; if (Math.abs(dx) < 40) res.push([gapOf(fl, t.d, t.name === "stuck" ? pb.all : pb.body, b.d, dx, 0, [t.name, t.f, t.d, b.who, b.pose, b.is, b.d, dx, P.look, P.wind].join()), t, b]); }
  }
  return res;
}
// does a flame lean to the left of the screen (d: the way its picture faces)?
const leansLeft = (flame, d) => {
  const ys = flame.map((p) => p[1]), mid = (y) => { const L = flame.filter((p) => p[1] === y).map((p) => d * (p[0] + 0.5)); return L.reduce((a, b) => a + b, 0) / L.length; };
  return mid(Math.max(...ys)) < mid(Math.min(...ys));
};
describe("the children by day", () => {
  test("they stop at the grandmother's arm and go round behind her and the stand", async () => {
    const undo = fakeDom();
    try {
      for (const w of [230, 300, 374, 508]) {
        let order = null, stopped = false;
        await playScene("waiting", ctx({ phase: "morning" }), w, (people, things, now, P, all) => {
          const gran = people.find((a) => a.who === "gran"), girl = people.find((a) => a.who === "girl"), stand = things.find((t) => t.name === "stand");
          if (girl && gran && stand) order = ["girl", "stand", "gran"].map((k) => all.indexOf(k));
          if (girl && gran?.pose === "take" && girl.x < gran.x - 20) stopped = true;
        });
        assert.ok(order && order[0] < order[1] && order[0] < order[2], `${w}: drawn behind both`);
        assert.ok(stopped, `${w}: held up by her arm`);
      }
    } finally { undo(); }
  });
});
describe("the flames", () => {
  const HAND = 4; // a hand's breadth, in the show's own pixels (a hand is two)
  const WX = { clear: {}, wind: { condition: "windy" }, "wind and frost": { condition: "windy", band: "freezing", temperature: -3 }, "wind and heat": { condition: "windy", temperature: 29 }, rain: { family: "rain", condition: "rainy" }, storm: { family: "storm", condition: "lightning" }, snow: { family: "snow", condition: "snowy", temperature: -3 }, fog: { family: "fog", condition: "fog" }, heat: { temperature: 29 } };
  const PLACES = [[230, "card"], [300, "card"], [345, "card"], [374, "card"], [440, "card"], [508, "card"], [390, "edge"], [800, "edge"], [210, "pair"]];
  for (const [name, o] of Object.entries(WX)) test(`${name}: none within a hand's breadth of hair, hat, cape, blanket or face, in any scene, at any width`, async () => {
    const undo = fakeDom(), bad = new Set(), held = new Set(), planted = new Set(), near = new Set(), out = new Set();
    try {
      for (const [w, where] of PLACES) for (const scene of Object.keys(I.SCENES)) await playScene(scene, ctx(o), w, (people, things, now, P) => {
          // the stacked, unlit stand: no flame and nobody who holds one comes within two body widths of it
          const unlit = things.find((t) => t.name === "stand" && t.f === 0);
          if (unlit) for (const a of [...people, ...things]) {
            const fl = a.who ? partsOf(a, P).flame : a === unlit ? [] : flameOf(a);
            if (!fl.length) continue;
            const reach = Math.min(...fl.map(([x]) => Math.abs(a.x + 2 * a.d * (x + 0.5) - unlit.x)));
            if (Math.abs(a.x - unlit.x) < I.GAP || reach < I.GAP - 12) near.add(`${where} ${w} ${scene}: ${a.who || a.name} ${a.pose || ""} ${Math.round(a.x - unlit.x)} flame ${Math.round(reach)}`);
          }
          // the townswoman's stick, once in her hand, stays there
          const town = scene === "arrival" && where === "card" && people.find((a) => a.who === "townW"), keeper = people.find((a) => a.who === "granE");
          if (keeper && town?.is === "bare") out.add(`${w}: her hand is empty`);
          if (keeper?.is === true && town?.is !== true) out.add(`${w}: the basket's keeper has a light before her neighbour`);
        for (const [g, a, b] of flameGaps(people, things, P)) {
          (a.who ? held : planted).add(scene);
          if (g < HAND) bad.add(`${where} ${w} ${scene}: ${a.who || a.name} ${a.pose || ""} to ${b.who} ${b.pose}: ${g}`);
        }
        if (!P.wind) return;
        for (const a of people) { const f = partsOf(a, P).flame; if (f.length && !leansLeft(f, a.d)) bad.add(`${where} ${w} ${scene}: ${a.who} ${a.pose} upright in the wind`); }
        for (const t of things) { const f = flameOf(t); if (f.length && t.name !== "stand" && !leansLeft(f, t.d)) bad.add(`${where} ${w} ${scene}: ${t.name} upright in the wind`); }
      }, where);
    } finally { undo(); }
    assert.deepEqual([...bad].slice(0, 12), []);
    assert.deepEqual([...near].slice(0, 12), [], "nobody with a flame by the unlit stand");
    assert.deepEqual([...out], [], "a stick stays in the hand, and lights only at another's flame");
    for (const s of ["road", "road-dawn", "arrival", "new-fire"]) assert.ok(held.has(s), `${s}: flames are held`);
    assert.equal(planted.has("song"), name !== "storm", "sticks stand in the ground at the song, but not in a storm");
  });
  test("the girl keeps her burning stick while she takes the tortilla and eats", () => {
    for (const p of ["low", "s0", "s1"]) assert.ok(/[rfF]/.test(I.ART.girl_dry.frames[I.POSE[p]].join("")), p);
  });
});
