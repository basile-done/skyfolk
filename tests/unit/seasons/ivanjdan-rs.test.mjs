// Ivanjdan: the dates, which scene plays when, what the date remembers, the
// looks and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "ivanjdan-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.part, b.dayIndex]; };
const ctx = (o) => ({ part: "day", dayIndex: 0, family: "clear", band: "mild", condition: "sunny", temperature: 20, phase: "morning", rising: true, lastPhase: "night", ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const day = (part, dayIndex, o = {}) => CELLS.map(([phase, rising]) => [...I.sceneOf(ctx({ part, dayIndex, phase, rising, ...o }))].join("+"));

describe(`${ID}: the calendar`, () => {
  test("6 July the eve, 7 July the day, 8 and 9 July after, 2027 to 2031", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual([5, 6, 7, 8, 9, 10].map((d) => beat(y, 7, d)), [null, ["lead", 0], ["day", 0], ["after", 0], ["after", 1], null], String(y));
    }
  });
});

describe(`${ID}: what plays`, () => {
  test("by date and part of the day", () => {
    assert.deepEqual(day("lead", 0), ["nap", "nap", "vineyard", "sow", "hillfire", "hillfire+carry"]);
    assert.deepEqual(day("day", 0), ["nap", "pick+plait", "hang+guard", "bathe+guard", "under", "nap"]);
    assert.deepEqual(day("after", 0), ["nap", "nap", "vineyard", "sprout", "under", "nap"]);
    assert.deepEqual(day("after", 1), ["nap", "nap", "sprout", "vineyard", "under", "nap"]);
  });
  test("with no night the dusk's own scene comes first, then carry or nap", () => {
    const at = (part, dayIndex) => I.sceneOf(ctx({ part, dayIndex, phase: "dusk", rising: false, lastPhase: "dusk" }));
    assert.deepEqual([...at("lead", 0)], ["hillfire", "carry"]);
    assert.deepEqual([...at("day", 0)], ["under", "nap"]);
  });
  test("the second sequence of a part of the day is the later scene", () => {
    assert.equal(I.planOf(ctx({}), {}).scene, "hang");
    assert.equal(I.planOf(ctx({}), { n_morning: true }).scene, "guard");
  });
  test("the looks: coats in rain, warm in snow and frost, straw hats from 25 degrees", () => {
    assert.equal(I.looksOf(ctx({ family: "rain", temperature: 28 })).look, "coat");
    assert.equal(I.looksOf(ctx({ family: "snow" })).look, "warm");
    assert.equal(I.looksOf(ctx({ band: "freezing" })).look, "warm");
    assert.equal(I.looksOf(ctx({ temperature: 25 })).look, "hat");
    assert.equal(I.looksOf(ctx({ temperature: 24 })).look, "base");
  });
  test("the wreath dries and the pot grows with the date", () => {
    assert.deepEqual([7, 8, 9].map((d) => I.dryOf(d, false)), [0, 1, 2]);
    assert.deepEqual([7, 8, 9].map((d) => I.dryOf(d, true)), [1, 2, 2]);
    assert.deepEqual([6, 7, 8, 9].map((d) => I.potOf(d)), [0, 0, 1, 2]);
  });
});

describe(`${ID}: the figures`, () => {
  test("every sheet has every pose on one grid", () => {
    const n = Object.keys(I.POSES).length;
    for (const [k, frames] of Object.entries(I.PEOPLE)) {
      assert.equal(frames.length, n, k);
      assert.ok(frames.every((f) => f.length === 34 && f.every((r) => r.length === 28)), k);
    }
  });
  test("the girl on her stool reaches short of the old wreath, the father does not", () => {
    const girl = I.frameOf("girl", "stretch").n[1] + 5;
    assert.ok(girl < 26 && girl >= 18, String(girl));
    assert.ok(I.frameOf("father", "reach").n[1] >= 24);
  });
});

describe("ivanjdan-rs: walks", () => {
  test("each walk's four frames stand side by side in the sheet", () => {
    const names = Object.keys(I.POSES);
    for (const c of ["w", "wh", "wu", "wb", "wl", "wd", "wr", "wo", "wa", "wx", "wv", "wq", "wc", "wj", "wt", "ww"]) {
      const first = names.indexOf(`${c}0`);
      assert.deepEqual(names.slice(first, first + 4), [0, 1, 2, 3].map((k) => `${c}${k}`));
    }
  });
});

describe("ivanjdan-rs: hands and water", () => {
  test("dancers' joined hands are at one height, whoever holds", () => {
    const h = ["sister", "young", "father", "woman"].map((k) => I.frameOf(k, "dance").n);
    assert.ok(h.every(([x, y]) => x === h[0][0] && y === h[0][1]));
  });
  test("the water reaches above the feet of those who stand in it", () => {
    for (const w of [50, 56, 76]) {
      const f = I.ART[`water${w}`].frames[0];
      assert.equal(f.length, 9);
      assert.ok(f.every((r) => r.length === w && !r.includes(".")));
    }
  });
});

