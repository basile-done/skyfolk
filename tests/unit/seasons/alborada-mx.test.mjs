// La Alborada: the Saturday on or after 28 September with the Friday before,
// the sequence of each part of the day, the weather, the places on every card
// width and the rules of the art (large many-pointed stars, both hands on the
// pole, nobody's foot above the ground).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "alborada-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (part, k, extra = {}) => ({ part, dayIndex: 0, family: "clear", temperature: 14, phase: CELLS[k][0], rising: CELLS[k][1], ...extra });
const plans = (part, k) => [0, 1, 2].map((n) => I.planOf(at(part, k), { n: { [`${part}-${k}`]: n } }).scene);

describe("La Alborada on the calendar", () => {
  test("2027 to 2031: the Saturday on or after 28 September, and the Friday", () => {
    for (const [y, m, d] of [[2027, 10, 2], [2028, 9, 30], [2029, 9, 29], [2030, 9, 28], [2031, 10, 4]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      const fri = new Date(Date.UTC(y, m - 1, d - 1)), thu = new Date(Date.UTC(y, m - 1, d - 2)), sun = new Date(Date.UTC(y, m - 1, d + 1));
      assert.deepEqual(beat(y, fri.getUTCMonth() + 1, fri.getUTCDate()), [ID, "lead", 0]);
      assert.equal(beat(y, thu.getUTCMonth() + 1, thu.getUTCDate()), null);
      assert.equal(beat(y, sun.getUTCMonth() + 1, sun.getUTCDate()), null);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "La Alborada");
    assert.deepEqual([...S.cultures], ["mexico"]);
    assert.deepEqual([].concat(S.region), ["Guanajuato"]);
    assert.equal(S.since, "0.3.7");
    assert.equal(S.version, undefined);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
  });
});

describe("the story", () => {
  test("the Friday: the empty square, the making, the bands, the lighting", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((k) => plans("lead", k)[0]), ["square-asleep", "square-asleep", "making", "making", "bands"]);
    assert.deepEqual(plans("lead", 5), ["bands", "lighting", "bands"]);
  });
  test("the Saturday: the stars in the small hours, then the bell, daybreak, sleep, evening", () => {
    assert.deepEqual([...I.sceneOf(at("day", 0))], ["stars-in", "the-bell", "after-bell"]);
    assert.deepEqual([1, 2, 3, 4, 5].map((k) => plans("day", k)[0]), ["daybreak", "asleep", "asleep", "square-evening", "square-evening"]);
  });
  test("every scene named is built", () => {
    for (const part of ["lead", "day"]) for (let k = 0; k < 6; k++) for (const s of I.sceneOf(at(part, k))) assert.equal(typeof I.SCENES[s], "function", s);
  });
  test("weather: hoods in rain, arcades in storm, blankets under 6 degrees, heat from 24", () => {
    assert.equal(I.weatherOf(at("day", 0, { family: "rain" })).wear, "rain");
    assert.equal(I.weatherOf(at("day", 0, { family: "storm" })).storm, true);
    assert.equal(I.weatherOf(at("day", 0, { temperature: 5 })).wear, "cold");
    assert.equal(I.weatherOf(at("day", 0, { temperature: 6 })).wear, "");
    assert.equal(I.weatherOf(at("day", 0, { family: "snow", temperature: -2 })).wear, "snow");
    assert.equal(I.weatherOf(at("day", 0, { temperature: 24 })).wear, "hot");
  });
});

