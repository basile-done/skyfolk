// Pročka: the day on the calendar (Orthodox Easter −49, no lead-up, no
// afterglow), the scene of every cell, the plan in every weather, the torch's
// circle against every whirler's figure as drawn (outline and glow included),
// how the evening's torches burn down, the ring of dancers, and the pictures.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "procka-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (n) => { const b = T.resolveDate(n, [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...extra });
const all = [];
for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx({ family, condition, band, phase, rising }));

describe("Pročka on the calendar", () => {
  const DATES = { 2027: [3, 14], 2028: [2, 27], 2029: [2, 18], 2030: [3, 10], 2031: [2, 23] };
  test("2027 to 2031: the Sunday only, nothing the day before or after", () => {
    for (const [y, [m, d]] of Object.entries(DATES)) {
      const n = T.DAY.num(+y, m, d);
      assert.equal(beat(n - 1), null, `${y} Saturday`);
      assert.deepEqual(beat(n), [ID, "day", 0], `${y}`);
      assert.equal(beat(n + 1), null, `${y} Monday`);
    }
  });
  test("the facts: a regional show of its calendar, one day, snow caps, its other names", () => {
    assert.deepEqual(S.date.how.slice(0, 2), ["orthodoxEaster", -49]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Sirinićka Župa"]);
    assert.equal(S.name, "Pročka");
    assert.deepEqual(S.aka, ["Прочка", "Bele poklade"]);
    assert.equal(S.snowCaps, true);
  });
});

describe("the story", () => {
  test("a scene for every cell, the unknown rising an evening", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })).scene), ["quiet", "quiet", "procession", "kolo", "torches", "circles"]);
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "circles");
  });
  test("collars up and the drum under its cloth in rain, storm and snow only; they hurry in wild weather; a slower file in heat", () => {
    for (const c of all) {
      const p = I.plan(c), rough = ["rain", "storm", "snow"].includes(c.family);
      assert.equal(p.collars, rough);
      assert.equal(p.cover, rough);
      assert.equal(p.snow, c.family === "snow");
      assert.equal(p.hurry, c.family === "storm" || c.family === "exceptional");
      assert.equal(p.speed, c.band === "hot" ? 40 : 52);
    }
  });
  test("the banner hangs in rain, stirs in a breeze and streams in wind", () => {
    assert.deepEqual([I.CLOTH_OF(0, 0), I.CLOTH_OF(0, 1)], [0, 0]);
    assert.deepEqual([I.CLOTH_OF(1, 0), I.CLOTH_OF(1, 1)], [1, 2]);
    assert.deepEqual([I.CLOTH_OF(3, 0), I.CLOTH_OF(3, 1)], [3, 4]);
  });
  test("the party: a bearer, a drummer, the bride between two horned lads, a horse with a carriage", () => {
    assert.deepEqual(I.PARTY, ["bearer", "drummer", "hornA", "bride", "hornB", "team"]);
  });
  test("the one who slips on ice is one of the party, never the bride", () => {
    assert.ok(I.PARTY.includes(I.SLIPS));
    assert.notEqual(I.SLIPS, "bride");
  });
  test("every scene has its own list of what it stands on the cards, none shared", () => {
    assert.deepEqual(Object.keys(I.STANDS).sort(), [...new Set(Object.values(I.SCENES))].sort());
    const list = Object.values(I.STANDS).flat();
    assert.equal(new Set(list).size, list.length);
  });
  test("the evening's torches burn down with the time since they were first seen, and stay low", () => {
    assert.equal(I.burnLevel(0), 1);
    assert.equal(I.burnLevel(I.BURN), I.LOW);
    assert.equal(I.burnLevel(I.BURN * 50), I.LOW);
    for (let t = 0, last = 1; t <= I.BURN; t += 1000) { const l = I.burnLevel(t); assert.ok(l <= last && last - l < 0.02, `${t}`); last = l; }
  });
  test("in the evening as many torches as the dusk showed houses, two to four", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 9].map(I.torchesFor), [2, 2, 2, 3, 4, 4]);
  });
  test("a standing scene is drawn anew when snow, rain or the wind come or go, never for warmth or a cloud", () => {
    const key = (x) => I.wxKey(I.plan(ctx(x)));
    const keys = [{}, { family: "rain", condition: "rainy" }, { family: "snow", condition: "snowy" }, { condition: "windy" }].map(key);
    assert.equal(new Set(keys).size, 4);
    assert.equal(key({ band: "hot" }), keys[0]);
    assert.equal(key({ family: "cloudy", condition: "cloudy" }), keys[0]);
  });
  test("snow on heads stays inside the outline: nothing white on its topmost row or corners", () => {
    for (const [n, a] of Object.entries(I.ART)) if (n.endsWith("Snow")) for (const f of a.frames) {
      assert.match(f.join(""), /n/, n);
      const top = f.findIndex((r) => r.includes("n")), figure = I.ART[n.slice(0, -4)] || I.ART.bearer0;
      if (figure !== I.ART.bearer0) assert.equal(top - 1, figure.frames[a.frames.indexOf(f)].findIndex((r) => /[^.]/.test(r)), n);
    }
  });
  test("the ring of dancers: hands meet along the front, and some always dance behind", () => {
    for (let s = 0; s < 400; s += 6) {
      const at = I.RING_OF.map((_, i) => I.ringSpot(s - i * I.RING.gap));
      assert.ok(at.some((q) => q.y < 0 && q.d === -1), `${s}`);
      at.slice(1).forEach((q, i) => {
        const p = at[i], step = Math.hypot(p.x - q.x, p.y - q.y);
        assert.ok(step <= I.RING.gap + 0.01, "never further apart than two held-out arms");
        if (p.y > 0 && q.y > 0 && Math.abs(p.x) < 30 && Math.abs(q.x) < 30) assert.ok(step > 24 && p.x > q.x);
      });
    }
    assert.equal(Math.max(...I.HORNA[I.WF.join].map((r) => r.trimEnd().replace(/^\.+|\.+$/g, "").length)) * 2 >= I.RING.gap, true);
  });
});

