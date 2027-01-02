// Huey Atlixcáyotl: the last Sunday of September, which sequence plays when,
// what each moment shows, the weather, and the ropes and figures.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { T } from "../env.mjs";

const ID = "huey-atlixcayotl-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 20, phase: "morning", rising: true, ...o });
const view = (o = {}, more = {}) => ({ W: 187, H: 214, mode: "full", env: I.weatherOf(ctx(o)), flown: false, turn: I.turnOf("dance", { dances: 0, ground: null }), ...more });
// every layout the show has, by the card's width
const SIZES = [{ W: 187 }, { W: 240 }, { W: 165 }, { W: 115, mode: "mid" }, { W: 195, H: 104, mode: "band" }];
const SKY = { dry: {}, rain: { family: "rain", condition: "rainy" }, storm: { family: "storm", condition: "lightning-rainy" }, fog: { family: "fog", condition: "fog" }, wind: { family: "cloudy", condition: "windy" }, hot: { temperature: 31, band: "hot" }, snow: { family: "snow", condition: "snowy", temperature: -3, band: "freezing" } };
const at = (name, t, o, more) => I.compose(name, view(o, more), t).list;
const of = (list, ...k) => list.filter((i) => k.includes(i.k));
const every = (name, o, more, fn, step = 500) => { for (let t = 0; t < I.LEN[name]; t += step) fn(at(name, t, o, more), t); };
const end = (o) => (o.family === "rain" ? 30000 : 28500), land = (o) => end(o) + 3050; // the circle stands still; the last one is on his feet
// what is drawn of a flyer, on the canvas: [x, u, colour]
const inked = (f) => I.tinyRows(f.p.pose, f.p).flatMap((row, y) => [...row].map((ch, x) => [f.x + x - 13, Math.round(f.u) + 13 - y, ch])).filter((q) => q[2] !== ".");
const near = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));
// hair and face, and the neck's row under them
const headOf = (f) => { const all = inked(f), hair = all.filter((q) => q[2] === "h"); return all.filter((q) => q[2] === "h" || (q[2] === "s" && hair.some((h) => near(h, q) <= 2))); };
// every place a rope goes through
const wayOf = (r) => { const pts = [[r.p.x1, r.p.u1], ...(r.p.pts || []), [r.p.x2, r.p.u2]], res = []; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], n = Math.ceil(near(a, b) * 4) || 1; for (let k = 0; k <= n; k++) res.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); } return res; };
const flying = (list) => of(list, "flyer").filter((i) => i.hanging);

describe("on the calendar", () => {
  test("the last Sunday of September 2027 to 2031 and the Saturday before", () => {
    for (const [y, d] of [[2027, 26], [2028, 24], [2029, 30], [2030, 29], [2031, 28]]) {
      assert.deepEqual(beat(y, 9, d), [ID, "day", 0]);
      assert.deepEqual(beat(y, 9, d - 1), [ID, "lead", 0]);
      assert.equal(beat(y, 9, d - 2), null);
      assert.equal(T.resolveDate(T.DAY.num(y, 9, d) + 1, [S]), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures, S.aka, S.version || 1], ["Huey Atlixcáyotl", "0.3.7", ["Puebla"], ["mexico"], ["Atlixcáyotl"], 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
  });
});

describe("the story", () => {
  test("the scenario's table", () => {
    const row = (part) => ["night", "dawn", "morning", "afternoon", "dusk"].map((phase) => I.sceneOf(ctx({ phase, part })));
    assert.deepEqual(row("day"), [["hill-empty"], ["climb"], ["flower-woman", "dance", "flyers"], ["dance", "flyers", "fruit"], ["going-down"]]);
    assert.deepEqual(row("lead"), [["hill-empty"], ["hill-empty"], ["pole-bare"], ["walk-up"], ["walk-up"]]);
  });
  test("the Flower Woman once, then dance and flyers in turn; the groups change over", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.planOf(ctx(), n)), ["flower-woman", "dance", "flyers", "dance", "flyers"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx({ phase: "afternoon" }), n)), ["dance", "flyers", "fruit", "dance"]);
    assert.equal(I.turnOf("dance", { dances: 0, ground: null }).group, "pink");
    assert.equal(I.turnOf("dance", { dances: 1, ground: "yg" }).group, "yg");
    assert.equal(I.turnOf("flyers", { dances: 1, ground: "yg" }).ground, "yg");
  });
});

