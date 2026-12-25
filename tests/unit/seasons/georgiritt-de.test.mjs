// Georgiritt (Germany, Bavaria): Easter Monday, no lead-up or afterglow; the
// scene per time of day; the horses decorated at dawn and not before; every sword drawn
// from hand to hand and clear of every head; the priest who only stands; the
// column that keeps its distance and does not take longer on a wide card.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "georgiritt-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Georgiritt on the calendar", () => {
  test("2027 to 2031: Easter Monday is the day, nothing the day before or after", () => {
    for (const [y, m, d] of [[2027, 3, 29], [2028, 4, 17], [2029, 4, 2], [2030, 4, 22], [2031, 4, 14]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, m, d - 1), null, `${y}: Easter Sunday`);
      assert.equal(beat(y, m, d + 1), null, `${y}: the Tuesday`);
    }
  });
  test("the facts: Germany, Bavaria, 0.3.4, no lead-up and no afterglow", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Traunsteiner Georgiritt"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    const b = T.seasonFor(card({ shows: { cultures: ["germany"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("the scene table: doze, plaits, the ride, the dance, home, the last horse", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), ["doze", "plait", "ride", "dance", "home", "late"]);
  });
  test("the priest stands only while the horses pass; no hill behind the plaiting and the dance", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })).priest), [false, false, true, false, false, false]);
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })).hill), [true, false, true, false, true, true]);
  });
  test("the weather: blankets, arcades, a slower climb on snow, breath in the cold", () => {
    for (const family of ["rain", "storm", "snow", "exceptional"]) assert.equal(I.plan(ctx({ family })).blanket, true, family);
    assert.equal(I.plan(ctx()).blanket, false);
    const dance = (family) => I.plan(ctx({ family, phase: "afternoon" })).arcade;
    assert.deepEqual(["clear", "rain", "storm", "exceptional", "snow"].map(dance), [false, true, true, true, false]);
    assert.ok(I.plan(ctx({ family: "snow" })).climb < I.plan(ctx()).climb);
    assert.deepEqual(["freezing", "cold", "cool", "mild", "warm", "hot"].map((band) => I.plan(ctx({ band })).breath), [true, true, false, false, false, false]);
  });
  test("the leader's lantern at night and in fog, not at dusk; the church's windows lit from dusk and in fog, the hill dim from dusk to dawn", () => {
    const of = (k) => CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising }))[k]);
    assert.deepEqual(of("lantern"), [true, false, false, false, false, true]);
    assert.deepEqual(of("lit"), [true, false, false, false, true, true]);
    assert.deepEqual(of("dim"), [true, false, false, false, true, true]);
    const fog = I.plan(ctx({ family: "fog" }));
    assert.deepEqual([fog.lantern, fog.lit, fog.dim], [true, true, false]);
  });
  test("a horse at its place wears a blanket when it is wet, a blanket and snow when it snows, dozing or being plaited", () => {
    for (const phase of ["dawn", "night"]) assert.deepEqual(["clear", "fog", "rain", "storm", "exceptional", "snow"].map((family) => I.plan(ctx({ phase, rising: true, family })).cover), [0, 0, 1, 1, 1, 2], phase);
    for (const deck of [0, 3, 6, null]) {
      const [bare, wet, snow] = [0, 1, 2].map((cover) => I.ART.stand_bay.frames[I.standFrame(deck, cover)]), has = (rows, ch) => rows.slice(4).some((r) => r.slice(3, 13).includes(ch));
      assert.deepEqual([bare, wet, snow].map((r) => has(r, "N")), [false, true, true], `${deck}: the blanket`);
      assert.deepEqual([bare, wet, snow].map((r) => /n{6}/.test(r.join("|"))), [false, false, true], `${deck}: the snow`);
    }
  });
  test("ridden and led horses are slower in the heat, on the flat and on the hill, and slower on a white climb", () => {
    const time = (extra, hx) => I.journey(0, 380, hx, 1, 300, I.plan(ctx(extra))).ts.at(-1);
    for (const hx of [null, 80]) assert.ok(time({ band: "hot" }, hx) > time({}, hx) * 1.1, `the heat, ${hx}`);
    assert.ok(time({ family: "snow" }, 80) > time({}, 80) + 0.5, "the climb");
    assert.equal(time({ family: "snow" }, null), time({}, null), "not on the flat");
  });
  test("the manes are plaited step by step at dawn; a pair that is done makes room for the next, loose again", () => {
    assert.deepEqual([undefined, 0, 1, 2, 3, 4, 5, 6].map(I.nextDeck), [1, 1, 2, 3, 4, 5, 6, 6]);
    assert.deepEqual(I.dawnStart({}), { deck: 0, pair: 0 });
    assert.deepEqual(I.dawnStart({ deck: 3, pair: 1 }), { deck: 3, pair: 1 }, "a pair begun is finished");
    assert.deepEqual(I.dawnStart({ deck: 6, pair: 1 }), { deck: 0, pair: 2 });
    for (const pair of I.PAIRS) for (const coat of pair) assert.equal(I.ART[`stand_${coat}`].frames.length, 24, coat);
    I.PAIRS.forEach((pair, i) => assert.notDeepEqual(pair, I.PAIRS[(i + 1) % I.PAIRS.length], "the next pair looks different"));
  });
  test("the ride takes 13 to 30 s on a card of any width, in any weather", () => {
    const tail = I.offsets(I.TRAIN).at(-1);
    for (const width of [300, 380, 620, 1240, 2500]) for (const extra of [{}, { band: "hot" }, { family: "snow", band: "freezing" }]) for (const at of [0.1, 0.5, 0.9]) {
      const hx = Math.max(8, (width - 224) * at), P = I.plan(ctx(extra)), [l, r] = I.walkway(0, width, hx), j = I.journey(l, r, hx, 1, tail, P);
      assert.ok(j.ts.at(-1) > 13 && j.ts.at(-1) < 30, `${width} px, ${JSON.stringify(extra)}: ${j.ts.at(-1).toFixed(1)} s`);
      assert.ok(l >= 0 && r <= width && j.X1 - tail > hx + 180, "the wagon is past the church");
    }
    // no hill: the led horses, on a card or along the bottom of a wide screen
    for (const width of [300, 1240, 2500]) { const [l, r] = I.walkway(0, width, null); assert.ok(I.journey(l, r, null, -1, 84, I.plan(ctx({ phase: "dusk" }))).ts.at(-1) < 20); }
  });
});

