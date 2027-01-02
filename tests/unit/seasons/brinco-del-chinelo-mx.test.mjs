// Brinco del Chinelo: the three days before Ash Wednesday; which scene plays
// when and in what turns, the weather's choices, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "brinco-del-chinelo-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const turns = (d, i, n = 5) => Array.from({ length: n }, (_, k) => I.sceneAt(ctx({ dayIndex: d, phase: CELLS[i][0], rising: CELLS[i][1] }), k));

describe("Brinco del Chinelo on the calendar", () => {
  test("2027 to 2031: the Sunday before Ash Wednesday to Shrove Tuesday, nothing before or after", () => {
    for (const [y, m, d] of [[2027, 2, 7], [2028, 2, 27], [2029, 2, 11], [2030, 3, 3], [2031, 2, 23]]) {
      const at = (k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return beat(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()); };
      assert.equal(at(-1), null);
      for (let k = 0; k < 3; k++) assert.deepEqual(at(k), [ID, "day", k]);
      assert.equal(at(3), null);
    }
  });
  test("Morelos, Mexico, the other names", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Morelos"]);
  });
});

describe("the plan of the days", () => {
  test("Sunday", () => {
    assert.deepEqual(turns(0, 0, 2), ["hats-waiting", "hats-waiting"]);
    assert.deepEqual(turns(0, 1, 2), ["dressing", "dressing"]);
    assert.deepEqual(turns(0, 2), ["band-first", "brinco", "pull-in", "brinco", "pull-in"]);
    assert.deepEqual(turns(0, 3), ["brinco", "pull-in", "rest", "brinco", "pull-in"]);
    assert.deepEqual(turns(0, 4, 3), ["brinco", "lamps-on", "brinco"]);
    assert.deepEqual(turns(0, 5, 3), ["brinco", "home", "brinco"]);
  });
  test("Monday", () => {
    assert.deepEqual(turns(1, 2, 4), ["brinco", "little-one", "pull-in", "brinco"]);
    assert.deepEqual(turns(1, 3, 4), ["brinco", "rest", "little-one", "brinco"]);
  });
  test("Shrove Tuesday", () => {
    assert.deepEqual(turns(2, 2, 3), ["brinco", "little-one", "pull-in"]);
    assert.deepEqual(turns(2, 3, 3), ["brinco", "pull-in", "rest"]);
    assert.deepEqual(turns(2, 4, 3), ["brinco", "lamps-on", "lamps-on"]);
    assert.deepEqual(turns(2, 5, 3), ["last-round", "home", "home"]);
  });
  test("weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).rain, p({}).storm, p({}).cold, p({}).hot, p({}).dusty], [false, false, false, false, false]);
    assert.equal(p({ family: "rain", condition: "rainy" }).rain, true);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ temperature: 7 }).cold, true);
    assert.equal(p({ temperature: 28 }).hot, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(p({ dayIndex: 1 }).dusty, true);
  });
  test("the strut's plumes: red, yellow, green; the stage's kinds", () => {
    assert.deepEqual(I.STRUT_ORDER, ["red", "yellow", "green"]);
    assert.deepEqual([90, 180, 260, 300, 400].map(I.stageKind), ["one", "two", "mid", "square", "square"]);
  });
});

