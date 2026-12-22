// Pfingstritt (Germany, Bavaria): Whit Monday, no lead-up or afterglow; the
// scene per time of day, the morning's ride out and return in turn; the
// file's order and length; the cross in one piece, the bowed heads; only men
// ride; the tiny wreath of gold and silver wire; the town; the weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "pfingstritt-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (c, extra, step) => I.plan(ctx({ phase: CELLS[c][0], rising: CELLS[c][1], ...extra }), step);
const has = (rows, ch) => rows.some((r) => r.includes(ch));
const width = (row, ch) => row.lastIndexOf(ch) - row.indexOf(ch) + 1;
const RIDERS = ["r_cross", "r_lantern", "r_priest", ...I.RIDER_LOOKS.map((_, i) => `r_rider${i}`)];

describe("Pfingstritt on the calendar", () => {
  test("2027 to 2031: Whit Monday alone, nothing on the Sunday or the Tuesday", () => {
    for (const [y, m, d] of [[2027, 5, 17], [2028, 6, 5], [2029, 5, 21], [2030, 6, 10], [2031, 6, 2]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      const n = T.DAY.num(y, m, d);
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y}: Whit Sunday`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y}: the Tuesday`);
    }
  });
  test("the facts: Germany, Bavaria, 0.3.4, no lead-up and no afterglow", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Kötztinger Pfingstritt", "Pfingsthochzeit"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
  });
});

describe("the story", () => {
  test("the scene table: the dozing horse, the ribbons, the ride then the return, the wreath then the walk, the window", () => {
    assert.deepEqual(CELLS.map((_, c) => at(c).scene), ["rest", "deck", "back", "walk", "window", "window"]);
    assert.deepEqual(CELLS.map((_, c) => at(c).opener), [undefined, undefined, "ride", "wreath", undefined, undefined]);
  });
  test("the morning's file rides out and comes back in turn; the other scenes do not change", () => {
    assert.deepEqual([0, 1, 2, 3].map((s) => at(2, {}, s).play), ["ride", "back", "ride", "back"]);
    for (const c of [0, 1, 3, 4, 5]) assert.equal(at(c, {}, 0).play, at(c, {}, 1).play);
  });
  test("the town, its houses and garlands: at the return and in the afternoon, never on the prayer ride through the valley", () => {
    assert.equal(at(2, {}, 0).town, false);
    assert.equal(at(2, {}, 1).town, true);
    assert.deepEqual([0, 1, 3, 4, 5].map((c) => at(c).town), [false, false, true, false, false]);
  });
  test("the file: the cross at its head, then the lantern, then the priest, then riders", () => {
    assert.deepEqual(I.fileOf(6), ["cross", "lantern", "priest", "rider", "rider", "rider"]);
  });
  test("a long file on any road, more than a phone holds at once: 8 to 12, on a desktop at a mild 16° at least 10", () => {
    for (const len of [150, 366, 800, 1232]) for (const speed of [38, 46]) for (const gap of [58, 68]) {
      const n = I.ridersFor(len, gap, speed);
      assert.ok(n >= 8 && n <= 12, `${len}: ${n}`);
    }
    assert.ok(I.ridersFor(1208, 68, 46) >= 10);
    assert.ok((I.ridersFor(366, 68, 46) - 1) * 68 > 366, "longer than a phone's road");
  });
  test("drawn up on the square, everyone stands on it, one behind the other, the cross ahead", () => {
    for (const len of [80, 150, 260, 366, 792]) for (const d of [1, -1]) {
      const n = I.standFor(len, 62), at = I.standAt(100, 100 + len, n, 62, d);
      assert.equal(at.length, n);
      for (const x of at) assert.equal(I.visAt({ x0: 100, x1: 100 + len }, x), 1, `${len}: ${x} is on the square`);
      for (let i = 1; i < n; i++) assert.ok(d * (at[i - 1] - at[i]) >= 60);
    }
    assert.equal(I.standFor(792, 62), 7);
  });
  test("nothing is seen past the road's ends", () => {
    const line = { x0: 40, x1: 240 };
    for (const x of [0, 40, 53, 227, 240, 300]) assert.equal(I.visAt(line, x), 0, `${x}`);
    for (const x of [74, 140, 206]) assert.equal(I.visAt(line, x), 1, `${x}`);
  });
});

