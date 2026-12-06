// 25 de Abril: one day on the calendar (25 April, no lead-up, no
// afterglow), the scene per phase, the jar, what the weather changes, and
// the content rules as tests (red only on petals, no other sprite, no text).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const ID = "vinte-e-cinco-de-abril-pt";
const S = T.season(ID);
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const every = function* () {
  for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) for (const windy of [false, true]) {
    if (windy && family !== "partly" && family !== "cloudy") continue;
    yield ctx({ family, condition: windy ? "windy" : condition, band, phase, rising: phase === "night" ? null : phase === "dawn" || phase === "morning" });
  }
};

describe("25 de Abril on the calendar: 25 April only", () => {
  test("2027 to 2031: the day on 25 April; nothing on the 24th or the 26th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 4, 25), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 4, 24), null, `${y}`);
      assert.equal(beat(y, 4, 26), null, `${y}`);
    }
  });
  test("the facts: fixed(4, 25), no lead-up, no afterglow, Portugal, nationwide, snow caps, the name", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.date.how, T.DATE.fixed(4, 25).how);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "25 de Abril");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: ID, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("the scene per phase: small hours first, dawn fill, morning pin, afternoon avenue, dusk home, evening sill", () => {
    const sc = (phase, rising) => I.plan(ctx({ phase, rising })).scene;
    assert.equal(sc("night", true), "first");
    assert.equal(sc("night", false), "sill");
    assert.equal(sc("night", null), "sill");
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk"].map((p) => sc(p, p !== "afternoon" && p !== "dusk")), ["fill", "pin", "avenue", "home"]);
  });
  test("the jar per scene: 0 → 1, 1 → 3, 3, 3, 3 → 4, 4; never down, never above 4", () => {
    const want = { first: [0, 1], fill: [1, 3], pin: [3, 3], avenue: [3, 3], home: [3, 4], sill: [4, 4] };
    for (const c of every()) {
      const p = I.plan(c);
      assert.deepEqual([p.jar.from, p.jar.to], want[p.scene], p.scene);
      assert.ok(p.jar.to >= p.jar.from && p.jar.to <= 4);
    }
  });
  test("who walks: the child is the only giver and always at the jar; three at most", () => {
    for (const scene of ["first", "fill", "pin", "avenue", "home", "sill"]) for (let k = 0; k < 12; k++) {
      const c = I.castOf({ scene }, k, false);
      assert.ok(c.list.length >= 1 && c.list.length <= 3, scene);
      for (const [kind] of c.list) assert.ok(["avo", "vizinha", "crianca"].includes(kind));
      if (scene === "fill" || scene === "home" || scene === "pin") assert.equal(c.list[0][0], "crianca", `${scene}: the child leads`);
      if (scene === "pin") {
        const bare = c.list.filter(([kind, , lapel]) => kind !== "crianca" && !lapel);
        assert.equal(bare.length, 1, "one grown-up gets the buttonhole");
        assert.equal(bare[0][1], 0, "with empty hands");
      }
      if (scene === "avenue") for (const [, hand] of c.list) assert.equal(hand, 1, "a carnation in every hand");
    }
    assert.ok([0, 1, 2].some((k) => I.castOf({ scene: "pin" }, k, false).list[1][0] === "vizinha"), "the neighbour gets hers sometimes");
    const av = [0, 1, 2].map((k) => I.castOf({ scene: "avenue" }, k, false));
    assert.equal(av.filter((c) => c.ahead).length, 1, "the child runs ahead one sequence in three");
    for (const c of av) assert.equal(!!c.ahead, c.list[0][0] === "crianca", "only when she leads");
    for (const k of [0, 1, 2]) for (const scene of ["first", "fill"]) assert.equal(I.castOf({ scene }, k, false).list.filter((m) => m[3]).length, 1, `${scene}: one carries the bunch`);
    for (const [kind, , lapel] of I.castOf({ scene: "first" }, 0, true).list) if (kind !== "crianca") assert.equal(lapel, true, "storm: buttonholes on");
  });
});

