// Puddles after rain (core/55-puddles.js): the rain table, the wet log and
// its replay, the drying rate, the history answer, the one request, what is
// drawn (forced or live), the layout and the art. The browser side:
// tests/browser/puddles.test.mjs.
import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { T, card, hass, fake } from "./env.mjs";

const { PUD, PUD_RAIN, PUDDLES, pudRate, pudSeen: seenOf, pudReplay, pudFromHistory, pudLayout, pudStage, pudForced, PUD_FRAMES, PUD_PAL, SF } = T;
const H = 3600000, MIN = 60000, T0 = Date.UTC(2026, 11, 1, 12);
const reset = () => Object.assign(PUDDLES, { asked: 0, logs: new Map(), deco: null, cur: null });
// The log of the test entity.
const log = (id = "weather.test") => PUDDLES.logs.get(id) || { points: [], seen: null };
const pts = (id) => log(id).points;
const live = T.SkyfolkCard._live;
// The log tests: puddles: false keeps DECOR from drawing (no layout here); the log is kept all the same.
const QUIET = { puddles: false };
// A card that is the page's owner (in the live set), with hass h (given
// before it joins, so its first update writes nothing; the tests call
// PUDDLES.note and DECOR.sync themselves, and DECOR never draws here).
function owner(cfg = {}, h = hass("cloudy", { temperature: 12 })) {
  const c = card(cfg, h);
  live.add(c);
  return c;
}
beforeEach(reset);
afterEach(() => { live.clear(); fake.doc.hidden = false; fake.win.matchMedia = () => ({ matches: false }); reset(); });

describe("what counts as rain", () => {
  test("rainy and sleet weigh 1; pouring, hail and storm rain 2; nothing else counts", () => {
    assert.deepEqual(PUD_RAIN, { rainy: 1, "snowy-rainy": 1, pouring: 2, hail: 2, "lightning-rainy": 2 });
    for (const s of ["lightning", "snowy", "fog", "exceptional", "unavailable", "unknown", "", "sunny", "cloudy"]) assert.equal(PUD_RAIN[s] || 0, 0, s);
  });
});

describe("replay", () => {
  const rain = (t, r = 1, k = 1) => ({ t, r, k }), dry = (t, k = 1) => ({ t, r: 0, k });
  test("no points: level 0", () => assert.equal(pudReplay([], T0).level, 0));
  test("rain that starts now shows at once; a level every 5 minutes, full after 20; pouring after 10; never above 4", () => {
    assert.equal(pudReplay([rain(T0)], T0).level, 1);
    for (const [m, l] of [[4, 1], [5, 1], [6, 2], [10, 2], [15, 3], [20, 4], [200, 4]]) assert.equal(pudReplay([rain(T0)], T0 + m * MIN).level, l, `${m} min`);
    assert.equal(pudReplay([rain(T0, 2)], T0 + 10 * MIN).level, 4);
    assert.equal(pudReplay([rain(T0, 2)], T0 + 300 * MIN).w, 4);
  });
  test("full, then dry at k = 1: one level an hour, nothing at exactly 4 hours", () => {
    const P = [rain(T0 - 20 * MIN), dry(T0)];
    assert.equal(pudReplay(P, T0).level, 4);
    for (const [h, l] of [[0.5, 4], [1.5, 3], [2.5, 2], [3.5, 1], [3.99, 1], [4, 0], [9, 0]]) assert.equal(pudReplay(P, T0 + h * H).level, l, `${h} h`);
  });
  test("a 3-minute shower: damp marks, gone within the hour", () => {
    const P = [rain(T0), dry(T0 + 3 * MIN)];
    assert.equal(pudReplay(P, T0 + 3 * MIN).level, 1);
    assert.equal(pudReplay(P, T0 + 63 * MIN).level, 0);
  });
  test("two showers add up; the dry spell between takes off what it should", () => {
    const P = [rain(T0), dry(T0 + 10 * MIN), rain(T0 + 70 * MIN), dry(T0 + 75 * MIN)];
    // 2 after the first, 1 an hour later, + 1 → 2
    assert.ok(Math.abs(pudReplay(P, T0 + 75 * MIN).w - 2) < 1e-9);
  });
  test("k = 3: full to nothing in 80 minutes; a change of k acts only from then on", () => {
    assert.equal(pudReplay([rain(T0 - 20 * MIN), dry(T0, 3)], T0 + 79 * MIN).level, 1);
    assert.equal(pudReplay([rain(T0 - 20 * MIN), dry(T0, 3)], T0 + 80 * MIN).level, 0);
    const a = pudReplay([rain(T0 - 20 * MIN), dry(T0, 1), dry(T0 + H, 3)], T0 + H).w;
    assert.ok(Math.abs(a - 3) < 1e-9, "the first hour at k = 1");
    assert.ok(pudReplay([rain(T0 - 20 * MIN), dry(T0, 1), dry(T0 + H, 3)], T0 + H + 20 * MIN).w < a, "and never back up without rain");
  });
  test("the 4-hour rule holds even with a drying rate of 0", () => {
    assert.equal(pudReplay([rain(T0 - 20 * MIN), dry(T0, 0)], T0 + 4 * H).level, 0);
    assert.equal(pudReplay([rain(T0 - 20 * MIN), dry(T0, 0)], T0 + 3.9 * H).level, 4);
  });
});

