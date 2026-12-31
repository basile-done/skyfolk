// moon-rabbit: everyday show, on a clear or partly cloudy night with no holiday: a white rabbit pounds rice cake, the dough sticks to the mallet and lifts it off its feet
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: rabbit and mallet 28 × 22, facing right, feet on the bottom row; the mallet head is centred on column 22 where it works the mortar
const RAB_PAL = { ...PAL, p: "#f2a6b8", h: "#c9d3e6", m: "#b5793f", M: "#7a4a24" }; // ears and nose, the far side of the fur, the wood, its bands
const W = 28, H = 22;
const EARS = ["nn.nn.", "npn.pn", ".npnpn", ".npnpn", "..nnnn"]; // leaning back
const BACK = ["........", "nnn.....", "nppnn...", "nnnppnn.", "..nnnnnn"]; // laid back while it swings
const FLOP = ["......", "......", "....nn", "nnnnnnn", "pp..nn"]; // one over the other after the landing
const HALF = ["nn....", "npn...", ".npn..", ".npnnnn", "..nnpp"]; // one up, one still down
const HEAD = ["..nnnn..", ".nnnnnn.", "nnnnnknn", "nnnnnnnp", ".hnnnn.."];
const FACE = ["..nnnn..", ".nnnnnn.", "nnknnknn", "nnnppnnn", ".hnnnn.."]; // at the viewer
const BODY = [".nnnnn...", "nnnnnnn..", "nnnhhnnn.", "nnhnnnn..", ".hnnnnn.."];
const FEET = [["hhnn..nn..", "hhh...nnnn"], ["..hhnnn...", "...nnnn..."], ["nnnn..hh..", "nnn...hhhh"], ["..nnhhh...", "...hhhh..."]];
const HEADV = ["llll.", "mmmmm", "MMMMM", "mmmmm", "mmmmm", "MMMMM", "mmmm."]; // the mallet head, upright
const HEADH = ["lmMmmM", "lmMmmM", "lmMmmM", "lmMmmM", "lmMmmM"]; // and lying, over the shoulder
const stroke = (g, x0, y0, x1, y1, ch) => { // a handle, two pixels thick
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1), list = [];
  for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); list.push([x, y, ch], [x, y + 1, "M"]); }
  return dots(g, list);
};
const paws = (g, x, y) => stamp(g, ["nn", "hn"], x, y);
// one rabbit: x its left, ears, head [rows, dx, dy], feet, arm [x, y] of the paws, mallet: handle end, head [rows, x, y]
function rab({ x = 2, ears = EARS, head = [HEAD, 2, 12], feet = 0, grip, end, mallet }) {
  let g = blank(W, H);
  g = stamp(g, BODY, x, 16);
  g = stamp(g, FEET[feet], x, 20);
  g = stamp(g, ears, x + head[1] - (ears === BACK ? 3 : 1), head[2] - 4);
  g = stamp(g, head[0], x + head[1], head[2]);
  g = stroke(g, grip[0], grip[1], end[0], end[1], "l");
  g = stamp(g, mallet[0], mallet[1], mallet[2]);
  return paws(g, grip[0], grip[1]);
}
const shoulder = (feet) => rab({ x: 12, feet, grip: [17, 17], end: [8, 11], mallet: [HEADH, 3, 7] });
const cake = (feet) => stamp(shoulder(feet), [".....nnn.", "....nnnnn", "....nnnnn", "....hhhhh", "nnnnnn..."], 19, 15); // a rice cake on its free paw
const READY = rab({ grip: [10, 14], end: [20, 7], mallet: [HEADV, 20, 4] });
const UP = rab({ ears: BACK, grip: [9, 9], end: [6, 4], mallet: [HEADH, 1, 0] });
const DOWN = rab({ ears: BACK, head: [HEAD, 3, 13], grip: [11, 14], end: [20, 11], mallet: [HEADV, 20, 8] });
const HEAVE = rab({ x: 1, ears: BACK, head: [HEAD, 1, 12], grip: [10, 12], end: [20, 4], mallet: [HEADV, 20, 0] });
const HANGEARS = ["nn..nn", "np..pn", "np..pn", "np..pn", "npnnpn"];
const HANGSIDE = ["nnnnnn..", "nnnnnnn.", "nnnnknnn", "nnnnnnnp", ".hnnnn.."];
const hang = (feet, face) => { // off the ground, both paws on the handle
  let g = blank(W, H);
  g = stroke(g, 6, 5, 20, 5, "l");
  g = stamp(g, HEADV, 20, 2);
  g = stamp(g, ["nnnnnn", "nnnnnn", "nnhhnn", "nhhnnn", "nnnnnn", ".nnnn."], 7, 14);
  g = stamp(g, feet ? ["nn..nn..", "nn...nn."] : ["..nn..nn", ".nn..nn."], feet ? 7 : 5, 20);
  g = stamp(g, HANGEARS, 7, 5);
  g = stamp(g, face, 6, 10);
  g = stamp(g, ["nn", "nn", ".n", ".n", ".n", ".n", ".n", ".nn", "..n", "..n"], 4, 5); // the arms, straight up
  g = stamp(g, ["nn", "nn", "h.", "h.", "h.", "h.", "h.", "h."], 14, 5);
  return g;
};
const landed = (ears) => rab({ ears, head: [HEAD, 2, 13], grip: [11, 14], end: [20, 11], mallet: [HEADV, 20, 8] });
const PEER = rab({ ears: EARS, head: [HEAD, 6, 13], grip: [10, 16], end: [20, 7], mallet: [HEADV, 20, 4] });
const NOD = rab({ ears: ["......", "......", "nn.nn.", "npn.pnn", ".nnnnnn"], head: [HEAD, 7, 15], grip: [10, 16], end: [20, 7], mallet: [HEADV, 20, 4] });
const RABBIT = [shoulder(0), shoulder(1), shoulder(2), shoulder(3), READY, UP, DOWN, HEAVE, hang(0, HEAD), hang(1, HEAD), hang(0, FACE), landed(FLOP), landed(HALF), PEER, NOD, cake(0), cake(1)];
const F = { WALK: 0, READY: 4, UP: 5, DOWN: 6, HEAVE: 7, HANG: 8, HANG2: 9, LOOK: 10, FLOP: 11, HALF: 12, PEER: 13, NOD: 14, CAKE: 15 };