describe("what is on the hilltop", () => {
  test("she sits with two attendants holding flowers; six dancers, four players", () => {
    const l = at("dance", 8000, {}, { turn: I.turnOf("dance", { dances: 0, ground: "pink" }) });
    assert.equal(of(l, "flower").length, 1);
    assert.equal(of(l, "attendant").length, 2);
    assert.equal(of(l, "dancer").length, 6);
    assert.equal(of(l, "band").length, 4);
    assert.ok(of(l, "dancer").every((d) => d.p.str === "fly"));
  });
  test("the walk up: streamers carried, a child given one, the band behind", () => {
    const seen = new Set();
    every("walk-up", { part: "lead", phase: "afternoon" }, {}, (l) => { for (const i of l) seen.add(i.k); }, 200);
    for (const k of ["dancer", "carrier", "band", "child", "town", "streamer"]) assert.ok(seen.has(k), k);
  });
  test("dawn: the girl has walked on before the others reach her", () => {
    for (const size of SIZES) every("climb", { phase: "dawn" }, size, (l, t) => { for (const g of of(l, "girl")) for (const c of of(l, "climber")) if (c.x < size.W && g.x > -12) assert.ok(c.x - g.x >= 11, `${size.W} ${t} ${g.x} ${c.x}`); }, 100);
  });
  test("the flyers: four on ropes and the leader on top, no person off the pole's reach", () => {
    const l = at("flyers", 20000);
    assert.equal(flying(l).length, 4);
    assert.equal(of(l, "rope").length, 4);
    assert.equal(of(l, "leader").length, 1);
    every("flyers", {}, {}, (list) => { for (const i of list) assert.ok(i.u <= 214, `${i.k} ${i.u}`); });
  });
  test("each rope runs from the turning frame to the flyer's ankles; the circle widens and sinks evenly", () => {
    let last = null;
    for (let t = 13000; t < 28500; t += 500) {
      const l = at("flyers", t), ropes = of(l, "rope");
      assert.equal(flying(l).length, 4);
      for (const f of flying(l)) {
        const r = ropes.find((q) => q.i === f.i);
        assert.ok(r && Math.abs(r.p.x2 - f.x) <= 1 && Math.abs(r.p.u2 - f.u) <= 1, `${t}`);
        assert.equal(f.behind, f.z < of(l, "pole")[0].z);
        assert.deepEqual([f.p.pose, f.p.a], ["fall", 180]); // head down
        assert.ok(!r.p.pts && r.on === "feet", "one straight line");
        assert.equal(r.z < of(l, "pole")[0].z, f.behind, "behind the pole where he is behind it");
      }
      const radius = flying(l)[0].r, height = flying(l).reduce((a, f) => a + f.u, 0) / 4;
      if (last) assert.ok(radius >= last[0] && last[1] - height >= 0 && last[1] - height < 6, `${t}`);
      last = [radius, height];
    }
    for (const size of SIZES) { const first = flying(at("flyers", size.mode === "band" ? 9100 : 13100, {}, size))[0].r, wide = flying(at("flyers", 28400, {}, size))[0].r; assert.ok(first < 12 && wide >= first * 1.7, `${first} ${wide}`); }
  });
  test("they sit on the frame's four sides, and lean back all together, little by little", () => {
    const sit = of(at("flyers", 10900), "flyer");
    assert.ok(sit.length === 4 && sit.every((f) => f.seated && f.p.pose === "sit"));
    assert.equal(new Set(sit.map((f) => f.x)).size, 4);
    let last = 0;
    for (let t = 11200; t < 13000; t += 100) {
      const f = of(at("flyers", t), "flyer"), deg = f.map((i) => i.leaning || 0);
      assert.ok(f.length === 4 && new Set(deg).size === 1 && deg[0] >= last && deg[0] - last <= 30, `${t} ${deg}`);
      last = deg[0];
    }
    assert.equal(last, 180);
  });
  test("from the last turn to the walking off, every frame: the rope runs to the feet of who hangs, to the waist of who is upright, and never by a head", () => {
    for (const [o, size] of [[{}, {}], [SKY.rain, {}], [SKY.wind, {}], ...SIZES.slice(1).map((z) => [{}, z])]) {
      const was = {}, RANK = { feet: 0, waist: 1, hand: 2, null: 3 }, upright = {};
      for (let t = end(o) - 4400; t < land(o) + 5000; t += 50) {
        const l = at("flyers", t, o, size), ropes = of(l, "rope"), men = of(l, "flyer"), say = `${size.W || ""} ${t}`;
        for (const f of men) {
          const q = ropes.find((i) => i.i === f.i), pose = f.p.pose;
          // arms and legs in every drawing: two hands and two feet
          const ink = inked(f), head = headOf(f);
          assert.ok(ink.filter((p) => p[2] === "s" && !head.includes(p)).length >= 2 && ink.filter((p) => p[2] === "k").length >= 2, `${say} ${pose}`);
          if (pose === "fall" || pose === "swing1") { assert.equal(q.on, "feet"); assert.ok(near([q.p.x2, q.p.u2], [f.x, f.u]) <= 1, say); }
          else {
            upright[f.i] = upright[f.i] || t;
            assert.ok(!q || q.on !== "feet", say);
            if (q && q.on === "waist") assert.ok(pose === "swing2" || pose === "swing3" ? near([q.p.x2, q.p.u2], [f.x, f.u]) === 0 : Math.abs(q.p.x2 - f.x) <= 2 && q.p.u2 - f.u >= 2 && q.p.u2 - f.u <= 3, `${say} the waist`);
            if (q && q.on === "hand") assert.ok(ink.some((p) => p[2] === "s" && near(p, [q.p.x2, q.p.u2]) <= 1), `${say} his hand`);
            if (q && ["stand", "untie"].includes(pose) && q.on) assert.ok(Math.min(...wayOf(q).map((p) => p[1])) < q.p.u2, `${say} slack`);
            if (f.walks) assert.ok(!q || q.on === null, `${say} walks off without it`);
          }
          const rank = q ? RANK[q.on] : 3;
          assert.ok(rank >= (was[f.i] || 0), `${say} never back`); was[f.i] = rank;
          // no rope, his own or another's, comes to a head or a neck
          for (const r of ropes) for (const p of wayOf(r)) assert.ok(head.every((h) => near(h, p) >= 1.5), `${say} rope ${r.i} at the head of ${f.i} (${pose})`);
        }
      }
      const times = Object.values(upright).sort((m, n) => m - n);
      assert.ok(times.length === 4 && times.every((v, i) => !i || v - times[i - 1] >= 500), "one after another");
      assert.ok(Object.values(was).every((v) => v === 3));
    }
  });
  test("each swings upright in three drawings, lands on his feet, stands, takes the rope off and walks off behind the chapel; the ropes are drawn up", () => {
    for (const [o, size] of [[{}, {}], [SKY.rain, {}], [{}, { W: 240 }], [{}, SIZES[3]], [{}, SIZES[4]], [SKY.rain, SIZES[4]]]) {
      const G = I.geomOf(view(o, size)), poses = {}, where = {}, ropes = {}; let gone = 0;
      for (let t = end(o) - 200; t < I.LEN.flyers; t += 100) {
        const l = at("flyers", t, o, size);
        for (const f of of(l, "flyer")) { const p = (poses[f.i] = poses[f.i] || []); if (p[p.length - 1] !== f.p.pose) p.push(f.p.pose); }
        for (const i of of(l, "flyer", "leader")) {
          const w = where[i.k + i.i]; where[i.k + i.i] = i;
          if (w) assert.ok(Math.hypot(w.x - i.x, w.u - i.u) <= (i.swings || w.swings ? 7 : 5), `${t} ${i.k} jumps`);
        }
        for (const r of of(l, "rope")) { if (r.on === null) { const v = r.u - r.p.u2; if (ropes[r.i]) assert.ok(v <= ropes[r.i] && ropes[r.i] - v < 12); ropes[r.i] = v; } gone = t; }
      }
      for (const p of Object.values(poses)) assert.deepEqual(p, ["fall", "swing1", "swing2", "swing3", "stand", "untie", "off", "stand"]);
      assert.ok(gone < land(o) + 4000, "the ropes are gone");
      // none fades or is gone in the open: the last place is behind the chapel (or past the edge)
      for (const i of Object.values(where)) if (G.band) assert.ok(i.x < 0); else assert.ok(Math.abs(i.x - G.chapel.x) < 8 && i.z < -G.chapel.u, `${i.k} ${i.x}`);
      assert.equal(of(at("flyers", I.LEN.flyers - 50, o, size), "flyer", "leader").length, 0);
    }
  });
  test("the fifth sits upright on top with flute and drum while the others come down and land", () => {
    for (let t = 10000; t < end({}) + 2100; t += 300) assert.equal(of(at("flyers", t), "leader")[0].p.pose, "play");
    const rows = I.tinyRows("play"), first = (re) => rows.findIndex((q) => re.test(q)), last = (re) => rows.length - 1 - [...rows].reverse().findIndex((q) => re.test(q));
    assert.ok(first(/h/) < first(/W/) && last(/k/) > last(/W/), "head on top, feet below");
    assert.ok(rows.some((q) => /LL/.test(q)) && rows.filter((q) => /1111/.test(q)).length === 2);
  });
  test("the flyers are about half as tall as a person and never stand beside one", () => {
    const tall = (rows) => rows.filter((r) => /[^.]/.test(r)).length, one = tall(I.personRows({ kind: "m" }));
    assert.ok(Math.abs(tall(I.tinyRows("stand")) / one - 0.5) < 0.1);
    for (const size of SIZES) for (let t = 0; t < I.LEN.flyers; t += 200) {
      const l = at("flyers", t, {}, size), folk = l.filter((i) => i.type === "person");
      for (const f of of(l, "flyer", "leader")) for (const p of folk) assert.ok(Math.abs(f.x - p.x) > 10 || f.u - p.u > 10, `${size.W} ${t} ${f.x},${f.u} ${p.k} ${p.x},${p.u}`);
    }
  });
  test("the fruit goes from hand to hand, and the girl gets a streamer", () => {
    const meet = at("fruit", 7000);
    const or = of(meet, "orange").filter((i) => i.p && i.held === "both");
    assert.equal(or.length, 3);
    assert.equal(of(at("fruit", 9500), "streamer")[0].held, "both");
    // the strip in her hair has the colour of the group that gives it
    for (const col of ["pink", "yg"]) for (const size of SIZES) {
      const o = { ...size, turn: I.turnOf("fruit", { dances: 1, ground: col }) };
      assert.equal(of(at("fruit", 9500, {}, o), "streamer")[0].p.c, col);
      assert.ok(of(at("fruit", 9500, {}, o), "dancer").every((d) => d.p.col === col));
      assert.equal(of(at("fruit", 11500, {}, o), "crowd").find((i) => i.who === "girl").p.streak, col);
      assert.equal(new Set(of(at("fruit", 7000, {}, o), "orange").map((i) => i.p.c)).size, 2, "oranges and apples");
    }
  });
  test("fruit: the strips brush her cheek; what is given stays in the hand, also in the next scenes; the dancers keep to the open ground", () => {
    for (const size of SIZES) {
      const o = { ...size, turn: I.turnOf("fruit", { dances: 1, ground: "pink" }) }, n = size.W === 187 || size.W > 160 && size.mode !== "band" ? 3 : 2, girl = (l) => of(l, "crowd").find((i) => i.who === "girl");
      for (let t = 6600; t < 8200; t += 100) { const l = at("fruit", t, {}, o), b = of(l, "brush")[0], g = girl(l); assert.ok(b.p.x2 - g.x >= 3 && b.p.x2 - g.x <= 6 && b.p.u2 - g.u >= 6 && b.p.u2 - g.u <= 11 && b.z > g.z && g.p.hv === "r", `${t}`); }
      let last = null;
      for (let t = 6400; t < I.LEN.fruit; t += 50) { last = at("fruit", t, {}, o); assert.equal(of(last, "orange").length, n, `${size.W} ${t}`); if (t >= 11000) assert.equal(girl(last).p.streak, "pink"); }
      const spot = (l) => of(l, "orange").map((i) => [i.to, i.x, i.u, i.p.c]);
      for (const name of ["dance", "flyers", "fruit"]) { const next = at(name, 0, {}, { ...o, gifts: { col: "pink" }, turn: I.turnOf(name, { dances: 1, ground: "pink" }) }); assert.equal(girl(next).p.streak, "pink"); if (name !== "fruit") assert.deepEqual(spot(next), spot(last)); else assert.equal(of(next, "orange").length, n); }
      for (let t = 0; t < I.LEN.fruit; t += 50) { const l = at("fruit", t, {}, o); for (const d of of(l, "dancer")) for (const c of of(l, "crowd")) assert.ok(Math.abs(d.x - c.x) >= 8 || d.u - c.u >= 17, `${size.W} ${t} ${d.x},${d.u} through ${c.who}`); }
    }
  });
  test("she speaks: small waves beside her own head, now to one side and now to the other, nothing on it", () => {
    const sides = new Set();
    for (let t = 4700; t < 10300; t += 100) { const l = at("flower-woman", t), f = of(l, "flower")[0], m = of(l, "speech")[0]; assert.ok(Math.abs(m.x - f.x) >= 8 && Math.abs(m.x - f.x) <= 10 && (m.x - f.x) * m.e > 0 && m.u > f.u + 8 && m.u < f.u + 17); sides.add(m.e); }
    assert.equal(sides.size, 2);
  });
  test("a turn is front, side, back, side, all at once; in the ring each turns too", () => {
    const faces = new Set();
    for (let t = 6400; t < 9400; t += 100) { const d = of(at("dance", t), "dancer").filter((i) => !i.waits); assert.equal(new Set(d.map((i) => i.p.v)).size, 1); faces.add(d[0].p.v); }
    assert.deepEqual([...faces].sort(), ["b", "f", "l", "r"]);
    for (let i = 0; i < 6; i++) { const seen = new Set(); for (let t = 13300; t < 17300; t += 100) seen.add(of(at("dance", t), "dancer").find((d) => d.i === i && !d.waits).p.v); assert.equal(seen.size, 4); }
  });
  test("nobody runs through anybody, everybody has ground underfoot, and nobody stands before the Flower Woman", () => {
    for (const o of Object.values(SKY)) for (const size of SIZES) for (const name of ["flower-woman", "dance", "flyers", "fruit"]) {
      const env = I.weatherOf(ctx(o)), more = { ...size, turn: I.turnOf(name, { dances: 0, ground: name === "dance" ? null : "pink" }, env.storm) }, G = I.geomOf(view(o, more));
      every(name, o, more, (l, t) => {
        const folk = l.filter((i) => i.type === "person"), move = of(folk, "dancer", "walker", "leader"), fw = of(folk, "flower")[0];
        for (const p of folk) assert.ok(p.u <= G.edge(p.x), `${name} ${t} ${p.k} in the air`);
        for (const a of move) {
          for (const b of move) if (a !== b) assert.ok(Math.abs(a.x - b.x) >= 7 || Math.abs(a.u - b.u) >= 4, `${name} ${size.W} ${t} ${a.x},${a.u} ${b.x},${b.u}`);
          if (fw.p.sit && -a.u > fw.z) assert.ok(Math.abs(a.x - fw.x) >= 9 || a.u + (a.p.str ? 25 : 17) <= fw.u + 8, `${name} ${size.W} ${t} before her`);
        }
      }, 300);
    }
  });
  test("the second group stands at the edge while the first dances, and comes on as it goes off", () => {
    const waits = of(at("dance", 17000), "dancer").filter((d) => d.waits);
    assert.ok(waits.length === 6 && waits.every((d) => d.col === "yg" && !d.walking && d.x > 187 * 0.68));
    const last = of(at("dance", I.LEN.dance - 50), "dancer");
    assert.ok(last.length === 6 && last.every((d) => d.col === "yg" && !d.walking));
  });
  test("who watches is seen from behind, and turns the head aside to talk", () => {
    const heads = new Set();
    for (const name of ["flower-woman", "dance", "flyers", "fruit"]) every(name, {}, { turn: I.turnOf(name, { dances: 0, ground: "pink" }) }, (l) => { for (const c of of(l, "crowd")) { assert.equal(c.p.v, "b"); heads.add(c.p.hv || "b"); } });
    assert.deepEqual([...heads].sort(), ["b", "l", "r"]);
  });
});