describe("weather and temperature", () => {
  test("over every family, band and phase: where, stop, water, brush, lit, hold", () => {
    for (const c of every()) {
      const p = I.plan(c), f = c.family, wind = c.condition === "windy" || f === "storm", tag = `${f} ${c.band} ${c.phase} ${c.condition}`;
      assert.equal(p.where, f === "storm" || f === "exceptional" || c.band === "freezing" ? "inside" : "sill", tag);
      assert.equal(p.stop, f !== "storm" && f !== "exceptional", tag);
      assert.equal(p.water, c.band === "hot" && p.where === "sill" && f !== "rain" && f !== "snow", tag);
      assert.equal(p.brush, f === "snow" && p.where === "sill", tag);
      assert.equal(p.lit, c.phase === "dusk" || c.phase === "night" || f === "fog", tag);
      assert.equal(p.hold, f === "rain" || f === "storm" || f === "snow" || wind ? "close" : "open", tag);
      if (p.where === "inside") assert.equal(p.flor, 0, `${tag}: no sway inside`);
    }
  });
  test("the flowers: snow points, a drop in rain, leaning in wind; the hand flower too", () => {
    const p = (x) => I.plan(ctx(x));
    assert.equal(p({ family: "snow", condition: "snowy", band: "cold" }).flor, 4);
    assert.equal(p({ family: "rain", condition: "rainy" }).flor, 3);
    assert.equal(p({ family: "partly", condition: "windy" }).flor, 1);
    assert.equal(p({}).flor, 0);
    assert.deepEqual(["snowy", "rainy", "lightning-rainy", "windy", "sunny"].map((cd, i) => p({ family: ["snow", "rain", "storm", "partly", "clear"][i], condition: cd }).hand), [3, 2, 2, 1, 0]);
    const dt = { flor: 1, tend: -1 };
    assert.deepEqual([0, 1, 2, 3].map((i) => I.florFrame(dt, i)), [1, 2, 1, 2]);
    assert.equal(I.florFrame({ flor: 0, tend: 2 }, 2), 1, "the one to be tended leans");
  });
  test("the jar: a frost glint inside in a frost, water near the rim in rain or once topped up", () => {
    const P = (x) => I.plan(ctx(x));
    assert.equal(I.jarFrame(ctx({ band: "freezing" }), P({ band: "freezing" }), false), 2);
    assert.equal(I.jarFrame(ctx({ family: "rain" }), P({ family: "rain", condition: "rainy" }), false), 1);
    assert.equal(I.jarFrame(ctx({ band: "hot" }), P({ band: "hot" }), true), 1);
    assert.equal(I.jarFrame(ctx(), P({}), false), 0);
  });
});

describe("the art", () => {
  const sz = (k) => { const f = I.ART[k].frames; return [f[0][0].length, f[0].length, f.length]; };
  test("sizes and frame counts", () => {
    const want = { avo: [14, 22, 11], vizinha: [14, 21, 11], crianca: [12, 16, 11], cravo: [5, 10, 4], ramo: [7, 11, 4], copo: [4, 4, 1], janela: [24, 28, 4], jarra: [7, 8, 3], flor: [5, 14, 5], vidro: [18, 8, 1] };
    for (const [k, v] of Object.entries(want)) assert.deepEqual(sz(k), v, k);
    for (const w of ["avo", "vizinha", "crianca"]) for (const s of ["Snow", "Shades", "Lapela"]) {
      const [bw, bh, n] = sz(w);
      assert.deepEqual(sz(w + s), [bw + 2, bh + 2, n], w + s);
    }
  });
  test("ART has exactly the sprites of the design", () => {
    assert.deepEqual(Object.keys(I.ART).sort(), ["avo", "avoLapela", "avoShades", "avoSnow", "copo", "cravo", "crianca", "criancaLapela", "criancaShades", "criancaSnow", "flor", "janela", "jarra", "ramo", "vidro", "vizinha", "vizinhaLapela", "vizinhaShades", "vizinhaSnow"]);
  });
  test("red only on petals: R, D, P only in the flowers and the buttonholes; no sprite uses PAL r, d, e or y", () => {
    const flowers = new Set(["cravo", "flor", "ramo", "avoLapela", "vizinhaLapela", "criancaLapela"]);
    for (const [k, d] of Object.entries(I.ART)) {
      const px = d.frames.flat().join("");
      if (!flowers.has(k)) assert.doesNotMatch(px, /[RDP]/, k);
      assert.doesNotMatch(px, /[rdey]/, k);
    }
    for (const k of ["avo", "vizinha", "crianca"]) assert.doesNotMatch(I.ART[k].frames.flat().join(""), /[ERDPrd]/, `${k}: no green, no red`);
  });
  test("no arm above the shoulder: no skin over the top of the hair, except the child reaching the sill (frame 8)", () => {
    const above = (f) => { const top = f.findIndex((r) => /[xkb]/.test(r)); return f.slice(0, top).some((r) => r.includes("s")); };
    for (const k of ["avo", "vizinha"]) I.ART[k].frames.forEach((f, i) => assert.equal(above(f), false, `${k} ${i}`));
    I.ART.crianca.frames.forEach((f, i) => assert.equal(above(f), i === 8, `crianca ${i}`));
  });
  test("the carnation: a frilled top, a red head, a green cup under it", () => {
    const c = I.CRAVO[0];
    assert.equal(c[0], "P.P.P");
    assert.match(c[1], /^R+$/);
    assert.match(c[4], /E/);
    assert.doesNotMatch(c.slice(4).join(""), /[RDP]/, "red and green meet only where the head meets its cup");
  });
  test("the buttonhole sits on the chest of every frame", () => {
    for (const k of ["avo", "vizinha", "crianca"]) I.ART[`${k}Lapela`].frames.forEach((f, i) => assert.ok(f.join("").includes("R"), `${k} ${i}`));
  });
  test("the source names no slogan and no year", () => {
    const src = readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
    assert.doesNotMatch(src, /sempre|1974/i);
  });
});
