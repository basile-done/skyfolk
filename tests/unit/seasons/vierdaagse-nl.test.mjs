// De Vierdaagse (the four days' walk round Nijmegen): four main days from
// the third Tuesday of July, no lead-up or afterglow, every phase; the
// story's choices per day, phase and weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "vierdaagse-nl";
const S = T.season(ID);
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const COND = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
// the six cells: the small hours, dawn … the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (day, cell, extra = {}) => ({ part: "day", dayIndex: day, family: "clear", condition: "sunny", band: "mild", phase: CELLS[cell][0], rising: CELLS[cell][1], dark: false, ...extra });
const every = (fn) => { for (let day = 0; day < 4; day++) for (let c = 0; c < 6; c++) for (const family of FAMILIES) for (const band of BANDS) for (const seq of [0, 1]) fn(day, c, { family, condition: COND[family], band }, seq); };

describe("De Vierdaagse on the calendar: four days from the third Tuesday of July", () => {
  test("2027 to 2031: Tuesday to Friday are the four main days; nothing on the Monday before or the Saturday after", () => {
    for (const [y, d] of [[2027, 20], [2028, 18], [2029, 17], [2030, 16], [2031, 15]]) {
      for (let k = 0; k < 4; k++) {
        assert.deepEqual(beat(y, 7, d + k), [ID, "day", k], `${y}-07-${d + k}`);
        assert.equal(new Date(Date.UTC(y, 6, d + k)).getUTCDay(), 2 + k, "Tuesday to Friday");
      }
      assert.equal(beat(y, 7, d - 1), null, `${y}: the Monday`);
      assert.equal(beat(y, 7, d + 4), null, `${y}: the Saturday`);
    }
  });
  test("with Sf. Ilie: 20 July 2027 both main days take turns, 21 July is this show's alone", () => {
    const ilie = T.season("sf-ilie-ro");
    const ids = (d) => T.resolveAll(T.DAY.num(2027, 7, d), [S, ilie]).map((b) => `${b.id}:${b.part}`).sort();
    assert.deepEqual(ids(20), [`sf-ilie-ro:day`, `${ID}:day`]);
    assert.deepEqual(ids(21), [`${ID}:day`]);
  });
  test("the facts: Gelderland, the Netherlands, since 0.3.1, no lead-up or afterglow, no phases, snow caps", () => {
    assert.deepEqual(S.region, ["Gelderland"]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "De Vierdaagse");
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    for (const k of ["lead", "day", "after"]) assert.equal(S.parts[k].phases, undefined, k);
    assert.equal(S.snowCaps, true);
    for (const y of [2027, 2040]) assert.deepEqual(S.date.occ(y), T.DATE.nthWeekday(7, 2, 3, 4).occ(y), `${y}`);
  });
});

