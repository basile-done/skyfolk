// Skyfolk 0.3.2, show file "pork-and-sauerkraut-us": built from src/seasons/pork-and-sauerkraut-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "pork-and-sauerkraut-us";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankCost, blankFirst, breath, byTop, cardLeg, castPass, defineSeason, dots, evening, fadeIn, firstBox, fr, frameHtml, imgHtml, lazyArt, onCardEl, out, padTo, puff, px, route, setDecor, shown, snowTop, stamp, sweat, windOf } = K;
{ // the show's own code
// pork-and-sauerkraut-us: New Year's pork and sauerkraut in Pennsylvania, 1 January (dawn and morning: a live pig roots forward along the cards while a hen behind it scratches backward and loses ground; afternoon: the lidded pot is brought to the family table; dusk and night: the pig asleep facing forward, the hen still facing the other way)
//
// The first dinner of the year, for luck: a pig roots forward, into the year
// ahead, while a chicken scratches backward, so no poultry is served. The
// pig is alive and well in every scene and never shares one with food; the
// pot stays closed.
//
// Scenes (plan(); the unit tests pin it down):
//   forward (dawn, morning): pig and hen drop onto a card, both heading
//     right. The pig trots snout down, roots, leaves one long furrow of dug
//     ground, goes on to the next card and off ahead. The hen reaches, rakes and slides
//     back each time, then flaps off the back of her card.
//   table (afternoon): indoors. The cook carries the lidded pot to a table
//     with mashed potatoes and applesauce, sets it down and sits.
//   rest (dusk, night, small hours): the pig sleeps facing right, the hen
//     behind it faces left (standing at dusk, roosting at night).
// Without a card for it (none, or all too narrow, or one row under the
// strip) each scene plays whole along the bottom edge of the screen.
// Weather: rain and storm, a dark wet furrow and drops shaken off (storm:
// hurry); windy, the hen is pushed further back; snow, snow on both backs and
// snow turned up; freezing, breath; hot, only the cook sweats. The table is
// indoors.

// ---- art
const PIG = [
  ["..............................", ".................o............", "........pppppppp.oqo..........", ".qq...phhhhhhhpppoqqoo........", "q.q.pphhpppppppppoqpqqo.......", "q..ppppppppppppppoqppqqo......", ".qqpppppppppppppppoqqoooo.....", "..pppppppppppppppqpoopppp.....", "..ppppppppppppppqppppwppp.....", "...pppppppppppppqppppkpppp....", "....ppppppppppppqppppppppp....", "....pppqqpppppppqppppppppoooo.", "....pp.qqppppppppqppppppoqqqqo", "....pp.qq.....pp.qppppppoqqqqo", "...pp...qq.....ppq.pppppoqkqko", "...pp...qq.....ppq......oqqqqo", "...tt...tt.....ttt.......oooo.", "...tt...tt.....ttt............"],
  ["..............................", ".................o............", "........pppppppp.oqo..........", ".qq...phhhhhhhpppoqqoo........", "q.q.pphhpppppppppoqpqqo.......", "q..ppppppppppppppoqppqqo......", ".qqpppppppppppppppoqqoooo.....", "..pppppppppppppppqpoopppp.....", "..ppppppppppppppqppppwppp.....", "...pppppppppppppqppppkpppp....", "....ppppppppppppqppppppppp....", ".....ppqppppppppqppppppppoooo.", ".....ppqpppppppppqppppppoqqqqo", ".....ppq.......pp.ppppppoqqqqo", ".....ppq.......pp..pppppoqkqko", ".....ppt.......tt.......oqqqqo", ".....ttt.......tt........oooo.", ".....tt........tt............."],
  ["..............................", ".................o............", "........pppppppp.oqo..........", ".qq...phhhhhhhpppoqqoo........", "q.q.pphhpppppppppoqpqqo.......", "q..ppppppppppppppoqppqqo......", ".qqpppppppppppppppoqqoooo.....", "..pppppppppppppppqpoopppp.....", "..ppppppppppppppqppppwppp.....", "...pppppppppppppqppppkpppp....", "....ppppppppppppqppppppppp....", "....qqppppppppqqqppppppppoooo.", "....qq.pppppppqqpqppppppoqqqqo", "....qq.pp.....qq.pppppppoqqqqo", "...qq...pp.....qpp.pppppoqkqko", "...qq...pp.....qpp......oqqqqo", "...tt...tt.....ttt.......oooo.", "...tt...tt.....ttt............"],
  ["..............................", ".................o............", "........pppppppp.oqo..........", ".qq...phhhhhhhpppoqqoo........", "q.q.pphhpppppppppoqpqqo.......", "q..ppppppppppppppoqppqqo......", ".qqpppppppppppppppoqqoooo.....", "..pppppppppppppppqpoopppp.....", "..ppppppppppppppqppppwppp.....", "...pppppppppppppqppppkpppp....", "....ppppppppppppqppppppppp....", ".....qppppppppppqppppppppoooo.", ".....qpppppppppppqppppppoqqqqo", ".....qpp.......pp.ppppppoqqqqo", ".....qpp.......pp..pppppoqkqko", ".....qtt.......pp.......oqqqqo", ".....ttt.......tt........oooo.", ".....tt........tt............."],
  ["..............................", ".................o............", "........pppppppp.oqo..........", ".qq...phhhhhhhpppoqqoo........", "q.q.pphhpppppppppoqpqqo.......", "q..ppppppppppppppoqppqqo......", ".qqpppppppppppppppoqqoooo.....", "..pppppppppppppppqpoopppp.....", "..ppppppppppppppqppppwppp.....", "...pppppppppppppqppppkpppp....", "....ppppppppppppqppppppppp....", "....pppqqpppppppqppppppppoooo.", "....pp.qqppppppppqppppppoqqqqo", "....pp.qq.....pp.qppppppoqqqqo", "....pp.qq.....pp.qqpppppoqkqko", "....pp.qq.....pp.qq.....oqqqqo", "....tt.tt.....tt.tt......oooo.", "....tt.tt.....tt.tt..........."],
  ["..............................", "..............................", "........pppppppp.o............", ".qq...phhhhhhhpppoqo..........", "q.q.pphhpppppppppoqqoo........", "q..ppppppppppppppoqpqqo.......", ".qqppppppppppppppoqppqqo......", "..ppppppppppppppppoqqoooo.....", "..pppppppppppppppqpoopppp.....", "...pppppppppppppqppppwppp.....", "....ppppppppppppqppppkpppp....", "....pppqqpppppppqppppppppp....", "....pp.qqpppppppqppppppppoooo.", "....pp.qq.....pp.qppppppoqqqqo", "....pp.qq.....pp.qppppppoqqqqo", "....pp.qq.....pp.qqpppppoqkqko", "....tt.tt.....tt.tt.....oqqqqo", "....tt.tt.....tt.tt......oooo."],
  ["..............................", ".................o............", "........pppppppp.oqo..........", ".qq...phhhhhhhpppoqqoo........", "q.q.pphhpppppppppoqpqqo.......", "q..ppppppppppppppoqppqqo......", ".qqpppppppppppppppoqqoooo.....", "..pppppppppppppppqpoopppp.....", "..ppppppppppppppqppppwppp.....", "...pppppppppppppqppppkpppp....", "....ppppppppppppqppppppppp....", "...pppqqppppppppqppppppppoooo.", "...pp.qqpppppppppqppppppoqqqqo", "...pp.qq.......pptppppppoqqqqo", ".tt.tt...........ttpppppoqkqko", ".tt.tt..................oqqqqo", ".........................oooo.", ".............................."],
];
const PIG_ASLEEP = [
  ".................o............", ".................oqo..........", ".................oqqoo........", ".......hhhhhhhpppoqpqqo.......", ".qq..ppppppppppppoqppqqo......", "q.q.pppppppppppppqoqqoooo.....", "q..pppppppppppppqppppppppp....", ".qqpppppppppppppqpppkkkppoooo.", "..ppppppppppppppqpppppppopqqqo", "...pppppppppppppqpppppppoqqqqo", "...ppppppppppppppqppppppoqkqko", "...pppppttppppppppppppppoqqqqo", "...pppppttpqqqqqqpptt..ppoooo.",
];
const HEN = [
  ["...........rr....", ".ee.......rrrr...", ".eee.......ccc...", "eedee.....cckcyy.", "edeeee...cccccy..", ".edddeeccccccr...", "..edddcccccccr...", "..cccdddddcccc...", "..ccdlllldccc....", "..cccdllldccc....", "...cccdddccc.....", "....ccccccc......", "......y..y.......", "......y..y.......", "......yyyyyy....."],
  [".ee..............", ".eee.............", "eedee............", "edeeee...........", ".edddee..........", "..edddccccc......", "..cccdddddccrr...", "..ccdlllldcccrrr.", "..cccdllldccccc..", "..ccccdddcccckcc.", "...ccccccccccccyy", ".....cyccy..cycy.", "......y...yyyy...", "......y......y...", "......yyy........"],
  [".ee..............", ".eee.............", "eedee............", "edeeee...........", ".edddee..........", "..edddcccc.......", "...ccdddddccrr...", "..ccdlllldcccrrr.", "..cccdllldccccc..", "..ccccdddcccckcc.", "...ccccccccccccyy", "....cyccyc..crcy.", "y..yy...y........", ".yy.....y........", "yyy.....yyy......"],
  ["...........rr....", ".ee.......rrrr...", ".eee.dd....ccc...", "eedeeddd..cckcyy.", "edeeedlldcccccy..", ".edddedlldcccr...", "..edddcdddcccr...", "..cccdddddcccc...", "..ccdlllldccc....", "..cccdllldccc....", "...cccdddccc.....", "....ccccccc......", ".....y..y........", "....yy.yy........", "................."],
  [".................", ".................", ".................", ".................", "...........rr....", ".ee.......rrrr...", ".eee......cccc...", "eedee.....ckkcyy.", "edeeeeccccccccy..", ".edddeeccccccr...", "..edddddddcccc...", ".cccdlllldcccc...", "..cccdllldccc....", "..ccccdddcccc....", "....ccccccc......"],
];
const BUST = [
  "..HHHHH..", ".HHHHHHH.", ".HsssssH.", ".sksssks.", ".sssssss.", "..ssdss..", "...sss...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC", "CCCCCCCCC", "CCCCCCCCC",
];
const CHAIR = [
  "bbbbbbbbb", "b.......b", "b.bbbbb.b", "b.......b", "b.bbbbb.b", "b.......b", "bbbbbbbbb",
];
const POT = [
  ".....kk.....", "...RQQRRR...", ".RQQRRRRRRR.", "kkkkkkkkkkkk", "kRQRRRRRRRRk", "kRQRRRRRRRRk", ".RRRRRRRRRR.", "..RRRRRRRR..",
];
const MASH = [
  "....ooo....", "..ooMMMoo..", ".oMMMyMMMo.", "oMMMMMMMMMo", "ouuuuuuuuuo", ".ouuvuuuuo.", "..ooooooo..",
];
const APPLE = [
  "...........", "..ooooooo..", ".oSAAAAASo.", "oAASAAAAAAo", "oEEEEEEEEEo", ".oEEEEEEEo.", "..ooooooo..",
];
const COOK_TOP = [
  "...aaaaa....", "..aaaaaaa...", "..aasssss...", "..asssskss..", "..aassssss..", "...ssssss...", ".....ss.....", "....uuuu....", "...uunnuu...", "..uuunnuuu..", "..uunnnnuuus", "..uunnnnuuus", "...nnnnnn...", "...nnnnnn...",
];
const COOK_LEGS = [
  ["..UU....UU..", ".UU......UU.", ".UU......UU.", "UU........UU", ".kk......kkk"],
  ["....UUUU....", "....UUU.....", "....UUU.....", "....UU......", "....kkk....."],
  ["...UU..UU...", "...UU...UU..", "..UU.....UU.", "..UU.....UU.", "..kk.....kkk"],
  ["....UUUU....", ".....UUU....", ".....UU.....", ".....UU.....", ".....kkk...."],
  ["...UU..UU...", "...UU..UU...", "...UU..UU...", "...UU..UU...", "..kkk..kkk.."],
];

const PIG_PAL = { ...PAL, p: "#f0a3ab", q: "#d4697a", h: "#f8c4c8", t: "#6e3b40" };
const HEN_PAL = { ...PAL, c: "#c8742f", d: "#94481c", e: "#553018", l: "#e39a4e", y: "#f2b233", m: "#4a2c17", x: "#75502f", z: "#8ea6c6" };
const EARTH_PAL = { ...PAL, b: "#8b5a2e", d: "#5e3a1c", l: "#c99a63", e: "#5f9a3c", B: "#5a3b22", D: "#39240f", L: "#8a6a48", E: "#4c8038", z: "#b4c8e0" };
const TABLE_PAL = { ...PAL, G: "#dfe6f0", H: "#aebbd0", J: "#d99a2b", P: "#7a569a", E: "#5b7b3a", M: "#f6e7a6", S: "#f3c65f", A: "#e2a53a", R: "#a8322c", Q: "#c9493c", U: "#33405a", i: "#c9c9cf" };
// The pig's frames: trot 0-3 (snout down), rooting 4-5, jump 6.
const ROOT = 4, PIG_JUMP = 6;
// The hen's: standing 0, reaching 1, raking 2 (the leg swept back), flapping 3, roosting 4.
const H_STAND = 0, H_REACH = 1, H_RAKE = 2, H_FLAP = 3, H_ROOST = 4;

// The ground the pig has dug: a flat furrow cut into the card's edge, torn
// grass and crumbs along it. Two pieces that join (STEP apart, two columns
// over each other), dry, wet, and in snow (snow heaved aside, the earth in
// the cut); the rows from EDGE on lie below the edge.
const FURROW = [
  ["....e.......e.", "..e.ee..b..ee.", "..eeeb.bbl.eeb", ".bbbdbblbbdbbb", "bdbbbddbbbldbb", ".ddlddddbbddd.", "...dd....ddd.."],
  [".......e......", ".b..e..ee...b.", "bbl.eeee.b.bbl", "bbbdbbbbdbblbb", "bbldbbdbbbddbb", ".dddbdddldddd.", "..ddd...dd...."],
];
const FURROW_SNOW = [
  ["..nn.....nn...", ".nnnnn..nnnnn.", "nnnznnnnnznnnn", "nzbznnnzbbznnz", "bbdbzzbbdbbzbb", ".ddlddddbbddd.", "...dd....ddd.."],
  [".....nnn......", ".nn.nnnnn..nn.", "nnnnnnznnnnnnn", "zbbznzbbznnnzb", "bbdbzbdbbzzbbb", ".dddbdddldddd.", "..ddd...dd...."],
];
const EDGE = 3, FURROWS = [...FURROW, ...FURROW.map((f) => f.map((r) => r.toUpperCase())), ...FURROW_SNOW];
// The marks the hen's claws leave ahead of her as she slides back, dry, wet
// and in snow (walkWeather's ground); straw under the sleepers.
const SCRATCHES = ["b", "m", "z"].map((c) => ["b..b..b.", ".b..b..b"].map((r) => r.replace(/b/g, c)));
const STRAW = ["y...........................l...y", ".yl..y..................y..ly.y..", "ylylyylyylyylylyyylylyylylyylylyy"];
const STEAM = [".w.", "w..", ".w.", "..w", ".w."];

// The one who carries the pot, 14 x 19, facing right with the arms forward:
// walk 0-3, standing 4.
const C_STAND = 4;
// Its arms reach on to the pot's handle (two rows, two columns further).
const ARMS = { 10: "..uunnnnuuuuus", 11: "..uunnnnuuuuus" };
const COOK = COOK_LEGS.map((legs) => padTo(fr([...COOK_TOP, ...legs], ARMS), 14));

// The family table, 44 x 22: the carrier's chair at the left end, two seated,
// a plate for each, the lidded pot, mashed potatoes and applesauce. Frames:
// waiting (the chair empty, no pot), set (the pot down, the chair still
// empty), served, and two with one of the family bent to the plate. The first
// seat is the carrier's: the same hair, blue and apron.
const SEATS = [1, 23, 34];
const TOPS = [{ C: "u", H: "a" }, { C: "J", H: "y" }, { C: "P", H: "i" }];
const PLATE = ["UnnnnnU", ".UUUUU."];
function seated(k, dip) {
  const rows = BUST.map((r) => r.replace(/[CH]/g, (ch) => TOPS[k][ch])), dressed = k ? rows : stamp(rows, ["nnn", "nnn", "nnn", "nnn"], 3, 8);
  return dip ? [blank(9, 1)[0], ...dressed.slice(0, 11)] : dressed;
}
const POT_AT = [10, 5]; // on the table
function table(potOn, full, dip = -1) {
  let g = blank(44, 22);
  SEATS.forEach((x, k) => { g = k === 0 && !full ? stamp(g, CHAIR, x, 5) : stamp(g, seated(k, k === dip), x, 0); });
  g = stamp(g, ["n".repeat(44), ...Array(5).fill("G".repeat(44)), "H".repeat(44)], 0, 10);
  for (let y = 17; y < 22; y++) g = dots(g, [[2, y, "b"], [3, y, "b"], [40, y, "b"], [41, y, "b"]]);
  g = stamp(g, MASH, 22, 6);
  g = stamp(g, APPLE, 33, 6);
  if (potOn) g = stamp(g, POT, POT_AT[0], POT_AT[1]);
  for (const x of SEATS) g = stamp(g, PLATE, x + 1, 14);
  return g;
}
const T_WAIT = 0, T_SET = 1, T_SERVED = 2;
const TABLE = [table(false, false), table(true, false), table(true, true), table(true, true, 1), table(true, true, 2)];

const PIG_SNOW = snowTop(PIG, { rel: true, maxRow: 4, skip: "qtk" });
const HEN_SNOW = snowTop(HEN, { rel: true, maxRow: 4, skip: "ry" });
const ASLEEP_SNOW = snowTop([PIG_ASLEEP], { rel: true, maxRow: 4, skip: "qtk" });
const ART = {
  pig: { frames: PIG, pal: PIG_PAL }, pigSnow: { frames: PIG_SNOW, ring: false, pal: PIG_PAL },
  asleep: { frames: [PIG_ASLEEP], pal: PIG_PAL }, asleepSnow: { frames: ASLEEP_SNOW, ring: false, pal: PIG_PAL },
  hen: { frames: HEN, pal: HEN_PAL }, henSnow: { frames: HEN_SNOW, ring: false, pal: HEN_PAL },
  furrow: { frames: FURROWS, ring: false, pal: EARTH_PAL }, scratch: { frames: SCRATCHES, ring: false, pal: HEN_PAL },
  straw: { frames: [STRAW], ring: false, pal: HEN_PAL },
  steam: { frames: [STEAM], pal: TABLE_PAL },
  cook: { frames: COOK, pal: TABLE_PAL }, pot: { frames: [POT], pal: TABLE_PAL },
  table: { frames: TABLE, pal: TABLE_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests check it)
// forward: dawn and morning. table: the afternoon. rest: dusk, the evening and
// the small hours (the hen still up at dusk, roosting after).
function plan(ctx) {
  if (ctx.phase === "dawn" || ctx.phase === "morning") return { scene: "forward" };
  if (ctx.phase === "afternoon") return { scene: "table" };
  return { scene: "rest", roost: ctx.phase === "night" };
}
// What the sky changes in the morning walk.
function walkWeather(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm", snow = ctx.family === "snow";
  return { wet, ground: snow ? 2 : wet ? 1 : 0, earth: snow ? "#ffffff" : wet ? "#5a3b22" : "#8b5a2e", slide: windOf(ctx) >= 2 ? 16 : 10 };
}
// The cards the pig goes along: first one wide enough for the two, then the next ones to
// its right, so it only ever goes forward: the nearest one, about level with
// it and not at the foot of the screen (vh), whatever is drawn above it (the
// pig crosses it from end to end). No further card once the way is
// long enough (WAY px), so the pass stays short. A card is { l, r, top, room }. → cards, or null without one.
const WAY = 520, WALK_W = 150, NEXT_W = 130, PIG_ROOM = 44, LEVEL = 100, PAIR = { w: 112, up: 38 };
function forwardCards(cards, pickFirst = 0, vh = Infinity) {
  const all = cards.filter((c) => c.r - c.l >= NEXT_W && !(c.room < PIG_ROOM)).sort((a, b) => Math.round((a.top - b.top) / 8) || a.l - b.l), ok = all.filter((c) => c.r - c.l >= WALK_W);
  if (!ok.length) return null;
  const left = Math.min(...ok.map((c) => c.l)), firsts = blankFirst(ok.filter((c) => c.l < left + 8), PAIR).slice(0, 2);
  const out = [firsts[pickFirst % firsts.length]];
  while (out.length < 2 && out[0].r - out[0].l < WAY) {
    const a = out[out.length - 1];
    const near = (c) => c.l - a.r + Math.abs(c.top - a.top);
    const next = all.filter((c) => c.l >= a.r - 8 && c.l - a.r < 160 && Math.abs(c.top - a.top) < LEVEL && c.top < vh * 0.9)
      .reduce((best, c) => (best && near(best) <= near(c) ? best : c), null);
    if (!next) break;
    out.push(next);
  }
  return out;
}
// Where the two start on the first leg: the pig ahead, the hen just behind its
// tail, with room behind her to lose.
const PAD = 34, BEHIND = 50;
function starts(leg) {
  const ahead = leg.x0 + Math.min(130, Math.max(56, (leg.x1 - leg.x0) * 0.45)), pig = Math.min(ahead, Math.max(leg.x0 + 40, leg.x1 - 20));
  return { pig, hen: pig - BEHIND };
}
// Where the pig roots on a leg from x on (pure): step by step beside the hen
// on the first card, once half way along the next.
const STEP = 24, STEPS = 6;
function rootsAt(x, end, first) {
  if (!first) return [Math.round((x + end) / 2)];
  const out = [];
  for (let at = x + STEP; out.length < STEPS && at <= end; at += STEP) out.push(at);
  return out;
}

// ---- the morning walk
const SPEED = 34, TROT = 90, RAKES = 9;
function forwardScene(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), w = walkWeather(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const found = forwardCards(DECOR.forPass(run.owner), run.psN, innerHeight);
  const legs = found ? found.map((c) => cardLeg(c, 1, PAD)) : null;
  return castPass(run, { side: 1, legs, speed: SPEED * k, cycle: 560 / k }, async (C, L) => {
    // without a card: along the bottom edge of the screen
    const route = L || [{ c: null, x0: C.vw * 0.3, x1: C.vw + 40, y: innerHeight - 2 }];
    const g = route[0], at = starts(g), marks = [];
    const dirt = (x, y, o) => puff(run, x, y, { colour: w.earth, fixed: !L, ...o });
    const mark = async (sp, f, x, y, name) => {
      const el = await C.toss(sp, f, { x, y }, { x, y }, 0, 1, { keep: true, attrs: `data-look="${name}" data-ground="${w.ground}"` });
      // under the two, so nobody's feet are hidden
      if (el) { if (!L) el.dataset.sfFixed = ""; run.stage.insertBefore(el, pig.el); marks.push(el); }
    };
    // the ground dug at the snout: the next piece of the furrow (two where
    // the pig digs once and goes on)
    let dug = 0;
    const dig = async (pieces) => {
      const x = pig.x + pig.w / 2 - 6, y = pig.y + (L ? (FURROW[0].length - EDGE) * 2 : 2);
      for (let i = 0; i < pieces; i++) await mark(S.furrow, w.ground * 2 + (dug++ % 2), x + (i - (pieces - 1) / 2) * STEP, y, "furrow");
    };
    const coat = (sp, mouth) => (el) => LOOKS.dress(run, el, look, { strips: { snow: sp }, sweat: false, mouth });
    const pig = C.actor(S.pig, "pig", { dress: coat(S.pigSnow, [24, 30]) });
    const hen = C.actor(S.hen, "hen", { dress: coat(S.henSnow, [14, 12]) });

    // onto a card from under the strip; along the bottom edge only fading in
    const arrive = (a, x) => {
      if (L) return C.drop(a, g, x, 1);
      C.place(a, x, g.y, 1);
      return C.move(a.el, [{ ...C.at(a, x, g.y), opacity: 0 }, { ...C.at(a, x, g.y), opacity: 1 }], 600);
    };
    const root = async (pieces) => {
      if (!(await C.hold([[pig, [ROOT, ROOT + 1], 1]], 300 / k, 150 / k))) return false;
      dirt(pig.x + pig.w / 2 - 6, pig.y - 1, { n: 6, spread: 16, dy: -8 });
      if (!(await C.hold([[pig, [ROOT, ROOT + 1], 1]], 450 / k, 150 / k))) return false;
      await dig(pieces);
      if (w.wet) puff(run, pig.x, pig.y - pig.h + 6, { colour: "#9ad0ff", n: 5, spread: 22, fixed: !L });
      return !C.halted;
    };
    // on at a trot, no rooting
    const trot = async (leg, x) => {
      pig.cycle = 360 / k;
      const ok = await C.walk(pig, leg, x, TROT * k);
      pig.cycle = 560 / k;
      return ok;
    };
    // The pig: onto each card in turn, rooting as it goes, then off ahead.
    const forward = async () => {
      if (!(await arrive(pig, at.pig)) || !(await root(1))) return false;
      for (let i = 0; i < route.length; i++) {
        const leg = route[i];
        if (i) {
          if (!(await C.jump(pig, leg.x0, leg.y, 30 + Math.abs(leg.x0 - pig.x) * 0.15, PIG_JUMP))) return false;
          C.land(pig, leg);
          if (!(await root(2))) return false;
        }
        for (const x of rootsAt(pig.x, leg.x1, !i)) {
          if (!(await (i ? trot(leg, x) : C.walk(pig, leg, x))) || !(await root(i ? 2 : 1))) return false;
        }
        if (pig.x < leg.x1 - 1 && !(await trot(leg, leg.x1))) return false;
      }
      // along the bottom edge it has trotted off already
      if (!L) return true;
      if (C.vw - pig.x < 160) return C.jump(pig, C.vw + pig.w, pig.y + 100, 90, PIG_JUMP);
      // far from the screen's side: a hop down ahead of the card, and gone
      C.pose(pig, PIG_JUMP, 1);
      const { x, y } = pig;
      return C.move(pig.el, [{ ...C.at(pig, x, y), opacity: 1 }, { ...C.at(pig, x + 40, y - 22), opacity: 1, offset: 0.4 }, { ...C.at(pig, x + 90, y + 34), opacity: 0 }], 900);
    };
    // The hen: behind the pig's tail, each rake of her feet sends her back.
    const backward = async () => {
      if (!(await C.wait(150)) || !(await arrive(hen, at.hen))) return false;
      const edge = g.c ? g.c.l + 8 : -Infinity;
      for (let n = 0; n < RAKES && hen.x > edge; n++) {
        C.pose(hen, H_REACH, 1);
        if (!(await C.wait(330 / k))) return false;
        await mark(S.scratch, w.ground, hen.x + 8, hen.y + 1, "scratch");
        C.pose(hen, H_RAKE, 1);
        dirt(hen.x - hen.w / 2 + 2, hen.y - 1, { n: 5, spread: 8, dx: -18, dy: -6 });
        const from = hen.x, to = Math.max(edge, from - w.slide);
        hen.x = to;
        if (!(await C.move(hen.el, [C.at(hen, from, hen.y), C.at(hen, to, hen.y)], 300 / k, "ease-out")) || !(await C.wait(200 / k))) return false;
        C.pose(hen, H_STAND, 1);
        if (w.wet && n % 2) puff(run, hen.x, hen.y - hen.h + 6, { colour: "#9ad0ff", n: 5, spread: 18, fixed: !L });
        if (!(await C.wait(300 / k))) return false;
      }
      // off the back of the card, still facing forward
      C.pose(hen, H_FLAP, 1);
      const x = hen.x, y = hen.y;
      return C.move(hen.el, [{ ...C.at(hen, x, y), opacity: 1 }, { ...C.at(hen, x - 22, y - 16), opacity: 1, offset: 0.35 }, { ...C.at(hen, x - 44, y + 34), opacity: 0 }], 800, "ease-in");
    };
    await Promise.all([forward(), backward()]);
    if (C.halted || run.dead) return;
    for (const el of marks) run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" });
    await C.wait(750);
    marks.forEach((el) => el.remove());
  });
}

// ---- decorations
// The other scene's decoration leaves (fades) when the phase moves on, and
// is gone before the next scene is drawn: the pig is never beside the pot.
async function tidy(run, keep) {
  const gone = [];
  for (const key of ["table", "rest"]) {
    const d = run.ps && run.ps[key];
    if (key === keep || !d) continue;
    delete run.ps[key];
    if (!d.dead) gone.push(DECOR.retire(d));
  }
  await Promise.all(gone);
}
// The card for a scene w px wide and h px tall (pure but for the measured
// ink): among those with the room (INSET px free at each side, as DECOR asks),
// the one with the least drawn above it (the widest first among equals, so
// there is room to walk). → a card or null
const INSET = 10;
function quietCard(cards, w, h, vh) {
  const ok = cards.filter((c) => c.r - c.l >= w + 2 * INSET && c.top < vh * 0.97 && !(c.room < h));
  let best = null, cost = Infinity;
  for (const c of byTop(ok, () => true)) {
    const k = blankCost(c, { w, up: h - 2 });
    if (k < cost || (k === cost && c.r - c.l > best.r - best.l)) { best = c; cost = k; }
  }
  return best;
}
// The decoration's box now, or null: also while the decorations are faded
// out (their boxes are of the measurement before).
const boxNow = (d) => (DECOR.state === "shown" ? firstBox(d) : null);
// One card for a scene, kept for the window as long as it is in view, else
// chosen again. What the scene has reached (data: a pot already served) goes
// along. reach: how far something in it rises above the box, px. → the decoration, or null without a card for it. Only cards a figure
// can walk on: one row right under the strip has none.
function sceneOn(run, key, w, h, data, draw, reach = 0) {
  const P = run.ps || (run.ps = { data: {} }), old = P[key], cards = DECOR.forPass(run.owner);
  if (old && !old.dead && cards.some((c) => c.el === old.data.el) && (DECOR.state !== "shown" || firstBox(old))) return old;
  delete P[key];
  const c = quietCard(cards, w, h + reach, innerHeight), D = P.data[key] || (P.data[key] = data);
  let d = null;
  if (c) {
    d = run.decorate({ id: key, zone: "top-right", w, h, inset: INSET, sink: 2, reach, data: Object.assign(D, { el: c.el }), pick: onCardEl(c.el), draw, grow: (box) => fadeIn(box) });
    if (!d.dead && DECOR.state === "shown" && !firstBox(d)) { DECOR.remove(d, false); d = null; }
  }
  if (old && !old.dead) DECOR.retire(old);
  return d && (P[key] = d);
}
// Wait ms beside a decoration; false as soon as its card has left the view
// (the next sequence chooses again) or the window is over.
async function stay(run, d, ms) {
  for (let t = 0; t < ms; t += 300) {
    if (!(await run.sleep(Math.min(300, ms - t))) || d.dead || (DECOR.state === "shown" && !firstBox(d))) return false;
  }
  return true;
}
// Without a card: the same scene fixed to the bottom edge of the screen, its
// box centred there, drawn by the decoration's own draw. It fades in, plays
// play(box), and fades out.
async function onGround(run, key, w, h, data, draw, play) {
  const el = document.createElement("div"), x = Math.round((innerWidth - w) / 2), y = innerHeight - h;
  el.dataset.sfFixed = "";
  el.dataset.look = `ground-${key}`;
  el.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  const box = { el, x, y, w, h, data, card: { left: 0, width: innerWidth, top: innerHeight - 2 } };
  run.stage.appendChild(el);
  try {
    draw(box);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900 });
    if (await play(box)) await run.move(el, [{ opacity: 1 }, { opacity: 0 }], 700);
  } finally { el.remove(); }
}
// Steam that drifts up and fades, again and again. It runs by the page's
// clock, so it goes on where it was when the table is drawn again.
function drift(run, el, i, ms, dx, up) {
  run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0 }, { transform: `translate(${dx / 2}px,${-up / 2}px)`, opacity: 1, offset: 0.4 }, { transform: `translate(${dx}px,${-up}px)`, opacity: 0 }],
    { duration: ms, delay: -((performance.now() + (i * ms) / 2) % ms), iterations: Infinity });
}