describe("drying rate", () => {
  test("1 in freezing to mild, 1.5 warm, 2 hot; × 1.5 for wind; fog and snow 1; between 1 and 3", () => {
    for (const band of ["freezing", "cold", "cool", "mild"]) assert.equal(pudRate({ condition: "cloudy", band }), 1, band);
    assert.equal(pudRate({ condition: "cloudy", band: "warm" }), 1.5);
    assert.equal(pudRate({ condition: "sunny", band: "hot" }), 2);
    assert.equal(pudRate({ condition: "windy", band: "hot" }), 3);
    assert.equal(pudRate({ condition: "windy-variant", band: "cool" }), 1.5);
    for (const [v, u] of [[29, "km/h"], [18, "mph"], [8, "m/s"]]) assert.equal(pudRate({ condition: "cloudy", band: "mild", windMs: SF.windMs(v, u) }), 1.5, `${v} ${u}`);
    assert.equal(pudRate({ condition: "cloudy", band: "mild", windMs: SF.windMs(25, "km/h") }), 1);
    assert.equal(pudRate({ condition: "fog", band: "hot", windMs: 20 }), 1);
    assert.equal(pudRate({ condition: "snowy", band: "warm", windMs: 20 }), 1);
    assert.equal(pudRate(null), 1);
  });
});

describe("the history answer", () => {
  const S = T0 - 4 * H, U = T0;
  test("the documented shape; lc wins over lu; clamped to the start; after until dropped; sorted; equal neighbours collapse", () => {
    const l = [{ s: "cloudy", lu: (S - H) / 1000 }, { s: "rainy", lu: (T0 - 2 * H) / 1000, lc: (T0 - 3 * H) / 1000, a: {} },
      { s: "pouring", lu: (T0 - 90 * MIN) / 1000 }, { s: "cloudy", lu: (T0 - H) / 1000 }, { s: "sunny", lu: (T0 - 30 * MIN) / 1000 }, { s: "rainy", lu: (T0 + MIN) / 1000 }];
    assert.deepEqual(pudFromHistory([...l].reverse(), S, U, 1.5), [
      { t: S, r: 0, k: 1.5 }, { t: T0 - 3 * H, r: 1, k: 1.5 }, { t: T0 - 90 * MIN, r: 2, k: 1.5 }, { t: T0 - H, r: 0, k: 1.5 },
    ]);
  });
  test("several states before the start: the last one is the state at the start", () => {
    assert.deepEqual(pudFromHistory([{ s: "rainy", lu: (S - 2 * H) / 1000 }, { s: "cloudy", lu: (S - H) / 1000 }], S, U, 1), [{ t: S, r: 0, k: 1 }]);
  });
  test("anything unreadable: no points, nothing thrown", () => {
    for (const v of [null, undefined, {}, "nope", 3, [null, 1, "x", { s: 1, lu: 5 }, { s: "rainy" }, { s: "rainy", lu: "x" }]]) assert.deepEqual(pudFromHistory(v, S, U, 1), []);
  });
  test("merged in front of the live log: history rain until 30 min before load + a dry live log", () => {
    const c = owner(QUIET);
    PUDDLES.note(c, T0);
    PUDDLES.asked = T0;
    PUDDLES.take({ "weather.test": [{ s: "rainy", lu: (S) / 1000 }, { s: "cloudy", lu: (T0 - 30 * MIN) / 1000 }] }, "weather.test");
    assert.equal(pudReplay(pts(), T0).level, 4);
    assert.equal(pudReplay(pts(), T0 + 50 * MIN).level, 3);
  });
  test("a tab hidden at load asks later: the answer is the truth up to then, nothing after the first update is thrown away", () => {
    const c = owner(QUIET);
    PUDDLES.note(c, T0); // dry at load, then nothing seen (the tab is hidden)
    PUDDLES.asked = T0 + H; // asked when the tab is shown
    PUDDLES.take({ "weather.test": [{ s: "cloudy", lu: (T0 - 3 * H) / 1000 }, { s: "rainy", lu: (T0 + 20 * MIN) / 1000 }, { s: "cloudy", lu: (T0 + 50 * MIN) / 1000 }] }, "weather.test");
    assert.equal(log().seen, T0 + H);
    PUDDLES.note(c, T0 + H + MIN);
    assert.equal(pudReplay(pts(), T0 + H + MIN).level, 4, "the rain in between counts");
  });
  test("history says dry, the live log has rain since load: that rain counts", () => {
    const c = owner(QUIET, hass("rainy", { temperature: 12 }));
    PUDDLES.note(c, T0);
    PUDDLES.asked = T0;
    PUDDLES.take({ "weather.test": [{ s: "cloudy", lu: S / 1000 }] }, "weather.test");
    assert.equal(pudReplay(pts(), T0 + 10 * MIN).level, 2);
  });
});

