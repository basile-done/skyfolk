// Año Nuevo Seri: 30 June and 1 July; which scene plays in which time of day,
// the weather's choices, the cast (paint on the women and girls only, no flag,
// girls shorter than women), the ribbons and the stage on a card.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "ano-nuevo-seri-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", temperature: 25, phase: "afternoon", rising: false, lastPhase: "night", ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const lists = (dayIndex, extra) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising, dayIndex, ...extra })));
const WOMEN = ["grandma", "mother", "mother2", "young"], GIRLS = ["girl7", "girl9", "girl12"], UNPAINTED = ["grandpa", "father", "boy1", "boy2", "visitor1", "visitor2"];

describe("the calendar", () => {
  test("2027 to 2031: 30 June and 1 July, and no day more", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 29), null);
      assert.deepEqual(beat(y, 6, 30), [ID, "day", 0]);
      assert.deepEqual(beat(y, 7, 1), [ID, "day", 1]);
      assert.equal(beat(y, 7, 2), null);
    }
  });
  test("Sonora and the Comcaac, Mexico, no lead and no afterglow", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.region, S.cultures, S.since, S.aka], [["Sonora", "Comcaac communities"], ["mexico"], "0.3.7", ["Año Nuevo Comcáac"]]);
  });
});

describe("the story", () => {
  test("the scenes of both days", () => {
    assert.deepEqual(lists(0), [["shore-before"], ["shore-before"], ["building", "ribbons"], ["dance", "games", "food", "embraces"], ["dance", "food"], ["night-song"]]);
    assert.deepEqual(lists(1), [["night-song"], ["first-light"], ["dance", "games", "food"], ["dance", "games", "food"], ["packing"], ["shore-after"]]);
    for (const l of [...lists(0), ...lists(1)]) for (const n of l) assert.equal(typeof I.SCENES[n], "function", n);
  });
  test("A then B in the morning; in turn in the afternoon", () => {
    const m = ctx({ phase: "morning", rising: true }), a = ctx();
    assert.deepEqual([0, 1, 2, 3].map((k) => I.pickScene(m, k)), ["building", "ribbons", "ribbons", "ribbons"]);
    assert.deepEqual([0, 1, 2, 3, 4].map((k) => I.pickScene(a, k)), ["dance", "games", "food", "embraces", "dance"]);
  });
  test("where no night comes, the dance and then the song in the last light, unlit", () => {
    const c = ctx({ phase: "dusk", lastPhase: "dusk" });
    assert.deepEqual([0, 1, 2].map((k) => I.pickScene(c, k)), ["dance", "night-song", "night-song"]);
    assert.equal(I.planOf(c).fire, false);
    assert.equal(I.planOf(ctx({ phase: "night" })).fire, true);
    assert.deepEqual(I.sceneOf(ctx({ phase: "dusk", dayIndex: 1, lastPhase: "dusk" })), ["packing"]);
  });
  test("the weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).rain, p({}).cold, p({}).hot, p({}).wind], [false, false, false, false]);
    assert.equal(p({ family: "rain" }).rain, true);
    assert.deepEqual([p({ family: "storm" }).storm, p({ family: "storm" }).fire], [true, false]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.deepEqual([p({ temperature: 7 }).cold, p({ temperature: 8 }).cold], [true, false]);
    assert.deepEqual([p({ family: "snow", temperature: -3 }).snow, p({ family: "snow", temperature: -3 }).cold], [true, true]);
    assert.deepEqual([p({ family: "fog" }).fog, p({ family: "cloudy" }).cloud, p({ temperature: 30 }).hot], [true, true, true]);
  });
});

