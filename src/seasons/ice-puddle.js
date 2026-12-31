// ice-puddle: everyday show, on a freezing dry day with no holiday: a sparrow slides across a frozen puddle flat on its front, a child does it beautifully and cannot stop

// ---- the sparrow: 18 × 14, facing right, feet on the bottom row
const SPAR_PAL = { ...PAL, R: "#8f3b1f", B: "#b07a45", A: "#6b4425", c: "#ece0c8", Y: "#e8a02c", L: "#c56f42" };
const tallS = (f) => padTo([...blank(18, 14 - f.length), ...f], 18); // rows may leave out the clear pixels on the right
const BIRD = tallS([
  "..........RRRR",
  ".........RRRRRR",
  ".........Rwwwkw",
  "AA.......wwwwwwYY",
  ".AA...BBBBwwkkkY",
  "..AABBBBABBBkkc",
  "...ABBABBABBcccc",
  "....AAABBBBccccc",
  ".....BAAAAcccc",
  ".......L...L",
  "......LL..LL",
]);
const body = BIRD.slice(3, 12); // head to belly, without the legs
const HOP = tallS([...body, "......LLL.LLL", "", ""]);
const SPLAY = tallS([ // tipped back, both feet flying out in front
  ".....RRRR",
  "....RRRRRR",
  "....Rwwwnk",
  "....wwwwwwYY",
  "AA..BBwwkkkY",
  "AABBBABBkkcc....LL",
  ".ABBABBABccccLLLLL",
  "..AAABBBcccccLL",
  "...BAAAccccLLL..LL",
  "............LLLLL",
  "",
  "",
]);
const SIT = tallS([ // flat on the ice, the feet stuck out ahead
  "........RRRR",
  ".......RRRRRR",
  ".......Rwwwkw",
  ".......wwwwwwYY",
  "AA..BBBBwwkkkY",
  ".AABBBABBBkkc...L",
  "..ABBABBABcccc..LL",
  "...AAABBBcccccLLL",
  "....BAAAAccccLLLL",
]);
const HUFF = tallS([ // puffed up, the beak in the air, the eyes shut
  "...............YY",
  "..........RRRRYY",
  ".........RRRRRY",
  "AA.......Rwkkww",
  "AAA......wwwwwk",
  ".AAA.BBBBBwwkkk",
  "..ABBBBBABBBkkcc",
  "..BBABBABBABccccc",
  "...AAABBBBBcccccc",
  "....BAAAAAccccc",
  "......BAAcccc",
  ".......L...L",
  "......LL..LL",
]);
const PEER = tallS([ // leaning right over, the beak down at the ice
  "AA",
  ".AA",
  "..AA..BBBB",
  "...ABBBBABBRRRR",
  "...BBABBABRRRRRR",
  "....AAABBBRwwwkw",
  ".....BAAABwwwwwwY",
  "......BAAcccwkkkYY",
  ".......L..Lcccc.YY",
  "......LL.LL",
]);
const ahead = body.map((r) => ".." + r.slice(0, 16));
const RUN = tallS([...ahead, "......L......L", ".....LL.......LL"]);
const RUN2 = tallS([...ahead, "..........LL", ".........LL.LL"]);
const GLIDE = tallS([ // upright, both wings straight out like the child's arms, the feet apart
  "......RRRRR",
  ".....RRRRRRR",
  ".....Rwwwwkw",
  ".....wwwwwwwYY",
  "......wwkkkkY",
  "AABBBBBkkkkBBBBBAA",
  ".AAABBBcckccBBBAAA",
  "...AABccccccBAAA",
  ".....BcccccccB",
  "......cccccccc",
  ".....LL.....LL",
  "....LLL.....LLL",
]);
const FLAP = stamp(HOP, [
  "AA..........AA",
  "AAA........AAA",
  ".AAA......AAA",
  "..AAA....AAA",
], 3, 2);
const TIP = stamp(tallS([...body, ".......L...L", "......LL..LLL"]), ["AAA", ".AA"], 2, 9);
const TIP2 = stamp(tallS([...body, ".......L....LL", "......LL"]), ["AAA", ".AA"], 2, 8);
const SPARROW = [BIRD, HOP, SPLAY, SIT, HUFF, PEER, RUN, RUN2, GLIDE, FLAP, TIP, TIP2];
const S_ = { STAND: 0, HOP: 1, SPLAY: 2, SIT: 3, HUFF: 4, PEER: 5, RUN: 6, GLIDE: 8, FLAP: 9, TIP: 10 };