describe("the chinelo's sprites", () => {
  const rows = (name, f) => I.ART[name].frames[f];
  const { CF, DANCERS, SIT_GAP } = I;
  const top = (r, chars) => r.findIndex((row) => [...row].some((c) => chars.includes(c)));
  const last = (r, ch) => r.reduce((a, row, y) => (row.includes(ch) ? y : a), -1);
  const count = (r, chars) => r.join("").split("").filter((c) => chars.includes(c)).length;
  const n_ = (o) => Math.max(...Object.values(o)) + 1;
  const names = Array.from({ length: 7 }, (_, d) => ["plain", "wet", "windL", "windR", "up"].map((k) => `c${d}${k}`)).flat();
  test("seven dancers, each with every frame of CF in every weather, all on one grid", () => {
    const n = Math.max(...Object.values(CF)) + 1;
    for (const k of [...names, "sredplain", "c0plainwarm", "c3wetwarm"]) {
      assert.equal(I.ART[k].frames.length, k.includes("wet") ? 3 * n : n, k); // wet: each frame again with a strand over the nose, and with its plumes thrown up
      for (const f of I.ART[k].frames) assert.ok(f.length === 41 && f.every((r) => r.length === 37), k);
    }
  });
  test("the mask has blue eyes, a hard rim and a dark beard in every dancing frame; no bare skin", () => {
    for (let f = 0; f < n_(CF); f++) for (const k of ["c1plain", "c1wet", "c1windL"]) {
      const s = rows(k, f).join("");
      assert.ok(s.includes("i") && s.includes("z") && s.includes("R"), `${k} ${f}`);
      assert.ok(!s.includes("m"), `skin in ${k} ${f}`);
    }
  });
  test("the beard's point leaves the chin and rises clear of the mask's rim", () => {
    const r = rows("c0plain", CF.stand), y = r.findIndex((row) => /R.*R/.test(row) && /i/.test(row)) + 3; // under the eyes
    const point = r.slice(y).findIndex((row) => /R[^zR]*w[^R]*z/.test(row));
    assert.ok(point >= 0, r.join("\n"));
  });
  test("the strut is seen from the side: one eye, the chin up, the elbow out behind him; the copies differ from it", () => {
    const r = rows("c0plain", CF.strut1), front = rows("c0plain", CF.stand);
    assert.ok(count(r, "i") < count(front, "i"));
    const back = Math.min(...r.slice(28, 33).map((row) => row.search(/[^.]/)).filter((x) => x >= 0)), shoulder = Math.min(...r.slice(26, 28).map((row) => row.search(/T|1/)).filter((x) => x >= 0));
    assert.ok(back <= shoulder - 4, `${back} ${shoulder}`);
    assert.equal(new Set([CF.strut1, CF.lean1, CF.stoop1].map((f) => rows("c0plain", f).join())).size, 3);
    // the beard is higher with the head back than level
    assert.ok(top(r, "z") <= top(rows("c0plain", CF.turn), "z"));
  });
  test("the jump lifts the feet by a hand, and the plumes keep their length in it", () => {
    const at = (f) => rows("c0plain", f);
    assert.equal(last(at(CF.stand), "k") - last(at(CF.air), "k"), 4);
    const plain = count(at(CF.stand), "yY8"), air = count(at(CF.air), "yY8"), land = count(at(CF.land), "yY8");
    assert.ok(air > plain * 0.85 && land > plain * 0.85, `${plain} ${air} ${land}`);
  });
  test("masks up show one face with eyes and a mouth, the small one's too; the mask over it has no blue eyes, and its beard", () => {
    for (const [k, f] of [["c0up", CF.chest], ["kup", 0], ["q0", 0], ["home", 0]]) { const s = rows(k, f).join(""); assert.ok(s.includes("m") && s.includes("a") && s.includes("p") && s.includes("z") && !s.includes("i"), k); }
  });
  test("with the robe over his head he has his two raised hands and no others; then his head is out of it", () => {
    const r = rows("dress0", 4), hands = r.map((row, y) => (row.includes("m") ? y : -1)).filter((y) => y >= 0);
    assert.ok(hands.length && Math.max(...hands) < 9, hands.join());
    assert.deepEqual(rows("dress0", 5), rows("dress2", 5));
  });
  test("wet plumes end at the brim: both eyes and the beard stay free, also with the one thin strand", () => {
    const n = n_(CF), plume = { c0: "y", c3: "e" };
    for (const k of ["c0", "c3"]) for (let f = 0; f < n; f++) for (const part of [0, 1, 2]) for (const ch of ["i", "z"]) {
      if (f !== CF.bow) assert.equal(count(rows(`${k}wet`, part * n + f), ch), count(rows(`${k}plain`, f), ch), `${k} ${f} ${part} ${ch}`);
    }
    for (const k of ["c0", "c3"]) {
      const r = rows(`${k}wet`, CF.stand), brim = r.findIndex((row) => row.includes("x".repeat(9)));
      assert.ok(brim > 0 && last(r, plume[k]) <= brim && last(r, plume[k]) >= brim - 2, `${last(r, plume[k])} ${brim}`);
      assert.ok(top(r, plume[k]) > top(rows(`${k}plain`, CF.stand), plume[k]), "limp: lower than the dry ones");
    }
    for (const f of [0, 8]) assert.equal(count(rows("kwet", f), "i"), count(rows("kplain", 0), "i"));
  });
  test("the bow: feet and robe upright, the body bent, the plumes at the ground in front of him", () => {
    const r = rows("c0plain", CF.bow), stand = rows("c0plain", CF.stand), xs = (ch) => r.flatMap((row) => [...row].flatMap((c, x) => (c === ch ? [x] : [])));
    assert.equal(last(r, "k"), last(stand, "k"));
    assert.ok(last(r, "y") >= 39, String(last(r, "y")));
    assert.ok(Math.min(...xs("y")) > Math.max(...r.slice(39).flatMap((row) => [...row].flatMap((c, x) => (c === "k" ? [x] : [])))) + 4);
    assert.ok(top(r, "1") >= top(stand, "1") - 8 && r.slice(0, 15).every((row) => !/[^.]/.test(row)));
  });
  test("in the wind a glove lies on the brim in every dancing frame, and the small one's too", () => {
    for (const k of ["c1windL", "c1windR"]) for (let f = 0; f < n_(CF); f++) if (f !== CF.bow) {
      const r = rows(k, f), brim = last(r, "x"); // the brown row under the turned-up brim
      assert.ok(r.slice(brim - 6, brim + 2).some((row) => /nnn[^n]/.test(row) && /^[.]*[^.]{0,3}nnn/.test(row)), `${k} ${f}\n${r.join("\n")}`);
    }
    assert.ok(rows("kwindL", 0).slice(10, 15).some((row) => row.includes("nnn")));
  });
  test("the sleeping child's robe ends at the man's hip and its feet hang clear; the hat's plumes too", () => {
    for (const f of [0, 1, 2, 3]) { const r = rows("home", f); assert.ok(last(r, "2") < 27 && last(r, "y") <= 32 && last(r, "k") === 37, `${f} ${last(r, "2")} ${last(r, "y")}`); }
  });
  test("one umbrella is wide enough for two, its shaft in a hand", () => {
    const r = rows("umbrella2", 0); assert.ok(r[0].length >= 33 && r[16].includes("m"));
  });
  test("dust for every frame of the longest sheet", () => {
    for (const [k, m] of [["dust", 3 * n_(CF)], ["kidDust", 24]]) assert.equal(I.ART[k].frames.length, m);
  });
  test("a neighbour under an umbrella or with a fan has one other hand", () => {
    const hands = (k, f) => rows(k, f).slice(20, 24).join("").split("m").length - 1;
    for (const n of ["woman", "father"]) assert.ok(hands(`${n}One`, 0) < hands(n, 0), n);
  });
  test("the small one has wet and streaming plumes and dust of his own", () => {
    assert.equal(new Set(["kplain", "kwet", "kwindL", "kwindR", "kup"].map((k) => rows(k, 0).join())).size, 5);
    assert.ok(I.ART.kidDust.frames[0].join("").includes("l"));
  });
  test("each dancer's hat off his head is in his own colours", () => {
    DANCERS.forEach(([tunic, plume], d) => { const s = rows(`hat${d}`, 0).join(""); assert.ok(s.includes(tunic) && s.includes(plume), String(d)); });
    const s = I.ART.home.frames[0].join(""); // the hat in the hand of the man going home: cone, brim and plumes
    assert.ok(s.includes("t") && s.includes("x") && count(I.ART.home.frames[0], "y") > 30);
  });
  test("the bowl is at the same place in the hand that gives it and the hand that takes it", () => {
    const mid = (f) => { const xs = []; I.SIT[f].forEach((r, y) => [...r].forEach((c, x) => { if (c === "l") xs.push([x, y]); })); return [xs.reduce((n, [x]) => n + x, 0) / xs.length - 30, xs[0][1]]; };
    const [gx, gy] = mid(2), [tx, ty] = mid(9);
    assert.ok(Math.abs(gx * 2 - (SIT_GAP + tx * 2)) <= 1 && gy === ty, `${gx} ${tx} ${gy} ${ty}`);
  });
  test("the uncle has a whole shirt and trousers, standing and walking, also with the robe over his head", () => {
    for (let f = 0; f < 3; f++) assert.ok(rows("dress0", f).slice(27, 39).every((r) => /[vB]/.test(r)), `frame ${f}`);
    for (const f of [3, 4]) { const r = rows("dress0", f); assert.ok(/v{9}/.test(r[32]) && r.slice(33, 39).every((row) => row.includes("B")) && r.join("").includes("m"), `frame ${f}`); }
  });
});