describe("the cast", () => {
  test("paint on the four women and three girls, none on men, boys or visitors", () => {
    assert.deepEqual(WOMEN.map((n) => I.PEOPLE[n].paint), [2, 2, 2, 2]);
    assert.deepEqual(GIRLS.map((n) => I.PEOPLE[n].paint), [1, 1, 1]);
    for (const n of UNPAINTED) assert.ok(!I.PEOPLE[n].paint, n);
  });
  test("a few pixels on each cheek: white, blue and red", () => {
    const defs = I.castDefs({ wet: 0, cold: 0, wind: 0 });
    for (const n of [...WOMEN, ...GIRLS, ...UNPAINTED]) {
      const marks = defs[n].frames[I.F.stand].join("").split("").filter((c) => "NBR".includes(c)).length;
      if (UNPAINTED.includes(n)) assert.equal(marks, 0, n);
      else assert.ok(marks >= 6 && marks <= 12, `${n}: ${marks}`);
    }
  });
  test("the paint is a short line and a dot out on each cheekbone: bare skin under the eye, beside the nose and under the dot, nothing running down, nothing like a second pair of eyes", () => {
    for (const o of [{}, { wet: 1 }, { cold: 1 }, { fog: 1 }, { wind: 1 }]) for (const n of [...WOMEN, ...GIRLS]) for (const pose of ["stand", "stepL", "sit", "open", "two", "skirt", "kneelHug", "look"]) {
      const f = I.castDefs({ wet: 0, cold: 0, wind: 0, ...o })[n].frames[I.F[pose]], eyes = f.findIndex((r) => /e..e/.test(r)), x = f[eyes].indexOf("e") - 2;
      const face = (y) => f[y].slice(x, x + 8), girl = GIRLS.includes(n), why = `${n} ${pose} ${JSON.stringify(o)}`;
      assert.match(face(eyes + 1), /^s{8}$/, `${why}: skin under the eyes`);
      assert.equal(face(eyes + 2), girl ? "BBssssBB" : "RBssssBR", `${why}: the line`);
      assert.match(face(eyes + 3), girl ? /^R[^NBR]{6}R$/ : /^N[^NBR]{6}N$/, `${why}: the dot`);
      assert.ok(!/[NBR]/.test(face(eyes + 4)), `${why}: nothing below`);
      if (girl) assert.ok(face(eyes + 4).slice(2, 6) === "mssm" && face(eyes + 5).slice(3, 5) === "mm", `${why}: a smile`);
    }
  });
  test("the smallest sleeps curled up, painted as when awake, her blanket over her; whatever goes into a hand is one picture", () => {
    const { frames } = I.LYING_DEF.lying;
    assert.equal(frames.length, 3);
    for (const f of frames) assert.ok(f.some((r, y) => r.includes("BBssssBB") && /R[^NBR]{6}R/.test(f[y + 1])) && f.some((r) => r.includes("zz")));
    assert.ok(!frames[1].join("").includes("Z") && frames[2].join("").includes("Z"));
    for (const n of ["pot", "folded", "foldedP", "loaves", "bread", "fish", "plate", "beans", "ladle", "ladleB", "bundle", "branch", "hat", "fruit", "rug", "stick"]) assert.equal(I.THINGS[n].frames.length, 1, n);
  });
  test("girls clearly shorter than women", () => {
    const tallest = Math.max(...GIRLS.map((n) => I.PEOPLE[n].h)), least = Math.min(...WOMEN.map((n) => I.PEOPLE[n].h));
    assert.ok(least - tallest >= 3, `${least} ${tallest}`);
    assert.ok(I.PEOPLE.girl7.h < I.PEOPLE.girl9.h && I.PEOPLE.girl9.h < I.PEOPLE.girl12.h);
  });
  test("every sheet's frames are one size and of known colours, in every weather", () => {
    const sheets = [...Object.entries(I.THINGS), ...Object.entries(I.LYING_DEF)];
    for (const wet of [0, 1]) for (const cold of [0, 1]) for (const wind of [-1, 0, 1]) for (const fog of [0, 1]) sheets.push(...Object.entries(I.castDefs({ wet, cold, wind, fog })));
    for (const [name, d] of sheets) for (const f of d.frames) {
      assert.equal(f.length, d.frames[0].length, name);
      for (const r of f) { assert.equal(r.length, d.frames[0][0].length, name); for (const c of r) assert.ok(c === "." || d.pal[c] || T.TOOLKIT.PAL[c], `${name}: ${c}`); }
    }
  });
  const sprite = (n, pose, o = {}) => I.castDefs({ wet: 0, cold: 0, wind: 0, ...o })[n].frames[I.F[pose]];
  test("whoever looks up keeps two eyes and a mouth, the eyes higher in the face; the paint is never on them", () => {
    for (const n of [...WOMEN, ...GIRLS, ...UNPAINTED]) {
      const up = sprite(n, "look"), at = sprite(n, "stand"), eyes = (f) => f.findIndex((r) => r.includes("e"));
      assert.equal(up[eyes(up)].split("").filter((c) => c === "e").length, 2, n);
      assert.ok(eyes(up) < eyes(at), n);
      assert.ok(up.some((r, y) => y > eyes(up) + 1 && y < 7 && r.includes("mm")), `${n}: a mouth`);
      for (const f of [up, at]) { const m = f.findIndex((r) => r.includes("mm")); assert.ok(!/[NBR]m|m[NBR]/.test(f[m]), `${n}: no paint beside the mouth`); }
    }
  });
  test("every woman and girl has her long skirt in every pose, held up or under a blanket: no bare leg", () => {
    for (const cold of [0, 1]) for (const n of [...WOMEN, ...GIRLS]) for (const pose of ["stand", "stepL", "skirt", "skirtL", "skirtR", "look"]) {
      const f = sprite(n, pose, { cold }), h = f.length;
      const hem = f.findLastIndex((r) => r.includes("T") && /T{5}/.test(r));
      assert.ok(hem >= h - 4, `${n} ${pose}: the hem at ${hem} of ${h}`);
      for (const r of f.slice(hem + 2)) assert.ok(!r.includes("s"), `${n} ${pose}: bare skin under the hem`);
    }
  });
  test("blankets in the cold: plain, far from skin, with an edge and a fold", () => {
    const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), far = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
    for (const [n, rug] of Object.entries(I.RUGS)) assert.ok(rug.every((c) => far(c, I.SE_PAL.s) > 60), n);
    for (const n of [...WOMEN, ...GIRLS, ...UNPAINTED]) { const t = sprite(n, "stand", { cold: 1 }).join(""); for (const c of "ZYX") assert.ok(t.includes(c), `${n} ${c}`); }
  });
  test("the painting stick is one pixel thin, the colour at its tip", () => {
    const st = I.THINGS.stick.frames[0];
    assert.ok(st[0].endsWith("R") && st.every((r) => r.replaceAll(".", "").length <= 2) && I.THINGS.stick.ring === false);
  });
  test("wet clothes are darker; no umbrella and no flag among the things", () => {
    const dry = I.castDefs({ wet: 0, cold: 0, wind: 0 }).mother.pal, wet = I.castDefs({ wet: 1, cold: 0, wind: 0 }).mother.pal;
    assert.ok(parseInt(wet.K.slice(1), 16) < parseInt(dry.K.slice(1), 16));
    assert.ok(Object.keys(I.THINGS).every((n) => !/flag|umbrella|turtle|feather|shell/i.test(n)));
  });
});