// ---- the child: 20 × 14, facing right
const KID_PAL = { ...PAL, U: "#4a7ccc", V: "#2f569a", H: "#7a4a22" };
const HEAD = [
  ".........nn",
  "........rrrr",
  ".......rrrrrr",
  ".......dddddd",
  ".......HHssss",
  ".......Hssksk",
  "........sssss",
];
const kid = (rest, head = HEAD) => padTo([...head, ...rest], 20);
const COAT = [
  ".......rrrrrr",
  "......rdUUUUU",
  ".......VUUUdd",
  ".......VUrrrr",
];
const KID_STAND = kid([...COAT, "........aa.aa", "........aa.aa", "........kkk.kkk"]);
const KID_A = kid([...COAT, ".......aa...aa", "......aa.....aa", ".....kkk.....kkk"]);
const KID_B = kid([...COAT, "........aaaa", ".........aa", ".....kkkaa.kkk"]);
const KID_LOOK = padTo([ // bent forward, peering down
  ...blank(20, 2),
  "..........nn",
  "..........rrrr",
  ".........rrrrrr",
  "........rrrrrrd",
  "........HHHssdd",
  "........Hsssssk",
  "......rrrrrssss",
  ".....UUUUUUrr",
  ".....VUUUUUUrr",
  "......aa.aa",
  "......aa.aa",
  "......kkk.kkk",
], 20);
const lean = (rows) => rows.map((r, i) => (i < 7 ? "." + r.slice(0, 19) : r));
const KID_RUN = lean(kid([
  "......rrrrrrr",
  "..rrrrUUUUUUUrr",
  "..rr..VUUUUU..rr",
  ".......VUUUU",
  "......aa...aaa",
  "....aaa......aa",
  "...kk........kkk",
]));
const KID_RUN2 = lean(kid([
  "......rrrrrrr",
  ".....rUUUUUUU",
  "......rrUUUrr",
  ".......VUUUU",
  "........aaaaa",
  ".....kkaaa..a",
  "............kkk",
]));
const WIDE = [ // arms straight out, one foot ahead of the other, the scarf streaming
  "..ddrrrrrrrrr",
  "rrUUUUUUUUUUUUUUUUrr",
  "rr....VUUUUU......rr",
  ".......VUUUU",
  "......aa....aa",
  ".....aa......aa",
  "....kkk......kkk",
];
const KID_SLIDE = kid(WIDE);
const KID_OH = kid([ // the arms thrown up, the mouth open
  "rrUUdrrrrrrrr...UUrr",
  "..UUUUUUUUUUUUUUUU",
  ".......VUUUU",
  ...WIDE.slice(3),
], fr(HEAD, { 4: ".......Hsksks", 5: ".......Hsssss", 6: "rr......sskss.....rr" }));
const OUT = fr(COAT, { 1: "....rrUUUUUUUUrr" });
const KID_TIP = kid([...OUT, "........aa.aa", "........aa.kkk", "........kkk"]);
const KID_TIP2 = kid([...OUT, "........aa.aa", "........kkk.aa", "............kkk"]);
const KID = [KID_STAND, KID_A, KID_STAND, KID_B, KID_LOOK, KID_RUN, KID_RUN2, KID_SLIDE, KID_OH, KID_TIP, KID_TIP2];
const K_ = { STAND: 0, LOOK: 4, RUN: 5, SLIDE: 7, OH: 8, TIP: 9 };

// ---- the penguin on its belly: 22 × 11, facing right
const PEN_PAL = { ...PAL, p: "#2e3a63", Y: "#f29a1f" };
const tallP = (f) => padTo([...blank(22, 11 - f.length), ...f], 22);
const PEN_LOW = tallP([
  "..............pppp",
  ".............pppppp",
  "......pppppppppwkpYY",
  "...pppppppppppppwwYYY",
  "..ppppppppppppwwww",
  "YYppppppppppppwwwww",
  "YY.wwwwppppwwwwwwww",
  "....wwwwwwwwwwwwww",
]);
const PEN_UP = tallP([
  "................pppp",
  "...............ppwkpYY",
  "...............pppwwYY",
  "..............pppwww",
  ".............ppppwww",
  "......pppppppppppwww",
  "...ppppppppppppwwww",
  "..pppppppppppwwwww",
  "YYpppppppppppwwwww",
  "YY.wwwwppppwwwwwww",
  "....wwwwwwwwwwwww",
]);
const PEN_DIP = tallP([
  "......pppppppp",
  "...pppppppppppppp",
  "..ppppppppppppppppp",
  "YYpppppppppppppppwkp",
  "YY.wwwwppppwwwwwwpppYY",
  "....wwwwwwwwwwwwww..YY",
]);
const PENGUIN = [PEN_LOW, PEN_UP, PEN_DIP];
const P_ = { LOW: 0, UP: 1, DIP: 2 };

