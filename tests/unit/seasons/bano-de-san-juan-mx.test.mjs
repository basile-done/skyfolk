// Baño de San Juan: the day, which sequence plays when, the weather, the
// pictures of each moment and the sprite rules (the figure without a face and
// far from every splash, no umbrella, no fire, nobody in a dancer's dress).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "bano-de-san-juan-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "hot", temperature: 29, phase: "morning", rising: true, ...o });
const G = (o = {}, more = {}) => ({ W: 366, H: 112, narrow: false, band: false, env: I.weatherOf(ctx(o)), ...I.factsOf(ctx(o), {}), ...more });
const at = (name, t, o, more) => I.frame(name, G(o, more), t).list;
const key = (list, k) => list.find((i) => i.k === k);
const pose = (i) => i && I.NAMES[i.f];
const TOWN = ["gm", "mo", "fa", "girl", "boy", "m1", "m2", "fm", "yw"];
const THROWN = ["drop", "splash", "stream"];
const WEATHERS = [{}, { family: "rain" }, { family: "storm" }, { family: "snow", temperature: -3, band: "freezing" }, { family: "fog" }, { condition: "windy" }, { family: "cloud", condition: "cloudy" }];
const SIZES = [[366, false, false], [560, false, false], [224, true, false], [390, false, true]];
const DUSK = { phase: "dusk", rising: false }, STORM = { family: "storm" }, RAIN = { family: "rain" };
// the cells of a thing as drawn: their left and lower edge in px, and the colour
function* cells(i) {
  const rows = (i.fig ? I.DRESS.dry[i.sp] : I.ART[i.sp]).frames[i.f], h = rows.length, w = Math.max(...rows.map((r) => r.length));
  for (let r = 0; r < h; r++) for (let c = 0; c < rows[r].length; c++) {
    const y = i.y + (h - 1 - r) * 2;
    if (rows[r][c] !== "." && rows[r][c] !== " " && y >= i.y + (i.cut || 0)) yield { x: i.x - w + 2 * (i.flip ? w - 1 - c : c), y, ch: rows[r][c] };
  }
}
// the left end of the litter's board
const boardOf = (list) => key(list, "litter").x - 42;