describe("weather", () => {
  test("rain: umbrellas on the slope, a canvas roof, wet white, slower down", () => {
    const l = at("flyers", 20000, { family: "rain", condition: "rainy" });
    assert.ok(of(l, "umbrella").length >= 7 && of(l, "roof").length === 1);
    assert.ok(flying(l).every((i) => i.p.wet));
    assert.equal(flying(at("flyers", 29500, { family: "rain", condition: "rainy" })).length, 4);
    assert.ok(flying(at("flyers", 29500)).length < 4 && of(at("flyers", 29500), "flyer").some((i) => i.landed), "in the dry the first one stands by then");
    assert.ok(flying(at("flyers", 31000)).length === 0 && flying(at("flyers", 31000, { family: "rain", condition: "rainy" })).length > 0);
  });
  test("storm: nobody on or by the pole from the first moment, all under the canvas; four walk round the leader with rope ends", () => {
    for (const size of SIZES) for (const name of ["flower-woman", "dance", "flyers", "fruit"]) every(name, SKY.storm, { ...size, turn: I.turnOf(name, { dances: 0, ground: "pink" }, true) }, (l, t) => {
      const roof = of(l, "roof")[0], W = size.W;
      assert.equal(l.filter((i) => i.type === "flyer").length, 0);
      for (const p of l.filter((i) => i.type === "person")) {
        assert.ok(p.u + 17 < roof.u && p.u >= roof.u - roof.p.h, p.k);
      }
      assert.ok(roof.x <= 2 && roof.x + roof.p.w >= W - 2, "the canvas reaches from edge to edge");
      const coil = of(l, "coil")[0];
      if (name === "flower-woman" && t > 4300 && t < 10600) for (const p of of(l, "flower", "attendant")) assert.ok(Math.abs(p.x - coil.x) > 8 || Math.abs(p.u - coil.u) > 6, `nobody stands on the ropes ${W} ${t}`);
      if (name !== "flyers") return;
      if (t > 3500 && t < 38000) assert.equal(of(l, "walker").length, 4);
      else for (const w of of(l, "walker")) if (!of(at(name, t - 100, SKY.storm, size), "walker").some((i) => i.i === w.i)) assert.ok(t < 300 || w.x > W, "in over the edge");
      if (t < 4500 || t > 37500) return;
      const four = of(l, "walker"), leader = of(l, "leader")[0];
      assert.equal(leader.p.arms, "flute");
      assert.ok(four.every((w) => w.x > roof.x + 8 && w.x < roof.x + roof.p.w - 8), `${W} ${t}`);
      // each rope sags from a walker's own hand to the coil in the middle
      const ends = of(l, "ropeend");
      assert.ok(ends.length === 4 && ends.every((r) => r.p.sag > 0 && r.hand && Math.abs(r.p.x2 - four.find((w) => w.i === r.i).x) <= 9));
    }, 700);
  });
  test("storm: the ring keeps its distances, nobody is hidden behind the leader or walks over the front row, no rope before a face", () => {
    for (const size of SIZES) for (let t = 0; t < I.LEN.flyers; t += 100) {
      const l = at("flyers", t, SKY.storm, size), L = of(l, "leader")[0], four = of(l, "walker"), say = `${size.W} ${t}`;
      for (const w of four) for (const c of of(l, "crowd")) assert.ok(Math.abs(w.x - c.x) >= 10 || w.u - c.u >= 18, `${say} over ${c.who}`);
      if (t < 4400 || t > 37900) continue;
      for (const w of four) {
        if (Math.abs(w.x - L.x) < 9) assert.ok(Math.abs(w.u - L.u) >= 9, `${say} seen over him, or below his face`);
        for (const v of four) if (v !== w) assert.ok(Math.hypot(v.x - w.x, v.u - w.u) >= 15, `${say} apart`);
      }
      for (const r of of(l, "ropeend")) for (let k = 0; k <= 1; k += 0.02) {
        const x = r.x + (r.p.x2 - r.x) * k, u = r.u + (r.p.u2 - r.u) * k - 12 * k * (1 - k);
        if (r.z > L.z) assert.ok(Math.abs(x - L.x) > 5 || u < L.u + 8, `${say} before the leader's neck`);
      }
    }
  });
  test("fog hides the pole's top in every scene from its first moment, never the chapel or a person", () => {
    for (const name of Object.keys(I.LEN)) for (const size of SIZES.slice(0, 4)) {
      const S = view(SKY.fog, size), { list, G } = I.compose(name, S, 0), fog = list.find((i) => i.k === "fog");
      assert.ok(fog && fog.p.gone < G.top - 15 && fog.p.clear >= G.chapel.u + 36, name);
      assert.ok(list.every((i) => i.type !== "person" || i.u + 20 < fog.p.clear));
    }
    const sip = (t, k) => of(at("flyers", t, SKY.fog), k);
    assert.ok(sip(10000, "note").length && !sip(10000, "flyer").some((i) => i.hanging), "the flute is heard first");
  });
  test("wet paper stays dark when it lifts; the cup stays under the chin", () => {
    for (const str of ["rest", "half", "fly"]) for (const v of ["f", "l", "b", "r"]) for (const col of ["pink", "yg"]) {
      const rows = I.streamRows({ kind: "w", v, str, col, wet: true, dir: 1 }).join("");
      assert.ok(!/[FfpYEg]/.test(rows) && /[PjJVXz]/.test(rows));
      assert.ok(/[FfpYEg]/.test(I.streamRows({ kind: "w", v, str, col, dir: 1 }).join("")));
    }
    for (const v of ["l", "r"]) { const p = { kind: "w", v, arms: "drink" }, T = I.headTopRow(p), rows = I.personRows(p); assert.ok(rows.slice(0, T + 4).every((r) => !/[tv]/.test(r)) && rows.slice(T + 4).some((r) => /t/.test(r))); }
    const drinks = new Set(); every("flyers", SKY.hot, {}, (l) => { for (const d of of(l, "dancer")) if (d.p.arms === "drink") { drinks.add(d.i); assert.ok(Math.abs(d.x - of(l, "jar")[0].x) <= 10); } });
    assert.equal(drinks.size, 2);
  });
  test("cold: a shawl on everybody and a breath beside the mouth; heat: a jar", () => {
    const cold = at("dance", 8000, { temperature: 3, band: "cold" });
    assert.ok(of(cold, "crowd", "dancer", "band", "flower", "attendant").every((i) => i.p.shawl && !i.p.drape));
    assert.ok(of(at("dance", 300, { temperature: 3, band: "cold" }), "breath").length);
    every("dance", SKY.snow, {}, (l) => { for (const b of of(l, "breath")) { const from = l.filter((i) => i.type === "person" && i.k === b.of && (b.x - i.x) * b.side > 4 && Math.abs(b.x - i.x) < 13); assert.ok(from.some((i) => (i.p.hv || i.p.v) !== "b"), "beside a mouth"); } });
    assert.equal(of(at("flyers", 2000, { temperature: 31, band: "hot" }), "jar").length, 1);
  });
});