// ---- the afternoon table
// The carrier's walk to the table (pure): in from up to WALK px further out,
// the way the table faces (its empty chair at that end), stopping with the
// pot over the table's edge. All of it on the screen and walked forward, at
// least MIN_WALK px: the end with more of the card beside it, else the other
// one. → { flip, d, stop, from }, or null when neither has the room.
const REACH = 2, WALK = 70, MIN_WALK = 40, COOK_HALF = 16;
function carry(box, card, vw) {
  const more = box.x - card.left < card.left + card.width - (box.x + box.w);
  for (const flip of [more, !more]) {
    const d = flip ? -1 : 1, stop = flip ? box.x + box.w + REACH : box.x - REACH;
    const from = Math.min(vw - COOK_HALF, Math.max(COOK_HALF, stop - d * WALK));
    if ((stop - from) * d >= MIN_WALK) return { flip, d, stop, from };
  }
  return null;
}
// The steam starts STEAM_Y px down the box and rises STEAM_UP, so above the
// box by STEAM_REACH; POT_X: the middle of the pot, px from the chair's end.
const STEAM_Y = POT_AT[1] * 2 - 8, STEAM_UP = 8, STEAM_REACH = STEAM_UP - STEAM_Y;
const POT_X = (POT_AT[0] + 1 + POT[0].length / 2) * 2;
function drawTable(run) {
  return (box) => {
    const S = sprites(), D = box.data, walk = carry(box, box.card, innerWidth);
    D.flip = !!walk && walk.flip;
    const cx = D.flip ? box.w - POT_X : POT_X;
    let html = frameHtml(S.table, D.frame, 0, 0, { attrs: 'data-k="table"', flip: D.flip });
    if (D.frame >= T_SET) for (let i = 0; i < 2; i++) html += imgHtml(S.steam, cx - S.steam.w / 2 + (i ? 5 : -5), STEAM_Y, { attrs: `data-k="steam" data-i="${i}"` });
    box.el.innerHTML = html;
    box.el.querySelectorAll('[data-k="steam"]').forEach((el, i) => drift(run, el, i, 2200, i ? 3 : -3, STEAM_UP));
  };
}
// The carrier brings the lidded pot: walks up, sets it down, sits. set(f)
// shows a frame of the table (false once it is gone); g: the leg's card (null
// at the bottom edge). Cut short, the pot is not on the table and is brought
// again next time. → true when served
function serve(run, ctx, box, p, card, set) {
  const S = sprites(), look = LOOKS.of(ctx, { indoor: true }), y = box.card.top - (box.card.cap ? 2 : 0), g = { c: card, x0: p.from, x1: p.stop, y };
  return castPass(run, { side: p.d, legs: card ? [g] : null, speed: 34, cycle: 600 }, async (C) => {
    let held;
    const a = C.actor(S.cook, "cook", { dress: (el) => { LOOKS.dress(run, el, look, {}); held = run.wear(el, S.pot, 30, 14, "pot"); } });
    C.place(a, p.from, y, p.d);
    C.pose(a, C_STAND, p.d);
    if (!(await C.move(a.el, [{ ...C.at(a, p.from, y), opacity: 0 }, { ...C.at(a, p.from, y), opacity: 1 }], 600))) return;
    if (!(await C.walk(a, g, p.stop))) return;
    C.pose(a, C_STAND, p.d);
    if (!(await C.wait(400))) return;
    // from the hands on to the table just past them, a hand's breadth up
    const tx = box.x + (p.flip ? box.w - POT_X : POT_X), ty = box.y + (POT_AT[1] + POT.length + 2) * 2;
    held.remove();
    const down = await C.toss(S.pot, 0, { x: p.stop + p.d * 28, y: y - 6 }, { x: tx, y: ty }, 5, 600, { keep: true, attrs: 'data-look="pot-moving"' });
    if (!down) return;
    const ok = set(T_SET);
    down.remove();
    if (!ok || !(await C.wait(600))) return;
    set(T_SERVED);
    await C.move(a.el, [{ ...C.at(a, a.x, y), opacity: 1 }, { ...C.at(a, a.x + p.d * 15, y), opacity: 0 }], 500);
  });
}
// At the table: now one, now another bends to the plate.
async function meal(wait, set) {
  for (let i = 0; i < 6; i++) {
    if (!(await wait(900)) || !set(T_SERVED + 1 + ((i >> 1) % 2)) || !(await wait(600)) || !set(T_SERVED)) return false;
  }
  return true;
}
async function tableScene(run, ctx) {
  const S = sprites(), draw = drawTable(run), start = () => ({ frame: T_WAIT, flip: false });
  const d = sceneOn(run, "table", S.table.w, S.table.h, start(), draw, STEAM_REACH);
  if (!d) {
    return onGround(run, "table", S.table.w, S.table.h, start(), draw, async (box) => {
      const set = (f) => { box.data.frame = f; draw(box); return true; }, p = carry(box, box.card, innerWidth);
      if (!(await run.sleep(1100))) return false;
      if (!p) set(T_SERVED);
      else if (!(await serve(run, ctx, box, p, null, set))) return false;
      return meal((ms) => run.sleep(ms), set);
    });
  }
  const set = (f) => { setDecor(d, "frame", f); return !d.dead; };
  if (!(await stay(run, d, 1100)) || !(await run.settle(1500))) return;
  const box = boxNow(d);
  if (!box) return;
  if (d.data.frame === T_WAIT) {
    const p = carry(box, box.card, innerWidth);
    if (p && !(await serve(run, ctx, box, p, box.card, set))) return;
  }
  // the pot is down: the chair is taken (no second pot)
  if (set(T_SERVED)) await meal((ms) => stay(run, d, ms), set);
}

