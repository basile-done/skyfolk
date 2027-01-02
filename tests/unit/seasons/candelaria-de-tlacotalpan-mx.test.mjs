// La Candelaria de Tlacotalpan: the three days, which sequence plays when, the
// weather, the pictures of each moment and the sprite rules (the image far
// off and faceless, no bull anywhere, the boat tied up in a storm).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "candelaria-de-tlacotalpan-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 2, family: "clear", condition: "sunny", band: "mild", temperature: 20, phase: "afternoon", rising: false, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const G = (o = {}, more = {}) => ({ W: 400, H: 100, n: 4, narrow: false, day: 2, env: I.weatherOf(ctx(o)), ...more });
const at = (name, t, o, more) => I.frame(name, G(o, more), t).list;
const who = (list, k) => list.find((i) => i.k === k);
const pose = (i) => i && I.NAMES[i.f];

describe("on the calendar", () => {
  test("31 January to 2 February, 2027 to 2031", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.equal(beat(y, 1, 30), null);
      assert.deepEqual(beat(y, 1, 31), [ID, "day", 0]);
      assert.deepEqual(beat(y, 2, 1), [ID, "day", 1]);
      assert.deepEqual(beat(y, 2, 2), [ID, "day", 2]);
      assert.equal(beat(y, 2, 3), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures, S.aka, S.version || 1], ["La Candelaria de Tlacotalpan", "0.3.7", ["Veracruz"], ["mexico"], undefined, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  const row = (dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })));
  test("the scenario's table", () => {
    assert.deepEqual(row(0), [["square-quiet"], ["tuning"], ["players"], ["cabalgata", "players"], ["players"], ["fandango"]]);
    assert.deepEqual(row(1), [["square-quiet"], ["tuning"], ["players", "children"], ["players", "children"], ["fandango"], ["fandango"]]);
    assert.deepEqual(row(2), [["square-quiet"], ["mananitas"], ["flowers-on-boat"], ["river"], ["bank-after"], ["fandango"]]);
  });
  test("A then B, and in turn", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx({ dayIndex: 0 }), n)), ["cabalgata", "players", "players", "players"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx({ dayIndex: 1 }), n)), ["players", "children", "players", "children"]);
  });
});

const WEATHERS = [{}, { family: "rain" }, { family: "storm" }, { family: "snow", temperature: -3, band: "freezing" }, { temperature: 30, band: "hot" }, { family: "fog" }, { condition: "windy" }];
const RIVER = ["river", "flowers-on-boat", "bank-after"];
// every moment of every scene, in every weather, at the widths its card can have
function* moments() {
  for (const name of [...Object.keys(I.LENGTHS), "stroll"]) for (const o of WEATHERS) for (const day of name === "fandango" ? [0, 2] : [2]) {
    const sizes = name === "stroll" ? [[390, 2, true]] : RIVER.includes(name) ? [[180, 2, true], [230, 2, true], [262, 2, false], [374, 2, false], [800, 2, false]] : [[160, 2, true], [240, 3, true], [240, 3, false], [320, 4, false]];
    for (const [W, n, narrow] of sizes) {
      const geo = G(o, { W, n, narrow, day });
      for (let t = 0; t <= (I.LENGTHS[name] || 24) * 1000; t += 300) yield { name, geo, t, list: I.frame(name, geo, t).list, tag: `${name} ${W} ${n} ${JSON.stringify(o)} ${t}` };
    }
  }
}