describe("where there is less room", () => {
  test("what is drawn on a card (every scene and weather, four widths) is what it was before the phone row's way in was changed", () => {
    // a wanted change of the cards' scenes: put the new values here
    const KNOWN = { 115: "f69955545156c4fa", 165: "472b54070703dd19", 187: "ea85509e0308f6a7", 240: "0b92e575a54927e7" };
    const round = (k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 + 0 : v), got = {};
    for (const size of SIZES.slice(0, 4)) {
      const h = createHash("sha256");
      for (const name of Object.keys(I.LEN)) for (const o of Object.values(SKY)) { const env = I.weatherOf(ctx(o)), more = { ...size, turn: I.turnOf(name, { dances: 1, ground: "pink" }, env.storm) }; every(name, o, more, (l) => h.update(JSON.stringify(l, round)), 250); }
      got[size.W] = h.digest("hex").slice(0, 16);
    }
    assert.deepEqual(got, KNOWN);
  });
  test("a card too narrow for the hilltop plays along the bottom; there is never a pole without its hill, and the phone row has people, fruit and ground", () => {
    for (let W = 40; W < 300; W++) assert.ok(I.layoutOf(W) === (W < 100 ? "band" : W < 165 ? "mid" : "full"));
    for (const size of SIZES.slice(0, 4)) for (const name of Object.keys(I.LEN)) {
      const { list, G } = I.compose(name, view({}, size), 1000), pole = of(list, "pole")[0], chapel = of(list, "chapel")[0];
      assert.ok(pole.u <= G.edge(pole.x) && pole.u > 60 && pole.p.frame && pole.u + pole.p.h <= 214 - 15, "foot on the far edge, seen whole");
      assert.ok(chapel.u < G.edge(chapel.x) && chapel.x + 16 <= size.W + 1, "the chapel on the hilltop");
    }
    const row = SIZES[4], band = I.compose("flyers", view({}, row), 20000).list;
    assert.equal(of(band, "pole").length, 0);
    assert.equal(flying(band).length, 4);
    assert.ok(band.every((i) => (i.type === "rope" ? i.u >= 104 && i.p.u2 < 104 : i.u <= 104)), "inside the band, the ropes from above its edge");
    // never cut: nothing is seen where they come in, the ropes go up past the last row, and they are gone once all have landed
    const veil = of(band, "veil")[0].p;
    assert.ok(veil.rope[0] === 104 && veil.rope[1] <= 84 && veil.man[0] <= veil.rope[0] - 18 && veil.man[0] - veil.man[1] >= 10, "the ropes are seen higher up than the men");
    const first = {};
    for (let t = 0; t < I.LEN.flyers; t += 50) for (const f of of(at("flyers", t, {}, row), "flyer", "rope")) { assert.equal(f.op, 1); if (f.k === "flyer") first[f.i] = first[f.i] || f; else assert.ok(f.u >= 104, `${t}`); }
    assert.ok(Object.values(first).length === 4 && Object.values(first).every((f) => f.u >= veil.man[0]), "out of sight when they begin");
    for (let t = 9000; t < 28500; t += 50) { const l = at("flyers", t, {}, row); for (const f of flying(l)) { const r = of(l, "rope").find((q) => q.i === f.i); assert.ok(r && (f.u >= (veil.man[0] + veil.man[1]) / 2 || r.p.u1 - r.p.u2 >= 20 && f.u + 9 <= (veil.rope[0] + veil.rope[1]) / 2), `${t}: a body's length of clear rope over who is half seen`); } }
    // something moves in the row at least every five seconds, in every scene
    for (const name of Object.keys(I.LEN)) for (const o of [{}, SKY.fog, SKY.storm]) {
      let was = "", since = 0;
      for (let t = 0; t < I.LEN[name]; t += 50) {
        const now = JSON.stringify(at(name, t, o, { ...row, turn: I.turnOf(name, { dances: 1, ground: "yg" }, o.family === "storm") }).filter((i) => i.u < 78).map((i) => [i.k, i.x, i.u, i.type, i.p]));
        if (now !== was) { was = now; since = t; }
        assert.ok(t - since <= 5000, `${name} ${t}`);
      }
    }
    // the climb, told by the heads: they go back one after another
    const ups = [1000, 2000, 3000, 4000, 5000, 6000, 7100].map((t) => at("flyers", t, {}, row).filter((i) => i.p.head === "up").length);
    assert.ok(ups.every((v, i) => !i || v > ups[i - 1]), ups.join());
    assert.equal(of(at("fruit", 7000, {}, { ...row, turn: I.turnOf("fruit", { dances: 1, ground: "yg" }) }), "orange").length, 2);
  });
});

