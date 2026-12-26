// Skyfolk 0.3.4, show file "biikebrennen-de": built from src/seasons/biikebrennen-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "biikebrennen-de";
export const helpers = ["diary","embers","props","route","sea"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, EMBER_LEAN, LOOKS, PAL, boxesOf, castPass, defineSeason, diaryMark, diaryOf, emberFire, emberFrame, emberLit, emberSet, emberSmoke, emberSteps, fadeIn, fadeOut, firstBox, fr, frameHtml, glowHtml, grid, hl, innermost, lampsLit, lazyArt, legDir, line, mirror, nod, onCardEl, out, ownCard, pickCard, propDrop, propLeg, propLive, propSet, px, routeStepIn, routeStepOut, routeToCard, seaOn, setFrame, shadesAt, shadesOn, skyLook, smallHours, snowTop, stamp, steadyGlowHtml, tint, upperCards, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// biikebrennen-de: Biikebrennen on 21 February in Schleswig-Holstein (20 February: neighbours build a brushwood pile with dry firs beside the sea; 21 February: quiet visits, a small torch arrival, then a citizen's short address, the call, the beacon and its crowd, embers and a kale supper; 22 February: cold ash, a late walker and a free-morning walk)

// ---- art
const BI_PAL = {
  ...PAL, ...EMBER,
  c: "#59462f", t: "#806643", q: "#aa8b58", C: "#302820", f: "#315744", j: "#82966b",
  z: "#38566f", x: "#566b45", i: "#303d52", h: "#835563", N: "#243d55", I: "#47718a",
  R: "#c84b32",
};
const A_TOP = ["....HHHH....", "...HHHHHH...", "...HssssH...", "...Hsskss...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJs...", "..sJJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...LLLLLL..."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
];
const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." },
  { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}, { 6: "..JJJJJJJJss", 7: "..JJJJJJJ..." },
  { 1: ".s.HHHHHH.s.", 2: ".J.HssssH.J.", 3: ".J.Hsskss.J.", 4: "..J.ssss.J..", 6: "...JJJJJJ...", 7: "...JJJJJJ...", 8: "...JJJJJJ..." },
  { 7: "...JJJJJJJ..", 8: "..sJJJJJJJJs" }];
