// Fèt Kaf (La Réunion): 20 December, one day; the scene per time of day
// (one quiet walker, the parade, the stalls, the kabar); the ring's layout
// (a far side, the sides looking in, a near side sitting; drum, rattle, singer
// and dancers inside; fewer people when narrow or small), painted figure over
// figure to see that hands and faces stay in sight; every frame a story step
// asks for.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "fet-kaf-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", phase: "night", rising: false, date: new Date(2027, 11, 20), ...extra });
const role = (L, r) => L.list.filter((it) => it.role === r);
const SIZES = ["wide", "narrow", "small"];
const who = (sp) => sp.replace(/^[^_]*_/, "");
const person = (sp) => I.PEOPLE[who(sp)];
// The frame every figure of the ring shows on beat t.
const beatFrames = (L, t, o = {}) => L.list.map((it) => {
  const n = role(L, it.role).indexOf(it);
  return { singer: t % 8 < 4 ? 4 : 0, drum: I.beatOf(t), drummer: I.beatOf(t), rattle: t % 2 ? 2 : 0, dancer: (t + n * 2) % 4, front: I.ringFrame(t, n), ring: I.ringFrame(t, n, { ...o, umbrella: o.umbrella && it.umbrella }) }[it.role];
});
// The ring painted as on the card, figure over figure: every pixel (2 px of
// the screen, outline left out) → for figure k its [x, y, colour, seen].
function painted(L, frames) {
  const own = L.list.map((it, k) => {
    const f = I.ART[it.sp].frames[frames[k]], w = f[0].length, left = it.x - (w + 2), top = L.h - it.d - (f.length + 2) * 2, px = [];
    f.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") px.push({ x: left + 2 * ((it.flip ? w - 1 - x : x) + 1), y: top + 2 * (y + 1), c, col: x, row: y }); }));
    return px;
  });
  const at = new Map();
  own.forEach((list, k) => list.forEach((p) => { for (const dx of [0, 1]) for (const dy of [0, 1]) at.set(`${p.x + dx},${p.y + dy}`, k); }));
  own.forEach((list, k) => list.forEach((p) => { p.seen = [0, 1].every((dx) => [0, 1].every((dy) => at.get(`${p.x + dx},${p.y + dy}`) === k)); }));
  return own;
}

