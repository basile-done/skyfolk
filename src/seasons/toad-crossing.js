// toad-crossing: everyday show, on a cool or mild rainy, pouring or foggy dusk or night with no holiday: toads cross a card to their pond while a snail in a safety vest holds up a beetle
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: facing right, feet on the bottom row
const TOAD_PAL = { ...PAL, h: "#a8743c", q: "#6b4322", i: "#e2c48c", t: "#c3d86e", c: "#8c9f45", e: "#4e9a3c", j: "#8fce5a" }; // back, legs and warts, belly, the little one, the leaf
const tall = (w, f) => [...blank(w, 14 - f.length), ...f];
const SIT = tall(22, [
  ".............hhhh.....",
  "............hyykkh....",
  "......h..h..hyykkhhh..",
  "....hhqhhhhhhhhhhhhhh.",
  "...hhhhhhqhhhhhhhhhhh.",
  "..hqqqhhhhhhhhkkkkkkk.",
  ".hqhhhqhhhiiiiiiiiii..",
  ".qhhhhhq..iiqi..iq....",
  ".qqqqqqqq..qqq..qqq...",
]);
const HOP = tall(22, [
  "..............hhhh....",
  ".............hyykkh...",
  "..........hh.hyykkhh..",
  ".......hhqhhhhhhhhhhh.",
  ".....hhhhhqhhhhkkkkk..",
  "....hhhhhhhhiiiiii....",
  "...qqqhhhiiiii..qq....",
  "..qq.qqq.........qq...",
  ".qq...............qqq.",
  "qqq...................",
]);
const LOOK = tall(22, [ // up on straight arms, the eye high
  "..............hhhh....",
  ".............hyykkh...",
  ".............hyykkhh..",
  "...........hhhhhhhhhh.",
  "........hhhhhhhhkkkkk.",
  "......hhqhhhhhiiiiii..",
  "....hhhhhhqhhiiiii....",
  "..hqqqhhhhhhiiii......",
  ".hqhhhqhhh...qi.......",
  ".qhhhhhq......qq......",
  ".qqqqqqqq.....qqqq....",
]);
const TOADS = [SIT, HOP, LOOK];
// the little one, eyes shut, flat on the big one's back
const BABY = [
  "......ttt.",
  ".ttt.ttttt",
  "ttttttkkkt",
  "tcccttttt.",
  "ccccccccc.",
];
const CARRY = [stamp(SIT, BABY, 0, 3), stamp(HOP, BABY, 2, 2), stamp(LOOK, BABY, 1, 3)];
// a leaf held over the head by its stalk
const LEAF = [
  "......eeeeee......",
  "...eeeejjjjeeee...",
  ".eejjjjjjjjjjjjee.",
  "eeee..eeqeee..eeee",
  "........q.........",
];
const under = (f) => stamp(f, ["q.", "q.", "q.", "q.", "qhh", "hh."], 19, 3);
const LEAFY = TOADS.map((f) => stamp(under(f), LEAF, 4, 0));
const F = { SIT: 0, HOP: 1, LOOK: 2 };

// the snail: shell, foot, vest and eye stalks; the sign is laid on top
const SNAIL_PAL = { ...PAL, c: "#b5653a", p: "#f0c08a", s: "#c9d49a", y: "#ffd41f", w: "#e8eef2" };
const BODY = [
  "..........................",
  "................k..k......",
  "................s..s......",
  "....cccc........s..s......",
  "..ccppppcc......s.s.......",
  ".ccpccccpcc....ssss.......",
  ".cpccppccpc....sssk.......",
  "ccpcpccpcpc....sss........",
  "ccpcpcppcpc..yyyyy........",
  "ccpccppppcc.yyyyyyy.......",
  ".ccpccccccc.wwwwwww.......",
  "..ccccccccc.yyyyyyy.......",
  "sssssssssssssyyyyysss.....",
  ".sssssssssssssssssss......",
];
const WAVE = fr(BODY, { 13: "sss.ssss.ssss.ssss.s......" });
const disc = (c) => [`.${c}${c}${c}.`, `${c}${c}${c}${c}${c}`, `${c}${c}${c}${c}${c}`, `${c}${c}${c}${c}${c}`, `.${c}${c}${c}.`];
const up = (f, sign) => stamp(stamp(f, ["...a", "...a", "...a", "...a", "yyys"], 19, 5), sign, 20, 0);
const low = (f, c) => stamp(stamp(f, ["yys"], 19, 9), disc(c), 21, 8);
const EDGE = ["..k..", "..w..", "..w..", "..w..", "..k.."];
const SALUTE = stamp(fr(BODY, {
  1: "................k.........", 2: "................s..sss....", 3: "....cccc........s.ss..s...", 4: "..ccppppcc......s.k...s...", 5: ".ccpccccpcc....sssssss....",
}), ["yys"], 19, 9);
const SNAIL = [low(BODY, "r"), low(WAVE, "r"), up(BODY, disc("r")), up(BODY, EDGE), up(BODY, disc("e")), low(BODY, "e"), low(WAVE, "e"), stamp(SALUTE, disc("e"), 21, 8)];
const S_ = { RED: 2, EDGE: 3, GREEN: 4, LOWG: 5, SALUTE: 7 };

