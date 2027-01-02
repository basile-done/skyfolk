// Día del Niño: 30 April alone; which scene plays when, who wins and who falls, and what each picture holds.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "dia-del-nino-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 22, phase: "morning", rising: true, ...extra });
const cast = I.raceCast(0, null);
const frame = (scene, t, extra = {}, W = 180, o = {}) => I.frameOf({ W, P: I.weatherOf(ctx(extra)), scene, t, cast, pennants: true, chalk: true, after: true, ...o });
const RAIN = { family: "rain", condition: "rainy" }, STORM = { family: "storm", condition: "lightning-rainy" };
const keys = (f) => f.items.map((i) => i.k);
const get = (f, k) => f.items.find((i) => i.k === k);

describe("Día del Niño on the calendar", () => {
  test("30 April 2027 to 2031, a Sunday in 2028 too, and no day before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 29), null);
      assert.deepEqual(beat(y, 4, 30), [ID, "day", 0]);
      assert.equal(beat(y, 5, 1), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.name, S.since, S.version, S.cultures, S.region], ["Día del Niño", "0.3.7", undefined, ["mexico"], ["nationwide"]]);
    assert.deepEqual(S.aka, ["Día de la Niña y el Niño"]);
  });
});

describe("the day", () => {
  test("each part of the day has its scenes, the first one opening", () => {
    const of = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
    assert.deepEqual(of("night", true), ["empty-yard"]);
    assert.deepEqual(of("dawn", true), ["hang", "empty-yard"]);
    assert.deepEqual(of("morning", true), ["race", "clown"]);
    assert.deepEqual(of("afternoon", false), ["snack", "race", "clown"]);
    assert.deepEqual(of("dusk", false), ["gifts", "go-home"]);
    assert.deepEqual(of("night", false), ["empty-yard"]);
  });
  test("turns: race and clown, the snack once, the gifts once, the hanging once", () => {
    const run = (list) => [0, 1, 2, 3, 4].map((n) => I.turnOf(list, n));
    assert.deepEqual(run(["race", "clown"]), ["race", "clown", "race", "clown", "race"]);
    assert.deepEqual(run(["snack", "race", "clown"]), ["snack", "race", "clown", "race", "clown"]);
    assert.deepEqual(run(["hang", "empty-yard"]), ["hang", "empty-yard", "empty-yard", "empty-yard", "empty-yard"]);
    assert.deepEqual(run(["gifts", "go-home"]), ["gifts", "go-home", "go-home", "go-home", "go-home"]);
  });
  test("a different child wins each race in the scenario's order, and nobody falls twice running", () => {
    let fell = null;
    const winners = [];
    for (let n = 0; n < 15; n++) {
      const c = I.raceCast(n, fell);
      winners.push(c.winner);
      assert.notEqual(c.faller, fell);
      assert.equal(new Set([c.winner, c.second, c.third, c.faller, c.waits]).size, 5);
      assert.ok(["ana", "sofi"].includes(c.second), "the one who comes second is a girl");
      fell = c.faller;
    }
    assert.deepEqual(winners.slice(0, 6), ["leo", "beto", "ana", "sofi", "dani", "leo"]);
  });
  test("two girls and three boys, no two in the same colour, a caretaker, a teacher and a clown", () => {
    assert.equal(I.KIDS.filter((k) => I.WHO[k].girl).length, 2);
    assert.equal(new Set(I.KIDS.map((k) => I.WHO[k].shirt)).size, 5);
    assert.deepEqual(Object.keys(I.WHO).slice(5), ["maestra", "conserje", "payaso"]);
  });
});

