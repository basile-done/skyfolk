// Feux de la Saint-Jean: the window on the calendar (lead-up 22 Jun, the two
// days 23–24 Jun), the scene of each part and phase, what the weather
// changes, the ring round the fire and the sprite rules (no child, nothing on
// the fire).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "saint-jean-fr";
const S = T.season(ID);
const { ART, CAST, FIRE, BURN, PILE, LOOK, F, sceneOf, plan, pileAt, ringSpot, handLink, HANDS, ringRx, dancersOf, stepAside, EDGE, layout, STAND_AT, LEAP, leapPath, RY, CY, HEARTH, UP, H, GROUND } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, dayIndex, phase, o = {}) => ({ part, dayIndex, phase, rising: phase === "dawn" || phase === "morning", family: "clear", condition: "sunny", band: "mild", ...o });
const PHASES = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("saint-jean-fr on the calendar", () => {
  test("lead-up 22 Jun, the days 23 and 24 Jun, nothing on 21 or 25, every year", () => {
    for (let y = 2027; y <= 2040; y++) {
      assert.equal(beat(y, 6, 21), null, `${y}-06-21`);
      assert.deepEqual(beat(y, 6, 22), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 6, 23), [ID, "day", 0]);
      assert.deepEqual(beat(y, 6, 24), [ID, "day", 1]);
      assert.equal(beat(y, 6, 25), null, `${y}-06-25`);
    }
  });
  test("through the card with the others off; switched off by seasons", () => {
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-06-22"), [ID, "lead"]);
    assert.deepEqual(at("2027-06-24"), [ID, "day"]);
    assert.equal(at("2027-06-24", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("facts: France, nationwide, snow caps", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.since, "0.3.4");
  });
});

describe("saint-jean-fr: the scenes", () => {
  const row = (part, d) => PHASES.map(([phase, rising]) => sceneOf(ctx(part, d, phase, { rising })));
  test("small hours, dawn, morning, afternoon, dusk, evening of each date", () => {
    assert.deepEqual(row("lead", 0), ["watch", "gather", "gather", "gather", "gather", "watch"]);
    assert.deepEqual(row("day", 0), ["stands", "crown", "crown", "crown", "light", "dance"]);
    assert.deepEqual(row("day", 1), ["embers", "herbs", "ashes", "door", "door", "door"]);
  });
  test("the pile grows through the 22nd and is never lower than before, to the last bundle on the 23rd", () => {
    const row = [...PHASES.map(([phase, rising]) => pileAt(ctx("lead", 0, phase, { rising }))), ...PHASES.map(([phase, rising]) => pileAt(ctx("day", 0, phase, { rising })))];
    for (let i = 0; i < row.length; i++) {
      assert.ok(row[i][0] <= row[i][1], `part ${i}`);
      if (i) assert.ok(row[i][0] >= row[i - 1][1] - 1 && row[i][0] >= row[i - 1][0], `part ${i} starts at ${row[i][0]} after ${row[i - 1]}`);
    }
    assert.deepEqual(row[0], [1, 1], "the first wood");
    assert.equal(row[5][1], 8, "the whole pile in the evening of the 22nd");
    assert.deepEqual(row[7], [8, 9], "the last bundle on the 23rd");
    // every bundle that lands makes a bigger picture
    const lit = (f) => f.join("").replace(/\./g, "").length;
    for (let i = 1; i < PILE.length; i++) assert.ok(lit(PILE[i]) > lit(PILE[i - 1]), `level ${i + 1}`);
  });
  test("rain: canvas over the pile at dusk, a canvas roof and hoods at night; storm too", () => {
    for (const family of ["rain", "storm"]) {
      const dusk = plan(ctx("day", 0, "dusk", { family })), night = plan(ctx("day", 0, "night", { family, rising: false }));
      assert.deepEqual([dusk.cover, night.roof, night.wet], [true, true, true]);
    }
    const dry = plan(ctx("day", 0, "dusk"));
    assert.deepEqual([dry.cover, dry.roof], [false, false]);
  });
  test("wind, heat, fog, snow and the water on the herbs", () => {
    assert.equal(plan(ctx("day", 0, "night", { condition: "windy" })).fire, "wind");
    assert.equal(plan(ctx("day", 0, "night", { band: "hot" })).fire, "small");
    assert.equal(plan(ctx("day", 0, "night", { family: "rain", condition: "rainy" })).fire, "low");
    assert.ok(plan(ctx("day", 0, "night", { band: "hot" })).revMs > plan(ctx("day", 0, "night")).revMs);
    assert.ok(plan(ctx("day", 0, "night", { family: "fog" })).glow > plan(ctx("day", 0, "night")).glow);
    assert.equal(plan(ctx("day", 1, "dawn")).water, "dew", "dew on a fair dawn too");
    assert.equal(plan(ctx("day", 1, "dawn", { family: "rain" })).water, "rain");
    assert.equal(plan(ctx("day", 1, "dawn", { family: "snow" })).water, "frost");
  });
});

// ---- pictures laid over each other, pixel by pixel (screen px; a painted
// cell is 2 px, and an outlined sprite is a cell larger on every side)
const cells = (rows, ring = true) => {
  const h = rows.length, w = rows[0].length, on = (x, y) => y >= 0 && y < h && x >= 0 && x < w && rows[y][x] !== ".", list = [];
  for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) if (on(x, y) || (ring && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1)))) list.push([2 * (x + 1), 2 * (y + 1)]);
  return { list, w: 2 * (w + 2), h: 2 * (h + 2) };
};
// The pixels of a picture (its middle at cx, its foot at y) and gap px round
// them, as a Set of keys with their bounds.
const KEY = (x, y) => (y + 500) * 4000 + x + 1000;
const laid = (c, cx, foot, gap = 0, into = { set: new Set(), l: Infinity, t: Infinity, r: -Infinity, b: -Infinity }) => {
  const x0 = Math.round(cx - c.w / 2), y0 = Math.round(foot - c.h);
  for (const [x, y] of c.list) for (let dx = -gap; dx <= 1 + gap; dx++) for (let dy = -gap; dy <= 1 + gap; dy++) into.set.add(KEY(x0 + x + dx, y0 + y + dy));
  into.l = Math.min(into.l, x0 - gap); into.t = Math.min(into.t, y0 - gap); into.r = Math.max(into.r, x0 + c.w + gap); into.b = Math.max(into.b, y0 + c.h + gap);
  return into;
};
// Does any pixel of the picture lie on that area?
const near = (area, c, cx, foot) => {
  const x0 = Math.round(cx - c.w / 2), y0 = Math.round(foot - c.h);
  if (x0 >= area.r || x0 + c.w <= area.l || y0 >= area.b || foot <= area.t) return false;
  return c.list.some(([x, y]) => [0, 1].some((dx) => [0, 1].some((dy) => area.set.has(KEY(x0 + x + dx, y0 + y + dy)))));
};
const WEATHERS = Object.entries({ dry: {}, wind: { condition: "windy" }, rain: { family: "rain", condition: "rainy" }, storm: { family: "storm", condition: "lightning-rainy" }, snow: { family: "snow", condition: "snowy" }, fog: { family: "fog", condition: "fog" }, hot: { band: "hot" }, freezing: { band: "freezing" } })
  .map(([name, o]) => [name, plan(ctx("day", 0, "night", o))]);