// the beetle: a blue shell, pale limbs
const BEETLE_PAL = { ...PAL, u: "#3550a8", v: "#8fb4f0", h: "#4a4266", m: "#a79cc4" };
const BUG = [
  ".............m.m",
  "............m.m.",
  ".....uuuu...hh..",
  "...uuvvuuuu.hhh.",
  "..uvvuuuuuuhhhhh",
  ".uuvuuuuuuuhhnkh",
  ".uuuuuuuuuuhhnnh",
  "..uuuuuuuuuhhhh.",
  "...mm...mm..mm..",
  "...m....m....m..",
  "..mm...mm....mm.",
];
const STEP = fr(BUG, { 8: "....mm..mm.mm...", 9: ".....m..m..m....", 10: ".....mm.mm.mm..." });
const TAP = fr(BUG, { 7: "..uuuuuuuuuhhhhm", 8: "...mm...mm....mm", 9: "...m....m......m", 10: "..mm...mm......." });
const COVER = [ // reared up, both front legs over its eyes
  "....m......m....",
  ".....m....m.....",
  ".....hhhhhh.....",
  "....hhhhhhhh....",
  "....mmmhhmmm....",
  "...mmmmhhmmmm...",
  "..mm.hhhhhh.mm..",
  "..mm.hnnnnh.mm..",
  "...mmuuuuuumm...",
  "...uuvuuuuuuu...",
  "...uvvuuuuuuu...",
  "....uuuuuuuu....",
  "....mm....mm....",
  "...mmm....mmm...",
];
const PEEK = fr(COVER, { 4: "....mmmhnk......", 5: "...mmmmhnkhm....", 6: "..mm.hhhhhmmm..." }); // and one eye looks after all
const BEETLE = [...[BUG, STEP, BUG, TAP].map((f) => tall(16, f)), COVER, PEEK];
const B_ = { STAND: 2, COVER: 4, PEEK: 5 };