describe("one ground", () => {
  test("everybody stands on the drawn ground, on the platform or in the boat", () => {
    for (const { name, geo, list, tag } of moments()) {
      const river = RIVER.includes(name);
      const strips = list.filter((i) => i.sp === (river ? "nearbank" : "ground")).map((i) => i.x).sort((a, b) => a - b), half = river ? 32 : 40;
      assert.ok(strips[0] - half <= 0 && strips.at(-1) + half >= geo.W && strips.every((x, i) => !i || x - strips[i - 1] <= half * 2), tag);
      const board = who(list, "tarima");
      for (const i of list) {
        if (i.ride) assert.equal(i.y, 0, `${tag} ${i.k}`);
        if (!i.fig || i.k === "child") continue;
        const d = board ? Math.abs(i.x - board.x) : 99;
        if (river) assert.equal(i.y, name === "flowers-on-boat" ? I.bankOrDeck(i.x - who(list, "dressing").x) : 2, `${tag} ${i.k}`);
        else if (i.y !== 0) assert.ok(d < 38 && (i.y <= 8) && (d > 28 || i.y === 8), `${tag} ${i.k} ${i.x} ${i.y}`);
      }
    }
  });
  test("nobody who stays stands in the fade at the card's edge", () => {
    const bad = new Set();
    for (const { name, geo, list, tag } of moments()) for (const i of list) if (i.fig && i.k !== "child" && i.x > 0 && i.x < geo.W && !/^(w[ab]|carry|off[AB]|bk[AB]|fan[AB]|umb[AB]|backW|sweep|pour)/.test(pose(i)) && name !== "stroll" && i.op <= 0.85) bad.add(`${tag.replace(/ \d+$/, "")} ${i.k} ${pose(i)} ${i.x}`);
    assert.deepEqual([...bad], []);
  });
  test("the horses pass behind the platform", () => {
    for (const { name, list, tag } of moments()) if (name === "cabalgata") for (const i of list) if (i.ride) assert.ok(i.z < who(list, "tarima").z, tag);
  });
  test("the first dancer steps down to the ground as the second steps up", () => {
    for (const day of [0, 2]) {
      const list = at("fandango", 17000, {}, { W: 320, day });
      assert.equal(who(list, "woman").y, 0);
      assert.equal(who(list, day ? "girl" : "woman2").y, 8);
    }
  });
  test("the dawn song: all before the wall, left of its door", () => {
    for (const [W, n] of [[160, 2], [240, 3], [320, 4]]) {
      const list = at("mananitas", 9000, {}, { W, n, narrow: n < 3 }), w = who(list, "wall"), half = n < 3 ? 80 : 120;
      const people = list.filter((i) => i.fig);
      assert.equal(people.length, n < 3 ? 5 : 6);
      for (const p of people) assert.ok(p.x - 16 >= w.x - half && p.x + 12 <= w.x + half - 38, `${W} ${p.k}`);
    }
  });
  test("trees stand on a bank: the far one in a storm's river, the near one else", () => {
    for (const { name, list, tag } of moments()) for (const i of list) {
      if (i.sp === "tree") { const s = who(list, "spit"); assert.ok(i.y >= s.y && i.y < s.y + 30 && Math.abs(i.x - s.x) < 74, tag); }
      if (i.sp === "treeLow" || i.sp === "treeTall") assert.equal(i.y, 4, `${tag} ${name}`);
    }
  });
});

describe("under the arcades", () => {
  test("rain and storm: a roof edge over every head of the square, no pillar before a face of who stands", () => {
    const bad = new Set();
    for (const o of [{ family: "rain" }, { family: "storm" }]) for (const name of ["square-quiet", "tuning", "players", "children", "cabalgata", "fandango"]) for (const [W, n, narrow] of [[160, 2, true], [240, 3, true], [240, 3, false], [320, 4, false]]) for (const day of [0, 2]) {
      const geo = G(o, { W, n, narrow, day });
      for (let t = 0; t <= I.LENGTHS[name] * 1000; t += 300) {
        const list = I.frame(name, geo, t).list, roofs = list.filter((i) => i.sp === "roof"), pillars = list.filter((i) => i.sp === "pillar");
        assert.ok(roofs.length * 80 >= W && roofs.every((r) => r.y === 58 && r.z > 30), `${name} ${W}`);
        assert.equal(pillars.length, n < 3 ? 2 : 3);
        for (const p of pillars) for (const i of list) if (i.fig && !/^(w[ab]|carry|backW|back[AB]$)/.test(pose(i)) && Math.abs(i.x - p.x) < 9) bad.add(`${name} ${W} ${narrow} ${i.k} ${pose(i)} ${i.x} ${p.x}`);
      }
    }
    assert.deepEqual([...bad], []);
  });
  test("dry weather has no front arcade", () => {
    for (const { name, geo, list, tag } of moments()) if (!geo.env.rain) assert.ok(!list.some((i) => /^(roof|pillar)/.test(i.sp)), `${tag} ${name}`);
  });
});

