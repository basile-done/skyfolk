// Bogojavljenje: the dates (Krstovdan 18 Jan, the day 19 Jan), which scene
// plays in which part and phase with a person in all of them, the two winds
// and the trees they bend, everybody swimming in water on every card width,
// the cross of ice or of wood, held still and never let go, the blankets
// handed over, the bottle in sight in every weather, the place a scene takes
// on a card, what is never drawn, and the sprite data.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("bogojavljenje-rs");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", phase: "morning", rising: true, family: "clear", condition: "sunny", band: "cold", ...o });
const P = (o) => I.plan(ctx(o));
const byKey = (items, k) => items.find((d) => d.k === k);
const times = (from, to, step = 0.25) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);
const WINDY = { family: "partly", condition: "windy" }, RAIN = { family: "rain", condition: "rainy" }, STORM = { family: "storm", condition: "lightning-rainy" }, SNOW = { family: "snow", condition: "snowy" };
const PHASES = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const WEATHERS = [{}, WINDY, RAIN, STORM, SNOW, { family: "fog", condition: "fog" }, { family: "exceptional", condition: "exceptional" }, { band: "freezing" }, { band: "hot" }];
// the widths a scene can take: the narrowest, some between and the widest
const widths = (scene) => { const [lo, hi] = I.SCENES[scene]; return [...new Set([lo, lo + 4, Math.round((lo + hi) / 2), I.WIDE - 1, I.WIDE, hi])].filter((w) => w >= lo && w <= hi); };
const SWIMS = widths("swim");
const PERSON = /^(man|woman|swim|hold|wade|wrap|carry|help|wait|child|looker)/;
// what of a sprite can be seen of d: its cells [x, y, ch] on the picture
const cells = (d) => {
  const f = I.ART[d.s].frames[d.f], out = [], w = f[0].length;
  f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") out.push([Math.round(d.x) + (d.flip ? w - 1 - x : x), Math.round(d.y) + y, ch]); }));
  return out;
};

describe("Bogojavljenje on the calendar", () => {
  test("18 Jan the eve, 19 Jan the day, nothing on 17 and 20 Jan (2027–2031)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 17), null, `${y}`);
      assert.deepEqual(beat(y, 1, 18), ["bogojavljenje-rs", "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 1, 19), ["bogojavljenje-rs", "day", 0], `${y}`);
      assert.equal(beat(y, 1, 20), null, `${y}`);
    }
  });
  test("seasonal_preview picks each beat; there is no afterglow", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-07-01" } })); return b && [b.part, b.daysToDay]; };
    assert.deepEqual(pick("bogojavljenje-rs:lead"), ["lead", 1]);
    assert.deepEqual(pick("bogojavljenje-rs:day"), ["day", 0]);
    assert.equal(S.parts.after.days, 0);
  });
  test("its calendar facts", () => {
    assert.deepEqual([S.cultures, S.region, S.since], [["serbia"], ["nationwide"], "0.3.4"]);
    assert.equal(S.snowCaps, true);
  });
});

describe("Bogojavljenje: which scene plays", () => {
  const scenes = (part) => PHASES.map(([phase, rising]) => I.sceneOf({ part, phase, rising }));
  test("the eve: the winds gather, wrestle, settle; a scene in every phase", () => {
    assert.deepEqual(scenes("lead"), ["gather", "gather", "wrestle", "wrestle", "settle", "settle"]);
  });
  test("the day: the window, the cold bank, the swim, water carried home, the empty river", () => {
    assert.deepEqual(scenes("day"), ["window", "bank", "swim", "water", "empty", "empty"]);
  });
  test("somebody is in every scene, in every weather, at every width, from its first moment to its last", () => {
    for (const part of ["lead", "day"]) for (const [phase, rising] of PHASES) for (const w of WEATHERS) {
      const p = P({ part, phase, rising, ...w });
      for (const W of widths(p.scene)) {
        const end = I.lasts(W, p);
        assert.ok(end >= 5 && end <= 28, `${p.scene} at ${W}: ${end} s`);
        let alone = 0;
        for (const t of times(0, end, 0.2)) {
          const seen = I.compose(t, W, p).some((d) => PERSON.test(d.s || "") && !d.over && (d.op ?? 1) > 0.3 && d.x > -4 && d.x < W - 6);
          if (!seen) alone += 0.2;
        }
        assert.equal(alone, 0, `${p.scene} at ${W}, ${JSON.stringify(w)}: ${alone.toFixed(1)} s with nobody`);
      }
    }
  });
});

