// Juneteenth: 19 June (no lead-up, no afterglow), the scene each phase plays,
// the weather's touches and the content rules (skin and faces drawn, a red
// table, a pot that is nothing but a pot, a sheet of paper for the reader, the grill's lid closed), and where
// people stand: beside the pictures, never on them, on the bottom edge too.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const S = T.season("juneteenth-us");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Juneteenth on the calendar", () => {
  test("the research's sample dates, 2027–2031, and 2026", () => {
    for (let y = 2026; y <= 2031; y++) assert.deepEqual(beat(y, 6, 19), ["juneteenth-us", "day", 0], `${y}`);
  });
  test("one day only: nothing on 18 or 20 June, whatever the weekday, 2026–2050", () => {
    for (let y = 2026; y <= 2050; y++) {
      assert.equal(beat(y, 6, 18), null, `${y} 18th`);
      assert.deepEqual(beat(y, 6, 19), ["juneteenth-us", "day", 0], `${y}`);
      assert.equal(beat(y, 6, 20), null, `${y} 20th`);
    }
  });
  test("a United States show, nationwide; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    const at = (date, cfg = only("juneteenth-us")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-06-19"), ["juneteenth-us", "day"]);
    assert.equal(at("2027-06-18"), null);
    assert.equal(at("2027-06-19", { seasons: { ...only("juneteenth-us").seasons, "juneteenth-us": false } }), null);
  });
});

