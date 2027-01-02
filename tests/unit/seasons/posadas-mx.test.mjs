// Las Posadas: 16 to 24 December; which scene plays in which time of day, the
// weather's choices, the cast and its sprites (no umbrella, two figures with
// no faces, seven points, three at the start of the making).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "posadas-mx", PTOP = 10;
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 12, phase: "night", rising: false, lastPhase: "night", ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const rows = (f) => f.join("\n");

describe("Las Posadas on the calendar", () => {
  test("2027 to 2031: the nine evenings, 16 to 24 December, and no day more", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 15), null);
      for (let d = 16; d <= 24; d++) assert.deepEqual(beat(y, 12, d), [ID, "day", d - 16]);
      assert.equal(beat(y, 12, 25), null);
    }
  });
  test("nationwide, Mexico, no lead and no afterglow, the other name", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.region, S.cultures, S.since, S.aka], [["nationwide"], ["mexico"], "0.3.7", ["Posadas navideñas"]]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["yard-after"], ["yard-after"], ["make-pinata"], ["fill-and-hang"], ["walk", "door"], ["pinata", "ponche", "aguinaldos"]]);
    for (const list of CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising })))) for (const s of list) assert.equal(typeof I.SCENES[s], "function", s);
  });
  test("dusk: the walk first, the door every later time; night: in turn", () => {
    const d = ctx({ phase: "dusk" }), n = ctx();
    assert.deepEqual([0, 1, 2, 3].map((k) => I.pickScene(d, k)), ["walk", "door", "door", "door"]);
    assert.deepEqual([0, 1, 2, 3].map((k) => I.pickScene(n, k)), ["pinata", "ponche", "aguinaldos", "pinata"]);
  });
  test("where no night comes, the door and the piñata in turn in the last light", () => {
    const c = ctx({ phase: "dusk", lastPhase: "dusk" });
    assert.deepEqual([0, 1, 2].map((k) => I.pickScene(c, k)), ["door", "pinata", "door"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", lastPhase: "night" })), ["pinata", "ponche", "aguinaldos"]);
  });
  test("the girl breaks it on the first and last evening, the older neighbour child between", () => {
    for (let k = 0; k <= 8; k++) {
      const p = I.planOf(ctx({ dayIndex: k }));
      assert.deepEqual([p.breaker, p.toucher], k === 0 || k === 8 ? ["girl", "neighbour"] : ["neighbour", "girl"], `${k}`);
    }
  });
  test("nine doors, nine mixes of colours", () => {
    assert.equal(new Set(Array.from({ length: 9 }, (_, k) => I.mixOf(k).join())).size, 9);
    assert.deepEqual([0, 4, 8].map((k) => I.planOf(ctx({ dayIndex: k })).mix), [0, 4, 8]);
  });
  test("weather: hoods in rain and storm, a hand before the flame in wind, coats in the cold", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).wx, p({}).cup], ["mild", false]);
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).wx, p({ family: "rain" }).cup], ["rain", true]);
    assert.deepEqual([p({ family: "storm" }).wx, p({ family: "storm" }).storm], ["rain", true]);
    assert.equal(p({ family: "snow", temperature: -3 }).wx, "snow");
    assert.deepEqual([p({ temperature: 5 }).wx, p({ temperature: 6 }).wx, p({ temperature: 26 }).wx], ["cold", "mild", "hot"]);
    assert.deepEqual([p({ condition: "windy" }).wind, p({ condition: "windy" }).cup], [true, true]);
    assert.equal(p({ family: "fog" }).fog, true);
  });
  test("before the first evening the yard is bare", () => {
    assert.equal(I.planOf(ctx({ rising: true })).bare, true);
    assert.equal(I.planOf(ctx({ phase: "dawn", rising: true })).bare, true);
    assert.equal(I.planOf(ctx({ rising: true, dayIndex: 2 })).bare, false);
  });
});

