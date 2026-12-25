// 22 mé (Martinique): one day on 22 May, the scene from the time of day
// (sceneOf), the weather's changes (plan), who stands where in a row (rows,
// layout), and the pictures' rules: two hands on the skin, two short sticks,
// the only fire the torches' still flames, nobody's feet off the ground.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("vingt-deux-me-fr");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ family: "clear", condition: "sunny", band: "warm", phase: "morning", rising: true, part: "day", dayIndex: 0, ...o });
const ART = I.ART;

describe("22 mé on the calendar", () => {
  test("22 May only, 2027–2031 (no lead-up, no afterglow)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 5, 21), null, `${y}-05-21`);
      assert.deepEqual(beat(y, 5, 22), ["vingt-deux-me-fr", "day", 0], `${y}-05-22`);
      assert.equal(beat(y, 5, 23), null, `${y}-05-23`);
    }
  });
  test("the facts: a fixed date, Martinique, the French calendar", () => {
    assert.deepEqual([...S.date.how], ["fixed", 5, 22, 5, 22]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Martinique"]);
    assert.equal(S.name, "22 mé");
    assert.equal(S.since, "0.3.4");
  });
  test("on with the French regional set; through the card on its date", () => {
    const on = (cfg, date) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b ? b.id : null; };
    assert.equal(on({ ...only("vingt-deux-me-fr"), shows: { cultures: ["france/regional"] } }, "2027-05-22"), "vingt-deux-me-fr");
    assert.equal(on(only("vingt-deux-me-fr"), "2027-05-22"), "vingt-deux-me-fr");
    assert.equal(on(only("vingt-deux-me-fr"), "2027-05-23"), null);
  });
});