describe("the pictures", () => {
  const count = (rows, ch) => [...rows.join("")].filter((c) => c === ch).length;
  const flowers = (rows) => count(rows, "r") + count(rows, "P") + count(rows, "n");
  test("a horse's mane is loose, then plaited, then gets its flowers; the tail comes last", () => {
    const [loose, begun, plaited, one, two, three, all] = [0, 1, 2, 3, 4, 5, 6].map((deck) => I.horseRows({ deck }));
    assert.deepEqual([loose, begun, plaited].map(flowers), [0, 0, 0]);
    assert.deepEqual([count(loose, "J"), count(begun, "J") > 0, count(plaited, "J") > count(begun, "J")], [0, true, true]);
    const hanging = (rows) => count(rows.slice(6, 10).map((r) => r.slice(12, 16)), "M"); // hair over the neck
    assert.ok(hanging(loose) >= hanging(begun) && hanging(begun) > 6 && hanging(plaited) <= 2, "the loose hair goes into the plaits");
    assert.ok(loose[4][17] === "M" && plaited[4][17] !== "M", "at the ears first");
    assert.ok(flowers(one) > 0 && flowers(two) > flowers(one) && flowers(three) > flowers(two) && flowers(all) > flowers(three));
    const tail = (rows) => rows.slice(8).map((r) => r.slice(0, 2)).join("");
    assert.ok(!tail(three).includes("J") && tail(all).includes("J"), "the tail's plait with the last touch");
  });
  test("nobody has decorated the horse of the small hours; from the morning to the night every horse is", () => {
    const dozing = I.horseRows({ doze: true, deck: 6 });
    assert.deepEqual([flowers(dozing), count(dozing, "J")], [0, 0]);
    assert.deepEqual(I.ART.stand_bay.frames[I.standFrame(null, 0)], dozing);
    for (const [name, a] of Object.entries(I.ART)) if (/^(led|rider|team)_?[a-z]*\d$/.test(name)) for (const f of a.frames) for (const ch of ["J", "r"]) assert.ok(count(f, ch) > 0, `${name}: ${ch}`);
  });
  // every frame of the dance that is drawn: [its places, its swords, its picture]
  const DANCE = I.DANCE_AT.map((o, i) => { const at = I.dancePlaces(o); return { i, ring: !!o.ring, at, swords: I.swordsOf(at, o.ring), rows: I.ART.dancers.frames[i] }; });
  test("the swords link the dancers in every frame: hilt in one hand, point at the next one's, the blade drawn between", () => {
    assert.equal(DANCE.length, I.ART.dancers.frames.length);
    assert.ok(DANCE.filter((d) => d.ring).length === 8);
    for (const { i, ring, at, swords, rows } of DANCE) {
      assert.equal(swords.length, 6);
      swords.forEach((s, k) => {
        const p = at[k], q = at[(k + 1) % 6], own = k === 5 && !ring, by = (m, [x, y]) => Math.abs(x - m.x) === 5 && m.y - y >= 4 && m.y - y <= 6;
        assert.ok(by(p, s.from), `frame ${i}: hilt ${k} beside his chest`);
        if (own) assert.ok(s.to[1] > s.from[1] && s.to[0] === s.from[0], `frame ${i}: the last holds his point down`);
        else assert.ok(by(q, s.to), `frame ${i}: point ${k} beside the next one's chest`);
        // in the picture: the grip, every blade pixel, the point, no gap
        const n = Math.max(Math.abs(s.to[0] - s.from[0]), Math.abs(s.to[1] - s.from[1]));
        assert.ok(n >= 5, `frame ${i}: sword ${k} long enough to see`);
        let blade = 0;
        for (let u = 0; u <= n; u++) {
          const x = Math.round(s.from[0] + ((s.to[0] - s.from[0]) * u) / n), y = Math.round(s.from[1] + ((s.to[1] - s.from[1]) * u) / n), ch = rows[y][x];
          assert.ok("aGSn".includes(ch), `frame ${i}: sword ${k} broken at ${x},${y}: ${ch}`);
          if (ch === "S") blade++;
        }
        assert.ok(blade >= n - 4, `frame ${i}: sword ${k} shows its blade`);
        assert.ok(s.dots.filter((d) => d[2] === "G" && rows[d[1]][d[0]] === "G").length >= 1, `frame ${i}: sword ${k} its guard`);
      });
    }
  });
  test("no sword and nobody else covers a dancer's hat or face, in any frame", () => {
    for (const { i, at, rows } of DANCE) at.forEach((p, k) => {
      for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) if (I.DANCER[y][x] !== ".") assert.equal(rows[p.y - 13 + y][p.x - 4 + x], I.DANCER[y][x], `frame ${i}: dancer ${k}'s head at ${x},${y}`);
      for (const q of at) if (q !== p) assert.ok(Math.abs(q.x - p.x) >= 9 || Math.abs(q.y - p.y) >= 14, `frame ${i}: dancer ${k} stands clear`);
    });
  });
  test("the ring turns by one dancer and starts over without a jump", () => {
    const ring = I.DANCE_AT.filter((o) => o.ring), first = I.dancePlaces(ring[0]), next = I.dancePlaces({ ...ring[0], turn: 1 });
    first.slice(1).forEach((p, i) => assert.deepEqual(next[i], p));
    let was = first;
    for (const o of [...ring.slice(1), { ...ring[0], turn: 1 }]) { const at = I.dancePlaces(o); at.forEach((p, i) => assert.ok(Math.hypot(p.x - was[i].x, p.y - was[i].y) < 7)); was = at; }
  });
  test("the people at dawn stand on the ground beside the horse, whole, both hands at the mane, then at the tail", () => {
    const horse = I.horseRows({ deck: 0 }), mane = (x, y) => [-1, 0, 1].some((dx) => (horse[y] || "")[x + dx] === "M");
    for (const rows of [I.MAN, I.WOMAN]) {
      const hand = (f, x) => rows[f].flatMap((r, y) => (r[x] === "s" ? [y] : []));
      for (const f of [I.FR.up, I.FR.low]) {
        assert.deepEqual([rows[f].length, /k/.test(rows[f].at(-1))], [horse.length, true], "as tall as the horse, his feet on its ground");
        const x0 = I.GROOM.neck / 2 - 5, ys = hand(f, 9);
        assert.ok(ys.length > 0 && ys.every((y) => mane(x0 + 9, y)), `frame ${f}: the hands at the mane`);
        assert.ok(x0 + 9 < 18, "short of the horse's head");
      }
      const x0 = I.GROOM.tail / 2 - 5;
      assert.ok(hand(I.FR.tail, 9).every((y) => horse[y].slice(0, x0 + 11).includes("M")) && hand(I.FR.tail, 9).length, "the hands at the tail");
    }
  });
  test("lit windows are bright, in the tower and the nave, also on the dim hill; nothing else is that bright", () => {
    const dark = I.hillRows({}), lit = I.hillRows({ lit: true });
    assert.deepEqual([count(dark, "L"), count(lit, "L")], [0, I.WINDOWS.reduce((s, [, , w, h]) => s + w * h, 0)]);
    assert.ok(count(lit, "L") >= 40);
    const light = (hex) => [1, 3, 5].reduce((s, i) => s + parseInt(hex.slice(i, i + 2), 16), 0);
    assert.equal(I.DUSK_PAL.L, I.GR_PAL.L);
    for (const ch of new Set(lit.join("").replaceAll(".", "").replaceAll("L", ""))) assert.ok(light(I.DUSK_PAL[ch]) < light(I.DUSK_PAL.L), ch);
    assert.deepEqual(I.ART.hillDusk.frames, I.ART.hill.frames);
  });
  test("the arcade is low: its roof right over the hats of the back row", () => {
    const hat = Math.min(...DANCE.map(({ rows }) => rows.findIndex((r) => r.includes("Q"))));
    assert.ok(I.ARCADE.h - I.DANCE.h + hat <= 8, "at most eight rows over the highest hat");
    assert.ok(I.ARCADE.h <= 38, "it stays under a heading over the row of tiles above its card");
    const rows = I.arcadeRows(), open = rows.slice(I.ARCADE.spring + 1).join("");
    assert.ok([...open].filter((c) => c === ".").length > open.length * 0.85, "open between its pillars");
  });
  test("the arcade's roof and arches clear every hat, whatever the frame", () => {
    const rows = I.arcadeRows(), dx = (I.ARCADE.w - I.DANCE.w) / 2, dy = I.ARCADE.h - I.DANCE.h;
    const pillar = (x) => I.ARCADE.pillars.some(([a, b]) => x >= a && x <= b);
    for (const { i, rows: d } of DANCE) d.forEach((r, y) => [...r].forEach((c, x) => { if (c !== "." && !pillar(x + dx)) assert.equal(rows[y + dy][x + dx], ".", `frame ${i} at ${x},${y}`); }));
  });
  test("the church carries its cross on every hill; the priest only on the ride's", () => {
    for (const snow of [false, true]) {
      const plain = I.hillRows({ snow }), priest = I.hillRows({ snow, priest: true });
      const x = I.HILL.church[0] + 4, ch = [0, 1, 2].map((y) => plain[y].slice(x - 1, x + 2));
      assert.deepEqual(ch, [".C.", "CCC", ".C."], "a plain cross at the very top");
      assert.ok("Vn".includes(plain[3][x]) && plain[10][x] === "U", "on the roof of the tower");
      assert.notDeepEqual(plain, priest);
      assert.deepEqual(I.ART.hill.frames[I.hillFrame(snow, false, true)], priest);
    }
    // the priest in one still picture, his hands together before him
    assert.equal(I.PRIEST.filter((r) => r.includes("s") && !r.includes("z") && !r.includes("k")).length, 2);
    assert.equal(I.PRIEST[7], "QQsssQQ");
  });
  test("the path rises from both ends; the knoll stands behind it", () => {
    assert.equal(I.pathHeight(0), 0);
    assert.equal(I.pathHeight(I.HILL.w), 0);
    assert.equal(I.pathHeight(I.HILL.w / 2), I.HILL.path);
    assert.ok(I.knollHeight(I.HILL.church[0] + 10) > I.HILL.path);
  });
  test("a dozing horse hangs its head lower than a standing one, the eye shut", () => {
    const top = (rows) => rows.findIndex((r) => r.includes("c"));
    assert.ok(top(I.horseRows({ doze: true })) > top(I.horseRows({})) + 3);
  });
  test("breath starts just ahead of a horse's muzzle, not at the man who leads it", () => {
    const art = ([dx, dy], rows) => [(dx + rows[0].length + 1) / 2 - 0.5, dy / 2 - 1]; // px from the middle and the top → the picture's own pixels
    const near = (rows, [x, y], chars) => { for (let k = 0; k <= 3; k++) for (const v of [-1, 0, 1]) { const c = (rows[Math.round(y) + v] || "")[Math.floor(x) - k]; if (c && c !== ".") return chars.includes(c); } return false; };
    const led = I.ledRows(0, "c", "D", false), horse = I.MUZZLE.leader;
    assert.ok(near(led, art(horse, led), "ca"), "the led horse's muzzle");
    assert.ok(art(horse, led)[0] < 28, "short of the man's face");
    const rider = I.riderRows(0, "c", "D", false);
    assert.ok(near(rider, art(I.MUZZLE.rider, rider), "ca"), "a ridden horse's");
    const team = I.teamRows(0, false);
    for (const m of I.MUZZLE.team) assert.ok(near(team, art(m, team), "qha"), "the team's");
  });
  test("the column keeps its order, nobody on top of another; the wagon up to its team", () => {
    const at = I.offsets(I.TRAIN);
    assert.equal(at[0], 0);
    for (let i = 1; i < at.length; i++) assert.ok(at[i] > at[i - 1] + 30, `member ${i}`);
    assert.equal(I.TRAIN.at(-1).name, "wagon");
  });
});