describe("the stars and their carriers", () => {
  const clear = { family: "clear" };
  const carriers = (R, size, w = clear) => I.cast({ R, size, w });
  const WEATHERS = [clear, { rain: true }, { rain: true, storm: true }, { wind: true }, { hot: true }, { snow: true, cold: true }, { fog: true }];
  const WIDTHS = [...Array.from({ length: 79 }, (_, i) => 150 + i * 7).map((R) => [R, I.sizeOf(R, false)]), ...[312, 352, 382, 500].map((R) => [R, "edge"])];
  // stage px of a figure's face (eyes to mouth), a star's paper in a pose
  const faceOf = (x, foot, child) => { const up = child ? 24 : 34; return { l: x - 6, r: x + 5, t: foot - up, b: foot - up + 5 }; };
  const paper = (s, pose) => {
    const n = I.POINTS[s.kind], r = s.tier === "G" ? 8 : 11, rows = I.starRows(n, r, "lit"), [cx, cy] = I.starSpot(s.tier, pose), h = (rows.length - 1) / 2, px = [];
    rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") px.push([s.x + (cx + x - h - I.CX) * 2, s.y + (cy + y - h - 64) * 2]); }));
    return px;
  };
  const hits = (px, f) => px.some(([x, y]) => x + 1 >= f.l && x <= f.r && y + 1 >= f.t && y <= f.b);
  test("six, eight or twelve points, eight colours", () => {
    assert.ok(Object.values(I.POINTS).every((n) => [6, 8, 12].includes(n)));
    assert.equal(Object.keys(I.STAR_KINDS).length, 8);
    assert.equal(I.POINTS.red, 8);
    assert.equal(I.POINTS.orange, 6);
  });
  test("among eight stars eight colours, green too; of a dozen none more than twice, never two alike side by side", () => {
    for (const [R, size] of WIDTHS) for (const w of WEATHERS) {
      const k = carriers(R, size, w).map((s) => s.kind), most = Math.max(...k.map((a) => k.filter((b) => b === a).length));
      assert.ok(most <= (k.length <= 8 ? 1 : 2), `${R} ${size} ${JSON.stringify(w)}: ${k}`);
      assert.ok(k.every((a, i) => a !== k[i + 1]), `${R}: ${k}`);
      if (k.length >= 3) assert.ok(k.includes("green"));
    }
  });
  test("a dozen on the widest card, fewer on smaller ones, one each", () => {
    assert.equal(carriers(600, "wide").length, 12);
    assert.ok(carriers(370, "wide").length >= 8);
    assert.equal(carriers(240, "mid").length, 3);
    // the narrowest card: the grandfather's star at full height, the girl's small one
    assert.deepEqual(carriers(160, "narrow").map((s) => [s.who, s.tier]), [["girl", "G"], ["grandpa", "A"]]);
    assert.ok(carriers(390, "edge").length <= 6 && carriers(390, "edge").length >= 5);
  });
  test("the grandfather with the red star, the girl of eleven with the small orange one", () => {
    // both on every width and in every weather, each person once
    for (const [R, size] of WIDTHS) for (const w of WEATHERS) {
      const c = carriers(R, size, w);
      assert.equal(c.find((s) => s.who === "grandpa").kind, "red");
      assert.equal(c.find((s) => s.who === "girl").kind, "orange");
      assert.equal(new Set(c.map((s) => s.who)).size, c.length, `${R} ${size}`);
    }
    assert.ok(I.starRows(6, 8, "lit").length < I.starRows(8, 11, "lit").length);
  });
  test("nobody walks past anybody: the places do not cross", () => {
    for (const [R, size] of WIDTHS) for (const w of WEATHERS) {
      const c = carriers(R, size, w), xs = c.map((s) => s.x);
      assert.deepEqual([...xs], [...xs].sort((a, b) => a - b));
      // from the left the innermost first, from the right too
      for (const side of [-1, 1]) { const r = c.filter((s) => s.side === side).map((s) => s.rank); assert.deepEqual([...r].sort((a, b) => a - b), side < 0 || size === "edge" ? (size === "edge" ? r : [...r].reverse()) : r); }
    }
  });
  test("every foot is on one of the square's rows, never above the ground", () => {
    for (const [R, size] of WIDTHS) for (const w of WEATHERS) for (const s of I.slots({ R, size, w })) {
      assert.ok([I.FOOT, I.MID].includes(s.y), `${s.y}`);
      assert.ok(s.y > I.PAVE && s.y <= I.STAGE_H);
    }
    assert.ok(I.BACK > I.PAVE);
  });
  test("no star before a face: gathered, lifted, dipped, leaning, lowered, over a shoulder", () => {
    for (const [R, size] of WIDTHS) for (const w of WEATHERS) {
      const c = carriers(R, size, w), lay = I.layoutOf(R, size, w), foot = size === "edge" ? I.FOOT : I.BACK;
      const front = c.map((s) => faceOf(s.x, s.y, s.who === "girl"));
      const back = [...lay.bands.flat(), ...lay.crowd.filter((p) => p[2] !== "umb").map((p) => p[1]), lay.home].map((x) => faceOf(x, foot));
      for (const s of c) for (const pose of ["stand", "up", ...(w.wind ? ["lean0", "lean1"] : []), ...(s.who === "girl" ? ["yawn"] : []), "blow", ...(s.x < R / 2 && size !== "edge" ? ["overl0", "overl0h"] : ["overr0", "overr0h"])]) {
        const px = paper(s, pose), seen = /blow|over/.test(pose) ? front : [...front, ...(pose === "yawn" ? back.slice(0, -1) : back)]; // singers show their backs; the neighbour has left her place when the star dips
        seen.forEach((f, i) => assert.ok(!hits(px, f), `${R} ${size} ${JSON.stringify(w)} ${s.who} ${pose} over face ${i}`));
      }
    }
  });
  test("the crowd stands behind the carriers, never before one", () => {
    for (const [R, size] of WIDTHS) for (const w of WEATHERS) {
      const lay = I.layoutOf(R, size, w);
      for (const p of lay.crowd) assert.ok((p[2] === "umb" ? I.MID : I.BACK) < I.FOOT);
      // and everybody of the back row is seen: no pole before a face
      if (size !== "edge") for (const x of [...lay.bands.flat(), ...lay.crowd.map((p) => p[1]), lay.home]) for (const q of lay.poles) assert.ok(x + 6 < q || x - 6 > q + 3, `${R} ${size} ${JSON.stringify(w)} ${x} ${q}`);
    }
  });
  // the pixels of a figure's own grid, on the stage, its feet at (x, foot)
  const at2 = (x, foot, col, row) => [x + (col - I.CX) * 2, foot + (row - 64) * 2];
  const POSE = (who, p) => I.person(who, { ...I.FIG_POSES[p], hands: I.FIG_POSES[p].hands || [[-6, 6], [5, 6]] });
  test("a hand on the pole he steadies: on the wood, in every wind and on the girl's pole as it tips", () => {
    for (const [who, tier, pose, hold, foot] of [["carA", "A", "stand", "holdl", 2], ["carA", "B", "lean0", "holdl", 2], ["carA", "C", "lean1", "holdl", 2], ["girl", "G", "lean0", "holdg", 1], ["girl", "G", "yawn", "holdtip", 1], ["girl", "G", "stand", "holdh", 1]]) {
      const c = I.carrier(who, tier, pose, ""), h = POSE("neighbour", hold), [dx, dy] = I.FIG_POSES[hold].hands[0];
      const row = 50 + dy, col = I.CX + dx, [x, y] = at2(I.HOLD_DX, I.FOOT - foot, col, row);
      assert.equal(h[row][col], "s", `${hold}: a hand`);
      const cc = I.CX + x / 2, rr = Math.round((y - I.FOOT) / 2) + 64;
      assert.ok([0, 1].some((a) => [0, 1].some((b) => /[tT]/.test((c[rr + b] || "")[cc + a] || ""))), `${who} ${tier} ${pose} ${hold}: no wood under the hand`);
      // and the carrier's two hands are free of it
      assert.ok(![0, 1].some((a) => [0, 1].some((b) => c[rr + b][cc + a] === "s")), `${pose}: on the carrier's own hand`);
    }
  });
  test("the workshop: the girl holds the pot, his brush goes into the glue, glue on the fingers", () => {
    const pot = POSE("girl", "pot"), dip = POSE("grandpa", "dip1"), glue = [], brush = [];
    pot.forEach((r, y) => [...r].forEach((ch, x) => { if (/[gS]/.test(ch) && x < I.CX - 4) glue.push(at2(I.MAKE.girl, I.FOOT - 2, x, y).join()); }));
    dip.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "g" && x >= I.CX + 6 && y > 54) brush.push(at2(I.MAKE.grandpa, I.MID - 4, x, y)); }));
    assert.ok(glue.length > 20 && brush.length > 0);
    assert.ok(brush.some((p) => glue.includes(p.join())), "the brush reaches the glue");
    for (const p of ["pot", "potb"]) assert.ok(!/[rR]/.test(POSE("girl", p).join("")), "no red sheet before the girl");
    for (const [w, p] of [["grandpa", "gluey"], ["daughter", "gave"], ["girl", "pot"]]) assert.ok(/g/.test(POSE(w, p).join("")), `${w}: glue on the fingers`);
  });
  test("the cup goes from hand to hand: where he holds it out she takes it", () => {
    const cup = (who, p, x) => { const q = []; POSE(who, p).forEach((r, y) => [...r].forEach((ch, c) => { if (ch === "~") q.push(at2(x, I.FOOT - 1, c, y).join()); })); return q; };
    const a = cup("vendor", "voffer", I.SELL.v);
    assert.ok(a.length === 3);
    assert.deepEqual(a, cup("crowdD", "ctake", I.SELL.c));
    // at every step exactly one of the two has it
    for (const [v, c] of I.SELLING) assert.equal(cup("vendor", v, 0).length + cup("crowdD", c, 0).length, 3, `${v} ${c}`);
  });
  test("the clear sheet: peaks and slack over the upper points, no closed round, the lower points bare", () => {
    for (const n of [6, 8, 12]) {
      const [fill, edge] = I.coverRows(n, 11), star = I.starRows(n, 11, "lit"), cols = fill[0].length, mid = (cols - 1) / 2;
      const first = Array.from({ length: cols }, (_, x) => fill.findIndex((r) => r[x] === "a")), ends = first.filter((y, x) => y >= 0 && y !== first[x - 1]), peaks = ends.filter((y, i) => y < (ends[i - 1] ?? 99) && y < (ends[i + 1] ?? 99)).length;
      assert.ok(peaks >= 3, `${n}: ${peaks} peaks`);
      const bare = [0, 0];
      star.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== "." && (fill[y + 15 - 12] || "")[x + mid - 12] !== "a" && y > 12) bare[x < 12 ? 0 : 1]++; }));
      assert.ok(bare.every((b) => b >= 2), `${n}: a lower point shows on each side (${bare})`);
      assert.ok(edge.some((r) => r.includes("ddddd")), "a string");
    }
  });
  test("walking home the pole lies on the shoulder, the star behind, one hand on it", () => {
    for (const tier of ["A", "B", "G"]) {
      assert.ok(I.starSpot(tier, "overl0")[0] > I.CX + 12); // to the left: the star on the right
      assert.ok(I.starSpot(tier, "overr0")[0] < I.CX - 12);
      assert.ok(I.starSpot(tier, "overl0")[1] - I.starSpot(tier, "overl0h")[1] >= 11 && I.starSpot(tier, "overr0")[1] - I.starSpot(tier, "overr0h")[1] >= 11); // every second star higher
    }
  });
});