const ctx = (phase, o = {}) => ({ part: "day", phase, family: "clear", band: "warm", condition: "sunny", rising: null, ...o });
describe("Juneteenth: the scene per phase and weather", () => {
  test("each phase has its own scene", () => {
    const scene = (phase, o) => { const p = I.plan(ctx(phase, o)); return [p.scene, ...p.decor]; };
    assert.deepEqual(scene("night", { rising: true }), ["rest", "grill"]);
    assert.deepEqual(scene("dawn"), ["setup", "table", "grill"]);
    assert.deepEqual(scene("morning"), ["graves", "stones"]);
    assert.deepEqual(scene("afternoon"), ["cookout", "table", "grill"]);
    assert.deepEqual(scene("dusk"), ["reading", "table", "reading"]);
    assert.deepEqual(scene("night", { rising: false }), ["lamps", "table", "park"]);
  });
  test("rain and storm: covers and umbrellas, no ball; snow: covers, no ball, no umbrellas", () => {
    for (const family of ["rain", "storm"]) {
      const p = I.plan(ctx("afternoon", { family }));
      assert.deepEqual([p.covered, p.umbrella, p.game], [true, true, false], family);
      assert.deepEqual(I.lookOf("table", p), I.tableLook({ food: true, people: true, covered: true, umbrella: true }));
      assert.equal(I.lookOf("table", p).sprite, "tableTall");
      assert.deepEqual(I.lookOf("grill", p), I.grillLook({ cook: true, covered: true, umbrella: true }));
      assert.equal(I.lookOf("grill", p).sprite, "grillWet");
    }
    const s = I.plan(ctx("afternoon", { family: "snow" }));
    assert.deepEqual([s.covered, s.umbrella, s.game], [true, false, false]);
    assert.deepEqual(I.lookOf("table", s), I.tableLook({ food: true, people: true, covered: true }));
    assert.equal(I.lookOf("table", s).sprite, "table", "no umbrellas");
    assert.equal(I.plan(ctx("afternoon")).game, true);
  });
  test("lamps at dusk, at night and in fog; the grill is left alone before the day", () => {
    assert.equal(I.plan(ctx("dusk")).lamps, true);
    assert.equal(I.plan(ctx("afternoon", { family: "fog" })).lamps, true);
    assert.equal(I.plan(ctx("afternoon")).lamps, false);
    assert.deepEqual(I.lookOf("grill", I.plan(ctx("night", { rising: true }))), I.grillLook({}));
    assert.deepEqual(I.lookOf("grill", I.plan(ctx("dawn"))), I.grillLook({}));
    assert.deepEqual(I.lookOf("table", I.plan(ctx("dusk"))), I.tableLook({ food: true, lamps: true }));
  });
  test("every look a scene can ask for has its frame, in every weather, phase and tick", () => {
    for (const phase of ["dawn", "morning", "afternoon", "dusk", "night"]) for (const rising of [true, false]) for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) for (const condition of ["sunny", "windy"]) for (const set of [0, 1, 2, 3]) {
      const p = I.plan(ctx(phase, { rising, family, condition }), { set });
      for (const id of p.decor) for (let n = 0; n < 12; n++) {
        const { sprite, frame } = I.lookOf(id, p, n);
        assert.ok(I.ART[sprite].frames[frame], `${id}: ${sprite} ${frame} (${phase} ${family} ${condition} set ${set} tick ${n})`);
        assert.equal(sprite, I.lookOf(id, p).sprite, "one picture through the scene");
      }
    }
  });
  test("what the dawn has set stays: the cloth, the glasses, the bowl, each a visit more", () => {
    const table = (set) => I.lookOf("table", I.plan(ctx("dawn"), { set }));
    assert.equal(I.SET_STEPS.length, 3);
    assert.deepEqual(I.lookOf("table", I.plan(ctx("dawn"))), table(0), "bare boards on a new date");
    assert.equal(new Set([0, 1, 2, 3].map((n) => table(n).frame)).size, 4);
  });
  test("the neighbour's pot stays on the table for the date, in the afternoon, at the reading and under the lamps", () => {
    for (const [phase, o] of [["afternoon", {}], ["afternoon", { family: "rain" }], ["dusk", {}], ["dusk", { family: "snow" }], ["night", { rising: false }], ["night", { rising: false, family: "storm" }]]) {
      const at = (seen) => { const { sprite, frame } = I.lookOf("table", I.plan(ctx(phase, o), seen)); return I.ART[sprite].frames[frame].join("\n"); };
      assert.ok(!at({}).includes(I.POT[1]) && at({ pot: true }).includes(I.POT[1]), `${phase} ${o.family || ""}`);
    }
  });
  test("the weather sentences say what the plan does, and speak of food only where food is out", () => {
    const { weather } = JSON.parse(fs.readFileSync(new URL("../../../src/about/juneteenth-us.json", import.meta.url), "utf8"));
    for (const family of ["rain", "storm", "snow", "fog"]) {
      const text = weather[family], p = I.plan(ctx("afternoon", { family, condition: family === "storm" ? "lightning-rainy" : "cloudy" }));
      assert.equal(/cover/.test(text), p.covered, family);
      assert.equal(/umbrella/.test(text), p.umbrella, family);
      assert.equal(/no ball game/.test(text), !p.game, family);
      assert.equal(/lamps/.test(text), p.lamps, family);
      assert.equal(/flutter/.test(text), p.wind >= 2, family);
      if (p.covered) assert.match(text, /where food is out/, `${family}: nothing to cover at the stones or before the day`);
    }
  });
  test("cloth and paper flutter in wind and in a storm, not in a breeze", () => {
    const moves = (id, phase, o) => { const p = I.plan(ctx(phase, o)); return I.lookOf(id, p, 1).frame !== I.lookOf(id, p, 0).frame; };
    assert.equal(moves("table", "afternoon", { condition: "windy" }), true);
    assert.equal(moves("table", "afternoon", { family: "storm", condition: "lightning-rainy" }), true);
    assert.equal(moves("table", "afternoon", {}), false);
    const frames = (o) => Array.from({ length: 6 }, (_, n) => I.lookOf("reading", I.plan(ctx("dusk", o)), n).frame);
    assert.ok(frames({ condition: "windy" }).includes(3) && !frames({}).includes(3));
  });
  test("nobody is in two places at once, and no two people of a scene look the same", () => {
    for (const [scene, C] of Object.entries(I.CAST)) {
      const all = [...(C.table || []), ...(C.grill || []), ...(C.reading || []), ...C.come];
      assert.equal(new Set(all).size, all.length, `${scene}: ${all}`);
      const looks = all.map((who) => { const P = I.PEOPLE[who]; return `${P.kid ? "kid" : "adult"} ${P.hair} ${P.skin} ${P.map.H} ${P.map.C}`; });
      assert.equal(new Set(looks).size, looks.length, scene);
    }
    // and the pictures hold who CAST says: their shirts
    const at = (rows, who) => rows.join("").includes(I.PEOPLE[who].map.C.repeat(4));
    for (const who of I.CAST.cookout.table) assert.ok(at(I.TABLE[I.tableLook({ food: true, people: true }).frame], who), who);
    assert.ok(at(I.GRILL[1], "uncle"));
    for (const who of I.CAST.reading.reading) assert.ok(at(I.READING[0], who), who);
  });
});