describe("the weather", () => {
  test("capes in rain, storm, snow and exceptional weather; the ride goes on in all of them", () => {
    for (const family of ["rain", "storm", "snow", "exceptional"]) {
      assert.equal(at(2, { family }).cape, true, family);
      assert.equal(at(2, { family }).play, "ride", family);
    }
    for (const family of ["clear", "partly", "cloudy", "fog"]) assert.equal(at(2, { family }).cape, false, family);
  });
  test("fog closes the file up and lights the lantern; heat slows it and brings the shade; cold shows breath", () => {
    assert.ok(at(2, { family: "fog" }).gap < at(2).gap);
    assert.equal(at(2, { family: "fog" }).glow, true);
    assert.equal(at(2).glow, false);
    assert.ok(at(2, { band: "hot" }).speed < at(2).speed);
    assert.equal(at(2, { band: "hot" }).shade, true);
    assert.equal(at(2, { band: "hot" }, 1).shade, false, "not in the town");
    assert.equal(at(2).shade, false);
    assert.equal(at(2, { band: "cold" }).breath, true);
    assert.equal(at(2, { band: "freezing" }).breath, true);
    assert.equal(at(2).breath, false);
  });
  test("the pennants: flutter in a breeze, stream in wind and storm, hang in rain, each a picture of its own", () => {
    assert.equal(at(3).pennant, -1);
    assert.equal(at(3, { condition: "windy", family: "cloudy" }).pennant, 2);
    assert.equal(at(3, { condition: "lightning", family: "storm" }).pennant, 2);
    assert.equal(at(3, { condition: "rainy", family: "rain" }).pennant, 3);
    for (const n of ["garland", "house0", "house1", "house2"]) assert.equal(new Set(I.ART[n].frames.map((f) => f.join("\n"))).size, 4, n);
  });
  test("snow lies on each kind of rider by its own shape: on the priest's hair, on the cross's arms, never beside a head", () => {
    for (const [k, body] of [["cross", "r_cross"], ["lantern", "r_lantern"], ["priest", "r_priest"], ["rider", "r_rider0"]]) {
      I.ART[`${k}RideSnow`].frames.forEach((f, i) => {
        const b = I.ART[body].frames[i];
        assert.ok(has(f, "n"), k);
        f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "n") assert.notEqual((b[y - 1] || "")[x - 1], ".", `${k}: snow on nothing at ${x},${y}`); }));
      });
    }
    const arms = I.ART.crossRideSnow.frames[0][4];
    assert.ok(width(arms, "n") >= 7, "on the cross's arms");
  });
});

