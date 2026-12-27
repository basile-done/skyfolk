// Rusalii (the Călușari): the six-day window on the calendar (Orthodox
// Pentecost, Easter + 49, Sunday and Monday), the story's choices per part and
// weather, the troupe's path, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("rusalii-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const iso = (n) => T.DAY.iso(n);

describe("Rusalii on the calendar: lead-up Fri–Sat, the days Sun–Mon, afterglow Tue–Wed", () => {
  test("2027: Pentecost 20 June", () => {
    assert.equal(beat(2027, 6, 17), null);
    assert.deepEqual(beat(2027, 6, 18), ["rusalii-ro", "lead", 0]);
    assert.deepEqual(beat(2027, 6, 19), ["rusalii-ro", "lead", 1]);
    assert.deepEqual(beat(2027, 6, 20), ["rusalii-ro", "day", 0]);
    assert.deepEqual(beat(2027, 6, 21), ["rusalii-ro", "day", 1]);
    assert.deepEqual(beat(2027, 6, 22), ["rusalii-ro", "after", 0]);
    assert.deepEqual(beat(2027, 6, 23), ["rusalii-ro", "after", 1]);
    assert.equal(beat(2027, 6, 24), null);
  });
  test("known dates: 31 May 2026, 4 June 2028, 8 June 2025", () => {
    assert.deepEqual(beat(2026, 5, 31), ["rusalii-ro", "day", 0]);
    assert.deepEqual(beat(2026, 6, 1), ["rusalii-ro", "day", 1]);
    assert.deepEqual(beat(2028, 6, 4), ["rusalii-ro", "day", 0]);
    assert.deepEqual(beat(2025, 6, 8), ["rusalii-ro", "day", 0]);
  });
  test("every year 2026–2045: the day is a Sunday, Orthodox Easter + 49, and the parts fall on Fri–Sat / Sun–Mon / Tue–Wed", () => {
    for (let y = 2026; y <= 2045; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end - o.start, 1, `${y}: two days`);
      assert.equal(T.DAY.weekday(o.start), 0, `${y}: ${iso(o.start)} is a Sunday`);
      const easter = T.resolveDate(o.start - 49, [S]);
      assert.equal(easter, null, `${y}: nothing on Easter`);
      const parts = [-2, -1, 0, 1, 2, 3].map((k) => T.resolveDate(o.start + k, [S]));
      assert.deepEqual(parts.map((b) => [b.part, T.DAY.weekday(o.start + parts.indexOf(b) - 2)]),
        [["lead", 5], ["lead", 6], ["day", 0], ["day", 1], ["after", 2], ["after", 3]], `${y}`);
    }
  });
  test("a one-day holiday on Pentecost Monday (1 June, Children's Day) takes turns with it; Rusalii keeps its Sunday", () => {
    const june1 = T.makeSeason({ id: "stand-in-1-june", date: T.DATE.fixed(6, 1), play: async () => {} });
    const on = (y, m, d) => T.resolveAll(T.DAY.num(y, m, d), [june1, S]).map((b) => [b.id, b.part, b.dayIndex]);
    assert.deepEqual(on(2026, 5, 31), [["rusalii-ro", "day", 0]], "2026: Pentecost Sunday is Rusalii's alone");
    assert.deepEqual(on(2026, 6, 1), [["rusalii-ro", "day", 1], ["stand-in-1-june", "day", 0]], "2026: Pentecost Monday is 1 June: they take turns");
    assert.deepEqual(on(2027, 6, 1), [["stand-in-1-june", "day", 0]], "2027: no collision");
    assert.deepEqual(on(2027, 6, 20), [["rusalii-ro", "day", 0]]);
    assert.deepEqual(on(2027, 6, 21), [["rusalii-ro", "day", 1]]);
  });
  test("the countdown and the count from the day", () => {
    const l = T.resolveDate(T.DAY.num(2027, 6, 18), [S]), a = T.resolveDate(T.DAY.num(2027, 6, 23), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [2, 2]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("seasonal_preview picks each beat; snow caps on (the self-test runs in snow)", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("rusalii-ro:lead:1"), ["lead", 1]);
    assert.deepEqual(pick("rusalii-ro:day:1"), ["day", 1]);
    assert.deepEqual(pick("rusalii-ro:after:1"), ["after", 1]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Rusalii");
  });
});

describe("the story", () => {
  const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", ...extra });
  test("branches: 2 cards on Friday, 4 on Saturday, 6 on the days; they wilt after (fewer and dry on Wednesday)", () => {
    assert.deepEqual(I.leafPlan(ctx("lead", 0)), { n: 2, stage: 0 });
    assert.deepEqual(I.leafPlan(ctx("lead", 1)), { n: 4, stage: 0 });
    assert.deepEqual(I.leafPlan(ctx("day", 0)), { n: 6, stage: 0 });
    assert.deepEqual(I.leafPlan(ctx("day", 1)), { n: 6, stage: 0 });
    assert.deepEqual(I.leafPlan(ctx("after", 0)), { n: 4, stage: 1 });
    assert.deepEqual(I.leafPlan(ctx("after", 1)), { n: 3, stage: 2 });
  });
  test("the flag is planted on Saturday and Tuesday; carried on the days; gone on Friday and Wednesday", () => {
    assert.deepEqual([["lead", 0], ["lead", 1], ["day", 0], ["day", 1], ["after", 0], ["after", 1]].map(([p, i]) => I.flagPlanted(ctx(p, i))), [false, true, false, false, true, false]);
  });
  test("lead-up: one dancer on Friday, two or three on Saturday, arriving one at a time; they stretch and practise one leap", () => {
    const f = I.troupePlan(ctx("lead", 0));
    assert.deepEqual(f.members, ["calusar"]);
    assert.ok(f.stretch > 0 && Array.isArray(f.leaps) && f.leaps.length === 1 && !f.taps);
    const s0 = I.troupePlan(ctx("lead", 1), 0), s1 = I.troupePlan(ctx("lead", 1), 1);
    assert.deepEqual([s0.members.length, s1.members.length].sort(), [2, 3]);
    assert.ok(s0.gap >= 1500, "one at a time");
  });
  test("the days: the flag bearer leads four dancers (five on wide screens) with leaps on every leg and stick taps; on Monday the Mut tags along at the end", () => {
    const sun = I.troupePlan(ctx("day", 0)), wide = I.troupePlan(ctx("day", 0), 0, true), mon = I.troupePlan(ctx("day", 1));
    assert.deepEqual(sun.members, ["bearer", "calusar", "calusar", "calusar", "calusar"]);
    assert.equal(wide.members.filter((k) => k === "calusar").length, 5);
    assert.equal(mon.members[mon.members.length - 1], "mut");
    assert.ok(!sun.members.includes("mut"));
    assert.equal(sun.leaps, "all");
    assert.equal(sun.taps, true);
    assert.equal(sun.walk, "walk");
  });
  test("afterwards: Tuesday two dancers walk home, then the bearer takes the flag and leaves last; Wednesday one dancer strolls home", () => {
    const t0 = I.troupePlan(ctx("after", 0), 0), t1 = I.troupePlan(ctx("after", 0), 1), t2 = I.troupePlan(ctx("after", 0), 2);
    assert.deepEqual(t0.members, ["calusar", "calusar"]);
    assert.deepEqual([t1.members, t1.takesFlag], [["bearer"], true]);
    assert.equal(t2.takesFlag, false);
    const w = I.troupePlan(ctx("after", 1), 0);
    assert.deepEqual(w.members, ["calusar"]);
    for (const p of [t0, t1, w]) assert.ok(p.walk === "stroll" && p.leaps.length === 0 && !p.taps && p.speed < I.troupePlan(ctx("day", 0)).speed);
  });
  test("weather: heat shortens the bout and adds a mop; a storm hurries them and they duck; calm days neither", () => {
    const calm = I.troupePlan(ctx("day", 0)), hot = I.troupePlan(ctx("day", 0, { band: "hot" })), storm = I.troupePlan(ctx("day", 0, { family: "storm", condition: "lightning-rainy" }));
    assert.ok(hot.legs < calm.legs && hot.mop > 0 && calm.mop === 0);
    assert.ok(storm.speed > calm.speed && storm.cycle < calm.cycle && storm.ducks > 0 && calm.ducks === 0);
  });
  test("wind and rain: ribbons stream in wind and storms, hang wet in rain; the branches sway harder with the wind; lanterns from dusk", () => {
    assert.equal(I.ribbons({ family: "rain", condition: "rainy" }), "wet");
    assert.equal(I.ribbons({ family: "clear", condition: "sunny" }), "hang");
    assert.equal(I.ribbons({ family: "partly", condition: "windy" }), "stream");
    assert.equal(I.ribbons({ family: "storm", condition: "lightning-rainy" }), "stream");
    const { WIND_SWAY } = T.TOOLKIT; // the branches sway with the toolkit's wind (sway, windOf)
    for (let i = 1; i < WIND_SWAY.length; i++) assert.ok(WIND_SWAY[i].deg > WIND_SWAY[i - 1].deg && WIND_SWAY[i].ms < WIND_SWAY[i - 1].ms);
    assert.deepEqual(["morning", "afternoon", "dusk", "night"].map((phase) => I.lanterns({ phase })), [false, false, true, true]);
  });
});

describe("the troupe's path", () => {
  const legs = [{ x0: 100, x1: 260, y: 300, c: { id: 1 } }, { x0: 300, x1: 440, y: 260, c: { id: 2 } }, { x0: 480, x1: 600, y: 320, c: { id: 3 } }];
  const o = { side: 1, vw: 1280, speed: 46, leaps: "all", lift: 1.3, stretch: 0, mop: 0 };
  test("times run forward; it starts above the screen, lands on the first card and ends off the screen", () => {
    const p = I.buildPath(legs, o);
    for (let i = 1; i < p.pts.length; i++) assert.ok(p.pts[i].t >= p.pts[i - 1].t, `point ${i}`);
    assert.equal(p.pts[0].t, 0);
    assert.ok(p.pts[0].y < 0);
    assert.equal(p.pts[p.pts.length - 1].t, p.T);
    assert.ok(p.pts[p.pts.length - 1].x > 1280);
    assert.deepEqual([p.lands[0].x, p.lands[0].y], [100, 300]);
    for (const s of p.segs) assert.ok(s.t1 > s.t0);
    for (let i = 1; i < p.segs.length; i++) assert.ok(Math.abs(p.segs[i].t0 - p.segs[i - 1].t1) < 1e-6, "segments follow each other");
  });
  test("a high leap in place on every leg (feet well above the card), and jumps from card to card landing on each", () => {
    const p = I.buildPath(legs, o), leaps = p.segs.filter((s) => s.pose === "leap");
    assert.equal(leaps.length, 3);
    for (const s of leaps) {
      const top = Math.min(...p.pts.filter((q) => q.t > s.t0 && q.t < s.t1).map((q) => q.y));
      const card = p.pts.find((q) => q.t === s.t0).y;
      assert.ok(card - top >= 30, `a high leap (${card - top} px)`);
    }
    for (const c of legs.map((g) => g.c)) assert.ok(p.lands.some((l) => l.c === c), "landed on each card");
    assert.equal(p.segs.filter((s) => s.pose === "jump").length, 4, "drop in, two jumps between cards, jump off");
  });
  test("practice: one leap on the chosen leg (or the last one if there are fewer), a stretch after landing", () => {
    const p = I.buildPath(legs.slice(0, 2), { ...o, leaps: [1], stretch: 1100 });
    assert.equal(p.segs.filter((s) => s.pose === "leap").length, 1);
    assert.equal(p.segs[1].pose, "stretch");
    const q = I.buildPath(legs.slice(0, 2), { ...o, leaps: [5] });
    assert.equal(q.segs.filter((s) => s.pose === "leap").length, 1, "the last leg instead");
    const none = I.buildPath(legs, { ...o, leaps: [] });
    assert.equal(none.segs.filter((s) => s.pose === "leap").length, 0);
  });
  test("the Mut keeps the same timing but only hops, and sits down hard once", () => {
    const p = I.buildPath(legs, o), m = I.buildPath(legs, { ...o, clumsy: true });
    assert.ok(Math.abs(p.T - m.T) < 1e-6, "same length, so he stays at the end of the line");
    assert.equal(m.segs.filter((s) => s.pose === "tumble").length, 1);
    const hop = m.segs.find((s) => s.pose === "leap"), card = m.pts.find((q) => q.t === hop.t0).y;
    assert.ok(card - Math.min(...m.pts.filter((q) => q.t > hop.t0 && q.t < hop.t1).map((q) => q.y)) <= 10, "a small hop");
  });
  test("heat: a mop of the brow at the end of the last leg; walking left mirrors", () => {
    const p = I.buildPath(legs, { ...o, mop: 900 }), mop = p.segs.find((s) => s.pose === "mop");
    assert.ok(mop && mop.t1 - mop.t0 === 900);
    const back = I.buildPath([{ x0: 600, x1: 450, y: 300 }, { x0: 400, x1: 250, y: 300 }], { ...o, side: -1 });
    assert.ok(back.segs.filter((s) => s.pose === "walk").every((s) => s.dir === -1));
    assert.ok(back.pts[back.pts.length - 1].x < 0);
  });
  test("the bells sparkle through the stretch on landing too (a lead-up day in fog: the bells show while the dancer is still in the mist)", () => {
    const p = I.buildPath(legs, { ...o, stretch: 1100 }), st = p.segs.find((s) => s.pose === "stretch");
    assert.ok(st && st.t1 - st.t0 === 1100);
    assert.ok(I.BELL_POSES.includes("stretch"));
    for (const k of ["walk", "leap"]) assert.ok(I.BELL_POSES.includes(k), k);
    assert.ok(!I.BELL_POSES.includes("jump"), "not in the air between cards");
  });
  test("segAt finds the segment at a time", () => {
    const p = I.buildPath(legs, o), s = p.segs[3];
    assert.equal(I.segAt(p.segs, (s.t0 + s.t1) / 2), s);
    assert.equal(I.segAt(p.segs, p.T + 10), null);
  });
});

describe("room on the cards, and ducking", () => {
  const cards = [0, 1, 2, 3].map((i) => ({ el: { i }, left: 20, width: 360, l: 20, r: 380, top: 150 + 130 * i, room: 200 }));
  test("the route keeps off the cards the fiddler, the flag and the resting dancer hold, and clear of the leaves at the ends, from either side", () => {
    for (const side of [1, -1]) for (const r of [0, 0.4, 0.99]) {
      const held = new Set([cards[1].el]), legs = I.troupeLegs(cards, held, 46, 390, 844, side, () => r);
      assert.ok(legs.length >= 2);
      for (const g of legs) {
        assert.ok(!held.has(g.c.el), "not the fiddler's card");
        for (const x of [g.x0, g.x1]) assert.ok(x >= g.c.l + 46 && x <= g.c.r - 46, `beside the leaves (${x})`);
      }
    }
  });
  test("narrow cards: the leaves give way before the held cards; no other route: the held cards after all", () => {
    const narrow = cards.map((c, i) => (i > 1 ? { ...c, width: 120, r: 140 } : { ...c }));
    const a = I.troupeLegs(narrow, new Set([narrow[0].el]), 46, 390, 844, 1, () => 0);
    assert.ok(a && a.every((g) => g.c.el !== narrow[0].el));
    const b = I.troupeLegs(cards.slice(0, 2), new Set([cards[0].el]), 46, 390, 844, 1, () => 0);
    assert.ok(b && b.some((g) => g.c.el === cards[0].el));
  });
  // a path that walks, is in the air from 3000 to 3600, and walks on
  const path = () => ({
    pts: [{ t: 0, x: 0, y: 300 }, { t: 3000, x: 180, y: 300 }, { t: 3600, x: 210, y: 300 }, { t: 9000, x: 540, y: 300 }],
    segs: [{ pose: "walk", t0: 0, t1: 3000, dir: 1 }, { pose: "leap", t0: 3000, t1: 3600, dir: 1 }, { pose: "walk", t0: 3600, t1: 9000, dir: 1 }],
    lands: [{ t: 3600, x: 210, y: 300 }], T: 9000,
  });
  test("the sticks are tapped at a moment when dancers are walking; none, no tap", () => {
    const crew = [0, 700].map((delay) => ({ kind: "calusar", delay, path: path() }));
    const t = I.tapMoment(crew, 2900, 4400);
    for (const m of crew) assert.equal(I.segAt(m.path.segs, t - m.delay).pose, "walk");
    assert.equal(I.tapMoment(crew, 9700, 9900), null);
  });
  test("the duck comes at the moment with the most walkers", () => {
    const crew = [0, 700, 1400].map((delay) => ({ delay, path: path() }));
    const { t, D } = I.duckMoment(crew, 3000, 6000);
    for (const m of crew) assert.equal(I.segAt(m.path.segs, t - m.delay).pose, "walk", `all three walking at ${t}`);
    assert.equal(D, 650);
  });
  test("everybody is crouched at one moment, also who was in the air; the spacing of the line stays", () => {
    const crew = [0, 700, 1400].map((delay) => ({ delay, path: path() }));
    // a window where the first is in the air: he ducks when he lands
    const d = I.duckMoment(crew, 3100, 3100);
    const m0 = I.duckPath(crew[0].path, 3600, d.D);
    assert.equal(I.segAt(m0.segs, 3600 + 10).pose, "duck");
    assert.equal(m0.T, 9000 + d.D);
    assert.equal(m0.lands[0].t, 3600, "he lands first");
    I.duckAll(crew, 1);
    const all = crew.map((m) => { const s = m.path.segs.find((g) => g.pose === "duck"); return [m.delay + s.t0, m.delay + s.t1]; });
    assert.ok(Math.min(...all.map((a) => a[1])) - Math.max(...all.map((a) => a[0])) >= 600, `down together: ${JSON.stringify(all)}`);
    const ends = crew.map((m) => m.delay + m.path.T);
    assert.deepEqual([ends[1] - ends[0], ends[2] - ends[1]], [700, 700]);
  });
});

describe("nobody inside another (a phone's cards, both ways)", () => {
  const cards = [[199, 174], [8, 238], [8, 558], [8, 750]].map(([l, top]) => ({ el: { top }, l, left: l, r: 382, width: 382 - l, top, room: 200 }));
  const ON_GROUND = ["walk", "duck", "stretch", "mop", "tumble"];
  const spot = (p, t) => {
    const j = Math.max(1, p.pts.findIndex((q) => q.t >= t)), a = p.pts[j - 1], b = p.pts[j], u = b.t > a.t ? (t - a.t) / (b.t - a.t) : 0;
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
  };
  // the longest time two on a card stand in each other, one of them in pose
  const longest = (crew, pose) => {
    const run = {}, end = Math.max(...crew.map((m) => m.delay + m.path.T));
    let most = 0;
    for (let t = 0; t < end; t += 50) {
      const up = crew.map((m) => { const s = I.segAt(m.path.segs, t - m.delay); return s && ON_GROUND.includes(s.pose) ? { ...spot(m.path, t - m.delay), hit: s.pose === pose } : null; });
      up.forEach((a, i) => up.forEach((b, k) => {
        if (k <= i) return;
        const in_ = a && b && (a.hit || b.hit) && Math.abs(a.y - b.y) < 8 && Math.abs(a.x - b.x) < 24;
        run[`${i}-${k}`] = in_ ? (run[`${i}-${k}`] || 0) + 50 : 0;
        most = Math.max(most, run[`${i}-${k}`]);
      }));
    }
    return most;
  };
  const passes = (family, band, pose, check) => {
    for (let seed = 1; seed <= 60; seed++) {
      let a = seed * 7919;
      const rnd = () => (a = (a * 48271) % 2147483647) / 2147483647;
      for (const side of [1, -1]) for (const dayIndex of [0, 1]) {
        const plan = I.troupePlan({ part: "day", dayIndex, family, band }), legs = I.troupeLegs(cards, new Set(), 46, 390, 844, side, rnd).slice(0, Math.max(2, plan.legs));
        const o = { side, vw: 390, speed: plan.speed, leaps: plan.leaps, lift: plan.lift, stretch: plan.stretch, mop: plan.mop };
        const crew = plan.members.map((kind, i) => ({ kind, delay: i * plan.gap, path: I.buildPath(legs, { ...o, clumsy: kind === "mut" }) }));
        I.duckAll(crew, plan.ducks);
        check(crew, plan);
        const most = longest(crew, pose);
        assert.ok(most < 300, `seed ${seed}, side ${side}, day ${dayIndex}: ${most} ms inside another`);
      }
    }
  };
  test("a storm: two ducks in a pass, and nobody crouches inside another", () => {
    passes("storm", "mild", "duck", (crew) => assert.ok(crew.some((m) => m.path.segs.filter((s) => s.pose === "duck").length === 2)));
  });
  test("heat: nobody mops his brow inside another, on every day with a troupe or a pair", () => {
    passes("clear", "hot", "mop", (crew) => assert.ok(crew.every((m) => m.path.segs.some((s) => s.pose === "mop") || m.kind === "mut")));
    for (const [part, dayIndex, step] of [["lead", 1, 0], ["lead", 1, 1], ["after", 0, 0]]) {
      const p = I.troupePlan({ part, dayIndex, family: "clear", band: "hot" }, step);
      assert.ok(p.gap >= p.mop + 800, `${part} ${dayIndex}: the next one comes when the spot is free`);
    }
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const pix = (f, x, y) => (f[y] || "")[x];
  test("dancers: 16 × 20, thirteen frames in each ribbon style; the stick is in the right hand", () => {
    for (const k of ["hang", "stream", "wet"]) {
      assert.deepEqual(size(I.CAL[k]), [16, 20], k);
      assert.equal(I.CAL[k].length, 13, k);
      for (const f of I.CAL[k]) assert.ok(f.every((r) => r.length === 16) && f.length === 20);
    }
    const stand = I.CAL.hang[0];
    assert.ok(stand.some((r) => r[14] === "b"), "the stick in column 14");
    assert.ok(stand.some((r) => r[13] === "s"), "a hand next to it");
  });
  test("the costume: red sashes crossed over the white shirt, bells at the ankles, ribbons on the hat", () => {
    const f = I.CAL.hang[0];
    // the X: two red pixels converging row by row to the middle (columns 7, 8)
    const reds = f.slice(9, 13).map((r) => [...r].map((c, x) => (c === "r" ? x : -1)).filter((x) => x >= 4 && x <= 11));
    assert.deepEqual(reds, [[4, 11], [5, 10], [6, 9], [7, 8]]);
    assert.ok(f[f.length - 2].includes("yy"), "bells");
    const hat = f.slice(1, 9).join("");
    for (const c of ["r", "y", "e", "u"]) assert.ok(hat.includes(c), `ribbon colour ${c}`);
    // in the wind the ribbons stream to one side (left of the face), in the rain they darken
    assert.ok(I.CAL.stream[0].slice(3, 6).some((r) => /^[ryeu.]{0,1}[ryeu]{2}/.test(r)));
    assert.ok(!I.CAL.wet[0].slice(1, 9).join("").match(/[ey]/), "no bright ribbons when wet");
  });
  test("the hop frames sit one pixel higher; the leap raises the arms", () => {
    const f = I.CAL.hang;
    assert.equal(f[0][0], ".".repeat(16));
    assert.notEqual(f[1][0], ".".repeat(16));
    assert.equal(f[1][19], ".".repeat(16));
    const leap = f[I.POSES.calusar.leap];
    assert.deepEqual([pix(leap, 2, 3), pix(leap, 2, 5), pix(leap, 13, 3)], ["s", "n", "s"], "both hands up beside the hat");
  });
  const HERBS = /[WVx]/; // garlic (cream, a violet streak) and wormwood (grey-green)
  test("garlic and a sprig of wormwood hang at every dancer's belt, the bearer's and the resting one's too", () => {
    for (const [kind, frames] of [["hang", I.CAL.hang], ["stream", I.CAL.stream], ["wet", I.CAL.wet], ["bearer", I.BEAR.hang], ["bearer, wind", I.BEAR.stream], ["bearer, wet", I.BEAR.wet], ["rester", I.RESTER]]) {
      for (const [i, f] of frames.entries()) {
        const belt = f.findIndex((r) => /r{5}/.test(r) && r.slice(12) !== "rrrr" && f.indexOf(r) > (kind.startsWith("bearer") ? 18 : 5));
        assert.ok(belt > 0, `${kind} ${i}: a belt`);
        const herbs = f.map((r, y) => (HERBS.test(r) ? y : -1)).filter((y) => y >= 0);
        const below = f.slice(belt).join("");
        assert.ok(below.includes("W") && below.includes("V") && below.includes("x"), `${kind} ${i}: garlic and wormwood`);
        assert.ok(Math.min(...herbs) >= belt && Math.max(...herbs) <= belt + 3, `${kind} ${i}: at the belt (row ${belt}), rows ${herbs}`);
      }
    }
  });
  test("the flag: a pole with a kerchief at its tip, no garlic and no wormwood on it, planted or carried", () => {
    const tops = [...I.PLANTED, ...["hang", "stream", "wet"].flatMap((k) => I.BEAR[k].map((f) => f.slice(0, I.FLAG_TOP_H)))];
    for (const f of tops) {
      assert.ok(!HERBS.test(f.join("")), "nothing but the kerchief");
      const cloth = f.map((r, y) => (r.includes("r") ? y : -1)).filter((y) => y >= 0);
      assert.ok(cloth[0] <= 2 && cloth[cloth.length - 1] <= 10, `at the tip: rows ${cloth}`);
      assert.ok(cloth.length >= 6, "big enough to read");
    }
  });
  test("the bearer carries the flag above his head: the kerchief beside the pole", () => {
    for (const k of ["hang", "stream", "wet"]) {
      assert.deepEqual(size(I.BEAR[k]), [16, 34], k);
      assert.equal(I.BEAR[k].length, 10);
    }
    const f = I.BEAR.hang[0];
    for (let y = 4; y < 30; y++) assert.ok(["b", "s"].includes(f[y][14]) || f[y][14] === "r", `the pole at row ${y}`);
    const duck = I.BEAR.hang[I.POSES.bearer.duck];
    for (let y = 4; y < 30; y++) assert.ok(["b", "s"].includes(duck[y][14]) || duck[y][14] === "r", `ducking, the pole at row ${y}`);
    assert.ok(duck.slice(15, 19).every((r) => !/[^.bneyxr]/.test(r)), "crouched: no head where he stood");
    assert.notDeepEqual(I.BEAR.hang[0].slice(0, 15), I.BEAR.hang[1].slice(1, 16), "the kerchief flutters with the steps");
  });
  test("the planted flag: five kerchief frames, the pole down to a mound", () => {
    assert.equal(I.PLANTED.length, 5);
    assert.deepEqual(size(I.PLANTED), [16, 32]);
    for (const f of I.PLANTED) assert.ok(f.slice(4, 30).every((r) => r[14] === "b"));
    assert.deepEqual(I.FLAG_FRAMES, { still: [0, 2], wind: [2, 2], wet: [4, 1] });
  });
  test("the Mut: a red mask, a cap with a bell; seven frames", () => {
    assert.deepEqual(size(I.MUT), [16, 20]);
    assert.equal(I.MUT.length, 7);
    assert.ok(I.MUT[0].join("").includes("M"));
    assert.ok(I.MUT[0][1].includes("y"), "the bell on the cap");
  });
  test("the rester sits on the card edge; the fiddler bows; branches fresh, wilting, dry", () => {
    assert.deepEqual(size(I.RESTER), [16, 16]);
    assert.equal(I.RESTER.length, 2);
    assert.ok(I.RESTER[0][I.RESTER_SEAT].includes("wwww"), "thighs on the seat row");
    assert.deepEqual(size(I.FIDDLER), [16, 19]);
    assert.notDeepEqual(I.FIDDLER[0], I.FIDDLER[1]);
    assert.equal(I.LEAVES.length, 3);
    assert.ok(I.LEAVES[0].join("").includes("e") && !I.LEAVES[0].join("").match(/[fh]/));
    assert.ok(I.LEAVES[1].join("").includes("f") && !I.LEAVES[1].join("").includes("e"));
    assert.ok(I.LEAVES[2].join("").includes("h") && I.LEAVES[2].join("").replace(/[^hH]/g, "").length < I.LEAVES[0].join("").replace(/[^eE]/g, "").length, "fewer, dry");
  });
  test("every pose a kind uses has a frame", () => {
    for (const [kind, frames] of [["calusar", I.CAL.hang], ["bearer", I.BEAR.hang], ["mut", I.MUT]]) {
      for (const v of Object.values(I.POSES[kind])) {
        const last = Array.isArray(v) ? v[0] + v[1] - 1 : v;
        assert.ok(last < frames.length, `${kind}: frame ${last}`);
      }
    }
  });
  test("snow overlays: on the outlined grid, white only, on the hats", () => {
    for (const [base, snow] of [["calusar", "calusarSnow"], ["mut", "mutSnow"]]) {
      const b = I.ART[base].frames, s = I.ART[snow].frames;
      assert.equal(s.length, b.length);
      assert.deepEqual(size(s), [b[0][0].length + 2, b[0].length + 2], snow);
      for (const f of s) for (const [y, r] of f.entries()) { assert.match(r, /^[.n]*$/); if (r.includes("n")) assert.ok(y <= 10, `${snow}: row ${y}`); }
      assert.ok(s[0].some((r) => r.includes("n")));
    }
  });
});