describe("the live log", () => {
  const rainy = (c) => { c._hass = hass("rainy", { temperature: 12 }); c._sc = c._scene(c._hass); };
  test("a point only when the rain or the drying rate changes; the gap rule; only the owner writes", () => {
    const c = owner(QUIET);
    PUDDLES.note(c, T0);
    PUDDLES.note(c, T0 + MIN);
    assert.equal(pts().length, 1);
    rainy(c);
    PUDDLES.note(c, T0 + 2 * MIN);
    PUDDLES.note(c, T0 + 10 * MIN);
    assert.deepEqual(pts().map((p) => p.r), [0, 1]);
    const before = pudReplay(pts(), T0 + 50 * MIN).level;
    PUDDLES.note(c, T0 + 50 * MIN); // 40 quiet minutes: unobserved, counted as dry
    assert.deepEqual(pts().map((p) => [p.t, p.r]), [[T0, 0], [T0 + 2 * MIN, 1], [T0 + 10 * MIN, 0], [T0 + 50 * MIN, 1]]);
    assert.ok(pudReplay(pts(), T0 + 50 * MIN).level < before, "the gap only lowers the level");
    PUDDLES.note(card({ entity: "weather.other" }, hass("rainy")), T0 + 51 * MIN);
    assert.equal(pts().length, 4, "a card that is not the owner writes nothing");
  });
  test("steady rain on a quiet install (an update every 20 minutes, as the sun at night): full after an hour", () => {
    const c = owner(QUIET);
    rainy(c);
    for (let m = 0; m <= 60; m += 20) PUDDLES.note(c, T0 + m * MIN);
    assert.equal(pudReplay(seenOf(log(), T0 + 60 * MIN), T0 + 60 * MIN).level, 4);
  });
  test("back on a page that was not fed: the time since the last update counts as dry at once", () => {
    const c = owner(QUIET);
    rainy(c);
    PUDDLES.note(c, T0); // rain starts, then the phone sleeps for two hours
    assert.equal(PUDDLES.state(c, T0 + 10 * MIN).level, 2, "within the gap: still raining");
    assert.equal(PUDDLES.state(c, T0 + 2 * H).level, 0, "no full puddles that were never seen");
  });
  test("another entity has its own log; coming back finds its own again", () => {
    const c = owner(QUIET);
    rainy(c);
    PUDDLES.note(c, Date.now()); // (the card's own updates below run at the real time)
    c.setConfig({ entity: "weather.two", puddles: false });
    c.hass = { states: { "weather.two": { state: "cloudy", attributes: {} } } };
    assert.equal(pts("weather.two").length, 1);
    assert.deepEqual(pts().map((p) => p.r), [1], "the first log is kept");
  });
  test("pruning keeps one point older than 4 hours", () => {
    const c = owner(QUIET);
    PUDDLES.logs.set("weather.test", { points: [{ t: T0 - 6 * H, r: 1, k: 1 }, { t: T0 - 5 * H, r: 0, k: 1 }, { t: T0 - 1 * H, r: 1, k: 1 }], seen: T0 - MIN });
    PUDDLES.note(c, T0);
    assert.deepEqual(pts().map((p) => p.t), [T0 - 5 * H, T0 - H, T0]);
  });
});

