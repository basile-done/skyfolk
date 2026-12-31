// paddling-pool: everyday show, on a warm or hot, sunny or partly cloudy morning or afternoon with no holiday: a child fills a tiny paddling pool with a watering can, and a big shaggy dog takes a run-up
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: facing right, feet on the bottom row
const PPOOL_PAL = { ...PAL, e: "#3faa5a", z: "#22703a", f: "#ff8a1e", q: "#ff7088" }; // e, z: the can; f: the bill; q: the tongue

// the pool, 24 × 8, in two sheets so that who sits in it is between them: the back (rim and inside, by water level) and the front
const poolBack = (a, b) => ["....yyyyyyyyyyyyyyyy....", `..yy${a}yy..`, `yy${b}yy`, "yyuuuuuuuuuuuuuuuuuuuuyy", ...blank(24, 4)];
const BACKS = [["u", "u"], ["u", "v"], ["v", "v"]].map(([a, b]) => poolBack(a.repeat(16), `uu${b.repeat(16)}uu`));
BACKS[2] = stamp(BACKS[2], ["nn", "......nn"], 9, 1);
const FRONTS = [[...blank(24, 4), "y".repeat(24), "u".repeat(24), "uuvvuuuuuuvvuuuuuuvvuuuu", ".uuuuuuuuuuuuuuuuuuuuuu."]];

// the watering can, 9 × 6: upright, and tipped to pour
const PCAN = ["..zzz....", ".z...z..z", ".eeeee.ez", ".eeeeee..", ".eeeee...", ".eeeee..."];
const TIPPED = ["..zzz....", ".z..eee..", ".zeeeeee.", "..eeee.ez", "...ee...z"];

// the child, 20 × 14: a straw sun hat with a red band, a bathing suit striped from the shoulders to the knees
const kid = (...rows) => Array.from({ length: 14 }, (_, i) => (rows[i] || "").padEnd(20, "."));
const redo = (f, o) => f.map((r, i) => (o[i] || r).padEnd(20, "."));
const HEAD = ["........yyyy", "........rrrr", "......yyyyyyyy", "........sssk", "........ssss"];
const SUIT = ["........rrrr", ".......snnnns", ".......srrrrs", ".......snnnns", "........rrrr", "........nn.nn"];
const LEGS = ["........ss.ss", "........ss.ss", "........sss.sss"];
const STOOD = kid(...HEAD, ...SUIT, ...LEGS);
const STRIDE = redo(STOOD, { 11: ".......ss...ss", 12: "......ss.....ss", 13: "......sss....sss" });
const laden = (f) => stamp(redo(f, { 6: "........nnnnss", 7: "........rrrr.ss", 8: "........nnnn" }), PCAN, 11, 7);
const pouring = (water) => stamp(stamp(redo(STOOD, { 5: "........rrrrss", 6: ".......snnnns", 7: ".......srrrr", 8: ".......snnnn" }), TIPPED, 11, 2), water, 18, 7);
const TOE = redo(STOOD, { 7: ".......srrrrnnnssss", 8: ".......snnnnnnn..ss", 9: "........rrrr", 10: "........nn", 11: "........ss", 12: "........ss", 13: "........sss" });
const NOD = kid("", ...HEAD, ...SUIT.slice(1), ...LEGS);
const SIT = kid("", ...HEAD, "........rrrr", ".......nnnnnn", "....sssrrrrrrsss", "........nnnn"); // the rest is behind the pool's front
const DRIP = stamp(kid("", "", "", ...HEAD, ".......rrrr", ".......nnnns", ".......rrrr.s", ".......nnnn..s", ".......rrrrrnnss.s", ".......nnnnnnnsssss"), ["..........v", "v", "..........v", "", "v"], 5, 5);
const CHILD = [STOOD, STRIDE, laden(STOOD), laden(STRIDE), pouring(["vv", "nv", "vv"]), pouring(["vn", "vv", "vn"]), TOE, NOD, SIT, DRIP];
const F = { STAND: 0, CAN: 2, POUR: 4, POUR2: 5, TOE: 6, NOD: 7, SIT: 8, DRIP: 9 };

// the dog, 24 × 14: long hair in tufts, a hanging ear, a big black nose, a plume of a tail; the head high, to be seen over the pool's rim
const DTOP = ["...............bbbb.....", ".ll...........aaabbbb...", "llll.........aaaabkbbb..", ".llb.........aaaabblllkk", "..bbb........aaabbblllk.", "..bbb.b..b..aaabbbllqq..", "...bbblbbblbbaaabbbll...",
  "..bbbbbbbbbbbbbbbbbll...", ".bbblbbbblbbbblbbbll....", "..bbbbbbbbbbbbbbbbll....", "..b.bb.b.bb.b.bb.b.l...."];
