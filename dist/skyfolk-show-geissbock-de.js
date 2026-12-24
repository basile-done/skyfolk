// Skyfolk 0.3.2, show file "geissbock-de": built from src/seasons/geissbock-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "geissbock-de";
export const helpers = ["diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, cardLeg, castPass, defineSeason, diaryMark, diaryOf, dots, evening, fadeFrame, fadeOut, firstBox, fr, frameHtml, grid, groupPass, imgHtml, lazyArt, legDir, mirror, nod, onCardEl, out, pickCard, px, routeVia, setFrame, settleIn, shadesOn, sharedArt, snowTop, steadyGlowHtml, sway, sweat, walkOff, westernEaster, windOf } = K;
{ // the show's own code
// geissbock-de: Geißbockversteigerung (the Tuesday after Whitsun, one day: before dawn a young couple sets out with a billy goat on a slack rope; at dawn a forest warden and a town soldier meet them at the edge of a wood; they walk the cards in the morning and reach a two-sided town hall stairway in the afternoon; at dusk the goat climbs to the landing, a small bell swings, the crowd raises hands and a handshake ends the sale; in the evening the goat eats hay beside its new owner)
//
// The goat is the character and has a will of its own: it stops to eat and
// the couple wait; the rope always hangs slack. The warden and the soldier
// are two people in old uniform with empty hands, a small beat at dawn only.
// The daytime walk, the supper and every weather touch are the show's own.
//
// One sequence is one scene, chosen by the phase now (plan). Each scene is
// one decoration (the thing and the people standing by it, gb-stage) plus the
// couple and the goat as actors on the side of that box with more card. The
// box is mirrored so its visitors' side faces them. Without a card wide
// enough the same box stands on the bottom edge of the screen.

// ---- art (all figures face right)
const GB_PAL = {
  ...PAL, c: "#b5713c", C: "#8a5a34", m: "#f1e3c0", i: "#ead9a0", R: "#c1624a", S: "#8f4433", P: "#e9cdb5", G: "#3f7a46",
  q: "#e8ddc6", t: "#d9b77a", p: "#5b6478", j: "#c0413a", h: "#8b5a2e",
};

// People, 12 × 22: rows 0–15 head and body, 16–21 legs.
const GB_HEAD = ["............", "....hhhh....", "....hhhh....", "..hhhhhhhh..", "...asssss...", "...asssks...", "...asssss...", "....ssss...."];
const GB_BODY = ["...jjwwjj...", "..jjjwwjjj..", "..jjjwwjjj..", "..jjjwwjjj..", "..jjjwwjjj..", "..sjjjjjjs..", "...jjjjjj...", "...pppppp..."];
const GB_LEGS = [
  ["...pp..pp...", "...pp..pp...", "...pp..pp...", "...pp..pp...", "...kk..kk...", "...kkk.kkk.."],
  ["...pp..pp...", "..pp....pp..", "..pp....pp..", ".pp......pp.", ".kk......kk.", ".kkk.....kkk"],
  ["....pppp....", "....pppp....", ".....pp.....", ".....pp.....", ".....kk.....", ".....kkk...."],
];
// The arm raised (a bid, a wave), and held forward (a handshake).
const gbUp = (f) => dots(f, [
  [9, 13, "."], [10, 0, "s"], [11, 0, "s"], [10, 1, "s"], [11, 1, "s"],
  [11, 2, "j"], [11, 3, "j"], [11, 4, "j"], [11, 5, "j"], [11, 6, "j"], [10, 7, "j"], [10, 8, "j"], [9, 9, "j"],
]);
const gbReach = (f) => dots(f, [[9, 13, "."], [9, 11, "j"], [10, 11, "j"], [11, 11, "s"], [10, 12, "j"]]);
// 0–3 walk, 4 jump, 5 slip, 6 stand, 7 arm up, 8 reach
function gbPerson(body, legs = GB_LEGS) {
  const at = (l) => [...GB_HEAD, ...body, ...legs[l]];
  const still = at(0);
  return [
    at(0), at(1), at(0), at(2),
    dots(at(1), [[1, 8, "s"], [1, 9, "j"], [10, 8, "s"], [10, 9, "j"]]),
    dots(at(1), [[0, 9, "s"], [1, 9, "j"], [10, 9, "j"], [11, 9, "s"]]),
    still, gbUp(still), gbReach(still),
  ];
}
const gbDress = (frames, map) => frames.map((f) => f.map((r) => [...r].map((ch) => map[ch] || ch).join("")));
// The woman: a long skirt with a pale apron, her hair instead of a hat.
const GB_SKIRT = ["...uuqqqq...", "..uuuqqqqu.."];
const GB_WOMAN_BODY = ["...uuuuuu...", "..uuuuuuuu..", "..uuuuuuuu..", "..uuuuuuuu..", "...uqqqqu...", "..suqqqqus..", ...GB_SKIRT];
const GB_WOMAN_LEGS = [
  ["..uuuqqqqu..", "..uuuqqqquu.", ".uuuuqqqquu.", ".uuuuuuuuuu.", "...kk..kk...", "...kkk.kkk.."],
  ["..uuuqqqqu..", "..uuuqqqquu.", ".uuuuqqqquu.", ".uuuuuuuuuu.", ".kk......kk.", ".kkk.....kkk"],
  ["..uuuqqqqu..", "..uuuqqqquu.", ".uuuuqqqquu.", ".uuuuuuuuuu.", ".....kk.....", ".....kkk...."],
];
const GB_WOMAN_HEAD = ["............", "....aaaa....", "...aaaaaa...", "..aaaaaaaa..", "..aaasssss..", "..aaassksa..", "..aaassss...", "..aa.ssss..."];
const GB_WOMAN = gbDress(gbPerson(GB_WOMAN_BODY, GB_WOMAN_LEGS), { j: "u" }).map((f, i) => (i === 4 || i === 5 || i === 7 ? f.map((row, y) => (y < 8 ? [...row].map((ch, x) => (ch !== "." && x >= 10 ? ch : GB_WOMAN_HEAD[y][x])).join("") : row)) : [...GB_WOMAN_HEAD, ...f.slice(8)]));
const GB_MAN = gbPerson(GB_BODY);
const HUSBAND = gbDress(GB_MAN, { j: "j", w: "w" });
const AUCTIONEER = gbDress(GB_MAN, { h: "k", j: "k", p: "k" });
const OWNER = gbDress(GB_MAN, { h: "a", j: "C", w: "q", p: "p" });
const TOWNSMAN = gbDress(GB_MAN, { h: "p", j: "p", p: "a" });
const TOWNSWOMAN = gbDress(GB_WOMAN, { u: "e" });
// Old uniforms, empty hands: the warden's green coat and feathered hat; the
// soldier's two-cornered hat, blue coat and white crossed belts.
const WARDEN = gbDress(GB_MAN, { j: "G", w: "G", h: "C" }).map((f) => dots(f, [[7, 0, "m"], [8, 0, "m"], [8, 1, "m"]]));
const SOLDIER = gbDress(GB_MAN, { j: "u", w: "u", p: "q", h: "k" }).map((f) => dots(f, [
  [2, 2, "k"], [3, 1, "k"], [3, 2, "k"], [8, 1, "k"], [8, 2, "k"], [9, 2, "k"],
  [3, 8, "n"], [4, 9, "n"], [5, 10, "n"], [6, 11, "n"], [7, 12, "n"], [8, 8, "n"], [7, 9, "n"], [6, 10, "n"], [5, 11, "n"], [4, 12, "n"],
]));
const CHILD = [["...aaa...", "..aaaaa..", "..asssk..", "..assss..", "...sss...", "..yyyyy..", ".yyyyyyy.", ".syyyyys.", "..yyyyy..", "..yyyyy..", "..pp.pp..", "..pp.pp..", "..pp.pp..", "..kk.kk..", "..kkk.kkk"]];

// The billy goat, 20 × 17: long swept horns, a beard, a short upright tail.
const GB_TOP = [
  "...........iiii.....", ".........iiiiiii....", "........ii....iii...", "..............cccc..", ".c...........cckcmm.", ".cc..........ccccmmm",
  "..cc........cccrrmm.", "..cccccccccccccr.m..", "..ccccccccccccc..m..", "..cccccccccccccm....", "..cccmmmmmmmccc.....", "...cc........cc.....",
];
const GB_GOAT_LEGS = [
  ["...CC........CC.....", "...CC........CC.....", "...CC........CC.....", "...CC........CC.....", "...kk........kk....."],
  ["..CCCC......CCCC....", "..C..C......C..C....", ".CC..CC....CC..CC...", ".C....C....C....C...", ".k....k....k....k..."],
  ["...CCC........CCC...", "....CC.......CC.....", "....CC......CC......", "....CC......CC......", "....kk......kk......"],
];
const gbGoat = (l, top = GB_TOP) => [...top, ...GB_GOAT_LEGS[l]];
// The body without its head, for the head held low.
const GB_LOW = [
  ...blank(20, 6), ".c..................", ".cccccccccccccc.....", "..cccccccccccccc....", "..ccccccccccccccc...", "..cccmmmmmmmcccrr...", "...cc........cccccc.",
  "...CC........CCcckcm", "...CC........iccccmm", "...CC.......ii.CCmmm", "...CC......ii..CC.m.", "...kk..........kk.m.",
];
const GB_LIE = [...blank(20, 5), ...GB_TOP.slice(0, 11), "..kkCCCCCCCCCCkk...."];
const GB_HOLD = dots(gbGoat(0), [[15, 9, "t"], [15, 10, "t"], [16, 11, "t"], [16, 12, "t"], [16, 13, "t"]]);
// 0–3 walk, 4–5 climbing, 6 stand, 7 eating, 8 bleating, 9 lying, 10 stand with the rope end hanging
const GOAT = [
  gbGoat(0), gbGoat(1), gbGoat(0), gbGoat(2), gbGoat(1), gbGoat(2), gbGoat(0), GB_LOW,
  dots(gbGoat(0), [[18, 6, "k"], [19, 6, "k"], [17, 7, "m"], [18, 7, "m"]]), GB_LIE, GB_HOLD,
];
// The rope between a hand and the collar, sagging.
const ROPE = [["t................t", ".t..............t.", "..tt..........tt..", "....tttttttttt...."]];

// The town hall's stairway, 64 × 40: two flights to one landing (row 28), an
// arch beneath, a door under a small hood above, a pale handrail.
function gbStair() {
  const g = grid(64, 40), put = (x, y, ch) => { if (g[y] && x >= 0 && x < 64) g[y][x] = ch; };
  for (let x = 0; x < 64; x++) {
    const e = x < 10 ? x : x > 53 ? 63 - x : 9, top = 40 - Math.round(((e + 1) * 12) / 10);
    for (let y = top; y < 40; y++) put(x, y, y === top ? "P" : y === top + 1 && e < 9 ? "S" : "R");
    if (x >= 10 && x <= 53) { put(x, 29, "P"); put(x, 30, "S"); }
    if (e < 9 && x % 3 === 0) for (let y = top - 6; y < top; y++) put(x, y, "P");
    if (e < 9) put(x, top - 6, "P");
  }
  for (let x = 25; x <= 38; x++) for (let y = 32; y < 40; y++) if (y > 33 || (x > 26 && x < 37)) put(x, y, "S");
  for (let x = 27; x <= 41; x++) for (let y = 11; y < 28; y++) put(x, y, x === 27 || x === 41 || y === 11 ? "P" : x === 34 ? "d" : "j");
  put(32, 20, "y");
  put(36, 20, "y");
  for (let x = 23; x <= 45; x++) { put(x, 8, "S"); put(x, 9, "S"); if (x > 24 && x < 44) put(x, 7, "R"); }
  for (let x = 45; x <= 51; x++) put(x, 2, "a");
  return out(g);
}
const STAIR = [gbStair()];
const BELL = [["..kk..", "..yy..", ".yyyy.", ".yyyy.", "yyyyyy", "...k.."]];
const HAMMER = [["bbbbb.", "bbbbb.", "..a...", "..a...", "..a..."]];
// Trees: the crown apart, so it can sway.
function gbCrown(w, h) {
  const g = grid(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (x - (w - 1) / 2) / (w / 2), dy = (y - (h - 1) / 2) / (h / 2), r = dx * dx + dy * dy;
    if (r <= 1) g[y][x] = (x * 7 + y * 5) % 11 < 2 ? "G" : "e";
  }
  return out(g);
}
const CROWN = [gbCrown(22, 20)];
const TRUNK = [["..aa..", "..aa..", "..aa..", "..aa..", "..aa..", "..aa..", "..aa..", "..aa..", "..aa..", "..aa..", "..aa..", "..aa..", "..aa..", ".aaaa.", ".aaaa.", "aaaaaa"]];
const STONE = [["..PPP..", ".PPPPP.", ".PPPPP.", ".PPPPP.", ".PPPPP.", ".PPPPP.", ".PPPPP.", "eePPPee"]];
const DOORWAY = [[
  "........SSSS........", "......SSRRRRSS......", "....SSRRRRRRRRSS....", "..SSRRRRRRRRRRRRSS..", "SSRRRRRRRRRRRRRRRRSS",
  ...Array(3).fill(".qqqqqqqqqqqqqqqqqq."), ".qqqqqPPPPPPPPqqqqq.", ".qqqqqPyyyyyyPqqqqq.", ...Array(14).fill(".qqqqqPyyyyyyPqqqqq."), ".qqqqqPyyyyyyPqqqqq.", ".SSSSSSSSSSSSSSSSSS.",
]];
const TUB = [["..j..y..j..", ".jej.ye.ej.", "..eeeeeee..", "bbbbbbbbbbb", ".bbbbbbbbb.", ".aaaaaaaaa.", ".bbbbbbbbb.", "..bbbbbbb.."]];
const RACK = [[
  "..y..yy...y..y..", ".yyyyyyyyyyyyyy.", "yyyyyyyyyyyyyyyy", "bbbbbbbbbbbbbbbb", "b.by.b.yb.b.y.b.", "b.b..b..b.b...b.", ".bb..b..b.b..bb.",
  "..bbbbbbbbbbbb..", "..bb........bb..", "..bb........bb..", ".bbb........bbb.",
]];
const TUFT = [["e..e..e", ".e.e.e.", "eeeeeee", ".eeeee."]];
const LANTERN = [[".kk.", "kkkk", "kyyk", "kyyk", "kkkk"]];
const SHADES = (frames) => shadesOn(frames, (f, i) => [5, 6, 9]);

const ART = {
  husband: { frames: HUSBAND, pal: GB_PAL }, wife: { frames: GB_WOMAN, pal: GB_PAL }, auctioneer: { frames: AUCTIONEER, pal: GB_PAL },
  owner: { frames: OWNER, pal: GB_PAL }, townsman: { frames: TOWNSMAN, pal: GB_PAL }, townswoman: { frames: TOWNSWOMAN, pal: GB_PAL },
  warden: { frames: WARDEN, pal: GB_PAL }, soldier: { frames: SOLDIER, pal: GB_PAL }, child: { frames: CHILD, pal: GB_PAL },
  snow: { frames: snowTop(GB_MAN, { rel: true }), ring: false, pal: GB_PAL }, snowWife: { frames: snowTop(GB_WOMAN, { rel: true }), ring: false, pal: GB_PAL },
  snowChild: { frames: snowTop(CHILD, { rel: true }), ring: false, pal: GB_PAL }, shades: { frames: SHADES(GB_MAN), ring: false, pal: GB_PAL },
  goat: { frames: GOAT, pal: GB_PAL }, snowGoat: { frames: snowTop(GOAT, { rel: true, maxRow: 8 }), ring: false, pal: GB_PAL },
  rope: { frames: ROPE, ring: false, pal: GB_PAL },
  stair: { frames: STAIR, pal: GB_PAL }, snowStair: { frames: snowTop(STAIR, { maxRow: 40 }), ring: false, pal: GB_PAL },
  bell: { frames: BELL, pal: GB_PAL }, hammer: { frames: HAMMER, pal: GB_PAL },
  crown: { frames: CROWN, pal: GB_PAL }, snowCrown: { frames: snowTop(CROWN, { maxRow: 20 }), ring: false, pal: GB_PAL }, trunk: { frames: TRUNK, pal: GB_PAL },
  stone: { frames: STONE, pal: GB_PAL }, doorway: { frames: DOORWAY, pal: GB_PAL }, tub: { frames: TUB, pal: GB_PAL }, rack: { frames: RACK, pal: GB_PAL },
  tuft: { frames: TUFT, pal: GB_PAL }, lantern: { frames: LANTERN, pal: GB_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure): the scene by the phase now, and the weather's touches
const GB_SCENE = { dawn: "handover", morning: "road", afternoon: "arrive", dusk: "auction" };
function plan(ctx) {
  const f = ctx.family, b = ctx.band, ph = ctx.phase;
  const scene = ph === "night" ? (ctx.rising === true ? "setout" : "supper") : GB_SCENE[ph] || "arrive";
  const rain = f === "rain" || f === "storm", wild = f === "storm" || f === "exceptional";
  return {
    scene, hot: b === "hot", warm: b === "warm",
    shelter: rain || wild || b === "hot", hop: f === "clear" && (scene === "road"),
    speed: 46 * (wild ? LOOKS.HURRY : b === "cool" || b === "cold" ? 1.15 : 1), gap: f === "fog" ? 32 : 36,
  };
}

// ---- the stage: one box per scene. Local coords: the visitors' side on the
// right, x of a figure its centre, floors in px up from the card's top.
const GB_H = 86, GB_FLOOR = GB_H - 2, GB_NEED = 112;
// The width of a scene's box; narrow: the crowd is one person and the bidder.
function boxW(scene, narrow) {
  return { setout: 76, handover: 108, road: 104, arrive: 152, auction: narrow ? 180 : 236, supper: 116 }[scene];
}
// At dusk: where the stairway starts (local x); the crowd stands left of it.
const gbC = (narrow) => (narrow ? 52 : 108);
// The people and things of a box: [key, sprite, x, up, facing, frame]
function layout(scene, narrow) {
  const C = gbC(narrow);
  if (scene === "setout") return [["door", "doorway", 22, 0, 1, 0], ["neighbour", "townsman", 62, 0, 1, 6]];
  if (scene === "handover") return [["soldier", "soldier", 58, 0, 1, 6], ["warden", "warden", 92, 0, 1, 6]];
  if (scene === "road") return [["stone", "stone", 62, 0, 1, 0], ["walker", "townsman", 88, 0, 1, 6]];
  if (scene === "arrive") return [["stair", "stair", 64, 0, 1, 0], ["auctioneer", "auctioneer", 54, 24, 1, 6], ["tub", "tub", 140, 0, 1, 0]];
  if (scene === "supper") return [["rack", "rack", 20, 0, 1, 0], ["goat", "goat", 60, 0, -1, 7], ["owner", "owner", 98, 0, -1, 6]];
  const crowd = narrow ? [["a", "townswoman", 14, 0, 1, 6]] : [["a", "townswoman", 14, 0, 1, 6], ["b", "townsman", 40, 0, 1, 6], ["child", "child", 66, 0, 1, 0]];
  // the bidder who wins stands at the crowd's edge by the flight, on the floor
  return [["stair", "stair", C + 64, 0, 1, 0], ...crowd, ["auctioneer", "auctioneer", C + 54, 24, 1, 6], ["winner", "owner", C - 12, 0, 1, 6]];
}
// His way up the flight to the landing, where he shakes hands: [local x from his place, up, at].
const WINNER_PATH = [[0, 0, 0], [10, 0, 0.25], [32, 24, 0.8], [38, 24, 1]];
const PEOPLE = new Set(["husband", "wife", "auctioneer", "owner", "townsman", "townswoman", "warden", "soldier", "child"]);
const gbOpenLeft = (box) => !!box.card && box.x - box.card.l > box.card.r - (box.x + box.w);
// The box's picture, from its data (mirror: the visitors' side on the left).
function stageHtml(S, D, mirror) {
  const W = boxW(D.scene, D.narrow), look = D.look, X = (x) => (mirror ? W - x : x);
  const fig = (key, name, x, up, face, frame) => {
    const sp = S[name], lx = x, y = GB_FLOOR - up;
    const f = D.fr[key] != null ? D.fr[key] : frame, flip = (face < 0) !== mirror, left = Math.round(X(lx) - sp.w / 2), top = y - sp.h + 2;
    const strip = [];
    if (look.snow && name === "stair") strip.push(S.snowStair);
    if (look.snow && name === "goat") strip.push(S.snowGoat);
    if (look.snow && PEOPLE.has(name)) strip.push(name === "child" ? S.snowChild : name === "townswoman" ? S.snowWife : S.snow);
    if (look.hot && PEOPLE.has(name) && name !== "child" && name !== "townswoman") strip.push(S.shades);
    let h = frameHtml(sp, f, left, top, { attrs: `data-gb="${key}"`, flip, foot: true });
    // overlays share the sprite's origin and are mirrored with it
    for (const s of strip) h += frameHtml(s, f, left, top, { attrs: `data-gb-over="${key}"`, flip, foot: true });
    // an umbrella over every person of the box in rain, but not under the hood
    if (look.rain && PEOPLE.has(name) && key !== "auctioneer") h += imgHtml(sharedArt().umbrella, Math.round(X(lx) - 17), top - 20, { attrs: 'data-gb-umbrella=""' });
    // the winner walks up and down: he and what he wears move as one
    return key === "winner" ? `<div data-gb-fig="${key}" style="position:absolute;left:0;top:0">${h}</div>` : h;
  };
  let html = "";
  const tree = (x, attr) => {
    const left = Math.round(X(x) - S.crown.w / 2);
    let h = frameHtml(S.trunk, 0, Math.round(X(x) - S.trunk.w / 2), GB_FLOOR - S.trunk.h + 2, { attrs: `data-gb="${attr}"` });
    h += `<div data-gb-crown="" style="position:absolute;left:${left}px;top:${GB_FLOOR - S.trunk.h - S.crown.h + 16}px;width:${S.crown.w}px;height:${S.crown.h}px;transform-origin:50% 100%">${frameHtml(S.crown)}${look.snow ? frameHtml(S.snowCrown) : ""}</div>`;
    return h;
  };
  if (D.scene === "handover") html += tree(22, "wood");
  if (D.scene === "road") html += tree(26, "linden");
  if (look.glow && D.scene === "setout") html += steadyGlowHtml(46, X(22), GB_FLOOR - 24, { opacity: 0.8 });
  if (look.glow && (D.scene === "auction" || D.scene === "arrive")) html += steadyGlowHtml(48, X((D.scene === "arrive" ? 0 : gbC(D.narrow)) + 68), GB_FLOOR - 44, { opacity: 0.6 });
  for (const e of layout(D.scene, D.narrow)) html += fig(...e);
  if (D.scene === "auction" || D.scene === "arrive") {
    const C = D.scene === "arrive" ? 0 : gbC(D.narrow);
    html += `<div data-gb="bell" style="position:absolute;left:${Math.round(X(C + 98) - S.bell.w / 2)}px;top:${GB_FLOOR - 76}px;width:${S.bell.w}px;height:${S.bell.h}px;transform-origin:50% 0">${frameHtml(S.bell)}</div>`;
    // the hammer stands on the landing by the auctioneer until he takes it up
    if (D.scene === "auction") html += frameHtml(S.hammer, 0, Math.round(X(C + 66) - S.hammer.w / 2), GB_FLOOR - 22 - S.hammer.h, { attrs: 'data-gb="hammer"', flip: mirror });
  }
  return html;
}

// The window's stage for this scene: a decoration on a card, else a fixed
// box on the bottom edge. → { d (or null), edge (the element or null) }
function retireStage(run) {
  const s = run.gbStage;
  if (!s) return;
  if (s.d) DECOR.retire(s.d);
  if (s.edge) s.edge.remove();
  run.gbStage = null;
}
function stageSpec(run, scene, card, narrow, data, slide) {
  return run.decorate({
    id: "gb-stage", zone: scene === "road" || scene === "supper" ? "top-right" : "top-left", w: boxW(scene, narrow), h: GB_H, inset: 4, sink: 2, slide,
    data, pick: onCardEl(card.el),
    draw: (box) => {
      box.el.innerHTML = stageHtml(sprites(), box.data, gbOpenLeft(box));
      const wind = box.data.wind;
      for (const el of box.el.querySelectorAll("[data-gb-crown]")) sway(el, wind, { origin: "50% 100%", k: 0.5 });
    },
    grow: (box) => settleIn(run, box, { ms: 420 }),
    leave: fadeOut,
  });
}
function gbCardFor(run, scene) {
  const cards = DECOR.forDecor(run.owner), wide = boxW(scene) + GB_NEED + 12, slim = boxW(scene, true) + GB_NEED + 12;
  const kept = cards.find((c) => c.el === run.gbCard && c.width >= slim);
  const spot = { w: boxW(scene, true), up: GB_H };
  const c = kept || pickCard(cards, wide, { room: 90, spot }) || pickCard(cards, slim, { room: 90, spot }) || pickCard(cards, slim, { spot });
  if (c) run.gbCard = c.el;
  return c ? { card: c, narrow: c.width < wide } : null;
}
function edgeBox(run, scene, data, side) {
  const W = boxW(scene, data.narrow), vw = innerWidth;
  const left = side > 0;
  const x = Math.round(left ? Math.min(Math.max(4, vw / 3 - W / 2), Math.max(4, vw - W - GB_NEED - 4)) : Math.max(Math.min(vw - W - 4, (vw * 2) / 3 - W / 2), GB_NEED + 4));
  const el = document.createElement("div");
  el.dataset.gbEdge = scene;
  el.style.cssText = `position:absolute;left:${x}px;top:${innerHeight - 2 - GB_FLOOR}px;width:${W}px;height:${GB_H}px`;
  run.stage.appendChild(el);
  return el;
}
// Make (or keep) the stage of a scene and say where it stands now:
// { mirror, x, y (the box), floor, card, W }. null: the run is over.
async function stage(run, ctx, P, side) {
  const S = sprites(), lk = LOOKS.of(ctx);
  const look = { rain: lk.acc === "umbrella", snow: lk.acc === "snow", hot: lk.acc === "shades", glow: lk.glow };
  const fit = gbCardFor(run, P.scene), narrow = fit ? fit.narrow : innerWidth < boxW(P.scene) + GB_NEED + 16;
  const data = { scene: P.scene, narrow, look, wind: windOf(ctx), fr: {}, moved: false };
  let s = run.gbStage;
  if (s && (s.scene !== P.scene || (s.d && (s.d.dead || !fit || s.el !== fit.card.el)) || (!s.d && fit))) { retireStage(run); s = null; }
  if (s) {
    // a sale cut short leaves its figures moved: the box is drawn anew under a cross-fade
    const moved = s.data.moved;
    Object.assign(s.data, { look, wind: data.wind, fr: {}, moved: false });
    if (s.d && moved) fadeFrame(run, s.d, (s.data.n || 0) + 1, 600, "n");
    else if (s.d) DECOR.redraw(s.d);
  } else if (fit) {
    s = run.gbStage = { scene: P.scene, el: fit.card.el, data, d: stageSpec(run, P.scene, fit.card, narrow, data, true), edge: null };
  } else s = run.gbStage = { scene: P.scene, data, d: null, edge: edgeBox(run, P.scene, data, side) };
  if (!(await run.sleep(500))) return null;
  if (s.d) {
    let box = firstBox(s.d);
    // the box must leave the visitors room on one side: else it keeps to its end of the card
    if (box && Math.max(box.x - box.card.l, box.card.r - box.x - box.w) < GB_NEED - 4) {
      DECOR.retire(s.d);
      s.d = stageSpec(run, P.scene, box.card, narrow, s.data, false);
      if (!(await run.sleep(500))) return null;
      box = firstBox(s.d);
    }
    if (box) {
      const c = box.card;
      return { s, mirror: gbOpenLeft(box), x: box.x, y: box.y, W: box.w, floor: c.top - (c.cap ? 2 : 0), card: c };
    }
    DECOR.retire(s.d);
    s.d = null;
    s.edge = edgeBox(run, P.scene, s.data, side);
  }
  const x = parseFloat(s.edge.style.left), W = boxW(P.scene, s.data.narrow), mirror = x + W / 2 > innerWidth / 2;
  s.edge.innerHTML = stageHtml(S, s.data, mirror);
  for (const el of s.edge.querySelectorAll("[data-gb-crown]")) sway(el, s.data.wind, { origin: "50% 100%", k: 0.5 });
  return { s, mirror, x, y: innerHeight - 2 - GB_FLOOR, W, floor: innerHeight - 2, card: null };
}
const boxEl = (G) => (G.s.d ? (firstBox(G.s.d) || {}).el : G.s.edge) || null;
const part = (G, key) => { const el = boxEl(G); return el && el.querySelector(`[data-gb="${key}"]`); };
// Pose one figure of the box (kept for redraws), its overlays with it.
function pose(G, key, sp, f) {
  G.s.data.fr[key] = f;
  const el = boxEl(G);
  if (!el) return;
  for (const n of el.querySelectorAll(`[data-gb="${key}"], [data-gb-over="${key}"]`)) setFrame(n, sp, f);
}
// Turn one figure of the box, its overlays with it, to the local facing f.
function face(G, key, f) {
  const el = boxEl(G), flip = (f < 0) !== !!G.mirror;
  if (el) for (const n of el.querySelectorAll(`[data-gb="${key}"], [data-gb-over="${key}"]`)) n.firstChild.style.transform = flip ? "scaleX(-1)" : "";
}
// The winner walks along WINNER_PATH (back: down it again), his legs stepping.
async function winnerWalk(C, G, sp, back) {
  const el = boxEl(G), w = el && el.querySelector('[data-gb-fig="winner"]'), s = G.mirror ? -1 : 1, ms = 1600;
  if (!w) return C.wait(ms);
  const kf = WINNER_PATH.map(([x, up, at]) => ({ transform: `translate(${x * s}px,${-up}px)`, offset: back ? 1 - at : at }));
  if (back) kf.reverse();
  face(G, "winner", back ? -1 : 1);
  const legs = (async () => {
    for (let i = 0; i < ms / 250 - 1; i++) { pose(G, "winner", sp, i % 4); if (!(await C.wait(250))) return; }
  })();
  const ok = await C.move(w, kf, ms);
  await legs;
  pose(G, "winner", sp, 6);
  face(G, "winner", 1);
  return ok;
}
// The bell's swing: up, six strokes, and still again (its last stroke at SWING_LAST ms).
const SWING = [0, 16, -16, 16, -16, 16, -16, 16, 0], SWING_MS = 6300, SWING_LAST = 5850;
const SWING_KF = SWING.map((r, i) => ({ transform: `rotate(${r}deg)`, offset: i === 0 ? 0 : i === SWING.length - 1 ? 1 : (450 + (i - 1) * 900) / SWING_MS, easing: "ease-in-out" }));

// ---- the couple and the goat
const lxAt = (G, lx) => G.x + (G.mirror ? G.W - lx : lx); // local x → screen
const toBox = (G) => (G.mirror ? 1 : -1); // the facing that looks at the box
// the three who walk: their names on the stage and their step
const GB_WALKERS = { goat: { name: "goat", cycle: 420 }, husband: { name: "husband", cycle: 520 }, wife: { name: "wife", cycle: 520 } };
function actors(X, C, who) {
  const { run, P, S, look } = X, out = {};
  for (const name of who) {
    const w = GB_WALKERS[name], a = (out[name] = C.actor(S[name], w.name, { speed: P.speed, cycle: w.cycle }));
    if (name === "goat") LOOKS.dress(run, a.el, look, { strips: { snow: S.snowGoat }, mouth: [18, 14], sweat: false });
    else LOOKS.dress(run, a.el, look, { umbrella: [-3, -20], strips: { snow: name === "wife" ? S.snowWife : S.snow, shades: name === "wife" ? null : S.shades }, mouth: [6, 14] });
    // at night and in fog he carries the lit lantern, in every scene; its glow
    // sits in the mirrored layer with it, so it stays on the lantern either way
    if (name === "husband" && look.glow) { run.wear(a.el, S.lantern, 22, 30, "lantern"); run.glow(a.el.fl, 26, 24, 32); }
    a.strips = a.el.querySelectorAll("img.st");
  }
  return out;
}
// The rope from the husband's hand to the goat's collar; ahead: the goat walks before him.
function rope(X, a, ahead) {
  const old = a.el.querySelector('img[data-look="rope"]');
  if (old) old.remove();
  if (ahead != null) X.run.wear(a.el, X.S.rope, ahead ? 24 : -12, 24, "rope");
}
// Drop in one after another at local places lx (names in that order), facing d.
async function arrive(C, G, leg, list, d) {
  const all = list.map(async ([a, lx], i) => {
    if (!(await C.wait(i * 260))) return false;
    if (G.card) return C.drop(a, leg, lxAt(G, lx), d);
    C.place(a, lxAt(G, lx), leg.y, d);
    C.pose(a, 6, d);
    const at = C.at(a, a.x, a.y);
    return C.move(a.el, [{ ...at, opacity: 0 }, { ...at, opacity: 1 }], 400);
  });
  return (await Promise.all(all)).every(Boolean);
}
const walkAll = async (C, leg, list) => (await Promise.all(list.map(([a, x]) => C.walk(a, leg, x, a.speed)))).every(Boolean);
const lxOf = (G, x) => (G.mirror ? G.W - (x - G.x) : x - G.x); // screen x → local
// Away from the box along the card and off it, the outermost first (list:
// from the box outwards). The husband's rope turns with him (ahead: the goat
// now walks before him) and goes with the first of its two ends to leave.
// The last one's jump ends just past the edge, and a long one (from a card
// far from it) is still on the screen in its last drawn frame: a beat after
// it lets a frame show him gone before the scene ends and he is removed.
async function walkOff(X, C, G, leg, list, husband, ahead) {
  const d = -toBox(G), outer = list[list.length - 1], from = lxOf(G, outer.x), by = lxAt(G, Math.max(from, farEnd(G, from))) - outer.x;
  if (ahead != null) rope(X, husband, ahead);
  await $(walkAll(C, leg, list.map((a) => [a, a.x + by])));
  const order = [...list].reverse();
  for (const a of order) {
    if (ahead != null && (a === husband || a.sp === X.S.goat)) { rope(X, husband, null); ahead = null; }
    if (a === order[order.length - 1]) { await $(C.exit(a, d)); return $(C.wait(250)); }
    C.exit(a, d);
    await $(C.wait(420));
  }
}
// The far end of the visitors' side (local x): least + 90 at most, and never
// past the card's end (or the screen's) less 16 px, so a figure placed there
// (14 px half wide at most) stands on both. May be less than least.
function farEnd(G, least) {
  const l = Math.max(0, G.card ? G.card.l : 0), r = Math.min(innerWidth, G.card ? G.card.r : innerWidth);
  const end = G.mirror ? G.x + G.W - (l + 16) : r - 16 - G.x;
  return Math.min(end, least + 90);
}
// How far beyond its waiting place the outermost (at local outer) drops in
// to walk up to it: 0 where the card leaves too little room for a walk-in.
const walkIn = (G, outer, extra) => { const by = farEnd(G, outer + extra) - outer; return by >= 12 ? by : 0; };
// The three drop in (by beyond their places) and walk up to their places.
async function comeIn(C, G, leg, at, d, by) {
  await $(arrive(C, G, leg, at.map(([a, x]) => [a, x + by]), d));
  if (by) await $(walkAll(C, leg, at.map(([a, x]) => [a, lxAt(G, x)])));
}
const legOf = (G) => (G.card ? { c: G.card, x0: G.card.l + 14, x1: G.card.r - 14, y: G.floor } : { c: null, x0: 0, x1: innerWidth, y: G.floor });
// The goat eats a mouthful while the others wait.
async function graze(C, a, ms = 1600) {
  C.pose(a, 7);
  if (!(await C.wait(ms))) return false;
  C.pose(a, 6);
  return true;
}
// A tuft of grass held out, and the goat comes round to it.
async function coax(X, C, goat, giver) {
  C.pose(giver, 8);
  X.run.wear(giver.el, X.S.tuft, 24, 24, "tuft");
  if (!(await C.wait(1300))) return false;
  C.pose(goat, 8);
  if (!(await C.wait(600))) return false;
  const img = giver.el.querySelector('img[data-look="tuft"]');
  if (img) img.remove();
  C.pose(goat, 6);
  C.pose(giver, 6);
  return true;
}

// ---- the scenes
const SCENE = {
  // before dawn: out of the doorway and off along the card, the lantern lit
  async setout(X, C, G, leg) {
    const d = -toBox(G), { wife, goat, husband } = actors(X, C, ["wife", "goat", "husband"]);
    const lx = boxW("setout") + 22;
    rope(X, husband, false);
    await $(arrive(C, G, leg, [[wife, lx], [goat, lx + 36], [husband, lx + 72]], d));
    C.pose(goat, 8);
    pose(G, "neighbour", X.S.townsman, 7);
    await $(C.wait(1800));
    C.pose(goat, 6);
    pose(G, "neighbour", X.S.townsman, 6);
    await $(C.wait(700));
    diaryMark(X.D, "gone");
    const far = Math.max(lx + 72, farEnd(G, lx + 84)), by = lxAt(G, far) - lxAt(G, lx + 72);
    await $(walkAll(C, leg, [[wife, wife.x + by], [goat, goat.x + by], [husband, husband.x + by]]));
    for (const a of [husband, goat, wife]) {
      if (a === goat) rope(X, husband, null);
      C.exit(a, d);
      await $(C.wait(420));
    }
    await $(C.wait(1200));
  },
  // dawn: met at the edge of the wood, a nod, a handshake
  async handover(X, C, G, leg) {
    const d = toBox(G), met = X.D.st.met, W = boxW("handover"), { goat, husband, wife } = actors(X, C, ["goat", "husband", "wife"]);
    const at = [[husband, W + 22], [goat, W + 60], [wife, W + 96]];
    rope(X, husband, false);
    if (met) await $(arrive(C, G, leg, at, d));
    else {
      await comeIn(C, G, leg, at, d, walkIn(G, W + 96, 40));
      pose(G, "soldier", X.S.soldier, 7);
      await $(C.wait(900));
      pose(G, "soldier", X.S.soldier, 6);
    }
    pose(G, "warden", X.S.warden, 8);
    C.pose(husband, 8);
    diaryMark(X.D, "met");
    await $(C.wait(2200));
    pose(G, "warden", X.S.warden, 6);
    C.pose(husband, 6);
    await $(graze(C, goat, 2600));
    C.pose(wife, 7);
    await $(C.wait(1500));
    C.pose(wife, 6);
    await $(C.wait(1200));
    // on towards the town
    await walkOff(X, C, G, leg, [husband, goat, wife], husband, true);
  },
  // afternoon: at the foot of the stairway, the goat samples the flowers
  async arrive(X, C, G, leg) {
    const d = toBox(G), there = X.D.st.arrived, W = boxW("arrive"), { goat, husband, wife } = actors(X, C, ["goat", "husband", "wife"]);
    const at = [[goat, W + 24], [husband, W + 62], [wife, W + 92]];
    rope(X, husband, true);
    if (there) await $(arrive(C, G, leg, at, d));
    else {
      await comeIn(C, G, leg, at, d, walkIn(G, W + 92, 40));
    }
    diaryMark(X.D, "arrived");
    await $(graze(C, goat, 2600));
    pose(G, "auctioneer", X.S.auctioneer, 7);
    C.pose(wife, 7);
    await $(C.wait(1200));
    pose(G, "auctioneer", X.S.auctioneer, 6);
    C.pose(wife, 6);
    if (X.P.shelter) { C.pose(goat, 9); await $(C.wait(2400)); await $(coax(X, C, goat, husband)); }
    else await $(graze(C, goat, 1800));
    await $(C.wait(1200));
    // they wait for the evening out of sight
    await walkOff(X, C, G, leg, [goat, husband, wife], husband, false);
  },
  // dusk: the sale, whole in every sequence. Nothing of the box is redrawn
  // while it runs: its figures are posed, turned and moved where they stand.
  async auction(X, C, G, leg) {
    const d = toBox(G), S = X.S, narrow = G.s.data.narrow, W = boxW("auction", narrow), c = gbC(narrow);
    const { goat, husband, wife } = actors(X, C, ["goat", "husband", "wife"]);
    const at = [[goat, W + 24], [husband, W + 62], [wife, W + 92]];
    rope(X, husband, true);
    await comeIn(C, G, leg, at, d, walkIn(G, W + 92, 30));
    await $(graze(C, goat, 1100));
    // up the flight on its own, the rope let go
    rope(X, husband, null);
    await $(C.jump(goat, lxAt(G, c + 116), G.floor - 12, 10, 4, 700));
    await $(C.jump(goat, lxAt(G, c + 90), G.floor - 24, 10, 5, 700));
    C.pose(goat, 10, d);
    // the small bell swings, slowly; the hammer falls with its last stroke
    const bell = part(G, "bell"), hammer = part(G, "hammer"), t0 = performance.now();
    if (bell) X.run.fx(bell, SWING_KF, { duration: SWING_MS });
    await $(C.wait(700));
    const bids = narrow ? [["a", S.townswoman], ["winner", S.owner]] : [["a", S.townswoman], ["b", S.townsman], ["winner", S.owner]];
    for (const [key, sp] of bids) {
      pose(G, key, sp, 7);
      await $(C.wait(1000));
      if (key !== "winner") { pose(G, key, sp, 6); await $(C.wait(300)); }
    }
    // the hammer taken up to his hand (16 px up), raised (32), down with the last stroke, set down
    G.s.data.moved = true;
    const lift = (from, to, ms, easing) => (hammer ? C.move(hammer, [{ transform: `translateY(${-from}px)` }, { transform: `translateY(${-to}px)` }], ms, easing) : C.wait(ms));
    pose(G, "auctioneer", S.auctioneer, 8);
    await $(lift(0, 16, 400, "ease-out"));
    pose(G, "auctioneer", S.auctioneer, 7);
    await $(lift(16, 32, 400, "ease-out"));
    await $(C.wait(Math.max(0, SWING_LAST - (performance.now() - t0))));
    pose(G, "auctioneer", S.auctioneer, 8);
    await $(lift(32, 16, 160, "ease-in"));
    pose(G, "winner", S.owner, 6);
    await $(C.wait(600));
    await $(lift(16, 0, 400, "ease-in-out"));
    pose(G, "auctioneer", S.auctioneer, 6);
    // the new owner steps up: a handshake
    await $(winnerWalk(C, G, S.owner, false));
    pose(G, "winner", S.owner, 8);
    face(G, "auctioneer", -1);
    pose(G, "auctioneer", S.auctioneer, 8);
    await $(C.wait(1800));
    pose(G, "winner", S.owner, 6);
    pose(G, "auctioneer", S.auctioneer, 6);
    face(G, "auctioneer", 1);
    C.pose(goat, 8);
    C.pose(wife, 7);
    await $(C.wait(1100));
    C.pose(goat, 10);
    C.pose(wife, 6);
    await $(C.wait(700));
    // the couple go home; the goat fades from the landing as its new owner walks down
    await walkOff(X, C, G, leg, [husband, wife]);
    const g = C.at(goat, goat.x, goat.y);
    await $(Promise.all([C.move(goat.el, [{ ...g, opacity: 1 }, { ...g, opacity: 0 }], 900), winnerWalk(C, G, S.owner, true)]).then((r) => r.every(Boolean)));
    G.s.data.moved = false;
    await $(C.wait(600));
  },
  // evening: the couple say goodbye and go; the goat eats on
  async supper(X, C, G, leg) {
    const d = toBox(G), S = X.S, W = boxW("supper");
    const chew = async () => {
      for (const f of [6, 7, 6, 7]) { pose(G, "goat", S.goat, f); await $(C.wait(800)); }
    };
    if (!X.D.st.bye) {
      const { husband, wife } = actors(X, C, ["husband", "wife"]), at = [[husband, W + 22], [wife, W + 56]];
      const by = walkIn(G, W + 56, 40), far = W + 56 + by;
      await comeIn(C, G, leg, at, d, by);
      C.pose(husband, 7);
      C.pose(wife, 7);
      // he turns to the couple for the wave, then back to the goat
      face(G, "owner", 1);
      pose(G, "owner", S.owner, 7);
      diaryMark(X.D, "bye");
      await $(C.wait(1800));
      pose(G, "owner", S.owner, 6);
      face(G, "owner", -1);
      // she is outermost: she leaves first
      await $(walkAll(C, leg, [[wife, lxAt(G, far)], [husband, lxAt(G, far - 34)]]));
      C.exit(wife, -d);
      await $(C.wait(450));
      await $(C.exit(husband, -d));
    }
    await chew();
    pose(G, "owner", S.owner, 8);
    await $(C.wait(1500));
    pose(G, "owner", S.owner, 6);
    await chew();
  },
};

// The walk over the cards (morning; and before dawn once they have set off):
// the goat ahead, stopping to eat where it likes.
async function road(X, side, G) {
  const { run, P, S } = X;
  const cards = DECOR.forPass(run.owner).filter((c) => !G.card || c.el !== G.card.el);
  let legs = G.card ? routeVia(run, { cards, side, max: 3 }) : null;
  if (!legs && G.card) legs = [cardLeg(G.card, side, 16)];
  if (legs && legs.length === 1 && G.card && legs[0].c.el === G.card.el) {
    const a = lxAt(G, farEnd(G, G.W + 130)), b = lxAt(G, G.W + 20);
    legs = [{ c: G.card, x0: a, x1: b, y: G.floor }];
  }
  return castPass(run, { side, legs, speed: P.speed, stand: 6, jump: 4 }, async (C) => {
    const { goat, husband, wife } = actors(X, C, ["goat", "husband", "wife"]);
    const M = [{ a: goat, kind: "goat" }, { a: husband, kind: "husband" }, { a: wife, kind: "wife" }];
    rope(X, husband, true);
    const eat = async () => {
      if (P.shelter) {
        C.pose(goat, 9);
        await $(C.wait(2200));
        await $(coax(X, C, goat, husband));
      } else await $(graze(C, goat, 2400));
      if (P.warm) await $(graze(C, goat, 1400));
      if (P.hop) await $(C.jump(goat, goat.x, goat.y, 12, 4, 420));
      C.pose(goat, 6);
    };
    // it stops under the edge of another card where there is one
    let stops;
    if (legs) {
      const under = legs.findIndex((L) => L.c && L.c.free != null && L.c.free < 70), k = under >= 0 ? under : Math.min(1, legs.length - 1);
      stops = [{ leg: k, x: (legs[k].x0 + legs[k].x1) / 2 + legDir(legs[k]) * 30, action: eat }];
    } else stops = [{ leg: 0, x: innerWidth / 2, action: eat }];
    // the rope is off while one of its two ends is between cards
    await groupPass(C, legs, M, {
      side, gap: P.gap, stops, stand: 6, slip: X.look.slip && { frame: 5, who: (m) => m.kind !== "goat" },
      legEnd: (m) => { if (m.kind !== "wife") { m.on = null; rope(X, husband, null); } return true; },
      land: (m, L) => { m.on = L; if (m.kind !== "wife" && M[0].on && M[0].on === M[1].on) rope(X, husband, true); },
    });
  });
}

// ---- one sequence
async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = plan(ctx), S = sprites(), side = (run.gbSide = -(run.gbSide || -1));
  const D = diaryOf(run, "gbDate"), look = LOOKS.of(ctx);
  const walking = P.scene === "road" || (P.scene === "setout" && D.st.gone);
  // without cards the walk has the bottom edge to itself: nothing to walk through
  const bare = walking && !gbCardFor(run, P.scene);
  if (bare) retireStage(run);
  const G = bare ? { card: null } : await stage(run, ctx, P, side);
  if (!G) return;
  const X = { run, ctx, P, S, D, look };
  if (walking) {
    if (P.scene === "road" && !bare) {
      pose(G, "walker", S.townsman, 7);
      if (await run.sleep(600)) pose(G, "walker", S.townsman, 6);
    }
    await road(X, side, G);
  } else {
    const leg = legOf(G);
    await castPass(run, { legs: G.card ? [leg] : null, speed: P.speed, stand: 6, jump: 4 }, (C) => SCENE[P.scene](X, C, G, leg));
  }
  await run.sleep(1200);
}

defineSeason({
  id: "geissbock-de",
  name: "Geißbockversteigerung",
  aka: ["Geißbock", "Pfingstdienstag"],
  since: "0.3.3",
  cultures: ["germany"],
  date: DATE.westernEaster(51),
  region: ["Rhineland-Palatinate"],
  parts: { lead: 0, after: 0 },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", temperature: 18, phase: "dusk" },
    actor: { name: "the goat", select: '[data-sf-actor="goat"]' },
    decor: { name: "the stairway", id: "gb-stage", min: 1 },
  },
  internals: { ART, GB_PAL, GOAT, GB_MAN, GB_WOMAN, WARDEN, SOLDIER, CHILD, STAIR, ROPE, GB_H, GB_NEED, plan, layout, boxW, gbC, WINNER_PATH, SWING_KF, SWING_LAST, sprites },
});
} // end of the show's own code
}