A_ARMS.push(A_ARMS[9]);
A_ARMS.push({ 6: "..JJJJJJJJ..", 7: "..JJJJJJJJ..", 8: "..sJJJJJJs.." });
const ADULT = A_ARMS.map((a, i) => [...fr(A_TOP, a), ...(i === 10 ? A_LEGS[0] : i === 11 ? ["...LLLLLL...", "...LL..LLLL.", "...LL...BBB.", "..BBB......."] : A_LEGS[i] || A_STAND)]);
const LONG = ADULT.map((f) => f.map((r, y) => (y === 4 || y === 5 ? r.slice(0, 3) + "H" + r.slice(4) : r)));
const K_TOP = ["...HHHH...", "..HHHHHH..", "..HssssH..", "..Hsskss..", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const K_LEGS = [["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["....LLL...", "....LL....", "....BBB..."], [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"]];
const K_ARMS = [{}, {}, {}, {}, { 5: "s.JJJJJJ.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, { 6: "..JJJJJJss", 7: "..JJJJJJ.." }, { 1: ".sHHHHHHs.", 2: ".JHssssHJ.", 3: ".JHsskssJ.", 4: "..JssssJ..", 7: "..JJJJJJ..", 8: "...JJJJ..." }, { 7: "..JJJJJJJ.", 8: "..sJJJJJJs" }];
K_ARMS.push(K_ARMS[9]); K_ARMS.push({});
const KIND = K_ARMS.map((a, i) => [...fr(K_TOP, a), ...(i === 10 ? K_LEGS[0] : i === 11 ? ["..LLLLLL..", "..LL..LLL.", ".BBB...BBB"] : K_LEGS[i] || K_STAND)]);
const STAND = 6, REACH = 7, UP = 8, CARRY = 9, SIT = 11;
const PEOPLE = {
  speaker: ["adult", "a", "i", "k"], builder: ["adult", "b", "z", "z"], builder2: ["long", "l", "x", "x"],
  villager: ["adult", "b", "u", "k"], woman: ["long", "a", "h", "k"], elder: ["adult", "j", "a", "k"], child: ["child", "a", "y", "u"],
};
const GRIDS = { adult: ADULT, long: LONG, child: KIND };
const people = (who) => { const [g, H, J, L] = PEOPLE[who]; return tint(GRIDS[g], { H, J, L, B: "k" }); };

const BRUSH = ["t..q..c..t.", ".tqcctqctq.", "tqcctqctqcc", ".ctqqcctqq.", "..t..c..q.."];
const firArt = () => {
  const g = grid(23, 13);
  for (let x = 4; x < 23; x++) {
    const half = Math.min(5, Math.floor((22 - x) / 3));
    for (let y = 6 - half; y <= 6 + half; y++) px(g, x, y, (x + y) % 4 ? "f" : "j");
  }
  hl(g, 0, 6, 5, "l"); hl(g, 0, 8, 6, "a"); hl(g, 0, 6, 7, "l");
  return out(g);
};
const FIR = firArt();
const TORCH0 = ["....F", "...EF", "....E", "....l", "....l", "....l", "....l", "....l", "....l", "....l"];
const TORCH = [TORCH0, ["...F.", "...EF", "....E", ...TORCH0.slice(3)]];
const PLATE = ["..wwww..", ".weeeew.", "weeeeeew", ".wwwwww."];
const TABLE = ["..................................", "..llllllllllllllllllllllllllllll..", "..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa..", "..aa..........................aa..", "..aa..........................aa..", "..aa..........................aa..", "..aa..........................aa..", "..aa..........................aa..", "..aa..........................aa..", "..aa..........................aa.."];
const PW = 52, PH = 56, PILE_TOP = 32;
const hash = (x, y, k) => {
  let n = Math.imul(x + 11, 73856093) ^ Math.imul(y + 7, 19349663) ^ Math.imul(k + 3, 83492791);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return (n ^ (n >>> 16)) >>> 0;
};
function brushHeap(top, k, firs) {
  const g = grid(PW, PH), height = PH - 1 - top;
  for (let y = top; y < PH; y++) {
    const half = 7 + 18 * Math.sqrt((y - top) / Math.max(1, height));
    for (let x = 0; x < PW; x++) {
      const edge = half + (hash(x < 26 ? 0 : 1, y, k) % 5) - 2;
      if (Math.abs(x - 25.5) < edge && hash(x, y, k) % 11 < 9) px(g, x, y, "cctq"[hash(x, y, k + 9) % 4]);
    }
  }
  for (let i = 0; i < 34; i++) {
    const y = top + 1 + hash(i, k, 2) % Math.max(1, height), half = 6 + 18 * Math.sqrt((y - top) / Math.max(1, height));
    const x = Math.round(25.5 + ((hash(i, k, 4) % 200) / 100 - 1) * half);
    const dx = (hash(i, k, 6) % 15) - 7, dy = (hash(i, k, 8) % 9) - 4;
    line(g, x, y, x + dx, y + dy, i % 3 ? "t" : "c");
    if (i % 3 === 0) { px(g, x, y, "q"); px(g, x + dx, y + dy, "q"); }
  }
  for (let i = 0; i < 10; i++) {
    const side = i % 2 ? 1 : -1, y = top + 3 + hash(i, k, 12) % Math.max(1, height - 3);
    const half = 7 + 18 * Math.sqrt((y - top) / Math.max(1, height)), x = Math.round(25.5 + side * (half - 2));
    const xx = x + side * (4 + hash(i, k, 14) % 5), yy = y + (hash(i, k, 16) % 7) - 3;
    line(g, x, y, xx, yy, i % 2 ? "c" : "t"); px(g, xx, yy, "q");
  }
  let rows = out(g);
  if (firs) { rows = stamp(rows, FIR, 3, top + 2); rows = stamp(rows, mirror(FIR), 26, Math.min(PH - 13, top + 8)); }
  return rows;
}
const TONGUES = [[7, 32, 53, 5], [14, 23, 54, 8], [24, 8, 54, 10], [33, 17, 54, 9], [43, 29, 54, 7], [27, 30, 55, 12]];
function blazeBase() {
  const g = grid(PW, PH);
  TONGUES.forEach(([x, top, base, w], i) => {
    for (let y = top; y <= base; y++) {
      const t = (y - top) / (base - top), half = Math.floor(w * Math.pow(t, 0.62));
      const mid = Math.round(x + Math.sin(t * Math.PI) * (i % 2 ? 2 : -2));
      for (let xx = mid - half; xx <= mid + half; xx++) px(g, xx, y, "E");
    }
  });
  const rows = out(g);
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === "E" && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => (rows[y + dy] || "")[x + dx] !== "E")) px(g, x, y, "R");
  }));
  TONGUES.forEach(([x, top, base, w], i) => {
    const start = top + Math.round((base - top) * 0.38);
    for (let y = start; y <= base - 2; y++) {
      const t = (y - start) / (base - 2 - start), half = Math.floor(w * 0.48 * Math.pow(t, 0.65));
      const mid = Math.round(x + Math.sin((y - top) / (base - top) * Math.PI) * (i % 2 ? 2 : -2));
      for (let xx = mid - half; xx <= mid + half; xx++) if ((rows[y] || "")[xx] === "E") {
        const here = out(g)[y][xx]; if (here === "E") px(g, xx, y, "F");
      }
    }
  });
  for (const [x, y, xx, yy] of [[5, 49, 20, 39], [12, 54, 31, 44], [21, 55, 40, 40], [29, 54, 47, 48], [7, 43, 27, 53], [36, 52, 45, 35]]) line(g, x, y, xx, yy, "C");
  return out(g);
}
const BLAZE = blazeBase();
function flameArt(k, lean) {
  const rows = k ? mirror(BLAZE) : BLAZE;
  if (!lean) return rows;
  const g = grid(PW, PH);
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch !== ".") px(g, x + lean * Math.round((PH - 1 - y) / 10), y, ch);
  }));
  return out(g);
}
function lowBed(ash) {
  const g = grid(PW, PH), top = PH - 9;
  for (let y = top; y < PH; y++) for (let x = 0; x < PW; x++) {
    if (Math.abs(x - 25.5) >= 9 + (y - top) * 2) continue;
    const n = hash(x, y, 8) % 9;
    px(g, x, y, ash ? (n < 5 ? "A" : n < 7 ? "H" : "C") : (n === 0 ? "F" : n < 3 ? "E" : n < 7 ? "C" : "A"));
  }
  return out(g);
}
const PILE = [brushHeap(48, 0, false), brushHeap(40, 1, true), brushHeap(PILE_TOP, 2, true),
  flameArt(0, 0), flameArt(1, 0), flameArt(0, -1), flameArt(1, -1), flameArt(0, 1), flameArt(1, 1), lowBed(false), lowBed(true)];
const FIRE_FRAMES = { base: 0, half: 1, ready: 2, flames: [3, 2], left: [5, 2], right: [7, 2], embers: 9, ash: 10 };
const WAVE = ["................................", "v..v.....v......v.....v.........", ".vvv.vv.vvv....vvv.vv.vvv....vvv", "uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu", "uuIuuuuuuIuuuuuuuIuuuuuuuIuuuuuu", "uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu", "IuuuuuIuuuuuuIuuuuuuIuuuuuuIuuuu", "uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu"];
const WAVE_NIGHT = WAVE.map((r, y) => y < 3 ? r.replace(/v/g, "I") : r.replace(/u/g, "N").replace(/I/g, "i"));
const WAVE_FOG = WAVE.map((r) => r.replace(/v/g, "H").replace(/u/g, "A").replace(/I/g, "H"));
const BI = (frames, o = {}) => ({ frames, pal: BI_PAL, ...o });
const over = (frames) => BI(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, BI(people(who))])),
  ...Object.fromEntries(Object.entries(GRIDS).flatMap(([g, f]) => [[`${g}Snow`, over(snowTop(f, { rel: true }))], [`${g}Shades`, over(shadesOn(f, shadesAt([], true)))]])),
  pile: BI(PILE), pileSnow: over(snowTop(PILE.slice(0, 3), { rel: true, maxRow: PH })),
  brush: BI([BRUSH]), fir: BI([FIR]), torch: BI(TORCH), plate: BI([PLATE]), table: BI([TABLE]),
  waves: over([WAVE]), wavesNight: over([WAVE_NIGHT]), wavesFog: over([WAVE_FOG]),
};
const sprites = lazyArt(ART);
const HOLD = { brush: [12, 14], fir: [10, 10], torch: [10, 8] };
// The torch shaft (art column +4) at the hand in each pose: in the laden
// walk the hand is 2 art pixels farther out than standing, reach lifts it.
const TORCH_AT = { walk: [14, 8], stand: [10, 8], reach: [10, 6] };
const GLOW_Y = 72;

