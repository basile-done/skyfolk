// the-fin: everyday show, on a rainy day with no holiday: a shark's fin cuts slowly along the card, stops, and a goldfish looks out from under it, wearing the fin on a strap
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: facing right, the bottom row on the card's edge
const FISH_PAL = { ...PAL, f: "#4c5d74", h: "#8da0b8", z: "#6a3a1e", O: "#f5861f", L: "#ffc45a", T: "#ea6410", p: "#ff6f7d" }; // the fin, its front edge, the strap, the fish, its belly, its tail, a blush
// The goldfish with the fin on its back: the top FIN_ROWS rows are the fin
// alone, all that shows while it cruises.
const FIN_ROWS = 6;
const SWIM = [
  "......fh..........",
  "......ffh.........",
  "......fffh........",
  "......ffffh.......",
  ".....fffffhh......",
  "....ffffffffh.....",
  "......OOzzOOOO....",
  "TTT.OOOOzzOOOOOO..",
  ".TTOOOOOzzOOOwkOO.",
  "..TOOOOOzzOOOkkOOO",
  ".TTOOOOOzzOOOOOOd.",
  "TTT.LLLLzzLLLLLL..",
  "TT.....LzzLLLL....",
];
// Turned to the viewer: two big eyes and a small round mouth.
const LOOK = fr(SWIM, {
  8: ".TTOOOOOzzwwOOwwO.",
  9: "..TOOOOOzzwkOOkwOO",
  10: ".TTOOOOOzzOOddOOO.",
});
const BLINK = fr(LOOK, {
  8: ".TTOOOOOzzOOOOOOO.",
  9: "..TOOOOOzzkkOOkkOO",
  10: ".TTOOOOOzzppddppO.",
});
// Embarrassed: the eyes cast down, the cheeks pink, the tail drooped.
const SHY = fr(LOOK, {
  6: "......OOzzOOOO....",
  7: "....OOOOzzOOOOOO..",
  8: ".TTOOOOOzzOOOOOOO.",
  9: "TTTOOOOOzzwwOOwwOO",
  10: "TTTOOOOOzzpkddkpO.",
  11: "TT..LLLLzzLLLLLL..",
});
const FISH = [SWIM, LOOK, BLINK, SHY];
const F = { SWIM: 0, LOOK: 1, BLINK: 2, SHY: 3 };
// The rare ending: a fin clearly bigger, and the duck that wears it.
const BIG_FIN = [
  "..fh.........",
  "..ffh........",
  "..fffh.......",
  "..ffffh......",
  "..fffffh.....",
  "..ffffffh....",
  "..fffffffh...",
  ".fffffffffh..",
  ".ffffffffffh.",
  "fffffffffffhh",
];
const DUCK_PAL = { ...FISH_PAL, Y: "#ffd92e", D: "#e2a81c", B: "#f07818" }; // the duck, its wing and underside, its bill
const DUCK = [
  "..............YYYY....",
  ".............YYYYYY...",
  ".............YYYkYY...",
  ".............YYYYYBBBB",
  "Y.............YYYBBB..",
  "YY..YYYYzzYYYYYYY.....",
  "YYYYYYYYzzDDDDYYYYY...",
  ".YYYYYYYzzYDDYYYYYY...",
  "..DDDDDDzzDDDDDDDD....",
];
// Turned to the viewer: two eyes, the bill in the middle.
const DUCKS = [DUCK, fr(DUCK, {
  2: ".............YkYYkY...",
  3: ".............YBBBBY...",
  4: "Y.............BBBB....",
})];
const STRAP = 7; // where the big fin's middle sits, art px from the duck's left edge
const LIFT = 6; // px the big fin rises, onto the duck's back
// Two or three ripples at the fin's foot: rings widening on the water.
const RIPPLE = [
  [
    ".....vv..................",
    "..vvv..v.........vv..vv..",
    "gg...gg.gg.....gg..gg..gg",
  ],
  [
    "...vv....................",
    "vv...vv..........vvv...vv",
    ".gg.gg..gg.....gg...gg.gg",
  ],
];
const BUBBLE = [[".vv.", "v.nv", "v..v", ".vv."]];
const ART = {
  fish: { frames: FISH, pal: FISH_PAL },
  bigfin: { frames: [BIG_FIN], pal: FISH_PAL },
  duck: { frames: DUCKS, pal: DUCK_PAL },
  ripple: { frames: RIPPLE, pal: PAL, ring: false },
  bubble: { frames: BUBBLE, pal: PAL, ring: false },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["rainy", "pouring", "snowy-rainy"], band: ["cold", "cool", "mild", "warm", "hot"] };
