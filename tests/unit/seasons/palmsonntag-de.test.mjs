// Palmsonntag (Germany): the window on the calendar (Western Palm Sunday,
// one day), the scene of each part of the day, what the weather changes, and
// the sprite rules (the bundle on its pole taller than the child, the plain
// cross, the priest without a face, no donkey).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("palmsonntag-de");
const { ART, CROSS, CROSS_AT, TWIG, TWIG_AT, PRIEST, PRIEST_AT, CHURCH, DOORWAY, LEAN, LEAN_OF, THIN, BEAR_W, BEAR_H, SNOW_H, WET_W, WET_H, MODES, KINDS, LOOK_TURNS, bundle, bear, bearTall, child, plan, afternoon, flipFor, wayTo, sheetOf } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const count = (f, ch) => f.join("").split(ch).length - 1;
const top = (rows) => rows.findIndex((r) => /[^.]/.test(r));
const bottom = (rows) => rows.length - 1 - [...rows].reverse().findIndex((r) => /[^.]/.test(r));
const ctx = (o = {}) => ({ part: "day", phase: "morning", family: "clear", band: "mild", condition: "sunny", ...o });
const SAMPLES = { 2027: [3, 21], 2028: [4, 9], 2029: [3, 25], 2030: [4, 14], 2031: [4, 6] };

describe("Palmsonntag on the calendar", () => {
  test("Palm Sunday, Western Easter − 7, in the research's sample years", () => {
    for (const [y, [m, d]] of Object.entries(SAMPLES)) {
      const n = T.DAY.num(+y, m, d);
      assert.deepEqual(beat(+y, m, d), ["palmsonntag-de", "day", 0], `${y}-${m}-${d}`);
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
    }
  });
  test("one day: no lead-up and no afterglow", () => {
    for (const [y, [m, d]] of Object.entries(SAMPLES)) {
      const n = T.DAY.num(+y, m, d);
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y}: Saturday`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y}: Monday`);
    }
  });
  test("through the card with the others switched off; its own switch turns it off", () => {
    const at = (date, cfg = only("palmsonntag-de")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-21"), ["palmsonntag-de", "day"]);
    assert.equal(at("2027-03-21", { seasons: { ...only("palmsonntag-de").seasons, "palmsonntag-de": false } }), null);
  });
});

describe("Palmsonntag: the scene of each part of the day", () => {
  test("small hours and dawn wait, the morning goes to church, the afternoon is at home, dusk and night by the lamp", () => {
    const scene = (phase, rising) => plan(ctx({ phase, rising })).scene;
    assert.equal(scene("night", true), "waiting");
    assert.equal(scene("dawn"), "waiting");
    assert.equal(scene("morning"), "church");
    assert.equal(scene("afternoon"), "home");
    assert.equal(scene("dusk"), "lamp");
    assert.equal(scene("night", false), "lamp");
  });
  test("the afternoon: the twig first, the visit once and never before it, then quiet looks at the twig by turns", () => {
    assert.equal(afternoon({}), "tuck");
    assert.equal(afternoon({ visit: true }), "tuck", "without the twig up, always the twig");
    assert.equal(afternoon({ twig: true }), "visit");
    const rest = Array.from({ length: 12 }, (_, i) => afternoon({ twig: true, visit: true }, i));
    assert.ok(!rest.includes("visit") && !rest.includes("tuck"));
    assert.deepEqual([...new Set(rest)], LOOK_TURNS);
    assert.ok(LOOK_TURNS.length >= 3);
    for (let i = 1; i < rest.length; i++) assert.notEqual(rest[i], rest[i - 1], "never the same look twice running");
  });
  test("a grown-up looks in during the small hours, a child at dawn", () => {
    assert.equal(plan(ctx({ phase: "night", rising: true })).who, "mother");
    assert.equal(plan(ctx({ phase: "dawn" })).who, "girl");
  });
  test("weather: rain under an umbrella, snow held higher, wind streaming; a storm hurries", () => {
    const mode = (family, condition) => plan(ctx({ family, condition })).mode;
    assert.equal(mode("rain", "rainy"), "rain");
    assert.equal(mode("storm", "lightning-rainy"), "rain");
    assert.equal(mode("snow", "snowy"), "snow");
    assert.equal(mode("partly", "windy"), "wind");
    assert.equal(mode("clear", "sunny"), "calm");
    assert.equal(mode("fog", "fog"), "calm");
    assert.equal(mode("exceptional", "exceptional"), "calm");
  });
  test("a storm and wild weather hurry the walkers, never those at home", () => {
    const calm = plan(ctx());
    for (const [family, condition] of [["storm", "lightning"], ["exceptional", "exceptional"]]) {
      const p = plan(ctx({ family, condition }));
      assert.ok(p.speed > calm.speed, family);
      assert.equal(p.indoors, calm.speed, family);
    }
  });
  test("the lamp is lit from dusk, at night and in fog; the bundle is by the door until the afternoon", () => {
    const lit = (o) => plan(ctx(o)).lit;
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk", "night"].map((phase) => lit({ phase })), [false, false, false, true, true]);
    assert.ok(lit({ phase: "afternoon", family: "fog", condition: "fog" }));
    const by = (phase, rising) => plan(ctx({ phase, rising })).bundle;
    assert.deepEqual([by("night", true), by("dawn"), by("afternoon"), by("dusk"), by("night", false)], [true, true, true, false, false]);
  });
  test("the wind blows one way: ribbons ahead on the way to church, behind on the way back", () => {
    for (const s of [1, -1]) {
      assert.equal(sheetOf({ mode: "wind" }, "boy", s, s), "boy_ahead");
      assert.equal(sheetOf({ mode: "wind" }, "boy", -s, s), "boy_back");
    }
    assert.equal(sheetOf({ mode: "rain" }, "lad", -1, 1), "lad_rain");
  });
  test("a door faces the side with room", () => {
    assert.equal(flipFor({ x: 300, w: 60 }, 0, 400, 130), false);
    assert.equal(flipFor({ x: 20, w: 60 }, 0, 400, 130), true);
  });
  test("the way to church starts on another card when one is near, and always ends at the door", () => {
    const card = (el, l, r, top, room = 200) => ({ el, l, r, top, room });
    const home = card("home", 400, 800, 500), near = card("near", 0, 380, 500), above = card("above", 400, 800, 300);
    const two = wayTo([home, near], home, 1, 700, 70, 1280, 800);
    assert.deepEqual(two.map((L) => L.c.el), ["near", "home"]);
    assert.ok(two[0].x1 > two[0].x0, "towards the church");
    assert.equal(two[1].x1, 700);
    assert.equal(wayTo([home, above], home, 1, 700, 70, 1280, 800)[0].c.el, "above");
    // no other card, or none with room for a tall bundle: along its own
    for (const cards of [[home], [home, { ...near, room: 60 }]]) assert.deepEqual(wayTo(cards, home, -1, 500, 70, 1280, 800).map((L) => [L.c.el, L.x1]), [["home", 500]]);
  });
});

