// La Tigrada: 15 August in Chilapa; which scene plays when, the weather's
// choices, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "tigrada-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 20, phase: "morning", rising: true, ...extra });

describe("La Tigrada on the calendar", () => {
  test("15 August 2027 to 2031, nothing the day before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 8, 15), [ID, "day"]);
      assert.equal(beat(y, 8, 14), null);
      assert.equal(beat(y, 8, 16), null);
    }
  });
  test("Guerrero, Mexico", () => {
    assert.deepEqual(S.region, ["Guerrero"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["mexico"]);
  });
});

describe("the plan of the day", () => {
  const turns = (phase, rising, n = 5) => Array.from({ length: n }, (_, k) => I.sceneAt(ctx({ phase, rising }), k));
  test("each part of the day", () => {
    assert.deepEqual(turns("night", true, 2), ["masks-on-wall", "masks-on-wall"]);
    assert.deepEqual(turns("dawn", true, 2), ["dressing", "dressing"]);
    assert.deepEqual(turns("morning", true), ["gathering", "parade", "teasing", "parade", "teasing"]);
    assert.deepEqual(turns("afternoon", false, 4), ["parade", "teasing", "masks-off", "parade"]);
    assert.deepEqual(turns("dusk", false, 2), ["home", "home"]);
    assert.deepEqual(turns("night", false, 2), ["masks-on-wall", "masks-on-wall"]);
  });
  test("weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain" }).rain, p({ family: "storm" }).storm], [true, true]);
    assert.equal(p({ temperature: 29, band: "hot" }).hot, true);
    assert.equal(p({ temperature: 3, band: "cold" }).cold, true);
    assert.equal(p({ temperature: -3, family: "snow" }).snow, true);
    assert.equal(I.wearOf(p({ condition: "windy" }), -1), "wind");
    assert.equal(I.wearOf(p({ condition: "windy" }), 1), "windF");
    // in fog a tiger is grey until it has come clear, and then it stays yellow
    assert.equal(I.wearOf(p({ family: "fog" }), 1, true), "fog");
    for (const d of [-1, 1]) assert.equal(I.wearOf(p({ family: "fog" }), d, false), "plain");
    // what is wet stays wet, also in who sits down or walks home
    for (const f of ["rain", "storm"]) assert.equal(I.restOf(p({ family: f })), "wet");
    assert.equal(I.ART.sitA_wet.pal.y, I.ART.tA_wet.pal.y);
    assert.notEqual(I.ART.sitA_wet.pal.y, I.ART.sitA_plain.pal.y);
    for (const family of ["rain", "storm"]) for (const d of [-1, 1]) for (const t of [20, 3]) assert.equal(I.ART[`tA_${I.wearOf(p({ family, temperature: t }), d)}`].pal.y, I.WET_PAL.y, "dark in every pose, whichever way it looks");
    assert.equal(I.folkWearOf(p({ family: "rain" }), "kid1"), "hood");
    // the chipped ear is after the day only
    assert.deepEqual([p({ phase: "night", rising: true }).chip, p({ phase: "night", rising: false }).chip], [false, true]);
  });
  test("the cards: wide, middle, narrow", () => {
    assert.deepEqual([I.stageKind(360), I.stageKind(230), I.stageKind(120)], ["wide", "mid", null]);
    for (const w of [260, 360, 374, 460]) {
      const st = I.streetOf(w);
      assert.ok(st.road + 5 * st.sp <= st.end + 16, `${w}: the line fits`);
      // the head of the line stops a clear step from the nearest onlooker, also when it bows (24 px ahead of it)
      assert.ok(st.road - 24 - 8 > Math.max(...Object.values(st.folk)), `${w}: a clear step`);
    }
    // the dog figures are never in the line: a body's width ahead of its head, or farther
    for (let w = 260; w <= 900; w += 2) {
      const st = I.streetOf(w);
      assert.equal(st.dogs.length, 2);
      for (const x of [...st.dogs, ...st.sniff]) assert.ok(st.road - x >= 30 && x >= 12, `${w}: ${x} ${st.road}`);
      assert.ok(Math.abs(st.dogs[0] - st.dogs[1]) >= 30, `${w}`);
    }
  });
  test("the street: a side street between two houses at each end, nothing stands in another thing", () => {
    for (let w = 180; w <= 700; w += 2) for (const o of [{}, { storm: true }, { afternoon: true }, { afternoon: true, storm: true }]) {
      const L = I.streetPlan(w, o), parts = [L.house, L.left, ...L.inner, L.arcade, L.right, L.corner].filter(Boolean);
      for (let i = 1; i < parts.length; i++) assert.ok(parts[i][0] >= parts[i - 1][1], `${w}: ${JSON.stringify(parts)}`);
      assert.ok(parts[0][0] === 0 && parts.at(-1)[1] === w && parts.every(([a, b]) => b > a), `${w}: ${JSON.stringify(parts)}`);
      if (!o.afternoon) for (const [lane, before, behind] of [[L.left, L.house, L.inner[0] || L.arcade], [L.right, L.inner.at(-1) || L.arcade, L.corner]]) assert.ok(lane[1] - lane[0] >= 26 && before[1] === lane[0] && behind[0] === lane[1], `${w}: an open gap`);
      assert.equal(!!L.arcade, !!(o.storm || o.afternoon));
    }
  });
  test("the gathering: nobody stands cut by the corner it came round, the dogs in a place of their own", () => {
    for (let w = 340; w <= 700; w += 2) {
      const L = I.streetPlan(w), lo = L.left[0] + 24, hi = Math.min(w - 18, L.right[1] - 22), G = I.gatherOf(lo, hi, true), all = [...G.early, ...G.left.slice().reverse(), ...G.right, ...G.dogs], xs = all.slice(G.early.length);
      assert.ok(all.length === 8 && all.every((x, i) => !i || x - all[i - 1] >= 26) && all[0] >= 24, `${w}: six tigers and two dogs, each in a place of its own: ${all}`);
      for (const d of G.early) assert.ok(d + 14 < L.left[0] && xs[0] - d >= 29, `${w}: the other dog before the carver's wall`);
      assert.ok(xs[0] >= L.left[0] + 22 && xs.at(-1) <= L.right[1] - 20, `${w}: ${xs}`);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 26, `${w}: ${xs}`);
      for (const d of G.dogs) assert.ok(d - Math.max(...G.right) >= 29, `${w}: a dog beside the last`);
      assert.ok(w < 374 || G.dogs.length === 2);
    }
  });
  test("the chase, at every width, every time bolder, at every moment: clear of the onlookers, the dogs and the children", () => {
    const at = (r, t, v) => r.x0 + Math.sign(r.x1 - r.x0) * Math.min(Math.abs(r.x1 - r.x0), Math.max(0, t - r.t) * v);
    const TIGER = 18, PERSON = 12, BODY = 26; // half a tiger with its gloves, half an onlooker with a baby, a whole figure
    for (let w = 180; w <= 700; w++) for (const wide of w >= 260 ? [true, false] : [false]) for (const bold of [0, 4, 8, 12, 40]) {
      const Q = I.chaseOf(w, wide, bold), runs = I.chaseRuns(Q, w), say = `${w} ${wide} ${bold}`, v = I.RUN_V / 1000;
      assert.ok(Q.kids.length === (wide && w >= 340 ? 3 : 2) && Q.tigers.length >= 2, say);
      // a full body's width of air before the first onlooker, where a tiger waits, stops and ends
      const airy = (x) => x - TIGER - (Q.last + PERSON) >= BODY;
      if (wide) assert.ok([...Q.tigers, Q.stop, ...Q.places].every(airy), say);
      assert.ok(Q.stop - Q.ends[0] >= I.GAP && Q.places[0] > Q.stop && Q.stop - Q.last - TIGER - PERSON >= 2 * BODY, say);
      // the children stop in the free road: past the last onlooker, not before the maker or the girl
      assert.ok(Q.ends.every((x) => x - 10 >= Q.last + PERSON + 1 || !wide) && Q.ends.every((x) => x >= 10), say);
      assert.ok(Math.max(...Q.kids) <= w - 10 && Math.max(...Q.places, ...Q.dogPlaces) <= w - 14, say);
      assert.ok(runs.out.every((r) => r.x1 > w + 30) && runs.back.every((r) => r.x0 > w + 30), "round the corner out of sight");
      assert.equal(runs.out.filter((r) => r.who !== "dog").length, runs.back.filter((r) => r.who !== "dog").length);
      for (const list of [runs.out, runs.back]) for (let t = 0; t < 7000; t += 40) {
        const now = list.map((r) => ({ ...r, x: at(r, t, v) })), of = (k) => now.filter((r) => r.who === k).map((r) => r.x);
        const on = (x) => x < w + 20, tigers = of("tiger").filter(on);
        for (const x of tigers) {
          for (const k of of("kid").filter(on)) assert.ok(Math.abs(x - k) >= I.GAP, `${say} at ${t}: a child ${Math.abs(x - k)}`);
          for (const d of of("dog").filter(on)) assert.ok(Math.abs(x - d) >= 30, `${say} at ${t}: a dog ${Math.abs(x - d)}`);
          if (wide) assert.ok(airy(x), `${say} at ${t}: an onlooker`);
        }
        for (let i = 1; i < tigers.length; i++) assert.ok(Math.abs(tigers[i] - tigers[i - 1]) >= 30, `${say} at ${t}: two tigers`);
      }
      if (wide && w >= 274) assert.ok(Q.dogs.length === 1 && Q.dogPlaces.length >= 1, say);
      assert.ok(Q.dogs.every((x) => x - Q.last >= 30), say);
    }
  });
  test("the maker nods only when nobody is before him, nor comes before the nod is over", () => {
    assert.equal(I.mayNod([46], 46, 48), false);
    assert.equal(I.mayNod([46 - I.CLEAR + 1, 300], 46, 48), false);
    assert.equal(I.mayNod([46 + I.CLEAR + 20], 46, 48), false);
    assert.equal(I.mayNod([10, 46 + I.CLEAR + 40], 46, 48), true);
  });
});

