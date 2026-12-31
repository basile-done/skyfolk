// snails: everyday show, on a cold to warm, rainy or foggy dawn, dusk or night with no holiday: two snails race in deadly earnest, and a drifting leaf is faster
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: snails 26 × 14, facing right, feet on the bottom row
// s the body, c the shell, x its spiral, z the ribbon
const at = (rows, w = 26, h = 14) => { const g = grid(w, h); for (const [y, x, s] of rows) [...s].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y, ch); }); return out(g); };
const SHELL = ["....ccccc....", "..ccxxxxxcc..", ".ccxcccccxcc.", ".cxccxxxccxc.", ".cxcxcccxcxc.", ".cxcxcxxxcxc.", ".cxccxcccccc.", "..cccxxxxccc."];
const BOW = [[2, 5, "zz.zz"], [3, 5, "zzzzz"], [4, 5, "z...z"]];
const snail = (body) => at([...body, ...SHELL.map((s, i) => [5 + i, 1, s]), ...BOW]);
const tail = (y, n = 6) => [[9, 16, "ssss"], [10, 15, "sssss"], [11, 14, "sssss"], [y, 13, "s".repeat(n)]];
const RACERS = [
  [[0, 17, "nk.nk"], [1, 17, "nn.nn"], [2, 18, "s..s"], [3, 18, "s..s"], [4, 18, "s.s"], [5, 18, "sss"], [6, 17, "sssss"], [7, 17, "sssks"], [8, 17, "sssss"], ...tail(12), [13, 0, "sssssssssssssssssssss"]], // GLIDE
  [[4, 20, "nk.nk"], [5, 20, "nn.nn"], [6, 20, "s..s"], [7, 19, "s..s"], [8, 18, "s..s"], [9, 18, "sssss"], [10, 17, "sssssss"], [11, 15, "sssssssks"], [12, 13, "sssssssssss"], [13, 0, "sssssssssssssssssssssss"]], // REACH, the neck as far as it goes
  [[3, 19, "nk.nk"], [4, 19, "nn.nn"], [5, 19, "s..s"], [6, 19, "s..s"], [7, 18, "s..s"], [8, 17, "sssss"], [9, 17, "ssssss"], [10, 16, "ssssks"], [11, 15, "ssssss"], [12, 13, "sssssss"], [13, 2, "ssssssssssssssssss"]], // REACH2
  [[3, 16, "kk.kk"], [4, 16, "nnknnk"], [5, 16, "nnknnk"], [6, 16, "s..s"], [7, 16, "s..s"], [8, 15, "ssssss"], [9, 14, "sssskkk"], [10, 14, "sssssss"], [11, 13, "ssssss"], [12, 13, "sssssss"], [13, 0, "sssssssssssssssssssss"]], // STERN, stalks lowered under a frown
  [[0, 14, "nk.....nk"], [1, 14, "nn.....nn"], [2, 15, "s.....s"], [3, 16, "s...s"], [4, 17, "s.s"], [5, 17, "sss"], [6, 16, "sssss"], [7, 16, "sssks"], [8, 16, "sssss"], ...tail(12), [13, 0, "sssssssssssssssssssss"]], // AFTER, stalks wide
  [[8, 16, "nk.nk"], [9, 16, "nn.nn"], [10, 16, "ssssss"], [11, 15, "sssssss"], [12, 13, "ssssssss"], [13, 1, "sssssssssssssssssssss"]], // HALF drawn in
  [[13, 2, "ssssssssssss"]], // only the shell
  [[5, 20, "ss"], [6, 18, "sssss"], [7, 17, "sssssssss"], [8, 16, "sssskksks"], [9, 15, "ssssssssss"], [10, 14, "sss"], [11, 13, "sss"], [12, 13, "sss"], [13, 0, "sssssssssssssssss"]], // NAP, the chin high on a cushion
  [[0, 13, ".kk..kk"], [1, 13, "knn.knn"], [2, 13, "knn.knn"], [3, 15, "s..s"], [4, 15, "s..s"], [5, 14, "ssssss"], [6, 14, "kkssssss"], [7, 14, "ssssssss"], [8, 17, "sssss"], [9, 17, "ssss"], [10, 16, "ssss"], [11, 14, "sssss"], [12, 13, "ssssss"], [13, 0, "sssssssssssssssssssss"]], // BACK, a stern look over the shoulder
].map(snail);
const F = { GLIDE: 0, REACH: 1, REACH2: 2, STERN: 3, AFTER: 4, HALF: 5, SHELL: 6, NAP: 7, BACK: 8 };
const RED = { s: "#c8d67a", c: "#e0a040", x: "#80451c", z: "#e23b3b", n: "#ffffff", k: "#1c1410" };
const BLUE = { ...RED, s: "#a3b566", c: "#c0705c", x: "#5e2a26", z: "#3f7fe0" };
// the starter, small: waiting, the leaf raised high, the head ducked, drawn in
const LITTLE = (rows) => at([...rows, [8, 2, "cccc"], [9, 1, "cxxxxc"], [10, 0, "ccxcccxc"], [11, 0, "cxcxxcxc"], [12, 0, "ccxxxxcc"]], 20);
const STARTER = [
  [[4, 9, "nk.nk"], [5, 9, "nn.nn"], [6, 10, "s..s"], [7, 10, "ssss"], [8, 10, "ssss"], [9, 10, "sss"], [10, 9, "sss"], [11, 9, "sss"], [12, 8, "sss"], [13, 0, "ssssssssssssss"]],
  [[0, 14, "..eee"], [1, 13, "eeeeeee"], [2, 13, "eeaaaee"], [3, 14, "eeee"], [4, 9, "nk.nka"], [5, 9, "nn.nna"], [6, 10, "s..sa"], [7, 10, "sssss"], [8, 10, "ssss"], [9, 10, "sss"], [10, 9, "sss"], [11, 9, "sss"], [12, 8, "sss"], [13, 0, "ssssssssssssss"]],
  [[8, 14, "nk.nk"], [9, 14, "nn.nn"], [10, 12, "sssss"], [11, 10, "ssssss"], [12, 8, "ssssss"], [13, 0, "sssssssssssssssss"]],
  [[13, 1, "ssssss"]],
].map(LITTLE);
const ST = { WAIT: 0, UP: 1, DUCK: 2, SHELL: 3 };
const LITTLE_PAL = { ...RED, s: "#e6dfa0", c: "#b98bd0", x: "#5f3d78", e: "#55b947", a: "#2f6b2a" };
const GO_LEAF = ["..eee..", "eeeeeee", "eeaaaee", ".eeee.."];
const LEAF = ["....rrr....", "..rrrrrrr..", "rrrarrrarr.", "aaaaaaaaaaa", "..rrarrrr..", "....rrr...."];
const FLAG = ["annkknnkk", "akknnkknn", "annkknnkk", "a........", "a........", "a........", "a........", "a........", "a........", "a........", "a........", "a........"];
const CUSHION = [".mmmmmmm.", "mmqmmmqmm", "mmmmmmmmm", "qmmmmmmmq"];
const MORE = { r: "#e8862c", a: "#8a4a1c", n: "#ffffff", k: "#2a2d3e", m: "#e58fd0", q: "#a94f97" };
const ART = {
  red: { frames: RACERS, pal: RED }, blue: { frames: RACERS, pal: BLUE }, starter: { frames: STARTER, pal: LITTLE_PAL },
  goLeaf: { frames: [GO_LEAF], pal: LITTLE_PAL }, leaf: { frames: [LEAF], pal: MORE }, flag: { frames: [FLAG], pal: { ...MORE, a: "#c9a15a" } }, cushion: { frames: [CUSHION], pal: MORE },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["rainy", "pouring", "snowy-rainy", "fog"], band: ["cold", "cool", "mild", "warm"], phase: ["dawn", "dusk", "night"] };

