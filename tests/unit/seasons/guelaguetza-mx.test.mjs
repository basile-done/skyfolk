// Guelaguetza: the first Monday after 16 July, which sequence plays when, what
// each moment shows, the weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "guelaguetza-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 22, phase: "morning", rising: true, ...o });
const view = (o = {}, more = {}) => ({ W: 187, mode: "full", env: I.weatherOf(ctx(o)), marks: {}, gifts: 0, group: "city", next: "giving", band: 0, bandWas: 0, ...more });
// the n-th sequence of a part of the day as the card plays it
const turn = (o, n, more = {}) => {
  const c = ctx(o), q = I.turnOf(c, n), am = c.phase === "morning";
  return { name: q.name, S: view(o, { ...q, marks: { flowers: q.flowers, feather: !am || n > 3, hat: c.phase === "afternoon" && n > 0 }, ...more }) };
};
const at = (name, t, o, more) => I.compose(name, view(o, more), t).list;
const of = (list, k) => list.filter((i) => i.k === k);
const gifts = (list) => list.filter((i) => i.k.startsWith("gift") && i.air);

describe("on the calendar", () => {
  test("the first Monday after 16 July, 2027 to 2031", () => {
    for (const [y, d] of [[2027, 19], [2028, 17], [2029, 23], [2030, 22], [2031, 21]]) {
      assert.deepEqual(beat(y, 7, d), [ID, "day", 0]);
      assert.equal(beat(y, 7, d - 1), null);
      assert.equal(beat(y, 7, d + 1), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures, S.aka, S.version || 1], ["Guelaguetza", "0.3.7", ["Oaxaca"], ["mexico"], ["Lunes del Cerro"], 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scenario's table", () => {
    const row = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]].map(([phase, rising]) => I.sceneOf(ctx({ phase, rising })));
    assert.deepEqual(row, [["hill-dark"], ["climb"], ["opening", "baskets", "giving", "crests", "line"], ["giving", "delegation", "crests", "line"], ["going-down"], ["stage-empty"]]);
  });
  test("in the morning the opening and the baskets once, then giving, crests and line in turn", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7].map((n) => I.planOf(ctx(), n)), ["opening", "baskets", "giving", "crests", "line", "giving", "crests", "line"]);
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.planOf(ctx({ phase: "afternoon" }), n)), ["giving", "delegation", "crests", "line", "giving"]);
  });
  test("the city women: six, each a colour, a flower basket and one hand up", () => {
    const d = of(at("baskets", 8000), "city");
    assert.equal(d.length, 6);
    assert.equal(new Set(d.map((i) => i.sp[1].c)).size, 6);
    assert.ok(d.every((i) => i.sp[1].basket && i.sp[1].arms === "one"));
  });
  test("five feather dancers, eight in a line with empty hands, three couples with hats in hand", () => {
    assert.equal(of(at("crests", 6000), "crest").length, 5);
    const line = of(at("line", 6000), "line");
    assert.equal(line.length, 8);
    assert.equal(new Set(line.map((i) => i.sp[1].c)).size, 8);
    assert.ok(line.every((i) => i.sp[1].arms === "down" && !i.sp[1].basket));
    const couples = of(at("delegation", 6000), "deleg");
    assert.equal(couples.length, 6);
    assert.equal(couples.filter((i) => i.sp[1].arms === "hat").length, 3);
  });
  test("the crest dancers bow to the floor, then two of them hand bread down", () => {
    const bow = of(at("crests", 13300), "crest");
    assert.ok(bow.every((i) => i.sp[1].down));
    const rows = I.crestRows({ down: true, tilt: 3 }), last = rows.findLastIndex((r) => /[1-8]/.test(r));
    assert.ok(last >= 29, "the feathers reach the floor");
    const held = [...new Set(Array.from({ length: 40 }, (_, k) => at("crests", 14600 + k * 100)).flatMap((l) => of(l, "down").map((i) => i.held)))];
    for (const who of ["giver", "both", "stranger", "w1"]) assert.ok(held.includes(who), who);
  });
  test("the line comes on and wheels without a gap", () => {
    for (const t of [500, 1500, 2500, 3500, 6000, 9000, 11000, 15000]) {
      const x = of(at("line", t), "line");
      for (let i = 1; i < x.length; i++) assert.ok(Math.hypot(x[i].x - x[i - 1].x, x[i].y - x[i - 1].y) <= 9.5, `${t}`);
    }
  });
  test("a second delegation in other colours", () => {
    const skirts = (q) => of(I.compose(q.name, q.S, 9000).list, "deleg").filter((i) => i.sp[1].kind === "w").map((i) => i.sp[1].c);
    const a = skirts(turn({ phase: "afternoon" }, 0)), b = skirts(turn({ phase: "afternoon" }, 1)), c = skirts(turn({ phase: "afternoon" }, 5));
    assert.ok(a.length === 3 && b.length === 3 && !a.some((x) => b.includes(x)));
    assert.deepEqual(c, a);
  });
  test("the bands change by walking off and on", () => {
    const q = turn({}, 3), both = of(I.compose("crests", q.S, 1500).list, "band");
    assert.deepEqual([...new Set(both.map((b) => b.no))].sort(), [0, 1]);
    assert.ok(both.every((b) => b.moving));
    assert.deepEqual([...new Set(of(I.compose("crests", q.S, 6000).list, "band").map((b) => b.no))], [1]);
  });
  test("flower heads: fallen in the morning's first giving, in the afternoon from the start", () => {
    const n = (o, k, t) => { const q = turn(o, k); return of(I.compose(q.name, q.S, t).list, "fallen").length; };
    assert.deepEqual([n({}, 1, 5000), n({}, 2, 0), n({}, 2, 9000), n({}, 3, 0), n({ phase: "afternoon" }, 0, 0)], [0, 0, 4, 4, 4]);
  });
  test("giving: bread, bananas and chocolate in the air, the girl's loaf, the basket for the old man", () => {
    const air = gifts(at("giving", 6900));
    for (const g of ["loaf", "banana", "choc"]) assert.ok(air.some((i) => i.gift === g), g);
    const held = at("giving", 10200);
    assert.ok(held.some((i) => i.k === "lap" && i.thing === "loaf" && i.held === "girl"));
    assert.ok(held.some((i) => i.k === "bro" && i.thing === "banana"));
    assert.ok(held.some((i) => i.k === "shawl") && held.some((i) => i.k === "hatUp"));
    assert.ok(at("giving", 15500).some((i) => i.k === "obasket"));
    assert.ok(at("giving", 16500).some((i) => i.k === "oldhat"));
    assert.equal(of(at("giving", 17000), "halfG").length + of(at("giving", 17000), "halfS").length, 2);
  });
  test("the record turns the girl's lap: loaf, banana, chocolate", () => {
    assert.deepEqual([0, 1, 2].map((g) => at("giving", 10200, {}, { gifts: g }).find((i) => i.k === "lap").thing), ["loaf", "hand", "choc"]);
  });
  test("the young woman raises an arm, then sits at the side", () => {
    const p = (t) => of(at("opening", t), "presiding")[0];
    assert.equal(p(5000).arms, "greet");
    assert.ok(p(11500).x < 40);
  });
  test("rain: umbrellas turned upside down; storm: a roof and no gift in the air", () => {
    assert.ok(of(at("giving", 7000, { family: "rain", condition: "rainy" }), "umbrella").some((u) => u.turned));
    const storm = { family: "storm", condition: "lightning-rainy" };
    for (const t of [6000, 7000, 9000]) assert.equal(gifts(at("giving", t, storm)).length, 0);
    assert.ok(at("giving", 7000, storm).some((i) => i.k === "roof") && at("giving", 7500, storm).some((i) => i.gift && i.hand));
    // nothing slides by itself: a raised hand is at every gift, all the way
    for (const [W, mode] of [[187, "full"], [115, "mid"], [195, "band"], [90, "fam"]]) for (let t = 6700; t < 12200; t += 110) {
      const l = at("giving", t, storm, { W, mode }), hands = of(l, "spec").concat(of(l, "bearer")).flatMap((p) => [p.sp[1].L, p.sp[1].R].filter((h) => h && h.y != null).map((h) => [p.x + h.x, p.y + h.y]));
      for (const g of l.filter((i) => i.hand)) assert.ok(hands.some(([x, y]) => Math.hypot(x - g.x, y - g.y) < 7), `${mode} ${t} ${g.k}`);
    }
  });
  test("wind: a hat leaves a head, is caught and goes back from hand to hand", () => {
    const c = { W: 187, mode: "full" }, env = { ...I.weatherOf(ctx()), wind: true, warm: false }, l = (t) => at("baskets", t, {}, { ...c, env });
    const hats = (t) => of(l(t), "spec").filter((p) => p.sp[1].hat).length, all = hats(0);
    assert.ok(of(l(2600), "blown")[0].air && hats(2600) === all - 1);
    const hands = Array.from({ length: 40 }, (_, k) => of(l(3800 + k * 100), "blown")[0]).filter((h) => h && h.hand).map((h) => h.hand);
    assert.deepEqual([...new Set(hands)], ["w1", "brother", "stranger", "girl", "gran", "oldman"]);
    assert.equal(hats(9000), all);
  });
  test("heat: sunshades, fans, water, and the feather dancers in the shade", () => {
    const l = at("crests", 21000, { temperature: 29 });
    for (const k of ["sunshade", "fan", "resting", "roof"]) assert.ok(l.some((i) => i.k === k), k);
    // the water goes round during the dance, the seller's head over the front
    // row and in front of every sunshade, and he is gone when bread is handed down
    for (let t = 2200; t < 9800; t += 400) { const q = at("crests", t, { temperature: 29 }), w = of(q, "water")[0]; assert.ok(w && of(q, "tray").length === 1 && w.y - w.sp[1].stand - 20 + 8 <= 54, `${t}`); assert.ok(of(q, "sunshade").every((s) => s.z < w.z)); }
    for (let t = 10800; t < 26000; t += 400) assert.equal(of(at("crests", t, { temperature: 29 }), "water").length, 0);
    assert.ok(of(l, "crest").every((i) => i.sitting));
    assert.ok(of(l, "sunshade").length > of(at("crests", 9000), "sunshade").length && of(at("crests", 9000), "sunshade").length >= 2);
    const steps = new Set(Array.from({ length: 30 }, (_, k) => of(at("crests", 17000 + k * 110, { temperature: 29 }), "resting").map((i) => i.step)).flat());
    assert.deepEqual([...steps].sort(), [1, 2, 3]);
    const x = (t) => of(at("baskets", t, { temperature: 29 }), "water")[0].x; assert.ok(x(4000) > x(6000) && x(6000) > x(9000));
  });
  test("snow and frost: blankets, shawls, breath; snow is swept", () => {
    const l = at("giving", 1000, { family: "snow", condition: "snowy", temperature: -3 });
    assert.ok(of(l, "spec").every((i) => i.sp[1].blanket));
    assert.ok(l.some((i) => i.k === "breath"));
    assert.ok(at("baskets", 1500, { family: "snow", temperature: -3 }).some((i) => i.k === "sweeper"));
  });
  test("narrow cards", () => {
    assert.equal(I.layoutOf(200), "full");
    assert.equal(I.layoutOf(115), "mid");
    assert.equal(I.layoutOf(90), "fam");
    assert.equal(of(at("baskets", 8000, {}, { W: 115, mode: "mid" }), "city").length, 4);
    const band = at("giving", 7000, {}, { W: 195, mode: "band" });
    assert.equal(of(band, "city").length, 6);
    assert.equal(of(band, "spec").length, 9);
    assert.equal(of(at("giving", 7000, {}, { W: 90, mode: "fam" }), "spec").length, 3);
  });
  test("the night: a sweeper, then a dog by the hat", () => {
    assert.ok(at("hill-dark", 4000).some((i) => i.k === "sweeper"));
    const dog = of(at("stage-empty", 7000), "dog")[0];
    assert.equal(dog.sp[1].f, 2);
  });
});