describe("the pictures", () => {
  test("the race: four in sacks, a fall, an arm lifted, a fifth child at the line", () => {
    const start = frame("race", 4.5);
    assert.equal(start.items.filter((i) => i.sack === 1).length, 4);
    assert.ok(keys(start).includes("whistle-mark") && keys(start).includes("teacher") && keys(start).includes("fifth"));
    assert.equal(get(frame("race", 9), "faller").pose, "back");
    const end = frame("race", 13);
    assert.ok(get(end, "winner").x > get(end, "third").x && get(end, "teacher").x > get(end, "winner").x);
    assert.ok(get(end, "winner").hands[1][1] < get(end, "winner").y - 20, "the winner's arm is held up");
    assert.deepEqual(get(end, "teacher").hands[0], get(end, "winner").hands[1], "by the teacher's hand");
    assert.ok(get(end, "second").hands[1][1] < get(end, "second").y - 16, "she lifts her own");
  });
  test("a narrow card: two sacks and the teacher, the clown and two children", () => {
    assert.equal(frame("race", 6, {}, 115).items.filter((i) => i.sack).length, 2);
    assert.equal(keys(frame("clown", 5, {}, 115)).filter((k) => /^seat\d$/.test(k)).length, 2);
  });
  test("the clown: five on the ground, the scarf out, across the card, a last piece", () => {
    const f = frame("clown", 14);
    assert.equal(f.items.filter((i) => i.pose === "ground").length, 5);
    const s = get(f, "scarf");
    assert.ok(s.to - s.from >= 30, `${s.to - s.from}`);
    assert.ok(!get(frame("clown", 5), "scarf"));
    assert.ok(get(frame("clown", 16), "scarf").popped);
    assert.ok(keys(frame("clown", 4.2)).includes("hat"), "the hat falls");
    assert.equal(get(frame("clown", 5), "clown").pose, "lift", "and is caught on his foot");
  });
  test("the snack: six cones; in the cold cups and steam; in the heat drips", () => {
    assert.equal(keys(frame("snack", 8)).filter((k) => k.endsWith("-cone")).length, 7, "six on the bench and the clown's");
    assert.ok(keys(frame("snack", 8)).includes("nose"));
    const cold = keys(frame("snack", 8, { temperature: 4, band: "cold" }));
    assert.ok(cold.some((k) => k.endsWith("-cup")) && cold.includes("steam") && !cold.some((k) => k.endsWith("-cone")));
    assert.ok(keys(frame("snack", 8, { temperature: 30, band: "hot" })).includes("drip"));
  });
  const G = I.SCENES.gifts.lead(180), gift = (t, W = 180) => frame("gifts", t + I.SCENES.gifts.lead(W), {}, W);
  test("gifts: each of the five gets a ball from the caretaker and a bag from the teacher, one ball goes over the wall, the net's last one", () => {
    assert.ok(G >= 3);
    for (let i = 0; i < 5; i++) {
      const at = (v) => gift(i * 2.4 + v), by = (f, k) => f.items.find((x) => x.k === k && x.by);
      assert.equal(by(at(1.5), "give-ball").by, "caretaker");
      assert.equal(by(at(2.7), "bag").by, "teacher");
      const held = (v) => at(v).items.filter((x) => ["kid-ball", "kid-bag"].includes(x.k) && x.by === "child").map((x) => x.k);
      assert.deepEqual(held(1.3), []);
      assert.deepEqual(held(2.3), ["kid-ball"]);
      assert.equal(gift(i * 2.4 + 2.3).items.find((x) => x.k === "basket").pic === gift(i * 2.4 + 1.9).items.find((x) => x.k === "basket").pic, false, "one bag less in the basket");
    }
    assert.ok(keys(gift(15)).includes("over-ball"));
    assert.ok(keys(gift(15.8)).includes("last-ball"));
    assert.equal(get(gift(17), "net").balls, 0);
  });
  test("a ball keeps its colour: the net's last one is the one he gets, the lost one lies there at night", () => {
    assert.equal(new Set([...Object.values(I.BALL_OF), I.LOST]).size, 6);
    const B = I.BALL_OF;
    assert.equal(get(gift(0.5), "net").cols, B.ana + B.dani + B.sofi + B.beto + I.LOST + B.leo);
    assert.equal(get(gift(15), "net").cols, B.leo);
    const has = (i, c) => i.pic.rows.join("").includes(c);
    assert.ok(has(get(gift(15.8), "last-ball"), B.leo) && has(get(gift(17), "kid-ball"), B.leo));
    assert.ok(has(get(gift(15), "over-ball"), I.LOST) && has(get(frame("empty-yard", 3), "ball-by-wall"), I.LOST));
    for (const i of frame("go-home", 6).items.filter((x) => x.k === "arm-ball")) assert.ok(has(i, i.c));
  });
  test("the net stands on the ground beside the bench, and nobody stops, sits or hops in its place at any width", () => {
    for (const W of [90, 95, 115, 150, 187, 230, 320]) for (const wx of [{}, RAIN, STORM, { condition: "windy" }, { temperature: 30, band: "hot" }]) for (const scene of ["race", "clown", "snack", "gifts"]) {
      const { secs } = frame(scene, 0, wx, W);
      for (let t = 0; t < secs; t += 0.5) {
        const f = frame(scene, t, wx, W, { net: scene !== "gifts" }), net = get(f, scene === "gifts" ? "net" : "waiting-net");
        if (scene !== "gifts" || t < 17) assert.deepEqual([net.y, net.x], [37, 11], `${scene} ${W} ${t}`);
        assert.ok(f.marks.bench - (net.x + 9) <= 6, "the bench begins beside it");
        for (const i of f.items) if (i.who && i.pose !== "walk" && i.a > 0) assert.ok(i.x >= 25, `${scene} ${W} ${t} ${i.k} ${i.x}`);
      }
    }
  });
  test("the cool box is carried in and out by the clown; in the cold it is a pot", () => {
    for (const [wx, k] of [[{}, "cool-box"], [{ temperature: 4, band: "cold" }, "pot"]]) for (const W of [90, 115, 187, 320]) {
      const { secs } = frame("snack", 0, wx, W);
      for (let t = 0; t <= secs; t += 0.25) { const f = frame("snack", t, wx, W), box = get(f, k), c = get(f, "clown"); assert.ok(box.x - c.x >= 12 && box.x - c.x <= 15, `${W} ${t}`); }
      assert.ok(get(frame("snack", secs, wx, W), k).x < -5, "gone with him");
      assert.ok(!keys(frame("snack", 8, wx, W)).includes(k === "pot" ? "cool-box" : "pot"));
    }
  });
  test("in the heat the hat goes to and fro before his chest, below the face", () => {
    const xs = [];
    for (let t = 12.2; t < 17; t += 0.1) { const f = frame("clown", t, { temperature: 30, band: "hot" }, 187), h = get(f, "fan-hat"); xs.push(h.x - get(f, "clown").x); assert.ok(h.y <= 30 && h.y - 4 > 37 - 17, `${h.y}`); }
    assert.ok(Math.max(...xs) - Math.min(...xs) >= 8);
  });
  test("along the bottom of the screen the snack has its bench and its net too", () => {
    const f = frame("snack", 8, {}, 195, { bottom: true, net: true });
    for (const k of ["kid0", "kid4", "teacher"]) assert.ok(get(f, k).pose === "sit" && get(f, k).x > f.marks.bench && get(f, k).x < f.marks.bench + f.marks.benchW);
    assert.ok(get(f, "waiting-net"));
  });
  test("the scarf's end falls to the ground when it is let go", () => {
    const low = (f) => { const p = get(f, "scarf").pic; return p.rows.length - p.oy; };
    assert.ok(low(frame("clown", 17.5, {}, 187)) >= 37 && low(frame("clown", 16, {}, 187)) < 36);
  });
  test("everybody walks off: nobody is pale away from the card's edge, and each scene ends with an empty stage", () => {
    for (const W of [115, 187, 230]) for (const wx of [{}, RAIN, STORM, { temperature: 30, band: "hot" }]) for (const scene of Object.keys(I.SCENES)) {
      const { secs } = frame(scene, 0, wx, W);
      for (let t = 0; t <= secs; t += 0.25) for (const i of frame(scene, t, wx, W).items) if (i.who && i.x > 8 && i.x < W - 8) assert.equal(i.a, 1, `${scene} ${W} ${t} ${i.k}`);
      assert.ok(frame(scene, secs, wx, W).items.every((i) => !i.who || i.a === 0 || i.x < -3 || i.x > W + 3), `${scene} ${W} ends empty`);
    }
    const low = frame("race", 22.5, {}, 195, { bottom: true });
    assert.ok(low.items.every((i) => !i.who || i.x > 195 || i.x < 0));
  });
  test("a sack is never in two places: carried in, hopped in, laid down where its child stands, carried out; wet stays wet", () => {
    for (const wx of [{}, RAIN, STORM]) for (let t = 0; t < 20; t += 0.25) {
      const f = frame("race", t, wx, 187), n = f.items.filter((i) => ["flat-sack", "held-sack"].includes(i.k) || i.sack || ["fallf", "back"].includes(i.pose)).length;
      assert.ok(n === 4 || t > 18.3, `${n} sacks at ${t}`);
      for (const s of f.items.filter((i) => i.k === "flat-sack")) assert.ok(f.items.some((i) => i.who && i.x === s.x), `beside nobody at ${t}`);
      for (const s of f.items.filter((i) => /-sack$/.test(i.k))) assert.equal(s.pic.rows.join("").includes("C"), wx !== RAIN && wx !== STORM);
    }
  });
  test("on the bench they sit: lower than they stand, all over the plank", () => {
    const sit = frame("snack", 8), stand = frame("snack", 12.4);
    for (const k of ["kid0", "kid4", "teacher"]) {
      assert.equal(get(sit, k).pose, "sit");
      assert.ok(get(sit, k).pic.rows.length < get(stand, k).pic.rows.length, k);
      assert.ok(get(sit, k).x > sit.marks.bench && get(sit, k).x < sit.marks.bench + sit.marks.benchW, k);
    }
  });
  test("the roof stands in every weather; in rain the race is before it, in a storm under it, clown and snack under it in both", () => {
    for (const wx of [{}, RAIN, STORM, { family: "snow", condition: "snowy" }]) for (const s of [...Object.keys(I.SCENES), null]) assert.equal(frame(s, 5, wx).marks.roof, 144);
    assert.deepEqual([frame("race", 8).marks.under, frame("race", 8, RAIN).marks.under, frame("race", 8, STORM).marks.under], [false, false, true]);
    for (const wx of [RAIN, STORM]) for (const s of ["clown", "snack"]) {
      const f = frame(s, 8, wx, 187);
      assert.ok(f.marks.under && f.items.every((i) => !i.who || i.x < f.marks.roof));
    }
    for (let t = 4; t < 17; t++) for (const i of frame("race", t, STORM, 187).items) if (i.who && i.k !== "fifth") assert.ok(i.x < 150 && i.x > 14, `${i.k} at ${t}`);
    assert.ok(get(frame("race", 13, RAIN, 187), "winner").x > 150, "out in the rain");
  });
  test("going home: a ball and a bag for all five, the clown last with his shoes", () => {
    const f = frame("go-home", 4);
    assert.equal(keys(f).filter((k) => k === "arm-ball").length, keys(f).filter((k) => k === "hand-bag").length);
    const g = frame("go-home", 6), xs = g.items.filter((i) => /^home\d$/.test(i.k)).map((i) => i.x);
    assert.ok(get(g, "clown").x < Math.min(...xs), "last out at the gate on the right");
    assert.ok(keys(frame("go-home", 8, {}, 180)).includes("shoes"));
  });
  test("pennants: none in the small hours, up from the middle of the hanging", () => {
    const quiet = frame("empty-yard", 3, {}, 180, { pennants: false, after: false });
    assert.equal(quiet.marks.pennants, 0);
    assert.ok(!keys(quiet).includes("left-sack") && !keys(quiet).includes("ball-by-wall"));
    assert.ok(keys(frame("empty-yard", 3)).includes("left-sack"));
    assert.deepEqual([frame("hang", 5, {}, 180, { pennants: false }).marks.pennants, frame("hang", 5, {}, 180, { pennants: false }).marks.lying], [0, true], "they lie along the wall first");
    assert.equal(frame("hang", 8.5, {}, 180, { pennants: false }).marks.pennants, 1);
    assert.equal(frame("hang", 15).marks.line, 1);
    for (const s of ["empty-yard", null]) assert.deepEqual([frame(s, 3).marks.pennants, frame(s, 3).marks.line], [1, 1], "and they stay");
  });
  test("weather: raincoats and wet sacks under a roof, coats in the cold, fog, wind, no umbrella", () => {
    const rain = frame("race", 8, { family: "rain", condition: "rainy" });
    assert.ok(rain.items.filter((i) => i.who).every((i) => i.hood && i.coat));
    assert.equal(rain.marks.rain, 1);
    assert.equal(frame("race", 10, { family: "rain", condition: "rainy" }).items.filter((i) => i.pose === "back" || i.pose === "fallf").length, 2);
    const cold = frame("race", 8, { temperature: 4, band: "cold" });
    assert.ok(cold.items.filter((i) => i.who).every((i) => i.coat && !i.hood));
    assert.equal(frame("race", 8, { family: "fog", condition: "fog" }).marks.fog, 1);
    assert.equal(frame("race", 8, { condition: "windy" }).marks.wind, true);
    for (const t of [6, 8, 10]) assert.ok(get(frame("race", t, { condition: "windy" }), "blown-bag"), "across the yard");
    assert.ok(get(frame("race", 15, { condition: "windy" }), "caught-bag") && get(frame("race", 15, { condition: "windy" }), "fifth").a === 1, "he comes back with it");
    assert.ok(keys(frame("clown", 13, { temperature: 30, band: "hot" })).includes("fan-hat"));
    const storm = frame("clown", 16.5, { family: "storm", condition: "lightning-rainy" });
    assert.ok(get(storm, "runner").x > storm.marks.roof, "out into the rain after the scarf's end");
    assert.ok(rain.items.every((i) => !/umbrella/.test(i.k)));
  });
  test("along the bottom: three hoppers, the clown behind them and a child with the scarf's end", () => {
    for (const t of [1, 6, 10, 14, 18]) {
      const f = frame("race", t, {}, 195, { bottom: true });
      assert.equal(f.items.filter((i) => /^(faller|third|winner)$/.test(i.k)).length, 3);
      const hoppers = ["faller", "third", "winner"].map((k) => get(f, k).x);
      assert.ok(get(f, "end-child").x < get(f, "clown").x && get(f, "clown").x < Math.min(...hoppers), `at ${t}`);
    }
  });
  test("nobody stands below the ground, and every scene fits its widths without an error", () => {
    for (const W of [95, 115, 180, 420]) for (const scene of Object.keys(I.SCENES)) for (let t = 0; t <= 30; t += 0.5) {
      for (const i of frame(scene, t, {}, W).items) if (i.who) assert.ok(i.y <= 38, `${scene} ${W} ${t} ${i.k}`);
    }
  });
});
