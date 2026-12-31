// lighthouse-snail: everyday show, on a foggy or cloudy dusk or night with no holiday: a snail carries a lighthouse instead of a shell, and a moth, a beetle and a paper boat follow its light in a polite line
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: facing right, feet on the bottom row
const SNAIL_PAL = { ...PAL, h: "#e2b77c", j: "#a9764a", q: "#fff0b0", t: "#ffd257" };
const BLUE_PAL = { ...SNAIL_PAL, r: "#2f6fc4", d: "#1f4a86" };
const SNAIL = [
  "....rr..................",
  "..rrrrrr................",
  "..kttttk................",
  "..ktqqtk................",
  ".kkkkkkkk...............",
  "..wwwwww................",
  "..rrrrrr........ww..ww..",
  "..wwwwww........wk..wk..",
  ".rrrrrrrr........h..h...",
  ".wwwwwwww........h..h...",
  "rrrrrrrrrr.......hhhhh..",
  ".hhhhhhhhhh.....hhhhhhh.",
  "..hhhhhhhhhhhhhhhhhhhhh.",
  ".jjjjjjjjjjjjjjjjjjjjj..",
];
const GLIDE = fr(SNAIL, { // the stalks sway and the tail draws out
  6: "..rrrrrr.........ww..ww.", 7: "..wwwwww.........wk..wk.",
  13: "jjjjjjjjjjjjjjjjjjjjjj..",
});
const HALF = fr(SNAIL, { // the back stalk stretches up tall
  2: "..kttttk......ww........", 3: "..ktqqtk......wk........", 4: ".kkkkkkkk......h........",
  5: "..wwwwww.......h........", 6: "..rrrrrr.......h....ww..", 7: "..wwwwww.......h....wk..", 8: ".rrrrrrrr......h....h...", 9: ".wwwwwwww......hh...h...",
});
const BACK = fr(SNAIL, { // and bends right round, to see who is behind
  2: "..kttttk....www.........", 3: "..ktqqtk....wkwhh.......", 4: ".kkkkkkkk...www.hh......",
  5: "..wwwwww........hh......", 6: "..rrrrrr.........h..ww..", 7: "..wwwwww.........h..wk..", 8: ".rrrrrrrr........h..h...", 9: ".wwwwwwww........h..h...",
});
const SNAILS = [SNAIL, GLIDE, HALF, BACK];

const MOTH_PAL = { ...PAL, m: "#e6dcc4", t: "#a3906c", h: "#b59468" };
const MOTH = [[ // seen from the front, the wings high
  "mm..t...t..mm",
  "mmm..t.t..mmm",
  "mmmm..t..mmmm",
  "mtmmmhhhmmmtm",
  ".mmmmkhkmmmm.",
  "..mmmhhhmmm..",
  "...mmhhhmm...",
  ".....h.h.....",
], [ // and low
  "....t...t....",
  ".....t.t.....",
  "......t......",
  "..mmmhhhmmm..",
  ".mmmmkhkmmmm.",
  "mtmmmhhhmmmtm",
  "mmmm.hhh.mmmm",
  "mm...h.h...mm",
]];

const BUG_PAL = { ...PAL, s: "#2f9a8c", t: "#1d5f58", q: "#a5ecd9" };
const BEETLE_TOP = [
  "............kk",
  "....ssss...k..",
  "..ssqqsts.k...",
  ".ssqssstsskk..",
  ".sssssstskkkk.",
  "sssssssttkkwkk",
  "sssssssttkkkk.",
  "tttttttttt....",
];
const bug = (legs) => [...BEETLE_TOP, legs];
const BEETLE = [
  bug(".k..k...k....."), bug("..k..k...k...."), bug("...k.k..k....."), bug("..k.k..k......"),
  [ // up on its hind legs, to see over
    "........k..k..",
    ".........kk...",
    "....ssskkkk...",
    "...sssskkwkk..",
    "..sqqsstkkk...",
    "..sqssstt.kk..",
    ".sssssstt.....",
    ".ssssstt......",
    "..k..k........",
  ],
];