describe("saint-jean-fr: the ring round the fire", () => {
  test("over a whole turn, in every weather and at both widths, no dancer, hood, hat or joined hand comes nearer than a pixel to the flames", () => {
    const N = 192;
    for (const [name, p] of WEATHERS) for (const w of [188, 148]) {
      const fx = w / 2, n = dancersOf(w, p), rx = ringRx(w, p), dir = p.wind ? 1 : 0;
      const shapes = [LOOK[p.fire], LOOK[p.fire] + FIRE.length / 2].map((k) => cells(FIRE[k])), fire = laid(shapes[1], fx, HEARTH, 0, laid(shapes[0], fx, HEARTH));
      const wide = laid(shapes[1], fx, HEARTH, 1, laid(shapes[0], fx, HEARTH, 1));
      const who = CAST.map((c) => [0, 1, 2, 3].map((f) => [cells(ART[`${c.id}Ring`].frames[f]), cells(ART[`${c.id}Hood`].frames[f], false)]));
      for (let k = 0; k < N; k++) {
        const spots = Array.from({ length: n }, (_, i) => ringSpot(i, n, (2 * Math.PI * k) / N, rx, RY, dir));
        spots.forEach((s, i) => {
          for (const f of s.front ? [2, 3] : [0, 1]) for (const c of who[i][f].slice(0, p.wet ? 2 : 1)) {
            // the hood's cells lie on the outlined grid already: one cell in
            const foot = CY + s.y + s.hop + 2, mid = fx + s.x;
            assert.ok(!near(wide, c.w > 36 ? { ...c, w: 36, h: 38, list: c.list.map(([x, y]) => [x - 2, y - 2]) } : c, mid, foot), `${name}, ${w} px, turn ${k}/${N}: dancer ${i} at ${s.x.toFixed()},${s.y.toFixed()}`);
          }
          if (dir && i === n - 1) return;
          const l = handLink(s, spots[(i + 1) % n]), a = (l.deg * Math.PI) / 180;
          for (let t = 0; t <= l.len; t++) for (let e = -4; e <= 4; e++) assert.ok(!fire.set.has(KEY(Math.round(fx + l.x + t * Math.cos(a)), Math.round(CY + l.y + t * Math.sin(a)) + e)), `${name}, ${w} px, turn ${k}/${N}: the hands of ${i} and ${(i + 1) % n}`);
        });
      }
    }
  });
  test("a closed ring reads as one: dancers on every side of the fire, all of them in the picture", () => {
    for (const w of [188, 148]) for (let k = 0; k < 48; k++) {
      const spots = Array.from({ length: 8 }, (_, i) => ringSpot(i, 8, (2 * Math.PI * k) / 48, ringRx(w), RY));
      for (const side of [(s) => s.x < -20, (s) => s.x > 20, (s) => s.y < -12, (s) => s.y > 12]) assert.ok(spots.filter(side).length >= 2, `${w} px, turn ${k}`);
      for (const s of spots) {
        assert.ok(CY + s.y + s.hop - 36 >= 0 && CY + s.y + 2 <= H, "inside the box, top and bottom");
        assert.ok(w / 2 + s.x - 18 >= 0 && w / 2 + s.x + 18 <= w, "inside the box, left and right");
      }
    }
  });
  test("in wind an open curve wholly to windward of the flames, inside the green", () => {
    const p = plan(ctx("day", 0, "night", { condition: "windy" }));
    for (const w of [188, 148]) for (let k = 0; k < 48; k++) for (let i = 0; i < dancersOf(w, p); i++) {
      const s = ringSpot(i, dancersOf(w, p), (2 * Math.PI * k) / 48, ringRx(w, p), RY, 1);
      assert.ok(s.x + 18 <= -17 - 4, `${w} px: dancer ${i} ends ${(s.x + 18).toFixed()} px from the fire's middle`);
      assert.ok(w / 2 + s.x - 18 >= 0);
    }
  });
  test("a dancer comes and goes straight out on its own side, see-through at the edge only, never nearer to the fire than its place in the ring", () => {
    for (const [, p] of WEATHERS) for (const w of [188, 148]) for (let k = 0; k < 48; k++) for (let i = 0; i < dancersOf(w, p); i++) {
      const { x } = ringSpot(i, dancersOf(w, p), (2 * Math.PI * k) / 48, ringRx(w, p), RY, p.wind ? 1 : 0), { to, solid } = stepAside(x, w / 2, p.wind);
      assert.equal(Math.abs(x + to).toFixed(3), (w / 2).toFixed(3), "to the green's edge");
      assert.ok(Math.abs(x) < 1e-9 || Math.sign(to) === Math.sign(x), `from ${x.toFixed()} by ${to.toFixed()}`);
      assert.ok(Math.abs(x + to * solid) >= Math.min(w / 2 - EDGE, Math.abs(x)) - 1e-9, "solid until the edge");
    }
  });
  test("joined hands run from one dancer's hand to the next", () => {
    const a = { x: -30, y: 0, hop: 0 }, b = { x: 30, y: 0, hop: 0 }, l = handLink(a, b);
    assert.deepEqual([l.x, l.y], [a.x + HANDS.x, HANDS.y]);
    assert.equal(l.len, b.x - a.x - 2 * HANDS.x);
    assert.equal(l.deg, 0);
  });
});