describe("the sprites", () => {
  test("every sheet's frames are one size and of known colours", () => {
    for (const [name, d] of Object.entries(I.ART)) for (const f of d.frames) {
      assert.equal(f.length, d.frames[0].length, name);
      for (const r of f) { assert.equal(r.length, d.frames[0][0].length, name); for (const c of r) assert.ok(c === "." || d.pal[c] || T.TOOLKIT.PAL[c], `${name}: ${c}`); }
    }
  });
  test("the cast: eleven people, the family among them; no umbrella anywhere", () => {
    assert.deepEqual(Object.keys(I.PEOPLE), ["girl", "brother", "mother", "grandma", "father", "uncle", "aunt", "cousin", "neighbour", "neighbour2", "old"]);
    assert.equal(I.PEOPLE.uncle.moustache, true);
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/.test(k)));
    for (const who of Object.keys(I.PEOPLE)) assert.equal(I.NAMES[who].length, new Set(I.NAMES[who]).size, who);
  });
  test("a face has two eyes, shut or open, unless blindfolded or turned away", () => {
    for (const who of Object.keys(I.PEOPLE)) {
      const f = I.person({ look: I.PEOPLE[who] });
      const eyes = f.filter((r) => /ksk|kssk/.test(r) || /k..k/.test(r));
      assert.ok(eyes.length >= 1, who);
    }
    const blind = I.person({ look: I.PEOPLE.girl, eyes: "blind" });
    assert.ok(blind.some((r) => /nnnnnn/.test(r)) && !blind.some((r) => /ksk|kssk/.test(r)));
  });
  test("the figures on the board are a blue and a brown shape on a grey donkey, with no dark face on them; a cloth covers them in rain", () => {
    const open = rows(I.boardArt(false)), covered = rows(I.boardArt(true));
    for (const c of ["u", "b", "h"]) assert.ok(open.includes(c), c);
    assert.ok(!open.includes("k"));
    for (const c of ["u", "b", "h"]) assert.ok(!covered.includes(c), c);
    assert.deepEqual(I.PAIR_NAMES, ["stand", "stand.w", "stand.w2", "low"]);
  });
  test("candles: a flame on a lit one, none once blown out; no sparkler", () => {
    const lit = (pose) => rows(I.person({ look: I.PEOPLE.old, ...I.POSES[pose] }));
    assert.ok(/[fg]/.test(lit("candle")));
    assert.ok(!/[fg]/.test(lit("unlit")));
    assert.ok(!Object.keys(I.POSES).some((p) => /spark/i.test(p)));
  });
  test("the star has seven points; three on a half-made one; the broken one loses two", () => {
    assert.equal(I.CONE_DEG.length, 7);
    const colours = (f) => f.join("").replace(/[^45678]/g, "").length;
    const n3 = I.pinata({ n: 3 }), n7 = I.pinata({}), two = I.pinata({ cut: I.CUT }), open = I.pinata({ cut: I.CUT, open: true });
    assert.ok(colours(n3) < colours(n7));
    assert.ok(colours(two) < colours(n7));
    assert.ok(colours(open) < colours(two));
    assert.equal(I.CUT.length, 2);
    assert.equal(I.ART.star0.frames.length, 3 * I.STAR_N);
    assert.equal(I.ART.star0.frames[0].length, I.ART.star0.frames[0][0].length);
    // the small one on a phone loses its two cones before it opens, too
    const small = I.ART.small.frames.map(colours);
    assert.ok(small.length === 3 && small[1] < small[0] && small[2] < small[1]);
  });
  test("the making: three points to seven, the paper strip by strip, a cone of its own colour each time", () => {
    assert.deepEqual([I.MAKING[0], I.MAKING[I.MAKING.length - 1]], [[3, 0], [7, 4]]);
    I.MAKING.slice(1).forEach(([n, c], k) => assert.equal(n + c, I.MAKING[k][0] + I.MAKING[k][1] + 1, "one thing at a time"));
    for (let m = 0; m < 9; m++) for (let i = 0; i < 7; i++) assert.ok(I.ART.cone.frames[I.coneFrame(m, i)].join("").includes(I.mixOf(m)[i]));
  });
  test("a cone knocked off keeps the two streamers it had on the star", () => {
    for (let m = 0; m < 9; m++) for (const i of I.CUT) {
      const f = I.ART.fallen.frames[I.fallenFrame(m, i)], mix = I.mixOf(m), tail = f.map((r) => r.slice(0, 5)).join("");
      assert.ok(f.every((r, y) => r.endsWith(I.ART.cone.frames[I.coneFrame(m, i)][y])), `${m}: its own cone`);
      assert.deepEqual([...new Set(tail.replace(/\./g, ""))].sort(), [mix[i + 3], mix[i + 1]].sort(), `${m}`);
    }
  });
  test("the sitting dog's head is on a neck, no gap to the chest", () => {
    const f = I.ART.dog.frames[I.DOG_NAMES.indexOf("look")];
    for (let y = 3; y <= 8; y++) assert.ok([...f[y]].some((c, x) => c !== "." && f[y + 1][x] !== "." && f[y][x + 1] !== "." && f[y + 1][x + 1] !== "."), `row ${y}`);
  });
  test("a sip: the cup at the mouth, the eyes free; the other cups are held lower and steam", () => {
    for (const who of ["grandma", "old"]) {
      const cup = (n) => I.person({ look: I.PEOPLE[who], ...I.POSES[n] }).findIndex((r) => r.includes("xxx"));
      assert.ok(cup("sip") <= 17 && cup("sip") > 14 && cup("cup") > cup("sip"), who);
      assert.ok(I.NAMES[who].includes("sip") && !I.CUP_AT.sip && I.CUP_AT.cup);
    }
  });
  test("turning on its rope the star keeps its height and its body, and gets narrower", () => {
    const wide = (f) => { const on = f.flatMap((r) => [...r].map((ch, x) => (ch === "." ? -1 : x))).filter((x) => x >= 0); return Math.max(...on) - Math.min(...on); };
    const [whole, , , t80, t45, t10] = I.ART.star0.frames;
    assert.ok(wide(whole) > wide(t80) && wide(t80) > wide(t45) && wide(t45) > wide(t10) && wide(t10) >= 14);
    assert.equal(t10.findIndex((r) => /[^.]/.test(r)), whole.findIndex((r) => /[^.]/.test(r)));
  });
  test("in the wind every tassel streams to one side", () => {
    const edge = (f, side) => Math[side](...f.flatMap((r) => [...r].map((ch, x) => (ch === "." ? NaN : x))).filter((x) => x === x));
    const still = I.pinata({}), wind = I.pinata({ wind: 1 });
    assert.ok(edge(wind, "min") <= edge(still, "min") - 4 && edge(wind, "max") <= edge(still, "max"));
  });
  test("Joseph is a plain cone with a head, as tall as Mary; his staff is one free upright line, clear of him and of the one who carries", () => {
    const f = I.boardArt(false).slice(0, 9), rowsOf = (re) => f.flatMap((r, y) => (re.test(r) ? [y] : []));
    assert.equal(rowsOf(/[xb]/)[0], rowsOf(/u/)[0]);
    let was = 0;
    for (const r of f.filter((l) => /[xb]/.test(l))) {
      assert.match(r, /^[^xb]*(x+|b+)\.{3,}l\.*$/, "no crossbar, no hole");
      const w = r.match(/x+|b+/)[0].length;
      assert.ok(w >= was, "wider downwards");
      was = w;
    }
    const p = I.ART["pair-mild"].frames[0], staff = p.map((r) => r.slice(17, 36).lastIndexOf("l")).filter((x, y) => y < 20 && x >= 0);
    assert.ok(staff.length >= 8, "seen all the way up");
  });
  test("the uncle's moustache is one row, with skin between it and his eyes", () => {
    for (const n of ["stand", "welcome", "ladle", "pour"]) {
      const f = I.person({ look: I.PEOPLE.uncle, ...I.POSES[n] }), y = f.findIndex((r) => /k..k/.test(r));
      assert.match(f[y + 1], /sssss/, n);
      assert.match(f[y + 2], /HHHH/, n);
      assert.doesNotMatch(f[y + 3], /H/, n);
    }
  });
  test("the aunt's stick at rest is upright in her hand, clear of her skirt and off the ground", () => {
    for (const wx of ["mild", "rain", "snow"]) for (const n of ["withStick", "tie", "turnSmall"]) {
      const f = I.person({ look: I.PEOPLE.aunt, wx, ...I.POSES[n] }), x = f[PTOP + 20].indexOf("r");
      const on = f.flatMap((r, y) => ("lrs5".includes(r[x]) ? [y] : []));
      assert.ok(on.length === 10 && on[9] - on[0] === 9 && on[0] === PTOP + 12 && on[9] < f.length - 1, `${wx} ${n}: ${on}`);
    }
  });
  test("the dog's nose goes up to the rope", () => {
    const nose = (n) => I.ART.dog.frames[I.DOG_NAMES.indexOf(n)].findIndex((r) => /k\.*$/.test(r));
    assert.ok(nose("lookUp") < nose("look"));
  });
  test("every pose a scene asks of somebody is on that one's sheet", () => {
    for (const [who, list] of Object.entries(I.POSE_LIST)) for (const n of list) assert.ok(I.POSES[n], `${who}: ${n}`);
    for (const n of ["hit", "listen", "upStand", "upReach", "upCrouch", "upOrange"]) assert.ok(I.NAMES.girl.includes(n) && I.NAMES.neighbour.includes(n), n);
  });
});