const DSTAND = [...DTOP, "...aa.bb......aa.bb.....", "...aa.bb......aa.bb.....", "...aaa.bbb....aaa.bbb..."];
const DWALK = [...DTOP, "...aabb........aabb.....", "..aa..bb......aa..bb....", "..aaa..bbb....aaa..bbb.."];
const DWAG = fr(DSTAND, { 0: "ll.............bbbb.....", 1: "lll...........aaabbbb...", 2: ".lll.........aaaabkbbb..", 3: "..ll.........aaaabblllkk" });
const DCROUCH = ["", "", "..ll", ".lll", ".llbbb", "..bbbbbbbl.....bbbb", "..bbbbbbbbbbbbaaabbbb", "..bblbbbblbbbaaaabkbb", "..bbbbbbbbbbbaaaabbblllk", "..bb.bbbbbbbbaaabbbllll", "..aa.bb.bbbbbbbbbbbll", "..aa.bb..b.b.bbbbbbbbb", "..aa.bb.......aaaaaaaa", "..aaa.bbb......bbbbbbbbb"].map((r) => r.padEnd(24, "."));
const DRUN = [...DTOP, "..aabb..........aabb....", "aaabb............aaabb..", "aa.................aaa.."];
const DSHAKE = stamp(DSTAND, ["aaaa", ".aaaa"], 9, 1).map((r) => `${r.slice(1)}.`); // an ear flies
const DOG = [DSTAND, DWALK, DWAG, DCROUCH, DRUN, DWALK, DSHAKE];
const D = { STAND: 0, WAG: 2, CROUCH: 3, RUN: 4, SHAKE: 6 };

// the duck of the rare ending, 11 × 10: standing, quacking, wings up
const DSTILL = ["......nnn..", ".....nnnkn.", ".....nnnfff", "......nnn..", "n....nnn...", "nn..nnnnn..", "nnnwwwwnnn.", ".nnnwwwnnn.", "..nnnnnnn..", "...f...f..."];
const DUCK = [DSTILL, fr(DSTILL, { 1: ".....nnnkff", 2: ".....nnn...", 3: "......nnfff" }), fr(DSTILL, { 2: "ww...nnnfff", 3: "www...nn...", 4: "nwww..nn...", 5: "nnwwnnnnn..", 6: "nnnnnnnnnn." })];

const ART = Object.fromEntries(Object.entries({ poolBack: BACKS, poolFront: FRONTS, child: CHILD, dog: DOG, duck: DUCK, can: [PCAN], drop: [["v.", "vv", "vv"]], bang: [["ww", "ww", "ww", "ww", "ww", "..", "..", "ww"]] }).map(([k, frames]) => [k, { frames, pal: PPOOL_PAL }]));
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["warm", "hot"], phase: ["morning", "afternoon"] };