describe("Bogojavljenje: the eve's winds", () => {
  const EVES = [["gather", { phase: "dawn" }], ["wrestle", {}], ["settle", { phase: "dusk" }]];
  const eve = (o, t, W = 96) => I.compose(t, W, P({ part: "lead", ...o }));
  test("in a real wind one wind wins and the trees stay bent; with none the wrestle ends in stillness", () => {
    for (const [kind, o] of EVES) {
      const at = I.verdictAt(kind), after = times(at + 2, I.lasts(96, P({ part: "lead", ...o })), 0.2);
      for (const w of [WINDY, STORM]) for (const t of after) {
        const i = eve({ ...o, ...w }, t);
        assert.ok(byKey(i, "windLeft") && !byKey(i, "windRight"), `${kind} ${t}: one wind left`);
        for (const k of ["tree0", "tree1"]) { const d = byKey(i, k); assert.ok(d.f >= 2 && !d.flip, `${kind} ${t}: ${k} bent to the right`); }
      }
      for (const w of [{}, { family: "fog", condition: "fog" }, RAIN]) for (const t of after) {
        const i = eve({ ...o, ...w }, t);
        assert.ok(!byKey(i, "windLeft") && !byKey(i, "windRight"), `${kind} ${t}: no wind left`);
        for (const k of ["tree0", "tree1"]) assert.equal(byKey(i, k).f, 0, `${kind} ${t}: ${k} upright`);
      }
    }
  });
  test("two winds that can be told apart meet head on and push: the front moves, and both trees bend away from the stronger one, each way in turn", () => {
    assert.notDeepEqual(I.ART.windLeft.frames[0], I.ART.windRight.frames[0]);
    const main = (a) => { const n = {}; for (const ch of a.frames[0].join("").replace(/[.k]/g, "")) n[ch] = (n[ch] || 0) + 1; return a.pal[Object.entries(n).sort((x, y) => y[1] - x[1])[0][0]]; };
    assert.notEqual(main(I.ART.windLeft), main(I.ART.windRight), "two colours");
    for (const [kind, o] of EVES) for (const W of widths(kind)) {
      const front = [], turns = [];
      for (const t of times({ gather: 5.5, wrestle: 2.6, settle: 2.2 }[kind], I.verdictAt(kind) - 0.1, 0.1)) {
        const i = eve(o, t, W), l = byKey(i, "windLeft"), r = byKey(i, "windRight");
        assert.ok(!l.flip && r.flip, "they face each other");
        assert.ok(Math.abs(r.x - (l.x + 20)) <= 1.5, `${kind} ${t}: forehead to forehead`);
        front.push(r.x);
        for (const k of ["tree0", "tree1"]) {
          const d = byKey(i, k);
          if (d.f >= 2) { assert.equal(d.flip, r.x < W / 2, `${kind} ${t}: ${k} bends the way the front moves`); if (turns[turns.length - 1] !== d.flip) turns.push(d.flip); }
        }
        // the winds stay clear of the trees' trunks and the hill
        assert.ok(l.y + 12 <= 30 - 17 && l.x + 2 > W / 2 - 34 && r.x + 18 < W / 2 + 34, `${kind} ${t}`);
      }
      assert.ok(Math.max(...front) - Math.min(...front) >= 10, `${kind}: the front goes to and fro`);
      assert.ok(new Set(turns).size === 2, `${kind}: the trees bend both ways`);
    }
  });
  test("under an umbrella too, the winds can be seen above whoever stands below them", () => {
    for (const [kind, o] of EVES) for (const t of times(3, I.verdictAt(kind), 0.5)) {
      const i = eve({ ...o, ...RAIN }, t), u = byKey(i, "w0-u");
      for (const k of ["windLeft", "windRight"]) assert.ok(byKey(i, k).y + 12 <= u.y + 1, `${kind} ${t}: ${k}`);
    }
  });
  test("a tree's frames: upright, then its crown further and further to the right, its foot in place", () => {
    const mid = (r) => { const x = [...r].flatMap((ch, i) => (ch === "." ? [] : [i])); return x.reduce((a, b) => a + b, 0) / x.length; };
    const crown = I.TREE.map((f) => f.slice(0, 9).filter((r) => /[^.]/.test(r)).reduce((a, r, _, l) => a + mid(r) / l.length, 0));
    for (let k = 1; k < 4; k++) assert.ok(crown[k] > crown[k - 1] + 1, `${crown}`);
    for (const f of I.TREE) assert.equal(f[17], I.TREE[0][17], "the foot stays");
  });
  test("somebody carries a bottle of water home past the hill; no food on a fast day: nothing but the hill, trees, winds, leaves and that one person", () => {
    for (const [kind, o] of EVES) for (const w of WEATHERS) {
      const p = P({ part: "lead", ...o, ...w });
      for (const t of times(0, I.lasts(96, p), 0.5)) for (const d of I.compose(t, 96, p)) assert.match(d.s, /^(hill|tree|wind|gust|leaf|breath|umbrella|carryWoman)/, `${kind} at ${t}`);
      const x = [0, 6, 12].map((t) => { const d = byKey(I.compose(t, 96, p), "w0"); assert.match(d.s, /^carry/); return d.x; });
      assert.ok(new Set(x).size > 1, "walks");
    }
  });
});