describe("the stage", () => {
  test("a wide card has the whole shore, narrower ones less, and none below 130 px", () => {
    assert.deepEqual([374, 330, 329, 230, 200, 199, 130].map((w) => I.stageOf(w).tier), ["wide", "wide", "mid", "mid", "mid", "narrow", "narrow"]);
    assert.equal(I.stageOf(129), null);
    for (const w of [330, 374, 420, 600]) {
      const at = I.stageOf(w);
      assert.deepEqual(at.slots.map((d) => d.who).sort(), [...WOMEN, ...GIRLS].sort());
      assert.ok(at.cactus + 44 <= w, `${w}`);
      assert.ok(at.watch.length >= 3 && at.watch[1] + 16 <= 100, `${w}: two in the hut's shade, the others beside it`);
      for (const x of at.watch.slice(2)) assert.ok(x - 16 >= 110, `${w}: nobody before the hut`);
    }
  });
  test("everybody has a place of their own in the dance, dry or in rain, on every card width; where the room is short fewer come", () => {
    for (let w = 200; w <= 700; w += 1) {
      const at = I.stageOf(w), roof = at.rainRoof || at.roof, n = at.slots.length;
      for (const [d, from] of [[at, 112], [I.danceOf(w, at.hut + roof[0] + roof[1] + 2, at.slots.map((s) => s.who)), at.hut + roof[0] + roof[1]]]) {
        const xs = d.slots.map((s) => s.x), all = [...(d === at ? d.watch : []), ...xs].sort((a, b) => a - b);
        for (let i = 1; i < all.length; i++) assert.ok(all[i] - all[i - 1] >= I.NEAR, `${w}: ${all}`);
        assert.ok(xs[0] - d.sway - I.BODY / 2 >= from - 1 && xs.at(-1) + d.sway + I.BODY / 2 <= w - 4, `${w}: on the open sand, ${xs} ${d.sway}`);
        assert.equal(d.slots[0].who, "grandma");
      }
      assert.equal(n, w >= 330 ? 7 : 3, `${w}`);
    }
  });
  test("the ribbon line and the cactus are as high as the room allows; the pole reaches every fruit within reach at every width", () => {
    const fit = (w, h) => I.stageAt("food", ctx(), I.planOf(ctx()), I.stageOf(w), h);
    assert.deepEqual([fit(374, 168).cn, fit(374, 168).pn], [76, 50]); // three times and twice a person where there is room
    for (const w of [130, 175, 199, 330, 374, 600]) for (const h of [98, 110, 122, 140, 168]) {
      const o = fit(w, h), at = I.stageOf(w);
      assert.ok((o.cn + 2) * 2 <= h - 12 && (o.pn + 2) * 2 <= h - 10, `${w} ${h}`);
      const gx = w >= 330 ? at.cactus - 64 : Math.max(20, at.cactus - 40);
      for (let k = 0; k < 3; k++) {
        const [c, r] = I.nearFruit(o.cn, k), dx = at.cactus + (c + 2) * 2 - gx - 16, dy = 10 + (o.cn + 2) * 2 - (r + 2) * 2 - 42;
        assert.ok(Math.hypot(dx, dy) + 14 <= I.RODS.at(-1) * 2, `${w} ${h} ${k}: ${Math.hypot(dx, dy)}`);
      }
    }
  });
  test("a second roof in rain and storm, none in the dry; the first ribbons are tied one by one", () => {
    const stage = (name, extra, w = 374) => { const c = ctx(extra); return I.stageAt(name, c, I.planOf(c), I.stageOf(w), 120); };
    assert.equal(stage("dance", {}).awn, null);
    for (const family of ["rain", "storm"]) for (const w of [140, 230, 374]) assert.ok(stage("dance", { family }, w).awn[1] >= 60);
    assert.deepEqual([stage("building", { phase: "morning" }).hut, stage("ribbons", { phase: "morning" }).rib.length, stage("ribbons", { phase: "morning" }).line.length, stage("ribbons", { phase: "morning" }).poles], [0, 0, 0, false]);
    assert.deepEqual([stage("embraces", {}).line.length, stage("dance", {}).rib.length], [I.LINE_N - I.FREE.length, I.HUT_SPOTS.length]);
    assert.deepEqual(I.FREE.map((i) => I.LINE_RIB[i]).sort(), [0, 1, 2]); // one blue, one white, one red
    assert.equal(stage("shore-after", { phase: "night", dayIndex: 1 }).pelican, true);
  });
});