describe("sheets that take each other's place", () => {
  const same = (...names) => assert.equal(new Set(names.map((n) => { const f = I.ART[n].frames; return [f.length, f[0].length, f[0][0].length].join(); })).size, 1, names.join());
  test("have as many frames of one size", () => {
    same("carrier", "father"); same("carrierCold", "fatherCold");
    same(...[0, 2, 3, 4, 5, 6, 7].map((i) => `dress${i}`)); same("boy0", "boy2", "boy4", "boy5", "boyHat");
    same("kplain", "kwindL", "kwindR", "kup");
  });
});

describe("where everybody stands", () => {
  for (const w of [300, 374, 480, 620]) for (const joined of [[], ["woman", "girl", "father"]]) test(`brinco on ${w} px${joined.length ? ", neighbours along" : ""}: seven dancers from side to side, no two of a row on top of each other`, () => {
    const l = I.crowdLayout(w, 24, joined), xs = l.crowd.map((c) => c[0]);
    assert.equal(l.crowd.length, 7);
    assert.ok(Math.min(...xs) <= 50 && Math.max(...xs) >= w - 20, xs.join());
    for (const up of [0, 24]) { const row = l.crowd.filter((c) => c[1] === up).map((c) => c[0]).sort((a, b) => a - b); for (let i = 1; i < row.length; i++) assert.ok(row[i] - row[i - 1] >= 28, `${up}: ${row}`); }
    if (w >= 370) { const front = l.crowd.filter((c) => !c[1]).map((c) => c[0]).sort((a, b) => a - b); for (let i = 1; i < front.length; i++) assert.ok(front[i] - front[i - 1] >= 33, front.join()); }
  });
  for (const w of [300, 342, 374, 480, 620]) for (const joined of [[], ["woman", "girl", "father"]]) test(`on ${w} px${joined.length ? ", neighbours along" : ""} the tuba walks first, everybody else at least 40 px behind it`, () => {
    const l = I.crowdLayout(w, 24, joined), tuba = l.band[0][0];
    for (const [u, up, who] of [...l.crowd, ...l.joined]) assert.ok(u + I.crowdLag(l, u, up, who) >= tuba + 40, `${who} ${u}`);
  });
  test("four dancers on 260 to 300 px, two and the one behind them on 180 to 260 px", () => {
    assert.equal(I.crowdLayout(280, 24).crowd.length, 4);
    const c = I.crowdLayout(230, 24).crowd;
    assert.equal(c.length, 3);
    assert.ok(c[1][0] - c[0][0] >= 40 && c[2][1] > 0 && c[2][0] - c[1][0] < 16);
  });
  test("the last round: everybody on the card, neighbours and the small one nearest the band", () => {
    for (const w of [180, 230, 280, 300, 374, 500]) for (const [n, dx] of I.lastRing(w, 24)) assert.ok(Math.abs(dx) <= w / 2, `${w} ${n} ${dx}`);
    assert.deepEqual(I.lastRing(374, 24).slice(0, 4).map((e) => e[0]), ["father", "girl", "woman", "kid"]);
  });
  test("no drum behind the man going home on Shrove Tuesday", () => {
    assert.deepEqual([0, 1, 2].map((d) => I.planOf(ctx({ dayIndex: d })).over), [false, false, true]);
  });
});