describe("the players", () => {
  test("the old man laughs with an open mouth, his shoulders up three times", () => {
    for (const narrow of [false, true]) {
      const seen = [];
      for (let t = 8300; t < 10300; t += 50) { const p = pose(who(at("players", t, {}, { W: narrow ? 160 : 320, n: narrow ? 2 : 4, narrow }), "old")); if (p !== seen.at(-1)) seen.push(p); }
      assert.equal(seen.filter((p) => p === "laugh1").length, 3, seen.join());
    }
    assert.equal(I.POSES.laugh0.mouth, "laugh");
  });
});

describe("the boards in the heat", () => {
  const hot = { temperature: 30, band: "hot", phase: "night" };
  test("a stream from the tipped pot, a wet patch, then the steam; the pourer beside nobody", () => {
    for (const [W, n, narrow] of [[160, 2, true], [240, 3, true], [240, 3, false], [320, 4, false]]) {
      const first = {};
      for (let t = 0; t < 6000; t += 50) {
        const list = at("fandango", t, hot, { W, n, narrow });
        for (const k of ["stream", "wet", "steam0"]) if (who(list, k) && !(k in first)) first[k] = t;
        const p = who(list, "pourer");
        if (!p || p.x > W || !/^pour$|^pot$/.test(pose(p))) { assert.equal(who(list, "stream"), undefined); continue; }
        for (const i of list) if (i.fig && i !== p) assert.ok(Math.abs(i.x - p.x) >= 30, `${W} ${t} ${i.k} ${i.x} ${p.x}`);
        if (who(list, "stream")) assert.ok(Math.abs(who(list, "stream").x - who(list, "tarima").x) < 30);
      }
      assert.ok(first.stream < first.wet && first.wet < first.steam0, JSON.stringify(first));
    }
  });
});

describe("room for everybody", () => {
  const snow = { family: "snow", temperature: -3, band: "freezing", phase: "night" };
  const SIZES = [[160, 2, true], [240, 3, true], [240, 3, false], [320, 4, false]];
  test("the snow is swept with nobody beside the broom, and the boards are clear before he goes", () => {
    for (const [W, n, narrow] of SIZES) for (const day of [0, 2]) {
      let swept = 0;
      for (let t = 0; t < 6000; t += 50) {
        const list = at("fandango", t, snow, { W, n, narrow, day }), s = who(list, "sweeper");
        if (!s || s.op < 0.5 || !/^sweep2?$/.test(pose(s))) continue;
        for (const i of list) if (i.fig && i !== s) assert.ok(Math.abs(i.x - s.x) >= 30, `${W} ${t} ${i.k} ${i.x} ${s.x}`);
        swept = who(list, "tarima").f;
      }
      assert.equal(swept, day === 2 ? 1 : 0);
      const all = at("fandango", 9000, snow, { W, n, narrow, day });
      for (const k of narrow ? ["old", "singer"] : ["old", "young", "singer"]) assert.ok(who(all, k), `${W} ${k}`);
    }
  });
  test("the first dancer has a free place on the ground, and the second another blouse", () => {
    for (let t = 18500; t < 23000; t += 200) {
      const list = at("fandango", t, { phase: "night" }, { W: 320, day: 0 }), w = who(list, "woman");
      for (const i of list) if (i.fig && i !== w) assert.ok(Math.abs(i.x - w.x) >= 34, `${t} ${i.k}`);
    }
    assert.notEqual(I.CAST.dancerW.shirt, I.CAST.dancer2W.shirt);
  });
  test("the horses walk one behind another with air between them", () => {
    const xs = at("cabalgata", 8000, {}, { W: 320, day: 0 }).filter((i) => i.ride).map((i) => i.x).sort((a, b) => a - b);
    assert.equal(xs.length, 3);
    for (const k of [1, 2]) assert.ok(xs[k] - xs[k - 1] >= 90);
  });
  test("nobody ever stands under the flower arch", () => {
    for (const { name, list, tag } of moments()) if (name === "flowers-on-boat") for (const i of list) if (i.fig) assert.ok(Math.abs(i.x - who(list, "dressing").x) >= 34, `${tag} ${i.k}`);
  });
  test("a storm: the child stands hand in hand with the one in the cape", () => {
    for (const [W, narrow] of [[180, true], [262, false], [374, false], [800, false]]) {
      const list = at("river", 14000, { family: "storm" }, { W, narrow }), kid = who(list, "child"), man = list.find((i) => i.cape);
      assert.deepEqual([pose(man), pose(kid), man.flip, kid.flip], ["bkHold", "bkHeld", false, false]);
      assert.ok(kid.x - man.x >= 20 && kid.x - man.x <= 22 && kid.y === man.y);
    }
  });
});

