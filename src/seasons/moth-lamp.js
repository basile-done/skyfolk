// moth-lamp: everyday show, on a mild to hot, cloudy or windy night with no holiday: a moth brings a little flower to a fringed lamp, the lamp glows a little warmer and they dance
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the lamp 18 × 14 on its foot, the moth 29 × 14, always on the wing
const LAMP_PAL = { ...PAL, h: "#fff6cf", y: "#ffd66e", t: "#cf4f5c", c: "#7cc4bb", q: "#468a84", p: "#f08a8a" }; // shade lit and its trim, the china foot
const SHADE = ["......tttttt......", ".....yyhhhhyy.....", ".....yhhhhhyy.....", "....yyhhhhhhyy....", "....yhhhhhhhyy....", "...yyhhhhhhhhyy...", "...tttttttttttt...", "...t.t......t.t..."];
const BASE = [...blank(18, 7), ".....cccccccc.....", ".....cccccccc.....", ".....pccccccp.....", "......ccccqq......", "........cq........", "......ccccqq......", ".....qqqqqqqq....."];
const EYES = { open: [[7, 8, "k"], [10, 8, "k"], [7, 9, "k"], [10, 9, "k"]], shut: [[6, 8, "k"], [5, 9, "k"], [7, 9, "k"], [10, 9, "k"], [12, 9, "k"], [11, 8, "k"]] };
// the shade moved dx sideways and dy down, its side at dx dropped by k rows more
function lamp(eyes, dx = 0, k = 0, dy = 0) {
  const g = dots(BASE, EYES[eyes]).map((r) => [...r]);
  SHADE.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === ".") return;
    const u = Math.max(0, Math.min(1, (x - 2) / 13)), yy = y + dy + Math.round(k > 0 ? k * u : -k * (1 - u));
    if (g[yy] && x + dx >= 0 && x + dx < 18) g[yy][x + dx] = ch;
  }));
  return g.map((r) => r.join(""));
}
const LAMP = [lamp("open"), lamp("shut"), lamp("open", 1, 1), lamp("shut", 2, 3), lamp("open", -2, -3), lamp("shut", 3, 3), lamp("shut", -3, -3), lamp("open", 0, 0, 2), lamp("shut", 0, 0, 3)];
const L = { STILL: 0, HAPPY: 1, HALF: 2, BOW: 3, TURN: 4, SWAY: 5, SWAY2: 6, DUCK: 7, HIDE: 8 };

const MOTH_PAL = { ...PAL, w: "#e3cfa0", x: "#c79a62", m: "#94683c", f: "#fffaf0", t: "#ead9b4", q: "#a5804f", z: "#ffb3bf", p: "#ff86b4", e: "#5fa335" };
// the moth from the front, its wings open: one half of them, up and down, the other half is its mirror picture
const both = (half) => half.map((r) => r + [...r].reverse().join("").slice(1));
const UP = both(["............", "ww..........", "wwwww.......", "wwwwwww.....", "wwmmmwwww...", ".wmkmwwwwwww", ".wmmmwwwwwww", "..wwwwwwwwww", "...xxxxxxxxx", "..xxxmmxxxxx", "..xxxmmxxxx.", "...xxxxxx...", "....xxx.....", "............"]);
const DOWN = both(["............", "............", "............", "............", "........wwww", "......wwwwww", "....wwwwwwww", "...wmmmwwwww", "..wwmkmwwwww", ".wwwmmmwwwww", ".wwwwwwwxxxx", ".wwwwwwxxxxx", "..wwww.xxxx.", "........xx.."]);
const HEAD = [".fffff.", "fffkfkf", "fffkfkf", "zfffffz", ".fffff."], BODY = ["ttt", "qqq", "ttt", "qqq", "ttt", ".q."];
const FEELERS = ["f.f.........f.f", ".fff.......fff.", "...ff.....ff...", ".....f...f....."];
const PREEN = ["f.f............", ".fff...........", "...ff.....fff..", ".....f...f..ff.", "............fff", "............f.."];
const FLOWER = [".p.", "pyp", ".p.", ".e.", ".e."];
const BIG = ["...yy...", ".yyyyyy.", ".yyaayy.", "yyaaaayy", "yyaaaayy", ".yyaayy.", ".yyyyyy.", "...yy...", "...e....", "eee.e...", ".eeee...", "...e....", "...e....", "...e...."];
// one moth: its wings, a flower and the hand that holds it
function moth(wings, o = {}) {
  let g = stamp(stamp(blank(29, 14), wings, 3), BODY, 13, 8);
  g = stamp(stamp(g, HEAD, 11, 4), o.feelers || FEELERS, 7, 0);
  if (o.flower) g = stamp(g, o.what || FLOWER, ...o.flower);
  return dots(g, (o.arm || []).map(([x, y]) => [x, y, "a"]));
}
const pair = (o) => [moth(UP, o), moth(DOWN, o)];
const REACH = [18, 19, 20, 21, 22, 23, 24, 25, 26].map((x) => [x, 9]);
const MOTH = [
  ...pair(), // it flies
  ...pair({ flower: [13, 8], arm: [[11, 10], [12, 11], [17, 10], [16, 11]] }), // the flower in its arms
  ...pair({ flower: [13, 8], arm: [[11, 10], [12, 11], [17, 9], [18, 8], [19, 7], [19, 6]], feelers: PREEN }),
  ...pair({ flower: [26, 5], arm: REACH }), // it holds the flower out
];
const M = { FLY: 0, CFLY: 2, PREEN: 4, OFFER: 6 };
// the other one: a lilac moth with a flower as tall as itself
const RIVAL = pair({ what: BIG, flower: [20, 0], arm: REACH.slice(0, 6) });
const ART = {
  lamp: { frames: LAMP, pal: LAMP_PAL },
  moth: { frames: MOTH, pal: MOTH_PAL },
  rival: { frames: RIVAL, pal: { ...MOTH_PAL, w: "#cdb0f0", x: "#a583d6", m: "#7650ad", y: "#ffc21f" } },
  flower: { frames: [FLOWER], pal: MOTH_PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "windy-variant"], band: ["mild", "warm", "hot"], phase: ["night"] };