function play(run) {
  let k = null; // who is where, for leaving
  return skit(run, { w: 280, h: 30, max: 440, speed: 140, leave: (S) => k && goHome(S, k, 2200) }, async (S) => {
    const sp = sprites(), d = S.d, y = S.y, g = S.leg.c ? S.leg : null;
    const back = S.add(sp.poolBack, "pool"), dog = S.add(sp.dog, "dog", { n: 2, cycle: 360 }), duck = S.add(sp.duck, "duck"),
      kid = S.add(sp.child, "child", { n: 2, cycle: 320 }), front = S.add(sp.poolFront, "pool-front"), can = S.add(sp.can, "can");
    const u = Math.max(112, S.wide * 0.36) / S.wide, P = S.X(u), at = (dx) => P + d * dx;
    k = { worn: [back, front], kid, dog, duck, P, inPool: false, duckOut: false };
    const walk = (a, dx, speed) => S.go(S.walk(a, g, at(dx), speed));
    const pose = (a, f, ms, dir) => { S.pose(a, f, dir); return S.go(S.wait(ms)); };
    k.bang = (a) => rise(S.run, S.floor, sp.bang, a.x, a.y - a.h - 1, { up: 7, ms: 1500, dx: 0 }); // white: the shared yellow one is lost over an orange slider
    const drops = (n, x, h, far) => Promise.all(Array.from({ length: n }, (_, i) => {
      const s = i % 2 ? 1 : -1;
      return S.toss(sp.drop, 0, { x: x + s * 6, y: y - h }, { x: x + s * (22 + (i >> 1) * far), y }, 12 + (i % 3) * 9, 560 + (i % 3) * 90);
    }));
    // from the end with the can, or from where it stood, to the pool, and one can into it
    const pour = async (level) => {
      kid.carry = F.CAN;
      await walk(kid, -30);
      await S.go(S.hold([[kid, [F.POUR, F.POUR2]]], 750, 150));
      S.pose(back, level);
      await S.go(S.hold([[kid, [F.POUR, F.POUR2]]], 750, 150));
    };

    // the pool comes up and is filled in two goes
    await S.go(Promise.all([S.up(back, u, 600), S.up(front, u, 600)]));
    await pour(1);
    await S.go(S.off(kid, -d)); // for more water
    await pour(2);
    // the can is put well aside, a toe tries the water, a nod, and in
    await walk(kid, -81);
    await pose(kid, F.CAN, 200);
    S.place(can, at(-92), y, -d);
    kid.carry = 0;
    await pose(kid, F.STAND, 150);
    await walk(kid, -30);
    await pose(kid, F.TOE, 900);
    await S.go(S.hold([[kid, [F.NOD, F.STAND]]], 600, 200));
    await S.go(S.jump(kid, P, y, 10, F.STAND, 420));
    await pose(kid, F.SIT, 500, d);

    // the dog
    S.place(dog, S.X(1) + d * (dog.w / 2 + 4), y, -d);
    await walk(dog, 64);
    await pose(dog, D.STAND, 300);
    k.bang(dog);
    await S.go(S.wait(400));
    await S.go(S.hold([[dog, [D.WAG, D.STAND]]], 750, 150));
    await walk(dog, Math.min(150, S.wide * (1 - u) - 26));
    await pose(dog, D.CROUCH, 500, -d);
    dog.carry = D.RUN;
    await walk(dog, 52, 210);
    k.inPool = true;
    await S.go(Promise.all([
      S.jump(dog, P, y, 30, D.RUN, 480),
      S.wait(280).then(() => S.jump(kid, at(-66), y, 26, F.DRIP, 480)),
    ]));
    dog.carry = 0;
    S.land(dog);
    S.pose(back, 1);
    S.pose(kid, F.DRIP, d);
    await S.go(drops(8, P, 12, 8));
    await S.go(S.wait(700)); // they look at each other

    if (S.rare) { // a duck wants a bath as well
      k.duckOut = true;
      S.place(duck, S.X(0) - d * (duck.w / 2 + 4), y, d);
      await S.go(S.jump(duck, at(-36), y, 38, 2, 900));
      await pose(duck, 0, 800, d); // at the dog
      await pose(duck, 0, 800, -d); // at the child
      S.mark(duck, "note");
      await pose(duck, 1, 600);
      await pose(duck, 0, 200, d);
      S.pose(dog, D.STAND, d); // the dog makes room
      await S.go(S.slide(dog, at(10), 500, "ease-in-out"));
      k.duckOut = false;
      k.worn.push(duck);
      await S.go(S.jump(duck, at(-15), y - 6, 16, 2, 450));
      await pose(duck, 0, 600, d);
    }

    await S.go(Promise.all([S.hold([[dog, [D.SHAKE, D.STAND]]], 900, 90), drops(10, dog.x, 20, 11)]));
    await pose(dog, D.STAND, 400, d);

    // and again
    await walk(kid, -81);
    can.el.style.opacity = 0;
    await pose(kid, F.CAN, 250);
    await pour(2);
    await goHome(S, k, 0);
  });
}

// The dog walks out of the far end wearing the pool; the child runs after.
// quick: ms for the walk when the weather has gone.
async function goHome(S, { worn, kid, dog, duck, P, inPool, duckOut, bang }, quick) {
  const d = S.d;
  if (!inPool) return;
  if (duckOut) S.fade(duck, 1, 0, 400);
  dog.carry = 0;
  S.pose(dog, D.STAND, d);
  await $(Promise.all(worn.map((a) => { const y0 = a.y; a.y -= 4; return S.move(a.el, [S.at(a, a.x, y0), S.at(a, a.x, a.y)], 250); })));
  if (!quick) {
    bang(kid);
    await $(S.wait(350));
    S.pose(kid, F.CAN);
  }
  const far = S.X(1) + d * 70 - P, ms = quick || Math.abs(far) * 8, out = S.X(1) + d * (kid.w / 2 + 4);
  kid.cycle = 200;
  S.pose(dog, -1, d);
  await $(Promise.all([
    ...[dog, ...worn].map((a) => S.slide(a, a.x + far, ms)),
    S.wait(quick ? 150 : 500).then(() => S.walk(kid, null, out, Math.abs(out - kid.x) / (ms + 200) * 1000)),
  ]));
}

defineSeason({
  id: "paddling-pool",
  name: "The paddling pool",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "warm" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
  },
  internals: { WHEN, CHILD, DOG, DUCK, BACKS, FRONTS, F, D, ART, sprites },
});