// ---- the plan and measured standing room
const BACK = { freezing: 0, cold: 0, cool: 6, mild: 6, warm: 10, hot: 20 };
const GLOW_MAX = 96;
const wet = (ctx) => (ctx.wet || 0) > 0 && !["rain", "storm", "snow", "exceptional"].includes(ctx.family);
function plan(ctx, st = {}) {
  const small = smallHours(ctx), phase = ctx.phase || "afternoon", windy = windOf(ctx) >= 2;
  const p = { scene: "late", beat: "late", state: "ready", stage: 2, back: BACK[ctx.band] != null ? BACK[ctx.band] : 6,
    scale: ctx.band === "hot" ? 0.8 : ctx.band === "warm" ? 0.9 : 1, tries: ["rain", "snow"].includes(ctx.family) || wet(ctx) ? 2 : 1,
    windy, wind: windOf(ctx), glow: ctx.family === "fog" ? GLOW_MAX : ctx.band === "hot" ? 64 : lampsLit(ctx) ? 82 : 64,
    look: skyLook(ctx, { warm: !!st.lit && !st.embers }) };
  if (ctx.part === "lead") {
    const minimum = { dawn: 0, morning: 1, afternoon: 2, dusk: 2, night: 2 }[phase] || 0;
    p.stage = Math.max(st.build || 0, small ? 0 : minimum);
    p.state = ["base", "half", "ready"][p.stage];
    p.scene = small ? "late" : { dawn: "brush", morning: "firs", afternoon: "ready", dusk: "check", night: "watch" }[phase] || "watch";
    p.beat = p.scene;
    return p;
  }
  if (ctx.part === "after") {
    p.state = "ash";
    p.scene = small || phase === "night" ? "late" : phase === "morning" ? "free-morning" : "look";
    p.beat = p.scene;
    return p;
  }
  p.state = st.embers ? "embers" : st.lit ? "flames" : "ready";
  if (small) return { ...p, scene: "late", beat: "late" };
  if (phase === "dusk") return { ...p, scene: "torches", beat: "torches" };
  if (!(phase === "night" && ctx.rising === false)) return { ...p, scene: phase === "morning" || phase === "afternoon" ? "gather" : "look", beat: phase === "morning" || phase === "afternoon" ? "gather" : "look" };
  p.scene = "fire";
  if (!st.spoken) p.beat = "speech";
  else if (!st.lit) p.beat = "lighting";
  else if (st.embers) p.beat = st.supper ? "quiet" : "supper";
  else if ((st.rings || 0) >= 2) p.beat = "embers";
  else p.beat = "burning";
  return p;
}
// Slots grow out from the real footprint. A full side yields its remaining
// places to the other side; no requested position is clamped onto the pile.
function crowdSpots(cx, half, lo, hi, n, o = {}) {
  const width = o.width || 32, gap = 10, back = o.back || 0, lists = { "-1": [], "1": [] };
  for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
    const x = cx + side * (half + gap + width / 2 + back + i * (width + gap));
    if (x - width / 2 >= lo && x + width / 2 <= hi) lists[side].push({ x, side });
    else break;
  }
  const out = [], sides = o.upwind ? [o.upwind] : [o.first || -1, -(o.first || -1)];
  while (out.length < n) {
    let added = false;
    for (const side of sides) if (lists[side].length) { out.push(lists[side].shift()); added = true; if (out.length === n) break; }
    if (!added) break;
  }
  return out;
}
// Within each stream (farOf), the innermost place (closest to the pile,
// farthest from the entry end) goes to the first to set off, so later
// walkers stop at outer places and nobody walks past a standing figure.
function dealSpots(spots, cx, farOf) {
  const groups = { a: [], b: [] };
  spots.forEach((s) => groups[farOf(s) ? "a" : "b"].push(s));
  for (const g of Object.values(groups)) g.sort((p, q) => Math.abs(p.x - cx) - Math.abs(q.x - cx));
  const used = { a: 0, b: 0 };
  return spots.map((s) => groups[farOf(s) ? "a" : "b"][used[farOf(s) ? "a" : "b"]++]);
}
const crowdWidth = (specs) => Math.max(...specs.map((s) => (s.carry || []).includes("fir") ? 56 : (s.carry || []).includes("brush") ? 32 : 28));