describe("the pictures", () => {
  test("only men ride: no rider picture has the bride's colours; the couple has them and a young man's", () => {
    for (const k of RIDERS) for (const f of I.ART[k].frames) assert.ok(!has(f, "B") && !has(f, "D"), k);
    for (const f of I.ART.couple.frames) assert.ok(has(f, "B") && has(f, "J"));
  });
  test("the cross: arms seven wide above every hat, on a pole, the upper arm longer than one pixel, the same on every frame", () => {
    const top = (rows) => rows.findIndex((r) => /[^.]/.test(r));
    const f = I.ART.r_cross.frames, head = f.map((r) => r.slice(0, 5));
    const bar = f[0].findIndex((r) => width(r, "b") === 7 && /b{7}/.test(r));
    assert.ok(bar >= 2 && bar < top(I.ART.r_rider0.frames[0]), "above the hats");
    assert.equal(f[0].slice(0, 8).filter((r) => /b{3,}/.test(r)).length, 1, "one bar of even thickness");
    for (const h of head) assert.deepEqual(h, head[0], "in one piece as it moves");
  });
  test("every rider's head is bowed: the face low under the crown, the brim down in front, and nobody bobs as he rides", () => {
    for (const k of RIDERS) {
      const frames = I.ART[k].frames, f = frames[0], ys = f.map((r, y) => [y, r.slice(8, 17)]).filter(([, r]) => r.includes("s")).map(([y]) => y);
      const hat = f.findIndex((r) => /[Ha]/.test(r.slice(8, 17)));
      assert.ok(ys[0] - hat >= 3, `${k}: the face starts ${ys[0] - hat} rows under the crown`);
      if (k !== "r_priest") {
        const brim = (x) => f.findIndex((r) => r[x] === "k");
        assert.ok(brim(16) - brim(9) >= 2, `${k}: the brim tipped down`);
      }
      for (const g of frames) assert.deepEqual(g.slice(0, 12), f.slice(0, 12), `${k}: a steady seat`);
    }
  });
  test("the priest on foot wears a long robe to his shoes under the white, no trouser legs", () => {
    for (const f of I.ART.priest.frames) {
      assert.ok(!has(f, "T"));
      for (const y of [15, 16, 17, 18]) assert.match(f[y], /^\.*K{6,8}\.*$/);
    }
  });
  test("the young man bows over the wreath with his hand still out", () => {
    const g = I.ART.groom.frames, hand = (f) => f[10].lastIndexOf("s");
    assert.equal(hand(g[I.PF_FR.receive]), hand(g[I.PF_FR.reach]));
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(g[I.PF_FR.receive]) >= top(g[I.PF_FR.reach]) + 2);
  });
  test("the wreath: five pixels across in the hand, six on the cushion, open in the middle, of both gold and silver wire", () => {
    const w = I.ART.wreath.frames[0], wire = w.map((r) => r.replace(/X/g, "."));
    const cols = wire.flatMap((r) => [...r].map((c, x) => (c !== "." ? x : -1)).filter((x) => x >= 0));
    assert.equal(Math.max(...cols) - Math.min(...cols) + 1, 5);
    assert.equal(w[3][3], ".", "open");
    for (const [name, ch] of [["wreath", "GS"], ["window", "GS"], ["close", "xq"]]) for (const c of ch) assert.ok(has(I.ART[name].frames[0], c), name);
    const cushion = I.ART.window.frames[0].filter((r) => /[GS]/.test(r));
    assert.ok(Math.max(...cushion.map((r) => width(r, r.match(/[GS]/)[0]))) <= 6);
    assert.ok(I.GLINT_MS * 0.4 >= 2000, "a glint takes two seconds or more to come up");
  });
  test("the garland hangs above the walkers' heads", () => {
    const people = I.ART.couple.frames[0].length + 2;
    for (const f of I.ART.garland.frames) {
      const low = f.length - 1 - [...f].reverse().findIndex((r) => /[ryev]/.test(r));
      assert.ok(f.length - low > people, `${f.length - low} rows clear`);
    }
  });
  test("the pennants are plain and of many colours", () => {
    for (const f of I.ART.garland.frames) assert.ok(["r", "y", "e", "v"].every((c) => has(f, c)));
  });
  test("the lads wear different coats", () => {
    assert.equal(new Set(I.LADS.map((k) => I.ART[k].frames[0].join())).size, 3);
  });
  test("dozing, the horse lets its neck down and hangs its head clear of its legs", () => {
    const doze = I.horseRows({ pose: 2 }), up = I.horseRows({ pose: 0 });
    assert.ok(doze.slice(0, 6).every((r) => !/[^.]/.test(r)));
    assert.ok(up.slice(0, 4).some((r) => /[^.]/.test(r)));
    for (const y of [12, 13, 14]) assert.match(doze[y].slice(17), /^.?\.{2,}[a-z@]/, `row ${y}: a gap before the head`);
  });
  test("the resting horse stands under the tree's crown", () => {
    const f = I.ART.shade.frames[0], crown = f.slice(0, 14).map((r) => [r.search(/[Fef]/), Math.max(r.lastIndexOf("F"), r.lastIndexOf("e"), r.lastIndexOf("f"))]).filter(([a]) => a >= 0);
    const l = Math.min(...crown.map((c) => c[0])), r = Math.max(...crown.map((c) => c[1]));
    f.slice(19).forEach((row) => { const a = row.search(/[^.]/), b = row.length - 1 - [...row].reverse().join("").search(/[^.]/); assert.ok(a >= l && b <= r); });
  });
});

describe("the road", () => {
  const card = (l, r, top) => ({ l, r, top, width: r - l, el: {} });
  const cards = [card(32, 220, 173), card(228, 416, 173), card(448, 636, 173), card(32, 416, 600)];
  test("cards side by side make one road; cards far apart or lower do not", () => {
    const rows = I.rowsOfCards(cards);
    assert.equal(rows.length, 2);
    assert.deepEqual([rows[0].l, rows[0].r, rows[0].top], [32, 636, 173]);
    assert.equal(I.rowsOfCards([card(0, 100, 50), card(200, 300, 50)]).length, 2);
  });
  test("the road is the widest row with the room asked for, over whole cards", () => {
    const road = I.roadOf(cards, 52, 117, 800);
    assert.deepEqual([road.x0, road.x1, road.y, road.cards.length], [36, 632, 173, 3]);
    const town = I.roadOf(cards, 52, 117, 800, 500);
    assert.deepEqual([town.x0, town.x1, town.cards.length], [36, 412, 2], "a shorter road ends at a card's end");
    assert.equal(I.roadOf(cards, 118, 117, 800).y, 600, "the wreath needs more room above");
    assert.equal(I.roadOf([card(0, 2000, 300)], 52, 100, 800).x1 + 4, I.ROAD_MAX.valley);
    assert.equal(I.roadOf([], 52, 100, 800), null);
  });
  test("a house and a garland on each wide card; by turns on narrow ones", () => {
    const wide = [card(0, 380, 9), card(400, 780, 9)], small = [card(0, 180, 9), card(190, 370, 9), card(380, 560, 9)];
    assert.deepEqual([I.housesOn(wide).length, I.garlandsOn(wide).length], [2, 2]);
    assert.deepEqual([I.housesOn(small).map((c) => c.l), I.garlandsOn(small).map((c) => c.l)], [[0, 380], [190]]);
  });
});
