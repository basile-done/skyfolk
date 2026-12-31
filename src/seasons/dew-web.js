// dew-web: everyday show, at dawn or in the morning, not too warm and not wet or windy: a spider hangs the last drop of dew on its web, a beetle walks straight through, lifts its hat, and the spider darns the hole
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- the web and its two grass stalks: one grid of 29 × 22, the spider's side on the right
const WW = 29, WH = 22, CX = 14, CY = 10;
const WEB_PAL = { ...PAL, t: "#8796b4", v: "#3fb4ec", h: "#f08a2c", i: "#e0503c" }; // threads, dew, the patch
const STALK_PAL = { ...PAL, g: "#5fa83a", d: "#3f7d22", y: "#d9b84a" };
const BLADE = ["y...", "yy..", "yy..", ".y..", ".g..", ".gd.", "..g.", "..gd", "..g.", "d.g.", ".dg.", ".dgd", "..gd", "..g.", "d.g.", ".dg.", ".dg.", "..g.", "..g.", ".gg.", ".ggd", "dggd"];
const STALKS = [stamp(stamp(blank(WW, WH), BLADE, 0, 0), mirror(BLADE), WW - 4, 0)];

// ---- the beetle, 17 × 14, facing right; its hat is on its head, or lifted
const BUG_PAL = { ...PAL, c: "#2f9e86", h: "#8fe6c8", d: "#1d6a5a", p: "#6d6390", f: "#4b4466", t: "#c9772e", y: "#f4d35e" };
const BUG = [ // standing, the hat on
  ".................",
  "...........ttt...",
  "...........yyy...",
  "..........ttttt..",
  "....ccccc..pppp..",
  "..cchhhccc.ppnkp.",
  ".cchhcccccdpppppp",
  "cchcccccccdpppp..",
  "cccccccccccdppp..",
  "cccccccccccd.....",
  ".ddddddddddd.....",
  "..dddddddddd.....",
  "...f....f....f...",
  "..ff...ff...ff...",
];
const BUG_STEP = fr(BUG, { 12: "....f..f....f....", 13: "....ff.ff....ff.." });
const wide = (f) => padTo(f.map((r) => "..." + r), 23);
const BUG_HAT = fr(wide(BUG), { // the hat held out at arm's length, the bare head bowed
  0: "...................ttt.", 1: "...................yyy.", 2: "..................ttttt", 3: "....................f..", 4: ".......ccccc........f..",
  5: ".....cchhhccc..pp..ff..", 6: "....cchhcccccdpppp.f...", 7: "...cchcccccccdppnkpf...", 8: "...cccccccccccdppppf...", 9: "...cccccccccccdppp.....",
});
const BEETLE = [wide(BUG), wide(BUG_STEP), BUG_HAT];
const B = { STAND: 0, STEP: 1, HAT: 2 };