describe("Fèt Kaf on the calendar", () => {
  test("2027 to 2031: 20 December, one day, nothing before or after", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(beat(y, 12, 20), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 12, 19), null, `${y}: no eve`);
      assert.equal(beat(y, 12, 21), null, `${y}: nothing after`);
    }
  });
  test("the facts: France, La Réunion, 0.3.4, no lead-up or afterglow, the research's names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 20]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["La Réunion"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["20 désanm", "Fête réunionnaise de la liberté"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    const b = T.seasonFor(card({ shows: { cultures: ["france"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-07-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("a scene for every time of day: quiet, quiet, parade, stalls, kabar, kabar", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), ["quiet", "quiet", "parade", "stalls", "kabar", "kabar"]);
  });
  test("the weather never changes the scene; umbrellas in rain and storms; no stop in wild weather", () => {
    for (const family of FAMILIES) for (const [phase, rising] of CELLS) {
      const p = I.plan(ctx({ family, phase, rising }));
      assert.equal(p.scene, I.sceneOf(ctx({ phase, rising })), family);
      assert.equal(p.umbrella, family === "rain" || family === "storm", family);
      assert.equal(p.stop, family !== "storm" && family !== "exceptional", family);
    }
  });
  test("the parade: the drummers lead, then the flat rattles, then people; fewer on a phone", () => {
    for (const narrow of [false, true]) {
      const kinds = I.paradeCast(narrow).map((c) => c[0]);
      assert.equal(kinds[0], "drummer");
      assert.ok(kinds.includes("rattle"));
      assert.deepEqual(kinds, [...kinds].sort((a, b) => ["drummer", "rattle", "walker"].indexOf(a) - ["drummer", "rattle", "walker"].indexOf(b)));
    }
    assert.ok(I.paradeCast(true).length < I.paradeCast(false).length);
  });
  test("hand fans when it is hot and dry, never with umbrellas or in snow; an umbrella in one hand: nobody claps or lifts both arms", () => {
    for (const family of FAMILIES) assert.equal(I.plan(ctx({ family, band: "hot" })).fan, !["rain", "storm", "snow"].includes(family), family);
    assert.equal(I.plan(ctx({ band: "warm" })).fan, false);
    const all = (o) => new Set(Array.from({ length: 40 }, (_, t) => [0, 1, 2].map((i) => I.ringFrame(t, i, o))).flat());
    assert.deepEqual([...all({ umbrella: true })].sort(), [7, 8]);
    assert.deepEqual([...all({ fan: true })].sort((a, b) => a - b), [0, 1, 2, 3, 5, 6, 9, 10]);
    assert.deepEqual([...all({})].sort(), [0, 1, 2, 3]);
  });
  test("who has a hand fan keeps it through call and answer, and sings the answer with it", () => {
    for (let t = 0; t < 40; t++) for (const i of [0, 2, 4]) assert.ok((t % 8 < 4 ? [5, 6] : [9, 10]).includes(I.ringFrame(t, i, { fan: true })), `beat ${t}, ${i}: ${I.ringFrame(t, i, { fan: true })}`);
    for (const [n, d] of Object.entries(I.ART)) {
      if (!/^(front|side)_/.test(n) || n.endsWith("Snow")) continue;
      for (const k of [9, 10]) {
        assert.ok(d.frames[k][4].includes("M"), `${n} ${k}: the mouth open`);
        assert.deepEqual(d.frames[k].map((r, y) => (y === 4 ? r.replace("M", I.PEOPLE[who(n)].skin) : r)), d.frames[k - 4], `${n} ${k}: the fan where it was`);
      }
    }
  });
  test("call and answer: the ring rests or sways while the singer calls, then everybody claps together", () => {
    for (let t = 0; t < 40; t++) {
      const now = [0, 1, 2, 3, 4, 5].map((i) => I.ringFrame(t, i));
      if (t % 8 < 4) assert.ok(now.every((f) => f === 0 || f === 3), `beat ${t}: ${now}`);
      else { assert.equal(new Set(now).size, 1, `beat ${t}`); assert.equal(now[0], 1 + (t % 2), `beat ${t}: hands together, then apart`); }
    }
  });
  // Card tops of one width, one below the other or side by side, walked in turn.
  const tiles = (w, n, y = 0) => Array.from({ length: n }, (_, k) => ({ c: {}, x0: k * (w + 8) + 26, x1: (k + 1) * (w + 8) - 34, y: 200 + (k % 2) * y }));
  const spots = (legs, { leg, x }, n, gap) => Array.from({ length: n }, (_, i) => {
    let g = leg, back = i * gap, pos = x;
    while (back > Math.abs(pos - legs[g].x0) + 0.01) { back -= Math.abs(pos - legs[g].x0); assert.ok(g > 0, `person ${i} has no room: ${back} px`); g--; pos = legs[g].x1; }
    return [pos - back * Math.sign(legs[g].x1 - legs[g].x0), legs[g].y];
  });
  test("the parade stops only where everybody has a place of their own; three people where six have none, no stop where three have none", () => {
    const gap = 38 * I.SPACING, seen = new Set();
    for (const w of [80, 95, 113, 146, 175, 288, 384]) for (const n of [1, 2, 3]) for (const back of [false, true]) {
      const L0 = tiles(w, n), legs = back ? L0.map((L) => ({ ...L, x0: -L.x0, x1: -L.x1 })) : L0, { cast, stop } = I.paradePlan(legs, false, true, gap);
      seen.add(`${cast.length}${stop ? " stop" : ""}`);
      if (!stop) { assert.equal(cast.length, 3); assert.equal(I.paradeStop(legs, 3, gap), null); continue; }
      const at = spots(legs, stop, cast.length, gap);
      for (const a of at) for (const b of at) if (a !== b) assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) >= 40, `${n} cards of ${w} px: ${at.map((q) => Math.round(q[0]))}`);
      if (cast.length === 3) assert.equal(I.paradeStop(legs, 6, gap), null, "six only where six have room");
    }
    assert.deepEqual([...seen].sort(), ["3", "3 stop", "6 stop"]);
  });
  test("no stop in wild weather, all six walk on; three on a phone, with a stop", () => {
    const legs = tiles(384, 3), gap = 38 * I.SPACING;
    assert.deepEqual([I.paradePlan(legs, false, false, gap).cast.length, I.paradePlan(legs, false, false, gap).stop], [6, null]);
    assert.equal(I.paradePlan(legs, true, true, gap).cast.length, 3);
    assert.ok(I.paradePlan(legs, true, true, gap).stop);
    assert.ok(I.SPACING >= 1.2, "seconds apart: the hop off a card is over before the next one comes");
  });
});