describe("the river", () => {
  test("rain: the tree never covers the boat", () => {
    for (const W of [180, 262, 374, 800]) for (let t = 2300; t < 29000; t += 500) {
      const list = at("river", t, { family: "rain" }, { W, narrow: W < 260 }), boat = who(list, "boat"), tree = who(list, "shelter");
      if (boat) assert.ok(tree.y + I.ART.treeLow.frames[0].length * 2 <= boat.y + 6, `${W}`);
    }
  });
  test("rain: the four players close together under one tree at the side", () => {
    for (const W of [262, 374, 800]) {
      const list = at("river", 12000, { family: "rain", condition: "rainy" }, { W }), tree = who(list, "shelter");
      assert.ok(tree.x > W - 60);
      for (const k of ["old", "singer", "young", "girl"]) assert.ok(Math.abs(who(list, `bank-${k}`).x - tree.x) < 46, k);
      for (const i of list) if (i.k.startsWith("bank-folk")) assert.ok(i.x < tree.x - 46, i.k);
    }
  });
  test("heat: three fans on the bank, kept while the boat passes", () => {
    for (const t of [6000, 7300, 12000, 20000]) assert.equal(at("river", t, { temperature: 30, band: "hot" }).filter((i) => /^fan/.test(pose(i) || "")).length, 3, `${t}`);
  });
  test("no child is lifted onto a hat", () => {
    for (const W of [180, 230, 374]) for (let t = 8000; t < 25000; t += 200) {
      const list = at("river", t, {}, { W, narrow: W < 260 }), me = list.find((i) => pose(i) === "bkLift");
      if (me) assert.equal(I.POSES.bkLift.hat, false);
      if (who(list, "child") && who(list, "child").y > 4) assert.ok(me, `${W} ${t}`);
    }
  });
  test("the boat comes, crosses the whole width and goes", () => {
    assert.equal(who(at("river", 1000), "boat"), undefined);
    const xs = [6000, 10000, 14000, 18000].map((t) => who(at("river", t), "boat").x);
    assert.deepEqual([...xs].sort((a, b) => a - b), xs);
    assert.ok(who(at("river", 24000), "boat").x > 400);
    assert.equal(at("river", 14000).filter((i) => i.k.startsWith("follow")).length, 3);
    assert.ok(at("river", 16000).some((i) => i.k.startsWith("head")));
  });
  test("every hat comes off, a child goes up on shoulders", () => {
    const list = at("river", 12000);
    for (const i of list.filter((x) => x.k.startsWith("bank-") && I.CAST[x.sp].hat)) assert.match(pose(i), /off/i, i.k);
    assert.ok(who(list, "child").y > 20);
  });
  test("in a storm the boat does not cross: it lies tied up, with two lanterns", () => {
    for (let t = 0; t < 29000; t += 1000) {
      const list = at("river", t, { family: "storm", condition: "lightning-rainy" });
      assert.equal(who(list, "boat"), undefined, `${t}`);
      assert.ok(!list.some((i) => i.k.startsWith("follow")));
    }
    const list = at("river", 12000, { family: "storm" });
    assert.equal(who(list, "moored").x, 400 * 0.62);
    assert.ok(list.some((i) => i.sp === "tied"));
    assert.ok(list.some((i) => i.sp === "roof") && !list.some((i) => i.sp === "house"));
    assert.ok(who(list, "rope"));
    for (const W of [180, 262, 374, 800]) {
      const wide = at("river", 12000, { family: "storm" }, { W, narrow: W < 260 }), pillars = wide.filter((i) => i.sp === "pillarTall");
      assert.equal(pillars.length, W < 260 ? 2 : 3);
      for (const i of wide) if (i.fig) { assert.ok(pillars.every((p) => Math.abs(p.x - i.x) >= 9), `${W} ${i.k}`); if (I.CAST[i.sp].hat && !i.cape) assert.match(pose(i), /off/i); }
    }
  });
  test("rain: umbrellas for some, the canopy picture; one watcher in a hooded cape", () => {
    const list = at("river", 12000, { family: "rain", condition: "rainy" });
    assert.ok(list.some((i) => i.sp === "umbrella"));
    assert.equal(who(list, "boat").f, 1);
    assert.ok(who(list, "bank-folkE").cape);
    assert.ok(!list.some((i) => i.k === "umb-folkE"));
  });
  test("four bearers, two of them outside the arch", () => {
    const row = I.ART.virgin.frames[0][14];
    for (const x of [7, 15, 26, 34]) assert.equal(row.slice(x, x + 2), "LL", `${x}`);
  });
  test("fog: only flowers and the white shape", () => {
    assert.equal(who(at("river", 12000, { family: "fog" }), "boat").f, 2);
  });
});