describe("on the calendar", () => {
  test("24 June, 2027 to 2031, that day only", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.equal(beat(y, 6, 23), null);
      assert.deepEqual(beat(y, 6, 24), [ID, "day", 0]);
      assert.equal(beat(y, 6, 25), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures, S.aka, S.version || 1], ["Baño de San Juan", "0.3.7", ["Sinaloa", "Sonora"], ["mexico"], ["Día de San Juan"], 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  const row = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
  test("the scenario's table", () => {
    assert.deepEqual(row.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["dry-night"], ["canopy"], ["procession", "the-bath", "splash"], ["splash", "sky-watch", "drying"], ["carried-home"], ["dry-night"]]);
  });
  test("A, B, then C in the morning; in turn in the afternoon", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.planOf(ctx(), n)), ["procession", "the-bath", "splash", "splash", "splash"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx({ phase: "afternoon", rising: false }), n)), ["splash", "sky-watch", "drying", "splash"]);
  });
  test("wet from the afternoon on, or once the date has seen the splash; dry for the bath", () => {
    assert.equal(I.factsOf(ctx()).wet, false);
    assert.equal(I.factsOf(ctx(), { wet: true }).wet, true);
    assert.equal(I.factsOf(ctx({ phase: "dusk", rising: false })).wet, true);
    for (const t of [0, 8000, 12000]) for (const f of at("the-bath", t).filter((i) => i.fig)) assert.equal(f.wet, false);
    const end = at("splash", 27000).filter((i) => i.fig);
    for (const f of end) assert.equal(!!f.wet, f.sp !== "dr" && f.sp !== "fl", f.sp);
  });
  test("rain opens every scene but the bath with a look up", () => {
    for (const name of Object.keys(I.LENGTHS)) {
      const figs = at(name, 1500, { family: "rain", phase: "morning" }).filter((i) => i.fig && i.sp !== "ow");
      if (name === "the-bath") continue;
      assert.ok(figs.length, name);
      for (const f of figs) assert.match(pose(f), /Look|^look|^hatOut|Smile/, `${name} ${f.sp} ${pose(f)}`);
    }
    const l = at("splash", 1500, { family: "rain" });
    assert.equal(pose(key(l, "fm")), "hatOut");
    assert.ok(key(l, "cheer"));
    assert.equal(l.filter((i) => THROWN.includes(i.sp)).length, 0);
    // all nine stand in the river, hands open but for the farmer's hat
    for (const k of TOWN) { assert.equal(key(l, k).on, "water", k); if (k !== "fm") assert.equal(pose(key(l, k)), "look", k); }
    // then it runs on from there: all nine are there from the start to the end, each
    // once, wet, never off the card, and only the grandmother and the children with
    // their bucket leave the water, once, for her pouring
    for (const W of [366, 560, 224]) {
      const o = { W, narrow: W < 340 }, town = W < 340 ? ["gm", "mo", "fa", "girl", "boy"] : TOWN, out = {}, len = I.lengthOf("splash", I.weatherOf(ctx(RAIN)));
      let last = null, poured = 0;
      assert.ok(len >= 20000);
      for (let t = 0; t <= len; t += 100) {
        const now = Object.fromEntries(at("splash", t, RAIN, o).filter((i) => i.fig).map((i) => [i.k, i]));
        for (const k of town) {
          assert.ok(now[k] && now[k].op > 0.95 && now[k].wet, `${W} ${t} ${k}`);
          if (last) assert.ok(Math.hypot(now[k].x - last[k].x, now[k].yp - last[k].yp) < 12, `${W} ${t} ${k} jumps`);
          if (now[k].on !== "water" && (!last || last[k].on === "water")) out[k] = (out[k] || 0) + 1;
        }
        if (pose(now.gm) === "bent") poured++;
        last = now;
      }
      assert.ok(poured > 10);
      assert.deepEqual(out, { gm: 1, girl: 1, boy: 1 }, `${W}`);
    }
    // the grandmother turns to the canopy and nods
    assert.equal(key(at("splash", 2600, { family: "rain" }), "gm").flip, false);
    assert.equal(I.lengthOf("the-bath", I.weatherOf(ctx({ family: "rain" }))), I.LENGTHS["the-bath"] * 1000);
  });
  test("the night after rain: dark earth, the hat off", () => {
    const l = at("dry-night", 3000, { phase: "night", rising: false }, { rained: true });
    assert.equal(pose(key(l, "fm")), "perchSmile");
    assert.ok(l.filter((i) => i.sp === "cracks").every((i) => i.f === 1));
    const dry = at("dry-night", 3000, { phase: "night", rising: false });
    assert.equal(pose(key(dry, "fm")), "perchLook");
    assert.equal(dry.filter((i) => i.sp === "pole").length, 4);
    assert.equal(at("dry-night", 3000, { phase: "night", rising: true }).filter((i) => i.sp === "pole").length, 0);
  });
  test("morning, splash: nine in the water, four wet the farmer, children and a grandmother", () => {
    const l = at("splash", 26000);
    assert.equal(l.filter((i) => i.fig && !["dr", "fl"].includes(i.sp)).length, 9);
    assert.equal(pose(key(l, "fm")), "armsOut");
    const tip = at("splash", 18500);
    assert.equal(pose(key(tip, "gm")), "bent");
    assert.equal(pose(key(tip, "girl")), "bkUp");
    assert.equal(pose(key(tip, "boy")), "bkUp");
    assert.ok(tip.some((i) => i.k.startsWith("pour")));
    // she stands on the bank, the children on both sides of her with the bucket over her head
    assert.equal(key(tip, "gm").on, "bank");
    const over = key(tip, "bucket");
    assert.ok(key(tip, "girl").x < over.x && over.x < key(tip, "boy").x && Math.abs(over.x - key(tip, "gm").x) <= 10 && over.y > key(tip, "gm").y + 30);
    const cup = at("splash", 10200);
    assert.equal(pose(key(cup, "fa")), "cupPour");
    assert.equal(pose(key(cup, "mo")), "skirt");
  });
  test("the bucket is in both children's hands from the sand to the river, to the grandmother and back", () => {
    for (const W of [224, 366, 560]) for (const o of [{}, { family: "snow", temperature: -3 }]) for (let t = 1300; t <= 30000; t += 100) {
      const l = at("splash", t, o, { W, narrow: W < 340 }), [g, b, k] = ["girl", "boy", "bucket"].map((n) => key(l, n));
      assert.ok(Math.abs(k.x - g.x) >= 14 && Math.abs(k.x - g.x) <= 32 && Math.abs(k.x - b.x) >= 14 && Math.abs(k.x - b.x) <= 34, `${W} ${t}: ${g.x} ${k.x} ${b.x}`);
      assert.match(pose(g), /^bk/, `${t}`); assert.match(pose(b), /^bk/, `${t}`);
    }
  });
  test("over the grandmother the bucket hangs on two children's hands, from the lifting to the setting down", () => {
    for (const W of [224, 366, 560]) for (const [o, d] of [[{}, 0], [RAIN, -9600]]) for (let t = 16800; t <= 20600; t += 50) {
      const l = at("splash", t + d, o, { W, narrow: W < 340 }), k = [...cells(key(l, "bucket"))].filter((c) => "Ggz".includes(c.ch));
      for (const who of ["girl", "boy"]) {
        const gap = Math.min(...[...cells(key(l, who))].filter((c) => c.ch === "s").flatMap((c) => k.map((b) => Math.max(Math.abs(b.x - c.x), Math.abs(b.y - c.y)))));
        assert.ok(gap <= 4, `${W} ${t} ${who}: ${gap}`);
      }
    }
  });
  test("nobody appears in the river: whoever comes in walks over the sand", () => {
    for (const W of [224, 366, 560]) for (let t = 0; t <= 30000; t += 100) for (const i of at("splash", t, {}, { W, narrow: W < 340 })) if (i.fig && i.op < 0.95) assert.equal(i.on, "bank", `${W} ${t} ${i.sp}`);
  });
  test("cold: fingers only, no hatful, no handful, no bucket poured", () => {
    for (let t = 0; t <= 30000; t += 100) for (const i of at("splash", t, { temperature: 3, band: "freezing" })) {
      if (i.fig) assert.doesNotMatch(pose(i), /^(fling|hat|cup|bent|bkUp)/, `${t} ${i.sp}`);
      assert.notEqual(i.sp, "gush");
    }
  });
  test("storm: the town comes to the litter in its porch and stops beside it; it throws from hats and a bucket, on the porch's floor, the dog apart", () => {
    const o = STORM, still = at("procession", 3500, o).find((i) => i.k === "litter").x, came = {};
    for (let t = 0; t <= I.lengthOf("procession", I.weatherOf(ctx(o))); t += 100) {
      const l = at("procession", t, o);
      assert.ok(key(l, "porch") && key(l, "litter").x === still);
      for (const i of l.filter((i) => i.fig)) { (came[i.k] ||= []).push(i.x); assert.ok(Math.abs(i.x - still) >= 54, `${t} ${i.k}`); }
    }
    for (const k of ["fm", "mo", "girl", "boy", "m1", "m2"]) assert.ok(came[k][0] - came[k].at(-1) > 15 && came[k].every((x, n) => !n || x <= came[k][n - 1]), k);
    assert.ok(came.gm.at(-1) - came.gm[0] > 15);
    const poses = new Set();
    for (let t = 3000; t < 33000; t += 200) {
      const l = at("splash", t, o), dog = key(l, "dog");
      for (const i of l.filter((i) => i.fig)) { poses.add(pose(i)); assert.equal(i.on, "bank"); if (i.yp < 30) assert.ok(Math.abs(i.x - dog.x) >= 26, `${t} ${i.sp}`); }
    }
    assert.ok(poses.has("hatFling") && poses.has("bkSwing"));
    for (const name of ["drying", "sky-watch", "the-bath"]) { const l = at(name, 5000, o); assert.ok(key(l, "porch") && !key(l, "roof"), name); }
  });
  test("storm: nobody in the water or under a tree, everybody under the porch's roof, on wide and narrow cards and on the phone's edge", () => {
    const count = {};
    for (const [W, narrow, band] of [[560, false, false], [366, false, false], [340, false, false], [224, true, false], [196, true, false], [390, false, true], [320, false, true]]) for (const name of Object.keys(I.LENGTHS)) for (const when of [{}, DUSK]) {
      const geo = G({ ...STORM, ...when }, { W, narrow, band });
      for (let t = 0; t <= I.lengthOf(name, geo.env); t += 200) {
        const l = I.frame(name, geo, t).list, eaves = l.filter((i) => i.sp === "eave"), tag = `${name} ${W} ${t}`;
        assert.ok(!l.some((i) => /tree/i.test(i.sp)), tag);
        for (const f of l.filter((i) => i.fig)) {
          assert.equal(f.on, "bank", tag); assert.equal(f.cut || 0, 0, tag);
          if (name === "canopy") continue;
          assert.ok(eaves.some((e) => f.x >= e.x - 40 && f.x <= e.x - 40 + e.w) || f.x < 0 || f.x > W, `${tag} ${f.k} at ${f.x} has no roof`);
          assert.ok(f.yp + 50 <= eaves[0].y + 2, `${tag} ${f.k} stands above the eaves`);
        }
        if (name === "splash") count[W] = l.filter((i) => TOWN.includes(i.sp)).length;
      }
    }
    assert.deepEqual(count, { 196: 5, 224: 5, 320: 5, 340: 9, 366: 9, 390: 7, 560: 9 });
  });
  test("rain on those who sit in the sand: open hands; dusk in storm: both musicians", () => {
    for (let t = 0; t < 3000; t += 100) assert.equal(at("sky-watch", t, { ...RAIN, phase: "afternoon", rising: false }).filter((i) => pose(i) === "sitLookOpen").length + (t > 1500 && pose(key(at("sky-watch", t, RAIN), "gm")) === "sit" ? 1 : 0), 5, `${t}`);
    for (const [W, narrow] of [[366, false], [224, true], [560, false]]) for (let t = 0; t < 5000; t += 100) for (const k of ["dr", "fl"]) assert.ok(key(at("carried-home", t, { ...STORM, ...DUSK }, { W, narrow }), k)?.op > 0.9, `${W} ${t} ${k}`);
  });
  test("a small card: two people at the bath, the street never empty, notes from a musician in sight", () => {
    const small = { W: 224, narrow: true };
    for (let t = 0; t <= 19000; t += 200) assert.deepEqual(at("the-bath", t, {}, small).filter((i) => i.fig).map((i) => i.sp).sort(), ["dr", "gm"]);
    for (const name of ["procession", "carried-home"]) for (const W of [224, 366]) for (const o of [{}, { family: "storm" }]) {
      const env = I.weatherOf(ctx(o)), len = I.lengthOf(name, env);
      for (let t = 500; t < len - 500; t += 200) assert.ok(I.frame(name, G(o, { W, narrow: W < 340 }), t).list.some((i) => i.fig && i.op > 0.5 && i.sp !== "ow"), `${name} ${W} ${env.storm} ${t}`);
      for (const n of I.frame(name, G(o, { W, narrow: W < 340 }), 4000).notes) if (n.x < W - 6 && n.t > 3000 && n.t < len) assert.ok(I.frame(name, G(o, { W, narrow: W < 340 }), n.t).list.some((i) => ["dr", "fl"].includes(i.sp) && i.op > 0.3), `${name} ${W} note at ${n.t}`);
    }
  });
  test("the bath: three pourings, by the grandmother alone", () => {
    const pours = [];
    let was = false;
    for (let t = 0; t <= 19000; t += 100) { const l = at("the-bath", t), on = !!key(l, "stream"); if (on && !was) pours.push(t); was = on; if (on) { assert.equal(pose(key(l, "gm")), "pour"); assert.ok(Math.abs(key(l, "stream").x - key(l, "litter").x) <= 6); } }
    assert.equal(pours.length, 3);
    // the water starts at the gourd's lip and falls on the robe's foot and the board, no higher
    for (const o of [{}, STORM, { family: "snow", temperature: -3, band: "freezing" }]) for (const [W, narrow] of [[366, false], [224, true]]) {
      let seen = 0;
      for (let t = 6000; t < 15000; t += 50) {
        const l = at("the-bath", t, o, { W, narrow }), litter = key(l, "litter"), water = l.filter((i) => i.sp === "stream" || i.k === "drip0" && o.family === "snow");
        for (const w of water) { seen++; for (const c of cells(w)) assert.ok(c.y + 2 <= litter.y + 24 && Math.abs(c.x - litter.x) <= 14, `${t} ${c.x - litter.x} ${c.y - litter.y}`); if (w.sp === "stream") assert.ok(Math.min(...[...cells(w)].map((c) => c.y)) <= litter.y + 12); }
      }
      assert.ok(seen >= 9);
    }
    // the two musicians too are bareheaded for it
    for (const o of [{}, STORM]) for (let t = 6400; t < 14500; t += 100) for (const k of ["dr", "fl"]) { const p = pose(key(at("the-bath", t, o), k)); assert.ok(I.POSES[p].hat === 0 && /^off/.test(p), `${t} ${k} ${p}`); }
    assert.ok(at("the-bath", 9000).filter((i) => i.fig && /^off/.test(pose(i))).length >= 6);
  });
  test("the procession: drum, flute, four bearers with the litter level, the town in twos, the woman at her door", () => {
    const l = at("procession", 10000);
    for (const k of ["dr", "fl", "m1", "m2", "fa", "yw", "gm", "mo", "girl", "boy", "fm", "ow", "litter", "bucket"]) assert.ok(key(l, k), k);
    assert.equal(pose(key(l, "ow")), "hatChest");
    for (const t of [6000, 10000]) assert.equal(key(at("procession", t), "litter").y, 32);
    assert.equal(pose(key(l, "gm")).startsWith("gourd"), true);
  });
  test("carried home: leftwards, barefoot with shoes, footprints behind", () => {
    const l = at("carried-home", 6000, { phase: "dusk", rising: false });
    assert.ok(l.filter((i) => i.sp === "foot").length >= 3);
    for (const k of ["gm", "mo", "girl", "boy", "fm"]) { assert.match(pose(key(l, k)), /^shoes/); assert.ok(I.POSES[pose(key(l, k))].bare); }
    assert.ok(key(l, "litter").x > key(at("carried-home", 9000, { phase: "dusk", rising: false }), "litter").x);
  });
});