describe("saint-jean-fr: the jump", () => {
  test("run-up, take-off, flight and landing: no pixel of the couple on the embers, and always above them when over them", () => {
    const embers = laid(cells(ART.embers.frames[0]), 0, 0, 1), top = -cells(ART.embers.frames[0]).h, half = cells(ART.embers.frames[0]).w / 2;
    for (const d of [1, -1]) for (const [who, how, k] of [["me", "lead", 0], ["him", "led", LEAP.gap]]) {
      const pic = (f) => { const c = cells(ART[who].frames[f]); return d > 0 ? c : { ...c, list: c.list.map(([x, y]) => [c.w - 2 - x, y]) }; };
      const at = (f, x, up, what) => {
        assert.ok(!near(embers, pic(f), x, 2 - up), `${who}, ${what}: ${x.toFixed()} px from the middle, ${up.toFixed()} px up`);
        if (Math.abs(x) < half + 7) assert.ok(2 - up < top, `${who}, ${what}: feet above the embers at ${x.toFixed()}`);
      };
      const x0 = -d * (LEAP.a + k), path = leapPath(x0, d);
      // the run: up the green from the card's edge, wherever that is
      for (const back of [70, 90, 140]) for (let t = 0; t <= 1; t += 0.02) for (const f of [F.run[how], F.run[how] + 1]) { const from = -d * (back - LEAP.gap + k); at(f, from + (x0 - from) * t, -UP * (1 - t), "running"); }
      for (let i = 0; i < path.length - 1; i++) for (let t = 0; t <= 1; t += 0.05) at(F.leap[how], path[i].x + (path[i + 1].x - path[i].x) * t, path[i].up + (path[i + 1].up - path[i].up) * t, "in the air");
      for (const x of [x0, path[path.length - 1].x]) for (const f of [F.stand, F.pair[how]]) at(f, x, 0, "standing");
      assert.ok(path.some((q) => Math.abs(q.x) < 8 && q.up > 30), "over the middle of the embers");
    }
  });
  test("both land with their feet on the card at every width, also in wind", () => {
    for (const [, p] of WEATHERS) for (const w of [188, 148]) assert.ok(w / 2 + LEAP.a + LEAP.gap <= w - 4, `${w}`); // the card reaches 4 px past the green, their way ends 8 px in
  });
  test("at the highest the couple stay inside the green's box, and hold hands", () => {
    assert.ok(HEARTH + 2 - LEAP.lift - 38 >= 0);
    const skin = (f, x) => ART.me.frames[f].some((r) => r[x] === "s");
    for (const k of ["pair", "leap"]) assert.ok(skin(F[k].lead, 0) && skin(F[k].led, 13), k);
    assert.ok(LEAP.gap <= 28, "their hands meet");
  });
});