// ---- asleep
// Inside the box: the hen at the back, facing the other way, the pig on its
// straw facing forward (pure).
const REST_W = 112, REST_H = 38, HEN_GAP = 6;
function restAt() {
  const size = (k) => ({ w: (ART[k].frames[0][0].length + 2) * 2, h: (ART[k].frames[0].length + 2) * 2 });
  const P = size("asleep"), H = size("hen");
  return { hen: [0, REST_H - H.h], pig: [H.w + HEN_GAP, REST_H - P.h], pigW: P.w, henW: H.w };
}
function drawRest(run) {
  return (box) => {
    const S = sprites(), { roost, snow } = box.data, k = restAt();
    const henF = roost ? H_ROOST : H_STAND, [hx, hy] = k.hen, [px, py] = k.pig;
    let html = `<div data-k="sleeper" style="position:absolute;left:${px}px;top:${py}px;width:${k.pigW}px;height:${REST_H - py}px;transform-origin:50% 100%">`
      + frameHtml(S.asleep, 0, 0, 0, { attrs: 'data-k="pig"' }) + (snow ? frameHtml(S.asleepSnow, 0, 0, 0, { attrs: 'data-look="snow"' }) : "") + "</div>";
    // the straw it lies on, its stalks in front of the pig's belly
    html += imgHtml(S.straw, px - 2, REST_H - S.straw.h, { attrs: 'data-k="straw"' });
    html += frameHtml(S.hen, henF, hx, hy, { attrs: 'data-k="hen"', flip: true });
    if (snow) html += frameHtml(S.henSnow, henF, hx, hy, { attrs: 'data-look="snow"', flip: true });
    box.el.innerHTML = html;
    // slow breaths
    run.fx(box.el.querySelector('[data-k="sleeper"]'), [{ transform: "scale(1,1)" }, { transform: "scale(1,1.1)" }, { transform: "scale(1,1)" }], { duration: 3600, iterations: Infinity, easing: "ease-in-out" });
  };
}
async function restScene(run, ctx, p) {
  const now = { roost: p.roost, snow: ctx.family === "snow" }, draw = drawRest(run);
  const d = sceneOn(run, "rest", REST_W, REST_H, { ...now }, draw);
  if (!d) return onGround(run, "rest", REST_W, REST_H, now, draw, () => run.sleep(16000));
  // dusk to night, snow beginning or over: drawn anew
  if (d.data.roost !== now.roost || d.data.snow !== now.snow) {
    Object.assign(d.data, now);
    DECOR.redraw(d);
  }
  await stay(run, d, 12000);
}
const SCENES = { forward: forwardScene, table: tableScene, rest: restScene };

// ---- one sequence
async function porkAndSauerkraut(run, ctx) {
  const n = run.psN || 0;
  const p = plan(ctx);
  await tidy(run, p.scene);
  if (run.dead || !(await run.settle(1500))) return;
  await SCENES[p.scene](run, ctx, p);
  run.psN = n + 1;
}

defineSeason({
  id: "pork-and-sauerkraut-us",
  name: "New Year's pork and sauerkraut",
  since: "0.3.4",
  cultures: ["usa"],
  date: DATE.fixed(1, 1),
  region: "Pennsylvania",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: porkAndSauerkraut,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "pig", select: '[data-sf-actor="pig"]' },
  },
  internals: {
    ART, HEN, PIG_ASLEEP, TABLE, POT, POT_X, T_WAIT, T_SET, T_SERVED, BEHIND, REST_W, STEAM_REACH, EDGE, STEP, STEPS, SPEED, TROT, COOK_HALF,
    plan, walkWeather, forwardCards, quietCard, starts, rootsAt, carry, restAt,
  },
});
} // end of the show's own code
}
