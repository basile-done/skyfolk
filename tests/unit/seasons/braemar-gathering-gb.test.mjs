// Braemar Gathering: the first Saturday of September and nothing else, the
// morning's and the afternoon's scenes, the turn and the hour after noon, the
// weather's flags, and the rules of the figures and things.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "braemar-gathering-gb";
const S = T.season(ID);
const I = S.internals;
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 14, phase: "afternoon", rising: false, noon: false, ...extra });
const cellsOf = (f, chars) => f.flatMap((r, y) => [...r].map((c, x) => ({ c, x, y }))).filter((p) => chars.includes(p.c));
const order = (c, n, fits = () => true) => {
  let st = {};
  return Array.from({ length: n }, () => { const s = I.nextScene(c, st, fits); st = { ...st, [c.phase]: s.next, last: s.name, noonDone: st.noonDone || I.planOf(c, st).noon }; return s.name; });
};

describe("Braemar Gathering on the calendar", () => {
  const DATES = { 2027: [9, 4], 2028: [9, 2], 2029: [9, 1], 2030: [9, 7], 2031: [9, 6] };
  test("2027 to 2031: the first Saturday of September, nothing before or after", () => {
    for (const [y, [m, d]] of Object.entries(DATES)) {
      const n = T.DAY.num(+y, m, d);
      const b = (k) => { const r = T.resolveDate(n + k, [S]); return r && [r.id, r.part]; };
      assert.deepEqual(b(0), [ID, "day"], `${y}`);
      assert.equal(b(-1), null);
      assert.equal(b(1), null);
    }
  });
  test("the facts: Scotland, the United Kingdom's regional half, morning and afternoon only", () => {
    assert.deepEqual(S.region, ["Scotland"]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.parts.day.phases, ["morning", "afternoon"]);
    assert.equal(T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } })).id, ID);
  });
});

describe("the story", () => {
  test("nothing before the morning or after the afternoon", () => {
    for (const phase of ["night", "dawn", "dusk"]) assert.deepEqual(I.sceneOf(ctx({ phase })), []);
    assert.deepEqual(I.sceneOf(ctx({ phase: "morning" })), I.MORNING);
  });
  test("the turn: one after another, from the first again", () => {
    assert.deepEqual(order(ctx({ phase: "morning" }), 5), ["field", "march", "hammer", "dancer", "field"]);
    assert.deepEqual(order(ctx(), 5), ["caber", "march", "hillrace", "dancer", "caber"]);
  });
  test("the hour after solar noon begins with the march, unless it was just played", () => {
    assert.equal(order(ctx({ noon: true }), 2).join(), "march,hillrace");
    assert.equal(I.nextScene(ctx({ noon: true }), { afternoon: 2, last: "march" }, () => true).name, "hillrace");
  });
  test("what does not fit is left out; the hammer stands in for the caber", () => {
    assert.deepEqual(order(ctx(), 3, (n) => n !== "caber"), ["hammer", "march", "hillrace"]);
    assert.deepEqual(order(ctx(), 3, (n) => n === "march" || n === "dancer"), ["march", "dancer", "march"]);
    assert.equal(I.nextScene(ctx(), {}, () => false), null);
  });
  test("the caber is three times the athlete at most, never under twice, else not at all", () => {
    assert.equal(I.caberLen(400), 168);
    assert.equal(I.caberLen(160), 134);
    assert.equal(I.caberLen(150), 0);
    assert.equal(I.caberLen(137), 0);
  });
  test("weather: the upper row wins, hot from 25 degrees", () => {
    assert.equal(I.planOf(ctx({ family: "rain", condition: "rainy" })).costume, "wet");
    assert.equal(I.planOf(ctx({ family: "snow", condition: "snowy" })).costume, "coat");
    assert.equal(I.planOf(ctx({ temperature: 25 })).costume, "hot");
    assert.equal(I.planOf(ctx({ temperature: 24 })).costume, "plain");
    assert.equal(I.planOf(ctx({ family: "storm", condition: "lightning-rainy" })).wind, true);
    assert.equal(I.planOf(ctx({ condition: "windy", family: "cloudy" })).wind, true);
    assert.equal(I.planOf(ctx({ family: "fog", condition: "fog" })).fog, true);
  });
});