// ---- the ice: a long flat sheet with a still white gleam
const ICE_W = 76;
const ICE_PAL = { ...PAL, m: "#6fa8d6", i: "#b2dbf8" };
const ICE = [(() => {
  const g = grid(ICE_W, 4), [, H] = pen(g);
  H(3, ICE_W - 4, 0, "m");
  H(1, ICE_W - 2, 1, "m");
  H(3, ICE_W - 4, 1, "i");
  H(0, ICE_W - 1, 2, "m");
  H(2, ICE_W - 3, 2, "i");
  H(2, ICE_W - 3, 3, "m");
  for (const [x, n] of [[10, 9], [46, 5], [62, 3]]) { H(x + 2, x + 1 + n, 1, "n"); H(x, x + n - 3, 2, "n"); }
  return out(g);
})()];
const ART = {
  sparrow: { frames: SPARROW, pal: SPAR_PAL },
  child: { frames: KID, pal: KID_PAL },
  penguin: { frames: PENGUIN, pal: PEN_PAL },
  ice: { frames: ICE, pal: ICE_PAL, ring: false },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy", "cloudy", "fog"], band: ["freezing"], phase: ["dawn", "morning", "afternoon", "dusk"] };
const GO = 0.11; // px a ms on the ice

// The weather goes: they walk off in tiny careful steps, and the ice fades.
async function careful(S, ice) {
  const fade = (el, ms = 2400) => S.move(el, [{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], ms);
  const all = S.actors.filter((a) => (a.x - S.leg.x0) * (a.x - S.leg.x1) < 0).map((a) => {
    if (!a.tip) return fade(a.el, 900);
    a.carry = a.tip; a.cycle = 800;
    S.pose(a, -1, S.d);
    return Promise.all([S.slide(a, a.x + S.d * 55, 2400), fade(a.el)]);
  });
  await $(Promise.all([...all, fade(ice)]));
}

function play(run) {
  let ice = null;
  return skit(run, { w: 300, h: 30, speed: 80, leave: (S) => careful(S, ice) }, async (S) => {
    const d = S.d, mid = S.X(0.5), A = mid - d * ICE_W, B = mid + d * ICE_W, sp = sprites();
    // a slides to x at one speed; a runs up to x
    const glide = (a, x, v = GO, ease) => S.slide(a, x, Math.abs(x - a.x) / v, ease);
    const runUp = async (a, frame, cycle, x) => { a.carry = frame; a.cycle = cycle; S.pose(a, -1); await S.go(glide(a, x, GO, "ease-in")); a.carry = 0; };
    ice = frameEl(sp.ice, 0, mid - ICE_W, S.y - sp.ice.h + 2);
    ice.dataset[S.leg.c ? "sfTied" : "sfFixed"] = "";
    ice.dataset.sfIce = "";
    ice.style.pointerEvents = "none";
    S.floor.appendChild(ice);
    await S.go(S.move(ice, [{ opacity: 0 }, { opacity: 1 }], 500));
    const s = S.add(sp.sparrow, "sparrow", { n: 2, cycle: 300 });
    s.tip = S_.TIP;
    const wait = (ms) => S.go(S.wait(ms));
    const show = (a, f, ms, e) => { S.pose(a, f, e); return wait(ms); };
    const hop = async (x, lift, ms) => { await S.go(S.jump(s, x, S.y, lift, S_.HOP, ms)); S.pose(s, S_.STAND); };
    for (let left; (left = d * (A - s.x) - 16) > 1;) {
      await hop(s.x + d * Math.min(34, left), 8, 250);
      await wait(80);
    }
    await show(s, S_.PEER, 700);
    await hop(A + d * 16, 10, 300); // on to the ice
    await wait(400);
    S.pose(s, S_.SPLAY); // the feet fly out
    S.mark(s, "bang", { ms: 900 });
    await S.go(Promise.all([S.slide(s, s.x + d * 12, 620), S.move(s.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-14px)", offset: 0.5 }, { transform: "translateY(0)" }], 620)]));
    S.land(s);
    S.pose(s, S_.SIT);
    await S.go(S.slide(s, B + d * 22, 1800, "cubic-bezier(.3,.4,.5,1)")); // and away, flat
    await wait(600);
    await S.go(S.hold([[s, [S_.HUFF, S_.HUFF, S_.STAND, S_.HUFF, S_.HUFF, S_.HUFF]]], 1250, 250)); // well!

    // a hops over what comes by in ms; no S.go in here, so that the hop ends when the weather goes
    const over = async (a, ms, lift, frame) => {
      await $(S.wait(Math.max(0, ms - 425)));
      await $(S.jump(a, a.x, S.y, lift, frame, 850));
      S.pose(a, 0);
    };
    const k = S.add(sp.child, "child", { n: 4, cycle: 520 });
    k.tip = K_.TIP;
    await S.go(S.come(k, 0.5 - (ICE_W + 22) / S.wide));
    S.pose(s, S_.STAND, -d);
    await show(k, K_.LOOK, 1000);

    if (S.rare) { // a penguin comes through on its belly, and nods to both
      const p = S.add(sp.penguin, "penguin", { n: 1 }), v = 0.14;
      S.pose(k, K_.STAND);
      S.pose(p, P_.LOW);
      const from = p.x; // glide moves p.x at once
      await S.go(Promise.all([glide(p, mid, v), over(k, Math.abs(k.x - from) / v, 36, K_.OH)]));
      for (const e of [d, -d]) {
        await show(p, P_.UP, 450, e);
        await show(p, P_.DIP, 450, e);
        await show(p, P_.UP, 350, e);
      }
      S.pose(p, P_.LOW, d);
      await S.go(Promise.all([glide(p, S.X(1) + d * 30, v), over(s, Math.abs(s.x - mid) / v, 36, S_.FLAP)]));
      await show(k, K_.LOOK, 600);
    }

    await S.go(S.walk(k, S.leg, A - d * Math.min(76, d * (A - S.X(0)) - 16), 70)); // back for a run-up
    await show(k, K_.STAND, 350, d);
    await show(k, K_.RUN, 450);
    await runUp(k, K_.RUN, 360, A);
    S.pose(k, K_.SLIDE); // beautifully
    await S.go(Promise.all([
      glide(k, S.X(1) + d * 28),
      (async () => { // past the end of the ice it goes on
        await $(S.wait((2 * ICE_W) / GO));
        S.pose(k, K_.OH);
        skitMark({ run, floor: k.el }, { x: k.w / 2, y: k.h - 2, h: k.h, d }, "bang", { ms: 2000 }); // goes along with it
      })(),
      over(s, Math.abs(s.x - A) / GO, 46, S_.FLAP), // the sparrow is in the way
    ]));

    S.pose(s, S_.STAND, d); // it looks after the child
    S.mark(s, "ask");
    await wait(900);
    await show(s, S_.PEER, 900, -d); // then at the ice
    await S.go(S.walk(s, S.leg, B + d * Math.min(66, d * (S.X(1) - B) - 16), 60));
    await show(s, S_.PEER, 500, -d);
    await runUp(s, S_.RUN, 240, B);
    S.pose(s, S_.GLIDE);
    await S.go(S.slide(s, A - d * 24, 2400, "cubic-bezier(.3,.45,.6,1)")); // and it stops, unlike the child
    await wait(500);
    S.mark(s, "note");
    await show(s, S_.STAND, 1100);
    await S.go(S.off(s, -d, 60));
    await S.go(S.move(ice, [{ opacity: 1 }, { opacity: 0 }], 600));
  });
}

defineSeason({
  id: "ice-puddle",
  name: "The frozen puddle",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "freezing" },
    actor: { name: "the sparrow", select: '[data-sf-actor="sparrow"]' },
  },
  internals: { WHEN, SPARROW, KID, PENGUIN, ICE, S_, K_, P_, ART, sprites },
});
