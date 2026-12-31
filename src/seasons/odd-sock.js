// odd-sock: everyday show, on a cloudy or windy morning, afternoon or dusk with no holiday: a lost striped sock inches along like a caterpillar, meets a dotted one that does not match at all, and they leave together
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 22 × 14, a sock standing: the leg up with its cuff on top, the heel behind, the toe forward (right), the bottom row on the edge
// C c ribs of the cuff, L leg, R the leg round the eye, A foot, o O a hole (the plain one's), H heel, T toe, n k the eye
const ODD_CUFF = (x) => Array(3).fill(".".repeat(x) + "cCcCcCc" + ".".repeat(15 - x));
const ODD_FLAT = [
  ...ODD_CUFF(3),
  "....RRRRRR............",
  "....RRRnkR............",
  "....RRRnkR............",
  "....RRRRRR............",
  "....LLLLLL............",
  "...HLLLLLAA...........",
  "..HHHLLLAAoooAATTT....",
  "..HHHHLAAAoOoAATTTT...",
  "..HHHHAAAAoooAATTTTT..",
  "..HHHHAAAAAAAAATTTTT..",
  "...HHHAAAAAAAAATTTT...",
];
const ODD_MID = [ // the heel drawn up half way, the toe where it was
  ...ODD_CUFF(5),
  "......RRRRRR..........",
  "......RRRnkR..........",
  "......RRRnkR..........",
  "......RRRRRR..........",
  "......LLLLLLAA........",
  ".....HLLLLLAAAAA......",
  "....HHHLLLAoooAATTT...",
  "....HHHHLAAoOoAATTTT..",
  "....HHHHAAAoooAATTTT..",
  "....HHHHAA....ATTTTT..",
  ".....HHH.......TTTT...",
];
const ODD_HUMP = [ // the foot arched high, the heel close behind the toe
  ...ODD_CUFF(7),
  "........RRRRRR........",
  "........RRRnkRAA......",
  "........RRRnkRAAA.....",
  "........RRRRRRAoooA...",
  "........LLLLLAAoOoA...",
  "........LLLLAAAoooTT..",
  ".......HHLLAA..ATTTT..",
  ".......HHHLA...ATTTT..",
  ".......HHHHA...TTTTT..",
  ".......HHHH....TTTTT..",
  "........HHH....TTTT...",
];
const ODD_UP = fr(ODD_FLAT, { // the toe lifted, looking ahead
  5: "....RRRnkR......TTT...",
  6: "....RRRRRR.....TTTTT..",
  7: "....LLLLLL.....TTTTT..",
  8: "...HLLLLLAA...ATTTT...",
  9: "..HHHLLLAAoooAAATT....",
  10: "..HHHHLAAAoOoAAAA.....",
  11: "..HHHHAAAAoooAAA......",
  12: "..HHHHAAAAAAAA........",
  13: "...HHHAAAAAA..........",
});
const ODD_BACK = [ // the leg bent back, looking behind it
  ...ODD_CUFF(0),
  ".RRRRRR...............",
  ".RknRRR...............",
  ".RknRRR...............",
  "..RRRRRR..............",
  "...LLLLLL.............",
  ...ODD_FLAT.slice(8),
];
const ODD_LEAN = [ // bent forward, looking down at its own foot
  ".".repeat(22),
  ...ODD_CUFF(8),
  ".........RRRRRR.......",
  ".........RRRnnR.......",
  "........RRRRnkR.......",
  "......LLLLLLLL........",
  "...HLLLLLLLAA.........",
  ...ODD_FLAT.slice(9),
];
const ODD_CURL = [ // folding itself up
  ...Array(5).fill(".".repeat(22)),
  ".......LLLLL..........",
  ".....LLLLLLLcCc.......",
  "....LLLLLLLLCcCcTT....",
  "....LLLLLLLLcCcTTTT...",
  "...HLLLLLAAACcATTTT...",
  "..HHHLLAAAAAAAATTT....",
  "..HHHHAAAAAAAAAATT....",
  "..HHHHAAAoOoAAAAA.....",
  "...HHHAAAoooAAAA......",
];
const ODD_BALL = [ // rolled up: cuff turned over, toe tucked
  ...Array(5).fill(".".repeat(22)),
  ".........AAAA.........",
  ".......CcAAAAAA.......",
  "......CcCcAoooAA......",
  ".....CcCcCcoOoAAT.....",
  ".....ACcCcCcoooTT.....",
  ".....AAACcCcCATTT.....",
  "......AAACcCcCTT......",
  ".......HHAAACc........",
  "........HHHAA.........",
];
const ODD_SHAPES = [ODD_FLAT, ODD_MID, ODD_HUMP, ODD_UP, ODD_BACK, ODD_LEAN, ODD_CURL, ODD_BALL];
const ODD_F = { FLAT: 0, MID: 1, HUMP: 2, UP: 3, BACK: 4, LEAN: 5, CURL: 6, BALL: 7 };
// a sock's own pattern on the shapes: fn(ch, x, y) for the letters of leg, foot and hole
const oddSkin = (fn) => ODD_SHAPES.map((f) => f.map((row, y) => row.replace(/[RLAoO]/g, (c, x) => fn(c, x, y))));
const ODD_STRIPED = oddSkin((c, x, y) => (c === "R" || (c === "L" ? y % 6 > 2 || !(y % 6) : x % 4 > 1) ? "r" : "w")); // hoops down the leg and along the foot
const ODD_DOTTED = oddSkin((c, x, y) => (c !== "R" && x % 4 < 2 && (y + (x % 8 < 4 ? 0 : 2)) % 4 < 2 ? "y" : "e"));
const ODD_PLAIN = oddSkin((c) => ({ o: "k", O: "s" })[c] || "l"); // a bit of skin seen through the hole
const ODD_PAL = { ...PAL, C: "#2d5ea8", c: "#9ad0ff", H: "#2d5ea8", T: "#2d5ea8" };
const ODD_PAL2 = { ...PAL, C: "#8e4bb0", c: "#dfb0f0", H: "#8e4bb0", T: "#8e4bb0" };
const ODD_PAL3 = { ...PAL, l: "#b9b6b0", C: "#77736e", c: "#d8d5cf", H: "#77736e", T: "#77736e" };
const ART = { striped: { frames: ODD_STRIPED, pal: ODD_PAL }, dotted: { frames: ODD_DOTTED, pal: ODD_PAL2 }, plain: { frames: ODD_PLAIN, pal: ODD_PAL3 } };
const sprites = lazyArt(ART);
const ODD_CAST = { striped: { name: "striped" }, dotted: { name: "dotted" }, plain: { name: "plain" } };