const LANE = 4, AHEAD = 44; // the far lane lies this much higher, and its start this much further on: both faces are clear
// a shiny line on lane y from x0 to x1, drawn as fast as the snail goes, then fading
function shine(S, x0, x1, y, ms) {
  const e = document.createElement("div"), w = Math.abs(x1 - x0);
  e.dataset.shine = "";
  e.style.cssText = `position:absolute;left:${Math.round(Math.min(x0, x1))}px;top:${Math.round(y)}px;width:${Math.ceil(w)}px;height:2px;background:#dff3ff;pointer-events:none;transform-origin:${x1 > x0 ? "left" : "right"} center`;
  S.floor.prepend(e);
  S.run.fx(e, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: ms });
  S.run.fx(e, [{ opacity: 0.9 }, { opacity: 0.8, offset: 0.4 }, { opacity: 0 }], { duration: ms + 4500, fill: "forwards" }).finished.then(() => e.remove(), () => {});
}

// both glide dn and df px onwards in ms
function glide(S, P, dn, df, ms, pose = { from: F.REACH, n: 2, ms: 900 }) {
  return Promise.all([[P.red, dn], [P.blue, df]].map(([a, dx]) => {
    S.pose(a, pose);
    const x = a.x + S.d * dx;
    shine(S, a.x - S.d * 20, x - S.d * 20, a.y, ms);
    return S.slide(a, x, ms);
  }));
}

async function goHome(S) { // both (and the starter) draw in and stay as shells
  const all = S.actors.filter((a) => a.shell != null);
  for (const a of all) if (a.half != null) S.pose(a, a.half);
  await $(S.wait(350));
  for (const a of all) S.pose(a, a.shell);
  await $(S.wait(1100));
}