describe("the church, the bell tower, the house", () => {
  test("the church stands in the right half, whole on the card, its bell free of stars", () => {
    for (let R = 300; R <= 700; R += 7) for (const w of [{}, { rain: true }, { wind: true }, { hot: true }, { rain: true, storm: true }]) {
      const c = I.layoutOf(R, "wide", w).c;
      assert.ok(c >= R / 2 && c + I.CH_HALF <= R, `${R}: ${c}`);
      for (const s of I.slots({ R, size: "wide", w })) assert.ok(Math.abs(s.x + 14 - c) >= 15, `${R} ${JSON.stringify(w)}: a star before the bell`);
    }
  });
  test("church and tower are whole: a foot as low as the ground, a bell in both", () => {
    for (const tower of [false, true]) {
      const rows = I.churchRows(tower);
      assert.match(rows[rows.length - 1], /b{20}/);
      assert.ok(rows[20].includes("d".repeat(13)), "the opening");
    }
    assert.ok(I.churchRows(false).length * 2 <= 164 * 0.78, "about a quarter lower than it was");
    for (const size of ["wide", "mid", "narrow"]) assert.equal(I.churchTop(size) + (I.churchRows(true).length + 2) * 2, I.PAVE + 4);
    assert.equal(I.churchTop("edge") + (I.churchRows(true).length + 2) * 2, I.FOOT + 2);
  });
  test("the girl points at the star on the balcony, her mother never between", () => {
    for (const [R, size] of [[384, "wide"], [224, "mid"], [160, "narrow"], [382, "edge"]]) { const h = I.houseAt(R, size); assert.ok(h - 30 >= 0 && h + 30 <= R, `${size}`); }
  });
  test("looking up is a pose of its own for carriers, players and the crowd", () => {
    assert.ok(I.CARRY_POSES.includes("gaze") && I.PLAY_POSES.includes("lowup") && I.POSE_NAMES.includes("holdlup"));
    assert.notDeepEqual(I.carrier("carC", "B", "gaze", ""), I.carrier("carC", "B", "stand", ""));
  });
});