const PACE = 40; // px a second: slowly
const GOLDFISH = { name: "goldfish" }; // the actor the live self-test looks for

// A fin's cut along the edge to x, its ripples going with it.
const cruise = (S, a, wake, x) => {
  const ms = (Math.abs(x - a.x) / PACE) * 1000, off = wake.x - a.x;
  S.cycle(wake, 0, 2, 700, S.d);
  return Promise.all([S.slide(a, x, ms), S.slide(wake, x + off, ms)]);
};
// Where an actor leaves: past the far end, ripples and all.
const beyond = (S) => S.X(1) + S.d * 40;

function play(run) {
  return skit(run, { w: 150, h: 28, max: 300, speed: PACE, leave: async (S) => {
    // it dips out of sight behind the edge
    await $(Promise.all(S.actors.filter((a) => a.el.dataset.sfActor !== "ripples").map((a) => S.down(a, 700))));
  } }, async (S) => {
    const art = sprites();
    const fish = S.add(art.fish, GOLDFISH.name), wake = S.add(art.ripple, "ripples");
    const finPx = (FIN_ROWS + 1) * 2;
    S.pose(fish, F.SWIM, S.d);
    S.place(fish, fish.x - S.d * 6, S.y + fish.h - finPx);
    S.place(wake, fish.x - S.d * 2, S.y);
    await S.go(cruise(S, fish, wake, S.X(0.5)));
    await S.go(S.hold([[wake, [1, 0]]], 900, 450)); // it stops
    await S.go(S.up(fish, null, 800));
    await S.go(S.wait(250));
    S.pose(fish, F.LOOK);
    await S.go(S.wait(1100)); // it looks out
    S.pose(fish, F.BLINK);
    await S.go(S.wait(220));
    S.pose(fish, F.LOOK);
    await S.go(S.wait(450));
    S.pose(fish, F.BLINK);
    await S.go(S.wait(220));
    S.pose(fish, F.SHY); // a little embarrassed
    for (let i = 0; i < 3; i++) {
      rise(S.run, S.floor, art.bubble, fish.x + S.d * (18 + 3 * (i % 2)), S.y - 8, { up: 22, ms: 1300, dx: S.d * (i % 2 ? 6 : -2) });
      await S.go(S.wait(380));
    }
    await S.go(S.wait(800));
    S.pose(fish, F.SWIM);
    await S.go(S.up(fish, null, 800, finPx)); // only the fin again
    await S.go(S.wait(350));
    if (!S.rare) {
      await S.go(cruise(S, fish, wake, beyond(S)));
      return;
    }
    // a second, bigger fin follows the first
    const fin = S.add(art.bigfin, "bigfin"), wake2 = S.add(art.ripple, "ripples");
    S.place(wake2, fin.x, S.y);
    const second = async () => {
      await S.wait(900);
      await cruise(S, fin, wake2, S.X(0.42));
    };
    await S.go(Promise.all([cruise(S, fish, wake, beyond(S)), second()]));
    await S.go(S.wait(700));
    const duck = S.add(art.duck, "duck");
    fin.el.parentNode.appendChild(fin.el); // the fin lies on the duck's back
    wake2.el.parentNode.appendChild(wake2.el);
    S.pose(duck, 0, S.d);
    S.place(duck, fin.x + S.d * (art.duck.w / 2 - 2 - STRAP * 2), S.y + duck.h);
    fin.y = S.y - LIFT;
    await S.go(Promise.all([
      S.up(duck, null, 800),
      S.move(fin.el, [S.at(fin, fin.x, S.y), S.at(fin, fin.x, fin.y)], 450, "ease-out", 350),
    ]));
    await S.go(S.wait(1000));
    S.pose(duck, 1); // it glances at the viewer
    await S.go(S.wait(1200));
    S.pose(duck, 0);
    await S.go(S.wait(450));
    fin.y = S.y;
    await S.go(Promise.all([
      S.down(duck, 800),
      S.move(fin.el, [S.at(fin, fin.x, S.y - LIFT), S.at(fin, fin.x, S.y)], 450, "ease-in"),
    ]));
    await S.go(S.wait(300));
    await S.go(cruise(S, fin, wake2, beyond(S)));
  });
}

defineSeason({
  id: "the-fin",
  name: "The fin",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "afternoon", band: "mild" },
    actor: { name: "the goldfish", select: '[data-sf-actor="goldfish"]' },
  },
  internals: { WHEN, FISH, F, FIN_ROWS, BIG_FIN, DUCKS, RIPPLE, ART, sprites },
});