describe("respect", () => {
  // every moment of every scene, in every weather, at the widths its card can have
  function* moments() {
    for (const name of Object.keys(I.LENGTHS)) for (const o of WEATHERS) for (const [W, narrow, band] of SIZES) {
      const geo = G(o, { W, narrow, band, H: band ? 76 : 112 });
      for (let t = 0; t <= I.lengthOf(name, geo.env); t += 200) yield { name, geo, t, list: I.frame(name, geo, t).list, tag: `${name} ${W} ${JSON.stringify(o)} ${t}` };
    }
  }
  test("nothing thrown comes near the litter, no umbrella, no fire, unique keys", () => {
    for (const { name, geo, t, list, tag } of moments()) {
      const seen = new Set();
      for (const i of list) {
        assert.ok(!seen.has(i.k), `${tag} ${i.k} twice`);
        seen.add(i.k);
        assert.ok(!/umbrella|fire|flame|dancer|priest/.test(`${i.sp} ${i.k}`), tag);
      }
      const l = key(list, "litter");
      if (l && name === "splash") {
        const board = boardOf(list), town = list.filter((i) => TOWN.includes(i.sp));
        for (const d of list.filter((i) => THROWN.includes(i.sp))) assert.ok(board - d.x >= 60, `${tag} ${d.k} at ${d.x}, board ${board}`);
        // four body widths (24 px) once all are in the river, never under two and a half for whoever throws or carries
        for (const i of town) if (!["stand", "lookPlain", "wa", "wb", "nod", "laugh", "look"].includes(pose(i))) assert.ok(board - (i.x + 12) >= 60, `${tag} ${i.k} at ${i.x}, board ${board}`);
        if (t === I.lengthOf(name, geo.env) && !geo.env.storm) for (const i of town) assert.ok(board - (i.x + 12) >= 95, `${tag} ${i.k} at ${i.x}, board ${board}`);
      }
      if (l && name === "drying") for (const d of list.filter((i) => THROWN.includes(i.sp))) assert.ok(l.x - d.x >= 96, tag);
    }
  });
  test("nobody and nothing is before the saint's figure or touches it; only her water, at its feet", () => {
    let n = 0;
    for (const { list, tag, t } of moments()) {
      const l = key(list, "litter");
      if (!l || t % 400) continue;
      n++;
      // the figure with a hand's breadth round it: from the board to over its head
      const box = [l.x - 8, l.x + 8, l.y + 12, l.y + 30];
      for (const i of list) {
        if (i === l || Math.abs(i.x - l.x) > 40 || ["wall", "church", "churchFill", "churchDoor", "door", "halfDoor", "doorFill", "farbank", "sand", "shore", "strip", "bush", "post", "pole", "bell", "fog", "stream", "eave", "deep"].includes(i.sp)) { if (i !== l && ["post", "pole"].includes(i.sp)) assert.ok(i.z < l.z || Math.abs(i.x - l.x) > 14, `${tag} ${i.k}`); if (i.sp === "stream") continue; if (i.sp !== "eave") continue; }
        if (i === l) continue;
        const low = i.k === "drip0" ? 24 : 0;
        // the woman in her doorway stands so high behind it that only her skirt, legs and steps are there
        for (const c of cells(i)) if (!(i.k === "ow" && i.z < l.z && (c.y < i.y + 14 || !"yYsHk".includes(c.ch)))) assert.ok(c.x + 2 <= box[0] || c.x >= box[1] || c.y + 2 <= Math.max(box[2], l.y + low) || c.y >= box[3], `${tag} ${i.k} ${pose(i) || ""} at ${c.x - l.x} ${c.y - l.y}`);
      }
    }
    assert.ok(n > 500);
  });
  test("the litter is on its sticks or on all four bearers' hands; they come and go with it as one", () => {
    let held = 0, lift = 0;
    for (const { list, tag } of moments()) {
      const l = key(list, "litter");
      if (!l) continue;
      const sticks = list.filter((i) => /^fork/.test(i.k) && Math.abs(Math.abs(i.x - l.x) - 35) < 1 && Math.abs(l.y - i.y - 7) < 0.5);
      if (sticks.length === 2) continue;
      held++;
      const four = I.BEARERS.map((k) => key(list, k));
      assert.ok(four.every((b) => b && /^carry/.test(pose(b)) && Math.abs(b.op - l.op) < 0.01), tag);
      assert.deepEqual(four.map((b) => Math.round(b.x - l.x)).sort((a, b) => a - b), [-40, -26, 26, 40], tag);
      if (/^carried-home/.test(tag) && four.some((b) => /Low|Mid/.test(pose(b)))) lift++;
    }
    assert.ok(held > 300 && lift > 10, `${held} ${lift}`);
  });
  test("everybody and everything stands on sand or in the water, at every width and in every weather", () => {
    let sand = 0, wet = 0;
    for (const { list, tag } of moments()) for (const i of list) {
      if (i.fig) assert.ok(i.on, `${tag} ${i.k} stands nowhere`);
      if (!i.on || i.on === "step") continue;
      if (i.on === "water") { wet++; assert.ok(i.y + i.cut <= i.line, `${tag} ${i.k} wades above the river: ${i.y + i.cut} > ${i.line}`); }
      else { sand++; assert.ok(i.y >= i.line - 0.5 && i.y <= i.top, `${tag} ${i.k} at ${i.y}, sand ${i.line} to ${i.top}`); }
    }
    assert.ok(sand > 1000 && wet > 1000);
  });
  test("nothing thrown ever flies towards the litter", () => {
    for (const o of WEATHERS) for (const W of [224, 366, 560]) for (const name of ["splash", "drying"]) {
      const geo = G(o, { W, narrow: W < 340 }), from = {};
      for (let t = 0; t <= I.lengthOf(name, geo.env); t += 50) for (const d of I.frame(name, geo, t).list) if (d.sp === "drop" && /d\d$/.test(d.k)) { from[d.k] = from[d.k] ?? d.x; assert.ok(d.x <= from[d.k] + 1, `${name} ${W} ${JSON.stringify(o)} ${t} ${d.k}`); }
    }
  });
  test("clothes are never near the colour of skin, dry or wet", () => {
    const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    for (const look of ["dry", "wet"]) for (const [who, o] of Object.entries(I.CAST)) for (const c of [o.shirt, o.sh, o.low, o.skirt, o.shawl].filter(Boolean)) {
      const pal = I.DRESS[look][who].pal, d = Math.hypot(...rgb(pal[c]).map((v, i) => v - rgb(pal.s)[i]));
      assert.ok(d > 70, `${look} ${who} ${c} ${pal[c]} ${d}`);
    }
  });
  test("the litter is level and never run with; it stays out of the night and of the splash at the edge", () => {
    for (const { name, list, geo, tag } of moments()) {
      if (key(list, "litter") && geo.band) assert.ok(!["splash", "dry-night", "canopy"].includes(name), tag);
      if (key(list, "litter")) assert.notEqual(name, "dry-night", tag);
      assert.equal(key(list, "litter")?.flip || false, false, tag);
    }
  });
  test("the grandmother's water is the only water on the figure", () => {
    for (const { name, list, tag } of moments()) if (key(list, "stream")) { assert.equal(name, "the-bath", tag); assert.equal(pose(key(list, "gm")), "pour", tag); }
  });
});

describe("the art", () => {
  test("every figure has a frame for every pose", () => {
    for (const look of ["dry", "wet", "cold", "coldwet"]) assert.ok(I.FIGS[look], look);
    assert.ok(I.NAMES.every((n) => I.POSES[n]));
  });
  test("the saint's figure has no face: no eye or mouth on its head", () => {
    const head = I.ART.litter.frames[0].slice(6, 9).map((r) => r.slice(23, 29)).join("");
    assert.ok(!/[km]/.test(head), head);
  });
  test("plain words in the card's text", () => {
    const about = JSON.parse(fs.readFileSync(new URL("../../../src/about/bano-de-san-juan-mx.json", import.meta.url), "utf8"));
    assert.match(about.weather.storm, /^Nobody goes near the river: the litter stands under the church porch/);
    assert.doesNotMatch(about.weather.storm, /tree/);
    assert.match(about.scenes["dry-night"], /poles still stand/);
    assert.ok(!/baptis(e|ed|m)\b|make it rain|always rains|mayor/i.test(JSON.stringify(about)));
  });
});