describe("Juneteenth: where people stand", () => {
  const L = (vw) => ({ c: null, x0: 14, x1: vw - 14, y: 798 });
  const W = Object.fromEntries(["table", "grill", "stones", "reading", "park"].map((id) => [id, (I.ART[id].frames[0][0].length + 2) * 2]));
  const PLANS = [["small hours", "night", { rising: true }], ["dawn", "dawn"], ["morning", "morning"], ["afternoon", "afternoon"], ["dusk", "dusk"], ["night", "night", { rising: false }]];
  test("a card holds a scene's pictures side by side and a place for whoever comes, wherever they slide; a narrower card holds none of it", () => {
    for (const [name, phase, o] of PLANS) {
      const p = I.plan(ctx(phase, o)), [a, b] = p.decor, { need } = I.cardSpots(p, W, 2000);
      assert.equal(I.cardSpots(p, W, need - 1).x, null, name);
      for (const width of [need, need + 1, 288, 300, 346, 384, 600].filter((v) => v >= need)) {
        const { x, lo, hi, span, inset, slide } = I.cardSpots(p, W, width), n = I.CAST[p.scene].come.length && (p.scene === "graves" ? 3 : 1);
        assert.ok(lo <= x[a] && x[a] <= hi && hi + span <= width - 6, `${name} on ${width}`);
        if (b) assert.equal(x[b], x[a] + W[a] + I.GAP[b], `${name}: side by side`);
        // where the core slides them, the second may go on either side: never into the first
        if (b && slide) for (let v = inset; v <= width - inset - W[a]; v++) assert.ok(v + W[a] + I.GAP[b] + W[b] <= width - 6 || v - I.GAP[b] - W[b] >= 6, `${name} on ${width}: the second beside the first at ${v}`);
        if (!n) continue;
        for (const at of [lo, x[a], hi]) {
          const P = I.places({ x0: 12, x1: width - 12 }, { x: at, w: W[a] }, b ? [{ x: at + W[a] + I.GAP[b], w: W[b] }] : [], n, p.scene === "graves" ? 24 : undefined);
          assert.equal(P && P.xs.length, n, `${name} on ${width} at ${at}: ${JSON.stringify(P)}`);
        }
      }
    }
  });
  test("on the bottom edge the pictures never overlap, from 320 px, and whoever comes has a place", () => {
    for (const vw of [320, 360, 390, 480, 800, 1280, 1920]) for (const [scene, ids] of Object.entries({ rest: ["grill"], setup: ["table", "grill"], graves: ["stones"], cookout: ["table", "grill"], reading: ["table", "reading"], lamps: ["table", "park"] })) {
      const at = I.edgeSpots(scene, vw, W), box = ids.map((id) => ({ x: at[id], w: W[id] }));
      assert.deepEqual(Object.keys(at).sort(), [...ids].sort());
      for (const b of box) assert.ok(b.x >= 0 && b.x + b.w <= vw, `${scene} at ${vw}: on the screen`);
      if (box[1]) assert.ok(box[0].x + box[0].w <= box[1].x || box[1].x + box[1].w <= box[0].x, `${scene} at ${vw}: ${JSON.stringify(box)}`);
      const n = I.CAST[scene].come.length && (scene === "graves" ? 3 : 1);
      if (!n) continue;
      const P = I.places(L(vw), box[0], box.slice(1), n, scene === "graves" ? 24 : undefined);
      assert.equal(P && P.xs.length, n, `${scene} at ${vw}: ${JSON.stringify(P)}`);
      if (scene === "cookout") assert.ok(I.freeSpan(L(vw), box).reduce((a, b) => b - a) >= 116, `room to play at ${vw}`);
    }
  });
  test("places are beside the box and clear of the others, or there is none", () => {
    const box = { x: 200, w: 50 };
    for (const others of [[], [{ x: 20, w: 100 }], [{ x: 262, w: 60 }]]) {
      const P = I.places(L(390), box, others, 3);
      for (const x of P.xs) for (const b of [box, ...others]) assert.ok(x + 14 <= b.x + 1 || x - 14 >= b.x + b.w - 1, `${x} on ${JSON.stringify(b)}`);
      assert.ok(P.away >= 0);
    }
    assert.equal(I.places({ x0: 200, x1: 260 }, box, [], 1), null);
    assert.equal(I.places(L(390), box, [{ x: 0, w: 190 }, { x: 260, w: 130 }], 1), null);
  });
  test("the free stretch is the widest one no picture stands on", () => {
    assert.deepEqual(I.freeSpan({ x0: 10, x1: 380 }, [{ x: 90, w: 100 }, { x: 4, w: 76 }]), [190, 380]);
    assert.deepEqual(I.freeSpan({ x0: 10, x1: 380 }, []), [10, 380]);
  });
});

