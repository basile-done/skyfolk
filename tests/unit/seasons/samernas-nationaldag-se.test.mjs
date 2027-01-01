// Samernas nationaldag: 6 February; which scene plays when, the flag exactly
// as its specification says, the weather's choices, the dress.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "samernas-nationaldag-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "freezing", temperature: -8, phase: "morning", rising: true, ...extra });

describe("on the calendar", () => {
  test("2027 to 2031: 6 February alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 2, 5), null);
      assert.deepEqual(beat(y, 2, 6), [ID, "day", 0]);
      assert.equal(beat(y, 2, 7), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Lappland", "Norrbotten", "Västerbotten", "Jämtland", "Härjedalen"]);
    assert.deepEqual(S.cultures, ["sweden"]);
  });
});

describe("the story", () => {
  test("by part of the day", () => {
    const of = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
    assert.deepEqual(of("night", true), ["bare"]);
    assert.deepEqual(of("dawn", true), ["bare"]);
    assert.deepEqual(of("morning", true), ["raise", "song"]);
    assert.deepEqual(of("afternoon", false), ["song", "coffee"]);
    assert.deepEqual(of("dusk", false), ["lower", "window"]);
    assert.deepEqual(of("night", false), ["window"]);
  });
  test("the date's record: raised once, lowered once, song and coffee in turn", () => {
    const n = (o, st) => I.nextScene(ctx(o), st);
    assert.deepEqual([n({}, {}), n({}, { raised: true })], ["raise", "song"]);
    const dusk = { phase: "dusk", rising: false };
    assert.deepEqual([n(dusk, {}), n(dusk, { lowered: true })], ["lower", "window"]);
    const after = { phase: "afternoon", rising: false };
    assert.deepEqual([0, 1, 2, 3].map((turn) => n(after, { turn })), ["song", "coffee", "song", "coffee"]);
  });
  test("weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ family: "rain", condition: "rainy" }).look, "rain");
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(p({ temperature: 27, band: "warm" }).look, "hot");
    assert.equal(p({ temperature: 27, band: "warm", family: "snow" }).snow, false);
    assert.equal(p({ temperature: -16 }).stamp, true);
    assert.equal(p({ temperature: -15 }).stamp, false);
    assert.deepEqual(I.flagLoop(p({ condition: "windy", family: "partly" }), false).slice(0, 2), [5, 2]);
  });
});

describe("the flag (samer.se/flaggan, its specification)", () => {
  const at = I.flagAt;
  test("fields from the hoist: red 645, green 140, yellow 140, blue 1095 of 2020", () => {
    assert.deepEqual([10, 640, 650, 780, 790, 920, 930, 2010].map((u) => at(u, 20)), ["R", "R", "G", "G", "Y", "Y", "B", "B"]);
  });
  test("the ring (800 to 960) on the seam: blue at the hoist, red at the fly; the middle shows the fields", () => {
    assert.deepEqual([at(785 - 440, 750), at(785 + 440, 750), at(770, 750 - 440), at(800, 750 - 440)], ["B", "R", "B", "R"]);
    assert.deepEqual([at(785 - 300, 750), at(785 + 300, 750), at(770, 750), at(800, 750)], ["R", "B", "G", "Y"]);
  });
  test("every size: proportion, equal middle stripes, at least 16 px wide, ring halves", () => {
    for (const s of Object.values(I.FLAG_SIZES)) {
      assert.ok(s.w >= 16 && Math.abs(s.w / s.h - 2020 / 1500) < 0.02);
      const rows = I.flagRows(s), seam = s.r + s.g, top = rows[0];
      assert.equal(top, "R".repeat(s.r) + "G".repeat(s.g) + "Y".repeat(s.g) + "B".repeat(s.w - seam - s.g));
      rows.forEach((r, y) => [...r].forEach((c, x) => {
        const plain = top[x];
        if (c !== plain) assert.equal(c, x < seam ? "B" : "R", `${x},${y}`);
      }));
    }
  });
  test("its own colours, in every frame", () => {
    for (const k of ["flagL", "flagM", "flagS"]) {
      const a = I.ART[k];
      assert.deepEqual([a.pal.R, a.pal.B, a.pal.G, a.pal.Y], ["#da291c", "#0033a0", "#007a33", "#ffcd00"]);
      for (const f of a.frames) assert.ok(f.every((r) => /^[.RGYB]+$/.test(r)));
    }
  });
});