describe("the figures", () => {
  const frame = (who, pose, o = {}) => I.bgFrame(who, pose, { costume: "plain", flare: 0, ...o });
  test("every figure in every pose has eyes and a mouth", () => {
    for (const who of Object.keys(I.SPEC)) for (const pose of I.POSES) for (const costume of ["plain", "wet", "coat", "hot"]) {
      const f = frame(who, pose, { costume });
      assert.ok(cellsOf(f, "k").length > 0, `${who} ${pose} ${costume}: eyes`);
      assert.ok(cellsOf(f, "M").length > 0 || I.SPEC[who].moustache, `${who} ${pose} ${costume}: mouth`);
    }
  });
  test("plain tartans of three colours, the athlete's green with lighter lines", () => {
    assert.deepEqual([I.SPEC.athlete.skirt, I.SPEC.piper.skirt, I.SPEC.dancer.skirt], ["G", "B", "Q"]);
    assert.ok(cellsOf(frame("athlete", "stand"), "g").length > 8);
  });
  test("the caber is thinner at its lower end", () => {
    const f = I.PROP_ART.caber.frames[0], width = (y) => cellsOf([f[y]], "lxF").length;
    assert.ok(width(10) > width(75));
    assert.equal(f.length, 80);
  });
  test("a windy sheet holds every pose twice", () => {
    assert.equal(I.ART.plain_piper.frames.length, I.POSES.length);
    assert.equal(I.ART.plainW_piper.frames.length, 2 * I.POSES.length);
  });
});

describe("the caber and the man on one timeline", () => {
  const rad = (d) => (d * Math.PI) / 180;
  // every moment of every step: the pose changes half way, the rest moves evenly
  const moments = (K) => K.slice(1).flatMap((b, i) => Array.from({ length: 11 }, (_, j) => {
    const a = K[i], t = j / 10, mix = (k) => a[k] + (b[k] - a[k]) * t;
    return { pose: t < 0.5 ? a.pose : b.pose, x: mix("x"), bx: mix("bx"), up: mix("up"), deg: mix("deg"), grip: a.grip && b.grip, i };
  }));
  // from the point (px, py) to the trunk's middle line
  const away = (m, L, px, py) => {
    const ux = Math.sin(rad(m.deg)), uy = Math.cos(rad(m.deg));
    const s = Math.max(0, Math.min(L, (px - m.bx) * ux + (py - m.up) * uy));
    return Math.hypot(px - m.bx - ux * s, py - m.up - uy * s);
  };
  for (const [L, W, storm] of [[128, 300, false], [153, 366, false], [153, 366, true], [168, 600, false]]) {
    const foot = W - 30 - L, K = I.caberPlan(L, foot, Math.max(4, Math.min(56, W - 40 - 2 * L)), storm), all = moments(K);
    test(`trunk ${L} on ${W} px${storm ? " in a storm" : ""}: hands on it, never under the card, on the card`, () => {
      for (const m of all) {
        if (m.grip) { const h = I.handOf(m.pose), d = away(m, L, m.x - h.dx, h.up); assert.ok(d <= 9, `step ${m.i}: hands ${d.toFixed(1)} px off the trunk`); }
        for (const s of [0, L]) {
          const ex = m.bx + Math.sin(rad(m.deg)) * s, ey = m.up + Math.cos(rad(m.deg)) * s;
          assert.ok(ey - 7 * Math.abs(Math.sin(rad(m.deg))) >= -2, `step ${m.i}: an end ${ey.toFixed(1)} under the card`);
          assert.ok(ex >= 0 && ex <= W, `step ${m.i}: an end off the card at ${ex.toFixed(0)}`);
        }
      }
    });
    test(`trunk ${L} on ${W} px${storm ? " in a storm" : ""}: it never passes through him`, () => {
      // his head and body, up to the crown, behind the front of his chest
      for (const m of all) for (let h = 12; h <= 56; h += 4) {
        const d = away(m, L, m.x + 3, h);
        assert.ok(d >= 9, `step ${m.i}: the trunk ${d.toFixed(1)} px from his middle at height ${h}`);
      }
    });
    test(`trunk ${L} on ${W} px${storm ? " in a storm" : ""}: at the heave the foot goes forward and up`, () => {
      const i = K.findIndex((k) => k.ev === "heave"), off = K.slice(i).filter((k) => !k.grip);
      let x = K[i].bx;
      for (const k of off.slice(0, 4)) { assert.ok(k.bx <= x && k.up > K[i].up); x = k.bx; }
      assert.equal(K[K.length - 1].deg, -270);
    });
  }
});