describe("the day's scenes", () => {
  test("one for each time of day, in order", () => {
    const at = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
    assert.deepEqual([at("night", true), at("dawn", true), at("morning", true), at("afternoon", false), at("dusk", false), at("night", false)],
      ["wait", "drums", "march", "bele", "torches", "torches"]);
    assert.deepEqual(I.SCENES, ["wait", "drums", "march", "bele", "torches"]);
  });
  test("the weather changes the pace, the rain things, flames and whether dominoes are out; never the scene", () => {
    const p = (o) => I.plan(ctx({ phase: "afternoon", ...o }));
    assert.deepEqual([p({}).dominoes, p({}).rain, p({}).flame, p({}).pace], [true, false, 0, 1]);
    for (const family of ["rain", "storm", "snow", "exceptional"]) assert.equal(p({ family }).dominoes, false, family);
    assert.equal(p({ family: "rain" }).rain, true);
    assert.equal(p({ family: "rain" }).flame, 2, "low in the rain");
    assert.equal(p({ condition: "windy" }).flame, 1, "leaning in the wind");
    assert.equal(p({ family: "storm" }).pace > 1, true);
    assert.equal(p({ band: "freezing" }).breath, true);
    assert.equal(p({ band: "hot" }).sweat, true);
    for (const family of ["rain", "storm", "snow"]) assert.equal(p({ band: "hot", family }).sweat, false, `no sweat: ${family}`);
    for (const family of ["clear", "rain", "storm", "snow", "fog", "exceptional"]) assert.equal(p({ family }).scene, "bele");
  });
  test("the light round a torch flame: wider at night than at dusk, widest in fog", () => {
    const glow = (phase, family) => I.plan(ctx({ phase, family, rising: false })).glow;
    assert.ok(glow("night", "clear") > glow("dusk", "clear"));
    for (const phase of ["dusk", "night"]) assert.ok(glow(phase, "fog") > glow("night", "clear"), phase);
  });
  test("the hill road is white in snow, sand-coloured without", () => {
    const road = (snow) => { const box = { w: 200, h: 24, data: { snow }, el: {} }; I.drawHill(box); return [...new Set([...box.el.innerHTML.matchAll(/data-road[^>]*background:(#\w+)/g)].map((m) => m[1]))]; };
    assert.deepEqual([road(true), road(false)], [["#f4f7fb"], ["#d2bb8f"]]);
  });
});

// The figures of a row as laid out in a box w px wide.
const row = (scene, n, w, o = {}) => I.layout(I.rows(scene, I.plan(ctx({ phase: { drums: "dawn", bele: "afternoon" }[scene], ...o })))[n], w);
const apart = (list) => list.every((it, i) => !i || it.x >= list[i - 1].x + list[i - 1].w);

describe("who stands where", () => {
  test("dawn: the conch first, then three drums in a row; a second row of three", () => {
    assert.deepEqual(row("drums", 0, 376).map((i) => i.fig), ["conch", "drum", "drum", "drum"]);
    assert.deepEqual(row("drums", 1, 376).map((i) => i.fig), ["drum", "drum", "drum"]);
  });
  test("afternoon: the drum, two dancers facing it, the singer and two who answer; dominoes for other cards", () => {
    const first = row("bele", 0, 376);
    assert.deepEqual(first.map((i) => i.fig), ["drum", "dancer", "dancer", "singer", "chorus", "chorus"]);
    for (const it of first.slice(1)) assert.equal(it.flip, true, `${it.fig} faces the drum, to its left`);
    assert.equal(first[0].flip, undefined, "the drum's skin faces them");
    assert.deepEqual(row("bele", 1, 376).map((i) => i.fig), ["dominoes"]);
  });
  test("on a card under 300 px nobody overlaps and the song keeps its singer and an answer", () => {
    for (const w of [376, 268, 220, 172]) for (const scene of ["drums", "bele"]) {
      const list = row(scene, 0, w);
      assert.ok(apart(list), `${scene} ${w}`);
      assert.ok(list[0].x >= 0 && list.at(-1).x + list.at(-1).w <= w, `${scene} ${w} fits`);
    }
    const narrow = row("bele", 0, 268).map((i) => i.fig);
    assert.ok(narrow.includes("singer") && narrow.includes("chorus") && narrow.includes("drum"), narrow.join());
    // a singer and an answer outlast the second dancer
    assert.deepEqual(row("bele", 0, 200).map((i) => i.fig), ["drum", "dancer", "singer", "chorus"]);
    // the drums outlast the conch
    assert.deepEqual(row("drums", 0, 200).map((i) => i.fig), ["conch", "drum", "drum"]);
    assert.deepEqual(row("drums", 0, 164).map((i) => i.fig), ["drum", "drum"]);
  });
  // The one line along the bottom of a screen without cards, sw px wide.
  const line = (scene, sw, o = {}) => { const P = I.plan(ctx({ phase: { drums: "dawn", bele: "afternoon", wait: "night" }[scene], ...o })); return I.layout(I.oneLine(scene, P), sw - 8); };
  test("without cards on a narrow screen the song stays whole and the dominoes go first", () => {
    for (const sw of [320, 360, 390]) {
      const list = line("bele", sw), names = list.map((i) => i.fig);
      assert.deepEqual(names, ["drum", "dancer", "dancer", "singer", "chorus", "chorus"], `${sw}`);
      assert.ok(apart(list) && list[0].x >= 0 && list.at(-1).x + list.at(-1).w <= sw - 8, `${sw} fits`);
    }
    // where the whole line does not fit, a singer and an answer outlast the second dancer
    assert.deepEqual(line("bele", 230).map((i) => i.fig), ["drum", "dancer", "singer", "chorus"]);
    const wide = line("bele", 1280), n = wide.findIndex((i) => i.fig === "dominoes");
    assert.equal(n, wide.length - 1, "the table last");
    assert.ok(wide[n].x - (wide[n - 1].x + wide[n - 1].w) >= 40, "and apart from the song");
  });
  test("without cards all six drums play where the screen has room, and as many as fit elsewhere", () => {
    const drums = (sw) => line("drums", sw).filter((i) => i.fig === "drum").map((i) => i.variant);
    assert.deepEqual([drums(1280), drums(390), drums(320)], [[0, 1, 2, 3, 4, 5], [0, 1, 2, 3], [0, 1, 2]]);
    for (const sw of [1280, 390, 320]) assert.equal(line("drums", sw)[0].fig, "conch");
  });
});

describe("who moves when", () => {
  const steps = (it, k, begun, from = 0) => Array.from({ length: 40 }, (_, t) => I.frameOf(it, k, t + from, begun));
  test("the conch sounds until the drums are all in, then rests at the waist", () => {
    const conch = { fig: "conch" };
    assert.deepEqual([...new Set(steps(conch, 0, 3, 3))].sort(), [1, 2], "at the lips");
    assert.deepEqual([...new Set(steps(conch, 0, I.PAIRS.length, 3))], [0], "lowered");
  });
  test("the drums join in order; the dancers step to both sides, not in unison; the one waiting lays a hand on the drum now and then", () => {
    const drum = (variant, begun) => new Set(steps({ fig: "drum", variant }, 0, begun)).size;
    assert.deepEqual([drum(0, 1), drum(1, 1), drum(4, 5), drum(5, 5)], [3, 1, 3, 1]);
    const [a, b] = [1, 2].map((k) => steps({ fig: "dancer" }, k, 99));
    for (const d of [a, b]) assert.deepEqual([...new Set(d)].sort(), [0, 1, 2]);
    assert.notDeepEqual(a, b);
    assert.deepEqual([...new Set(steps({ fig: "waiter" }, 0, 99))].sort(), [0, 1]);
  });
});

// Pixels of a colour among a frame's columns x0…x1 and rows y0…y1.
const where = (f, ch, x0 = 0, x1 = 99, y0 = 0, y1 = 99) => {
  const out = [];
  f.forEach((r, y) => [...r].forEach((c, x) => { if (ch.includes(c) && x >= x0 && x <= x1 && y >= y0 && y <= y1) out.push([x, y]); }));
  return out;
};
const groups = (pts) => {
  const left = new Set(pts.map(String)), out = [];
  for (const p of pts) {
    if (!left.has(String(p))) continue;
    const g = [p];
    left.delete(String(p));
    for (let i = 0; i < g.length; i++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
      const q = [g[i][0] + dx, g[i][1] + dy];
      if (left.delete(String(q))) g.push(q);
    }
    out.push(g);
  }
  return out;
};

// Rows y0…y1 and columns x0…x1 of a frame.
const part = (f, x0, x1, y0, y1) => f.slice(y0, y1 + 1).map((r) => r.slice(x0, x1 + 1));
const SKIN = "12345";
// Who a figure of a row is: people by their number.
const who = (it) => (it.fig === "conch" ? [I.CONCH_BLOWER] : it.fig === "drum" ? I.PAIRS[it.variant] : it.fig === "dominoes" ? I.TABLE
  : it.fig === "dancer" ? [I.DANCERS[+it.sp.slice(-1)]] : [I.SINGERS[+it.sp[6]]]);

describe("the people", () => {
  test("nobody stands twice in one scene", () => {
    for (const phase of ["dawn", "afternoon"]) for (const family of ["clear", "rain"]) {
      const P = I.plan(ctx({ phase, family })), all = I.rows(P.scene, P).flat().flatMap(who);
      assert.equal(new Set(all).size, all.length, `${phase} ${family}: ${all}`);
    }
    for (const list of [I.MARCHERS, I.BEARER_PEOPLE]) assert.equal(new Set(list).size, list.length);
    const looks = I.PEOPLE.map((p) => [p.hair, p.H, p.S, p.J, p.P].join());
    assert.equal(new Set(looks).size, looks.length, "no two look alike");
  });
  test("one head each: at the drum the same hair and face as in the march", () => {
    let seen = 0;
    I.PAIRS.forEach((pair, k) => pair.forEach((p, j) => {
      const m = I.MARCHERS.indexOf(p);
      if (m < 0) return;
      seen++;
      assert.deepEqual(part(ART.unit.frames[k * 3], j ? 1 : 19, j ? 9 : 27, j ? 3 : 0, j ? 8 : 5), part(ART[`walker${m}`].frames[4], 1, 9, 0, 5), `person ${p}`);
    }));
    assert.ok(seen >= 5);
  });
});

describe("the pictures", () => {
  test("no hand and no stick comes up before the stick player's face, on any beat", () => {
    ART.unit.frames.forEach((f, i) => {
      assert.equal(part(f, 10, 16, 0, 8).join("").replace(/\./g, ""), "", `frame ${i}`);
      assert.deepEqual(part(f, 2, 8, 3, 8), part(ART.unit.frames[i - (i % 3)], 2, 8, 3, 8), `frame ${i}: the face stays as it is`);
    });
  });
  test("two hands each: a dancer's open arms, a singer's, a marcher's under an umbrella", () => {
    // the hands: skin between the shoulders and the hips (rows 8-13)
    const hands = (f) => groups(where(f, SKIN, 0, 99, 8, 13)).length;
    for (const n of ["dancer0", "dancer1"]) assert.deepEqual(ART[n].frames.map(hands), [1, 2, 2], `${n}: one at rest before the body, both when the arms open`);
    for (const n of ["singer0", "singer1", "singer2"]) {
      assert.deepEqual(ART[n].frames.map(hands), [1, 2], n);
      assert.deepEqual(ART[`${n}Rain`].frames.map(hands), [2, 2], `${n} in the rain`);
    }
    for (const i of I.MARCHERS.keys()) for (const f of ART[`walker${i}Rain`].frames) assert.equal(hands(f), 2, `walker ${i}`);
  });
  test("an umbrella's shaft ends in a hand and passes in front of the face, its canopy over the hair", () => {
    const check = (name, [x, y], top) => ART[name].frames.forEach((f, i) => {
      assert.ok(SKIN.includes(f[y][x]), `${name} ${i}: a hand at its foot`);
      const nose = Math.max(...where(f, SKIN, 0, 99, top, top + 5).filter(([a]) => a < x - 1).map(([a]) => a));
      assert.ok(x - 1 > nose, `${name} ${i}: the shaft and its outline clear of the nose`);
      assert.ok(y - 11 < top, `${name} ${i}: the canopy above the head`); // its tips are 11 rows over the foot
    });
    for (const n of [0, 1, 2]) check(`singer${n}Rain`, I.HOLD, 0);
    for (const n of I.MARCHERS.keys()) check(`walker${n}Rain`, I.HOLD, 0);
    check("waitRain", I.WAIT_HOLD, 6);
  });
  test("snow lies on every head, and never on a nose", () => {
    for (const name of ["unit", "conch", "dancer0", "dancer1", "singer0", "singer1", "singer2", "wait", "walker0", "walker6", "bearer0"]) {
      const a = ART[name], snow = ART[`${name}Snow`];
      assert.ok(snow && snow.ring === false && snow.frames.length === a.frames.length, name);
      const heads = name === "unit" ? [[0, 12, 3], [18, 28, 0]] : [[0, 9, name === "wait" ? 6 : name === "bearer0" ? 8 : 0]];
      snow.frames.forEach((f, i) => {
        for (const [x0, x1, y0] of heads) {
          assert.ok(where(f, "n", x0 + 1, x1 + 1, y0 + 1, y0 + 3).length >= 5, `${name} ${i}`);
          assert.equal(where(f, "n", x0 + 1, x1 + 1, y0 + 4, y0 + 7).length, 0, `${name} ${i}: the face is clear`);
        }
      });
    }
  });
  test("dominoes: upright tiles before each player, flat ones between, the same in every frame", () => {
    const tiles = (f) => part(f, 13, 40, 11, 13);
    for (const f of ART.dominoes.frames) assert.deepEqual(tiles(f), tiles(ART.dominoes.frames[0]));
    const f = ART.dominoes.frames[0];
    for (const x of [13, 16, 36, 39]) assert.deepEqual(part(f, x, x + 1, 9, 11), ["nn", "kk", "nn"]);
    assert.equal(where(f, "k", 18, 35, 12, 12).length, 3, "three flat tiles, a line across each");
  });

  test("every drum: both hands on the goat skin at rest (two patches), the second player behind with two sticks", () => {
    for (let k = 0; k < I.PAIRS.length; k++) {
      const [d, t] = I.PAIRS[k], rest = ART.unit.frames[k * 3], skin = I.PEOPLE[d].S;
      const onSkin = where(rest, skin, 29, 33, 11, 20);
      assert.equal(groups(onSkin).length, 2, `unit ${k}: two hands on the skin`);
      assert.ok(where(rest, "i", 29, 33, 11, 20).length > 20, "the skin around them");
      assert.equal(groups(where(rest, "i", 11, 17, 7, 18)).length, 2, `unit ${k}: two sticks`);
      // the second player is wholly behind the drummer
      assert.ok(Math.max(...where(rest, I.PEOPLE[t].J).map(([x]) => x)) < Math.min(...where(rest, I.PEOPLE[d].J).map(([x]) => x)), `unit ${k}`);
    }
  });
  test("the only fire is the torches': no flame colour anywhere else, and each flame holds still, well clear of the head", () => {
    for (const [name, a] of Object.entries(ART)) if (!/^bearer\d/.test(name)) for (const f of a.frames) assert.equal(where(f, "f").length, 0, name);
    for (let i = 0; i < 6; i++) {
      const frames = ART[`bearer${i}`].frames;
      for (let v = 0; v < 3; v++) {
        const set = frames.slice(v * 5, v * 5 + 5).map((f) => JSON.stringify(where(f, "fy", 11, 16, 0, 5)));
        assert.equal(new Set(set).size, 1, `bearer ${i} flame ${v} is the same in every step`);
        // the head: the sprite's hair and face, columns 2-10, from its topmost row
        const flame = where(frames[v * 5], "fy", 0, 99, 0, 5), head = Math.min(...where(frames[v * 5], "hkx" + SKIN, 2, 10).map(([, y]) => y));
        assert.ok(flame.length && head - Math.max(...flame.map(([, y]) => y)) >= 3, `bearer ${i} flame ${v}: two clear rows between flame and head`);
        assert.ok(where(frames[v * 5], "fy", 0, 10, 0, 5).length === 0, `bearer ${i} flame ${v}: not over the head`);
      }
    }
  });
  test("nobody leaves the ground: the feet on the picture's bottom row, in every frame of every figure", () => {
    for (const [name, a] of Object.entries(ART)) if (!name.endsWith("Snow")) a.frames.forEach((f, i) => {
      assert.ok(/[^.]/.test(f.at(-1)), `${name} frame ${i}`);
    });
  });
  test("the people: varied brown skin tones, no head ties", () => {
    const skins = new Set(I.PEOPLE.map((p) => I.VD_PAL[p.S]));
    assert.ok(skins.size >= 5);
    for (const c of skins) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
      assert.ok(r > g && g > b && r < 200, c);
    }
    for (const p of I.PEOPLE) assert.ok(["short", "round", "bun", "long", "bald"].includes(p.hair), p.hair);
  });
});