describe("the one history request", () => {
  const spy = (answer) => {
    const h = hass("cloudy", { temperature: 12 });
    h.calls = [];
    h.callWS = (m) => { h.calls.push(m); return answer ? answer(m) : Promise.resolve({}); };
    return h;
  };
  test("the exact message, start 4 hours ago, asked once whatever happens next", () => {
    const h = spy(), c = owner({}, h);
    T.DECOR.sync();
    assert.equal(h.calls.length, 1);
    const m = h.calls[0], start = Date.parse(m.start_time);
    assert.ok(Math.abs(Date.now() - 4 * H - start) < MIN);
    assert.deepEqual({ ...m, start_time: "x" }, { type: "history/history_during_period", start_time: "x", entity_ids: ["weather.test"], include_start_time_state: true, significant_changes_only: true, minimal_response: true, no_attributes: true });
    for (let i = 0; i < 5; i++) c.hass = h;
    owner({}, h);
    c.setConfig({ entity: "weather.test" });
    c.hass = h;
    assert.equal(h.calls.length, 1);
  });
  test("not asked: reduced motion, seasonal: false, puddles: false, a hidden tab, no weather entity, no callWS; asked once the tab is shown", () => {
    const h = spy();
    fake.win.matchMedia = () => ({ matches: true });
    owner({}, h); T.DECOR.sync(); live.clear(); fake.win.matchMedia = () => ({ matches: false });
    owner({ seasonal: false }, h); T.DECOR.sync(); live.clear();
    owner({ puddles: false }, h); T.DECOR.sync(); live.clear();
    owner({ entity: "weather.none" }, h); T.DECOR.sync(); live.clear();
    const bare = hass("cloudy");
    owner({}, bare); T.DECOR.sync(); live.clear();
    assert.equal(h.calls.length, 0);
    assert.equal(PUDDLES.asked, 0);
    fake.doc.hidden = true;
    owner({}, h); T.DECOR.sync();
    assert.equal(h.calls.length, 0);
    fake.doc.hidden = false;
    T.DECOR.sync();
    assert.equal(h.calls.length, 1);
  });
  test("the editor preview's forced motion asks nothing and draws no caps or puddles where the device asks for reduced motion", () => {
    const h = spy();
    fake.win.matchMedia = () => ({ matches: true });
    T.SHOW.force = true;
    try {
      assert.equal(T.SHOW.reduced(), false, "the preview's own show plays");
      assert.equal(T.SHOW.deviceReduced(), true, "the device still asks for reduced motion");
      const c = owner({ preview: { condition: "snowy" } }, h);
      assert.equal(T.CAPS.wanted(c), true, "snow would bring caps");
      T.DECOR.sync();
      assert.equal(h.calls.length, 0, "no history request");
      assert.equal(PUDDLES.asked, 0);
      assert.equal(T.CAPS.deco, null, "no snow caps");
      assert.equal(PUDDLES.deco, null, "no puddles");
    } finally {
      T.SHOW.force = false;
      T.DECOR.stop();
    }
    assert.equal(T.SHOW.deviceReduced(), true);
    fake.win.matchMedia = () => ({ matches: false });
    assert.equal(T.SHOW.deviceReduced(), false);
    T.SHOW.force = true;
    try { assert.equal(T.SHOW.deviceReduced(), false, "force on a device without reduced motion changes nothing"); } finally { T.SHOW.force = false; }
  });
  test("a rejection, a throw and a call that never settles throw nothing; no second call", async () => {
    for (const answer of [() => Promise.reject({ code: "unknown_command" }), () => { throw new Error("boom"); }, () => new Promise(() => {})]) {
      reset();
      const h = spy(answer);
      owner({}, h);
      T.DECOR.sync();
      await new Promise((r) => setTimeout(r, 5));
      T.DECOR.sync();
      assert.equal(h.calls.length, 1);
      assert.deepEqual(pts(), []);
      live.clear();
    }
  });
  test("a good answer joins the log; one after the timeout is ignored", async (t) => {
    const later = [];
    const h = spy(() => new Promise((r) => later.push(r)));
    owner({}, h);
    t.mock.timers.enable({ apis: ["setTimeout"] });
    T.DECOR.sync();
    t.mock.timers.tick(PUD.TIMEOUT + 1);
    later[0]({ "weather.test": [{ s: "rainy", lu: (Date.now() - 4 * H) / 1000 }] });
    await new Promise((r) => setImmediate(r));
    assert.deepEqual(pts(), [], "late: ignored");
    t.mock.timers.reset();
    reset(); live.clear();
    const h2 = spy(() => Promise.resolve({ "weather.test": [{ s: "rainy", lu: (Date.now() - 4 * H) / 1000 }, { s: "cloudy", lu: (Date.now() - 30 * MIN) / 1000 }] }));
    const c = owner({}, h2);
    T.DECOR.sync();
    c._config.puddles = false; // asked; now keep DECOR from drawing when the answer comes (no layout here)
    await new Promise((r) => setImmediate(r));
    assert.deepEqual(pts().map((p) => p.r), [1, 0]);
    assert.equal(PUDDLES.state(c).level, 4);
  });
});