describe("saint-jean-fr: the green of the 24th", () => {
  test("the grey ring lies where the fire was, and the herbs, the bed and the house beside it on the day's side", () => {
    for (const w of [188, 148]) for (const s of [1, -1]) {
      const G = layout(w, s), off = (x) => s * (x - w / 2);
      assert.equal(G.ash, w / 2);
      const bed = cells(ART[w > 170 ? "bed" : "bedNarrow"].frames[0]).w / 2;
      for (const [x, half] of [[G.bed, bed], [G.door, 26], ...G.tufts.map((t) => [t, 12])]) { assert.ok(off(x) - half >= 18, "clear of the ring's middle"); assert.ok(off(x) + half <= w / 2 + 2, "on the green"); }
    }
    assert.ok(Math.abs(ART.ash.frames[0][0].length - FIRE[0][0].length) <= 8, "no larger than the fire was");
    assert.equal(GROUND, H - 4);
  });
  test("she scatters the ash from between the ring and the bed, on neither", () => {
    // how far a picture reaches from its middle, px
    const reach = (f) => 2 * Math.max(...f.flatMap((r) => [...r].flatMap((c, x) => (c === "." ? [] : [Math.abs(x + 0.5 - f[0].length / 2) + 0.5]))));
    const ash = reach(ART.ash.frames[0]), feet = reach(ART.me.frames[F.stand].slice(-4));
    for (const w of [188, 148]) {
      const bed = Math.abs(layout(w, 1).bed - w / 2) - cells(ART[w > 170 ? "bed" : "bedNarrow"].frames[0]).w / 2;
      assert.ok(bed >= ash, `${w} px: the bed begins ${bed} px from the middle, the ring ends at ${ash}`);
      assert.ok(STAND_AT + feet + 2 <= bed, `${w} px: her feet end at ${STAND_AT + feet + 2}, the bed begins at ${bed}`);
      assert.ok(STAND_AT - feet >= ash, `${w} px: her feet begin at ${STAND_AT - feet}, the ring ends at ${ash}`);
    }
  });
  test("three pickings: flowers for each of them, none after the third", () => {
    const flowers = ART.tuft.frames.map((f) => f.join("").replace(/[^yn]/g, "").length);
    assert.equal(flowers.length, 4);
    for (let i = 1; i < 4; i++) assert.ok(flowers[i] < flowers[i - 1], String(flowers));
    assert.equal(flowers[3], 0);
  });
});