describe("off the ground", () => {
  // the lowest painted row of a frame, among the rows the clip leaves
  const last = (f, rows = f.length) => f.slice(0, rows).reduce((low, r, y) => (/[^.]/.test(r) ? y : low), -1);
  // px above the card of a flag whose div top is `at + 2` above it
  const foot = (at, f, rows) => at + 2 - (last(f, rows) + 1);
  const sizes = () => Object.entries(I.FLAG_SIZES).map(([k, s]) => [s, I.ART["flag" + k].frames]);
  test("let down whole, in every wind: the lower edge well up", () => {
    for (const [s, frames] of sizes()) for (const condition of ["sunny", "windy", "rainy", "lightning-rainy"]) {
      const family = condition === "rainy" ? "rain" : condition === "lightning-rainy" ? "storm" : "clear";
      const [from, n] = I.flagLoop(I.planOf(ctx({ condition, family })), true);
      for (const f of frames.slice(from, from + n)) assert.ok(foot(I.lowAt(s), f) >= 13, `${s.h} ${condition} ${foot(I.lowAt(s), f)}`);
    }
  });
  test("folded: it keeps its lower edge all through, and ends as the half flag", () => {
    for (const [s, frames] of sizes()) {
      const [whole, folded] = I.foldClip(s, frames[0].length);
      for (let k = 0; k <= 10; k++) {
        const t = k / 10, down = (I.lowAt(s) - I.halfAt(s)) * t, clip = whole + (folded - whole) * t;
        // the cloth ends where it is painted or where the clip cuts, whichever is higher
        const end = Math.min(last(frames[0]) + 1, frames[0].length - clip);
        assert.ok(Math.abs(I.lowAt(s) - down + 2 - end - 16) < 0.01, `${s.h} at ${t}`);
      }
      assert.equal(foot(I.halfAt(s), frames[8]), 16);
    }
  });
  test("brushed in snow, handed on and carried: clear of the card", () => {
    const tall = I.person("man", "dry", I.F.carry).length, high = I.ART.bundle.frames[0].length;
    // the figure's outlined sheet is (rows + 2) * 2 and sinks 2 px; the bundle's is rows + 2
    const above = (who, down) => (tall + 2) * 2 - 2 - (I.armsAt(who)[1] + 1) - (high + 2) - down;
    assert.ok(above("man", I.BRUSH_DIP) >= 8 && I.BRUSH_DIP <= 4);
    assert.ok(above("man", 6) >= 4); // held low for her forearms
    assert.ok(above("girl", 0) >= 4);
  });
});

describe("the dress", () => {
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const flag = ["#da291c", "#0033a0", "#007a33", "#ffcd00"].map(rgb);
  test("no garment in the flag's blue, and no figure wears its four colours", () => {
    for (const [who, d] of Object.entries(I.DRESS)) {
      const colours = [d.J, d.H, d.M, d.S, d.rain[0], d.in[0]].filter(Boolean).map(rgb);
      for (const c of colours) assert.ok(!(c[2] > c[0] * 1.3 && c[2] > c[1] * 1.3 && c[0] < 100), `${who} ${c}`);
      const met = flag.filter((f) => colours.some((c) => Math.hypot(...c.map((v, i) => v - f[i])) < 60));
      assert.ok(met.length < 3, who);
    }
  });
  test("no umbrella anywhere", () => assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k))));
});

describe("the figures", () => {
  test("the dawn face: a skin pixel between each eye and the hair", () => {
    for (const f of I.ART.face.frames) for (const row of f) assert.ok(!/hk|kh/.test(row), row);
  });
  test("a head tipped back is its own drawing: eyes higher than in the level head", () => {
    const eyeRow = (pose) => I.person("girl", "dry", pose).findIndex((r) => r.includes("k.k") || /k[sW]k/.test(r));
    assert.ok(eyeRow(I.F.up) >= 0 && eyeRow(I.F.up) < eyeRow(I.F.stand));
  });
  test("singing with the head back: skin between each eye and the mouth", () => {
    for (const who of ["man", "girl", "grey", "fair"]) for (const pose of [I.F.up, I.F.sing, I.F.singF, I.F.singB, I.F.linkS, I.F.linkBackS]) {
      const g = I.person(who, "dry", pose), eyes = g.findIndex((r) => /k[^k.]k/.test(r));
      assert.ok(eyes >= 0, `${who} ${pose}`);
      for (let x = 0; x < g[0].length; x++) if (g[eyes][x] === "k") for (const dx of [-1, 0, 1]) assert.ok(!"kd".includes(g[eyes + 1][x + dx]), `${who} ${pose} ${g[eyes + 1]}`);
    }
  });
  test("linked arms: every arm stays under the mouth", () => {
    for (const pose of [I.F.linkS, I.F.linkU, I.F.linkBackS, I.F.linkBackU]) {
      const g = I.person("man", "dry", pose), mouth = g.findIndex((r) => r.includes("d"));
      const arm = g.findIndex((r) => r.includes("A"));
      assert.ok(mouth < 0 || arm > mouth, `${pose}`);
    }
  });
});