describe("who stands where", () => {
  const STREAM = 15; // rows from the star's middle to the tips of its lowest cones
  test("the ring is two arm lengths clear of the stick, the aunt out of its reach, at every width; closer together in a storm", () => {
    const reach = 2 * (I.ART["girl-mild"].frames[I.NAMES.girl.indexOf("swing")].reduce((m, r) => Math.max(m, r.search(/[al][^al]*$/)), 0) - 15);
    for (const storm of [false, true]) for (let W = 280; W <= 700; W += 5) {
      const r = I.ringOf(W, storm);
      assert.ok(r.ring[0] - r.strike >= reach + 32, `${W}: ring ${r.ring[0] - r.strike}, stick ${reach}`);
      assert.ok(r.strike - r.back >= reach + 20, `${W}: aunt`);
      // the lowest streamers hang past the head of the one with the stick, and the stick still reaches the star
      const star = I.ART.star0.frames[0], mid = (star[0].length - 1) / 2, low = star.slice(mid + STREAM).flatMap((l) => [...l].map((c, x) => (c === "." ? NaN : x))).filter((x) => x === x);
      assert.ok(r.pinX + 2 * (Math.min(...low) - mid) - 2 >= r.strike + 16, `${W}: streamers`);
      assert.ok(r.strike + reach >= r.pinX - 10, `${W}: stick`);
      assert.ok(r.waiting[1] >= 10 && r.dad + 10 <= W && r.ring[1] + 20 <= r.dad, `${W}`);
    }
    assert.ok(I.ringOf(374, true).ring[2] < I.ringOf(374, false).ring[2]);
  });
  test("the two points fall under the star, clear of the one who hit and of the first child", () => {
    const half = I.ART.drop.frames[0][0].length + 1, lying = I.ART.fallen.frames[0][0].length + 1;
    assert.ok(half <= 7);
    for (const storm of [false, true]) for (let W = 280; W <= 700; W += 5) {
      const r = I.ringOf(W, storm);
      for (const [k, dx] of I.coneLands(true).entries()) {
        const a = (I.CONE_DEG[I.CUT[k]] * Math.PI) / 180, from = Math.cos(a) * 2 * (I.STAR_R + 5);
        assert.ok(Math.abs(dx - from) <= 20, "down, not sideways");
        assert.ok(r.pinX + Math.max(dx, from) + half <= r.ring[0] - 9, `${W}: ${storm}`);
        assert.ok(r.pinX + dx + lying <= r.ring[0] - 8, `${W}: on the ground`);
      }
    }
  });
  test("in coats the file behind the board stands further back, and still on the card", () => {
    for (let W = 280; W <= 700; W += 5) {
      const dX = W - 48, a = I.placesAt(true, false, dX), b = I.placesAt(true, true, dX);
      assert.deepEqual(a, I.PLACES);
      assert.equal(b[0][1], a[0][1]);
      assert.ok(b.slice(1).every(([, x], i) => x >= a[i + 1][1]) && dX - b[5][1] >= 14, `${W}`);
      if (W >= 300) assert.ok(b[1][1] - b[0][1] >= 57);
    }
  });
  test("round the pot all fit beside each other", () => {
    for (let W = 180; W <= 700; W += 5) {
      const q = I.punchOf(W), x = [q.uncle, q.gran, q.old, q.small, q.mother, q.near, q.far].filter((v) => v != null);
      for (let i = 1; i < x.length; i++) assert.ok(x[i - 1] - x[i] >= 24, `${W}: ${x}`);
      assert.ok(x[x.length - 1] >= 12, `${W}: ${x}`);
    }
  });
  test("a storm: the candles held low behind a hand", () => {
    const p = I.planOf(ctx({ family: "storm" }));
    for (const who of ["mother", "grandma", "old", "neighbour2"]) assert.deepEqual([I.holding(p, who), I.singing(p, who)], ["low", "singLow"]);
    const flame = (n) => I.person({ look: I.PEOPLE.old, ...I.POSES[n] }).findIndex((r) => /[fg]/.test(r));
    assert.ok(flame("low") > flame("cupped"));
  });
});