// ---- the mortar 16 × 10: flat dough, dough struck; dark between its feet, so nothing behind it shows
const TUB = ["MmmmmmmmmmmmmmmM", "Mllllllllllllllm", ".mmmmmmmmmmmmmm.", ".MMMMMMMMMMMMMM.", ".mmmmmmmmmmmmmm.", "..mmmmmmmmmmmm..", "..MMMMkkkkMMMM.."];
const mortar = (top) => [...top, ...TUB];
const MORTAR = [
  mortar(["................", ".....nnnnnn.....", "...nnnnnnnnnn..."]),
  mortar(["................", ".n............n.", "nnnnnnnnnnnnnnnn"]),
];
// ---- the second rabbit, facing us, white all over, 11 × 14; and the dough string
const KIT = [
  [".nn.....nn.", ".nn.....nn.", ".nn.....nn.", ".nnn...nnn.", "..nnnnnnn..", ".nnnnnnnnn.", ".nknnnnnkn.", ".nnnnnnnnn.", "..nnnnnnn..", ".nnnnnnnnn.", "nnnnnnnnnnn", "nnnnnnnnnnn", ".nnnnnnnnn.", ".nnn...nnn."],
  ["nnn.....nnn", "..nn...nn..", "..nn...nn..", "..nnn.nnn..", "..nnnnnnn..", ".nnnnnnnnn.", ".nkknnnkkn.", "nnnnnnnnnnn", "n.nnnnnnn.n", ".nnnnnnnnn.", "nnnnnnnnnnn", ".nnnnnnnnn.", ".nnnnnnnnn.", "nnn.....nnn"],
];
const STRING = [["nnnn", ...Array(10).fill(".nn."), "nnnn"]];
const ART = { rabbit: { frames: RABBIT, pal: RAB_PAL }, mortar: { frames: MORTAR, pal: RAB_PAL }, kit: { frames: KIT, pal: RAB_PAL }, string: { frames: STRING, pal: RAB_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy"], phase: ["night"] };
const HEAD_AT = 17, DOUGH = 16, LIFT = 14; // screen px: the mallet head from the rabbit's middle, the dough above the edge, how high it hangs

// the dough between the mortar and the mallet head: `tall` px high, `thin` of its width
const goo = (S, tall, thin = 1) => ({ transform: `translate(${Math.round(S.mortar.x - S.string.w / 2)}px,${Math.round(S.y - DOUGH - S.string.h)}px) scale(${thin},${tall / S.string.h})` });
function stretch(S, from, to, ms, thin = 1) {
  const was = S.len, wide = S.thin;
  S.len = to;
  S.thin = thin;
  return S.move(S.goo, [goo(S, was != null ? was : from, wide || 1), goo(S, to, thin)], ms, "ease-in-out");
}
const raise = (S, a, up, ms) => { const y0 = a.y; a.y = S.y - up; return S.move(a.el, [S.at(a, a.x, y0), S.at(a, a.x, a.y)], ms, "ease-in-out"); };
const bowl = (S, f) => { S.pose(S.mortar, f, 1); };
const strike = async (S, a) => {
  S.pose(a, F.UP);
  await S.go(S.wait(480));
  S.pose(a, F.DOWN);
  S.land(S.mortar);
  bowl(S, 1);
  await S.go(S.wait(330));
  bowl(S, 0);
};

async function goHome(S) { // the weather turned
  const a = S.a;
  if (!a) return;
  if (S.len != null) { // let go of the dough and come down first
    await $(Promise.all([raise(S, a, 0, 300), stretch(S, S.len, 0, 300, 0.4)]));
    S.goo.style.opacity = 0;
  }
  S.fade(S.mortar, 1, 0, 1200);
  if (S.kit) S.fade(S.kit, 1, 0, 600);
  const d = -S.d, end = S.leg.x0 + d * a.w;
  const px = Math.min(100, Math.abs(end - a.x));
  S.fade(a, 1, 0, (px / 60) * 1000); // gone as it gets there
  await $(S.walk(a, S.leg, a.x + d * px, 60));
}

function play(run) {
  return skit(run, { w: 150, h: 44, max: 360, speed: 38, stand: F.READY, leave: goHome }, async (S) => {
    const art = sprites(), x = S.X(0.42);
    const a = S.add(art.rabbit, "rabbit", { n: 4, cycle: 520 });
    S.mortar = S.add(art.mortar, "mortar");
    S.a = a;
    S.place(a, x, S.y, S.d);
    S.place(S.mortar, x + S.d * HEAD_AT, S.y, 1);
    S.pose(a, F.READY, S.d);
    bowl(S, 0);
    S.string = art.string;
    S.goo = frameEl(art.string, 0, 0, 0, { attrs: 'data-goo=""' });
    Object.assign(S.goo.style, { transformOrigin: "50% 100%", opacity: 0 });
    S.floor.insertBefore(S.goo, S.mortar.el);
    S.fade(a, 0, 1, 700);
    await S.go(S.fade(S.mortar, 0, 1, 700));
    await S.go(S.wait(700));
    for (let i = 0; i < 3; i++) await S.go(strike(S, a));
    if (S.rare) { // the dough was not only dough
      const m = S.mortar;
      S.pose(a, F.UP); // the mallet out of the way
      const k = S.kit = S.add(art.kit, "kit");
      S.floor.insertBefore(k.el, m.el); // behind the mortar's front
      S.place(k, m.x + 1, S.y + 14, 1); // all of it under the dough
      S.pose(k, 0, 1);
      await S.go(raise(S, k, -4, 500)); // two ears stand up in the dough
      await S.go(S.wait(700));
      S.mark({ ...a, h: 30 }, "bang", { at: -4, up: 4 }); // over its head, beside the mallet
      await S.go(S.wait(900));
      await S.go(raise(S, k, 14, 900)); // it climbs out
      await S.go(S.jump(k, m.x + S.d * 36, S.y, 16, 0, 480));
      S.land(k);
      S.pose(k, 0, 1);
      await S.go(S.wait(300));
      S.move(k.el.fr, [0, -3, 3, -3, 3, -2, 0].map((v) => ({ transform: `translateX(${v}px)` })), 700);
      await S.go(S.hold([[k, [1, 0]]], 800, 110)); // and shakes itself
      await S.go(S.wait(600));
      for (let i = 1; i <= 3; i++) await S.go(S.jump(k, m.x + S.d * (36 + 26 * i), S.y, 10, 0, 300));
      S.fade(k, 1, 0, 600);
      await S.go(S.wait(700));
      S.kit = null;
      S.pose(a, F.READY);
      await S.go(S.wait(500));
    } else {
      S.pose(a, F.UP);
      await S.go(S.wait(480));
      S.pose(a, F.DOWN); // the fourth blow
      bowl(S, 1);
      await S.go(S.wait(800));
      bowl(S, 0);
      S.pose(a, F.HEAVE); // and it sticks
      S.goo.style.opacity = 1;
      await S.go(stretch(S, 6, 15, 450));
      await S.go(S.wait(800));
      S.pose(a, F.HANG); // the dough pulls back
      await S.go(Promise.all([raise(S, a, LIFT, 500), stretch(S, 15, 25, 500, 0.9)]));
      await S.go(S.hold([[a, [F.HANG2, F.HANG]]], 960, 320));
      S.pose(a, F.LOOK);
      await S.go(S.wait(1200));
      S.pose(a, F.HANG);
      await S.go(Promise.all([raise(S, a, 0, 1500), stretch(S, 25, 11, 1500, 0.6)])); // it lets go, slowly
      S.pose(a, F.FLOP);
      await S.go(stretch(S, 11, 0, 350, 0.5));
      S.goo.style.opacity = 0;
      S.len = null;
      await S.go(S.wait(600));
      S.pose(a, F.HALF);
      await S.go(S.wait(500));
      S.pose(a, F.READY);
      await S.go(S.wait(600));
      await S.go(strike(S, a));
    }
    await S.go(strike(S, a));
    S.pose(a, F.PEER);
    await S.go(S.wait(900));
    S.pose(a, F.NOD);
    await S.go(S.wait(350));
    bowl(S, 1); // out of the dough
    await S.go(S.wait(450));
    a.carry = F.CAKE; // so it walks with it
    S.pose(a, F.CAKE, -S.d);
    await S.go(S.wait(1000));
    S.fade(S.mortar, 1, 0, 1600);
    await S.go(S.off(a, -S.d, 46));
    S.a = null;
  });
}

defineSeason({
  id: "moon-rabbit",
  name: "The rabbit from the moon",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "night", band: "mild" },
    actor: { name: "the rabbit", select: '[data-sf-actor="rabbit"]' },
  },
  internals: { WHEN, RABBIT, MORTAR, KIT, F, RAB_PAL, ART, sprites },
});