describe("Palmsonntag: sprites", () => {
  test("the bundle: silver catkins, box, coloured ribbons on a long pole", () => {
    for (const w of ["calm", "ahead", "back", "rain"]) {
      const b = bundle(w);
      assert.ok(count(b, "n") >= 8 && count(b, "Q") >= 15, `${w}: catkins and box`);
      for (const ch of ["r", "u"]) assert.ok(count(b, ch) >= 3, `${w}: a ${ch} ribbon`);
      assert.ok(b.slice(15).every((r) => r[12] === "x"), `${w}: the pole`);
    }
  });
  test("the bundle is taller than the child, is held in two hands clear of the ground and reaches twice as high, in every weather", () => {
    const tall = child("boy").length;
    assert.ok(LEAN.every((f) => bottom(f) - top(f) + 1 > 1.5 * tall));
    for (const k of KINDS) for (const m of MODES) {
      const f = bear(k, m, 5), col = m === "rain" ? 20 : 12, end = Math.max(...f.map((r, y) => (r[col] === "x" ? y : -1)));
      assert.ok(end < f.length - 3, `${k} ${m}: the pole's end above the ground`);
      assert.ok(f.length - f.findIndex((r) => /[QC]/.test(r)) >= 1.8 * tall, `${k} ${m}: high above the child`);
      const hands = f.filter((r, y) => y > f.length - 16 && r[col] === "s").length;
      assert.equal(hands, 2, `${k} ${m}: two hands on the pole`);
    }
  });
  // (with the arms raised a sleeve is at the chin's height)
  test("no ribbon crosses the child's face", () => {
    for (const k of KINDS) for (const m of ["calm", "ahead", "back", "snow"]) for (let f = 0; f < (m === "snow" ? 10 : 7); f++) {
      const face = bear(k, m, f).slice(-13, m === "snow" && f < 7 ? -11 : -10).map((r) => r.slice(7, 12)).join("");
      assert.ok(!/[uyhr]/.test(face.replaceAll("y", k === "lad" ? "" : "y")), `${k} ${m} ${f}`);
    }
  });
  test("every walker's frames: one size per weather; rain brings the umbrella", () => {
    for (const k of KINDS) for (const m of MODES) {
      const frames = ART[`${k}_${m}`].frames;
      assert.equal(frames.length, m === "rain" || m === "snow" ? 10 : 7);
      for (const f of frames) assert.deepEqual([f[0].length, f.length], m === "rain" ? [WET_W, WET_H] : [BEAR_W, m === "snow" ? SNOW_H : BEAR_H], `${k} ${m}`);
    }
    assert.ok(count(bear("boy", "rain", 5).slice(0, 8), "u") > 40, "the umbrella over the bundle");
  });
  test("in snow the bundle is held up at arm's length, plainly higher than on a clear day, and lowered at the church door", () => {
    // rows from the ground to the top of the bundle and to the pole's end
    const high = (m, f) => { const g = bear("boy", m, f); return [g.length - top(g), g.length - Math.max(...g.map((r, y) => (r[12] === "x" ? y : -1)))]; };
    const calm = high("calm", 5);
    for (const f of [0, 1, 2, 3, 5]) { const [t, e] = high("snow", f); assert.ok(t >= calm[0] + 5 && e >= calm[1] + 5, `frame ${f}: ${t}, ${e} against ${calm}`); }
    for (const f of [7, 8, 9]) assert.deepEqual(high("snow", f), calm, `frame ${f}: lowered`);
  });
  test("a grown-up carries the bundle as the children do: two hands, clear of the ground, nothing over the face", () => {
    for (const m of ["calm", "ahead", "snow", "rain"]) for (let f = 0; f < 7; f++) {
      const g = bearTall(m, f), head = g.length - 21;
      assert.equal(g.filter((r, y) => y > head + 5 && r[12] === "s").length, 2, `${m} ${f}: two hands`);
      assert.ok(Math.max(...g.map((r, y) => (r[12] === "x" ? y : -1))) < g.length - 5, `${m} ${f}: the pole's end above the ground`);
      const face = g.slice(head + 2, head + 6).map((r) => r.slice(6, 11)).join("");
      assert.ok(/^[sak.]+$/.test(face) && face.includes("k"), `${m} ${f}: the face is clear (${face})`);
      assert.ok(g.slice(0, head).join("").match(/[Qn]/g).length > 40, `${m} ${f}: the bunch over the head`);
    }
  });
  test("the bundle by the door: thinner once a twig is taken, in every weather, and no snow on it under the eaves", () => {
    for (const m of ["calm", "wind", "rain", "snow"]) assert.ok(count(LEAN[LEAN_OF[m] + THIN], "n") < count(LEAN[LEAN_OF[m]], "n"), m);
    assert.equal(LEAN_OF.snow, LEAN_OF.calm);
  });
  test("the umbrella is folded at the door", () => {
    for (const k of KINDS) assert.equal(count(bear(k, "rain", 9).slice(0, 7), "u"), 0, k);
  });
  test("the doorway takes a child with its bundle, the priest stands beside it", () => {
    const [a, b] = DOORWAY, open = CHURCH[0].filter((r) => r.slice(a + 4, b - 3) === "K".repeat(b - a - 7)).length;
    assert.ok(b - a + 1 >= child("boy")[0].length, "wide enough");
    for (const [m, i] of [["calm", 5], ["snow", 9]]) { const f = bear("boy", m, i); assert.ok(open >= f.length - top(f), `high enough: ${m}`); }
    assert.ok(PRIEST_AT > b + 1, "clear of the opening");
    assert.ok(CHURCH[0].slice(-20).every((r) => !r.slice(PRIEST_AT + 1, PRIEST_AT + 9).includes("K")), "and of the windows");
  });
  test("the twig stands behind the cross, on both sides of it and never over it", () => {
    const dx = CROSS_AT[0] - TWIG_AT[0], dy = CROSS_AT[1] - TWIG_AT[1];
    CROSS.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") for (const i of [-1, 0, 1]) assert.ok([".", undefined].includes(TWIG[y + dy]?.[x + dx + i]), "a gap of wall round the cross"); }));
    const mid = dx + CROSS[0].length / 2, side = (f) => TWIG.reduce((n, r) => n + [...r].filter((c, x) => /[eQq]/.test(c) && f(x)).length, 0);
    assert.ok(side((x) => x < mid - 1) >= 8 && side((x) => x > mid) >= 15);
  });
  test("the cross is plain; the priest has no face detail; the church carries its cross; no donkey", () => {
    assert.deepEqual([CROSS[0].length, CROSS.length], [8, 13]);
    assert.ok(/^[.a]+$/.test(CROSS.join("")));
    assert.ok(PRIEST[0].every((r) => !r.includes("k")), "no eyes, no mouth");
    assert.ok(CHURCH.every((f) => count(f.slice(0, 3), "C") === 5));
    assert.ok(!Object.keys(ART).some((n) => /donkey|esel|christ/i.test(n)));
  });
});