const ART = { snail: { frames: SNAIL, pal: SNAIL_PAL }, beetle: { frames: BEETLE, pal: BEETLE_PAL }, toad: { frames: TOADS, pal: TOAD_PAL }, carrier: { frames: CARRY, pal: TOAD_PAL }, leafy: { frames: LEAFY, pal: TOAD_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["rainy", "pouring", "fog"], band: ["cool", "mild"], phase: ["dusk", "night"] };

// The weather goes: the toads and the beetle leave, each on its own side of the snail; the snail lowers its sign and follows.
async function goHome(S, k) {
  k.over = true;
  await $(S.wait(750)); // hops under way land first
  const s = k.snail;
  if (!s) return;
  const all = [], sx = s.x, past = (e) => (e === S.d ? S.leg.x1 : S.leg.x0) + e * 34; // sx: where the snail is, before it sets off
  S.cycle(s, k.green ? S_.LOWG : 0, 2, 500, S.d);
  all.push($(S.slide(s, past(S.d), Math.max(400, Math.min(1500, Math.abs(past(S.d) - s.x) * 9)))));
  if (k.beetle) all.push($(S.off(k.beetle, S.d * (k.beetle.x - sx) > 0 ? S.d : -S.d, 220)));
  for (const t of k.toads) {
    S.pose(t, F.SIT);
    const e = S.d * (t.x - sx) > 0 ? S.d : -S.d;
    all.push((async () => { while (e * (past(e) - t.x) > 0) await $(S.jump(t, t.x + e * 70, S.y, 14, F.HOP, 320)); })());
  }
  await Promise.all(all);
}

function play(run) {
  const k = { over: false, green: false, toads: [], snail: null, beetle: null };
  return skit(run, { w: 250, h: 42, max: 380, leave: (S) => goHome(S, k) }, async (S) => {
    const d = S.d, art = sprites(), mid = S.X(0.46), takeOff = mid - d * 56, stop = mid + d * 52, landing = stop + d * 50;
    const wait = async (ms) => { await S.go(S.wait(ms)); };
    // one hop, forwards or back; false once the act is over
    const hop = async (t, x, ms = 360, lift = 11) => {
      if (k.over) return false;
      await S.go(S.jump(t, x, S.y, lift, F.HOP, ms).then((ok) => { if (ok) S.land(t); return ok; }));
      return !k.over;
    };
    const hopTo = async (t, x, rest = 170) => {
      const n = Math.max(1, Math.round(Math.abs(x - t.x) / 40)), x0 = t.x;
      for (let i = 1; i <= n; i++) {
        if (!(await hop(t, x0 + ((x - x0) * i) / n))) return false;
        await wait(rest);
      }
      return !k.over;
    };
    const leapOut = async (t) => { // over the snail and the beetle, and on to the end
      if (!(await hop(t, landing, 700, 54))) return;
      await wait(170);
      await hopTo(t, S.X(1) + d * 30);
    };
    const toad = (sp, name) => { const t = S.add(sp, name); k.toads.push(t); return t; };

    const s = (k.snail = S.add(art.snail, "snail", { n: 2, cycle: 500 }));
    S.cycle(s, 0, 2, 500, d);
    await S.go(S.slide(s, mid, (Math.abs(mid - s.x) / 90) * 1000, "ease-out"));
    S.pose(s, 0);
    await wait(350);
    S.pose(s, S_.RED);
    await wait(500);

    const b = (k.beetle = S.add(art.beetle, "beetle", { cycle: 180 }));
    S.place(b, S.X(1) + d * 24, S.y, -d);
    await S.go(S.walk(b, S.leg.c && S.leg, stop, 170));
    S.land(b);
    S.pose(b, B_.STAND);
    S.mark(b, "bang");
    await wait(600);
    S.cycle(b, B_.STAND, 2, 420); // it taps its foot

    await Promise.all([toad(art.toad, "toad1"), toad(art.toad, "toad2"), toad(art.carrier, "carrier")].map(async (t, i) => {
      await wait(i * 900);
      if (k.over || !(await hopTo(t, takeOff))) return;
      if (i === 2) { S.mark(t, "zed"); await wait(700); }
      if (!k.over) await leapOut(t);
    }));

    await wait(700);
    const last = toad(art.toad, "straggler");
    if (!(await hop(last, S.X(0) + d * 34, 500))) return;
    await wait(700);
    S.pose(last, F.SIT, -d); // it looks around
    await wait(500);
    S.pose(last, F.LOOK, -d);
    await wait(500);
    S.pose(last, F.LOOK, d);
    await wait(500);
    S.pose(last, F.SIT, d);
    await wait(300);
    if (!(await hop(last, last.x + d * 34, 500))) return;
    S.pose(b, B_.COVER);
    await wait(900);
    S.pose(b, B_.PEEK);
    await wait(600);
    S.pose(b, B_.COVER);
    await wait(500);
    if (S.rare) { // its umbrella! all the way back for it
      S.pose(last, F.LOOK, -d);
      S.mark(last, "bang");
      await wait(700);
      if (!(await hopTo(last, S.X(0) - d * 30, 60))) return;
      S.pose(b, B_.STAND);
      await wait(900);
      S.swap(last, art.leafy);
      S.cycle(b, B_.STAND, 2, 420);
    }
    if (!(await hopTo(last, takeOff, S.rare ? 120 : 250))) return;
    S.pose(b, B_.COVER);
    await wait(350);
    const gone = leapOut(last);
    await Promise.all([gone, (async () => {
      await wait(800);
      if (k.over) return;
      S.pose(b, B_.STAND);
      await wait(400);
      S.pose(s, S_.EDGE); // the sign turns
      await wait(220);
      S.pose(s, S_.GREEN);
      k.green = true;
      await wait(450);
      if (k.over) return;
      await S.go(S.jump(b, takeOff, S.y, 46, 1, 560));
      if (k.over) return;
      await S.go(S.walk(b, S.leg.c && S.leg, S.X(0) - d * 30, 220));
    })()]);
    if (k.over) return;
    await wait(300);
    S.pose(s, S_.SALUTE);
    await wait(700);
    S.pose(s, S_.LOWG);
    await wait(250);
    S.pose(s, S_.SALUTE);
    await wait(450);
    S.cycle(s, S_.LOWG, 2, 500, d);
    await S.go(S.slide(s, S.X(1) + d * 34, (Math.abs(S.X(1) + d * 34 - s.x) / 110) * 1000, "ease-in"));
  });
}

defineSeason({
  id: "toad-crossing",
  name: "The toad crossing",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "dusk", band: "mild" },
    actor: { name: "the snail", select: '[data-sf-actor="snail"]' },
  },
  internals: { WHEN, F, S_, B_, TOADS, CARRY, LEAFY, SNAIL, BEETLE, ART, sprites },
});