describe("what is drawn", () => {
  test("a forced level, a forced condition, the live log; ice, palette, fog", () => {
    assert.deepEqual([true, false, 0, 2, 4, 9, -1, "3", "x", null, undefined].map(pudForced), [4, 0, 0, 2, 4, 4, 0, 3, null, null, null]);
    const c = card({}, hass("cloudy", { temperature: 12 })); // not the owner: DECOR is not asked to draw
    const st = (pv) => { c.setPreview(pv); return PUDDLES.state(c, Date.now() + Math.random()); };
    assert.equal(st({ puddles: 2 }).level, 2);
    assert.deepEqual([st({ condition: "pouring" }).level, st({ condition: "pouring" }).rain], [4, 2]);
    assert.equal(st({ condition: "lightning" }).level, 0);
    assert.equal(st({ condition: "sunny", puddles: 3 }).level, 3);
    assert.deepEqual([st({ condition: "rainy", puddles: 1 }).level, st({ condition: "rainy", puddles: 1 }).rain], [1, 1]);
    assert.equal(st({ condition: "cloudy", band: "freezing", puddles: true }).ice, true);
    assert.equal(st({ condition: "cloudy", band: "cool", puddles: true }).ice, false);
    assert.deepEqual(["night", "dawn", "dusk", "morning", "afternoon"].map((phase) => st({ phase, puddles: 4 }).pal), ["night", "low", "low", "day", "day"]);
    assert.equal(st({ condition: "fog", puddles: 4 }).fog, true);
    c.setPreview(null);
    assert.equal(PUDDLES.state(c, Date.now() + 5).level, 0, "live and dry");
    assert.equal(PUDDLES.wanted(c), false);
    c.setPreview({ puddles: 4 });
    assert.equal(PUDDLES.wanted(c), true);
    c.setConfig({ entity: "weather.test", puddles: false });
    assert.equal(PUDDLES.wanted(c), false, "puddles: false");
  });
  test("the address: puddles, puddles:n, sf_puddles=n, the label; puddles:9 is unknown", () => {
    const P = (s) => T.parseUrlPreview(s, "");
    assert.equal(P("?sf_preview=puddles").overrides.puddles, 4);
    assert.equal(P("?sf_preview=cloudy,dusk,puddles:2").overrides.puddles, 2);
    assert.equal(P("?sf_preview=cloudy,dusk,puddles:2").label, "cloudy · dusk · puddles 2");
    assert.equal(P("?sf_puddles=3").overrides.puddles, 3);
    assert.equal(P("?sf_puddles=0").label, "puddles 0");
    assert.deepEqual(P("?sf_preview=cloudy,puddles:9").unknown, ["puddles:9"]);
    assert.deepEqual(P("?sf_puddles=7").unknown, ["sf_puddles=7"]);
  });
});