describe("the figures", () => {
  const rows = (k, f, o) => I.tigerFrame(k, f, o);
  const count = (r, ch) => r.join("").split(ch).length - 1;
  test("six tigers, two of them striped, the very small one shortest", () => {
    assert.deepEqual(I.TIGERS, ["A", "B", "C", "D", "E", "F"]);
    assert.equal(I.TIGERS.filter((k) => I.TG_KINDS[k].stripes).length, 2);
    const top = (k) => rows(k, 0).findIndex((r) => /[^.]/.test(r));
    assert.ok(I.TIGERS.filter((k) => k !== "F").every((k) => top(k) < top("F")));
  });
  test("mirror eyes, mouth shut, no red on a mask", () => {
    for (const m of Object.values(I.TG_MASKS)) {
      assert.ok(m.join("").includes("q"), "mirrors");
      assert.ok(m.join("").includes("s"), "spots");
      assert.ok(!/[rRdx]/.test(m.join("")), "no red");
    }
  });
  test("the chain: one line from one hand straight down to the stones, then flat behind the figure; its end never leaves them", () => {
    for (const k of I.TIGERS) for (const wear of ["plain", "cold", "wind", "windF"]) I.ART[`t${k}_${wear}`].frames.forEach((r, f) => {
      const K = I.TG_KINDS[k], say = `${k} ${wear} ${f}`, cells = [];
      r.forEach((row, y) => [...row].forEach((ch, x) => { if (/[cC]/.test(ch) && x < 9) cells.push([x, y]); }));
      if (I.TG_POSE[f].pole || I.TG_POSE[f].sit) { assert.equal(cells.length, 0, say); return; }
      const ground = cells.filter(([, y]) => y === 31), line = cells.filter(([, y]) => y < 31), hand = Math.max(...cells.map(([x]) => x));
      assert.ok(ground.length >= 3 && Math.min(...ground.map(([x]) => x)) <= 1, `${say}: its end lies on the stones`);
      assert.ok(line.every(([x]) => x === hand), `${say}: straight down`);
      // it hangs from the back hand, below the glove, behind both feet: never round them
      assert.ok(f === I.TG_F.pick || line.length >= (K.leg > 6 ? 3 : K.leg > 4 ? 2 : 1), say);
      const top = Math.min(...cells.map(([, y]) => y));
      assert.ok(/O/.test(r.slice(top - 3, top).map((row) => row.slice(hand, hand + 2)).join("")), `${say}: in the glove`);
      assert.ok(top > 31 - K.leg - K.torso, `${say}: never above the chest`);
      // (a buckle and a belt's pin are the only other steel)
      assert.ok(r.every((row) => !/[cC]/.test(row.slice(9).replace(/C/, ""))), `${say}: nowhere else`);
      const feet = [...r[31]].map((ch, x) => (ch === "E" ? x : 99));
      assert.ok(Math.min(...feet) > hand, `${say}: behind the feet`);
    });
    // off the ground: the feet are, the chain's end is not
    for (const f of [I.TG_F.leap, I.TG_F.leapLow, I.TG_F.prance, I.TG_F.upPrance]) for (const k of I.TIGERS) { const last = rows(k, f).at(-1); assert.ok(!/[EDyY]/.test(last) && /[cC]/.test(last), `${k} ${f}`); }
    // who sits has laid it on the stones beside
    for (const k of ["A", "B", "D"]) for (const f of [0, 1, 2, 3, 7]) assert.ok((I.sitFrame(k, f).at(-1).slice(0, 16).match(/[cC]/g) || []).length >= 7, `${k} ${f}`);
  });
  test("the mask that looks up: a drawing of its own with two ears, whiskers and the muzzle on top, the nose the highest", () => {
    for (const k of ["round", "small"]) {
      const m = I.TG_MASKS[`${k}U`], w = m[0].length, nose = m.findIndex((r) => r.includes("k")), x = m[nose].indexOf("k");
      assert.ok(nose === 0 && x > w / 2, `${k}: the nose up and ahead`);
      assert.ok(m.slice(0, 3).join("").match(/W/g).length >= 3, `${k}: whiskers`);
      const ears = m.map((r, y) => (r.slice(0, 4).includes("aa") ? y : -1)).filter((y) => y >= 0);
      assert.ok(ears.length >= 2 && ears.at(-1) - ears[0] >= 3 && ears[0] >= 3, `${k}: two ears, below the muzzle`);
      assert.ok(m.slice(0, 5).join("").match(/j/g).length >= 7, `${k}: a pale muzzle`);
      assert.notDeepEqual(m, I.TG_MASKS[`${k}S`]);
    }
  });
  test("in fog no eye glows: the mirrors are as dull as the rest", () => {
    const lum = (h) => [1, 3, 5].reduce((n, i) => n + parseInt(h.slice(i, i + 2), 16), 0) / 3;
    assert.ok(lum(I.FOG_PAL.q) < 205 && lum(I.FOG_PAL.q) - lum(I.FOG_PAL.j) < 25);
    assert.equal(I.ART.tA_fog.pal, I.FOG_PAL);
    assert.equal(I.ART.dogFog.pal, I.FOG_PAL);
  });
  test("a stamp that is seen: the knee up, then the foot down", () => {
    for (const k of ["A", "D"]) { const foot = (f) => Math.max(...rows(k, f, { chain: null }).map((r, y) => (/E/.test(r.slice(17)) ? y : 0))); assert.ok(foot(I.TG_F.stampUp) <= 27 && foot(I.TG_F.stamp) === 31, k); }
  });
  test("people in costume: two upright legs in boots, gloves, a mask a third wider than a head, spots on cloth and mask", () => {
    for (const k of I.TIGERS) {
      const r = rows(k, 0, { chain: null }), K = I.TG_KINDS[k];
      assert.ok(count(r, "O") >= 5 && count(r.slice(32 - K.leg - K.torso + 2), "m") === 0, `${k}: gloves, no bare hand`);
      assert.match(r.at(-1), /E+\.+E+/, `${k}: two feet`);
      assert.ok(count(r.slice(32 - K.leg - K.torso), "k") >= 6, `${k}: marks on the cloth`);
      assert.ok(I.TG_MASKS[`${K.mask}F`][4].length >= 9 && (K.mask === "small" || I.TG_MASKS[`${K.mask}F`][0].length === 11), `${k}: the mask`);
      assert.ok(count(r, "m") >= 2, `${k}: the neck's skin`);
      // the strap comes down from both cheeks and meets in a buckle under the chin
      const chin = 32 - K.leg - K.torso;
      assert.ok(/EE.*EE/.test(r[chin - 1]) && /E.*E/.test(r[chin]) && /ECE/.test(r[chin + 1]), `${k}: the strap`);
    }
  });
  test("a mask that is off is whole: the same one on the wall, on the step and under an arm", () => {
    const face = (r, k) => { const m = I.TG_MASKS[`${I.TG_KINDS[k].mask}F`], want = m.map((row) => row.replace(/s/g, I.TG_KINDS[k].stripes ? "y" : "k").split("")); let best = 0;
      for (let y = 0; y + m.length <= r.length; y++) for (let x = 0; x + m[0].length <= r[0].length; x++) { let n = 0, all = 0; want.forEach((row, j) => row.forEach((ch, i) => { if (ch === ".") return; all++; if (r[y + j][x + i] === ch) n++; })); best = Math.max(best, n / all); }
      return best; };
    for (const k of ["A", "B", "D"]) assert.ok(face(I.sitFrame(k, 2), k) > 0.85, `${k} on the step`);
    for (const k of ["B", "C", "D"]) assert.ok(face(I.homeFrame(k, 0), k) > 0.7, `${k} under an arm`);
    assert.ok(face(I.ART.wallMask.frames[1], "C") > 0.85 && face(I.ART.wallMask.frames[2], "B") > 0.85, "the father's and the woman's on the wall");
  });
  test("the giant mask: one face, as tall as the girl, on two poles that stand on the ground, a hand over a hand on each", () => {
    const g = I.giantFrame(false), face = g.filter((r) => /[yjY]/.test(r)).length, G = I.FOLK.girl;
    assert.ok(Math.abs(face - (G.leg + G.torso + 8)) <= 3, `${face}`);
    assert.ok([1, 2, 31, 32].every((x) => /[LD]/.test(g.at(-1)[x])) && !/[yjY]/.test(g.at(-1)), "it stands on its poles");
    const px = (I.CARRY - 30) / 2; // the pole, from a carrier's middle
    for (const [f, s] of [[14, 1], [15, 1], [16, 1], [20, -1], [21, -1], [22, -1]]) { const at = rows("A", f, { chain: "shoulder" }).map((r, y) => [y, r.slice(Math.min(15 + s * px, 15 + s * px + 1) - 1, 15 + s * px + 2)]).filter(([, r]) => /O/.test(r)).map(([y]) => y); assert.ok(at.length >= 4 && at.at(-1) - at[0] >= 4, `frame ${f}: two gloves`); }
  });
  test("the ground reaches under the farthest feet", () => assert.ok(I.BACK <= 12 && I.BACK >= 6));
  test("every sheet's frames are one size", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [a] = d.frames;
      for (const f of d.frames) assert.deepEqual([f.length, f[0].length], [a.length, a[0].length], name);
    }
  });
  test("the dog figures are plain brown, no yellow; a long snout with a black nose, an ear that hangs to the jaw, people's hands", () => {
    assert.ok(I.ART.dog.frames.every((f) => count(f, "y") === 0 && count(f, "D") > 20));
    for (const f of I.ART.dog.frames) {
      assert.ok(f.filter((r) => /E{2,4}/.test(r)).length >= 6, "the ear");
      assert.ok(f.some((r) => /L{6,}kk/.test(r)) && count(f, "m") >= 4, "the snout, two hands");
    }
  });
  test("two arms each: nobody has a third hand, nobody goes without", () => {
    // (a glove half hidden by a sleeve is one glove)
    const hands = (r, ch) => { const G = []; r.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ch) return; const near = G.filter((g) => g.some(([a, b]) => Math.abs(a - x) <= 2 && Math.abs(b - y) <= 2)); near.forEach((g) => G.splice(G.indexOf(g), 1)); G.push([[x, y], ...near.flat()]); })); return G.length; };
    for (const k of I.TIGERS) for (const f of [0, 1, 5, 9, 10, 23, 24]) assert.equal(hands(rows(k, f), "O"), 2, `${k} ${f}`);
    for (const k of ["A", "B", "D"]) for (const f of [0, 2, 3, 7]) assert.equal(hands(I.sitFrame(k, f), "O"), 2, `${k} sits ${f}`);
    for (const k of ["B", "C", "D"]) for (const f of [0, 1, 2, 5, 6, 7, 8, 9, 10]) assert.equal(hands(I.homeFrame(k, f), "O"), 2, `${k} home ${f}`);
  });
});