describe("Bogojavljenje: the swim", () => {
  test("it goes on in every weather: swimmers in the water, the cross taken and brought back", () => {
    for (const w of WEATHERS) for (const W of [SWIMS[0], SWIMS[SWIMS.length - 1]]) {
      const p = P(w), t = I.swimTimes(W);
      assert.equal(p.scene, "swim");
      assert.match(byKey(I.compose(t.reach - 1, W, p), "s0").s, /^swim/, JSON.stringify(w));
      assert.match(byKey(I.compose(t.down - 1, W, p), "s0").s, /^hold/, JSON.stringify(w));
      assert.match(byKey(I.compose(t.end, W, p), "s0").s, /^wrap0/, JSON.stringify(w));
    }
  });
  test("on every width: whoever swims is in the water, whoever stands on the bank is on land; the cross is far out and the race has a length", () => {
    for (const W of SWIMS) {
      const p = P(), T0 = I.swimTimes(W), shore = I.waterAt(W);
      assert.ok(I.crossAt(W) - shore >= 32, `${W}: the cross ${I.crossAt(W) - shore} px out`);
      const first = byKey(I.compose(T0.wet + 0.05, W, p), "s0").x, last = byKey(I.compose(T0.reach, W, p), "s0").x;
      assert.ok(last - first >= 18, `${W}: he swims ${last - first} px`);
      for (const t of times(0, T0.end, 0.1)) for (const d of I.compose(t, W, p)) {
        if (/^s\d$/.test(d.k) && /^(swim|hold)/.test(d.s)) {
          assert.ok(d.x >= shore, `${W} at ${t.toFixed(1)}: ${d.k} ${d.s} at ${d.x}, the water from ${shore}`);
          assert.ok(d.x + 16 <= W + 0.5 && d.y >= 0 && d.y < I.surface(p) && d.y + I.ART[d.s].frames[0].length > I.surface(p), `${W} at ${t.toFixed(1)}: ${d.k} inside the picture, half in the water`);
        }
        if (/^(help|wrap)/.test(d.s || "") && !d.over) assert.ok(d.x + 12 <= I.flatOf(W) + 5, `${W} at ${t.toFixed(1)}: ${d.s} on the bank`);
        // wading: as deep as the shore is where they stand, never on top of the water
        if (/^(man2?|woman|wade)/.test(d.s || "")) { const mid = d.x + (d.s.startsWith("wade") ? 12 : 6); assert.ok(Math.abs(d.y - (p.H - 24 + I.depthAt(mid, W))) <= 1.5, `${W} at ${t.toFixed(1)}: ${d.s} at ${mid}`); }
      }
    }
  });
  test("men and a woman swim on every width; three swimmers and two helpers where there is room", () => {
    for (const W of SWIMS) {
      const i = I.compose(I.swimTimes(W).reach - 0.5, W, P()), who = i.filter((d) => /^swim/.test(d.s || "")).map((d) => d.s);
      assert.ok(who.includes("swimMan") && who.includes("swimWoman"), `${W}: ${who}`);
      assert.deepEqual([who.length, i.filter((d) => /^help/.test(d.s || "")).length], W >= I.WIDE ? [3, 2] : [2, 1], `${W}`);
    }
  });
  test("one of them is there first and reaches out; the others are behind and then tread water, never still", () => {
    for (const W of SWIMS) {
      const T0 = I.swimTimes(W), at = (t) => I.compose(t, W, P());
      const i = at(T0.reach + 0.5), cross = byKey(i, "cross"), first = byKey(i, "s0");
      assert.ok(Math.abs(first.x + 16 - cross.x) <= 2, `${W}: his hands at the cross`);
      for (const k of ["s1", "s2"]) if (byKey(i, k)) assert.ok(byKey(i, k).x + 16 < cross.x - 10, `${W}: ${k} further back`);
      const frames = new Set(times(T0.still, T0.down - 0.7, 0.1).map((t) => byKey(at(t), "s1").f));
      assert.ok(frames.size > 1, `${W}: treading water`);
    }
  });
  test("he lifts the cross with both hands, step by step, holds it still, brings it down before his chest; it never leaves his hands", () => {
    for (const o of [{}, { band: "freezing" }]) for (const W of SWIMS) {
      const ice = o.band ? "Ice" : "Wood", T0 = I.swimTimes(W), at = (t) => I.compose(t, W, P(o));
      const lift = times(T0.up, T0.still, 0.05).map((t) => byKey(at(t), "s0").f);
      assert.equal(lift[0], 0);
      assert.ok(lift.every((f, i) => !i || (f >= lift[i - 1] && f - lift[i - 1] <= 1)), `no jump: ${lift}`);
      const still = times(T0.still, T0.down).map((t) => byKey(at(t), "s0"));
      assert.ok(T0.down - T0.still >= 3);
      for (const d of still) assert.deepEqual([d.s, d.x, d.y, d.f, d.rot], [`hold${ice}`, still[0].x, still[0].y, I.HOLD.length - 1, undefined]);
      for (const t of times(T0.up, T0.end)) {
        const i = at(t);
        assert.equal(byKey(i, "cross"), undefined, `${t}: not left on the water as well`);
        assert.deepEqual(i.filter((d) => d.held).map((d) => [d.k, d.rot]), [["s0", undefined]], `${t}: in his hands, never tipped or waved`);
      }
      // lifted or brought down, its crossbar is never across his eyes or mouth
      for (const f of I.HOLD) {
        const bar = f.findIndex((r) => r.includes("CCCCCCCC")), mouth = f.findIndex((r) => r.includes("rr")), eyes = f.findIndex((r) => (r.match(/k/g) || []).length === 2 || /sks/.test(r));
        assert.ok(bar + 1 < eyes || bar > mouth, `the crossbar at ${bar}, eyes ${eyes}, mouth ${mouth}`);
      }
      // the way back: before his chest, the legs walking
      const back = times(T0.wade + 0.1, T0.home[0] - 0.1, 0.1).map((t) => byKey(at(t), "s0"));
      assert.ok(back.every((d) => d.s === `wade${ice}`) && new Set(back.map((d) => d.f)).size > 1);
      assert.match(byKey(at(T0.end), "s0").s, new RegExp(`^wrap0${ice}$`));
    }
  });
  test("on the way back the cross is before his chest: over his body, its top under his mouth", () => {
    for (const [i, f] of I.CARRY_CROSS.entries()) {
      const top = f.findIndex((r) => /[CD]/.test(r)), bar = f.findIndex((r) => r.includes("CCCCCCCC")), left = f[bar].indexOf("C");
      assert.ok(top >= 5 && !I.MAN[i].slice(top + 1).some((r) => r.includes("k")), `frame ${i}: from row ${top}`);
      assert.ok(left <= 5 && left + 7 >= 8 && left + 7 <= 12, `frame ${i}: the crossbar at columns ${left} to ${left + 7}`);
    }
  });
  test("the helpers' faces are clear of the blankets they hold", () => {
    for (const W of SWIMS) for (const t of times(0, I.swimTimes(W).end, 0.5)) {
      const i = I.compose(t, W, P());
      for (const b of i.filter((d) => /^fold/.test(d.s || ""))) for (const h of i.filter((d) => /^help/.test(d.s || "") && !d.over)) assert.ok(b.y >= h.y + 8 || b.x > h.x + 13 || b.x + 8 < h.x, `${W} at ${t}: ${b.k} at ${b.y - h.y} rows under the top of ${h.k}`);
    }
  });
  test("a helper holds a blanket for each; it passes from the helper's arms to that swimmer, one after the other, in its own colours", () => {
    for (const W of SWIMS) {
      const T0 = I.swimTimes(W), n = T0.n, at = (t) => I.compose(t, W, P()), handed = [];
      for (let k = 0; k < n; k++) {
        const s0 = at(0.2), fold = byKey(s0, `blanket${k}`);
        assert.equal(fold.s, `fold${k}`);
        assert.ok(s0.some((d) => /^help/.test(d.s || "") && Math.abs(d.x + 6 - fold.x) <= 1), `${W}: on a helper's arms`);
        const [a, b] = I.HANDOVER, open = times(T0.home[k] + a, T0.home[k] + b - 0.05, 0.1).map((t) => { const i = at(t); return [byKey(i, `blanket${k}`), byKey(i, `s${k}`), i.filter((d) => /^help/.test(d.s || ""))]; });
        for (const [o, s] of open) { assert.equal(o.s, `open${k}`); assert.doesNotMatch(s.s, /^wrap/, "not wrapped before it is there"); }
        const near = Math.min(...open[0][2].map((h) => Math.abs(h.x - open[0][1].x - (open[0][1].s.startsWith("wade") ? 6 : 0))));
        assert.ok(near <= 16, `${W}: the helper stands beside swimmer ${k} (${near} px)`);
        const done = at(T0.home[k] + b + 0.05);
        assert.equal(byKey(done, `blanket${k}`), undefined);
        assert.match(byKey(done, `s${k}`).s, new RegExp(`^wrap${k}`));
        const colours = (name) => new Set(I.ART[name].frames[0].join(""));
        for (const c of I.BLANKET[k]) for (const name of [`fold${k}`, `open${k}`, byKey(done, `s${k}`).s]) assert.ok(colours(name).has(c), `${name}: ${c}`);
        handed.push(T0.home[k]);
      }
      assert.equal(new Set(handed.map((t) => t.toFixed(1))).size, n, "one after the other");
      assert.equal(new Set(I.BLANKET.map((c) => c[0])).size, 3, "three blankets");
    }
  });
  test("ice or wood: in frost or snow the cross is ice and the bank white; in rain and in a thaw, wood and earth", () => {
    const look = (o) => { const i = I.compose(0.5, 100, P(o)); return [byKey(i, "cross").s, byKey(i, "bank0").s, byKey(i, "shore").s]; };
    for (const o of [SNOW, { band: "freezing" }, { family: "snow", band: "cool" }]) assert.deepEqual(look(o), ["crossIce", "bankSnow", "shoreSnow"], JSON.stringify(o));
    for (const o of [{}, RAIN, { band: "warm" }, { band: "hot" }]) assert.deepEqual(look(o), ["crossWood", "bankEarth", "shoreEarth"], JSON.stringify(o));
  });
  test("the shore is seen going down into the water: the water's edge steps outward row by row", () => {
    const edge = I.ART.waterShore.frames[0].slice(1).map((r) => r.search(/[^.]/));
    for (let i = 1; i < edge.length; i++) assert.ok(edge[i] > edge[i - 1], `${edge}`);
  });
});