describe("from one scene into the next", () => {
  const still = (r) => r.list.filter((i) => !["note", "breath", "roof", "rearRoof"].includes(i.k) && i.x > -14).map((i) => `${i.k}${i.who || ""}${i.i == null ? "" : i.i} ${i.k === "band" ? "" : `${i.x},${i.y} ${JSON.stringify(i.sp, (_, v) => (!v || (_ === "look") ? undefined : v))}`}`).sort();
  for (const [W, mode] of [[187, "full"], [115, "mid"], [195, "band"], [90, "fam"], [300, "full"]]) test(`whoever stays is in the last and the first picture (${mode}, ${W})`, () => {
    for (const phase of ["morning", "afternoon"]) for (const w of [{}, { temperature: 29 }, { family: "rain" }, { family: "storm" }, { family: "snow", temperature: -3 }]) for (let n = 0; n < 6; n++) {
      const a = turn({ phase, ...w }, n, { W, mode }), b = turn({ phase, ...w }, n + 1, { W, mode });
      if (mode !== "full" || w.family === "storm") a.S.marks.hat = b.S.marks.hat = a.S.hatFalls = false;
      assert.deepEqual(still(I.compose(a.name, a.S, I.lenOf(a.name, a.S.env) - 1)), still(I.compose(b.name, b.S, 0)), `${phase} ${n} ${JSON.stringify(w)}`);
    }
  });
  test("the dog by the hat gets up from where it lay", () => {
    const q = turn({ phase: "night", rising: false }, 1), dog = (o, t) => of(I.compose("stage-empty", o, t).list, "dog")[0];
    const a = dog(turn({ phase: "night", rising: false }, 0).S, 7999), b = dog(q.S, 0), c = dog(q.S, 7999);
    assert.deepEqual([a.x, a.y, a.pose], [b.x, b.y, b.pose]); assert.deepEqual([c.x, c.y, c.pose], [b.x, b.y, b.pose]);
  });
  test("on the path everybody comes in at one edge and is out at the other", () => {
    for (const [name, W] of [["climb", 187], ["climb", 90], ["going-down", 187], ["going-down", 90], ["climb", 300]]) for (const t of [0, I.LEN[name] - 1])
      assert.ok(at(name, t, {}, { W, mode: I.layoutOf(W) }).filter((i) => ["family", "x1", "x2"].includes(i.k)).every((i) => i.x <= -13 || i.x >= W + 13), `${name} ${W} ${t}`);
  });
  test("the brother eats his roll, which gets smaller", () => {
    const rolls = Array.from({ length: 120 }, (_, k) => at("climb", k * 115).find((i) => i.k === "roll")).filter(Boolean);
    assert.deepEqual([...new Set(rolls.map((i) => i.thing))], ["roll", "roll2", "roll3"]);
    assert.ok(rolls.some((i) => i.mouth));
  });
  test("notes come from the wind instruments, and the young woman is on every stage", () => {
    for (const [W, mode] of [[187, "full"], [115, "mid"], [195, "band"]]) {
      const l = at("opening", 5000, {}, { W, mode }), horns = of(l, "band").filter((b) => b.horn !== "drum");
      assert.ok(of(l, "note").length && of(l, "note").every((m) => horns.some((b) => Math.abs(b.x + 6 - m.x) < 10 && m.y < b.y)), mode);
      assert.equal(of(l, "presiding").length, 1);
    }
  });
  test("under the canopy hats and tuba stay below its edge", () => {
    const l = at("giving", 3000, { family: "rain" }), roof = of(l, "roof")[0];
    assert.ok(of(l, "band").every((b) => b.y - 18 > roof.y + 4));
  });
});