const WARM = "radial-gradient(circle,rgba(255,200,100,.8) 0%,rgba(255,165,60,.38) 42%,rgba(255,150,50,0) 70%)";

// a fluttering flight to (x, y): the wings beat and the way bobs
function fly(S, a, x, y, ms, frame, dir) {
  const x0 = a.x, y0 = a.y, n = Math.max(4, Math.round(ms / 180));
  S.pose(a, { from: frame, n: 2, ms: 320 }, dir);
  a.x = x;
  a.y = y;
  return S.move(a.el, Array.from({ length: n + 1 }, (_, i) => S.at(a, x0 + (x - x0) * (i / n), y0 + (y - y0) * (i / n) + (i && i < n ? (i % 2 ? -4 : 3) : 0))), ms);
}
// n eighths of the round about the lamp at x, from the eighth i0 on (0 its far side, 2 behind its foot, 4 the near side, 6 over its top)
function round(S, a, x, i0, n, ms, frame) {
  const pt = (i) => { const t = (Math.PI * (i0 + i / 2)) / 4; return [x + S.d * 44 * Math.cos(t), S.y - 19 + 15 * Math.sin(t)]; };
  const kf = Array.from({ length: 2 * n + 1 }, (_, i) => S.at(a, ...pt(i)));
  S.pose(a, { from: frame, n: 2, ms: 320 }, Math.sin((Math.PI * (i0 + n / 2)) / 4) < 0 ? S.d : -S.d);
  [a.x, a.y] = pt(2 * n);
  return S.move(a.el, kf, ms);
}
// the light goes down slowly, the moths fly off each to their own end, the lamp sinks
async function goHome(S) {
  const s = S.show;
  if (!s) return;
  for (const g of s.glows) S.run.fx(g, [{ opacity: getComputedStyle(g).opacity }, { opacity: 0 }], { duration: 1100, fill: "forwards" });
  const off = s.moths.map(([a, end, frame]) => {
    const x = end > 0 ? S.leg.x1 + S.d * 40 : S.leg.x0 - S.d * 40;
    return fly(S, a, x, S.y - 18, Math.min(1800, Math.abs(x - a.x) * 9 + 400), frame === M.CFLY && s.flower ? M.FLY : frame, end * S.d);
  });
  await $(S.wait(800));
  if (s.flower) off.push(S.move(s.flower.el, [s.flower.at(0), s.flower.at(16)], 800, "ease-in"));
  off.push(S.down(s.lamp, 800));
  await $(Promise.all(off).then((l) => l.every(Boolean)));
}

