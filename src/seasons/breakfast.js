// breakfast: everyday show, at dawn with no holiday: a slice of toast runs for it, a fried egg slides after it and spreads out as it goes; nobody is eaten
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- the toast: 18 × 14, facing right, feet on the bottom row
const TOAST_PAL = { ...PAL, t: "#f4cd86", c: "#a05a26", q: "#ffe21f", z: "#d99a00" }; // crumb, crust, butter and its edge
const SLICE = [ // the slice alone, 10 rows: a wide, nearly flat top, one step in, straight sides
  "....cccccccccc....",
  "..ccttttttttttcc..",
  "..cttttttttttttc..",
  "..cttttttttttttc..",
  ...Array(5).fill("...cttttttttttc..."),
  "...cccccccccccc...",
];
const NONE = ".".repeat(18);
const lay = (base, top, y = 0) => base.map((r, i) => (top[i - y] ? [...r].map((ch, x) => (top[i - y][x] && top[i - y][x] !== "." ? top[i - y][x] : ch)).join("") : r));
const BACK = ["....kww..kww", "....kww..kww", NONE, "......oooo", "......oooo"]; // eyes and the open mouth, turned back
const AHEAD = ["......wwk..wwk", "......wwk..wwk", NONE, "........ooo"];
const SHUT = [NONE, "......kkk..kkk", NONE, "........k..k", ".........kk"]; // closed eyes and a smile
const toast = (face, legs, arms, dy = 0) => lay([...Array(dy).fill(NONE), ...lay(SLICE, face, 2), ...legs.map((r) => r.padEnd(18, ".")), NONE].slice(0, 14), [...Array(14).keys()].map((i) => arms[i]));
// the arms stay outside the slice; pumping: one up and back, the other forward, then the other way round
const PUMP1 = { 3: "a", 4: "a", 5: "aaa............aa", 6: ".................a", 7: ".................a" };
const PUMP2 = { 3: ".................a", 4: ".................a", 5: ".aa............aaa", 6: "a", 7: "a" };
const hang = (y, n) => Object.fromEntries([...Array(n)].map((_, i) => [y + i, i ? ".a..............a" : "..a............a"]));
const PASS = hang(5, 3), DOWNARMS = hang(5, 4);
const L = {
  wide: ["......o....a", ".....o......a", "....o........a", "...oo........aa"],
  pass: ["........o.a", ".......o..a", "......oo..a", "..........aa"],
  swap: ["......a....o", ".....a......o", "....a........o", "...aa........oo"],
  pass2: ["........a.o", ".......a..o", "......aa..o", "..........oo"],
  stand: ["......o....a", "......o....a", "......o....a", "......oo...aa"],
  tap: ["......o....a", "......o....a", "......o....a...a", "......oo....aaa"],
  bent: [".....o......a", "......o....a", "......oo...aa"],
};
// falling: a standing frame turned over on its top, the arms thrown ahead
const trip = (f) => lay([...Array(14).keys()].map((y) => [...NONE].map((_, x) => (x < 14 && !(x > 3 && f[13 - x][y + 2] === "a") ? f[13 - x][y + 2] : ".")).join("")), { 3: "..............aaa", 10: "..............aaa" });
// flat on its face, seen from the edge: the butter squashed out underneath, the legs kicking at the back end
const down = (legs) => lay([
  ...Array(9).fill(NONE),
  "......ccccccccccc.",
  ".....cttttttttttc.",
  ".....cccccccccccc.",
  "....zqqqqqqqqqqqqz",
  "....qqqqqqqqqqqqqq",
], legs, 5);
const SLAB = 10; // px from the edge to the top of the fallen slice
const KICK1 = ["...aa", "....a", "....a", "....a", "....aa", "o...a", "ooooo"];
const KICK2 = [NONE, "oo", ".oo", "..oo", "...ooo", "a...o", "aaaaa"];
// a pat of butter melting on the front of a slice
const butter = (f) => {
  const top = f.findIndex((r) => r.includes("c")), pat = { 5: "qqqqqqq", 6: "qqqqqqqq", 7: "qqqqqqqq", 8: "zqqz.zqz" };
  return f.map((r, y) => [...r].map((ch, x) => { const q = (pat[y - top] || "")[x - 5]; return ch === "t" && q && q !== "." ? q : ch; }).join(""));
};
const UPRIGHT = [
  toast(BACK, L.wide, PUMP1), toast(BACK, L.pass, PASS), toast(BACK, L.swap, PUMP2), toast(BACK, L.pass2, PASS),
  toast(AHEAD, L.stand, DOWNARMS),
  toast(AHEAD, L.bent, hang(8, 4), 3), toast(AHEAD, L.bent, hang(6, 4), 1),
  toast(AHEAD, L.tap, DOWNARMS),
  toast(SHUT, L.wide, DOWNARMS), toast(SHUT, L.pass, PASS),
];
const all = (up) => [...up, trip(up[0]), down(KICK1), down(KICK2)];
const TOAST = all(UPRIGHT), BUTTER = all(UPRIGHT.map(butter));
const F = { RUN: 0, STAND: 4, PANT: 5, PANT2: 6, TAP: 7, CALM: 8, TRIP: 10, DOWN: 11 };