describe("Bogojavljenje: the rest of the day", () => {
  test("the bottle can be seen in every weather, whichever way its carrier looks; the umbrella is in the other hand", () => {
    let seen = 0, under = 0;
    for (const [part, phase, rising] of [["lead", "morning", true], ["lead", "dawn", true], ["lead", "night", false], ["day", "afternoon", false], ["day", "dusk", false]]) for (const w of WEATHERS) {
      const p = P({ part, phase, rising, ...w });
      for (const W of widths(p.scene)) for (const t of times(0, I.lasts(W, p), 0.4)) {
        const i = I.compose(t, W, p);
        for (const d of i.filter((q) => /^(carry|child)/.test(q.s || "") && !q.over)) {
          const kid = d.s.startsWith("child"), w0 = kid ? 9 : 13, bottle = cells(d).filter(([x, , ch]) => "wgnv".includes(ch) && (d.flip ? x < d.x + 4 : x > d.x + w0 - 5));
          assert.ok(bottle.length >= (kid ? 5 : 10), `${d.s} holds one`);
          // what is drawn over the figure: its own umbrella, other people
          const u = byKey(i, `${d.k}-u`);
          assert.equal(!!u, p.umbrella && !/^carry\w+(?<!Up)$|^child$/.test(d.s), `${d.s}: an umbrella with a raised hand`);
          if (u) {
            const shaft = u.x + 8; // the umbrella's column 8
            assert.ok(u.z < d.z, "the umbrella behind its carrier");
            assert.ok(bottle.every(([x]) => Math.abs(x - shaft) >= 4), `${d.s} facing ${d.flip ? "left" : "right"}: shaft ${shaft}, bottle ${bottle.map((c) => c[0])}`);
            assert.ok(cells(d).some(([x, , ch]) => ch === "s" && Math.abs(x - shaft) <= 1), "a hand at the shaft");
            under++;
          }
          seen++;
        }
      }
    }
    assert.ok(seen > 1000 && under > 200, `${seen} ${under}`);
  });
  test("everybody walking home gets an umbrella in rain, snow on the head in snow, shades in the heat, the child too", () => {
    const i = (o, W = 120) => I.compose(1, W, P({ phase: "afternoon", ...o }));
    const who = i({}).filter((d) => /^w\d$/.test(d.k)).map((d) => d.k);
    assert.deepEqual(i({}).filter((d) => /^w\d$/.test(d.k)).map((d) => d.s), ["carryWoman", "child", "carryMan"]);
    for (const k of who) {
      assert.equal(byKey(i(RAIN), `${k}-u`).s, "umbrella", k);
      assert.match(byKey(i(SNOW), `${k}-Snow`).s, /Snow$/, k);
      assert.match(byKey(i({ band: "hot" }), `${k}-Shades`).s, /Shades$/, k);
    }
    assert.ok(!i({}).some((d) => d.s === "umbrella" || d.over));
  });
  test("the walkers go into the house by an open door, one after the other", () => {
    for (const W of widths("water")) {
      const p = P({ phase: "afternoon" }), all = times(0, I.lasts(W, p), 0.1).map((t) => I.compose(t, W, p));
      assert.equal(byKey(all[0], "house").f, 0, "the door shut");
      for (const i of all) for (const d of i.filter((q) => /^w\d$/.test(q.k))) if ((d.op ?? 1) < 1 || d.x < 26) assert.equal(byKey(i, "house").f, 1, `${W}: the door is open for ${d.s} at ${d.x}`);
      for (const i of all) for (const d of i.filter((q) => /^w\d$/.test(q.k) && (q.op ?? 1) < 1)) assert.ok(d.x <= 20, "nobody fades but in the doorway");
    }
  });
  test("at dusk and at night the river is empty and the bank trodden, with a lamp on its post; the lamp is out by day", () => {
    for (const [phase, rising] of [["dusk", false], ["night", false]]) for (const W of widths("empty")) for (const t of times(0, I.lasts(W, P({ phase, rising })), 0.5)) {
      const i = I.compose(t, W, P({ phase, rising }));
      assert.match(byKey(i, "bank0").s, /Trod$/);
      assert.ok(byKey(i, "lamp") && byKey(i, "glow"), phase);
      assert.ok(!i.some((d) => /swim|hold|wade|cross|^man|^woman/.test(d.s || "")), `${phase} ${t}`);
    }
    // the late walker ends beside the lamp's post, not on it
    for (const w of WEATHERS) for (const W of widths("empty")) { const p = P({ phase: "dusk", rising: false, ...w }), i = I.compose(I.lasts(W, p), W, p); assert.ok(byKey(i, "w0").x >= byKey(i, "lamp").x + 6, `${W}`); }
    assert.ok(!byKey(I.compose(1, 100, P({ phase: "dawn" })), "lamp"));
    assert.ok(byKey(I.compose(1, 100, P({ phase: "dawn", family: "fog" })), "lamp"));
  });
  test("the small hours: a child at a lit window looks up, a wish rises; stars only in a clear sky", () => {
    const o = { phase: "night", rising: true }, at = (w, t, W = 88) => I.compose(t, W, P({ ...o, ...w }));
    for (const w of WEATHERS) {
      const a = at(w, 1), b = at(w, 9), sky = byKey(b, "sky"), clear = ["clear", "partly"].includes(ctx(w).family);
      assert.match(byKey(a, "house").s, /^houseLit/);
      assert.equal(byKey(a, "child").s, "looker");
      assert.equal(byKey(a, "wish"), undefined);
      assert.ok(byKey(b, "wish"));
      assert.equal(b.filter((d) => /^st\d/.test(d.k)).length, clear ? 5 : 0, JSON.stringify(w));
      // the light ends inside the picture: no straight edge
      for (const W of widths("window")) { const s = byKey(at(w, 9, W), "sky"); assert.ok(s.x >= 33 && s.y >= 0 && s.x + s.w <= W + 1 && s.y + s.h <= P({ ...o, ...w }).H, JSON.stringify(s)); }
      assert.ok(clear ? sky.w > 40 : sky.w < 40);
    }
    // the eye above the mouth-side of the face, the face turned up: the topmost skin is ahead of the hair
    const L = I.ART.looker.frames[0];
    assert.ok(L[0].indexOf("s") > L[4].indexOf("a"), "the head tilted back");
  });
  test("breath steams on the cold bank for everybody there, into free space inside the picture, not in a mild or warm January", () => {
    for (const [phase, rising] of [["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]]) for (const W of widths(P({ phase, rising }).scene)) {
      const p = P({ phase, rising }), steaming = new Set(), clothed = new Set();
      for (const t of times(0, I.lasts(W, p), 0.1)) {
        const i = I.compose(t, W, p), people = i.filter((d) => I.FIGURE.test(d.s || "") && !d.over);
        for (const d of people) if (/^(help|wait|carry|child)/.test(d.s)) clothed.add(d.k);
        for (const b of i.filter((d) => d.s === "breath")) {
          steaming.add(b.of);
          assert.ok(b.x >= 0 && b.x + 6 <= W, `${p.scene} ${W} at ${t.toFixed(1)}: the breath of ${b.of} inside the picture, at ${b.x}`);
          for (const q of people) if (q.k !== b.of) {
            const hit = cells(q).some(([x, y]) => x >= b.x + 1 && x <= b.x + 4 && y >= b.y && y <= b.y + 3);
            assert.ok(!hit, `${p.scene} ${W} at ${t.toFixed(1)}: the breath of ${b.of} on ${q.k}`);
          }
        }
      }
      for (const k of clothed) assert.ok(steaming.has(k), `${p.scene} at ${W}: ${k} breathes`);
    }
    const n = (band) => times(0, 8, 0.2).reduce((a, t) => a + I.compose(t, 100, P({ phase: "dawn", band })).filter((d) => d.s === "breath").length, 0);
    for (const b of ["freezing", "cold", "cool"]) assert.ok(n(b) > 0, b);
    for (const b of ["mild", "warm", "hot"]) assert.equal(n(b), 0, b);
  });
});

describe("Bogojavljenje: the place on a card", () => {
  globalThis.innerHeight ??= 800;
  globalThis.innerWidth ??= 1280;
  const cardOf = (width, ink = [], o = {}) => ({ el: { w: width, ...o }, left: 100, top: 400, width, height: 100, room: 300, free: 0, ink, ...o });
  const text = (l, r, up, h = 14) => ({ l: 100 + l, r: 100 + r, t: 400 - up, b: 400 - up + h, k: 1 });
  const PLANS = { swim: P(), bank: P({ phase: "dawn" }), empty: P({ phase: "dusk", rising: false }), water: P({ phase: "afternoon" }), window: P({ phase: "night" }), gather: P({ part: "lead", phase: "dawn" }), wrestle: P({ part: "lead" }), settle: P({ part: "lead", phase: "dusk" }) };
  // what the picture covers where the core puts it, px²
  const covered = (c, W, p) => T.TOOLKIT.blankCost(c, T.TOOLKIT.spotNeed(I.boxSpec(c, W, p)));
  test("an empty card: the picture is as wide as the card and the scene allow; a small card gets the narrowest one, over both its sides", () => {
    for (const width of [186, 228, 250, 300, 358, 384, 400]) for (const [scene, p] of Object.entries(PLANS)) {
      assert.equal(p.scene, scene);
      const [lo, hi] = I.SCENES[scene], { W } = I.placeOf([cardOf(width)], p, null);
      assert.ok(W >= lo && W <= hi && 2 * W + 6 <= width && W > Math.min(hi, Math.floor((width - 6) / 2)) - 2, `${scene} on ${width}: ${W}`);
    }
    const c = cardOf(120), s = I.placeOf([c], PLANS.swim, null);
    assert.equal(s.W, I.SCENES.swim[0]);
    assert.equal(I.boxSpec(c, s.W, PLANS.swim).inset, (120 - 2 * s.W) / 2, "as much on each side");
  });
  test("a narrower picture that covers nothing wins over a wider one that covers something, for every scene; the lifted cross counts like the rest", () => {
    const icon = cardOf(384, [text(0, 160, 40, 20)]);
    for (const p of Object.values(PLANS)) {
      const { W } = I.placeOf([icon], p, null);
      assert.equal(covered(icon, W, p), 0, `${p.scene} at ${W}`);
    }
    // something small, only where the raised arms of the widest picture would be
    const { W } = I.placeOf([cardOf(384, [text(340, 370, 50, 10)])], PLANS.swim, null);
    assert.ok(W < I.SCENES.swim[1], `${W}`);
  });
  test("a card with an empty spot comes before one without; with none the narrowest picture, where it covers least; never the weather card while there is another", () => {
    const full = cardOf(384, [text(0, 384, 50, 48)]), worse = cardOf(384, [text(0, 384, 54, 54)]), blank = cardOf(200), own = cardOf(384), p = PLANS.swim;
    assert.equal(I.placeOf([full, blank], p, null).c, blank);
    assert.deepEqual(I.placeOf([worse, full], p, null), { c: full, W: I.SCENES.swim[0] });
    assert.equal(I.placeOf([own, full], p, own.el).c, full);
    assert.equal(I.placeOf([own], p, own.el).c, own);
    assert.equal(I.placeOf([], p, null), null);
  });
  test("in the rain the picture stands far enough in for the umbrella on the bank, which is measured with it", () => {
    for (const phase of ["morning", "dawn", "afternoon", "dusk"]) {
      const p = P({ phase, rising: phase === "morning" || phase === "dawn", ...RAIN }), c = cardOf(374), { W } = I.placeOf([c], p, null), s = I.boxSpec(c, W, p);
      for (const t of times(0, I.lasts(W, p), 0.5)) for (const u of I.compose(t, W, p).filter((d) => d.s === "umbrella")) {
        assert.ok(2 * u.x >= -s.reach.l && s.reach.l <= s.inset, `${p.scene} at ${t}: ${u.x}`);
        assert.ok(2 * (u.x + T.TOOLKIT.UMBRELLA[0].length) <= 2 * W + s.reach.r, `${p.scene} at ${t}: ${u.x} of ${W}`);
      }
    }
  });
});

describe("Bogojavljenje: what is drawn", () => {
  test("nothing but the show's own people, things and winds: no priest, officials, flags, icon, coin or table; no picture unused", () => {
    const seen = new Set();
    for (const part of ["lead", "day"]) for (const [phase, rising] of PHASES) for (const w of WEATHERS) for (const more of [{}, { band: "freezing" }]) {
      const p = P({ part, phase, rising, ...w, ...more });
      for (const W of [I.SCENES[p.scene][0], I.SCENES[p.scene][1]]) for (const t of times(0, I.lasts(W, p), 0.3)) for (const d of I.compose(t, W, p)) {
        seen.add(d.s || "glow");
        if (d.s && d.s !== "umbrella") assert.ok(I.ART[d.s] && I.ART[d.s].frames[d.f], `${d.s} ${d.f}`);
      }
    }
    const ok = /^((bank|shore|hill)(Earth|Snow)(Trod)?|water(Shore|End)?(Ice)?(Dusk|Night)?|wake|splash|breath|lamp|glow|umbrella|cross(Wood|Ice)|(hold|wade|wrap0)(Wood|Ice)|(swim)?(Man2?|Woman)|man2?|woman|wrap[12]|(fold|open)[012]|(carry|help)(Man|Woman)(Up|Snow|Shades)?|waitMan(Up|Snow|Shades)?|child(Up|Snow|Shades)?|looker(Out)?|house(Lit)?(Snow)?|star|tree|(wind|gust)(Left|Right)|leaf)$/;
    for (const s of seen) assert.match(s, ok);
    assert.deepEqual(Object.keys(I.ART).filter((k) => !seen.has(k)), [], "drawn somewhere");
  });
  test("the cross is small and plain: an upright and one crossbar, nothing on it; the same in his hands, a hand on each side", () => {
    const x = I.CROSS;
    assert.deepEqual([x[0].length, x.length], [8, 9]);
    assert.match(x.join(""), /^[.CD]*$/, "wood only, recoloured to ice");
    assert.deepEqual(x.map((r) => r.replace(/\./g, "").length), [2, 2, 8, 8, 2, 2, 2, 2, 2]);
    for (const f of [...I.HOLD, ...I.CARRY_CROSS]) {
      const top = f.findIndex((r) => /C/.test(r)), left = f[top].indexOf("CC") - 3;
      x.forEach((row, y) => [...row].forEach((ch, i) => { if (ch !== ".") assert.equal(f[top + y][left + i], ch, `row ${y}`); }));
      assert.ok(f.some((r) => /sC[CD]s/.test(r)), "a hand on each side of the upright");
    }
    const up = I.HOLD[I.HOLD.length - 1];
    assert.ok(up.findIndex((r) => r.includes("skssks")) > 9, "lifted: his face is clear below it");
  });
  test("people at the model shows' scale; every frame the same size, only the palette's colours", () => {
    const size = (f) => [f[0][0].length, f[0].length];
    assert.deepEqual(size(I.MAN), [12, 18]);
    assert.deepEqual(size(I.WOMAN), [12, 18]);
    assert.deepEqual(size(I.ART.carryMan.frames), [13, 18]);
    assert.deepEqual(size(I.HOLD), [16, 26]);
    for (const [name, d] of Object.entries(I.ART)) {
      const ok = new Set([".", ...Object.keys(d.pal)]), [w, h] = size(d.frames);
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const row of f) { assert.equal(row.length, w, name); for (const ch of row) assert.ok(ok.has(ch), `${name}: ${ch}`); }
      }
    }
  });
  test("plain swimwear: trunks for the men, a one-piece for the woman", () => {
    assert.match(I.MAN[0].join(""), /U/);
    assert.match(I.WOMAN[0].join(""), /R{4}/);
    assert.doesNotMatch(I.MAN[0].join(""), /R/);
  });
});