const WHEN = { condition: ["partlycloudy", "cloudy", "windy", "windy-variant"], phase: ["morning", "afternoon", "dusk"] };
const ODD_STEP = 10; // px of one stretch: the 5 art pixels the heel draws up

// one stretch of every sock in list, in step: the heel draws up, then the toe goes forward
async function oddInch(S, list, n) {
  for (let i = 0; i < n; i++) {
    for (const a of list) S.pose(a, ODD_F.MID);
    await S.go(S.wait(80));
    for (const a of list) S.pose(a, ODD_F.HUMP);
    await S.go(S.wait(140));
    for (const a of list) { S.pose(a, ODD_F.MID); S.place(a, a.x + a.d * 6, a.y); }
    await S.go(S.wait(70));
    for (const a of list) { S.pose(a, ODD_F.FLAT); S.place(a, a.x + a.d * 4, a.y); }
    await S.go(S.wait(90));
  }
}

function play(run) {
  let socks = [];
  const leave = async (S) => { // each folds up into a ball, and all slide off the same way, so none rolls through another
    for (const a of socks) S.pose(a, ODD_F.CURL);
    await $(S.wait(350));
    for (const a of socks) S.pose(a, ODD_F.BALL);
    await $(S.wait(500));
    await $(Promise.all(socks.map((a) => S.slide(a, a.x + S.d * (S.wide + 60), 1600, "ease-in"))));
  };
  return skit(run, { w: 210, h: 28, max: 220, leave }, async (S) => {
    const d = S.d, mid = S.X(S.rare ? 0.36 : 0.5), far = d * 22; // toe to toe, 4 px apart; nearer the start when a third needs room
    const a = S.add(sprites().striped, ODD_CAST.striped.name);
    socks = [a];
    const na = Math.ceil((Math.abs(mid - far - a.x)) / ODD_STEP);
    S.place(a, mid - far - d * na * ODD_STEP, S.y, d);
    await oddInch(S, [a], na);
    await S.go(S.wait(500));
    S.pose(a, ODD_F.UP);
    await S.go(S.wait(700));
    S.pose(a, ODD_F.BACK);
    await S.go(S.wait(800));
    S.pose(a, ODD_F.UP);
    await S.go(S.wait(500));
    S.mark(a, "ask", { at: -8 });
    await S.go(S.wait(1100));
    S.pose(a, ODD_F.FLAT);
    const b = S.add(sprites().dotted, ODD_CAST.dotted.name);
    const nb = Math.ceil((Math.abs(S.X(1) - mid) + 2) / ODD_STEP);
    S.place(b, mid + far + d * nb * ODD_STEP, S.y, -d);
    S.pose(b, ODD_F.FLAT, -d);
    socks = [a, b];
    await oddInch(S, [b], nb);
    await S.go(S.wait(300));
    S.pose(a, ODD_F.UP);
    S.pose(b, ODD_F.UP);
    await S.go(S.wait(700)); // they look at each other
    for (const s of [a, b]) S.pose(s, ODD_F.LEAN);
    await S.go(S.wait(900)); // each at its own pattern
    for (const s of [a, b]) S.pose(s, ODD_F.UP);
    await S.go(S.wait(800)); // no match at all
    S.mark(a, "heart", { at: 22 });
    if (S.rare) { // this once a third, plain with a hole, waits further on
      const c = S.add(sprites().plain, ODD_CAST.plain.name);
      socks = [a, b, c];
      await S.go(S.up(c, 1 - 32 / S.wide, 700));
    }
    await S.go(S.wait(S.rare ? 500 : 1200));
    S.pose(a, ODD_F.FLAT);
    // the dotted one turns round
    S.run.fx(b.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(.1,1.15)" }, { transform: "scale(1,1)" }], { duration: 440 });
    await S.go(S.wait(220));
    S.pose(b, ODD_F.FLAT, d);
    await S.go(S.wait(600));
    if (S.rare) { // it looks back, they come up to it, and it goes with them
      const c = socks[2];
      S.pose(c, ODD_F.BACK);
      await S.go(S.wait(700));
      await oddInch(S, [a, b], Math.floor((Math.abs(c.x - b.x) - 44) / ODD_STEP));
      for (const s of [a, b]) S.pose(s, ODD_F.UP);
      await S.go(S.wait(1000));
      for (const s of socks) S.pose(s, ODD_F.FLAT);
      await S.go(S.wait(400));
    }
    await oddInch(S, socks, Math.ceil((Math.abs(S.X(1) - a.x) + 24) / ODD_STEP));
  });
}

defineSeason({
  id: "odd-sock",
  name: "The odd sock",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "afternoon", band: "mild" },
    actor: { name: "the striped sock", select: '[data-sf-actor="striped"]' },
  },
  internals: { WHEN, ODD_F, ART, sprites },
});
