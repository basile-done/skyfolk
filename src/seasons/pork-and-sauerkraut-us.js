// pork-and-sauerkraut-us: New Year's pork and sauerkraut in Pennsylvania, 1 January (dawn and morning: a live pig roots forward along the cards while a hen behind it scratches backward and loses ground; afternoon: the lidded pot is brought to the family table; dusk and night: the pig asleep facing forward, the hen still facing the other way)
//
// The first dinner of the year, for luck: a pig roots forward, into the year
// ahead, while a chicken scratches backward, so no poultry is served. The
// pig is alive and well in every scene and never shares one with food; the
// pot stays closed.
//
// Scenes (plan(); the unit tests pin it down):
//   forward (dawn, morning): pig and hen drop onto a card, both heading
//     right. The pig trots snout down, roots, leaves turned earth, goes on to
//     the next card and off the screen. The hen reaches, rakes and slides
//     back each time, then flaps off the back of her card.
//   table (afternoon): indoors. The cook carries the lidded pot to a table
//     with mashed potatoes and applesauce, sets it down and sits.
//   rest (dusk, night, small hours): the pig sleeps facing right, the hen
//     behind it faces left (standing at dusk, roosting at night).
// Weather: rain and storm, dark mud and drops shaken off (storm: hurry);
// windy, the hen is pushed further back; snow, snow on both backs and white
// clods; freezing, breath; hot, only the cook sweats. The table is indoors.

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
  "...HHHHH....", "..HHHHHHH...", "..HHsssss...", "..Hsssskss..", "..HHssssss..", "...ssssss...", ".....ss.....", "....CCCC....", "...CCnnCC...", "..CCCnnCCC..", "..CCnnnnAAAs", "..CCnnnnCCCs", "...nnnnnn...", "...nnnnnn...",
];
const COOK_LEGS = [
  ["..LL....LL..", ".LL......LL.", ".LL......LL.", "LL........LL", ".BB......BBB"],
  ["....LLLL....", "....LLL.....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..LL.....LL.", "..BB.....BBB"],
  ["....LLLL....", ".....LLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];

const PIG_PAL = { ...PAL, p: "#f0a3ab", q: "#d4697a", h: "#f8c4c8", t: "#6e3b40" };
const HEN_PAL = { ...PAL, c: "#c8742f", d: "#94481c", e: "#553018", l: "#e39a4e", y: "#f2b233" };
const TABLE_PAL = { ...PAL, G: "#dfe6f0", H: "#aebbd0", J: "#d99a2b", P: "#7a569a", E: "#5b7b3a", M: "#f6e7a6", S: "#f3c65f", A: "#e2a53a", R: "#a8322c", Q: "#c9493c", U: "#33405a", i: "#c9c9cf" };
// The pig's frames: trot 0-3 (snout down), rooting 4-5, jump 6.
const ROOT = 4, PIG_JUMP = 6;
// The hen's: standing 0, reaching 1, raking 2 (the leg swept back), flapping 3, roosting 4.
const H_STAND = 0, H_REACH = 1, H_RAKE = 2, H_FLAP = 3, H_ROOST = 4;

// Turned earth where the pig has rooted, the marks the hen's claws leave
// ahead of her as she slides back, straw under the sleepers, a sleepy Z.
const CLOD = ["...bb...", ".bblbbb.", "bbbbbblb"];
const CLOD_SNOW = ["...nn...", ".nnnnnn.", "nnnnnnnn"];
const SCRATCH = ["b..b..b.", ".b..b..b"];
const STRAW = ["y...........................l...y", ".yl..y..................y..ly.y..", "ylylyylyylyylylyyylylyylylyylylyy"];
const ZED = ["nnnn", "..n.", ".n..", "nnnn"];
const STEAM = [".w.", "w..", ".w.", "..w", ".w."];

// The one who carries the pot, 14 x 19, facing right with the arms forward:
// walk 0-3, standing 4.
const C_STAND = 4;
// Its arms reach on to the pot's handle (two rows, two columns further).
const ARMS = { 10: "..CCnnnnAAAAAs", 11: "..CCnnnnCCCCCs" };
const COOK = COOK_LEGS.map((legs) => padTo(fr([...COOK_TOP, ...legs], ARMS), 14).map((r) => r.replace(/[CAHLB]/g, (ch) => ({ C: "u", A: "u", H: "a", L: "U", B: "k" })[ch])));

// The family table, 44 x 22: the carrier's chair at the left end, two seated,
// mashed potatoes, applesauce and the lidded pot. Frames: waiting (the chair
// empty, no pot), set (the pot down, the chair still empty), served, and two
// with one of the family bent to the plate.
const SEATS = [1, 10, 27];
const TOPS = [{ C: "E" }, { C: "J", H: "y" }, { C: "P", H: "i" }];
function seated(k, dip) {
  const t = TOPS[k], rows = BUST.map((r) => r.replace(/[CH]/g, (ch) => t[ch] || (ch === "H" ? "a" : ch)));
  return dip ? [blank(9, 1)[0], ...rows.slice(0, 11)] : rows;
}
function table(potOn, full, dip = -1) {
  let g = blank(44, 22);
  SEATS.forEach((x, k) => { g = k === 0 && !full ? stamp(g, CHAIR, x, 5) : stamp(g, seated(k, k === dip), x, 0); });
  g = stamp(g, ["n".repeat(44), "G".repeat(44), "G".repeat(44), "G".repeat(44), "G".repeat(44), "H".repeat(44)], 0, 10);
  for (let y = 16; y < 22; y++) g = dots(g, [[2, y, "b"], [3, y, "b"], [40, y, "b"], [41, y, "b"]]);
  g = stamp(g, MASH, 1, 7);
  g = stamp(g, APPLE, 32, 7);
  return potOn ? stamp(g, POT, POT_AT[0], POT_AT[1]) : g;
}
const POT_AT = [17, 6]; // on the table
const T_WAIT = 0, T_SET = 1, T_SERVED = 2;
const TABLE = [table(false, false), table(true, false), table(true, true), table(true, true, 1), table(true, true, 2)];

const PIG_SNOW = snowTop(PIG, { rel: true, maxRow: 4, skip: "qtk" });
const HEN_SNOW = snowTop(HEN, { rel: true, maxRow: 4, skip: "ry" });
const ASLEEP_SNOW = snowTop([PIG_ASLEEP], { rel: true, maxRow: 4, skip: "qtk" });
const ART = {
  pig: { frames: PIG, pal: PIG_PAL }, pigSnow: { frames: PIG_SNOW, ring: false, pal: PIG_PAL },
  asleep: { frames: [PIG_ASLEEP], pal: PIG_PAL }, asleepSnow: { frames: ASLEEP_SNOW, ring: false, pal: PIG_PAL },
  hen: { frames: HEN, pal: HEN_PAL }, henSnow: { frames: HEN_SNOW, ring: false, pal: HEN_PAL },
  clod: { frames: [CLOD, CLOD_SNOW], pal: HEN_PAL }, scratch: { frames: [SCRATCH], ring: false, pal: HEN_PAL },
  straw: { frames: [STRAW], ring: false, pal: HEN_PAL }, zed: { frames: [ZED], pal: PIG_PAL },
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
  return { wet, snow, earth: snow ? "#ffffff" : wet ? "#5a3b22" : "#8b5a2e", slide: windOf(ctx) >= 2 ? 16 : 10 };
}
// The cards the pig goes along: first one wide enough, then the next ones to
// its right (at most three), so it only ever goes forward. A card is
// { l, r, top, room }. → cards, or null without one.
const WALK_W = 150, PIG_ROOM = 44, PAIR = { w: 112, up: 38 };
function forwardCards(cards, pickFirst = 0) {
  const ok = cards.filter((c) => c.r - c.l >= WALK_W && !(c.room < PIG_ROOM)).sort((a, b) => Math.round((a.top - b.top) / 8) || a.l - b.l);
  if (!ok.length) return null;
  const left = Math.min(...ok.map((c) => c.l)), firsts = blankFirst(ok.filter((c) => c.l < left + 8), PAIR).slice(0, 2);
  const out = [firsts[pickFirst % firsts.length]];
  while (out.length < 3) {
    const a = out[out.length - 1];
    const near = (c) => c.l - a.r + Math.abs(c.top - a.top);
    const next = blankFirst(ok.filter((c) => c.l >= a.r - 8 && c.l - a.r < 160 && Math.abs(c.top - a.top) < 200).sort((m, n) => near(m) - near(n)), PAIR)[0];
    if (!next) break;
    out.push(next);
  }
  return out;
}
// Where the two start on the first leg: the pig ahead, the hen just behind its
// tail, with room behind her to lose.
const PAD = 34, BEHIND = 50;
function starts(leg) {
  const span = leg.x1 - leg.x0;
  const pig = leg.x0 + Math.min(130, Math.max(56, span * 0.45));
  return { pig: Math.min(pig, Math.max(leg.x0 + 40, leg.x1 - 20)), hen: Math.min(pig, Math.max(leg.x0 + 40, leg.x1 - 20)) - BEHIND };
}

// ---- the morning walk
const STEP = 24, RAKES = 7;
function forwardScene(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), w = walkWeather(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const found = forwardCards(DECOR.forPass(run.owner), run.psN);
  const legs = found ? found.map((c) => cardLeg(c, 1, PAD)) : null;
  return castPass(run, { side: 1, legs, speed: 34 * k, cycle: 560 / k }, async (C, L) => {
    // without a card: along the bottom edge of the screen
    const route = L || [{ c: null, x0: C.vw * 0.3, x1: C.vw + 40, y: innerHeight - 2 }];
    const g = route[0], at = starts(g), marks = [];
    const dirt = (x, y, o) => puff(run, x, y, { colour: w.earth, fixed: !L, ...o });
    const mark = async (sp, f, x, y, name) => {
      const el = await C.toss(sp, f, { x, y }, { x, y }, 0, 1, { keep: true, attrs: `data-look="${name}"` });
      // under the two, so nobody's feet are hidden
      if (el) { if (!L) el.dataset.sfFixed = ""; run.stage.insertBefore(el, pig.el); marks.push(el); }
    };
    const coat = (sp, mouth) => (el) => LOOKS.dress(run, el, look, { strips: { snow: sp }, sweat: false, mouth });
    const pig = C.actor(S.pig, "pig", { dress: coat(S.pigSnow, [24, 30]) });
    const hen = C.actor(S.hen, "hen", { dress: coat(S.henSnow, [14, 12]) });
    const breathe = (a) => { if (look.breath) breath(run, a.x + a.w / 2 - 2, a.y - a.h / 3, { fixed: !L }); };

    // onto a card from under the strip; along the bottom edge only fading in
    const arrive = (a, x) => {
      if (L) return C.drop(a, g, x, 1);
      C.place(a, x, g.y, 1);
      return C.move(a.el, [{ ...C.at(a, x, g.y), opacity: 0 }, { ...C.at(a, x, g.y), opacity: 1 }], 600);
    };
    const root = async () => {
      if (!(await C.hold([[pig, [ROOT, ROOT + 1], 1]], 300 / k, 150 / k))) return false;
      dirt(pig.x + pig.w / 2 - 6, pig.y - 1, { n: 6, spread: 16, dy: -8 });
      if (!(await C.hold([[pig, [ROOT, ROOT + 1], 1]], 450 / k, 150 / k))) return false;
      await mark(S.clod, w.snow ? 1 : 0, pig.x + pig.w / 2 - 6, pig.y + 1, "clod");
      if (w.wet) puff(run, pig.x, pig.y - pig.h + 6, { colour: "#9ad0ff", n: 5, spread: 22, fixed: !L });
      breathe(pig);
      return !C.halted;
    };
    // The pig: onto each card in turn, rooting as it goes, then off ahead.
    const forward = async () => {
      if (!(await arrive(pig, at.pig)) || !(await root())) return false;
      for (let i = 0; i < route.length; i++) {
        const leg = route[i];
        if (i) {
          if (!(await C.jump(pig, leg.x0, leg.y, 30 + Math.abs(leg.x0 - pig.x) * 0.15, PIG_JUMP))) return false;
          C.land(pig, leg);
          if (!(await root())) return false;
        }
        const end = L ? leg.x1 : Math.min(leg.x1, pig.x + 240);
        while (pig.x < end - 1) {
          if (!(await C.walk(pig, leg, Math.min(end, pig.x + STEP))) || !(await root())) return false;
        }
      }
      return C.jump(pig, C.vw + pig.w, pig.y + 100, 90, PIG_JUMP);
    };
    // The hen: behind the pig's tail, each rake of her feet sends her back.
    const backward = async () => {
      if (!(await C.wait(150)) || !(await arrive(hen, at.hen))) return false;
      const edge = g.c ? g.c.l + 8 : -Infinity;
      for (let n = 0; n < RAKES && hen.x > edge; n++) {
        C.pose(hen, H_REACH, 1);
        if (!(await C.wait(330 / k))) return false;
        await mark(S.scratch, 0, hen.x + 8, hen.y + 1, "scratch");
        C.pose(hen, H_RAKE, 1);
        dirt(hen.x - hen.w / 2 + 2, hen.y - 1, { n: 5, spread: 8, dx: -18, dy: -6 });
        const from = hen.x, to = Math.max(edge, from - w.slide);
        hen.x = to;
        if (!(await C.move(hen.el, [C.at(hen, from, hen.y), C.at(hen, to, hen.y)], 300 / k, "ease-out")) || !(await C.wait(200 / k))) return false;
        C.pose(hen, H_STAND, 1);
        if (w.wet && n % 2) puff(run, hen.x, hen.y - hen.h + 6, { colour: "#9ad0ff", n: 5, spread: 18, fixed: !L });
        if (n % 3 === 1) breathe(hen);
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
// The other scene's decoration leaves (fades) when the phase moves on.
function tidy(run, keep) {
  for (const key of ["table", "rest"]) {
    const d = run.ps && run.ps[key];
    if (key === keep || !d) continue;
    delete run.ps[key];
    if (!d.dead) DECOR.retire(d);
  }
}
// The card for a scene w px wide and h px tall (pure but for the measured
// ink): among those with the room, the one with the least drawn above it (the
// widest first among equals, so there is room to walk). → a card or null
function quietCard(cards, w, h, vh) {
  const ok = cards.filter((c) => c.r - c.l >= w + 8 && c.top < vh * 0.97 && !(c.room < h));
  let best = null, cost = Infinity;
  for (const c of byTop(ok, () => true)) {
    const k = blankCost(c, { w, up: h - 2 });
    if (k < cost || (k === cost && c.r - c.l > best.r - best.l)) { best = c; cost = k; }
  }
  return best;
}
// One card for a scene, made once per window.
function sceneOn(run, key, w, h, data, draw) {
  const P = run.ps || (run.ps = {});
  if (P[key] && !P[key].dead) return P[key];
  const cards = DECOR.forDecor(run.owner);
  const c = quietCard(cards, w, h, innerHeight) || upperCards(cards, w, 1)[0];
  if (!c) return null;
  return (P[key] = run.decorate({
    id: key, zone: "top-right", w, h, inset: 10, sink: 2, data: { el: c.el, ...data },
    pick: (list, d) => list.filter((k) => k.el === d.data.el),
    draw, grow: (box) => fadeIn(box),
  }));
}
// A small picture that drifts up and fades, again and again (steam, a Z),
// inside its decoration's box.
function drift(run, el, i, ms, dx, up) {
  run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0 }, { transform: `translate(${dx / 2}px,${-up / 2}px)`, opacity: 1, offset: 0.4 }, { transform: `translate(${dx}px,${-up}px)`, opacity: 0 }],
    { duration: ms, delay: (i * ms) / 2, iterations: Infinity, fill: "backwards" });
}

// ---- the afternoon table
// Where the carrier's chair goes: at the end with more of the card beside it.
const flipFor = (box, card) => box.x - card.left < card.left + card.width - (box.x + box.w);
// The carrier's walk (pure): towards the table from its chair end, stopping
// short of it, from up to 70 px further out (never off the screen) → { d, stop, from }.
const SHORT = 40, WALK = 70;
function carry(box, flip, vw) {
  const d = flip ? -1 : 1, stop = d > 0 ? box.x - SHORT : box.x + box.w + SHORT;
  return { d, stop, from: Math.min(vw - 16, Math.max(16, stop - d * WALK)) };
}
function drawTable(run) {
  return (box) => {
    const S = sprites(), D = box.data;
    D.flip = flipFor(box, box.card);
    const x = (c) => (D.flip ? box.w - c : c);
    let html = frameHtml(S.table, D.frame, 0, 0, { attrs: 'data-k="table"', flip: D.flip });
    const potted = D.frame >= T_SET, cx = x((POT_AT[0] + 7) * 2);
    if (potted) for (let i = 0; i < 2; i++) html += imgHtml(S.steam, cx - S.steam.w / 2 + (i ? 5 : -5), POT_AT[1] * 2 - 8, { attrs: `data-k="steam" data-i="${i}"` });
    box.el.innerHTML = html;
    box.el.querySelectorAll('[data-k="steam"]').forEach((el, i) => drift(run, el, i, 2200, i ? 3 : -3, 8));
  };
}
function setTable(d, f) {
  if (!d || d.dead || d.data.frame === f) return;
  d.data.frame = f;
  DECOR.redraw(d);
}
// The carrier brings the lidded pot: walks up, sets it down, sits. Cut short,
// the pot is not on the table and is brought again next time.
function serve(run, ctx, d, box) {
  const S = sprites(), look = LOOKS.of(ctx, { indoor: true }), p = carry(box, d.data.flip, innerWidth), y = box.card.top - (box.card.cap ? 2 : 0);
  const g = { c: box.card, x0: p.from, x1: p.stop, y };
  return castPass(run, { side: p.d, legs: [g], speed: 40, cycle: 560 }, async (C) => {
    let held;
    const a = C.actor(S.cook, "cook", { dress: (el) => { LOOKS.dress(run, el, look, { glow: 60 }); held = run.wear(el, S.pot, 30, 14, "pot"); } });
    C.place(a, p.from, y, p.d);
    C.pose(a, C_STAND, p.d);
    if (!(await C.move(a.el, [{ ...C.at(a, p.from, y), opacity: 0 }, { ...C.at(a, p.from, y), opacity: 1 }], 600))) return;
    if (!(await C.walk(a, g, p.stop))) return;
    C.pose(a, C_STAND, p.d);
    if (!(await C.wait(500))) return;
    // the pot, from her hands onto the table
    const tx = box.x + (d.data.flip ? box.w - (POT_AT[0] + 7) * 2 : (POT_AT[0] + 7) * 2), ty = box.y + (POT_AT[1] + POT.length + 2) * 2;
    held.remove();
    const flying = await C.toss(S.pot, 0, { x: p.stop + p.d * 30, y: y - 8 }, { x: tx, y: ty }, 14, 700, { keep: true, attrs: 'data-look="pot-moving"' });
    if (!flying || d.dead) return;
    setTable(d, T_SET);
    flying.remove();
    if (!(await C.wait(500))) return;
    setTable(d, T_SERVED);
    await C.move(a.el, [{ ...C.at(a, a.x, y), opacity: 1 }, { ...C.at(a, a.x + p.d * 16, y), opacity: 0 }], 500);
  });
}
async function tableScene(run, ctx) {
  const S = sprites();
  const d = sceneOn(run, "table", S.table.w, S.table.h, { frame: T_WAIT, flip: false }, drawTable(run));
  if (!d || !(await run.sleep(1100)) || d.dead) return;
  const box = firstBox(d);
  if (!box) return;
  // the pot is down already: the chair is taken (no second pot)
  if (d.data.frame === T_SET) setTable(d, T_SERVED);
  if (d.data.frame === T_WAIT) {
    // a card only for decorations carries no figure: the table stands served
    if (DECOR.forPass(run.owner).some((c) => c.el === d.data.el)) await serve(run, ctx, d, box);
    else setTable(d, T_SERVED);
    if (!(await run.sleep(3500))) return;
    return;
  }
  // at the table: now one, now another bends to the plate
  for (let i = 0; i < 6; i++) {
    if (!(await run.sleep(900)) || d.dead) return;
    setTable(d, T_SERVED + 1 + ((i >> 1) % 2));
    if (!(await run.sleep(600)) || d.dead) return;
    setTable(d, T_SERVED);
  }
}

// ---- asleep
// Inside the box: the hen at the back, facing the other way, the pig on its
// straw facing forward (pure).
const REST_W = 112, REST_H = 48, HEN_GAP = 6;
function restAt() {
  const size = (k) => ({ w: (ART[k].frames[0][0].length + 2) * 2, h: (ART[k].frames[0].length + 2) * 2 });
  const P = size("asleep"), H = size("hen");
  return { hen: [0, REST_H - H.h], pig: [H.w + HEN_GAP, REST_H - P.h], pigW: P.w, henW: H.w };
}
function drawRest(run) {
  return (box) => {
    const S = sprites(), D = box.data, k = restAt(), snow = box.ctx && box.ctx.family === "snow";
    const henF = D.roost ? H_ROOST : H_STAND, [hx, hy] = k.hen, [px, py] = k.pig;
    let html = `<div data-k="sleeper" style="position:absolute;left:${px}px;top:${py}px;transform-origin:50% 100%">`
      + frameHtml(S.asleep, 0, 0, 0, { attrs: 'data-k="pig"' }) + (snow ? frameHtml(S.asleepSnow, 0, 0, 0, { attrs: 'data-look="snow"' }) : "") + "</div>";
    // the straw it lies on, its stalks in front of the pig's belly
    html += imgHtml(S.straw, px - 2, REST_H - S.straw.h, { attrs: 'data-k="straw"' });
    html += frameHtml(S.hen, henF, hx, hy, { attrs: 'data-k="hen"', flip: true });
    if (snow) html += frameHtml(S.henSnow, henF, hx, hy, { attrs: 'data-look="snow"', flip: true });
    for (let i = 0; i < 2; i++) html += imgHtml(S.zed, px + k.pigW - 20, py - 2, { attrs: `data-k="zed" data-i="${i}"` });
    box.el.innerHTML = html;
    run.fx(box.el.querySelector('[data-k="sleeper"]'), [{ transform: "scale(1,1)" }, { transform: "scale(1,1.06)" }, { transform: "scale(1,1)" }], { duration: 3200, iterations: Infinity, easing: "ease-in-out" });
    box.el.querySelectorAll('[data-k="zed"]').forEach((el, i) => drift(run, el, i, 3000, 10, 14));
  };
}
async function restScene(run, ctx, p) {
  const d = sceneOn(run, "rest", REST_W, REST_H, { roost: p.roost }, drawRest(run));
  if (d && !d.dead && d.data.roost !== p.roost) {
    d.data.roost = p.roost;
    DECOR.redraw(d);
  }
  await run.sleep(12000);
}
const SCENES = { forward: forwardScene, table: tableScene, rest: restScene };

// ---- one sequence
async function porkAndSauerkraut(run, ctx) {
  const n = run.psN || 0;
  const p = plan(ctx);
  tidy(run, p.scene);
  if (!(await run.settle(1500))) return;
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
    ART, PIG, PIG_ASLEEP, HEN, COOK, TABLE, POT, table, SEATS, POT_AT,
    plan, walkWeather, forwardCards, quietCard, starts, carry, flipFor, restAt, sprites,
    ROOT, PIG_JUMP, H_STAND, H_REACH, H_RAKE, H_FLAP, H_ROOST, C_STAND, T_WAIT, T_SET, T_SERVED, PAD, BEHIND, REST_W,
  },
});
