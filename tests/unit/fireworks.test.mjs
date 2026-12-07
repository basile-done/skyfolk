// The fireworks helper family (src/helpers/fireworks.js): its limits, each
// checked inside the family and here once for every show (a burst is a
// one-off, at most FW_R_MAX px, its bloom at most 0.3 and never white, every
// opacity change at least 400 ms, nothing larger than FW_SIZE_MAX, at most
// two rockets or bursts alive, everything fixed to the screen and under the
// keep-clear line, never over the watchers), the weather rule and the
// sequencer. On a page (keep-clear sampled, scrolling, teardown, the
// screenshot at a burst's peak): tests/browser/fireworks.test.mjs. Runs on
// the fixtures build, whose test-only show names the family.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { testBuilds, helperNames, HELPERS_SRC } from "../../dev/build.mjs";

process.env.SF_MODULE = testBuilds().fixtures;
const { T, seeded } = await import("./env.mjs");
const K = T.TOOLKIT;
const NAMES = helperNames().fireworks;

// Keyframe offsets as the Web Animations API spaces them.
function offsets(kf) {
  const n = kf.length, o = kf.map((k, i) => (k.offset != null ? k.offset : i === 0 ? 0 : i === n - 1 ? 1 : null));
  for (let i = 1; i < n; i++) if (o[i] == null) {
    let j = i;
    while (o[j] == null) j++;
    for (let k = i; k < j; k++) o[k] = o[i - 1] + ((o[j] - o[i - 1]) * (k - i + 1)) / (j - i + 1);
  }
  return o;
}
// The shortest opacity change of an element (ms; Infinity: none).
function shortestRamp(s) {
  const o = offsets(s.kf);
  let min = Infinity;
  for (let i = 1; i < s.kf.length; i++) if (s.kf[i].opacity !== s.kf[i - 1].opacity) min = Math.min(min, (o[i] - o[i - 1]) * s.ms);
  return min;
}
const xy = (tr) => { const m = /translate\((-?[\d.]+)px,(-?[\d.]+)px\)/.exec(tr); return [+m[1], +m[2]]; };
const centre = (s, kf) => { const [x, y] = xy(kf.transform); return [x + s.w / 2, y + s.h / 2]; };
const peak = (s) => Math.max(...s.kf.map((k) => k.opacity));
const gradientFirst = (css) => /radial-gradient\(circle,(#[0-9a-f]{6})/i.exec(css)[1];
const SHAPES = ["ring", "double", "willow"];
// Many plans: every shape, with sane and wild options, over seeds.
function everyBurst() {
  const out = [];
  for (let s = 1; s <= 12; s++) for (const shape of SHAPES) for (const o of [{}, { r: 500, sparks: 99, droop: 400, drift: 999, ms: 10 }, { r: -5, sparks: 1, ms: 99999 }]) {
    out.push({ shape, o, plan: K.fwBurstPlan(300, 300, { colours: ["#ff7aa8", "#ffc94a"], shape, ...o }, seeded(s)) });
  }
  return out;
}

describe("fireworks: the family", () => {
  test("loaded with the show that names it; its names in the toolkit; every name carries the family's prefix", () => {
    assert.ok(T.LOADER.helpers.get("fireworks"), "loaded");
    for (const n of ["fwRocket", "fwBurst", "fwGlow", "fwSky", "fwVolley", "fwRects"]) {
      assert.ok(NAMES.includes(n), n);
      assert.equal(typeof K[n], "function", n);
    }
    for (const n of NAMES) assert.match(n, /^(fw[A-Z]|FW_)/, `${n}: prefixed, so a show does not shadow it by accident`);
  });
  test("source rules: no top-level let, no clock reads, no repeating animation; everything goes on the stage through one place, fixed to the screen, animated through the run", () => {
    const src = fs.readFileSync(`${HELPERS_SRC}/fireworks.js`, "utf8");
    assert.doesNotMatch(src, /^let\s/m);
    assert.doesNotMatch(src, /\bgetHours\b|\bgetUTCHours\b|new Date\(/);
    assert.doesNotMatch(src, /\.animate\(|iterations|setTimeout|setInterval/);
    assert.equal(src.match(/run\.stage\.appendChild/g).length, 1, "one way onto the stage: fwPut");
    assert.match(src, /p\.dataset\.sfFixed = "";/);
    assert.doesNotMatch(src, /\bpuff\(/, "its own puff, under its own ramp rule");
  });
  test("the limits as named constants", () => {
    assert.equal(K.FW_R_MAX, 62);
    assert.equal(K.FW_BLOOM_MAX, 0.3);
    assert.equal(K.FW_RAMP, 400);
    assert.equal(K.FW_ALIVE, 2);
    assert.ok(K.FW_SIZE_MAX <= 110 && K.FW_GLOW_MAX <= 0.5);
  });
});

describe("fireworks: colours", () => {
  test("the first colour is never near white: swapped with the second, gold when both are", () => {
    assert.deepEqual(K.fwColours(["#ff7aa8", "#ffc94a"]), ["#ff7aa8", "#ffc94a"]);
    assert.deepEqual(K.fwColours(["#fff1c9", "#8fc8ff"]), ["#8fc8ff", "#fff1c9"]);
    assert.deepEqual(K.fwColours(["#FFFFFF", "#f7f7f2"]), ["#ffc94a", "#f7f7f2"]);
    assert.deepEqual(K.fwColours(["#2a5bb5"]), ["#2a5bb5", "#2a5bb5"], "one colour: both");
    assert.deepEqual(K.fwColours(), K.FW_GOLD, "none: gold");
    assert.equal(K.fwWhite("#c0c0c0"), true);
    assert.equal(K.fwWhite("#ffc94a"), false);
    assert.throws(() => K.fwColours(["red", "#ffffff"]), /#rrggbb/);
  });
});

describe("fireworks: a burst's plan", () => {
  const all = everyBurst();
  test("a one-off: every element comes from nothing and goes back to nothing, once (no repeat)", () => {
    for (const { plan } of all) for (const s of plan) {
      assert.equal(s.kf[0].opacity, 0, `${s.kind} starts at 0`);
      assert.equal(s.kf[s.kf.length - 1].opacity, 0, `${s.kind} ends at 0`);
      assert.ok(!("iterations" in s), s.kind);
    }
  });
  test("every opacity change takes 400 ms at least", () => {
    for (const { shape, o, plan } of all) for (const s of plan) assert.ok(shortestRamp(s) >= K.FW_RAMP - 1e-6, `${shape} ${JSON.stringify(o)} ${s.kind}: ${shortestRamp(s)} ms`);
  });
  test("the bloom: at most 0.3, in the first colour, never white (also when the show's first colour is)", () => {
    for (const { plan } of all) {
      const b = plan.filter((s) => s.kind === "bloom");
      assert.equal(b.length, 1);
      assert.ok(peak(b[0]) <= K.FW_BLOOM_MAX, `${peak(b[0])}`);
    }
    const w = K.fwBurstPlan(300, 300, { colours: ["#fff1c9", "#ff7aa8"] }).find((s) => s.kind === "bloom");
    assert.equal(gradientFirst(w.css), "#ff7aa8");
    assert.equal(K.fwWhite(gradientFirst(w.css)), false);
  });
  test("small: the sparks open at most FW_R_MAX px from the centre; no element over FW_SIZE_MAX; nothing full-screen", () => {
    for (const { shape, o, plan } of all) {
      for (const s of plan) assert.ok(s.w <= K.FW_SIZE_MAX && s.h <= K.FW_SIZE_MAX, `${s.kind} ${s.w}×${s.h}`);
      const sparks = plan.filter((s) => s.kind === "spark");
      assert.ok(sparks.length >= 8 && sparks.length <= 24 + 15, `${shape}: ${sparks.length} sparks`);
      for (const s of sparks) {
        const [x, y] = centre(s, s.kf[2]);
        assert.ok(Math.hypot(x - 300, y - 300) <= K.FW_R_MAX + 1, `${shape} ${JSON.stringify(o)}: ${Math.hypot(x - 300, y - 300)}`);
      }
    }
  });
  test("it reads on a white card and on a night sky: every spark has a dark rim and tail dots behind it, at full opacity when the ring is open", () => {
    for (const { plan } of all) {
      const sparks = plan.filter((s) => s.kind === "spark"), tails = plan.filter((s) => s.kind === "tail");
      assert.ok(sparks.every((s) => /box-shadow:0 0 0 1px rgba\(46,32,31/.test(s.css) && s.w >= 4 && peak(s) === 1));
      assert.ok(tails.length >= sparks.length, "a tail behind every spark");
    }
  });
  test("the shapes: one ring alternating the two colours; a double ring (the inner one in the second colour, half as wide); a willow that hangs lower and longer", () => {
    const [ring, dbl, wil] = SHAPES.map((shape) => K.fwBurstPlan(300, 300, { colours: ["#ff7aa8", "#6fdc9a"], shape, sparks: 16 }, seeded(3)));
    const cols = (p) => new Set(p.filter((s) => s.kind === "spark").map((s) => /background:(#[0-9a-f]{6})/.exec(s.css)[1]));
    assert.deepEqual([...cols(ring)].sort(), ["#6fdc9a", "#ff7aa8"]);
    const inner = dbl.filter((s) => s.kind === "spark" && s.css.includes("#6fdc9a"));
    assert.ok(inner.length >= 6 && inner.every((s) => Math.hypot(...centre(s, s.kf[2]).map((v) => v - 300)) < 0.6 * K.FW_R_MAX));
    const fall = (p) => Math.max(...p.filter((s) => s.kind === "spark").map((s) => centre(s, s.kf[3])[1] - centre(s, s.kf[2])[1]));
    assert.ok(fall(wil) > fall(ring) + 15, "the willow hangs lower");
    assert.ok(wil.find((s) => s.kind === "spark").ms > ring.find((s) => s.kind === "spark").ms, "and longer");
    assert.equal(K.fwBurstPlan(0, 0, { shape: "nonsense" }).filter((s) => s.kind === "spark").length, 18, "an unknown shape is a ring");
  });
  test("the wind: the sparks drift to one side as they fade", () => {
    const p = K.fwBurstPlan(300, 300, { drift: 30 }, seeded(2)).filter((s) => s.kind === "spark");
    assert.ok(p.every((s) => centre(s, s.kf[3])[0] - centre(s, s.kf[2])[0] > 25));
  });
});

describe("fireworks: the glow, the rocket, its trail and the fizzle", () => {
  test("the fog glow: one soft disc of FW_SIZE_MAX px at most, at most FW_GLOW_MAX, slow, never white at its core nor in its ring", () => {
    const stops = (css) => [...css.matchAll(/(#[0-9a-f]{6})[0-9a-f]{2} /gi)].map((m) => m[1]);
    for (const cs of [["#ff7aa8", "#ffc94a"], ["#fff1c9", "#8fc8ff"], ["#8fc8ff", "#fff1c9"], ["#ffffff", "#f7f7f2"]]) {
      const [g] = K.fwGlowPlan(300, 300, { colours: cs });
      assert.equal(K.fwGlowPlan(300, 300, { colours: cs }).length, 1);
      assert.ok(g.w <= K.FW_SIZE_MAX && peak(g) <= K.FW_GLOW_MAX);
      assert.ok(shortestRamp(g) >= 800, "slower than any ramp's minimum");
      assert.equal(K.fwWhite(gradientFirst(g.css)), false);
      assert.equal(stops(g.css).length, 3, g.css);
      for (const c of stops(g.css)) assert.equal(K.fwWhite(c), false, `${cs}: ${c} in ${g.css}`);
      assert.deepEqual([g.kf[0].opacity, g.kf[g.kf.length - 1].opacity], [0, 0]);
    }
  });
  test("the rocket: fades in as it leaves and out as it arrives, 400 ms each at least; a fizzle stops at 70 % and stays lit for its fall", () => {
    for (let s = 1; s <= 10; s++) for (const ms of [undefined, 10, 99999]) {
      const r = K.fwRisePlan(300, 800, 200, { ms }, seeded(s));
      assert.ok(r.ms >= 1200 && r.ms <= 2600);
      assert.ok(shortestRamp(r.el) >= K.FW_RAMP - 1e-6, `${shortestRamp(r.el)}`);
      assert.deepEqual([r.el.kf[0].opacity, r.el.kf[r.el.kf.length - 1].opacity], [0, 0]);
      assert.equal(r.top, 200);
      const f = K.fwRisePlan(300, 800, 200, { ms, fizzle: true }, seeded(s));
      assert.equal(f.top, 800 - 600 * K.FW_FIZZLE);
      assert.equal(K.FW_FIZZLE, 0.7);
      assert.equal(f.el.kf[f.el.kf.length - 1].opacity, 0.9, "lit at the top of a fizzle");
      const fall = K.fwFallPlan(300, f.top, {}, seeded(s));
      assert.equal(fall[0].kf[0].opacity, 0.9, "the fall goes on from there (no jump)");
      for (const e of fall) {
        assert.equal(e.kf[e.kf.length - 1].opacity, 0);
        assert.ok(shortestRamp(e) >= K.FW_RAMP - 1e-6, `${e.kind} ${shortestRamp(e)}`);
        if (e.kind === "puff") { assert.equal(e.kf[0].opacity, 0); assert.ok(e.w >= 4 && /box-shadow:0 0 0 1px/.test(e.css), "a puff dot with the dark rim"); }
      }
    }
  });
  test("the show's rocket picture instead of the streak; a near-white streak colour is not used", () => {
    const sp = { url: "data:x", w: 10, h: 16, n: 1 };
    const r = K.fwRisePlan(300, 800, 200, { sprite: sp });
    assert.deepEqual([r.el.w, r.el.h], [10, 16]);
    assert.match(r.el.html, /<img/);
    assert.doesNotMatch(K.fwRisePlan(300, 800, 200, { colour: "#ffffff" }).el.css, /#ffffff/);
  });
  test("a rocket launched from beside (o.from) climbs aslant to its burst; a fizzle stops on the way", () => {
    const r = K.fwRisePlan(500, 800, 200, { from: 380 }, seeded(1)), first = centre(r.el, r.el.kf[0]), lastAt = centre(r.el, r.el.kf[r.el.kf.length - 1]);
    assert.deepEqual([Math.round(first[0]), Math.round(lastAt[0])], [380, 500]);
    assert.deepEqual([r.from, r.x], [380, 500]);
    const f = K.fwRisePlan(500, 800, 200, { from: 380, fizzle: true }, seeded(1));
    assert.equal(Math.round(f.x), Math.round(380 + 120 * K.FW_FIZZLE));
  });
  test("a trail dot comes and goes in 800 ms (400 each way)", () => {
    const t = K.fwTrailPlan(10, 20);
    assert.equal(shortestRamp(t), 400);
    assert.deepEqual([t.kf[0].opacity, t.kf[2].opacity], [0, 0]);
  });
});

describe("fireworks: the weather rule", () => {
  const ctx = (family, condition = "x") => ({ family, condition });
  test("none in a storm or exceptional weather, glows in fog, every third rocket fizzles in rain, bursts otherwise", () => {
    assert.equal(K.fwSky(ctx("storm")), "none");
    assert.equal(K.fwSky(ctx("exceptional")), "none");
    assert.equal(K.fwSky(ctx("fog")), "glow");
    assert.equal(K.fwSky(ctx("rain")), "fizzle");
    for (const f of ["clear", "partly", "cloudy", "snow"]) assert.equal(K.fwSky(ctx(f)), "burst", f);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => K.fwSky(ctx("rain"), i)), ["burst", "burst", "fizzle", "burst", "burst", "fizzle"]);
    assert.deepEqual([0, 1, 2].map((i) => K.fwSky(ctx("fog"), i)), ["glow", "glow", "glow"]);
    assert.equal(K.fwSky(null), "burst", "no context: no weather to stop it");
    assert.deepEqual([0, 1, 2].map((i) => K.fwFate("fizzle", i)), ["burst", "burst", "fizzle"], "a forced fizzling sky: the same rule");
  });
});

describe("fireworks: where a burst goes", () => {
  const kc = { y: 120, floor: Infinity };
  test("the room: under the strip's line with the edge kept, in the upper 60 %, 150 px over the launch; none when it does not fit", () => {
    assert.deepEqual(K.fwRoom(kc, 1280, 800), { y0: 120 + K.FW_EDGE, y1: 480, bottom: 806 });
    assert.equal(K.fwRoom({ y: 420, floor: Infinity }, 1280, 800), null, "a tall strip: no room under it");
    const low = K.fwRoom({ y: 58, floor: 600 }, 1280, 800);
    assert.deepEqual(low, { y0: 58 + K.FW_EDGE, y1: 440, bottom: 590 }, "above a lower strip: launched over it");
    assert.equal(K.fwRoom({ y: 58, floor: 600 }, 1280, 800, 0, 16).bottom, 580, "a taller rocket picture starts higher, wholly above the strip");
    assert.equal(K.fwRoom(kc, 100, 800), null, "too narrow");
  });
  test("never over the watchers, never in the same tenth as the last two, inside the room", () => {
    const room = K.fwRoom(kc, 1280, 800), rnd = seeded(9);
    for (let i = 0; i < 300; i++) {
      const avoid = Array.from({ length: 1 + (i % 3) }, () => { const l = rnd() * 1100, t = 150 + rnd() * 500; return { l, t, r: l + 40 + rnd() * 120, b: t + 30 }; });
      const last = [2 + (i % 7), 2 + ((i + 3) % 7)], at = K.fwPlace(room, 1280, avoid, last, rnd);
      if (!at) continue;
      assert.ok(!last.includes(at.t), "a new tenth");
      assert.ok(at.y >= room.y0 && at.y <= room.y1 && at.x >= K.FW_EDGE && at.x <= 1280 - K.FW_EDGE);
      for (const q of avoid) {
        const apart = at.x + K.FW_EDGE <= q.l || at.x - K.FW_EDGE >= q.r || at.y + K.FW_EDGE + 48 <= q.t || at.y - K.FW_EDGE >= q.b;
        assert.ok(apart, `burst ${JSON.stringify(at)} over watchers ${JSON.stringify(q)}`);
        assert.ok(K.fwClimbClear(at.from, at.y0, at.x, at.y, q), "nor its rocket through them");
        assert.ok(at.y0 - at.y >= 2 * K.FW_CLIMB_MIN, "a climb");
        if (at.from !== at.x) assert.ok(Math.abs(at.from - at.x) <= K.FW_SLANT * (room.bottom - at.y) + 1e-6, "aslant, not sideways");
      }
    }
    assert.equal(K.fwPlace(room, 1280, [{ l: 0, t: 0, r: 1280, b: 800 }], [], rnd), null, "no room left: none");
  });
  test("a wide crowd under the sky: the rockets rise from beside it, or from just above the heads, and open above it, never through it or over it", () => {
    const room = K.fwRoom(kc, 1280, 800), rnd = seeded(4);
    for (const crowd of [[{ l: 140, t: 620, r: 1140, b: 700 }], [{ l: 0, t: 520, r: 1280, b: 600 }], [{ l: 200, t: 300, r: 1100, b: 360 }]]) {
      let found = 0, beside = 0;
      for (let i = 0; i < 200; i++) {
        const at = K.fwPlace(room, 1280, crowd, [], rnd);
        if (!at) continue;
        found++;
        const q = crowd[0];
        if (at.from !== at.x) beside++;
        assert.ok(at.y0 === room.bottom || at.y0 <= q.t - 20, `from the bottom or above the heads (${at.y0})`);
        assert.ok(K.fwClimbClear(at.from, at.y0, at.x, at.y, q) && K.fwApart(at.x, at.y, q), JSON.stringify(at));
      }
      if (crowd[0].t > 400) assert.ok(found > 150, `${JSON.stringify(crowd)}: ${found} of 200 placed (${beside} aslant)`);
      else assert.ok(found > 0, "a crowd high on the screen: beside it");
    }
  });
  test("the watchers ahead: one walking is swept on at its pace for a burst's life; a changed list is widened", () => {
    const before = [{ l: 100, t: 500, r: 130, b: 540 }], now = [{ l: 154, t: 500, r: 184, b: 540 }];
    assert.deepEqual(K.fwAhead(before, now, 1000), [{ l: 154, t: 500, r: 184 + 54 * K.FW_LIFE / 1000, b: 540 }]);
    assert.deepEqual(K.fwAhead(before, before, 1000), before, "standing still: where it is");
    assert.deepEqual(K.fwAhead([], now, 1000), [{ l: 94, t: 500, r: 244, b: 540 }]);
  });
  test("fwRects: actors, decorations and rects alike, gone ones left out, with a pad and room above", () => {
    const el = (l, t, r, b, on = true) => ({ isConnected: on, getBoundingClientRect: () => ({ left: l, top: t, right: r, bottom: b }) });
    const deco = { dead: false, boxes: new Map([["a", { x: 10, y: 20, w: 30, h: 40 }]]) };
    assert.deepEqual(K.fwRects([el(1, 2, 3, 4), { el: el(5, 6, 7, 8) }, deco, { l: 0, t: 0, r: 9, b: 9 }, el(1, 1, 2, 2, false), { ...deco, dead: true }, null, { el: null }]), [
      { l: 1, t: 2, r: 3, b: 4 }, { l: 5, t: 6, r: 7, b: 8 }, { l: 10, t: 20, r: 40, b: 60 }, { l: 0, t: 0, r: 9, b: 9 },
    ]);
    assert.deepEqual(K.fwRects([el(100, 200, 120, 240)], { pad: 12, up: 30 }), [{ l: 88, t: 170, r: 132, b: 252 }]);
    assert.deepEqual(K.fwRects(), []);
  });
});

// A run that records what goes on the stage; its animations end after a
// tick. strip: the card's strip ({ top, bottom } px; low on the screen: the
// shows play above it).
function fakeRun(strip) {
  const owner = strip ? { getBoundingClientRect: () => ({ left: 0, right: 600, width: 600, height: strip.bottom - strip.top, ...strip }) } : {};
  const stage = document.createElement("div"), run = { owner, stage, dead: false, puts: [], maxAlive: 0, ids: new Set() };
  stage.appendChild = (el) => { run.puts.push(el); return el; };
  run.fx = (el, kf, o) => {
    run.maxAlive = Math.max(run.maxAlive, run.fwAlive || 0);
    if (el.dataset.fwId) run.ids.add(el.dataset.fwId);
    el.kf = kf; el.o = o;
    // an animation ends after 20 turns of the event loop, not after a time:
    // a rocket's climb (one turn per run.sleep) then always drops its trail,
    // however busy the machine (a 15 ms timer could end it before the first)
    return { finished: new Promise((res) => { let n = 0; const tick = () => (++n >= 20 ? res() : setImmediate(tick)); tick(); }) };
  };
  run.sleep = () => new Promise((res) => setImmediate(() => res(!run.dead)));
  return run;
}
const fwOf = (run, kind) => run.puts.filter((e) => e.dataset.fw === kind);

describe("fireworks: on the stage (a recording run)", () => {
  test("every element is a particle fixed to the screen, kept under the keep-clear line however high it is asked to open", async () => {
    const run = fakeRun();
    assert.equal(await K.fwBurst(run, 640, -500, { colours: ["#ff7aa8", "#ffc94a"], shape: "willow", r: 62 }), true);
    assert.equal(await K.fwGlow(run, 640, 0, { colours: ["#6fdc9a", "#b48cff"] }), true);
    assert.equal(await K.fwRocket(run, 640, 820, -100), true);
    assert.ok(run.puts.length > 40);
    for (const el of run.puts) {
      assert.equal(el.className, "pt");
      assert.ok("sfFixed" in el.dataset, el.dataset.fw);
      for (const k of el.kf) assert.ok(xy(k.transform)[1] >= T.KEEP.y, `${el.dataset.fw} at ${k.transform}, line ${T.KEEP.y}`);
      assert.equal(el.o.iterations, undefined);
    }
    assert.ok(["bloom", "spark", "tail", "glow", "rocket", "trail"].every((k) => fwOf(run, k).length), "bloom, sparks, tails, glow, rocket and trail");
  });
  test("a rocket asked to start in or under a lower strip starts above it, the rocket and its trail wholly over the strip; too short a climb: none", async () => {
    const H = globalThis.innerHeight;
    globalThis.innerHeight = 800;
    try {
      const run = fakeRun({ top: 640, bottom: 720 }), floor = T.keepClear(run.owner).floor;
      assert.ok(floor < 640 && floor > 600, `a lower strip (${floor})`);
      assert.equal(await K.fwRocket(run, 300, 800, 200), true);
      for (const el of run.puts) for (const k of el.kf) { const [, y] = xy(k.transform), h = +/height:\s*(\d+)px/.exec(el.style.cssText)[1]; assert.ok(y + h <= floor, `${el.dataset.fw} at ${y}+${h}, floor ${floor}`); }
      const sp = { url: "data:x", w: 6, h: 16, n: 1 }, tall = fakeRun({ top: 640, bottom: 720 });
      assert.equal(await K.fwRocket(tall, 300, 900, 200, { sprite: sp }), true);
      const r = tall.puts.find((e) => e.dataset.fw === "rocket");
      assert.ok(xy(r.kf[0].transform)[1] + 16 <= floor, "a painted rocket too");
      const short = fakeRun({ top: 640, bottom: 720 });
      assert.equal(await K.fwRocket(short, 300, 800, floor - 40), false);
      assert.equal(short.puts.length, 0, "no rocket for a climb of 40 px");
    } finally { globalThis.innerHeight = H; }
  });
  test("a fizzling rocket: no burst, a grey puff, the fall", async () => {
    const run = fakeRun();
    assert.equal(await K.fwRocket(run, 300, 820, 300, { fizzle: true }), false);
    assert.ok(fwOf(run, "puff").length >= 5 && fwOf(run, "rocket").length === 2);
  });
  test("at most two rockets or bursts alive: the third waits for a slot", async () => {
    const run = fakeRun();
    await Promise.all([0, 1, 2, 3, 4].map((i) => K.fwBurst(run, 200 + 150 * i, 300)));
    assert.equal(run.maxAlive, 2);
    assert.equal(run.fwAlive, 0, "every slot freed");
    await Promise.all([K.fwRocket(run, 100, 800, 300), K.fwGlow(run, 300, 300), K.fwBurst(run, 500, 300), K.fwRocket(run, 700, 800, 300, { fizzle: true })]);
    assert.equal(run.maxAlive, 2);
  });
  test("the volley: rockets, then the finale; the show's colours and shapes in turn; the watchers asked for at each launch", async () => {
    const run = fakeRun();
    let asked = 0;
    const r = await K.fwVolley(run, { family: "clear", condition: "sunny" }, { n: 3, wait: 0, colours: [["#ff7aa8", "#ffc94a"], ["#6fdc9a", "#b48cff"]], shape: ["ring", "double", "willow"], finale: { n: 2 }, avoid: () => { asked++; return []; } });
    assert.deepEqual([r.sky, r.fired, r.burst, r.fizzled, r.done], ["burst", 5, 5, 0, true]);
    assert.equal(asked, 10, "asked at each launch and as each rocket arrives");
    assert.ok(run.maxAlive <= 2);
    assert.ok(fwOf(run, "spark").some((e) => e.style.cssText.includes("#6fdc9a")), "the second pair");
  });
  test("the volley passes the streak's and the trail's colours to its rockets", async () => {
    const run = fakeRun();
    await K.fwVolley(run, { family: "clear" }, { n: 1, wait: 0, colour: "#e8423f", trail: "#3355ff" });
    assert.ok(fwOf(run, "rocket")[0].style.cssText.includes("#e8423f") || fwOf(run, "rocket")[0].style.background.includes("232, 66, 63"), fwOf(run, "rocket")[0].style.cssText);
    assert.ok(fwOf(run, "trail").length && fwOf(run, "trail").every((e) => /#3355ff|51, 85, 255/.test(e.style.cssText)));
  });
  test("a bad colour throws when the volley is asked for, before anything flies, and no slot is kept", async () => {
    for (const o of [{ colours: [["red", "#ffffff"]] }, { colours: () => ["#ff0000", "blue"] }, { colours: () => { throw new Error("the show's own"); } }, { finale: { colours: ["gold"] } }, { trail: "orange" }]) {
      const run = fakeRun();
      await assert.rejects(K.fwVolley(run, { family: "clear" }, { n: 2, wait: 0, ...o }));
      assert.equal(run.puts.length, 0);
      assert.equal(run.fwAlive || 0, 0, "no slot leaked");
    }
    assert.throws(() => K.fwBurst(fakeRun(), 300, 300, { colours: ["nope"] }), /#rrggbb/);
    assert.throws(() => K.fwRocket(fakeRun(), 300, 800, 200, { colour: "red" }), /#rrggbb/);
  });
  test("a wide crowd: the volley still fires, from beside it; with no free place at all the rockets are dropped and the result says so", async () => {
    const W = globalThis.innerWidth, H = globalThis.innerHeight;
    globalThis.innerWidth = 1280; globalThis.innerHeight = 800;
    try {
      let run = fakeRun();
      const crowd = [{ l: 140, t: 620, r: 1140, b: 700 }];
      const r = await K.fwVolley(run, { family: "clear" }, { n: 4, wait: 0, avoid: () => crowd });
      assert.ok(r.burst >= 3 && r.fired + r.dropped === 4, JSON.stringify(r));
      for (const e of fwOf(run, "rocket")) { const [x, y] = centre({ w: 2, h: 6 }, e.kf[0]), q = crowd[0]; assert.ok(x < q.l - 8 || x > q.r + 8 || y < q.t, `launched beside or above the crowd (${x}, ${y})`); }
      run = fakeRun();
      const all = await K.fwVolley(run, { family: "clear" }, { n: 2, wait: 0, avoid: () => [{ l: 0, t: 0, r: 1280, b: 800 }] });
      assert.deepEqual([all.fired, all.burst, all.dropped], [0, 0, 2]);
    } finally { globalThis.innerWidth = W; globalThis.innerHeight = H; }
  });
  test("avoid is asked again as each rocket arrives: a watcher who walked under the burst's place is not covered (the burst does not open)", async () => {
    const run = fakeRun();
    let asked = 0;
    // at launch nobody is there; on arrival someone stands everywhere
    const r = await K.fwVolley(run, { family: "clear" }, { n: 1, wait: 0, avoid: () => (asked++ === 0 ? [] : [{ l: -1e4, t: -1e4, r: 1e4, b: 1e4 }]) });
    assert.equal(asked, 2, "asked at launch and on arrival");
    assert.deepEqual([r.fired, r.burst, r.dropped], [1, 0, 1]);
    assert.ok(fwOf(run, "rocket").length === 1 && fwOf(run, "spark").length + fwOf(run, "bloom").length === 0, "the rocket rose, no burst opened");
  });
  test("a forced sky: fizzle makes every third rocket fizzle (smaller bursts) whatever the weather; an unknown one is ignored", async () => {
    let run = fakeRun();
    const r = await K.fwVolley(run, { family: "clear", condition: "sunny" }, { n: 6, wait: 0, sky: "fizzle" });
    assert.deepEqual([r.sky, r.fired, r.burst, r.fizzled], ["fizzle", 6, 4, 2]);
    run = fakeRun();
    assert.equal((await K.fwVolley(run, { family: "clear" }, { n: 1, wait: 0, sky: "bogus" })).sky, "burst");
    run = fakeRun();
    const g = await K.fwVolley(run, { family: "clear" }, { n: 2, wait: 0, sky: "glow" });
    assert.ok(g.burst === 2 && fwOf(run, "glow").length === 2);
  });
  test("the volley in the weather: nothing in a storm, only glows in fog, every third fizzles in rain; nothing without room", async () => {
    let run = fakeRun();
    assert.deepEqual(await K.fwVolley(run, { family: "storm", condition: "lightning" }, { wait: 0 }), { sky: "none", fired: 0, burst: 0, fizzled: 0, dropped: 0, done: true });
    assert.equal(run.puts.length, 0);
    run = fakeRun();
    await K.fwVolley(run, { family: "fog", condition: "fog" }, { n: 3, wait: 0 });
    assert.ok(fwOf(run, "glow").length === 3 && !fwOf(run, "spark").length && !fwOf(run, "bloom").length);
    run = fakeRun();
    const wet = await K.fwVolley(run, { family: "rain", condition: "rainy" }, { n: 6, wait: 0 });
    assert.deepEqual([wet.fired, wet.burst, wet.fizzled], [6, 4, 2]);
    run = fakeRun();
    const h = globalThis.innerHeight;
    globalThis.innerHeight = 200;
    try { assert.equal((await K.fwVolley(run, { family: "clear" }, { wait: 0 })).fired, 0); } finally { globalThis.innerHeight = h; }
  });
});

describe("fireworks: the optional bursts (defaults unchanged)", () => {
  const sparkCol = (s) => /background:(#[0-9a-f]{6})/.exec(s.css)[1];
  const kinds = (p, k) => p.filter((s) => s.kind === k);
  test("defaults: a pair, and one colour, keep fwColours's rule (a white first colour never in the bloom)", () => {
    assert.deepEqual(K.fwPalette(["#fff1c9", "#8fc8ff"]), { bloom: "#8fc8ff", sparks: ["#8fc8ff", "#fff1c9"], pair: true });
    assert.deepEqual(K.fwPalette(["#ffffff"]), { bloom: "#ffc94a", sparks: ["#ffc94a", "#ffffff"], pair: true });
    assert.deepEqual(K.fwPalette(["#2a5bb5"]).sparks, ["#2a5bb5", "#2a5bb5"]);
    const p = K.fwBurstPlan(300, 300, { colours: ["#ff7aa8", "#ffc94a"] }, seeded(4)), q = K.fwBurstPlan(300, 300, { colours: ["#ff7aa8", "#ffc94a"], tails: "dots", glows: 1 }, seeded(4));
    assert.deepEqual(p, q, "no option: the same plan");
    assert.equal(K.fwGlowPlan(300, 300, { colours: ["#ff7aa8", "#ffc94a"] }).length, 1);
  });
  test("an all-white burst: one white colour without a bloom; white is never a bloom", () => {
    const p = K.fwBurstPlan(300, 300, { colours: ["#ffffff"], bloom: false }, seeded(1));
    assert.equal(kinds(p, "bloom").length, 0);
    assert.ok(kinds(p, "spark").every((s) => sparkCol(s) === "#ffffff"));
    const b = kinds(K.fwBurstPlan(300, 300, { colours: ["#ffffff", "#ffffff", "#f7f7f2"] }), "bloom")[0];
    assert.equal(K.fwWhite(gradientFirst(b.css)), false, "three near-white colours: a gold bloom");
  });
  test("three colours: the sparks take them in turn, a double ring's inner ring one later; the bloom the first that is not white", () => {
    const cs = ["#ff4a50", "#ffffff", "#6a9cff"], p = K.fwBurstPlan(300, 300, { colours: cs, shape: "double", sparks: 24 }, seeded(2));
    const sp = kinds(p, "spark").map(sparkCol);
    assert.deepEqual(sp.slice(0, 6), [cs[0], cs[1], cs[2], cs[0], cs[1], cs[2]]);
    assert.equal(sp[24], cs[1], "the inner ring starts one later");
    assert.equal(gradientFirst(kinds(p, "bloom")[0].css), "#ff4a50");
    assert.deepEqual(K.fwPalette(["#ffffff", "#6a9cff", "#ff4a50", "#000000"]).sparks, ["#ffffff", "#6a9cff", "#ff4a50"], "more than three: cut to three");
    assert.throws(() => K.fwBurstPlan(0, 0, { colours: ["#ff4a50", "red", "#6a9cff"] }), /#rrggbb/);
  });
  test("streak tails: one short streak behind each spark, under the house rule (from nothing and back, 400 ms ramps, small)", () => {
    for (const shape of SHAPES) {
      const p = K.fwBurstPlan(300, 300, { colours: ["#ff4a50", "#6a9cff"], shape, tails: "streak" }, seeded(5)), sp = kinds(p, "spark"), tl = kinds(p, "tail");
      assert.equal(tl.length, sp.length, shape);
      for (const s of tl) {
        assert.ok(s.w <= 12 && s.h === 2 && /rotate\(/.test(s.kf[1].transform));
        assert.deepEqual([s.kf[0].opacity, s.kf[s.kf.length - 1].opacity], [0, 0]);
        assert.ok(shortestRamp(s) >= K.FW_RAMP - 1e-6);
        assert.ok(peak(s) <= 0.9);
      }
    }
  });
  test("several fog glows: one per colour that is not white, apart and one after another, together at FW_GLOW_MAX at most", () => {
    for (const n of [2, 3, 9]) {
      const g = K.fwGlowPlan(300, 300, { colours: ["#ff4a50", "#ffffff", "#6a9cff"], glows: n }), k = Math.min(3, n);
      assert.equal(g.length, k);
      assert.ok(1 - g.reduce((a, s) => a * (1 - peak(s)), 1) <= K.FW_GLOW_MAX + 1e-9, "together");
      assert.deepEqual(g.map((s) => gradientFirst(s.css)), ["#ff4a50", "#6a9cff", "#ff4a50"].slice(0, k));
      assert.deepEqual(g.map((s) => s.delay), [0, 160, 320].slice(0, k));
      for (const s of g) { assert.ok(s.w <= K.FW_SIZE_MAX && shortestRamp(s) >= 800); assert.deepEqual([s.kf[0].opacity, s.kf[2].opacity], [0, 0]); }
    }
    assert.ok(K.fwGlowPlan(0, 0, { colours: ["#ffffff", "#ffffff", "#ffffff"], glows: 3 }).every((s) => !K.fwWhite(gradientFirst(s.css))), "all white: gold");
  });
});