// Every scene is played with a stand-in cast: at each pause, no arm, hand or
// wreath may lie over a face, the person's own included.
const faceless = async (scene, day, cell, width, wx) => {
  const found = new Set(), cast = [], S2 = new Proxy({}, { get: (t, key) => (t[key] ??= { key: String(key), url: String(key), w: 60, h: 72, n: 1 }) });
  const node = () => ({ style: {}, remove() {}, querySelector: () => null });
  const figureAt = (a, lx, ly) => [a.d2 > 0 ? a.x - 30 + lx : a.x + 30 - lx, a.y - 70 + ly];
  const over = ([x, y], f) => x + 2 > f[0] && x < f[2] && y + 2 > f[1] && y < f[3];
  const spot = (a, lx, ly) => { const [x, y] = figureAt(a, lx, ly); return [a.d2 > 0 ? x : x - 2, y]; };
  const check = () => {
    const seen = cast.filter((a) => a.kind && +a.el.style.opacity > 0.5);
    const faces = seen.filter((a) => !a.goat).map((a) => {
      const h = I.frameOf(a.kind, a.pose).head;
      const p = figureAt(a, (14 + h.x - 1 + 1) * 2, (32 - (h.y - 2) + 1) * 2), q = figureAt(a, (14 + h.x + 2 + 1) * 2 + 2, (32 - (h.y - 5) + 1) * 2 + 2);
      return { a, box: [Math.min(p[0], q[0]), p[1], Math.max(p[0], q[0]), q[1]], back: a.pose === "turnBack" };
    });
    for (const a of seen.filter((v) => !v.goat)) {
      const [, look] = a.strips[0].src.split("_"), arms = [];
      I.personFrame(a.kind, look.replace(/[FB]$/, ""), 0, a.pose, arms);
      const points = arms.map(([x, h, near]) => ({ near, what: "arm", at: spot(a, (14 + x + 1) * 2, (32 - h + 1) * 2) }));
      for (const it of Object.values(a.items)) {
        const key = it.sp.key;
        if (!/^(wreath|ring)/.test(key)) continue;
        const at = it.at ? it.at(a) : null, hand = I.frameOf(a.kind, a.pose)[it.which === "f" ? "f" : "n"];
        const [px, py] = at || [(14 + hand[0] + 1) * 2 + 1, (32 - hand[1] + 1) * 2 + 1];
        const x0 = Math.round(px - (it.ax + 1) * 2 - 1), y0 = Math.round(py - (it.ay + 1) * 2 - 1);
        I.ART[key].frames[it.f || 0].forEach((row, r) => [...row].forEach((c, i) => { if (c !== ".") points.push({ near: true, what: "wreath", at: spot(a, x0 + (i + 1) * 2, y0 + (r + 1) * 2) }); }));
      }
      for (const f of faces) {
        if (f.back || cast.indexOf(a) < cast.indexOf(f.a)) continue;
        const box = /^(cross|wadeHug)/.test(a.pose) ? [f.box[0], f.box[1], f.box[2], f.box[3] + 2] : f.box;
        const hit = points.find((v) => (f.a !== a || v.near) && over(v.at, box));
        if (hit) found.add(`${scene} day ${day} ${width}px ${wx}: ${hit.what} of ${a.kind} (${a.pose}) over ${f.a.kind} (${f.a.pose})`);
      }
    }
  };
  const C = {
    halted: false,
    actor(sp) {
      const el = { style: {}, dataset: {}, isConnected: true, querySelector: () => null };
      el.fl = { insertAdjacentHTML() { this.lastElementChild = node(); }, appendChild() {}, insertBefore() {}, firstChild: null };
      const [kind] = sp.key.split("_");
      const a = { el, items: {}, x: 0, y: 0, d2: 1, w: sp.w, h: sp.h, speed: 40, strips: [{ src: sp.url }] };
      if (I.KINDS[kind]) a.kind = kind;
      else if (kind.startsWith("goat")) a.kind = "goat";
      el.parentNode = { appendChild: (e) => { const v = cast.find((c) => c.el === e); cast.splice(cast.indexOf(v), 1); cast.push(v); } };
      cast.push(a);
      return a;
    },
    place(a, x, y, d) { a.x = x; a.y = y; a.d2 = d; },
    pose(a, f, d) { a.d2 = d; },
    swap(a, sp) { a.strips = [{ src: sp.url }]; },
    at: (a, x, y) => ({ x, y }),
    async move(el, frames) { if (frames.at(-1).opacity !== undefined) el.style.opacity = frames.at(-1).opacity; return true; },
    async wait() { check(); return true; },
    async toss() {},
  };
  const c = ctx({ family: "clear", ...(wx === "hot" ? { temperature: 27 } : { family: wx }) });
  const card = { l: 0, r: width, left: 0, width, top: 500 };
  const X = { run: { later() {}, wear() {}, stage: {} }, C, S: S2, w: I.looksOf(c), d: { dead: true, data: {} }, plan: { scene, day, cell }, narrow: width < 296, card, cx: width / 2, gy: 500, speed: Math.max(34, width / 11) };
  await I.SCENES[scene](X);
  return [...found];
};

describe("ivanjdan-rs: faces stay free", () => {
  test("in every part and time of day, on 230, 300 and 374 px", async () => {
    const found = [];
    for (const [day, cells] of Object.entries(I.TABLE)) for (const [cell, list] of Object.entries(cells)) for (const scene of list) {
      for (const width of [230, 300, 374]) for (const wx of ["clear", "rain", "storm", "snow", "hot"]) found.push(...(await faceless(scene, +day, cell, width, wx)));
    }
    assert.deepEqual([...new Set(found.map((s) => s.replace(/ day \d \d+px \w+:/, ":")))], []);
  });
});