describe("the story", () => {
  const scene = (day, c, extra, seq = 0) => I.plan(ctx(day, c, extra), seq).scene;
  test("the table: klaar, start, mars, mars or schaduw, laat, laat; Friday klaar, start, opzet then mars, intocht, intocht, thuis", () => {
    for (let day = 0; day < 3; day++) assert.deepEqual([0, 1, 2, 3, 4, 5].map((c) => scene(day, c, {}, 1)), ["klaar", "start", "mars", "mars", "laat", "laat"], `day ${day}`);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((c) => scene(3, c)), ["klaar", "start", "mars", "intocht", "intocht", "thuis"]);
    assert.equal(I.plan(ctx(3, 2), 0).opener, "opzet");
    assert.equal(I.plan(ctx(3, 2), 1).opener, null);
    every((day, c, wx, seq) => { if (!(day === 3 && c === 2 && seq === 0)) assert.equal(I.plan(ctx(day, c, wx), seq).opener, null); });
  });
  test("Friday: intocht in the afternoon and at dusk, thuis in the evening, in every family and band", () => {
    every((day, c, wx, seq) => {
      if (day !== 3) return;
      const s = I.plan(ctx(day, c, wx), seq).scene;
      if (c === 3 || c === 4) assert.equal(s, "intocht");
      if (c === 5) assert.equal(s, "thuis");
    });
  });
  test("schaduw only Tuesday to Thursday in the afternoon, and only when shade(ctx) holds; every afternoon in the heat, every second when warm", () => {
    every((day, c, wx, seq) => {
      const x = ctx(day, c, wx), s = I.plan(x, seq).scene;
      if (s === "schaduw") assert.ok(day < 3 && c === 3 && I.shade(x), JSON.stringify([day, c, wx, seq]));
      if (I.shade(x)) assert.equal(s, wx.band === "hot" || seq % 2 === 0 ? "schaduw" : "mars");
    });
    assert.equal(I.shade(ctx(0, 3, { band: "warm" })), true);
    assert.equal(I.shade(ctx(0, 3, { band: "mild" })), false, "Tuesday mild: no rest");
    assert.equal(I.shade(ctx(2, 3, { band: "mild" })), true, "Thursday mild in sun: the third day's rest");
    assert.equal(I.shade(ctx(2, 3, { band: "mild", family: "cloudy" })), false);
    assert.equal(I.shade(ctx(1, 3, { band: "hot", family: "cloudy" })), true, "hot and dry, sun or not");
    for (const family of ["rain", "storm", "snow", "exceptional"]) assert.equal(I.shade(ctx(1, 3, { band: "hot", family })), false, family);
  });
  test("hot and dry small hours: the early start (mars), Tuesday to Friday", () => {
    for (let day = 0; day < 4; day++) {
      assert.equal(scene(day, 0, { band: "hot" }), "mars");
      assert.equal(scene(day, 0, { band: "hot", family: "rain" }), "klaar");
      assert.equal(scene(day, 0, { band: "warm" }), "klaar");
    }
  });
  test("every day, cell, family and band: a scene with at least two walkers; two in exceptional weather", () => {
    every((day, c, wx, seq) => {
      const P = I.plan(ctx(day, c, wx), seq);
      assert.ok(I.SCENES.includes(P.scene) && P.n >= 2, JSON.stringify([day, c, wx, P.scene, P.n]));
      if (wx.family === "exceptional") assert.equal(P.n, 2);
      assert.ok(I.castOf(P, false).length >= 2 && I.castOf(P, true).length <= 3);
    });
  });
  test("the duck only in a storm; the hat only in the wind when dry; no sitting in rain, snow, storm, cold or freezing", () => {
    every((day, c, wx, seq) => {
      const P = I.plan(ctx(day, c, wx), seq);
      assert.equal(P.beat === "duck", wx.family === "storm");
      if (["rain", "snow", "storm", "exceptional"].includes(wx.family) || ["cold", "freezing"].includes(wx.band)) {
        assert.equal(P.sit, false);
        assert.equal(P.youthSits, false);
        assert.notEqual(P.scene, "schaduw");
      }
    });
    for (const family of FAMILIES) {
      const windy = I.plan(ctx(0, 2, { family, condition: "windy" })).beat;
      assert.equal(windy === "hat", ["clear", "partly", "cloudy", "fog"].includes(family), family);
    }
    assert.notEqual(I.plan(ctx(0, 2)).beat, "hat", "no hat without wind");
  });
  test("the day differs without the weather: the shirts are blue, orange, green and yellow; Thursday the slowest; only Friday names buckets and onlookers", () => {
    assert.deepEqual(Object.values(I.TINTS).map((x) => x.J), ["u", "j", "e", "y"]);
    const sp = [0, 1, 2, 3].map((d) => I.plan(ctx(d, 2)).speed);
    assert.equal(Math.min(...sp), sp[2]);
    assert.ok(sp[2] < sp[0] && sp[2] < sp[1] && sp[2] < sp[3]);
    every((day, c, wx, seq) => {
      const P = I.plan(ctx(day, c, wx), seq);
      assert.equal(P.buckets > 0 || P.onlookers > 0 || P.child, day === 3, JSON.stringify([day, c, wx]));
    });
    assert.equal(I.plan(ctx(0, 2)).beat, "stoop");
    assert.equal(I.plan(ctx(2, 2)).beat, "behind");
    assert.equal(I.plan(ctx(3, 2)).beat, "wave");
    assert.deepEqual(I.castOf(I.plan(ctx(2, 2)), true), ["a", "b", "y"], "Thursday on a phone: the youth comes last");
  });
  test("a stop leaves room on the route behind it for the whole column at its gap", () => {
    const leg = (x0, x1) => ({ c: null, x0, x1, y: 0 });
    const room = (legs, { j, x }) => legs.slice(0, j).reduce((t, L) => t + Math.abs(L.x1 - L.x0), 0) + Math.abs(x - legs[j].x0);
    for (const legs of [[leg(0, 150), leg(200, 700)], [leg(0, 400), leg(450, 600)], [leg(800, 650), leg(600, 100)], [leg(0, 900)]]) {
      for (const [n, gap] of [[5, 26], [4, 26], [3, 14], [2, 18]]) {
        const s = I.stopAt(legs, 0, n, gap);
        assert.ok(room(legs, s) >= (n - 1) * gap, JSON.stringify([legs, n, s]));
        assert.ok(Math.abs(s.x - s.L.x0) <= Math.abs(s.L.x1 - s.L.x0));
      }
    }
    assert.equal(I.stopAt([leg(0, 900)], 0, 5, 26).x, 450, "the middle of a long leg");
  });
  test("rain and snow plod slower; a storm bunches up; fog closes up and hands over from close by", () => {
    const base = I.plan(ctx(1, 2)).speed;
    assert.ok(I.plan(ctx(1, 2, { family: "rain" })).speed < base);
    assert.ok(I.plan(ctx(1, 2, { family: "snow" })).speed < base);
    assert.equal(I.plan(ctx(1, 2, { family: "storm" })).gap, 14);
    assert.equal(I.plan(ctx(3, 3, { family: "fog" })).reach, 20);
    assert.equal(I.plan(ctx(3, 3)).reach, 34);
    assert.equal(I.plan(ctx(3, 3, { family: "storm" })).pinHold, false);
    assert.equal(I.plan(ctx(3, 3, { family: "storm" })).onlookers, 1);
    assert.equal(I.plan(ctx(3, 3, { band: "hot" })).short, true);
  });
});