// ---- the web: half done, its rings spun, with dew, all but one drop, the last one hung
const line = (g, x0, y0, x1, y1, ch) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= n; i++) px(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
};
const corner = (k, q) => [Math.round(CX + Math.cos((q * Math.PI) / 4) * 11 * k), Math.round(CY + Math.sin((q * Math.PI) / 4) * 10 * k)];
const ring = (g, k) => { for (let q = 0; q < 8; q++) line(g, ...corner(k, q), ...corner(k, q + 1), "t"); };
const DEW = [[0.55, 5], [1, 4], [1, 7], [0.55, 0], [1, 6], [1, 3], [1, 1]];
function web(rings, dew) {
  const g = grid(WW, WH);
  for (let q = 0; q < 8; q++) line(g, CX, CY, ...corner(1, q), "t");
  line(g, 2, 3, ...corner(1, 5), "t"); line(g, 2, 15, ...corner(1, 3), "t"); // tied to the stalks
  line(g, 26, 3, ...corner(1, 7), "t"); line(g, 26, 15, ...corner(1, 1), "t");
  for (const k of [1, 0.55].slice(0, rings)) ring(g, k);
  for (const [k, q] of dew) {
    const [x, y] = corner(k, q);
    for (const [dx, dy, ch] of [[0, 0, "n"], [1, 0, "v"], [0, 1, "v"], [1, 1, "v"]]) px(g, x + dx, y + dy, ch);
  }
  return out(g);
}
// The hole is the beetle itself, hat, legs and all; the patch fills it in
// criss-cross stitches, from the bottom up (part: how much of it).
const HX = 6, HY = 6;
const inBug = (x, y) => ((BUG[y - HY] || "")[x - HX] || ".") !== ".";
const beside = (x, y, bug) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => inBug(x + dx, y + dy) === bug);
function holed(part) {
  const g = web(2, DEW).map((r) => r.split(""));
  for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) {
    if (inBug(x, y)) {
      const done = y >= HY + 14 - Math.round(14 * part);
      g[y][x] = !done ? "." : beside(x, y, false) ? "i" : (x + y) % 3 && (x - y + 30) % 3 ? "." : "h";
    } else if (beside(x, y, true)) g[y][x] = "t";
  }
  return out(g);
}
// rolled up from the far side towards the spider: what is left, and the roll at its edge
const rolled = (cut) => holed(1).map((r, y) => r.split("").map((c, x) => (x >= cut + 3 ? c : x >= cut && y > 3 && y < 19 ? ((x + y) % 3 ? "t" : "n") : ".")).join(""));
const WEB = [web(0, []), web(1, []), web(2, []), web(2, DEW.slice(0, -1)), web(2, DEW), holed(0), holed(0.35), holed(0.65), holed(1), rolled(12), rolled(20)];
const W = { SPOKES: 0, RING: 1, RINGS: 2, DEW: 3, FULL: 4, HOLE: 5, ROLL: 9 };

// ---- the spider, 17 × 12: round, big eyes, a smile, little red shoes
const SPI_PAL = { ...PAL, p: "#9a6fc4", f: "#6b4a92", t: "#a9bad6", v: "#3fb4ec", h: "#f08a2c" };
const SPI = [ // standing: the legs bent high on both sides
  ".................",
  ".......ppp.......",
  ".ff..ppppppp..ff.",
  "f..f.ppppppp.f..f",
  "f...ppnnpnnpp...f",
  "f.ffppnkpnkppff.f",
  "..f.ppppppppp.f..",
  ".f.fppkpppkppf.f.",
  ".f.f.ppkkkpp.f.f.",
  "f..f..ppppp..f..f",
  "f..f.........f..f",
  "rr.rr.......rr.rr",
];
const SPI_STEP = fr(SPI, { 9: ".f..f.ppppp.f..f.", 10: ".f..f.......f..f.", 11: ".rr.rr.....rr.rr." });
const SPI_HANG = fr(SPI, { // one leg up, a drop of dew in it
  0: "..............nv.", 1: ".......ppp....vv.", 2: ".ff..ppppppp..f..", 3: "f..f.ppppppp..f..", 4: "f...ppnnpnnpp.f..", 5: "f.ffppnkpnkppf...",
});
const SPI_GLAD = fr(SPI, { // two legs clasped under its chin, eyes shut with joy
  4: "f...pppppppp....f", 5: "f.ffppkkpkkppff.f", 7: ".f.fpkpppppkpf.f.", 8: ".f.f.pkkkkkp.f.f.", 9: "f..f..ffnff..f..f",
});
const SPI_SIGH = [ // sunk low, the lids half down, the knees out
  ".................", ".................", ".................", ".................",
  ".......ppp.......",
  ".....ppppppp.....",
  ".....ppppppp.....",
  ".ff.ppkkpkkpp.ff.",
  "f..fppnkpnkppf..f",
  "f...ppppppppp...f",
  "f...ppkkkkkpp...f",
  "rr.rr.......rr.rr",
];
const SPI_SEW = fr(SPI, { // the needle high, the thread from its eye
  0: "...............nn", 1: ".......ppp....nh.", 2: ".ff..ppppppp.n.h.", 3: "f..f.ppppppp.f..h", 4: "f...ppnnpnnppf..h", 5: "f.ffppnkpnkppf.h.",
});
const SPI_SEW2 = fr(SPI, { // and pulled through, low
  4: "f...ppnnpnnpp...h", 5: "f.ffppnkpnkpp..h.", 6: "..f.ppppppppffh..", 7: ".f.fppkpppkpp.nn.", 8: ".f.f.ppkkkpp...nn",
});
const ROLL = [".ttvtt.", "tnnnnnt", "tttvttt", ".ttttt."];
const SPI_CARRY = stamp(SPI, ROLL, 10, 6), SPI_CARRY2 = stamp(SPI_STEP, ROLL, 10, 6);
const SPI_NOD = SPI.map((r, y) => (y > 10 ? r : r.slice(0, 4) + (SPI[y - 2] || SPI[0]).slice(4, 13) + r.slice(13))); // the face lower, the legs still
const SPI_OH = fr(SPI, { 2: ".ff..pnnpnnp..ff.", 3: "f..f.pnnpnnp.f..f", 4: "f...ppnkpnkpp...f", 5: "f.ffppnnpnnppff.f", 7: ".f.fpppkkkpppf.f." });
const SPIDER = [SPI, SPI_STEP, SPI_HANG, SPI_GLAD, SPI_SIGH, SPI_SEW, SPI_SEW2, SPI_CARRY, SPI_CARRY2, SPI_NOD, SPI_OH];
const P = { STAND: 0, STEP: 1, HANG: 2, GLAD: 3, SIGH: 4, SEW: 5, SEW2: 6, CARRY: 7, CARRY2: 8, NOD: 9, OH: 10 };