describe("layout", () => {
  test("deterministic; one to three; inside the slot and the card minus the corners; narrow slots hold smaller ones; ranks near 30/40/30", () => {
    const n = { 1: 0, 2: 0, 3: 0 };
    for (let w = 80; w <= 1200; w += 7) for (let seed = 1; seed < 60; seed++) {
      const L = pudLayout(w, seed * 7919);
      assert.deepEqual(pudLayout(w, seed * 7919), L);
      const W = w - 24, slots = Math.min(3, Math.max(1, Math.floor(W / 110))), S = W / slots;
      assert.ok(L.length >= 1 && L.length <= 3);
      let prev = -Infinity;
      for (const p of L) {
        const half = (PUD_FRAMES.water[p.rank][0].length * 2) / 2;
        assert.ok(p.at - half >= -0.5 && p.at + half <= W + 0.5, `${w}: inside`);
        assert.ok(p.at - half >= p.slot * S - 0.5 && p.at + half <= (p.slot + 1) * S + 0.5, `${w}: in its slot ${p.slot}`);
        assert.ok(p.at - half >= prev - 0.5, `${w}: no overlap`);
        prev = p.at + half;
        if (S < 50) assert.equal(p.rank, 1);
        else if (S < 70) assert.ok(p.rank <= 2);
        if (S >= 70) n[p.rank]++;
      }
    }
    const all = n[1] + n[2] + n[3];
    assert.ok(Math.abs(n[3] / all - 0.3) < 0.05 && Math.abs(n[2] / all - 0.4) < 0.05 && Math.abs(n[1] / all - 0.3) < 0.05, JSON.stringify(n));
  });
  test("the stage of each rank at each level (each puddle steps down a size an hour, small ones first)", () => {
    const table = [0, 1, 2, 3, 4].map((l) => [3, 2, 1].map((r) => pudStage(r, l)));
    assert.deepEqual(table, [[-1, -1, -1], [0, -1, -1], [1, 0, -1], [2, 1, 0], [3, 2, 1]]);
  });
});

describe("art", () => {
  test("rows of one length; every letter in every palette; ice has the water's outline; the ripple: 8 frames, the last 4 clear", () => {
    const keys = Object.keys(PUD_PAL.day);
    for (const k of ["low", "night"]) assert.deepEqual(Object.keys(PUD_PAL[k]), keys);
    for (const pal of Object.values(PUD_PAL)) for (const v of Object.values(pal)) assert.match(v, /^#[0-9a-f]{6}$/);
    const letters = new Set();
    for (const f of [...PUD_FRAMES.water, ...PUD_FRAMES.ice, ...PUD_FRAMES.ripple]) {
      assert.equal(new Set(f.map((r) => r.length)).size, 1);
      for (const r of f) for (const ch of r) if (ch !== ".") letters.add(ch);
    }
    for (const ch of letters) assert.ok(keys.includes(ch), ch);
    PUD_FRAMES.water.forEach((f, s) => assert.deepEqual(PUD_FRAMES.ice[s].map((r) => r.replace(/[^.]/g, "x")), f.map((r) => r.replace(/[^.]/g, "x")), `stage ${s}`));
    // a dip, not a mound: the rim on top (the card's border), each row below it narrower
    const wide = (r) => r.replace(/^\.+|\.+$/g, "").length;
    for (const f of PUD_FRAMES.water.slice(1)) {
      assert.match(f[0], /^q+$/);
      f.slice(1).forEach((r, i) => assert.ok(wide(r) < wide(f[i]) && !r.includes("q"), r));
      // no highlight on the outline: near white, it would be a hole on a white card
      f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "h") for (const n of [r[x - 1], r[x + 1], (f[y + 1] || "")[x]]) assert.ok(n && n !== ".", `${r} at ${x}`); }));
    }
    assert.ok(Math.max(...PUD_FRAMES.water.map((f) => f.length * 2)) <= PUD.H, "within the box");
    // water and ice both show on a white card (contrast of the body to white)
    const lum = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
    for (const pal of Object.values(PUD_PAL)) for (const k of ["p", "i"]) assert.ok(1.05 / (lum(pal[k]) + 0.05) >= 1.8, `${k} ${pal[k]}`);
    // the ripple's marks all fall on the water of a large and a medium puddle
    for (const [stage, xs] of [[2, [4]], [3, [4, 12]]]) for (const rx of xs) for (const f of PUD_FRAMES.ripple) f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") assert.match(PUD_FRAMES.water[stage][y][rx + x], /[ph]/, `stage ${stage}, ${rx + x},${y}`); }));
    assert.equal(PUD_FRAMES.ripple.length, 8);
    for (const f of PUD_FRAMES.ripple.slice(4)) assert.ok(f.every((r) => /^\.+$/.test(r)));
  });
  test("the puddle art stays the core's: no show holds it (it would be released with that show)", () => {
    const mine = Object.values(T.pudArt);
    assert.ok(T.SEASONS.some((s) => s.arts && s.arts.length), "shows do hold their own art");
    assert.deepEqual(T.SEASONS.filter((s) => (s.arts || []).some((a) => mine.includes(a))).map((s) => s.id), []);
  });
});