describe("the ring", () => {
  for (const size of SIZES) {
    const L = I.kabarLayout(size);
    test(`${size}: one drum with its player, one flat rattle, one singer, dancers, a far and a near side`, () => {
      for (const r of ["drum", "drummer", "rattle", "singer"]) assert.equal(role(L, r).length, 1, r);
      assert.ok(role(L, "dancer").length >= 1);
      const [singer] = role(L, "singer"), front = role(L, "front"), ring = role(L, "ring");
      assert.ok(front.length >= { wide: 3, narrow: 2, small: 1 }[size] && ring.length >= { wide: 6, narrow: 4, small: 2 }[size]);
      // the singer is at the far side, the near side sits lowest, the dancers and the players between
      for (const it of ["dancer", "drum", "drummer", "rattle"].flatMap((r) => role(L, r))) assert.ok(it.d < singer.d - 15 && front.every((f) => it.d > f.d), it.role);
      // the near side sits: low, so that what is inside the ring shows over it
      for (const f of front) assert.ok(I.ART[f.sp].frames[0].length <= 12, `${f.sp} sits`);
    });
    test(`${size}: drawn from far to near, inside its box, no two of the ring on one spot`, () => {
      for (let i = 1; i < L.list.length; i++) assert.ok(L.list[i - 1].d >= L.list[i].d);
      for (const it of L.list) {
        const f = I.ART[it.sp].frames[0], w = (f[0].length + 2) * 2, h = (f.length + 2) * 2;
        assert.ok(it.x - w / 2 >= -3 && it.x + w / 2 <= L.w + 3, `${it.sp} across`);
        assert.ok(it.d + h <= L.h, `${it.sp} up`);
      }
      const people = L.list.filter((it) => it.role !== "drum");
      for (const a of people) for (const b of people) if (a !== b) assert.ok(Math.abs(a.x - b.x) >= 20 || Math.abs(a.d - b.d) >= 10, `${a.sp} and ${b.sp}`);
      const i = L.list.findIndex((it) => it.role === "drum");
      assert.ok(L.list.findIndex((it) => it.role === "drummer") > i, "the drummer is painted over the drum");
    });
    test(`${size}: nobody twice, the darker skins in the leading places`, () => {
      const names = L.list.filter((it) => it.role !== "drum").map((it) => who(it.sp));
      assert.equal(new Set(names).size, names.length);
      for (const n of names) assert.ok(I.PEOPLE[n] || n === "drummer", n);
      for (const n of ["singer", "drummer", "dancer1", "shaker"]) assert.ok(["m", "q"].includes(I.PEOPLE[n].skin), n);
    });
    test(`${size}: on every beat both hands of the drummer are in sight, one at least on the ox skin, both on it every other beat`, () => {
      const k = L.list.findIndex((it) => it.role === "drummer"), dk = L.list.findIndex((it) => it.role === "drum");
      for (let t = 0; t < 8; t++) {
        const own = painted(L, beatFrames(L, t)), skin = I.PEOPLE.drummer.skin;
        const ox = new Set(own[dk].filter((p) => "fi".includes(p.c) && p.col <= 6 && p.row <= 9).map((p) => `${p.x},${p.y}`));
        // the last two columns of each arm: its hand
        const hands = [own[k].filter((p) => p.c === skin && p.col >= 11 && p.row <= 8), own[k].filter((p) => p.c === skin && p.col >= 11 && p.row > 8)];
        const both = t % 2 === 1, on = hands.map((h) => h.filter((p) => p.seen && ox.has(`${p.x},${p.y}`)).length >= 2);
        const seen = own[k].filter((p) => p.c === skin && p.col >= 9 && p.seen).length;
        assert.ok(seen >= 6, `beat ${t}: ${seen} pixels of arms and hands in sight`);
        if (both) assert.deepEqual(on, [true, true], `beat ${t}: both hands on the skin`);
        else assert.ok(on.some(Boolean), `beat ${t}: a hand on the skin`);
      }
    });
    test(`${size}: the flat rattle in sight on every beat, both hands on it, the drum's barrel too`, () => {
      const k = L.list.findIndex((it) => it.role === "rattle"), dk = L.list.findIndex((it) => it.role === "drum");
      for (let t = 0; t < 8; t++) {
        const own = painted(L, beatFrames(L, t)), share = (l) => l.filter((p) => p.seen).length / l.length;
        assert.ok(share(own[k].filter((p) => "cia".includes(p.c) && p.row >= 10 && p.row <= 14)) >= 0.9, `beat ${t}: the rattle`);
        const hands = own[k].filter((p) => p.c === I.PEOPLE.shaker.skin && (p.row === 10 || p.row === 11));
        for (const side of [(p) => p.col < 12, (p) => p.col > 12]) assert.ok(share(hands.filter(side)) >= 0.75, `beat ${t}: a hand hidden`);
        assert.ok(share(own[dk].filter((p) => p.row <= 9 && p.col > 6)) >= 0.9, `beat ${t}: the barrel`);
      }
    });
    test(`${size}: every face that looks out of the ring is in sight, the singer nearly whole`, () => {
      for (const o of [{}, { fan: true }, { umbrella: true }]) for (let t = 0; t < 8; t++) {
        const own = painted(L, beatFrames(L, t, o));
        L.list.forEach((it, k) => { if (it.role !== "front" && it.role !== "drum") for (const p of own[k]) if (p.c === "j") assert.ok(p.seen, `${it.sp}, beat ${t}: an eye hidden`); });
        const s = own[L.list.findIndex((it) => it.role === "singer")];
        assert.ok(s.filter((p) => p.seen).length / s.length > (size === "small" ? 0.75 : 0.9), `beat ${t}: the singer`);
      }
    });
  }
  test("the sides look in: in profile, the left one to the right, the right one to the left", () => {
    for (const size of ["wide", "narrow"]) {
      const L = I.kabarLayout(size), sides = L.list.filter((it) => it.sp.startsWith("side_"));
      assert.ok(sides.length >= (size === "wide" ? 2 : 1), size);
      for (const it of sides) {
        assert.equal(!!it.flip, it.x > L.w / 2, it.sp);
        const row = I.ART[it.sp].frames[0].find((r) => r.includes("j")), eyes = [...row].filter((c) => c === "j").length;
        assert.equal(eyes, 1, `${it.sp}: one eye, a profile`);
      }
    }
  });
  test("fewer people on a narrow card, fewer still on a small one; each fits its card", () => {
    const n = SIZES.map((s) => I.kabarLayout(s).list.length);
    assert.ok(n[0] > n[1] && n[1] > n[2], n.join());
    for (const [size, from, to] of [["small", 136, 171], ["narrow", 172, 241], ["wide", 242, 500]]) {
      for (const w of [from, to]) assert.equal(I.sizeFor(1280, w), size, `${w}`);
      assert.ok(I.kabarLayout(size).w <= from - 6 && I.stallLayout(size).w <= from - 6, size);
    }
    assert.equal(I.sizeFor(390, 370), "narrow");
    assert.equal(I.sizeFor(390, 135), null);
  });
  test("the floor: one drawn oval per layout, as wide as the ring", () => {
    for (const size of SIZES) {
      const F = I.kabarLayout(size).floor, [f] = I.ART[`floor_${size}`].frames;
      assert.deepEqual([f[0].length * 2, f.length * 2], [F.w, F.h], size);
      assert.ok(f[0].startsWith(".") && /^[QD]/.test(f[Math.floor(f.length / 2)]), `${size}: an oval`);
    }
  });
  test("umbrellas stay inside the box of the ring and of the stalls; every taster has one, the child's lower", () => {
    // figHtml: 38 px wide, 8 px right of the sheet's edge in the ring, 10 px left of it behind a taster
    const span = (it, dx) => { const w = (I.ART[it.sp].frames[0][0].length + 2) * 2, l = it.x - w / 2, u = it.flip ? l + w - dx - 38 : l + dx; return [u, u + 38]; };
    for (const size of SIZES) {
      for (const [L, list, dx] of [[I.kabarLayout(size), I.kabarLayout(size).list.filter((it) => it.umbrella), 8], [I.stallLayout(size), I.stallLayout(size).tasters, -10]]) {
        for (const it of list) { const [a, b] = span(it, dx); assert.ok(a >= 0 && b <= L.w, `${size}, ${it.sp}: ${a} to ${b} of ${L.w}`); }
      }
      for (const it of I.stallLayout(size).tasters) assert.equal(!!it.child, !!person(it.sp).child, it.sp);
    }
  });
  test("nobody twice at the stalls or in the parade", () => {
    for (const size of SIZES) { const L = I.stallLayout(size), n = [...L.stalls.map((s) => s.cook), ...L.tasters.map((x) => x.sp)].map(who); assert.equal(new Set(n).size, n.length, size); }
    for (const narrow of [false, true]) { const n = I.paradeCast(narrow).map((c) => who(c[1])); assert.equal(new Set(n).size, n.length); }
  });
});