// ---- the egg: 26 × 9, facing right, lying on the bottom row
const EGG_PAL = { ...PAL, n: "#ffffff", h: "#cfd8e6", y: "#ffb01c", q: "#ffe680", d: "#e07b0c" }; // white, its underside, yolk, shine, yolk's shade
const EGG = [
  [ // whole: a high yolk on a small white
    "..........yyyyyy..........",
    ".........yqqyyyyy.........",
    "........yqyykyyky.........",
    "........yyyykyyky.........",
    "......nnyyyyyyyyyynn......",
    ".....nnndyyyyyyyydnnnn....",
    "....nnnnnddddddddnnnnnn...",
    ".....nnnnnnnnnnnnnnnnnn...",
    "....hhhhhhhhhhhhhhhhhhh...",
  ],
  [ // a little spread
    "..........................",
    "..........................",
    "..........yyyyyy..........",
    ".........yqqykyky.........",
    "........yqyyyyyyyy........",
    ".....nnndyyyyyyyydnnnn....",
    "...nnnnnnddddddddnnnnnnn..",
    "..nnnnnnnnnnnnnnnnnnnnnnn.",
    "...hhhhhhhhhhhhhhhhhhhhh..",
  ],
  [ // flatter
    "..........................",
    "..........................",
    "..........................",
    "..........................",
    "..........yyyyyy..........",
    "........yqqyykyky.........",
    "..nnnnnndyyyyyyyydnnnnnn..",
    ".nnnnnnnnddddddddnnnnnnnnn",
    ".hhhhhhhhhhhhhhhhhhhhhhhh.",
  ],
  [ // all over the place, the eyes shut
    "..........................",
    "..........................",
    "..........................",
    "..........................",
    "..........................",
    "..........yqqyyy..........",
    "........yyyykkykky........",
    "nnnnnnndddddddddddnnnnnnnn",
    "hhhhhhhhhhhhhhhhhhhhhhhhhh",
  ],
];
// each of the first three with a ripple running under the white, for sliding
const ripple = (f) => fr(f, { 8: f[8].slice(-2) + f[8].slice(0, -2), 7: f[7].replace(/^(\.*)n/, "$1.").replace(/\.n(n+)/, "nn$1") });
const EGGS = [EGG[0], ripple(EGG[0]), EGG[1], ripple(EGG[1]), EGG[2], ripple(EGG[2]), EGG[3]];
const E = { WHOLE: 0, SPREAD: 2, FLAT: 4, PUDDLE: 6 };
const ART = { toast: { frames: TOAST, pal: TOAST_PAL }, buttered: { frames: BUTTER, pal: TOAST_PAL }, egg: { frames: EGGS, pal: EGG_PAL } };
const sprites = lazyArt(ART);

const WHEN = { phase: ["dawn"] };

// Runs a to x in short stretches, so a turn in the weather is soon noticed.
async function scurry(S, a, x, speed) {
  while (Math.abs(x - a.x) > 0.5) await S.go(S.walk(a, S.leg, a.x + Math.sign(x - a.x) * Math.min(Math.abs(x - a.x), speed * 0.72), speed));
}
// The egg slides to x with the frames of one state (not stopped by the weather:
// the toast's steps do that). → false once halted.
function glide(S, egg, x, speed, state) {
  S.pose(egg, { from: state, n: 2, ms: 520 });
  return S.slide(egg, x, (Math.abs(x - egg.x) / speed) * 1000).then((ok) => { if (ok) S.pose(egg, state); return ok; });
}
const past = (S, a) => S.leg.x1 + S.d * (a.w / 2 + 4);

