// washing-line: everyday show, on a cool to hot, sunny, partly cloudy or windy morning or afternoon with no holiday: two shirts on a washing line hold hands, and the long underpants swing right over the line to join in
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the clothes hang with their two pegs in rows 0 and 1, the line behind row 1
// shirts 20 × 12; b cloth, c its cuffs and hem, w collar and buttons, l pegs
const WL_BLUE = { ...PAL, b: "#4a8fe0", c: "#2b62a8" };
const WL_RED = { ...PAL, b: "#e2524a", c: "#a32f33" };
const SHIRT_HANG = [
  "......l......l......",
  "......l......l......",
  ".....bbbw..wbbb.....",
  "....bbbbbwwbbbbb....",
  "...bbbbbbbbbbbbbb...",
  "..bbb.bbbwbbbb.bbb..",
  "..bb..bbbbbbbb..bb..",
  "..bb..bbbwbbbb..bb..",
  "..cc..bbbbbbbb..cc..",
  "......bbbwbbbb......",
  "......bbbbbbbb......",
  "......cccccccc......",
];
const reachR = (f) => fr(f, { 3: "....bbbbbwwbbbbbbbcc", 4: "...bbbbbbbbbbbbbbbcc", 5: f[5].slice(0, 14) + "......", 6: f[6].slice(0, 14) + "......", 7: f[7].slice(0, 14) + "......", 8: f[8].slice(0, 14) + "......" });
const reachL = (f) => fr(f, { 3: "ccbbbbbbbwwbbbbb" + f[3].slice(16), 4: "ccbbbbbbbbbbbbbbb" + f[4].slice(17), 5: "......" + f[5].slice(6), 6: "......" + f[6].slice(6), 7: "......" + f[7].slice(6), 8: "......" + f[8].slice(6) });
const halfR = fr(SHIRT_HANG, { 4: "...bbbbbbbbbbbbbbbb.", 5: "..bbb.bbbwbbbb..bbcc", 6: "..bb..bbbbbbbb....cc", 7: "..bb..bbbwbbbb......", 8: "..cc..bbbbbbbb......" });
const SHIRT = [SHIRT_HANG, halfR, reachR(SHIRT_HANG), reachL(SHIRT_HANG), reachL(reachR(SHIRT_HANG))];
const S_ = { HANG: 0, HALF: 1, RIGHT: 2, LEFT: 3, BOTH: 4 };

// long underpants 26 × 14; w cloth, g its shade, v the band and the ankles
const JOHNS = [
  "..........l....l..........",
  "..........l....l..........",
  ".........vvvvvvvv.........",
  ".........wwwwwwww.........",
  ".........wwwwwwgw.........",
  ".........wwwggwww.........",
  ".........www..www.........",
  ".........www..www.........",
  ".........www..www.........",
  ".........www..www.........",
  ".........wwg..gww.........",
  ".........wwg..gww.........",
  ".........ggg..ggg.........",
  ".........vv....vv.........",
];
const oneLeg = { 8: "..............www.........", 9: "..............www.........", 10: "..............gww.........", 11: "..............gww.........", 12: "..............ggg.........", 13: "...............vv........." };
const LEG = fr(JOHNS, { ...oneLeg, 3: ".....vvwwwwwwwwww.........", 4: ".....vvwwwwwwwwgw.........", 5: "..........gggggww.........", 6: "..............www.........", 7: "..............www........." });
const TAKE = fr(LEG, { 3: "vvwwwwwwwwwwwwwww.........", 4: "vvwwwwwwwwwwwwwgw........." });
const KICK = fr(TAKE, { 6: "..............wwwww.......", 7: "..............wwwwwwwvv...", 8: "................gggggvv...", ...Object.fromEntries([9, 10, 11, 12, 13].map((y) => [y, ".".repeat(26)])) }); // the free leg thrown up
const HALF = [...JOHNS.slice(0, 7), ...JOHNS.slice(10), ...blank(26, 3)]; // coming undone: the legs half their length
const WOUND = [ // rolled up round the line, only the ends of the legs still hang out
  ...JOHNS.slice(0, 2),
  "........vvvvvvvvvv........",
  ".......wwwwwwwwwwww.......",
  ".......wwwwwwwwwwww.......",
  "........gggggggggg........",
  ...JOHNS.slice(9),
  ...blank(26, 3),
];
const PANTS = [JOHNS, LEG, TAKE, WOUND, HALF, KICK];
const P = { HANG: 0, LEG: 1, TAKE: 2, WOUND: 3, HALF: 4, KICK: 5 };