function play(run) {
  return skit(run, { w: 200, h: 40, max: 360, leave: goHome }, async (S) => {
    const sp = sprites(), d = S.d, x0 = S.X(0) + d * 40, up = S.y - LANE;
    const prop = (s, name, x, y) => { const a = S.add(s, name); S.place(a, x, y, d); return a; };
    const far = prop(sp.flag, "far-flag", x0 + d * (AHEAD + 50), up), little = S.add(sp.starter, "starter-snail"), cushion = prop(sp.cushion, "cushion", x0, S.y), blue = S.add(sp.blue, "blue-snail");
    const flags = [far, prop(sp.flag, "near-flag", x0 + d * (AHEAD + 30), S.y)], red = S.add(sp.red, "red-snail"), P = { red, blue };
    for (const f of flags) S.fade(f, 0, 1, 500);
    cushion.el.style.opacity = 0;
    little.half = ST.DUCK; little.shell = ST.SHELL;
    for (const a of [blue, red]) { a.half = F.HALF; a.shell = F.SHELL; }
    S.place(blue, red.x, up, d);

    const step = ((x0 - red.x) * d) / 3; // they glide in, side by side
    for (let i = 0; i < 3; i++) await S.go(glide(S, P, step, step + AHEAD / 3, 850, { from: F.GLIDE, n: 2, ms: 800 }));
    S.pose(red, F.GLIDE); S.pose(blue, F.GLIDE);
    S.place(little, x0 + d * (AHEAD + 86), S.y + little.h, -d);
    S.pose(little, ST.WAIT, -d);
    await S.go(S.up(little, null, 600));
    S.pose(red, F.STERN); S.pose(blue, F.BACK); // a long, stern look at each other
    await S.go(S.wait(1200));
    S.pose(little, ST.UP);
    await S.go(S.wait(1000));
    const go = prop(sp.goLeaf, "go-leaf", little.x - d * 13, little.y - 20); // go!
    S.floor.prepend(go.el); // they glide over it
    S.pose(little, ST.DUCK);
    await S.go(S.move(go.el, [S.at(go, go.x, go.y), S.at(go, go.x - d * 6, S.y)], 500, "ease-in"));
    S.place(go, go.x - d * 6, S.y);
    await S.go(S.wait(400));
    S.pose(little, ST.SHELL); // it draws in, and sinks where it came up
    S.wait(700).then((ok) => ok && S.down(little, 2200));

    // the race: each in turn a nose ahead (lead: the blue one's, on the red one)
    const lead = () => (blue.x - red.x) * d, race = (to, dn, ms) => glide(S, P, dn, Math.max(4, dn + to - lead()), ms);
    await S.go(race(-32, 80, 2700)); // the red one
    await S.go(race(34, 4, 2100)); // then the blue one
    for (const f of flags) S.fade(f, 1, 0, 900);
    await S.go(race(-32, 62, 2100));
    S.fade(go, 1, 0, 900); // both are past it
    if (S.rare) { // this once the red one has time for a nap
      await S.go(race(-70, 48, 1500)); // well ahead
      const creep = (ms) => { const x = blue.x + d * ms / 180; shine(S, blue.x - d * 20, x - d * 20, blue.y, ms); return S.slide(blue, x, ms); }; // the blue one labours on
      S.pose(red, F.GLIDE);
      S.place(cushion, red.x - d * 10, S.y - 4, d);
      cushion.el.style.opacity = 1;
      await S.go(Promise.all([S.lob(cushion, red.x + d * 16, S.y, 22, { up: 500 }), creep(1000)]));
      await S.go(creep(300));
      S.pose(red, F.NAP);
      for (const ms of [1300, 1800]) { S.mark(red, "zed", { at: 14 }); await S.go(creep(ms)); }
      S.pose(red, F.AFTER); // awake, and still ahead
      await S.go(creep(800));
      await S.go(Promise.all([S.lob(cushion, red.x - d * 10, S.y - 4, 20, { up: 500 }), creep(1000)]));
      cushion.el.style.opacity = 0;
      await S.go(creep(300));
    }

    // a leaf sails by while they race their hardest; they stop once it has passed the first one
    const leaf = S.add(sp.leaf, "leaf"), from = leaf.x, end = S.X(1) + d * 40, [to, dn] = S.rare ? [-32, 30] : [32, 14];
    S.run.fx(leaf.el.sq, [0, 1, 0, -1, 0].map((k) => ({ transform: `rotate(${k * 9}deg)` })), { duration: 800, iterations: 6 });
    const sail = S.slide(leaf, end, Math.abs(end - from) * 9);
    await S.go(race(to, dn, (Math.abs(red.x - from) + dn + Math.max(to, 0) + 40) * 9));
    S.pose(blue, F.AFTER); S.pose(red, F.AFTER);
    await S.go(sail);
    await S.go(S.wait(900));

    const gone = () => Math.min(red.x * d, blue.x * d) > S.X(1) * d + 30; // on, nose by nose
    for (let i = S.rare ? 0 : 1; !gone() && i < 24; i++) await S.go(race(i % 2 ? -28 : 30, i % 2 ? 58 : 6, 1250));
  });
}

defineSeason({
  id: "snails",
  name: "The snail race",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "dawn", band: "mild" },
    actor: { name: "the red snail", select: '[data-sf-actor="red-snail"]' },
  },
  internals: { WHEN, RACERS, STARTER, F, ST, ART, sprites },
});