function play(run) {
  return skit(run, { w: 170, h: 34, max: 360, speed: 40, leave: goHome }, async (S) => {
    const { d, y } = S;
    const glows = [steadyGlowHtml(76, 0, 0, { opacity: 0, bg: WARM }), steadyGlowHtml(96, 0, 0, { opacity: 0, bg: WARM })].map((html) => {
      const box = document.createElement("div");
      box.innerHTML = html;
      return S.floor.appendChild(box.firstChild);
    });
    const lp = S.add(sprites().lamp, "lamp");
    const x = S.X(0.56);
    for (const g of glows) { const half = parseFloat(g.style.width) / 2; g.style.left = `${Math.round(x - half)}px`; g.style.top = `${Math.round(y - 20 - half)}px`; }
    lp.el.style.zIndex = 2;
    S.place(lp, x, y + lp.h, -d);
    S.pose(lp, L.STILL);
    const show = (S.show = { glows, lamp: lp, moths: [], flower: null });
    const light = (g, to, ms) => S.run.fx(g, [{ opacity: getComputedStyle(g).opacity }, { opacity: to }], { duration: ms, easing: "ease-in-out", fill: "forwards" });
    const rest = (ms) => S.go(S.wait(ms)), face = (f, ms) => (S.pose(lp, f), rest(ms));

    light(glows[0], 0.7, 1500);
    await S.go(S.up(lp, 0.56, 900));
    await rest(600);

    const m = S.add(sprites().moth, "moth");
    show.moths.push([m, -1, M.CFLY]);
    m.y = y - 12;
    S.place(m, m.x, m.y);
    m.el.style.zIndex = 1;
    const spot = x - d * 46, beat = (f, dir = d) => S.pose(m, { from: f, n: 2, ms: 480 }, dir);
    await S.go(fly(S, m, spot, y - 19, Math.min(2800, Math.abs(spot - m.x) * 16), M.CFLY, d));
    S.mark(m, "heart");
    for (const i of [4, 8]) await S.go(round(S, m, x, i, 4, 1200, M.CFLY)); // over the top, and back behind the lamp
    await S.go(fly(S, m, spot, y - 6, 400, M.CFLY, d));
    beat(M.PREEN); // it smooths its feelers
    await rest(1400);
    beat(M.OFFER);
    await rest(1000);

    await face(L.HALF, 350);
    S.pose(lp, L.BOW);
    light(glows[1], 1, 2600);
    await rest(2700);
    S.mark(lp, "heart");
    await rest(700);

    if (S.rare) { // another one, with a much bigger flower
      const r = S.add(sprites().rival, "rival");
      show.moths.push([r, 1, 0]);
      S.place(r, S.leg.x1 + d * 30, y - 12, -d);
      const there = x + d * 46;
      await face(L.HAPPY, 100);
      await S.go(fly(S, r, there, y - 6, Math.min(2600, Math.abs(there - r.x) * 14), 0, -d));
      S.pose(r, { from: 0, n: 2, ms: 480 });
      await rest(500);
      for (const [f, ms] of [[L.TURN, 900], [L.BOW, 800], [L.TURN, 700], [L.BOW, 600], [L.STILL, 500], [L.DUCK, 300]]) await face(f, ms);
      S.pose(lp, L.HIDE);
      await rest(1200);
      S.mark(m, "ask");
      await rest(1100);
      await S.go(fly(S, r, S.leg.x1 + d * 40, y - 20, Math.min(3000, Math.abs(S.leg.x1 - r.x) * 10 + 500), 0, d));
      beat(M.CFLY);
    } else {
      beat(M.FLY);
      const sp = sprites().flower, fl = frameEl(sp, 0, 0, 0);
      fl.style.zIndex = 3;
      const to = x - d * 17, spotAt = (dy, px = to, py = y) => ({ transform: `translate(${Math.round(px - sp.w / 2)}px,${Math.round(py - sp.h + 2 + dy)}px)` });
      S.floor.appendChild(fl);
      show.flower = { el: fl, at: spotAt };
      fl.style.transform = spotAt(0).transform;
      await S.go(S.move(fl, [spotAt(0, spot + d * 26, y - 14), spotAt(0)], 500, "ease-in"));
      await rest(300);
      // the dance: the moth goes round and round the lamp, the shade leans after it
      for (let i = 4; i < 20; i += 2) {
        const side = [L.SWAY2, L.HAPPY, L.SWAY, L.HAPPY][(i / 2) % 4];
        S.pose(lp, side);
        if (side === L.HAPPY) S.mark(lp, "note", { at: i % 8 === 6 ? 22 : -22 });
        await S.go(round(S, m, x, i, 2, 750, M.FLY));
      }
      S.pose(lp, L.HAPPY);
      beat(M.FLY);
      await rest(700);
    }

    const gone = S.leg.x0 - d * 40, away = (to, up) => S.go(fly(S, m, to, y - up, Math.min(2200, Math.abs(to - m.x) * 14), S.rare ? M.CFLY : M.FLY, -d));
    await away((spot + S.leg.x0) / 2, 20);
    beat(S.rare ? M.CFLY : M.FLY); // it stops in the air and looks back
    S.mark(m, "heart");
    await rest(1100);
    await away(gone, 22);
    await rest(300);
    for (const g of glows) light(g, 0, 1500);
    await rest(1200);
    if (show.flower) S.move(show.flower.el, [show.flower.at(0), show.flower.at(16)], 800, "ease-in");
    await S.go(S.down(lp, 800));
  });
}

defineSeason({
  id: "moth-lamp",
  name: "The porch lamp",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "cloudy", phase: "night", band: "mild" },
    actor: { name: "the lamp", select: '[data-sf-actor="lamp"]' },
  },
  internals: { WHEN, LAMP, L, MOTH, M, RIVAL, ART, sprites },
});