describe("the torch", () => {
  // what is drawn: every pixel of a picture (2 px) with its 2 px outline, as
  // [left, top, right, bottom] with the picture's box placed at (x, y)
  const drawn = (f, x, y) => f.flatMap((r, j) => [...r].flatMap((c, i) => (c === "." ? [] : [[x + i * 2 - 2, y + j * 2 - 2, x + i * 2 + 4, y + j * 2 + 4]])));
  const gap = (a, b) => Math.hypot(Math.max(0, a[0] - b[2], b[0] - a[2]), Math.max(0, a[1] - b[3], b[1] - a[3]));
  const toPoint = (x, y, b) => Math.hypot(Math.max(0, b[0] - x, x - b[2]), Math.max(0, b[1] - y, y - b[3]));
  const F = I.FLAME[0], FW = F[0].length * 2, FH = F.length * 2, SEEN = I.TORCH.glow * 0.35; // the visible part of a glow
  I.WHIRLERS.forEach((f, i) => test(`whirler ${i}: the flame and its glow keep 8 px clear of the figure and off the ground at every angle`, () => {
    const R = i === 2 ? I.REACH.child : I.REACH.grown, fig = drawn(f, -f[0].length, -f.length * 2);
    let least = Infinity;
    for (let a = 0; a < 360; a += 2) {
      const [x, y] = I.torchAt(R, a).fire, flame = drawn(F, x - FW / 2, y - FH / 2 - 1);
      for (const b of fig) { least = Math.min(least, toPoint(x, y, b) - SEEN); for (const q of flame) least = Math.min(least, gap(q, b)); }
      assert.ok(Math.max(...flame.map((q) => q[3])) <= -2, `on the ground at ${a}`);
    }
    assert.ok(least >= 8, `${least.toFixed(1)} px`);
  }));
  test("the hand stays at the arm's end, away from the flame", () => {
    for (const R of Object.values(I.REACH)) for (let a = 0; a < 360; a += 5) {
      const { hand: h, fire: f } = I.torchAt(R, a), arm = Math.hypot(h[0] - R.shoulder[0], h[1] - R.shoulder[1]), stick = Math.hypot(f[0] - h[0], f[1] - h[1]);
      assert.ok(arm > 6 && arm < 24, `arm ${arm}`);
      assert.ok(stick > 15 && stick < 40, `stick ${stick}`);
    }
  });
  test("one steady flame picture, turned slowly", () => {
    assert.equal(I.FLAME.length, 1);
    assert.ok(I.TORCH.turn >= 3000);
  });
});