// ---- the persistent pile, sea and supper table
const phoneOf = () => innerWidth < 600;
const pileOf = (W) => propLive(W.pile);
function seaUp(X) {
  const { run, ctx, S, W } = X, ms = windOf(ctx) >= 2 ? 700 : 1600, fog = ctx.family === "fog";
  const key = `${fog ? "fog" : ctx.phase === "night" || ctx.phase === "dusk" ? "night" : "day"}:${ms}`;
  if (W.sea && W.seaKey === key) return W.sea;
  const tiles = fog ? { waves: S.wavesFog, wavesNight: S.wavesFog, wavesFog: S.wavesFog } : S;
  const sea = seaOn(run, ctx, tiles, { ms, cls: "biike-sea" }), old = W.sea;
  W.sea = sea; W.seaKey = key;
  if (old) old.remove();
  return sea;
}
// A card wide enough for the pile and two people beside it on one side:
// the pile's width twice over, with the leg insets and a fir carrier's room.
function pileCard(run, D, seaTop, S, hasRoom = () => true) {
  const need = Math.round(S.pile.w * 2 + 64), roomNeed = S.pile.h + 10;
  const ok = (c) => c.width >= need && c.room >= roomNeed && c.top < seaTop - 54 && hasRoom(c);
  const all = DECOR.forPass(run.owner), kept = D.el && all.find((c) => c.el === D.el && ok(c));
  if (kept) return kept;
  const eligible = upperCards(all, need).filter(ok), own = ownCard(run);
  const c = pickCard(eligible, 430, { room: roomNeed, own }) || pickCard(eligible, 340, { room: roomNeed, own }) || pickCard(eligible, need, { room: roomNeed, own });
  if (c) D.el = c.el;
  return c;
}
function flameName(X, state) {
  if (state !== "flames" || !X.p.windy) return state;
  return (X.W.upwind || 1) > 0 ? "left" : "right";
}
function pileExtras(box) {
  const S = sprites(), b = box.data;
  let h = "";
  if (b.snow && b.f <= 2) h += `<div class="biike-snow" style="position:absolute;inset:0">${frameHtml(S.pileSnow, b.f, 0, 0)}</div>`;
  if (b.fogGlow && b.f <= 2) h += `<div class="biike-fogglow" style="position:absolute;inset:0;opacity:0;pointer-events:none">${glowHtml(b.glow || GLOW_MAX, S.pile.w / 2, GLOW_Y)}</div>`;
  if (!h) return "";
  const wrap = `position:absolute;left:${Math.round((box.w - S.pile.w) / 2)}px;top:${box.h - S.pile.h}px;width:${S.pile.w}px;height:${S.pile.h}px;transform-origin:50% 100%;transform:scale(${b.scale})`;
  return `<div style="${wrap}">${h}</div>`;
}
const snowEls = (d) => [...boxesOf(d)].map((b) => b.el.querySelector(".biike-snow")).filter(Boolean);
function fadeSnow(run, d, to, ms) {
  return Promise.all(snowEls(d).map((el) => run.fx(el, [{ opacity: to ? 0 : 1 }, { opacity: to ? 1 : 0 }], { duration: ms, fill: "forwards" }).finished.catch(() => {})));
}
// The pile to a new frame: in fog the glow comes first and the shape a
// moment later; snow on the pile fades away with the lighting.
async function pileTo(run, d, wanted, ms, sleep) {
  const f = emberFrame(FIRE_FRAMES, wanted);
  if (f == null || !propLive(d) || d.data.f === f) return true;
  const lit = emberLit(PILE), was = lit(d.data.f), is = lit(f);
  let glows = [];
  if (is && !was && run.ctx().family === "fog") {
    if (!d.data.fogGlow) propSet(run, d, { fogGlow: true }, false);
    glows = [...boxesOf(d)].map((b) => b.el.querySelector(".biike-fogglow")).filter(Boolean);
    if (glows.length) {
      await Promise.all(glows.map((el) => run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, fill: "forwards" }).finished.catch(() => {})));
      if (sleep && !(await sleep(800))) {
        glows.forEach((el) => { el.getAnimations().forEach((a) => a.cancel()); el.style.opacity = "0"; });
        return false;
      }
    }
  }
  const snowFade = is && !was && snowEls(d).length ? fadeSnow(run, d, false, ms) : null;
  const glowFade = glows.length ? Promise.all(glows.map((el) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.catch(() => {}))) : null;
  const r = await emberSet(run, d, wanted, ms);
  if (snowFade) await snowFade;
  if (glowFade) await glowFade;
  return r;
}
// Fade the bottom-edge pile (with its glow, inside its element) out and
// remove it; the promise is what run.atEnd waits for at the window's end.
async function fadeFixedPile(run, W, ms = 900) {
  const fp = W.fixedPile;
  if (!fp || !fp.el.isConnected) { if (W.fixedPile === fp) W.fixedPile = null; return true; }
  if (fp.loop) { fp.loop.cancel(); fp.loop = null; }
  const el = fp.el;
  if (W.fixedPile === fp) W.fixedPile = null;
  const cur = +getComputedStyle(el).opacity;
  el.getAnimations().forEach((a) => a.cancel());
  el.style.opacity = String(cur);
  await run.fx(el, [{ opacity: cur }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.catch(() => {});
  el.remove();
  return true;
}
async function layPile(X) {
  const { run, ctx, p, W, D, S } = X;
  // Check the following scene's places on this card before its pile is made:
  // at least one measured spot for its widths (fewer people later is fine).
  const specs = X.specs || sceneSpecs(X), width = crowdWidth(specs);
  const hasRoom = (c) => {
    const at = p.windy && c.width < 390 ? 0 : 0.5, bw = S.pile.w + 8;
    const cx = c.l + at * (c.width - bw) + bw / 2, up = cx - c.l < c.r - cx ? 1 : -1;
    return crowdSpots(cx, p.scale * S.pile.w / 2, c.l + 14, c.r - 14, specs.length,
      { width, back: p.back, upwind: p.windy ? up : 0 }).length >= 1;
  };
  const c = pileCard(run, D, innerHeight - X.sea.H, S, hasRoom);
  if (!c) return;
  await fadeFixedPile(run, W);
  const snow = (ctx.family === "snow" || ctx.band === "freezing") && !D.st.lit && ctx.part !== "after", fogGlow = ctx.family === "fog";
  if (!pileOf(W)) {
    W.pile = emberFire(run, c, { id: "biike-pile", sprite: S.pile, frames: FIRE_FRAMES, lit: PILE, state: p.state,
      w: S.pile.w + 8, h: S.pile.h + 20, glow: p.glow, glowMax: GLOW_MAX, scale: p.scale, glowAt: [S.pile.w / 2, GLOW_Y], smokeAt: [S.pile.w / 2, 12],
      at: p.windy && c.width < 390 ? 0 : 0.5, grow: fadeIn, leave: fadeOut, data: { snow, fogGlow }, more: pileExtras,
      lean: (now) => -(W.upwind || 1) * EMBER_LEAN[windOf(now)] });
  } else {
    const d0 = pileOf(W), wasSnow = !!d0.data.snow;
    if (wasSnow && !snow) await fadeSnow(run, d0, false, 600);
    propSet(run, d0, { snow, glow: p.glow, scale: p.scale, fogGlow }, false);
    if (snow && !wasSnow) await fadeSnow(run, d0, true, 600);
  }
  const d = pileOf(W), b = d && firstBox(d);
  if (!b) return;
  const cx = b.x + b.w / 2, card = b.card;
  W.upwind = cx - card.l < card.r - cx ? 1 : -1;
  const wanted = flameName(X, p.state);
  if (emberFrame(FIRE_FRAMES, wanted) !== d.data.f) await pileTo(run, d, wanted, 600, (t) => run.sleep(t));
  if (ctx.part === "lead") diaryMark(D, "build", p.stage);
}
function tableCard(X) {
  const { run, D, W } = X, all = DECOR.forPass(run.owner), kept = D.tableEl && all.find((c) => c.el === D.tableEl && c.width >= 220);
  if (kept) return kept;
  const pile = pileOf(W), home = pile && firstBox(pile), seaTop = innerHeight - X.sea.H;
  const eligible = upperCards(all, 220).filter((c) => c.top < seaTop - 40 && c.room >= 55 && (!home || c.el !== home.card.el));
  const c = pickCard(eligible, 220, { room: 55, own: ownCard(run) });
  if (c) D.tableEl = c.el;
  return c;
}
function laySupper(X) {
  if (pileOf(X.W) && propLive(X.W.table)) return X.W.table;
  const c = tableCard(X), { run, S } = X;
  if (!c) return null;
  X.W.table = run.decorate({ id: "biike-supper", zone: "centre-top", pick: onCardEl(c.el), w: 112, h: 44, inset: 8, sink: 2, grow: fadeIn, leave: fadeOut,
    draw: (box) => {
      const at = (box.w - S.table.w) / 2, top = box.h - S.table.h;
      box.el.innerHTML = frameHtml(S.table, 0, at, top, { cls: "biike-table" })
        + frameHtml(S.plate, 0, at + 4, top - 3, { cls: "biike-plate" }) + frameHtml(S.plate, 0, at + S.table.w - S.plate.w - 4, top - 3, { cls: "biike-plate" });
    } });
  return X.W.table;
}

// ---- actors and their measured places
const NAME = { speaker: "speaker", builder: "builder", builder2: "builder", villager: "villager", woman: "woman", elder: "elder", child: "child" };
function member(Y, spec) {
  const { C, run, ctx, S } = Y, grid = PEOPLE[spec.who][0], kid = grid === "child", carry = spec.carry || [];
  const base = spec.indoor ? LOOKS.of(ctx, { indoor: true }) : LOOKS.of(ctx);
  const look = carry.length && base.acc === "umbrella" ? { ...base, acc: null } : base;
  const a = C.actor(S[spec.who], NAME[spec.who], { dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: kid ? [2, -16] : [4, -16], strips: { snow: S[`${grid}Snow`], shades: S[`${grid}Shades`] }, glow: 78, mouth: kid ? [4, 9] : [6, 10],
  }) });
  const m = { ...spec, a, props: {} };
  for (const k of carry) {
    if (k === "torch") {
      m.props[k] = wearFrame(a.el, S.torch, TORCH_AT.walk[0], TORCH_AT.walk[1], k, 0);
      run.loop(m.props[k].querySelector("img"), S.torch.w, 1200, 2);
    } else run.wear(a.el, S[k], HOLD[k][0], HOLD[k][1], k);
  }
  if (carry.length) a.carry = CARRY;
  return m;
}
const toward = (Y, m) => Math.sign(Y.cx - m.a.x) || 1;
const hold = (C, m, f, ms, d) => $(C.hold([[m.a, f, d != null ? d : m.a.d]], ms));
function torchAt(m, kind) {
  const p = m.props && m.props.torch;
  if (!p) return;
  p.style.left = `${TORCH_AT[kind][0]}px`; p.style.top = `${TORCH_AT[kind][1]}px`;
}
const reachTorch = (m, on) => torchAt(m, on ? "reach" : "stand");
// A load goes onto the pile where that can be seen: held out in the reach it
// fades and slides a few pixels on (+x is forward in the figure, whichever
// way it faces), and only then is it taken out of the hands.
const PUT_MS = 400;
function fadeLoad(run, m) {
  for (const img of (m.carry || []).map((k) => m.a.el.querySelector(`img[data-look="${k}"]`))) {
    if (img) run.fx(img, [{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: "8px 3px" }], { duration: PUT_MS, fill: "forwards" });
  }
}
function dropCarried(m) {
  for (const k of m.carry || []) propDrop(m.a, k);
  m.a.carry = null;
}
function sceneSpecs(X) {
  const p = X.p, four = !phoneOf();
  if (X.ctx.part === "lead") {
    if (p.beat === "brush") return [{ who: "builder", carry: ["brush"] }];
    if (p.beat === "firs") return [{ who: "builder", carry: ["fir"] }, { who: "builder2", carry: ["brush"] }];
    if (p.beat === "ready") return [{ who: "builder", carry: ["fir"] }];
    if (p.beat === "watch") return four ? [{ who: "villager" }, { who: "woman" }] : [{ who: "villager" }];
    return [{ who: p.beat === "check" ? "builder" : "elder" }];
  }
  if (X.ctx.part === "after") return p.beat === "free-morning" ? [{ who: "woman" }, { who: "child" }] : [{ who: "elder" }];
  if (p.beat === "torches") {
    const all = [{ who: "speaker", carry: ["torch"] }, { who: "villager", carry: ["torch"] }, { who: "woman", carry: ["torch"] }, { who: "elder", carry: ["torch"] }];
    return four ? all : all.slice(0, 2);
  }
  if (["speech", "lighting", "burning"].includes(p.beat)) {
    const all = [{ who: "speaker" }, { who: "villager", carry: ["torch"] }, { who: "woman" }, { who: "elder" }];
    return four ? all : all.slice(0, 2);
  }
  if (p.beat === "embers") return four ? [{ who: "speaker" }, { who: "villager" }] : [{ who: "villager" }];
  if (p.beat === "gather") return four ? [{ who: "speaker" }, { who: "villager" }, { who: "woman" }, { who: "elder" }] : [{ who: "speaker" }, { who: "villager" }];
  return [{ who: p.beat === "look" || p.beat === "quiet" || p.beat === "supper" ? "elder" : "villager" }];
}
async function arrive(Y, m, i) {
  if (!(await Y.C.wait(i * Y.stepMs))) return false;
  if (m.far) {
    const farX = Y.dir > 0 ? Math.max(Y.L.x0, Y.L.x1) : Math.min(Y.L.x0, Y.L.x1);
    if (!(await Y.C.drop(m.a, Y.L, farX, -Y.dir))) return false;
    if (!(await Y.C.walk(m.a, Y.L, m.x))) return false;
  } else if (!(await walkRoute(Y.C, Y.legs, m, Y.k, m.x, { slip: () => Y.look.slip && !Y.slipped && (Y.slipped = true) }))) return false;
  Y.C.pose(m.a, STAND, toward(Y, m)); torchAt(m, "stand");
  return true;
}
async function depart(Y, M) {
  await Promise.all(M.map((m) => {
    const farther = M.filter((o) => o.side === m.side && Math.abs(o.x - Y.cx) > Math.abs(m.x - Y.cx)).length;
    return Y.C.wait(farther * Y.stepMs).then((ok) => { if (ok) torchAt(m, "walk"); return ok && routeStepOut(Y, m.a, m.side || Math.sign(m.a.x - Y.cx) || 1, 8); });
  }));
}
async function atPile(X, specs, act) {
  const { run, W, side } = X, d = pileOf(W), pl = d && propLeg(run, d, 44), r = pl && pl.box && routeToCard(run, pl.box.card.el, side, { room: 46 });
  // No card pile: the bottom-edge pile stands (play laid it). A card pile
  // standing but unreachable or without a place: let the scene pass rather
  // than put people round an empty gap (fewer people already happen above).
  if (!d) return fixedScene(X, specs, act);
  if (!pl || !pl.box || !r) return;
  const box = pl.box, card = box.card, cx = box.x + box.w / 2, dir = legDir(r.legs[r.k]) || side;
  const lo = card.l + 14, hi = card.r - 14;
  const legs = r.legs.slice();
  legs[r.k] = { c: card, x0: dir > 0 ? lo : hi, x1: dir > 0 ? hi : lo, y: pl.leg.y };
  const width = crowdWidth(specs), speed = X.look.hurry ? 105 : 72;
  const raw = crowdSpots(cx, d.data.scale * X.S.pile.w / 2, lo, hi, specs.length, { width, back: X.p.back, first: -dir, upwind: X.p.windy ? W.upwind : 0 });
  if (!raw.length) return;
  const spots = dealSpots(raw, cx, (s) => (s.x - cx) * dir > 0);
  return castPass(run, { side, legs, stand: STAND, speed, cycle: X.look.hurry ? 340 : 480 }, async (C, walked) => {
    const Y = { ...X, C, legs: walked, k: r.k, L: walked[r.k], cx, dir, look: LOOKS.of(run.ctx()), stepMs: (width + 10) / speed * 1000 };
    const M = specs.slice(0, spots.length).map((s, i) => { const m = member(Y, s); m.x = spots[i].x; m.side = spots[i].side; m.far = (m.x - cx) * dir > 0; return m; });
    if (!(await Promise.all(M.map((m, i) => arrive(Y, m, i)))).every(Boolean)) return;
    if ((await act(Y, M)) === false) return;
    await depart(Y, M);
  });
}