describe("the sprites", () => {
  test("every sheet has the frames the story sets", () => {
    const n = (name) => I.ART[name].frames.length, R = I.RING_FRAMES * 2;
    for (const size of SIZES) {
      for (const it of I.kabarLayout(size).list) {
        assert.equal(n(it.sp), { ring: R, singer: R, front: R, dancer: I.DANCE_FRAMES * 2, drum: 3, drummer: 3, rattle: 3 }[it.role], it.sp);
        assert.equal(n(`${it.sp}Snow`), n(it.sp), `${it.sp}Snow`);
      }
      for (const t of I.stallLayout(size).tasters) assert.equal(n(t.sp), 4, t.sp);
      for (const s of I.stallLayout(size).stalls) assert.equal(n(s.cook), R, s.cook);
    }
    for (const narrow of [false, true]) for (const [kind, name] of I.paradeCast(narrow)) for (const as of kind === "walker" ? ["", "Snow", "Fan", "Hold"] : ["", "Snow"]) assert.equal(n(name + as), 9, name + as);
    for (const as of ["", "Snow", "Fan", "Hold"]) assert.equal(n(`walk_walkA${as}`), 9);
    assert.equal(n("awning"), 2);
  });
  test("every frame of a sheet has one size and only colours the palette knows", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const pal = d.pal || I.KF_PAL, size = `${d.frames[0][0].length}×${d.frames[0].length}`;
      for (const f of d.frames) {
        for (const r of f) assert.equal(`${r.length}×${f.length}`, size, name);
        for (const c of new Set(f.join(""))) assert.ok(c === "." || c === "o" || pal[c], `${name}: ${c}`);
      }
    }
  });
  test("several skin tones, children and older people among them, every person different", () => {
    const P = Object.values(I.PEOPLE);
    for (const names of [I.kabarLayout("wide").list.filter((it) => it.role !== "drum").map((it) => who(it.sp)), Object.keys(I.PEOPLE)]) {
      assert.equal(new Set(names.map((n) => I.PEOPLE[n].skin)).size, I.SKINS.length);
      assert.ok(names.filter((n) => I.PEOPLE[n].skin === "s").length <= names.length / 5, "the lightest tone is one among five");
    }
    assert.ok(P.some((p) => p.child) && P.some((p) => p.grey));
    const kabar = I.kabarLayout("wide").list.filter((it) => it.role !== "drum").map((it) => person(it.sp));
    assert.equal(new Set(kabar.map((p) => `${p.hair} ${p.top} ${p.bottom} ${p.skin}`)).size, kabar.length);
  });
  test("eyes can be read on every skin tone, and no bar ever lies over them", () => {
    const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    for (const s of I.SKINS) assert.ok((lum(I.KF_PAL[s]) + 0.05) / (lum(I.KF_PAL.j) + 0.05) >= 2.4, s);
    assert.ok(!Object.keys(I.ART).some((n) => /shades/i.test(n)), "no dark glasses");
    for (const [name, d] of Object.entries(I.ART)) {
      if (!/^(front|side|dance|play|walk|taste)_/.test(name)) continue;
      for (const f of d.frames) {
        if (name.endsWith("Snow")) { assert.ok(f.findLastIndex((r) => /n/.test(r)) - f.findIndex((r) => /n/.test(r)) <= 1, `${name}: snow on the hair only`); continue; }
        const eyes = f.find((r) => r.includes("j"));
        assert.ok(eyes, name);
        assert.ok(!/jj/.test(eyes), `${name}: a bar over the eyes`);
      }
    }
  });
  test("the drum lies on its side: wider than tall, its ox skin at the left, on a stand", () => {
    for (const f of I.DRUM) {
      assert.ok(f[0].length > f.length);
      for (const y of [3, 4, 5, 6]) assert.ok(f[y].slice(1, 6).split("").filter((c) => c === "f").length >= 3, "the ox skin");
      assert.equal([...f[f.length - 2]].filter((c) => c === "a").length, 4, "the stand's feet");
    }
  });
  test("the flat rattle: thin, at the waist, both hands and forearms in the picture in every frame, chest and legs in sight", () => {
    for (const name of ["play_shaker", "walk_shakeA", "walk_shakeB"]) {
      const p = person(name), F = I.ART[name].frames;
      for (const [i, f] of F.entries()) {
        const raft = f.map((r, y) => (/[ci]{3}/.test(r) ? y : -1)).filter((y) => y >= 0), c = 12, label = `${name} ${i}`;
        assert.ok(raft.length === 5 && raft[0] === 10, `${label}: thin, at the waist`);
        for (const [side, ok] of [["left", (x) => x < c - 2], ["right", (x) => x > c + 2]]) {
          const skin = (rows) => rows.flatMap((y) => [...f[y]].map((ch, x) => [ch, x])).filter(([ch, x]) => ch === p.skin && ok(x)).length;
          assert.ok(skin([10, 11]) >= 4, `${label}: the ${side} hand on it`);
          assert.ok(skin([8, 9]) >= 1, `${label}: the ${side} forearm`);
        }
        assert.ok(f.slice(6, 10).join("").split(p.top).length > 15, `${label}: the chest in sight`);
        assert.ok(/[^.]/.test(f[16]) || i === 4, `${label}: the legs in sight`);
      }
      const x = (f) => f[10].search(/[^.]/);
      assert.ok(Math.abs(x(F[name === "play_shaker" ? 0 : 7]) - x(F[name === "play_shaker" ? 2 : 8])) >= 4, `${name}: shaken from side to side`);
    }
  });
  test("a walker keeps the same clothes, walking and standing, and the feet on the ground", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      if (!name.startsWith("walk_") || name.endsWith("Snow")) continue;
      const p = I.PEOPLE[who(name).replace(/Fan$|Hold$/, "")];
      d.frames.forEach((f, i) => {
        if (i !== 4) assert.ok(/a/.test(f[18]), `${name} ${i}: shoes on the last row`);
        if (p.lower === "dress") assert.ok(f.slice(/shake/.test(name) ? 15 : 13, 16).every((r) => r.includes(p.bottom.repeat(7))), `${name} ${i}: the skirt, every row the rattle leaves in sight`);
        if (p.lower === "trousers" && i !== 4) assert.ok(!f[15].includes(p.skin) && !f[16].includes(p.skin), `${name} ${i}: long trousers`);
      });
    }
  });
  test("people who taste: the same bowl of food in every frame, the spoon in the bowl or at the mouth, never gone", () => {
    for (const n of ["taste_taste1", "taste_taste2", "taste_taste3"]) {
      const food = I.ART[n].frames.map((f) => f.join("").split("p").length - 1);
      assert.deepEqual(food, [3, 3, 3, 3], n);
      I.ART[n].frames.forEach((f, i) => {
        assert.equal(f.join("").split("n").length - 1, 2, `${n} ${i}: the spoon`);
        const y = f.findIndex((r) => r.includes("n"));
        assert.ok(i === 1 ? y < I.ART[n].frames[0].findIndex((r) => r.includes("n")) : f[y + 2].slice(10, 15).includes("p"), `${n} ${i}: ${i === 1 ? "at the mouth" : "over the food"}`);
      });
    }
  });
  test("an umbrella's shaft stands clear of the face, a hand on it", () => {
    // the shaft: column 12 of a sheet that faces us (figHtml, LOOKS.dress), column 3 behind a taster
    for (const [name, col, frames] of [["front_ring1", 12, [7, 8]], ["front_ring4", 12, [7, 8]], ["walk_walkAHold", 12, [0, 6]], ["taste_taste1", 3, [3]], ["taste_taste3", 3, [3]]]) for (const i of frames) {
      const f = I.ART[name].frames[i], skin = I.PEOPLE[who(name).replace("Hold", "")].skin;
      for (const y of [3, 4]) assert.notEqual(f[y][col], skin, `${name}: over the face`);
      assert.ok([7, 8, 9].some((y) => f[y][col] === skin), `${name}: the hand`);
    }
  });
  test("in a strong wind skirts and long hair stream the same way for everybody, by enough to see", () => {
    const L = I.kabarLayout("wide");
    for (const n of ["front_singer", "front_ring2", "front_ring4", "side_side2", "dance_dancer1", "dance_dancer2"]) {
      const N = n.startsWith("dance") ? I.DANCE_FRAMES : I.RING_FRAMES, flip = !!L.list.find((it) => it.sp === n).flip;
      const [a, b] = [I.ART[n].frames[1], I.ART[n].frames[1 + N]].map((f) => (flip ? f.map((r) => [...r].reverse().join("")) : f));
      const right = (f) => f.map((r) => r.search(/\.*$/));
      const moved = a.reduce((k, r, y) => k + [...r].filter((c, x) => c !== b[y][x]).length, 0);
      assert.ok(moved >= 5, `${n}: ${moved} pixels`);
      assert.ok(a.some((r, y) => right(b)[y] - right(a)[y] >= 2), `${n}: two pixels out to the right`);
      assert.ok(a.every((r, y) => right(b)[y] >= right(a)[y]), `${n}: nothing to the left`);
    }
    for (const size of SIZES) for (const it of I.kabarLayout(size).list) if (/^(front|side)_/.test(it.sp)) assert.equal(!!it.flip, I.MIRRORED.has(who(it.sp)), it.sp);
  });
  test("the awning's edge blows down and along: two rows of screen pixels and more", () => {
    const [a, b] = I.AWNING, low = (f) => f.findLastIndex((r) => /[CT]/.test(r));
    assert.ok(low(b) - low(a) >= 2);
  });
  test("the answer: clapping in front of the chest, no hand at or above the head, clearly not the pose at rest", () => {
    for (const [n, d] of Object.entries(I.ART)) {
      if (!/^(front|side|back)_/.test(n) || n.endsWith("Snow")) continue;
      const skin = person(n).skin, rest = d.frames[0], head = (f) => f.slice(0, 6).map((r) => r.replace(/M/g, skin));
      for (const k of [1, 2, 4]) {
        assert.deepEqual(head(d.frames[k]), head(rest), `${n} ${k}: nothing beside or on the head`);
        const diff = d.frames[k].slice(6).reduce((s, r, y) => s + [...r].filter((c, x) => c !== rest[y + 6][x]).length, 0);
        assert.ok(diff >= 6, `${n} ${k}: ${diff} pixels away from rest`);
      }
      const width = (f) => Math.max(...f.slice(6, 10).map((r) => r.trimEnd().search(/\.*$/) - r.search(/[^.]/)));
      if (!n.startsWith("side")) for (const k of [1, 2]) assert.ok(width(d.frames[k]) >= width(rest) + 2, `${n} ${k}: elbows out`);
      // clapping, not arms held out: the hands stay between the elbows
      if (n.startsWith("front")) for (const k of [1, 2]) for (const r of d.frames[k].slice(6, 11)) if (r.includes(skin)) assert.ok(r.indexOf(skin) >= 3 && r.lastIndexOf(skin) <= 11, `${n} ${k}: ${r}`);
      assert.notDeepEqual(d.frames[1], d.frames[2], n);
      if (!n.startsWith("back")) for (const k of [1, 2, 4, 8]) assert.ok(d.frames[k][4].includes("M"), `${n} ${k}: the mouth open`);
      assert.ok(!d.frames[0].join("").includes("M"), n);
    }
  });
  test("hair, hats and an open mouth stand out from the skin beside them, and from the eyes", () => {
    const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), dist = (a, b) => Math.hypot(...rgb(I.KF_PAL[a]).map((v, i) => v - rgb(I.KF_PAL[b])[i]));
    for (const [n, p] of Object.entries(I.PEOPLE)) for (const c of [p.hair === "hat" ? "E" : p.grey ? "h" : "H"]) { // (the hat's band touches the straw only)
      const d = dist(c, p.skin);
      assert.ok(d >= 60, `${n}: ${c} on ${p.skin} ${Math.round(d)}`);
      assert.ok(p.hair !== "hat" || Object.entries(I.ART).some(([k, a]) => who(k) === n && !k.endsWith("Snow") && a.frames.every((f) => f.join("").includes("EEEEEE"))), `${n} wears the hat`);
    }
    for (const s of I.SKINS) assert.ok(dist("M", s) >= 60, `a mouth on ${s}: ${Math.round(dist("M", s))}`);
    assert.ok(dist("M", "j") >= 100, "a mouth is no third eye");
  });
});