describe("the art", () => {
  test("sizes and frame counts", () => {
    const size = (n) => [I.ART[n].frames[0][0].length, I.ART[n].frames[0].length, I.ART[n].frames.length];
    assert.deepEqual(size("hornA"), [14, 22, 9]);
    assert.deepEqual(size("bearer0"), [18, 34, 9]);
    assert.deepEqual(size("drummer"), [19, 22, 9]);
    assert.deepEqual(size("team"), [36, 24, 9]);
    for (const [n, a] of Object.entries(I.ART)) for (const f of a.frames) { assert.equal(f.length, a.frames[0].length, n); for (const r of f) assert.equal(r.length, a.frames[0][0].length, n); }
  });
  test("the banner is one plain cloth in every wind and step: nothing on it but its two shades", () => {
    I.BEARER.forEach((frames, wave) => frames.forEach((f, i) => {
      const lo = I.CLOTH[wave];
      lo.forEach((x0, k) => {
        const row = f[3 + k].slice(x0, 12);
        assert.match(row, /^[OP]+$/, `wave ${wave}, frame ${i}, row ${k}: ${row}`);
        [...row].forEach((c, x) => assert.equal(c, (x0 + x) % 4 === 1 ? "P" : "O", `a fold is a straight upright line: wave ${wave}`));
      });
      assert.doesNotMatch(f.slice(0, 3 + lo.length).join(""), /[^.OPay]/, `wave ${wave}, frame ${i}: only cloth, pole and knob up there`);
    }));
  });
  test("the masks: horns, leather and wool, no red, no fangs, no dark face, the lad's own chin under them", () => {
    const L = I.PR_PAL, light = (h) => [1, 3, 5].reduce((n, k) => n + parseInt(h.slice(k, k + 2), 16), 0) / 3;
    assert.ok(light(L.F) > 90, "the leather is a mid brown");
    for (const f of [...I.HORNA, ...I.HORNB]) {
      const face = f.slice(4, 8).map((r) => r.slice(4, 10)).join("");
      assert.ok(!f.slice(0, 8).join("").match(/[^.hHCcFfak]/), "only horn, wool, leather, hair and the eye holes");
      assert.match(f.slice(0, 4).join(""), /H/);
      assert.equal((face.match(/k/g) || []).length, 2, "two eye holes, no mouth bar");
      assert.ok(!face.includes("n"), "no fangs");
      for (const y of [8, 9]) assert.equal(f[y].slice(5, 9), "ssss", "chin and neck");
    }
  });
  test("the mask on the fence is empty: the wood shows through its eyes, no figure's head in it", () => {
    const m = I.HUNG.join("");
    assert.equal((m.match(/V/g) || []).length, 4);
    assert.ok(!m.match(/[skQnra]/));
    assert.ok(I.FENCE[0].length > I.HUNG[0].length * 2, "a fence, wider than the mask by far");
  });
  test("the bride wears a white scarf and a long red dress; the face is plain", () => {
    for (const f of I.BRIDE) { assert.match(f.join(""), /n/); assert.match(f.slice(17, 21).join(""), /Q/); assert.match(f.slice(6, 11).join(""), /s/); }
  });
  test("the covered drum shows cloth, the bare one its skin", () => {
    for (const f of I.DRUMMER_COVERED) { assert.match(f.join(""), /V/); assert.ok(!f.join("").includes("D")); }
    for (const f of I.DRUMMER) assert.match(f.join(""), /D/);
    const [bare, covered] = I.ART.drum.frames.map((f) => f.join(""));
    assert.ok(bare.includes("D") && !covered.includes("D") && covered.includes("V"), "the drum by the door too");
  });
});