describe("the sprites", () => {
  const keys = ["walkerA", "walkerB", "walkerC", "walkerD", "walkerBBare", "youth", "publiekM", "publiekN", "kind", "walkerSnow", "youthSnow", "publiekSnow", "kindSnow",
    "walkerShades", "youthShades", "publiekShades", "kindShades", "pinA", "pinC", "glad", "kruis", "hoed", "emmer", "glads", "boom"];
  test("the ART keys, and every frame of a sheet has the sheet's size", () => {
    assert.deepEqual(Object.keys(I.ART).sort(), [...keys].sort());
    for (const [k, d] of Object.entries(I.ART)) {
      const h = d.frames[0].length, w = d.frames[0][0].length;
      d.frames.forEach((f, i) => { assert.equal(f.length, h, `${k}[${i}] rows`); f.forEach((r, y) => assert.equal(r.length, w, `${k}[${i}] row ${y}`)); });
    }
    const size = (k) => [I.ART[k].frames[0][0].length, I.ART[k].frames[0].length, I.ART[k].frames.length];
    assert.deepEqual(size("walkerA"), [14, 20, 15]);
    assert.deepEqual(size("walkerBBare"), [14, 20, 15], "swapped on the body: the same sheet");
    assert.deepEqual(size("youth"), [12, 17, 13]);
    assert.deepEqual(size("publiekM"), [14, 20, 13]);
    assert.deepEqual(size("kind"), [12, 16, 11]);
    assert.deepEqual(size("glad"), [5, 12, 3]);
    assert.deepEqual(size("glads"), [12, 18, 4]);
    assert.deepEqual(size("boom"), [30, 44, 2]);
  });
  test("the walker's back: the back columns of the torso rows are clear in frames 0 to 6", () => {
    for (let i = 0; i <= 6; i++) {
      for (let y = 7; y <= 12; y++) assert.match(I.WALKER[i][y].slice(0, 3), /^\.{3}$/, `walker ${i} row ${y}`);
      for (let y = 6; y <= 10; y++) assert.match(I.YOUTH[i][y].slice(0, 2), /^\.{2}$/, `youth ${i} row ${y}`);
    }
  });
  // hue in degrees and HSL saturation of a #rrggbb colour
  const hs = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), c = mx - mn, l = (mx + mn) / 2;
    const h = !c ? 0 : mx === r ? 60 * (((g - b) / c + 6) % 6) : mx === g ? 60 * ((b - r) / c + 2) : 60 * ((r - g) / c + 4);
    return [h, c ? c / (1 - Math.abs(2 * l - 1)) : 0];
  };
  test("four walkers in their own clothes: no two share shirt and shorts, none in one colour; shirts and shorts bright or out of the 40° to 75° hue band", () => {
    const t = Object.values(I.TINTS), pairs = new Set(t.map((x) => `${x.J}${x.T}`));
    assert.equal(pairs.size, t.length);
    for (const x of t) assert.notEqual(x.J, x.T);
    for (const x of t) for (const ch of Object.values(x)) assert.ok(I.VD_PAL[ch], ch);
    for (const x of [...t, { J: "r", T: "u" }]) for (const ch of [x.J, x.T]) {
      const [h, sat] = hs(I.VD_PAL[ch]);
      assert.ok(!(h >= 40 && h <= 75 && sat < 0.6), `${ch} ${I.VD_PAL[ch]}: hue ${Math.round(h)}, saturation ${sat.toFixed(2)}`);
    }
    assert.ok(hs("#b89b4e")[0] >= 40 && hs("#b89b4e")[1] < 0.6, "the check itself: a muted 44° is in the band");
  });
  test("faces use the shared skin colour: s is the core's, no other key of the palette is, and the head rows paint skin only with s", () => {
    assert.equal(I.VD_PAL.s, T.PAL.s);
    assert.deepEqual(Object.entries(I.VD_PAL).filter(([, v]) => v === T.PAL.s).map(([k]) => k), ["s"]);
    for (const k of ["walkerA", "walkerB", "walkerC", "walkerD", "youth", "publiekM", "publiekN", "kind"]) {
      const pal = I.ART[k].pal;
      assert.equal(pal.s, T.PAL.s, k);
      for (const f of I.ART[k].frames) assert.ok(f.join("").includes("s"), k);
    }
    for (const [rows, from, to] of [[I.WALKER[0], 2, 6], [I.YOUTH[0], 2, 5], [I.PUBLIEK[0], 2, 6], [I.KIND[0], 2, 4]]) {
      for (let y = from; y <= to; y++) assert.match(rows[y], /^[.HABvbyks]+$/, rows[y]);
    }
  });
  test("the medal: 7 × 7 at most under its ribbon, the same under a quarter turn; pinned, a 3 × 3 plus under one ribbon pixel; in no decoration", () => {
    const M = I.MEDAL;
    assert.ok(M.length <= 7 && M[0].length <= 7);
    const turned = M[0].split("").map((_, x) => M.map((r) => r[x]).reverse().join(""));
    assert.deepEqual(turned, M);
    assert.deepEqual(I.KRUIS.slice(3), M);
    assert.ok(I.KRUIS.slice(0, 3).every((r) => /^[.i]+$/.test(r)), "a plain green ribbon");
    assert.equal(I.PIN.length, 4);
    assert.equal(I.PIN[0].replace(/\./g, ""), "i");
    assert.deepEqual(I.PIN.slice(1).map((r) => r.replace(/[^.]/g, "#")), [".#.", "###", ".#."]);
    for (const k of ["glads", "boom"]) for (const f of I.ART[k].frames) assert.doesNotMatch(f.join(""), /[mc]/, k);
  });
});

describe("the about file", () => {
  test("the scenes are the eight of the code; the four day titles", async () => {
    const { readFileSync } = await import("node:fs");
    const a = JSON.parse(readFileSync(new URL("../../../src/about/vierdaagse-nl.json", import.meta.url), "utf8"));
    assert.deepEqual(Object.keys(a.scenes).sort(), [...I.SCENES].sort());
    assert.equal(a.days.filter((d) => d.title).length, 4);
    assert.deepEqual(a.days.map((d) => d.title), ["Tuesday: the first start", "Wednesday: the second day", "Thursday: the third day", "Friday: the Via Gladiola"]);
  });
});