const ART = {
  stalks: { frames: STALKS, pal: STALK_PAL },
  web: { frames: WEB, pal: WEB_PAL, ring: false },
  spider: { frames: SPIDER, pal: SPI_PAL },
  beetle: { frames: BEETLE, pal: BUG_PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy", "fog"], band: ["cold", "cool", "mild"], phase: ["dawn", "morning"] };

// The spider goes to the web, rolls it up under its arm and carries it off;
// the stalks sink. c.f: the next frame of the rolling, 0: nothing to roll (yet, or any more).
// quick: the weather went, so it is short and all fade.
async function goHome(S, c, quick) {
  const { a, web: w, stalks } = c, d = S.d, x = c.mid + d * 34, wait = (p) => (quick ? $(p) : S.go(p));
  if (quick) await wait(S.fade(c.bug, 1, 0, 400)); // the beetle first, so the spider has room
  if (a.x !== x) await wait(quick ? S.jump(a, x, S.y, 14, P.STAND, 350) : S.walk(a, S.leg, x, 80));
  S.pose(a, P.STAND, -d);
  for (; c.f < W.ROLL + 2; c.f++) { S.pose(w, c.f, d); await wait(S.wait(quick ? 180 : 420)); }
  c.f = 0;
  w.el.style.opacity = 0;
  S.pose(a, P.CARRY, d);
  await wait(S.wait(quick ? 150 : 600));
  S.cycle(a, P.CARRY, 2, 340, d);
  const to = quick ? x + d * 40 : S.leg.x1 + d * 30, ms = quick ? 800 : (Math.abs(to - x) / 90) * 1000;
  await wait(Promise.all([
    S.slide(a, to, ms),
    S.down(stalks, quick ? 800 : 1100),
    ...(quick ? [S.fade(a, 1, 0, 800), S.fade(stalks, 1, 0, 800)] : []),
  ]));
}

function play(run) {
  let c = null;
  return skit(run, { w: 190, h: 50, max: 300, speed: 60, leave: (S) => c && c.f && goHome(S, c, true) }, async (S) => {
    const s = sprites(), d = S.d, mid = S.X(0.5), at = (u) => mid + d * u;
    const stalks = S.add(s.stalks, "stalks"), w = S.add(s.web, "web"), a = S.add(s.spider, "spider", { n: 2, cycle: 300 }), bug = S.add(s.beetle, "beetle", { n: 2, cycle: 320 });
    S.place(stalks, mid, S.y, d); S.place(w, mid, S.y - 2, d);
    stalks.el.style.opacity = w.el.style.opacity = 0;
    S.pose(w, W.SPOKES, d);
    c = { a, web: w, stalks, bug, mid, f: 0 };
    const show = (who, f, e, ms) => { S.pose(who, f, e); return S.go(S.wait(ms)); };
    S.place(a, S.leg.x1 + d * 20, S.y, -d);
    await S.go(Promise.all([S.fade(stalks, 0, 1, 500), S.fade(w, 0, 1, 700)]));
    const coming = S.walk(a, S.leg, at(31), 90);
    for (const f of [W.RING, W.RINGS, W.DEW]) { await S.go(S.wait(350)); S.pose(w, f, d); } // line by line
    await S.go(coming);
    await show(a, P.HANG, -d, 900); // the last drop
    S.pose(w, W.FULL, d);
    c.f = W.ROLL + 1; // without its patch it is rolled in one go
    await show(a, P.STAND, -d, 300);
    S.pose(a, -1, -d);
    await S.go(S.slide(a, at(88), 750)); // a few steps back
    await show(a, P.GLAD, -d, 700);
    // the beetle, its mind elsewhere
    await S.go(S.walk(bug, S.leg, at(-4), 80));
    S.pose(w, W.HOLE, d);
    await S.go(S.walk(bug, S.leg, at(46), 70));
    await show(a, P.STAND, -d, 400);
    await show(bug, B.STAND, -d, 900); // the hole
    await show(bug, B.STAND, d, 500); // the spider
    await show(bug, B.HAT, d, 1100);
    await show(a, P.SIGH, -d, 1000);
    S.pose(bug, B.STAND, d);
    await S.go(S.jump(a, at(10), S.y - 6, 44, P.STAND, 650)); // over the beetle, onto the web
    for (let k = 0; k < 3; k++) { // darning
      const [u, up] = [[10, 4], [8, 16], [0, 26]][k];
      await S.go(S.move(a.el, [S.at(a, a.x, a.y), S.at(a, at(u), S.y - up)], 200));
      S.place(a, at(u), S.y - up, -d);
      await S.go(S.hold([[a, [P.SEW, P.SEW2], -d]], 640, 160));
      S.pose(w, W.HOLE + k + 1, d);
    }
    c.f = W.ROLL;
    await show(a, P.STAND, -d, 300);
    await S.go(S.jump(a, at(88), S.y, 30, P.STAND, 600));
    await show(a, P.STAND, -d, 250);
    for (const f of [P.NOD, P.STAND, P.NOD, P.STAND]) await show(a, f, -d, 280); // a nod
    // carefully round the outside: up one stalk, over the top thread, down the other
    S.pose(bug, -1, -d);
    const up = [[46, 0, 0], [30, 17, 90], [30, 38, 90], [24, 44, 45], [10, 43, 0]]; // its feet, its turn
    for (const [way, ms] of [[up, 1300], [[up[4], [-10, 43, 0]], 500], [up.map(([u, y, r]) => [-u, y, -r]).reverse(), 1300]]) {
      const [u, y] = way[way.length - 1];
      await S.go(Promise.all([
        S.move(bug.el, way.map((p) => S.at(bug, at(p[0]), S.y - p[1])), ms),
        S.move(bug.el.sq, way.map((p) => ({ transform: `rotate(${p[2] * d}deg)` })), ms),
      ]));
      S.place(bug, at(u), S.y - y, -d);
    }
    S.pose(bug, B.STAND, -d);
    if (S.rare) { // this once it forgets, and stops just in time
      await S.go(S.walk(bug, S.leg, at(-92), 60));
      await S.go(S.wait(300));
      await S.go(S.walk(bug, S.leg, at(-48), 60));
      const rear = (from, to, ms) => S.move(bug.el.sq, [from, to].map((r) => ({ transform: `rotate(${-r * d}deg)` })), ms);
      S.mark(bug, "bang");
      S.pose(a, P.OH);
      await S.go(Promise.all([rear(0, 24, 220), S.slide(bug, at(-60), 260, "ease-out")])); // a jolt back, nose up
      await S.go(S.wait(900));
      S.pose(a, P.SIGH); // phew
      await S.go(rear(24, 0, 260));
      await S.go(S.wait(800));
      S.pose(a, P.STAND);
    }
    await S.go(Promise.all([S.off(bug, -d, 70), goHome(S, c, false)]));
  });
}

defineSeason({
  id: "dew-web",
  name: "The dewy web",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "dawn", band: "mild" },
    actor: { name: "the spider", select: '[data-sf-actor="spider"]' },
  },
  internals: { WHEN, SPIDER, BEETLE, WEB, STALKS, P, B, W, ART, sprites },
});