describe("the host stays idle", () => {
  test("the core, the card and the helper files call Home Assistant exactly once: callWS in core/55-puddles.js", () => {
    const re = /callWS|callApi|callService|fetchWithAuth|subscribeMessage|sendMessage|subscribeEvents|sendWS|hassUrl|\.connection\b|\.auth\b|\bfetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon/g;
    const hits = [];
    for (const dir of ["core", "card", "helpers"]) {
      const d = path.join(import.meta.dirname, "..", "..", "src", dir);
      for (const f of fs.readdirSync(d).filter((f) => f.endsWith(".js"))) {
        const code = fs.readFileSync(path.join(d, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/.*$/gm, "$1");
        for (const m of code.matchAll(re)) hits.push(`${dir}/${f}: ${m[0]}`);
      }
    }
    assert.deepEqual(hits, ["core/55-puddles.js: callWS"]);
  });
});

// With the sky off the puddles go with it, unless puddles: true is written
// (docs/DECISIONS.md, "Shows without the sky"): one check for the draw, the
// request and ctx.wet.
describe("the puddles with the sky off", () => {
  test("puddlesOn: puddles: true, or not false and the sky on (a preview's sky counts)", () => {
    const on = (cfg) => T.puddlesOn(card(cfg));
    assert.equal(on({}), true);
    assert.equal(on({ puddles: false }), false);
    assert.equal(on({ sky: false }), false);
    assert.equal(on({ sky: false, puddles: true }), true);
    assert.equal(on({ sky: false, puddles: false }), false);
    assert.equal(on({ preview: { sky: 0 } }), false);
    assert.equal(on({ sky: false, preview: { sky: 1 } }), true);
    assert.equal(T.puddlesOn(null), true, "no card: as the default");
  });
  test("sky: false and puddles unset: no history request, nothing drawn, wet 0; puddles: true brings all three back", async () => {
    const h = hass("rainy", { temperature: 12 });
    h.calls = [];
    h.callWS = (m) => { h.calls.push(m); return Promise.resolve({}); };
    const c = owner({ sky: false, preview: { puddles: 3 } }, h);
    T.DECOR.sync();
    assert.equal(h.calls.length, 0, "no history request");
    assert.equal(PUDDLES.asked, 0);
    assert.equal(PUDDLES.wanted(c), false);
    assert.equal(T.seasonCtx(c).wet, 0);
    live.clear();
    const d = owner({ sky: false, puddles: true, preview: { puddles: 3 } }, h);
    assert.equal(PUDDLES.wanted(d), true);
    assert.equal(T.seasonCtx(d).wet, 3);
    d._config.puddles = false; // keep DECOR from drawing (no layout here) once asked
    PUDDLES.ask(d);
    assert.equal(h.calls.length, 0, "puddles: false again asks nothing");
    d._config.puddles = true;
    PUDDLES.ask(d);
    assert.equal(h.calls.length, 1, "puddles: true asks the one request");
    d._config.puddles = false; // keep DECOR from drawing when the answer comes (no layout here)
    await new Promise((r) => setImmediate(r));
  });
});