describe("saint-jean-fr: the pictures", () => {
  // the figure's own rows: from the top of its head or hat to its shoes
  const tall = (f) => f.length - f.findIndex((r) => /[^.]/.test(r));
  test("all adults of one height; the villager and her partner lead the cast", () => {
    assert.deepEqual(CAST.slice(0, 2).map((p) => p.id), ["me", "him"]);
    for (const p of CAST) for (const f of [ART[p.id].frames[F.stand], ART[`${p.id}Ring`].frames[0]]) assert.equal(tall(f) - (p.hat ? 1 : 0), 16, p.id);
  });
  test("the light holds steady: both shapes of every fire hold the same lit pixels, within one in twenty", () => {
    const light = (f) => f.join("").replace(/[^EFR]/g, "").length;
    for (const [sheet, n] of [[FIRE, 10], [BURN, 18]]) {
      assert.equal(sheet.length, n);
      for (let k = 0; k < n / 2; k++) { const a = light(sheet[k]), b = light(sheet[k + n / 2]); assert.ok(Math.abs(a - b) <= Math.max(a, b) / 20 + 1, `frames ${k} and ${k + n / 2}: ${a} and ${b}`); }
    }
    for (const f of FIRE) assert.ok(f.length <= 12 && f[0].length <= 15, "a small fire");
  });
  test("the pile alight keeps its wood in the picture; the flames start small at the foot", () => {
    const count = (f, re) => f.join("").replace(re, "").length;
    const grown = [0, 3, 6].map((k) => count(BURN[k], /[^EF]/g));
    assert.ok(grown[0] < 40 && grown[0] < grown[1] && grown[1] < grown[2], String(grown));
    for (const f of BURN) assert.ok(count(f, /[^tqa]/g) > 120, "wood");
    BURN[0].forEach((r, y) => { if (/[EF]/.test(r)) assert.ok(y >= 24 && r.search(/[EF]/) < 8, "at the foot, on her side"); });
  });
});