const BOAT_PAL = { ...PAL, w: "#f4f1e8", s: "#c4bda9" };
const BOAT = [[
  "......w......",
  ".....wws.....",
  "....wwwss....",
  "...wwwwsss...",
  "..wwwwwssss..",
  "w.sssssssss.w",
  "wwwwwwwwwwwww",
  ".wwwwwwwwwws.",
  "..ssssssssss.",
]];

const ART = {
  snail: { frames: SNAILS, pal: SNAIL_PAL },
  blue: { frames: SNAILS, pal: BLUE_PAL },
  moth: { frames: MOTH, pal: MOTH_PAL },
  beetle: { frames: BEETLE, pal: BUG_PAL },
  boat: { frames: BOAT, pal: BOAT_PAL },
};
const sprites = lazyArt(ART);

const F = { STAND: 0, GLIDE: 1, HALF: 2, BACK: 3, UP: 4 };
const WHEN = { condition: ["fog", "cloudy"], band: ["cold", "cool", "mild", "warm"], phase: ["dusk", "night"] };
const SPEED = 34, BEHIND = { snail: 0, moth: 44, beetle: 80, boat: 116 }; // px behind the snail's middle

// The lamp: a warm light behind the lamp room that swells and sinks, slowly,
// and a shade over its glass for when it goes down.
function lamp(S, a) {
  const g = S.run.glow(a.el.fl, 36, 12, 8), shade = document.createElement("div");
  g.dataset.lamp = "";
  g.style.animation = "none";
  S.run.fx(g, [{ opacity: 0.45, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1.15)" }], { duration: 2400, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
  shade.style.cssText = "position:absolute;left:8px;top:6px;width:8px;height:4px;background:#4a3f35;opacity:0";
  a.el.fl.appendChild(shade);
  return { g, shade };
}
function dim(S, l, ms) {
  S.run.fx(l.g, [{ opacity: getComputedStyle(l.g).opacity }, { opacity: 0 }], { duration: ms, fill: "forwards" });
  S.run.fx(l.shade, [{ opacity: 0 }, { opacity: 0.8 }], { duration: ms, fill: "forwards" });
}
// It blinks, twice.
function blink(S, l) {
  const o = { duration: 600, iterations: 2 };
  S.run.fx(l.g, [1, 0, 0, 1].map((opacity) => ({ opacity })), o);
  S.run.fx(l.shade, [0, 1, 1, 0].map((opacity) => ({ opacity })), o);
}
const flap = (S, a) => S.pose(a, { from: 0, n: 2, ms: 280 });

// Walk a to x (not waited for here); the moth goes on flapping where it stops.
const walkTo = (S, a, x) => S.walk(a, null, x, SPEED).then((ok) => { if (ok && a.moth) flap(S, a); return ok; });
// Wait for walks in small steps, so the weather turning is seen at once.
async function arrive(S, walks) {
  let done = false;
  Promise.all(walks).then(() => { done = true; });
  while (!done) await S.go(S.wait(200));
}

function play(run) {
  let cast_ = null; // what leave needs
  return skit(run, {
    w: 220, h: 30, max: 400, speed: SPEED,
    // the lamps go slowly down while they all walk on into the dark
    leave: async (S) => {
      if (!cast_) return;
      const { all, lamps, blue } = cast_;
      const still = blue && (actorAt(blue.el).x - S.X(1)) * S.d < 0; // nose to nose: nobody moves
      for (const g of lamps) dim(S, g, 1800);
      for (const a of [...all, ...(blue ? [blue] : [])]) {
        const x = actorAt(a.el).x, out = a === blue ? (x - S.X(1)) * S.d > 0 : (x - S.X(0)) * S.d < 0;
        if (out) a.el.style.visibility = "hidden"; // not on the card yet: it does not come
        else if (!still) { a.x = x; walkTo(S, a, x + S.d * 70); }
      }
      await $(S.wait(1800));
    },
  }, async (S) => {
    const art = sprites(), d = S.d;
    const snail = S.add(art.snail, "lighthouse-snail", { n: 2, cycle: 1400 });
    const moth = S.add(art.moth, "moth", { n: 2, cycle: 280 });
    const beetle = S.add(art.beetle, "beetle", { n: 4, cycle: 560 });
    const boat = S.add(art.boat, "paper-boat", { n: 1 });
    moth.moth = true;
    boat.still = 0;
    const all = [snail, moth, beetle, boat], x0 = snail.x;
    for (const [a, k] of [[moth, "moth"], [beetle, "beetle"], [boat, "boat"]]) S.place(a, x0 - d * BEHIND[k], a === moth ? S.y - 14 : S.y, d);
    const red = lamp(S, snail);
    cast_ = { all, lamps: [red], blue: null };
    S.run.fx(moth.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-5px)" }], { duration: 650, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
    S.run.fx(boat.el.sq, [{ transform: "rotate(-3deg)" }, { transform: "rotate(3deg)" }], { duration: 900, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
    const on = (px) => all.map((a) => walkTo(S, a, a.x + d * px));

    // in from one end, as far as past the middle
    await arrive(S, on(Math.abs(S.X(S.rare ? 0.55 : 0.62) - x0)));
    // the snail stops, they all stop, it looks back, they wait
    await S.go(S.wait(700));
    S.pose(snail, F.HALF);
    await S.go(S.wait(350));
    S.pose(snail, F.BACK);
    await S.go(S.wait(1900));
    S.pose(snail, F.HALF);
    await S.go(S.wait(300));
    S.pose(snail, F.STAND);
    await S.go(S.wait(500));

    if (S.rare) { // another lighthouse, coming the other way
      const blue = S.add(art.blue, "lighthouse-snail-blue", { n: 2, cycle: 1400 });
      S.place(blue, S.X(1) + d * 28, S.y, -d);
      cast_.blue = blue;
      const green = lamp(S, blue);
      cast_.lamps.push(green);
      await arrive(S, [...on(24), walkTo(S, blue, snail.x + d * 48)]);
      await S.go(S.wait(900));
      const up = { transform: "rotate(0deg)" }, tip = { transform: `rotate(${-14 * d}deg)` };
      // the followers fidget, the moth at the far lamp
      S.move(moth.el, [S.at(moth, moth.x, S.y - 14), S.at(moth, moth.x, S.y - 30)], 450);
      await S.go(S.wait(250));
      S.pose(beetle, F.UP);
      await S.go(S.wait(250));
      const look = S.run.fx(boat.el.fr, [up, tip], { duration: 300, fill: "forwards" });
      await S.go(S.wait(1000));
      S.move(moth.el, [S.at(moth, moth.x, S.y - 30), S.at(moth, moth.x, S.y - 14)], 450);
      await S.go(S.wait(250));
      S.pose(beetle, F.STAND);
      await S.go(S.wait(250));
      S.run.fx(boat.el.fr, [tip, up], { duration: 300 });
      look.cancel();
      await S.go(S.wait(900));
      // one lamp blinks, the other answers, and the moth changes sides
      for (const l of cast_.lamps) {
        blink(S, l);
        await S.go(S.wait(1400));
      }
      S.pose(snail, F.HALF);
      const from = moth.x;
      moth.x = blue.x + d * 14;
      await S.go(S.move(moth.el, [S.at(moth, from, S.y - 14), S.at(moth, snail.x, S.y - 38), S.at(moth, moth.x, S.y - 30)], 1900));
      await S.go(S.wait(1200));
      for (const g of cast_.lamps) dim(S, g, 1600);
      await S.go(S.wait(900));
      await S.go(Promise.all([...all, blue].map((a) => S.fade(a, 1, 0, 1000))));
      return;
    }
    // on they go, and out at the far end in the same order
    await arrive(S, all.map((a) => walkTo(S, a, S.X(1) + d * (a.w / 2 + 3))));
  });
}

defineSeason({
  id: "lighthouse-snail",
  name: "The lighthouse snail",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "fog", phase: "dusk", band: "mild" },
    actor: { name: "the lighthouse snail", select: '[data-sf-actor="lighthouse-snail"]' },
  },
  internals: { WHEN, SNAILS, MOTH, BEETLE, BOAT, F, ART, sprites },
});