// ---- fixed shoreline: the pile along the bottom edge, kept for the window
function syncFixedSnow(X, fp, on, f) {
  const { run, S } = X;
  if (on && !fp.snow) {
    fp.snow = wearFrame(fp.el, S.pileSnow, 0, 0, "snow", f);
    run.fx(fp.snow, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: "forwards" });
  } else if (on && fp.snow) setFrame(fp.snow, S.pileSnow, f);
  else if (!on && fp.snow) {
    const sb = fp.snow; fp.snow = null;
    run.fx(sb, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => sb.remove(), () => sb.remove());
  }
}
async function setFixedFrame(X, state, ms = 1400, sleep) {
  const { run, ctx, W, S } = X, fp = W.fixedPile;
  if (!fp || !fp.el.isConnected) return true;
  const f = emberFrame(FIRE_FRAMES, state);
  if (f == null) return true;
  const lit = emberLit(PILE), snowOn = (ctx.family === "snow" || ctx.band === "freezing") && f <= 2 && ctx.part !== "after";
  if (fp.f === f) { syncFixedSnow(X, fp, snowOn, f); return true; }
  const was = lit(fp.f), is = lit(f);
  if (fp.loop) { fp.loop.cancel(); fp.loop = null; }
  if (is && !was && ctx.family === "fog") {
    await run.fx(fp.glow, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, fill: "forwards" }).finished.catch(() => {});
    if (sleep && !(await sleep(800))) {
      fp.glow.getAnimations().forEach((a) => a.cancel()); fp.glow.style.opacity = "0";
      return false;
    }
  }
  const fades = [];
  if (is && !was && fp.snow) {
    const sb = fp.snow; fp.snow = null;
    fades.push(run.fx(sb, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => sb.remove(), () => sb.remove()));
  }
  if (!(is && !was && ctx.family === "fog")) fades.push(run.fx(fp.glow, [{ opacity: was ? 1 : 0 }, { opacity: is ? 1 : 0 }], { duration: ms, fill: "forwards" }).finished.catch(() => {}));
  const old = fp.img, nu = run.wear(fp.el, S.pile, null, null, "");
  nu.style.transform = `translateX(${-f * S.pile.w}px)`; nu.style.opacity = "0";
  const o = { duration: ms, easing: "ease-in-out", fill: "forwards" };
  fades.push(run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o).finished.catch(() => {}), run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], o).finished.catch(() => {}));
  await Promise.all(fades);
  old.remove(); fp.img = nu; fp.f = f;
  const steps = emberSteps(FIRE_FRAMES, f);
  if (steps) fp.loop = run.loop(nu, S.pile.w, 600 * steps[1], steps[1], steps[0]);
  if (snowOn && !fp.snow) syncFixedSnow(X, fp, true, f);
  return !run.dead;
}
async function layFixedPile(X) {
  const { run, ctx, p, W, S } = X, y = innerHeight - X.sea.H - 6, cx = innerWidth / 2;
  if (pileOf(W)) { await fadeFixedPile(run, W); return; }
  W.upwind = -X.side;
  const f = emberFrame(FIRE_FRAMES, flameName(X, p.state));
  let fp = W.fixedPile;
  if (!fp || !fp.el.isConnected) {
    const el = run.actor(S.pile, "pile");
    el.dataset.sfFixed = "";
    el.sq.style.transformOrigin = "50% 100%";
    const glow = document.createElement("div");
    glow.style.cssText = "position:absolute;inset:0;opacity:0;pointer-events:none";
    glow.innerHTML = steadyGlowHtml(p.glow, S.pile.w / 2, GLOW_Y);
    el.fl.insertBefore(glow, el.fl.firstChild);
    const img = el.querySelector("img.st");
    img.style.transform = `translateX(${-f * S.pile.w}px)`;
    fp = W.fixedPile = { el, img, f, loop: null, glow, glowIn: glow.firstChild, snow: null };
    glow.style.opacity = emberLit(PILE)(f) ? "1" : "0";
    const steps = emberSteps(FIRE_FRAMES, f);
    if (steps) fp.loop = run.loop(img, S.pile.w, 600 * steps[1], steps[1], steps[0]);
    run.atEnd(() => fadeFixedPile(run, W));
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "forwards" });
    if ((ctx.family === "snow" || ctx.band === "freezing") && f <= 2 && ctx.part !== "after") fp.snow = wearFrame(el, S.pileSnow, 0, 0, "snow", f);
  }
  placeFixedPile(fp, cx, y, S, p);
  if (fp.glowIn) Object.assign(fp.glowIn.style, { width: `${p.glow}px`, height: `${p.glow}px`, left: `${Math.round(S.pile.w / 2 - p.glow / 2)}px`, top: `${Math.round(GLOW_Y - p.glow / 2)}px` });
  if (emberFrame(FIRE_FRAMES, flameName(X, p.state)) !== fp.f) await setFixedFrame(X, flameName(X, p.state), 900, (t) => run.sleep(t));
  else syncFixedSnow(X, fp, (ctx.family === "snow" || ctx.band === "freezing") && fp.f <= 2 && ctx.part !== "after", fp.f);
}
function placeFixedPile(fp, cx, y, S, p) {
  fp.el.style.transform = `translate(${Math.round(cx - S.pile.w / 2)}px,${Math.round(y - S.pile.h + 2)}px)`;
  fp.el.sq.style.transform = `scale(${p.scale})`;
}
async function fixedScene(X, specs, act) {
  if (pileOf(X.W) || !X.W.fixedPile || !X.W.fixedPile.el.isConnected) return;
  const speed = X.look.hurry ? 105 : 72;
  return castPass(X.run, { side: X.side, legs: null, stand: STAND, speed, cycle: X.look.hurry ? 340 : 480 }, async (C) => {
    const y = innerHeight - X.sea.H - 6, cx = innerWidth / 2;
    const Y = { ...X, C, y, cx, dir: X.side, L: null, fixed: true };
    const simple = specs.slice(0, Math.min(2, specs.length)), width = crowdWidth(simple), stepMs = (width + 10) / speed * 1000;
    const raw = crowdSpots(cx, X.S.pile.w * X.p.scale / 2, 10, innerWidth - 10, simple.length,
      { width, back: X.p.back, first: X.side > 0 ? -1 : 1, upwind: X.p.windy ? X.W.upwind : 0 });
    const spots = dealSpots(raw, cx, (s) => s.side < 0);
    const M = simple.slice(0, spots.length).map((s, i) => { const m = member(Y, s); m.x = spots[i].x; m.side = spots[i].side; return m; });
    const entryX = (side) => {
      const xs = M.filter((m) => m.side === side).map((m) => m.x);
      if (!xs.length) return side < 0 ? -24 : innerWidth + 24;
      return side < 0 ? Math.max(-24, Math.min(...xs) - 170) : Math.min(innerWidth + 24, Math.max(...xs) + 170);
    };
    const arrived = await Promise.all(M.map(async (m, i) => {
      if (!(await C.wait(i * stepMs))) return false;
      const ex = entryX(m.side);
      C.place(m.a, ex, y, Math.sign(m.x - ex) || -m.side);
      m.a.el.style.opacity = "0";
      m.fade = X.run.fx(m.a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "forwards" });
      const ok = await C.walk(m.a, null, m.x);
      if (ok) { C.pose(m.a, STAND, toward(Y, m)); torchAt(m, "stand"); }
      return ok;
    }));
    if (!arrived.every(Boolean)) return;
    if ((await act(Y, M)) === false) return;
    await Promise.all(M.map((m) => {
      const farther = M.filter((o) => o.side === m.side && Math.abs(o.x - cx) > Math.abs(m.x - cx)).length;
      return C.wait(farther * stepMs).then((ok) => {
        if (!ok) return false;
        if (m.fade) m.fade.cancel();
        m.a.el.style.opacity = "1"; torchAt(m, "walk");
        return Promise.all([
          C.walk(m.a, null, m.a.x + m.side * 70),
          C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], 700),
        ]);
      }).then((r) => {
        const done = r && r.every(Boolean);
        if (done) { m.a.el.getAnimations().forEach((a) => a.cancel()); m.a.el.style.opacity = "0"; }
        return done;
      });
    }));
  });
}
async function setFire(Y, state, ms = 1800) {
  const d = pileOf(Y.W), wanted = flameName(Y, state);
  if (d) return pileTo(Y.run, d, wanted, ms, (t) => Y.C ? Y.C.wait(t) : Y.run.sleep(t));
  if (Y.W.fixedPile) return setFixedFrame(Y, wanted, ms, (t) => Y.C ? Y.C.wait(t) : Y.run.sleep(t));
  return true;
}