function play(run) {
  return skit(run, { w: 220, max: 340, h: 28, leave: walkAway, stand: F.STAND, speed: 48, cycle: 360 }, async (S) => {
    const a = S.add(S.rare ? sprites().buttered : sprites().toast, "toast");
    const egg = S.add(sprites().egg, "egg");
    S.pose(egg, E.WHOLE);
    Object.assign(S, { toast: a, egg });
    if (S.rare) {
      const coming = S.wait(900).then((ok) => ok && glide(S, egg, S.X(0.3), 34, E.WHOLE));
      await scurry(S, a, S.X(0.52), 48);
      await S.go(S.jump(a, a.x + S.d * 20, S.y, 9, F.TRIP, 380)); // over its own feet
      S.pose(a, { from: F.DOWN, n: 2, ms: 640 }); // its legs still going
      S.run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.15,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 260 });
      await S.go(coming);
      await S.go(S.wait(700));
      await S.go(glide(S, egg, a.x - S.d * 44, 26, E.WHOLE)); // up beside it
      S.pose(a, F.DOWN);
      await S.go(S.wait(600));
      S.mark(egg, "ask");
      await S.go(S.wait(1500));
      await S.go(S.jump(egg, a.x + S.d * 6, S.y - SLAB, 12, E.WHOLE, 520)); // well then: egg on toast
      S.pose(egg, { from: E.WHOLE, n: 2, ms: 300 }); // it settles
      await S.go(S.wait(600));
      S.pose(egg, E.WHOLE);
      await S.go(S.wait(1800));
      await S.go(Promise.all([a, egg].map((b) => S.move(b.el, [{ opacity: 1 }, { opacity: 0 }], 600))));
      return;
    }
    // in they come: the egg after it, slower and flatter all the way
    const chase = (async () => (await S.wait(900))
      && (await glide(S, egg, S.X(0.14), 40, E.WHOLE))
      && (await glide(S, egg, S.X(0.22), 24, E.SPREAD))
      && (await glide(S, egg, S.X(0.28), 14, E.FLAT))
      && (S.pose(egg, E.PUDDLE), true))();
    await scurry(S, a, S.X(0.7), 48);
    S.pose(a, F.STAND, -S.d); // it turns round
    await S.go(S.hold([[a, [F.PANT, F.PANT2]]], 1800, 300)); // out of breath
    S.pose(a, F.STAND);
    await S.go(chase);
    await S.go(S.wait(700));
    S.mark(a, "ask"); // not coming?
    await S.go(S.wait(500));
    await S.go(S.hold([[a, [F.STAND, F.TAP]]], 1600, 260)); // it waits
    S.pose(a, F.STAND);
    for (const state of [E.FLAT, E.SPREAD, E.WHOLE]) { // the egg pulls itself together
      S.pose(egg, state);
      await S.go(S.wait(380));
    }
    await S.go(S.wait(300));
    const on = glide(S, egg, S.X(0.45), 30, E.WHOLE);
    await S.go(S.wait(600));
    S.mark(a, "bang");
    await S.go(S.wait(500));
    const rest = on.then((ok) => ok && glide(S, egg, past(S, egg), 34, E.WHOLE));
    await scurry(S, a, past(S, a), 62);
    await S.go(rest);
  });
}

// Its morning is over: the toast walks off, relieved.
async function walkAway(S) {
  const a = S.toast, x = past(S, a);
  if ((a.x - S.leg.x0) * S.d <= 0 || (x - a.x) * S.d < 1) return;
  if (S.egg.y < S.y) await $(S.jump(S.egg, a.x - S.d * 44, S.y, 6, E.WHOLE, 300)); // off its back first
  S.pose(a, F.PANT, S.d); // one long breath out (and up again, if it lay flat)
  await $(S.wait(250));
  a.carry = F.CALM;
  await $(S.walk(a, S.leg, x, Math.max(48, Math.abs(x - a.x) / 2.3)));
}

defineSeason({
  id: "breakfast",
  name: "Breakfast escapes",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "dawn", band: "mild" },
    actor: { name: "the toast", select: '[data-sf-actor="toast"]' },
  },
  internals: { WHEN, TOAST, EGGS, F, E, ART, sprites },
});