describe("the headdress", () => {
  const face = (p) => { const T = I.headTopRow(p); return I.streamRows(p).slice(T, T + 6).map((r) => r.slice(18, 27)).join(""); };
  const ink = (p) => { const r = []; I.streamRows(p).forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") r.push([x - 22, y - I.headTopRow(p)]); })); return r; };
  test("rises a head above the hair, falls behind to the waist, leaves face and forehead free", () => {
    for (const wet of [false, true]) {
      for (const v of ["f", "l", "b", "r"]) assert.ok(Math.min(...ink({ kind: "w", v, str: "rest", col: "pink", wet }).map((q) => q[1])) <= -5, v);
      for (const str of ["rest", "half", "fly"]) assert.ok(!/[^.]/.test(face({ kind: "w", v: "f", str, col: "pink", wet, dir: 1 }).slice(0, 9 * 4)), `${str} ${wet}`);
      for (const v of ["l", "b", "r"]) assert.ok(Math.max(...ink({ kind: "w", v, str: "rest", col: "pink", wet }).map((q) => q[1])) >= 11, "to the waist");
      assert.ok(ink({ kind: "w", v: "l", str: "rest", col: "pink", wet }).every(([x, y]) => y < 0 || x > 1) && ink({ kind: "w", v: "r", str: "rest", col: "pink", wet }).every(([x, y]) => y < 0 || x < -1), "behind the back");
    }
  });
  test("in a turn the whole bunch is out to one side, slanting, its strips apart", () => {
    for (const dir of [-1, 1]) {
      const q = ink({ kind: "w", v: "f", str: "fly", col: "pink", dir });
      assert.ok(Math.max(...q.map(([x]) => x * dir)) >= 13 && Math.min(...q.map(([x]) => x * dir)) >= -4);
      const tips = q.filter(([x]) => x * dir > 9).map((a) => a[1]);
      assert.ok(Math.max(...tips) - Math.min(...tips) >= 10, "a slant, not a level brim");
      const col = new Set(q.filter(([x]) => x === 11 * dir).map((a) => a[1])), ys = [...col];
      assert.ok(Math.max(...ys) - Math.min(...ys) + 1 > col.size + 2, "air between the strips");
    }
  });
});

describe("the sprites", () => {
  test("every arm ends in a skin-coloured hand", () => {
    const skin = /[sS]/;
    for (const arms of ["down", "lap", "hips", "out", "wave", "cushion", "flowers", "sheaf", "cup", "trumpet", "clarinet", "drum"]) {
      const rows = I.personRows({ kind: "w", c: "W", c2: "W", skin: "s", col: "pink", arms });
      assert.ok(rows.slice(I.headTopRow({ kind: "w", arms }) + 7).some((r) => skin.test(r)), arms);
    }
  });
});