// two socks side by side, 18 × 10, facing right: y and e stripes, k the hands
const PAIR = [
  "..................",
  "..ww.......ww.....",
  "..yy.......ee.....",
  "..ee.......yy.....",
  "..yyy.....eee.....",
  "..eeyyy.eeeyy.....",
  "..yy...k...ee.....",
  "..yyy......eee....",
  "..ryyyy....reeee..",
  "..rryyy....rreee..",
];
const STEP_A = fr(PAIR, { 7: "..ryyyy....eee....", 8: "..rryyy....reeee..", 9: "...........rreee.." });
const STEP_B = fr(PAIR, { 7: "..yyy......reeee..", 8: "..ryyyy....rreee..", 9: "..rryyy..........." });
const SOCKS = [PAIR, STEP_A, PAIR, STEP_B, STEP_A];

const ART = {
  blue: { frames: SHIRT, pal: WL_BLUE },
  red: { frames: SHIRT, pal: WL_RED },
  pants: { frames: PANTS, pal: { ...PAL, w: "#f7f4ea", g: "#c9ccd6", v: "#8fa3c4" } },
  socks: { frames: SOCKS, pal: PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "windy"], band: ["cool", "mild", "warm", "hot"], phase: ["morning", "afternoon"] };
const HIGH = 32, SUNK = 50; // the line above the edge; how far down it all starts

// the posts and the line between them, one piece, at x0 … x0 + w
function washingPosts(S, x0, w) {
  const el = document.createElement("div");
  const post = (x) => `<i style="position:absolute;left:${x}px;top:-3px;width:4px;height:${HIGH + 3}px;background:#a9713f;box-shadow:0 0 0 2px #2b1d14"></i>`;
  el.style.cssText = `position:absolute;left:0;top:0;width:${w}px;pointer-events:none;transform:translate(${Math.round(x0)}px,${Math.round(S.y - HIGH + SUNK)}px)`;
  el.innerHTML = `<i style="position:absolute;left:0;top:-1px;width:${w}px;height:2px;background:#4b4f5c"></i>${post(-2)}${post(w - 2)}`;
  S.floor.appendChild(el);
  return { el, at: (d) => ({ transform: `translate(${Math.round(x0)}px,${Math.round(S.y - HIGH + d)}px)` }) };
}
// the cloth moves under its pegs: a list of angles, "skewX" (in the wind) or "rotate" (over the line)
function flap(S, a, angles, ms, o = {}) {
  const how = o.how || "skewX";
  const an = S.run.fx(a.el.sq, angles.map((v) => ({ transform: `${how}(${v}deg)` })), { duration: ms, easing: "ease-in-out", iterations: o.n || 1 });
  a.flaps = [...(a.flaps || []), an];
  return S.wait(ms * (o.n || 1));
}
// hanging still again, from wherever the cloth is now
function still(S, a, ms) {
  const now = getComputedStyle(a.el.sq).transform;
  (a.flaps || []).forEach((an) => an.cancel());
  a.flaps = [];
  return S.move(a.el.sq, [{ transform: now }, { transform: "none" }], ms, "ease-out").then((ok) => { a.el.sq.style.transform = ""; return ok; });
}
// they let go and hang still, and the line sinks, with all that is on it
async function goHome(S) {
  const { posts, hung, shirts } = S.line, [blue, red, pants] = hung;
  S.line.gone = true;
  if (S.line.wound) { // caught wound up: it comes undone first
    S.pose(pants, P.HALF, 1);
    await $(flap(S, pants, [0, -360], 450, { how: "rotate" }));
  }
  const settling = hung.map((a) => still(S, a, 500));
  S.pose(pants, P.HANG, 1);
  for (const a of shirts) S.pose(a, S_.HANG, 1);
  for (const p of settling) await $(p);
  if (S.line.walk) await S.line.walk.catch(() => {}); // the socks finish their step
  await $(S.wait(700));
  const all = [...hung, ...S.actors.filter((a) => !hung.includes(a))];
  await $(Promise.all([
    S.move(posts.el, [posts.at(0), posts.at(SUNK)], 900, "ease-in"),
    ...all.map((a) => S.move(a.el, [S.at(a, a.x, a.y), S.at(a, a.x, a.y + SUNK)], 900, "ease-in")),
  ]).then((l) => l.every(Boolean)));
  for (const a of all) a.el.style.opacity = 0;
  posts.el.style.opacity = 0;
}

// the rare ending's walkers: up from the card onto the line, along it, and down at the far end
async function tightrope(S, mid) {
  const socks = S.add(sprites().socks, "socks", { n: 4, cycle: 460, speed: 46 }), d = S.d, top = S.y - HIGH;
  const go = async (p) => { await S.go(p); return !S.line.gone; }; // no further step once they all leave
  if (!(await go(S.walk(socks, null, mid - d * 86)))) return;
  await S.go(S.jump(socks, mid - d * 56, top, 16, 4, 520));
  const wobble = S.run.fx(socks.el.sq, [0, -7, 0, 7, 0].map((v) => ({ transform: `rotate(${v}deg)` })), { duration: 900, iterations: Infinity });
  let on = !S.line.gone;
  for (const u of [-18, 20, 56]) on = on && (await go(S.walk(socks, null, mid + d * u, 40)));
  wobble.cancel();
  if (on && (await go(S.jump(socks, mid + d * 86, S.y, 14, 4, 520)))) await S.go(S.off(socks, d, 60));
}

