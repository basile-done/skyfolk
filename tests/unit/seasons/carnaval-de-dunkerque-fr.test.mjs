// Carnaval de Dunkerque: the window on the calendar (a lead day, then the
// Sunday, Monday and Tuesday before Ash Wednesday), the story's choices per
// part, time of day and weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "carnaval-de-dunkerque-fr";
const S = T.season(ID), I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (n) => { const b = T.resolveDate(n, [S]); return b && [b.id, b.part, b.dayIndex]; };
const day = (y, m, d) => T.DAY.num(y, m, d);
const FIRST = [[2027, 2, 7], [2028, 2, 27], [2029, 2, 11], [2030, 3, 3], [2031, 2, 23]];

describe("Carnaval de Dunkerque on the calendar", () => {
  test("the lead day, the three days and nothing after, in the five sample years", () => {
    for (const [y, m, d] of FIRST) {
      const n = day(y, m, d);
      assert.equal(beat(n - 2), null, `${y}: two days before`);
      assert.deepEqual(beat(n - 1), [ID, "lead", 0], `${y}: the Saturday`);
      for (const i of [0, 1, 2]) assert.deepEqual(beat(n + i), [ID, "day", i], `${y}: day ${i}`);
      assert.equal(beat(n + 3), null, `${y}: Ash Wednesday`);
    }
  });
  test("every year 2000–2100: three days from a Sunday", () => {
    for (let y = 2000; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end - o.start, 2, `${y}`);
      assert.equal(T.DAY.weekday(o.start), 0, `${y}: ${T.DAY.iso(o.start)}`);
    }
  });
  test("the facts: the French calendar, Hauts-de-France, the other names, snow caps; seasonal_preview picks each part", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Hauts-de-France"]);
    assert.deepEqual(S.aka, ["Les Trois Joyeuses", "Bande des Pêcheurs", "Visschersbende"]);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.snowCaps, true);
    const pick = (pv) => { const b = T.seasonFor(card({ shows: { cultures: ["france"] }, seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead`), ["lead", 0]);
    assert.deepEqual(pick(`${ID}:day:2`), ["day", 2]);
  });
  test("La Chandeleur never meets the lead day or the three days, 2027 to 2031", () => {
    const C = T.season("chandeleur-fr");
    for (const [y, m, d] of FIRST) for (let k = -1; k <= 2; k++) assert.equal(T.resolveDate(day(y, m, d) + k, [C]), null, `${y}: ${k}`);
  });
});

describe("the story", () => {
  const PHASES = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
  const ctx = (part, phase = "afternoon", rising = false, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase, rising, ...extra });
  const scenes = (part) => PHASES.map(([p, r]) => I.plan(ctx(part, p, r)).scene);
  test("the scene of each part and time of day", () => {
    assert.deepEqual(scenes("lead"), ["waiting", "waiting", "dressing", "dressing", "dressing", "dressing"]);
    assert.deepEqual(scenes("day"), ["quiet", "quiet", "gather", "herrings", "rigodon", "ball"]);
    for (const s of [...scenes("lead"), ...scenes("day")]) assert.ok(I.SCENES.includes(s), s);
    assert.equal(I.plan({ part: "day" }).scene, "herrings", "no phase: the afternoon");
  });
  test("the three days are told alike", () => {
    for (const [p, r] of PHASES) for (const i of [1, 2]) assert.equal(I.plan(ctx("day", p, r, { dayIndex: i })).scene, I.plan(ctx("day", p, r)).scene);
  });
  test("in the afternoon the band comes first and the herrings after it, in every sequence; the herrings alone when a scroll came between", () => {
    const P = I.plan(ctx("day"));
    assert.equal(P.opener, "march");
    for (const n of [0, 1, 2, 3]) {
      assert.deepEqual(I.plan(ctx("day"), n).play, ["march", "herrings"], `sequence ${n}`);
      assert.deepEqual(I.plan(ctx("day"), n, { band: true }).play, ["herrings"], `the band seen, sequence ${n}`);
      assert.deepEqual(I.plan(ctx("day"), n, { band: false }).play, ["march", "herrings"]);
    }
    assert.equal(I.plan(ctx("day", "dusk")).opener, undefined);
    assert.deepEqual(I.plan(ctx("day", "dusk"), 1, { band: true }).play, ["rigodon"]);
  });
  test("the weather: umbrellas when wet, hats held in a wind, steam in the cold, fewer herrings in a storm", () => {
    const w = (family, band = "mild", condition = "sunny") => I.plan(ctx("day", "afternoon", false, { family, band, condition }));
    assert.equal(w("rain", "mild", "rainy").wet, true);
    assert.equal(w("clear").wet, false);
    assert.ok(w("partly", "mild", "windy").wind >= 2);
    assert.equal(w("clear", "freezing").steam, true);
    assert.equal(w("clear", "cold").steam, true);
    assert.equal(w("clear", "hot").steam, false);
    assert.equal(w("clear", "freezing").breath, true);
    assert.ok(w("storm", "mild", "lightning").herrings < w("clear").herrings);
    assert.equal(w("storm", "mild", "lightning").hurry, true);
    // fog lights the lamp over the door at dawn too, which is dark on a clear one
    const dawn = (family, condition) => I.plan(ctx("day", "dawn", true, { family, condition })).lamps;
    assert.equal(dawn("fog", "fog"), true);
    assert.equal(dawn("clear", "sunny"), false);
  });
});

describe("the sprites", () => {
  const H = 41, block = (role, n, pose, o) => I.kdBlock(role, n, pose, o);
  const POSES = { hold: ["walk", "walk2", "brace", "hit", "stand"], push: ["walk", "walk2", "push", "push2", "stand"] };
  const SHEETS = Object.entries(POSES).flatMap(([role, poses]) => [2, 3, 4].flatMap((n) => [{}, { wet: true }, { wind: true }].flatMap((o) => poses.map((p) => ({ role, n, p, o, f: block(role, n, p, o) })))));
  const faces = (f) => f.flatMap((r, y) => [...r.matchAll(/sksks/g)].map((m) => [m.index + 2, y]));
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const bright = ([r, g, b]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  // a colour from tan to brown to near black: what a face-like head may never be
  const brownish = (hex) => { const c = rgb(hex), [r, g, b] = c, k = Math.max(...c) - Math.min(...c); return bright(c) < 0.4 || (r < 225 && r > g && g >= b && bright(c) < 0.75 && k > 20); };

  test("nothing with a face is brown or dark: every pair of eyes in every sheet sits in plain skin or in a toy's bright colour", () => {
    for (const hex of ["#c99a63", "#8b5a2e", "#6a4a2a", "#33201f", "#2e2a2a"]) assert.ok(brownish(hex), hex);
    const found = new Set();
    for (const [k, d] of Object.entries(S.art)) for (const f of d.frames) for (const row of f) for (let x = 1; x + 3 < row.length; x++) {
      // two eyes, one px apart, with a head round them (a leaning head may end beside an eye)
      // ("o" is the outline: between two boots, never the colour of a head)
      if (row[x] !== "k" || row[x + 2] !== "k" || "k.o".includes(row[x + 1])) continue;
      const c = row[x + 1];
      if (row[x - 1] !== c && row[x + 3] !== c) continue;
      found.add(c);
      assert.ok(!brownish(d.pal[c]), `${k}: eyes in ${c} ${d.pal[c]}: ${row}`);
    }
    for (const c of ["s", "p", "n", "y"]) assert.ok(found.has(c), `the check sees the faces and the toys (${c})`);
    for (const [k, t] of Object.entries(I.KD_TOYS)) for (const c of new Set(t.join("").replace(/[.k]/g, ""))) assert.ok(!brownish(S.art.rev0.pal[c]), `${k}: ${c}`);
    assert.ok(!S.art.bits.frames[3].join("").match(/[lba]/), "the toy out of the trunk");
  });

  test("every face is plain skin, two eyes and at most a dab of colour on one cheek, and nobody in a row is without one", () => {
    const plain = (f, [x, y], who) => {
      for (const dy of [-1, 0, 1]) for (let dx = -2; dx <= 2; dx++) {
        const ch = f[y + dy][x + dx], eye = !dy && Math.abs(dx) === 1, cheek = dy === 1 && dx === -2;
        assert.ok(eye ? ch === "k" : ch === "s" || (cheek && ["p", "r"].includes(ch)), `${who}: ${ch} at ${dx},${dy}`);
      }
    };
    for (const w of I.KD_WHO) for (const legs of ["stand", "kneel"]) for (const arms of ["down", "up", "one", "hat"]) {
      const f = I.kdFig(w, { legs, arms }), at = faces(f);
      assert.equal(at.length, 1);
      plain(f, at[0], `${w.H} ${legs} ${arms}`);
    }
    for (const { role, n, p, f } of SHEETS) assert.equal(faces(f).length, 2 * n - 1, `${role}${n} ${p}`);
    // the whole crowd is there for the last song
    for (const wet of [false, true]) for (const [n, all] of [[8, 14], [6, 10]]) for (const f of I.kdSong(n, wet)) assert.equal(faces(f).length, all, `song${n}`);
    for (const f of I.kdReach(5)) assert.equal(faces(f).length, 5);
    for (const f of I.kdRow(false)) assert.equal(faces(f).length, 3);
  });
  test("nobody hangs in the air: under every face there is a body down to the ground", () => {
    for (const { role, n, p, f } of SHEETS) {
      assert.equal(f.length, H);
      if (["brace", "hit", "push", "push2"].includes(p)) continue; // leaning: the same people over their feet
      for (const [x, y] of faces(f)) for (let yy = y; yy < H - 5; yy++) assert.notEqual(f[yy][x], ".", `${role}${n} ${p}: a gap under the face at ${x},${y}`);
    }
    // the front rank's boots stand on the last row but one, the outline's
    for (const { role, n, p, f } of SHEETS) assert.ok(f[H - 2].includes("kk"), `${role}${n} ${p}`);
  });
  test("arm in arm: between two neighbours the sleeves meet in a hand, in the band and in the morning's row", () => {
    const linked = (f, name) => {
      const front = faces(f).filter(([, y]) => y > H - 14);
      for (let i = 0; i + 1 < front.length; i++) {
        const [x0, y] = front[i], x1 = front[i + 1][0], arm = f.slice(y + 3, y + 7).map((r) => r.slice(x0, x1 + 1));
        assert.ok(arm.some((r) => !r.includes(".") && !r.includes("o") && r.includes("s")), `${name}: ${arm.join(" / ")}`);
      }
      return front.length;
    };
    for (const { role, n, p, o, f } of SHEETS) if (p === "stand" || p.startsWith("walk")) assert.equal(linked(f, `${role}${n} ${p} ${JSON.stringify(o)}`), n);
    for (const f of [...I.kdRow(false), ...I.kdRow(true)]) assert.equal(linked(f, "row"), 3);
  });
  test("in a wind hats are held: both hands of everyone behind, the outer hands in front, the drum major, the morning's row", () => {
    // a hand is skin on the brim's or the crown's row, 3 to 5 px beside the middle of the face
    const held = (f, [x, y]) => [-1, 1].filter((d) => [2, 3].some((up) => [3, 4, 5].some((k) => f[y - up][x + d * k] === "s"))).length;
    for (const { role, n, p, o, f } of SHEETS) {
      const at = faces(f), back = at.filter(([, y]) => y < H - 14), front = at.filter(([, y]) => y > H - 14), hands = (l) => l.reduce((a, c) => a + held(f, c), 0);
      if (o.wind) { assert.ok(hands(back) >= 2 * back.length - 1, `${role}${n} ${p}: ${hands(back)} behind`); assert.ok(hands(front) >= 2, `${role}${n} ${p}: ${hands(front)} in front`); }
      else if (!o.wet) assert.ok(hands(back) <= 1, `${role}${n} ${p}: calm`);
    }
    for (const f of S.art.roww.frames) assert.ok(held(f, faces(f)[0]) >= 1);
    for (const f of S.art.majorw.frames) assert.ok(f.slice(6, 8).some((r) => r.slice(1, 4).includes("ss")), "the drum major");
  });
  test("the push: the front rows keep their feet where they are and lean back, the rows behind lean into them", () => {
    for (const n of [2, 3, 4]) {
      const [brace, hit] = ["brace", "hit"].map((p) => block("hold", n, p));
      assert.deepEqual(brace.slice(-2), hit.slice(-2), "the same feet");
      const mean = (f) => { const l = faces(f); return l.reduce((a, [x]) => a + x, 0) / l.length; };
      assert.ok(mean(hit) < mean(block("hold", n, "stand")) - 3, "back");
      assert.ok(mean(block("push", n, "push")) > mean(block("push", n, "stand")) + 3, "forward");
    }
  });
  test("the last song: kneeling is lower than standing, with a knee out in front; the clasped arms end above the hats", () => {
    const [hands, kneel, kneelUp, up] = I.kdSong(8), top = (f) => f.findIndex((r) => /[^.]/.test(r));
    const face = (f) => faces(f).at(-1)[1];
    assert.equal(face(kneel), face(hands) + 3);
    assert.equal(top(kneel), top(hands) + 3);
    for (const [low, high] of [[kneel, kneelUp], [hands, up]]) assert.ok(top(high) < top(low) - 1, "the hands over the hats");
    assert.ok(/sss/.test(kneelUp[top(kneelUp) + 1]) && /sss/.test(up[top(up) + 1]), "hands clasped at the top");
    // the thigh reaches out past the coat on the row over the shin
    for (const w of I.KD_WHO) { const f = I.kdFig(w, { legs: "kneel", arms: "none" }); assert.equal(f[17][11], w.skirt || w.T); assert.equal(f[19][11], "k"); }
  });
  test("the hats are loaded with feathers, flowers and, on most, a soft toy with two eyes", () => {
    const load = (w, k) => I.kdFig(w, { load: k }).slice(0, 9).join("");
    const count = (t, ch) => t.split(ch).length - 1;
    // the one dressing: something on last year's hat already, one of each more
    const size = (f) => f.slice(0, 9).join("").replace(/\./g, "").length, D = S.art.dresser.frames, bare = D[7].slice(0, 9).join("");
    for (const c of ["u", "O", "n"]) assert.ok(bare.includes(c), `last year's hat: ${c}`);
    assert.ok(size(D[8]) > size(D[7]) && size(D[10]) > size(D[9]) && D[9].join("") !== D[8].join(""));
    assert.deepEqual(S.art.stand.frames[0].slice(0, 9), D[7].slice(0, 9), "the same hat waits on the stand");
    for (const w of I.KD_WHO) {
      for (const c of w.f) assert.ok(count(load(w, 1), c) > count(load(w, 0), c), "a feather");
      assert.notEqual(load(w, 2), load(w, 1), "flowers");
      if (w.toy) { assert.ok(I.KD_TOYS[w.toy], w.toy); assert.ok(I.kdFig(w).slice(0, 9).some((r) => /k.k/.test(r)), "a toy's eyes"); }
    }
    assert.ok(I.KD_WHO.filter((w) => w.toy).length >= 5);
    assert.ok(S.art.dresser.frames[10].slice(0, 9).some((r) => /k.k/.test(r)), "the one dressing gets a toy too");
  });
  test("umbrellas are held high: the handle ends in a fist, the canopy stands clear above the hats; more of them in the rain", () => {
    const poles = (f) => { const y = f.findIndex((r, i) => i > 6 && /oao/.test(r)); return y < 0 ? 0 : [...f[y].matchAll(/oao/g)].length; };
    for (const role of ["hold", "push"]) for (const n of [3, 4]) assert.ok(poles(block(role, n, "stand", { wet: true })) > poles(block(role, n, "stand")), `${role}${n}`);
    assert.ok(poles(I.kdReach(5, true)[0]) > poles(I.kdReach(5)[0]));
    for (const n of [8, 6]) for (const k of [0, 1, 2, 3]) {
      // two canopies over the last song's crowd in the rain, none on a dry evening
      assert.equal(I.kdSong(n, true)[k][0].match(/o+/g).length, 2, `song${n}`);
      assert.ok(!/o/.test(I.kdSong(n)[k][0]), `song${n}`);
    }
    assert.ok(poles(I.kdRow(true)[6]) > poles(I.kdRow(false)[6]));
    for (const f of [I.kdRow(false)[6], I.kdReach(5)[0], block("hold", 3, "stand"), block("push", 3, "stand")]) {
      const y0 = f.findIndex((r, i) => i > 6 && /oao/.test(r)), x = f[y0].indexOf("oao") + 1;
      let y = y0;
      while (f[y][x] === "a") y++;
      assert.equal(f[y].slice(x - 1, x + 2), "sss", "the fist at the handle's end");
      assert.ok(faces(f)[0][1] - y0 >= 7, "the canopy far above the face");
    }
  });
  test("the balcony shows hands and sleeves only: no face; each arm holds a herring, is empty, or is down", () => {
    const F = S.art.hands.frames;
    assert.equal(F.length, 9);
    for (const f of F) assert.ok(!f.some((r) => /sk+s/.test(r)), "no eyes");
    assert.ok(!S.art.hall.frames[0].join("").includes("s"), "nobody in the doorway");
    const fish = (f) => f.join("").split("G").length;
    assert.ok(fish(F[0]) > fish(F[1]) && fish(F[1]) > fish(F[4]), "one fewer after each throw");
    assert.ok(F[4].join("").includes("s"));
    assert.ok(!/[^.]/.test(F[8].join("")), "both down");
  });
  test("every frame of a sheet has the same size", () => {
    for (const [k, d] of Object.entries(S.art)) for (const f of d.frames) assert.deepEqual([f.length, f[0].length], [d.frames[0].length, d.frames[0][0].length], k);
  });
  test("the snow on a crowd lies on its own grid, and white on every brim over a face", () => {
    for (const k of ["hold3", "push3", "song8", "reach5", "row"]) S.art[k].frames.slice(0, 2).forEach((f, i) => {
      const snow = S.art[`${k}Snow`].frames[i];
      for (const [x, y] of faces(f)) assert.ok(snow[y - 2].slice(x - 4, x + 5).split("n").length - 1 >= 5, `${k}: ${snow[y - 2].slice(x - 4, x + 5)}`);
    });
    for (const k of ["hold3", "push3", "song8", "reach5", "row"]) assert.deepEqual([S.art[`${k}Snow`].frames[0].length, S.art[`${k}Snow`].frames[0][0].length], [S.art[k].frames[0].length, S.art[k].frames[0][0].length], k);
  });
});