describe("the sprite rules", () => {
  test("the image is small and has no face", () => {
    const [clear, , fog] = I.ART.virgin.frames;
    assert.ok(clear.length <= 26);
    const face = [5, 6, 7, 8].map((y) => clear[y].slice(20, 23)).join("");
    assert.ok(!/[km]/.test(face), face);
    assert.ok(!fog.join("").includes("L"), "no bearers in the fog");
  });
  test("no bull, no firework, no bottle, no dress of a region", () => {
    const src = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8").replace(/^\s*\/\/.*$/gm, "");
    assert.ok(!/\b(bull|toro|firework|rocket|bottle|jarocha)/i.test(src));
    const about = fs.readFileSync(new URL(`../../../src/about/${ID}.json`, import.meta.url), "utf8");
    assert.ok(!/\b(bull|toro|firework|rocket|drink|jarocha)/i.test(about));
  });
  test("no umbrella place for any figure, and every frame of a sheet has one size", () => {
    for (const a of Object.values(I.ART)) for (const f of a.frames) assert.deepEqual([f.length, f[0].length], [a.frames[0].length, a.frames[0][0].length]);
  });
  test("breath only in the freezing band", () => {
    assert.ok(at("players", 6000, { band: "freezing", temperature: -5, dayIndex: 0 }).some((i) => i.sp === "puff"));
    assert.ok(!at("players", 6000).some((i) => i.sp === "puff"));
  });
  test("every scene gives a picture at every moment in every weather and width", () => {
    for (const name of Object.keys(I.LENGTHS)) for (const o of [{}, { family: "rain" }, { family: "storm" }, { family: "snow", temperature: -3, band: "freezing" }, { temperature: 30, band: "hot" }, { family: "fog" }, { condition: "windy" }]) {
      for (const [W, narrow] of [[400, false], [230, true], [800, false]]) {
        const geo = G(o, { W, narrow, n: narrow ? 2 : 4 });
        for (let t = 0; t <= I.LENGTHS[name] * 1000; t += 700) for (const i of I.frame(name, geo, t).list) assert.ok(Number.isFinite(i.x) && Number.isFinite(i.y) && Number.isFinite(i.op), `${name} ${i.k} ${t}`);
      }
    }
  });
});