function play(run) {
  return skit(run, { w: 150, h: 34, max: 360, leave: goHome }, async (S) => {
    const mid = Math.round(S.X(0.5)), sp = sprites(), posts = washingPosts(S, mid - 66, 132);
    const hang = (a, dx) => {
      a.el.sq.style.transformOrigin = "50% 5px"; // the line
      S.place(a, mid + dx, S.y - HIGH + a.h - 7, 1);
      S.pose(a, 0, 1);
      a.el.style.transform = S.at(a, a.x, a.y + SUNK).transform;
      return a;
    };
    const blue = hang(S.add(sp.blue, "blue"), -38), red = hang(S.add(sp.red, "red"), -2), pants = hang(S.add(sp.pants, "pants"), 42), hung = [blue, red, pants], shirts = [blue, red];
    S.line = { posts, hung, shirts };
    const together = (list, angles, ms, o) => Promise.all(list.map((a) => flap(S, a, angles, ms, o))).then((l) => l.every(Boolean));
    const pose = (a, f) => S.pose(a, f, 1);
    // the posts grow out of the card, the washing with them
    await S.go(Promise.all([
      S.move(posts.el, [posts.at(SUNK), posts.at(0)], 800, "ease-out").then((ok) => { posts.el.style.transform = posts.at(0).transform; return ok; }),
      ...hung.map((a) => S.move(a.el, [S.at(a, a.x, a.y + SUNK), S.at(a, a.x, a.y)], 800, "ease-out")),
    ]).then((l) => l.every(Boolean)));
    // each in its own time
    flap(S, blue, [0, 8, 0, -8, 0], 1500, { n: 2 });
    flap(S, red, [0, -7, 0, 7, 0], 1900, { n: 2 });
    flap(S, pants, [0, 6, 0, -6, 0], 1250, { n: 3 });
    await S.go(S.wait(2000));
    await S.go(S.wait(1900));
    // the blue sleeve swings out and takes the red one
    await S.go(flap(S, blue, [0, -6, 0], 500));
    pose(blue, S_.HALF);
    await S.go(S.wait(350));
    pose(blue, S_.RIGHT);
    await S.go(S.wait(350));
    pose(red, S_.LEFT);
    await S.go(S.wait(400));
    await S.go(together(shirts, [0, 11, 0, -11, 0], 1300, { n: 2 }));
    // the underpants look over, and hold out a leg: not quite
    await S.go(flap(S, pants, [0, -13], 400));
    const look = S.run.fx(pants.el.sq, [{ transform: "skewX(-13deg)" }, { transform: "skewX(-13deg)" }], { duration: 1, fill: "forwards" });
    pants.flaps.push(look);
    await S.go(S.wait(500));
    pose(pants, P.LEG);
    await S.go(S.wait(1200));
    S.mark(pants, "drop");
    await S.go(S.wait(600));
    await S.go(still(S, pants, 300));
    pose(pants, P.HANG);
    // harder, once, twice, and right over the line
    await S.go(flap(S, pants, [0, 55, -55, 0], 900, { how: "rotate" }));
    await S.go(flap(S, pants, [0, 115, -115, 0], 1100, { how: "rotate" }));
    await S.go(flap(S, pants, [0, -80, 360], 1100, { how: "rotate" }));
    await S.go(flap(S, pants, [0, 360], 500, { how: "rotate" }));
    pose(pants, P.WOUND);
    S.line.wound = true;
    await S.go(S.wait(1400));
    // the red shirt holds out its free sleeve
    pose(red, S_.BOTH);
    await S.go(S.wait(900));
    S.line.wound = false;
    pose(pants, P.HALF);
    await S.go(flap(S, pants, [0, -360], 800, { how: "rotate" }));
    await S.go(S.wait(300));
    pose(pants, P.HANG);
    await S.go(S.wait(250));
    pose(pants, P.TAKE);
    await S.go(S.wait(500));
    for (const f of [P.KICK, P.TAKE, P.KICK, P.TAKE]) { // hooray
      pose(pants, f);
      await S.go(S.wait(380));
    }
    const swing = () => together(hung, [0, 11, 0, -11, 0], 1200);
    await S.go(swing());
    await S.go(swing());
    if (S.rare) { // this once a pair of socks comes along the top
      let done = false;
      const walk = tightrope(S, mid).finally(() => { done = true; });
      S.line.walk = walk;
      walk.catch(() => {});
      while (!done) await S.go(swing());
      await walk;
    } else await S.go(swing());
    await goHome(S);
  });
}

defineSeason({
  id: "washing-line",
  name: "The washing line",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "mild" },
    actor: { name: "the underpants", select: '[data-sf-actor="pants"]' },
  },
  internals: { WHEN, SHIRT, PANTS, SOCKS, S_, P, ART, sprites },
});