const WEATHERS = { clear: {}, hot: { temperature: 30 }, rain: { family: "rain" }, storm: { family: "storm" }, snow: { family: "snow", temperature: -3 }, frost: { temperature: 3 }, fog: { family: "fog" }, wind: { wind: true } };
const SIZES = [[150, "full"], [187, "full"], [300, "full"], [115, "mid"], [160, "band"], [195, "band"], [90, "fam"]];
// a scene in a weather and at a width; turn() and the wind of a show's own
const stage = (phase, n, wx, W, mode) => {
  const o = WEATHERS[wx], q = turn({ phase, ...o }, n, { W, mode, gifts: n % 3 });
  if (o.wind) q.S.env = { ...q.S.env, wind: true, warm: false };
  return q;
};
// the scenes in which something is given: by women, by the close line, by the
// couples, and after the feather dance and the couples' dance
const GIFTS = [["morning", 2], ["morning", 5], ["afternoon", 0], ["afternoon", 4], ["morning", 3], ["afternoon", 1]];
// eyes and mouth of whoever looks at us, and the cells a thing covers
const face = (i) => {
  const [type, p] = i.sp;
  if (type === "spec") { if (!p.front) return null; const ht = i.y - (p.kid ? 17 : 20) - (p.stand || 0), w = p.kid ? 2 : 3; return [i.x - w, ht + 3, i.x + w, ht + 6]; }
  if (!["small", "kid", "band", "crest"].includes(type) || p.down || p.bow || p.view === "b") return null;
  const t = i.y - 13 + (p.crouch || 0), l = p.face === "l" ? -1 : p.face === "r" ? 1 : 0;
  return [i.x - 1 + l, t + 2, i.x + 1 + l, t + 3];
};
const cells = (i) => {
  const [type, p] = i.sp, X = Math.round(i.x), Y = Math.round(i.y), res = [];
  if (type === "thing") { const f = I.GG_ART[p].frames[0], x0 = X - Math.floor(f[0].length / 2), y0 = Y - Math.floor(f.length / 2); f.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") res.push([x0 + x, y0 + y]); })); }
  if (type === "umbrella") { for (let x = -6; x <= 6; x++) for (let y = -14; y <= -11; y++) res.push([X + x, Y + y]); for (let y = -10; y <= (p.pole || 0); y++) res.push([X, Y + y]); }
  if (type === "puff") for (let x = -2; x <= 2; x++) for (let y = -1; y <= 1; y++) res.push([X + x, Y + y]);
  return res;
};

describe("seen from the stands", () => {
  for (const [W, mode] of SIZES) test(`no thing passes over a face while gifts are given (${mode}, ${W})`, () => {
    for (const wx of Object.keys(WEATHERS)) for (const [phase, n] of GIFTS) {
      const q = stage(phase, n, wx, W, mode);
      for (let t = 0; t < I.lenOf(q.name, q.S.env); t += 220) {
        const l = I.compose(q.name, q.S, t).list, faces = l.map((i) => [i, face(i)]).filter((f) => f[1]);
        for (const i of l) for (const [x, y] of cells(i)) { const o = faces.find(([who, f]) => who !== i && i.z >= who.z && x >= f[0] && x <= f[2] && y >= f[1] && y <= f[3]); assert.ok(!o, `${wx} ${phase} ${n} ${t}: ${i.k} over ${o && (o[0].who || o[0].k)}`); }
      }
    }
  });
  test("the feather dancers' two lines face each other, turn, and open to us again", () => {
    for (const [W, mode] of SIZES) for (const temperature of [22, 30]) {
      const run = []; let best = 0, now = 0;
      for (let t = 3700; t < 12500; t += 100) {
        const d = of(at("crests", t, { temperature }, { W, mode, group: "crest" }), "crest").filter((i) => !i.sp[1].down), side = d.every((i) => i.sp[1].view === "s");
        if (!d.length) continue;
        // everybody on the left looks right, everybody on the right looks left
        const r = d.filter((i) => i.sp[1].face === "r").map((i) => i.x), l = d.filter((i) => i.sp[1].face === "l").map((i) => i.x);
        now = side && r.length && l.length && Math.max(...r) < Math.min(...l) ? now + 100 : 0; best = Math.max(best, now);
        run.push(...d.map((i) => i.sp[1].view));
      }
      assert.ok(best >= 1000, `${mode} ${temperature}: ${best} ms`);
      assert.deepEqual([...new Set(run)].sort(), ["b", "f", "q", "s"]);
      assert.ok(run.filter((v) => v === "f").length > run.length / 5, "and the wheels are seen from the front");
    }
    const wide = (view) => { const rows = I.crestRows({ view, face: "r" }).slice(0, 14).filter((r) => /[1-8]/.test(r)); return Math.max(...rows.map((r) => r.search(/[1-8][^1-8]*$/) - r.search(/[1-8]/))); };
    assert.ok(wide("s") < wide("q") && wide("q") < wide("f"));
    assert.deepEqual(I.crestRows({ view: "s", face: "l" }).map((r) => r.replace(/\./g, "").length), I.crestRows({ view: "s", face: "r" }).map((r) => r.replace(/\./g, "").length));
  });
  test("a sunshade has a pole in a hand or in the ground, and stands on nobody's head", () => {
    for (const [W, mode] of SIZES) for (const wx of ["clear", "hot"]) for (const [phase, n] of [...GIFTS, ["morning", 1]]) {
      const q = stage(phase, n, wx, W, mode); let was = null; // (w2 walks past hers with the shawl)
      for (let t = 0; t < I.lenOf(q.name, q.S.env); t += 440) {
        const l = I.compose(q.name, q.S, t).list, people = of(l, "spec"), up = of(l, "sunshade");
        assert.ok(up.length >= (mode === "fam" || (mode === "mid" && wx === "clear") ? 1 : 2));
        const still = people.filter((p) => p.row && (p.who !== "w2" || was === p.x)); was = (people.find((p) => p.who === "w2") || {}).x;
        for (const u of up) {
          const own = people.find((p) => p.who === u.who), e = `${mode} ${W} ${wx} ${t} ${u.who}`;
          if (u.in === "ground") assert.ok(u.y + u.sp[1].pole >= 76, e);
          else assert.ok([own.sp[1].L, own.sp[1].R].some((h) => h && h.y != null && Math.hypot(own.x + h.x - u.x, own.y + h.y - u.y) <= 1.5), e);
          for (const p of still) assert.ok(Math.abs(p.x - u.x) >= 6, `${e} over ${p.who}`);
        }
      }
    }
  });
  test("storm: the stands' roof hides what is behind it, and no gift or hand goes through it", () => {
    for (const [W, mode] of SIZES) for (const [phase, n] of GIFTS) {
      const q = stage(phase, n, "storm", W, mode);
      let given = 0;
      for (let t = 0; t < I.lenOf(q.name, q.S.env); t += 220) {
        const l = I.compose(q.name, q.S, t).list, roof = of(l, "rearRoof")[0], e = `${mode} ${W} ${phase} ${n} ${t}`;
        assert.ok(roof.sp[1].solid, e);
        for (const i of l) {
          if (["fallen", "dropped", "city", "line", "deleg", "crest", "helper", "presiding", "band"].includes(i.k)) assert.ok(i.z < roof.z && (i.y < roof.y + 1 || i.falls), `${e} ${i.k} ${i.y}`);
          if (i.z > roof.z && i.sp[0] === "thing") assert.ok(Math.min(...cells(i).map((c) => c[1])) > roof.y + 3, `${e} ${i.k}`);
          if (i.sp[0] === "spec") for (const h of [i.sp[1].L, i.sp[1].R]) if (h && h.y != null) assert.ok(i.y + h.y - 1 > roof.y + 3, `${e} ${i.who} hand`);
          if (/^gift-|^obasket/.test(i.k)) given++;
        }
      }
      assert.ok(given > 5, `${mode} ${phase} ${n}: bread goes along the row`);
    }
  });
  test("she who presides sits under the canopy in rain and storm, on a bench seen on both sides", () => {
    for (const [W, mode] of SIZES.filter((s) => s[1] !== "fam")) for (const wx of ["rain", "storm"]) {
      const q = stage("morning", 1, wx, W, mode), l = I.compose(q.name, q.S, 6000).list, p = of(l, "presiding")[0], roof = of(l, "roof")[0], left = roof.x - roof.sp[1].w / 2;
      assert.ok(p.x - 4 > left && p.y - 13 > roof.y + 4, `${mode} ${W} ${wx}`);
      assert.ok(roof.y + roof.sp[1].h >= p.y - 1, "the posts stand on her floor");
      assert.equal(of(l, "bench")[0].x, p.x);
    }
    assert.ok(I.GG_ART.bench.frames[0][0].length >= 15);
  });
  test("a helper has a light shirt and hides nobody he stands beside", () => {
    for (const [W, mode] of SIZES) for (const [phase, n] of GIFTS) {
      const q = stage(phase, n, "clear", W, mode); let was = null;
      for (let t = 0; t < I.lenOf(q.name, q.S.env); t += 110) {
        const l = I.compose(q.name, q.S, t).list, h = of(l, "helper").find((i) => i.i === (q.name === "giving" ? 1 : 0));
        if (h) assert.equal(h.sp[1].c2, "W");
        if (h && was === h.x) for (const d of l.filter((i) => i.group && i.z < h.z)) assert.ok(Math.abs(d.x - h.x) >= 7, `${mode} ${W} ${phase} ${n} ${t} ${d.k}${d.i}`);
        was = h && h.x;
      }
    }
  });
  test("the hat on the stage stays there, in rain too", () => {
    for (const wx of ["clear", "rain", "snow"]) {
      const q = stage("afternoon", 0, wx, 187, "full"); let was = null;
      for (let t = 12100; t < 22000; t += 110) { const s = of(I.compose("giving", q.S, t).list, "stagehat")[0]; assert.ok(s, `${wx} ${t}`); if (was) assert.ok(Math.hypot(s.x - was.x, s.y - was.y) < 22, `${wx} ${t}`); was = s; }
      const r = stage("afternoon", 1, wx, 187, "full"); r.S.marks.hat = true;
      const l = I.compose(r.name, r.S, 0).list, s = of(l, "stagehat")[0];
      assert.deepEqual([s.x, s.y], [was.x, was.y]); assert.ok(!of(l, "spec").find((p) => p.who === "n3").sp[1].hat);
    }
  });
  test("the narrowest card: two or three dancers at the stage's far edge throw to the family", () => {
    for (const n of [1, 2, 3, 4]) {
      const q = stage("morning", n, "clear", 90, "fam"), l = I.compose(q.name, q.S, 7000).list, d = l.filter((i) => i.group);
      assert.ok(d.length >= 2 && d.length <= 3 && d.every((i) => i.y < 50 && i.x > 8 && i.x < 82), `${n}: ${d.length}`);
      if (q.name === "giving") assert.ok(gifts(l).length >= 2);
    }
  });
  test("couples keep their feet on the strip, and mostly stand side by side", () => {
    const S2 = (t) => of(at("delegation", t, {}, { W: 195, mode: "band", group: "deleg" }), "deleg"); let apart = 0, all = 0;
    for (let t = 3700; t < 11700; t += 110) { const d = S2(t); assert.ok(d.every((i) => i.y >= 32 && i.y <= 47), `${t}`); all++; if (Math.abs(d[0].x - d[1].x) >= 10) apart++; }
    assert.ok(apart / all > 0.7, `${apart}/${all}`);
  });
  test("in the snow the bread steams in the air and in the shawl", () => {
    assert.ok(of(at("giving", 9000, { family: "snow", temperature: -3 }), "steam").length);
    assert.equal(of(at("giving", 9000), "steam").length, 0);
  });
});

describe("rules", () => {
  test("a turned face keeps two eyes with skin between them; a hood is closed behind; skirts are plain", () => {
    for (const face of ["l", "r", "f"]) { const row = I.smallRows({ kind: "w", c: "1", c2: "W", arms: "down", face })[19]; assert.match(row, /sksks/); }
    const hood = I.specRows({ c: "1", hair: "h", cape: "3" }); assert.ok(!hood.slice(0, 23).some((r) => /[hs]/.test(r)));
    for (const row of I.smallRows({ kind: "w", c: "1", c2: "W", arms: "one", spread: 2 }).slice(28, 30)) assert.match(row.replace(/[s.]/g, ""), /^1+$/);
  });
  test("nothing written, nobody drinks, no firework", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/guelaguetza-mx.js", import.meta.url), "utf8");
    assert.doesNotMatch(src, /fillText|strokeText|firework|bottle|mezcal/i);
  });
  test("every drawing uses the palette", () => {
    for (const [n, a] of Object.entries(I.GG_ART)) for (const f of a.frames) for (const row of f) for (const ch of row) assert.ok(ch === "." || a.pal[ch], `${n}: ${ch}`);
  });
});