describe("Juneteenth: the drawing", () => {
  // How many pixels two frames of one size differ in.
  const differ = (a, b) => a.reduce((n, r, y) => n + [...r].filter((c, x) => c !== b[y][x]).length, 0);
  test("every figure has a skin of the three, a face with an eye on each standing frame, and no frame without it", () => {
    for (const who of [...Object.keys(I.PEOPLE), "pitcher"]) {
      const skin = I.PEOPLE[who === "pitcher" ? "father" : who].skin;
      assert.ok(I.SKINS.includes(skin), who);
      for (const [i, f] of I.sheet(who).entries()) {
        const rows = f.slice(0, who === "girl" || who === "boy" ? 6 : 7);
        assert.ok(rows.some((r) => r.includes(`k${skin}`) || r.includes(`${skin}k${skin}`)), `${who} frame ${i}: the face and its eye`);
      }
      const colours = I.sheet(who).join("");
      assert.ok(!/[CASLK]/.test(colours), `${who}: no capital left uncoloured`);
    }
  });
  test("all frames of a picture have one size", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const [first] = a.frames;
      for (const f of a.frames) assert.ok(f.length === first.length && f.every((r) => r.length === first[0].length), name);
    }
  });
  test("the laid table holds the red jug, the red cake and the strawberries, in every weather", () => {
    const has = (rows, part) => part.some((line) => rows.some((r) => r.includes(line.replace(/\./g, ""))));
    const looks = [];
    for (const people of [true, false]) for (const covered of [true, false]) for (const lamps of people ? [true, false] : [true]) looks.push(I.tableLook({ food: true, people, covered, lamps }));
    looks.push(I.tableLook({ food: true, people: true, covered: true, umbrella: true }));
    for (const [list, frames] of [[I.TABLE, looks.filter((k) => k.sprite === "table").map((k) => k.frame)], [I.TABLE_TALL, looks.filter((k) => k.sprite === "tableTall").map((k) => k.frame)]]) {
      assert.ok(frames.length && !frames.includes(-1));
      for (const f of frames) {
        const all = list[f].join("");
        assert.ok((all.match(/t/g) || []).length >= 25, "the tea");
        assert.ok((all.match(/c/g) || []).length >= 25, "the cake");
        assert.ok((all.match(/r/g) || []).length >= 15, "the strawberries");
      }
    }
    assert.ok(has(I.TABLE[I.tableLook({ food: true, people: true }).frame], ["cccccccc"]));
    for (const set of [0, 1, 2, 3]) assert.ok(!/[tc]/.test(I.TABLE[I.tableLook({ set }).frame].join("")), "no food at dawn");
  });
  test("the neighbour's pot has a lid and handles, and no red or green in it, in her hands or on the table", () => {
    for (const rows of [I.DISH, I.POT]) assert.match(rows.join(""), /^[.klf]+$/, "yellow enamel, wood and dark handles only");
    assert.match(I.DISH[0], /kk/, "the knob");
    assert.ok([I.DISH[2], I.POT[1]].every((r) => r[0] === "k" && r.at(-1) === "k"), "the handles");
  });
  test("under a cover the meat stays on its platter: the cook's tongs never reach into the cover, and still move", () => {
    for (const [list, umbrella] of [[I.GRILL, false], [I.GRILL_WET, true]]) {
      const [low, up] = [false, true].map((u) => list[I.grillLook({ cook: true, covered: true, umbrella, up: u }).frame]);
      const under = (g) => g.map((r) => r.slice(0, 24));
      const meat = (g) => (g.join("").match(/[MN]/g) || []).length;
      assert.equal(meat(low), 16);
      assert.equal(meat(up), 16, "no piece in the air");
      const [a, b] = [low, up].map(under), shelf = a.findIndex((r) => r.includes("llllllll"));
      assert.ok(shelf > 0, "the shelf");
      assert.deepEqual(a.slice(0, shelf), b.slice(0, shelf), "nothing moves inside the cover");
      assert.ok(!a.slice(0, shelf).some((r) => r.slice(14).includes("T")), "no tongs in it");
      assert.ok(differ(low, up) >= 4, "they swing");
    }
  });
  test("breath and sweat at the reading and the grill start at a face: its mouth, or beside its brow", () => {
    for (const [id, pic, people] of [["reading", I.READING[0], 4], ["grill", I.GRILL[I.grillLook({ cook: true }).frame], 1]]) {
      const M = I.MOUTHS[id], skin = (x, y) => I.SKINS.includes((pic[pic.length - 1 - y] || "")[x]) || (pic[pic.length - 1 - y] || "")[x] === "k";
      assert.ok(M.mouth.length === people && M.brow.length === people, id);
      for (const [x, y] of M.mouth) assert.ok([-1, 0, 1, 2].some((d) => skin(x + d, y) || skin(x - d, y)), `${id}: a mouth at ${x}, ${y}`);
      const eyes = pic.flatMap((r, y) => [...r].flatMap((c, x) => (c === "k" && I.SKINS.includes(r[x - 1]) && I.SKINS.includes(r[x + 1]) ? [[x, pic.length - 1 - y]] : [])));
      assert.equal(eyes.length, people, `${id}: ${JSON.stringify(eyes)}`);
      for (const [i, [x, y]] of [...eyes].sort((p, q) => p[0] - q[0]).entries()) {
        assert.ok(Math.abs(M.mouth[i][0] - x) <= 3 && y - M.mouth[i][1] >= 0 && y - M.mouth[i][1] <= 3, `${id}: mouth ${M.mouth[i]} by the eye ${x}, ${y}`);
        assert.ok(M.brow[i][0] !== x && Math.abs(M.brow[i][1] - y) <= 3, `${id}: brow ${M.brow[i]} beside the eye ${x}, ${y}`);
      }
    }
  });
  test("the reader holds a sheet of paper with lines, in every frame, wet or dry", () => {
    for (const f of [...I.READING, ...I.READING_WET]) assert.ok(f.filter((r) => r.includes("nTTTT")).length >= 3);
  });
  test("the reading moves to be seen: the frames differ by far more than a pixel, wet or dry", () => {
    for (const list of [I.READING, I.READING_WET]) {
      for (const [a, b, least] of [[0, 1, 15], [0, 2, 30], [1, 2, 30]]) assert.ok(differ(list[a], list[b]) >= least, `frames ${a} and ${b}: ${differ(list[a], list[b])}`);
    }
    const p = I.plan(ctx("dusk"));
    assert.deepEqual([...new Set(Array.from({ length: 6 }, (_, n) => I.lookOf("reading", p, n).frame))].sort(), [0, 1, 2]);
  });
  test("the two at the table move too, by day and under the lamps", () => {
    for (const [phase, o] of [["afternoon", {}], ["night", { rising: false }], ["night", { rising: false, family: "rain" }]]) {
      const p = I.plan(ctx(phase, o)), list = Array.from({ length: 6 }, (_, n) => I.lookOf("table", p, n)), art = I.ART[list[0].sprite].frames;
      assert.ok(differ(art[list[0].frame], art[list[3].frame]) >= 15, `${phase}: ${differ(art[list[0].frame], art[list[3].frame])}`);
    }
  });
  test("a hand held out to tell leaves two clear columns before the face", () => {
    for (const who of ["gran", "neighbour", "father"]) {
      const f = I.sheet(who)[I.TELL], skin = I.PEOPLE[who].skin, hand = Math.max(...f.slice(5, 8).map((r) => r.lastIndexOf(skin)));
      const face = f[5].lastIndexOf(skin);
      assert.ok(hand - face >= 3, `${who}: hand ${hand}, chin ${face}`);
    }
  });
  test("no umbrella's stick crosses a face, and no face loses a pixel to it", () => {
    // every pixel of a dry picture's faces is there, unchanged, in the wet one
    const face = (dry, wet, from) => { for (const [y, r] of dry.entries()) for (const [x, c] of [...r].entries()) if (I.SKINS.includes(c) || c === "k") assert.equal(wet[y + from][x], c, `pixel ${x}, ${y}`); };
    const lamps = I.TABLE_TALL[I.tableLook({ food: true, people: true, covered: true, lamps: true }).frame], wet = I.TABLE_TALL[I.tableLook({ food: true, people: true, covered: true, umbrella: true, lamps: true }).frame];
    face(lamps, wet, 0);
    face(I.READING[0], I.READING_WET[0], I.READING_WET[0].length - I.READING[0].length);
    face(I.GRILL[I.grillLook({ cook: true, covered: true }).frame], I.GRILL_WET[0], I.GRILL_WET[0].length - I.GRILL[0].length);
  });
  test("the ball never lies over the pitcher's face, held or caught", () => {
    const f = I.sheet("pitcher"), skin = I.PEOPLE.father.skin;
    for (const k of [I.HOLD, I.CATCH]) {
      const rows = f[k].slice(0, 6), front = Math.max(...rows.map((r) => r.lastIndexOf(skin)));
      const faceEdge = (front + 3) * 2 - (f[k][0].length + 2); // px from his centre, the outline included
      assert.ok(I.BALL_AT[k][0] - 6 >= faceEdge, `${k}: ball from ${I.BALL_AT[k][0] - 6}, face to ${faceEdge}`);
    }
  });
  test("the grill is a grill: a closed lid with a handle, a wheel, thin legs, and a platter of meat while it is in use", () => {
    const cooking = I.GRILL[I.grillLook({ cook: true }).frame], alone = I.GRILL[I.grillLook({}).frame], kettle = (g) => g.map((r) => r.slice(0, 15));
    for (const g of [cooking, alone]) {
      const k = kettle(g), rim = k.findIndex((r) => /i{15}/.test(r));
      assert.ok(rim > 0 && k[rim - 1].includes("RRRRRRRRRRRRR") && k[rim + 1].includes("DDDDDDDDDDDDD"), "the lid on the bowl, the rim between");
      assert.ok(k.slice(0, rim).some((r) => r.includes("aaaaa")), "the handle");
      assert.ok(k.slice(-3).every((r) => r.includes("k")), "the wheel");
      assert.ok(k.slice(-5, -3).every((r) => !/TT/.test(r)), "thin legs");
    }
    const meat = (g) => (g.join("").match(/[MN]/g) || []).length;
    assert.ok(meat(cooking) >= 14, "meat on the shelf");
    assert.equal(meat(alone), 0, "none before the day");
    assert.ok(meat(I.GRILL[I.grillLook({ cook: true, up: true }).frame]) > meat(cooking), "a piece in the tongs");
  });
  test("no open flame: the grill and its cook use no fire colours", () => {
    for (const f of [...I.GRILL, ...I.GRILL_WET]) assert.ok(!/[yf]/.test(f.join("")));
  });
  test("the texts name no melon and no flag", () => {
    for (const file of ["src/about/juneteenth-us.json", "tools/links/juneteenth-us.txt"]) {
      assert.doesNotMatch(fs.readFileSync(new URL(`../../../${file}`, import.meta.url), "utf8"), /melon|flag/i, file);
    }
  });
});