// ---- the story's beats
async function quietAct(Y, M) {
  M.forEach((m) => torchAt(m, "stand"));
  await $(Y.C.hold(M.map((m) => [m.a, STAND, toward(Y, m)]), 3600));
  if (M[0]) nod(Y.run, M[0].a);
  return $(Y.C.wait(200));
}
async function buildAct(Y, M) {
  let grown = null;
  for (const m of M) {
    await hold(Y.C, m, REACH, 700, toward(Y, m));
    fadeLoad(Y.run, m);
    // the pile grows as the brushwood goes into it
    if (Y.p.beat === "brush" && (Y.D.st.build || 0) < 1) { diaryMark(Y.D, "build", 1); grown = setFire(Y, "half", 1000); }
    await $(Y.C.wait(PUT_MS + 50));
    dropCarried(m); Y.C.pose(m.a, STAND, toward(Y, m));
  }
  await grown;
  return quietAct(Y, M);
}
async function torchAct(Y, M) {
  M.forEach((m) => reachTorch(m, true));
  await $(Y.C.hold(M.map((m) => [m.a, REACH, toward(Y, m)]), 1500));
  M.forEach((m) => reachTorch(m, false));
  return quietAct(Y, M);
}
async function ignite(Y, M) {
  const bearer = M.find((m) => m.props.torch) || M[0];
  if (bearer && !bearer.props.torch) {
    bearer.props.torch = wearFrame(bearer.a.el, Y.S.torch, TORCH_AT.stand[0], TORCH_AT.stand[1], "torch", 0);
    Y.run.loop(bearer.props.torch.querySelector("img"), Y.S.torch.w, 1200, 2);
    bearer.a.carry = CARRY;
  }
  if (!bearer) return false;
  for (let i = 0; i < Y.p.tries; i++) {
    reachTorch(bearer, true);
    await hold(Y.C, bearer, REACH, 950, toward(Y, bearer));
    reachTorch(bearer, false);
    if (i + 1 < Y.p.tries) { const d = pileOf(Y.W); if (d) emberSmoke(Y.run, d, { n: 2, up: 10 }); await hold(Y.C, bearer, STAND, 400, toward(Y, bearer)); }
  }
  const lighting = setFire(Y, "flames", 1800);
  diaryMark(Y.D, "lit");
  await lighting;
  Y.p.look = skyLook(Y.ctx, { warm: true });
  return true;
}
async function burningAct(Y, M) {
  M.forEach((m) => torchAt(m, "stand"));
  if (!Y.W.ringMarked) { diaryMark(Y.D, "rings", (Y.D.st.rings || 0) + 1); Y.W.ringMarked = true; }
  const poses = M.map((m) => [m.a, Y.p.look === "warm" && !m.props.torch ? REACH : STAND, toward(Y, m)]);
  await $(Y.C.hold(poses, 3600));
  if ((Y.D.st.rings || 0) >= 2 && !Y.D.st.embers) {
    const fading = setFire(Y, "embers", 1800); diaryMark(Y.D, "embers"); await fading;
  }
  return quietAct(Y, M);
}
async function fireAct(Y, M) {
  if (Y.p.beat === "speech") {
    const speaker = M.find((m) => m.who === "speaker") || M[0];
    M.forEach((m) => torchAt(m, "stand"));
    diaryMark(Y.D, "spoken");
    await $(Y.C.hold([[speaker.a, REACH, toward(Y, speaker)], ...M.filter((m) => m !== speaker).map((m) => [m.a, STAND, toward(Y, m)])], 1500));
    await hold(Y.C, speaker, UP, 850, toward(Y, speaker));
  }
  if (Y.p.beat === "speech" || Y.p.beat === "lighting") { if (!(await ignite(Y, M))) return false; return burningAct(Y, M); }
  if (Y.p.beat === "burning") return burningAct(Y, M);
  if (Y.p.beat === "embers") { const fading = setFire(Y, "embers", 1400); diaryMark(Y.D, "embers"); await fading; return quietAct(Y, M); }
  if (Y.p.beat === "supper") return supperAct(Y, M);
  return quietAct(Y, M);
}
// Two sitters fade in beside the table, a plate on the table in front of
// each of them, and sit a while before stepping away like everybody else.
async function supperIn(Y) {
  if (Y.fixed) return null;
  const d = propLive(Y.W.table), pl = d && propLeg(Y.run, d, 40), b = pl && pl.box;
  if (!b) return null;
  const S = Y.S, tLeft = b.x + (b.w - S.table.w) / 2, tRight = tLeft + S.table.w, card = b.card;
  const seats = [
    { who: "speaker", indoor: true, x: tLeft - 16, face: 1, side: -1 },
    { who: "woman", indoor: true, x: tRight + 16, face: -1, side: 1 },
  ];
  if (seats.some((s) => s.x - 16 < card.l + 12 || s.x + 16 > card.r - 12)) return null;
  const pair = seats.map((s) => { const m = member(Y, s); m.face = s.face; m.side = s.side; m.x = s.x; m.leg = pl.leg; return m; });
  for (const m of pair) await routeStepIn({ C: Y.C, L: pl.leg }, m.a, m.x, m.face, 800, pl.leg.y, SIT);
  return pair;
}
async function supperAct(Y, M) {
  const pair = await supperIn(Y);
  if (!pair) return quietAct(Y, M);
  await $(Y.C.hold([...M.map((m) => [m.a, STAND, toward(Y, m)]), ...pair.map((m) => [m.a, SIT, m.face])], 9000));
  diaryMark(Y.D, "supper");
  await Promise.all(pair.map((m) => routeStepOut({ C: Y.C, L: m.leg }, m.a, m.side, 8)));
  return quietAct(Y, M);
}
async function play(run, ctx) {
  const W = run.biike || (run.biike = { side: 0 });
  W.side = -W.side; W.side ||= 1;
  if (!(await run.settle(900))) return;
  const D = diaryOf(run, "biikeDate", { el: null, tableEl: null }), p = plan(ctx, D.st), S = sprites();
  const X = { run, ctx, p, D, W, S, side: W.side, look: LOOKS.of(ctx) };
  X.sea = seaUp(X);
  const specs = sceneSpecs(X);
  X.specs = specs;
  await layPile(X);
  if (!pileOf(W)) await layFixedPile(X);
  if (p.beat === "supper" && pileOf(W)) laySupper(X);
  const act = ["brush", "firs", "ready"].includes(p.beat) ? buildAct : p.beat === "torches" ? torchAct : ["speech", "lighting", "burning", "embers", "supper", "quiet"].includes(p.beat) ? fireAct : quietAct;
  await atPile(X, specs, act);
  await run.sleep(120);
}

defineSeason({
  id: "biikebrennen-de",
  name: "Biikebrennen",
  aka: ["Biike"],
  since: "0.3.3",
  version: 2,
  cultures: ["germany"],
  region: ["Schleswig-Holstein"],
  date: DATE.fixed(2, 21),
  parts: { lead: { days: 1 }, after: { days: 1 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "speaker", select: '[data-sf-actor="speaker"]' },
    decor: { name: "the brushwood pile", id: "biike-pile", min: 1 },
  },
  internals: { ART, BI_PAL, ADULT, LONG, KIND, PEOPLE, people, PILE, FIRE_FRAMES, FIR, TORCH, TABLE, STAND, REACH, UP, CARRY, SIT, GLOW_MAX, TORCH_AT, plan, crowdSpots, dealSpots },
});
} // end of the show's own code
}
