// osterraederlauf-de: Osterräderlauf, the burning Easter wheels of Lügde (Holy Saturday: the soaked oak wheels are hauled out of the Emmer and stand to dry; Easter Sunday: a quiet journey to the meadow, the cart ride through the old town, and at dusk the straw-packed wheel is lit and rolls down the dark Osterberg slope into the catch nets)
//
// One wheel scene stands on one kept card (the paasvuren stack pattern):
// the river bank first, then the hill. The date keeps what it has seen
// (hauled, out, dried, packed, rolled), marked as each step begins, so a
// later window carries on and nothing runs backwards. Every figure stays
// on the stage card, beside the decoration's real box (propLeg), clear of
// it; whoever has no room there is left out. The heart is one picture: a
// man-high oak wheel, its cross spokes dark inside the flames, rolling at
// matching speed down a dark green slope into the nets; the straw burns,
// the oak does not, and nothing flashes.
//
// The story (plan() decides; the unit tests pin it down):
//   Holy Saturday: small hours a watchman by the half-sunk wheel; dawn and
//     morning two haulers on a rope, the wheel rising and coming out onto
//     the bank; afternoon the wet wheel rolled along the bank; dusk it is
//     lifted onto its drying trestle; evening the dried wheel on the
//     trestle with its lantern checker. The haul-out is the custom's own
//     day; its hours are the show's own, quiet and plain.
//   Easter Sunday: small hours the trestle wheel with its watchman; dawn
//     the bare wheel rolled a path strip; morning the rod bundle lifted to
//     the wheel at the meadow edge, a child watching; afternoon the bare
//     wheels on a horse cart through the old town with helpers behind;
//     dusk the packing with straw and hazel rods at the hilltop and the
//     first roll when the packing is done; evening the whole run again for
//     the next wheel, until the nets hold their wheels and two adults
//     stand by the embers. Dawn, morning and the small hours are the
//     show's own scenes; the weather's changes are the show's own too.
// Weather: LOOKS on the people and windOf for the smoke and flames; rain,
// snow and wet wood take two tries at the lighting and halve the glow; fog
// makes the burning wheel mostly a travelling glow; snow leaves the dark
// track on the slope; a slip on ice once on a long walk; cold breath; heat
// shades and a smaller glow; a hurry in wild weather.

const OR_PAL = {
  ...PAL, ...EMBER,
  c: "#33241a", t: "#6e5636", q: "#8a7048", p: "#274d2e", m: "#4f7f4a",
  G: "#5a6b7a", i: "#27344f", x: "#5b6b3a", j: "#c7ccd4", z: "#7a6a55", M: "#c9a227",
}; // c wet oak, t q hazel, p m slope greens, G slate coat, i navy, x olive, j grey hair, z tan trousers, M mustard

// ---- people: the adult 12 x 16 and the child 10 x 13, facing right.
// Frames: walk 0-3, jump 4, slip 5, stand 6, reach 7 (the front arm out),
// up 8 (both arms raised), carry 9 and 10 (the laden walk, a.carry).
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...LLLLLL..."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
];
const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." },
  { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}, { 6: "..JJJJJJJJss", 7: "..JJJJJJJ..." },
  { 1: ".s.HHHHHH.s.", 2: ".J.Hsssss.J.", 3: ".J.Hsssks.J.", 4: "..J.ssss.J..", 6: "...JJJJJJ...", 7: "...JJJJJJ...", 8: "...JJJJJJ..." },
  { 7: "...JJJJJJJ..", 8: "..sJJJJJJJJs" }];
A_ARMS.push(A_ARMS[9]);
const ADULT = A_ARMS.map((a, i) => [...fr(A_TOP, a), ...(i === 10 ? A_LEGS[0] : A_LEGS[i] || A_STAND)]);
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hsssks..", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const K_LEGS = [["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["....LLL...", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"]];
const K_ARMS = [{}, {}, {}, {}, { 5: "s.JJJJJJ.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, { 6: "..JJJJJJss", 7: "..JJJJJJ.." },
  { 1: ".sHHHHHHs.", 2: ".JHsssssJ.", 3: ".JHsssksJ.", 4: "..Jssss.J.", 7: "..JJJJJJ..", 8: "...JJJJ..." }, { 7: "..JJJJJJJ.", 8: "..sJJJJJJs" }];
K_ARMS.push(K_ARMS[9]);
const KIND = K_ARMS.map((a, i) => [...fr(K_TOP, a), ...(K_LEGS[i] || K_STAND)]);
const SLIPF = 5, STAND = 6, REACH = 7, UP = 8, CARRY = 9;
// Who wears what: [grid, hair, coat, trousers]. Plain work clothes.
const PEOPLE = {
  helpA: ["adult", "b", "G", "a"], helpB: ["adult", "k", "i", "z"], watch: ["adult", "j", "x", "k"], kind: ["kind", "a", "M", "u"],
};
const GRIDS = { adult: ADULT, kind: KIND };
const people = (who) => { const [g, H, J, L] = PEOPLE[who]; return tint(GRIDS[g], { H, J, L, B: "k" }); };

// ---- carried things: a rope (held out in front), a straw bundle, hazel
// rods, a rope coil and a lantern. Where each sits on an adult (painted px).
const ROPE = ["...............", "qqqqqqqqqqqqq..", ".qqqqqqqqqq.q..", "...........q..."];
const STRAW = ["y..l..y.l.", "ylylyyllyl", "lyylylylyy", "ylyylyylyl"];
const RODS = ["q..q..q.", "q..q..q.", ".t..t..t", ".t..t..t", "..ttt..."];
const COIL = [".qqqqqq.", "q.q..q.q", "q.q..q.q", ".qqqqqq."];
const LANTERN = ["aaaa..", "...k..", "..kkk.", "..kFk.", "..kFk.", "..kkk."];
const HOLD = { rope: [18, 14], straw: [14, 16], rods: [18, 10], coil: [16, 18], lantern: [20, 14] };
const LANTERN_GLOW = [26, 23];

// ---- the wheels. The bare, wet, packed and burnt wheels are 17 x 17
// (a rim of radius 7 about (8, 8): man-high beside a 16-row adult); the
// burning wheel is 25 x 19 with the same rim about (16, 10) and its flames
// streaming behind it (to the left, the way it does not roll) and over the
// top. Spokes, rim and hub are always drawn over the fill, dark.
const hsh = (x, y, k = 0) => (((x + 7) * 73856093) ^ ((y + 3) * 19349663) ^ ((k + 1) * 83492791)) >>> 0;
function wheelDisc(g, cx, cy, r, fillAt) {
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
    const d = Math.hypot(x - cx, y - cy);
    if (d > r + 0.4) continue;
    const ch = fillAt(x, y, d);
    if (ch) px(g, x, y, ch);
  }
}
function wheelCross(g, cx, cy, r, rot, rim, spoke) {
  for (let k = 0; k < 4; k++) {
    const a = rot + (k * Math.PI) / 2;
    line(g, cx, cy, Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), spoke);
  }
  for (let deg = 0; deg < 360; deg += 4) {
    const a = (deg * Math.PI) / 180, x = Math.round(cx + r * Math.cos(a)), y = Math.round(cy + r * Math.sin(a));
    px(g, x, y, rim);
    px(g, Math.round(cx + (r - 1) * Math.cos(a)), Math.round(cy + (r - 1) * Math.sin(a)), "l");
  }
  for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) px(g, x, y, rim);
}
function wheelFrame(kind, rot = 0) {
  const g = grid(17, 17), cx = 8, cy = 8, r = 7;
  if (kind === "packed") wheelDisc(g, cx, cy, r, (x, y) => "ylyl"[hsh(x, y, 1) % 4]);
  else if (kind === "burnt") wheelDisc(g, cx, cy, r, (x, y) => (hsh(x, y, 2) % 9 === 0 ? "E" : "A"));
  const dark = kind === "wet" || kind === "burnt", rim = dark || kind === "packed" ? "c" : "b";
  wheelCross(g, cx, cy, r, rot, rim, rim);
  if (kind === "packed") for (const [x, y] of [[3, 5], [4, 3], [8, 2], [12, 3], [13, 5], [13, 9], [12, 12], [3, 10], [5, 12], [11, 4]]) px(g, x, y, "q");
  if (kind === "packed") for (const a of [0.4, 1.5, 2.6, 3.7, 4.8, 5.9]) px(g, Math.round(cx + 8 * Math.cos(a)), Math.round(cy + 8 * Math.sin(a)), "y");
  if (kind === "wet") for (const x of [5, 8, 11]) px(g, x, 16, "v");
  return out(g);
}
const WHEEL_WET = [wheelFrame("wet")], WHEEL_BARE = [wheelFrame("bare")], WHEEL_PACKED = [wheelFrame("packed")], WHEEL_BURNT = [wheelFrame("burnt")];
// The burning wheel, four turns of the cross. Flame fills the gaps; the
// dark rim, spokes and hub stay readable over it.
function burnFrame(step) {
  const g = grid(25, 19), cx = 16, cy = 10, r = 7, rot = (step * Math.PI) / 8;
  wheelDisc(g, cx, cy, r, (x, y, d) => (d > r - 1.5 || hsh(x, y, 3 + step) % 5 === 0 ? "E" : hsh(x, y, 7) % 3 ? "E" : "F"));
  // tongues streaming behind (left), longest level with the hub, and over the top
  for (let y = cy - 5; y <= cy + 5; y++) {
    const len = Math.round(9 - Math.abs(y - cy) * 1.4) + (hsh(y, step, 5) % 2);
    for (let i = 0; i < len; i++) { const x = cx - r - i; if (x >= 0) px(g, x, y, i < 2 ? "F" : "E"); }
  }
  for (const [x, h] of [[13, 3], [16, 4], [19, 3]]) for (let j = 0; j < h; j++) px(g, x + (j > 1 ? 1 : 0), cy - r - j, j === h - 1 ? "F" : "E");
  wheelCross(g, cx, cy, r, rot, "c", "c");
  return out(g);
}
const WHEEL_BURN = [0, 1, 2, 3].map(burnFrame);
const BURN_C = [16, 10]; // the burning wheel's centre, art px

// ---- the horse cart, 46 x 24, facing right: horse in profile pulling a
// bed with two bare wheels upright on it and the driver aboard. Two
// frames: the horse's legs step and the bed wheels' spokes turn.
function cartWheel(g, cx, cy, r, rot) {
  for (let deg = 0; deg < 360; deg += 6) { const a = (deg * Math.PI) / 180; px(g, Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), "a"); }
  for (let k = 0; k < 4; k++) { const a = rot + (k * Math.PI) / 2; line(g, cx, cy, Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), "a"); }
  px(g, cx, cy, "k");
}
function cartFrame(step) {
  const g = grid(46, 24);
  // horse: body, neck and head up at the right of the horse, mane dark
  for (let y = 8; y <= 13; y++) for (let x = 3; x <= 19; x++) px(g, x, y, y === 8 ? "t" : "b");
  for (const [x, y] of [[13, 6], [14, 5], [15, 4], [16, 3], [17, 3], [18, 3], [19, 4], [20, 5], [20, 6], [19, 7], [18, 7], [17, 6], [15, 7]]) px(g, x, y, "b");
  for (const [x, y] of [[13, 6], [14, 5], [15, 4], [16, 3]]) px(g, x - 1, y, "k");
  px(g, 19, 5, "k"); hl(g, 18, 21, 7, "t"); px(g, 20, 8, "t"); // eye, muzzle
  const legs = step ? [[5, 23], [8, 21], [14, 22], [17, 23]] : [[5, 21], [8, 23], [14, 23], [17, 21]];
  for (const [x, foot] of legs) { line(g, x, 13, x + (foot > 21 ? 1 : 0), foot - 1, "b"); px(g, x + (foot > 21 ? 1 : 0), foot - 1, "k"); }
  px(g, 3, 9, "k"); px(g, 2, 10, "k"); // tail
  line(g, 20, 10, 26, 12, "a"); line(g, 19, 12, 26, 13, "a"); // shafts
  // bed and its frame
  for (let y = 13; y <= 16; y++) for (let x = 26; x <= 44; x++) px(g, x, y, y === 13 ? "q" : "t");
  for (let x = 26; x <= 44; x += 4) px(g, x, 13, "c");
  hl(g, 26, 44, 12, "a");
  // the bare wheels upright on the bed, their crosses showing
  cartWheel(g, 31, 7, 4, step ? Math.PI / 4 : 0); cartWheel(g, 40, 7, 4, step ? Math.PI / 4 : 0);
  // the driver aboard, cap on, facing the horse
  for (const [x, y, ch] of [[29, 2, "k"], [30, 2, "k"], [31, 2, "k"], [29, 3, "s"], [30, 3, "s"], [31, 3, "s"], [32, 3, "s"], [30, 4, "s"], [29, 5, "G"], [30, 5, "G"], [31, 5, "G"], [32, 5, "G"], [29, 6, "G"], [30, 6, "G"], [31, 6, "G"], [32, 6, "s"], [29, 7, "a"], [30, 7, "a"], [31, 7, "a"]]) px(g, x, y, ch);
  // the bed's own wheels, turning
  cartWheel(g, 30, 19, 4, step ? Math.PI / 4 : 0); cartWheel(g, 41, 19, 4, step ? Math.PI / 4 : 0);
  return out(g);
}
const CART = [cartFrame(0), cartFrame(1)];

// ---- the catch net (18 x 14) and a drying trestle (20 x 10).
const NET = (() => {
  const g = grid(18, 14);
  for (let y = 0; y < 14; y++) { px(g, 0, y, "b"); px(g, 17, y, "b"); }
  hl(g, 0, 17, 0, "b"); hl(g, 0, 17, 13, "b");
  for (let y = 2; y < 13; y += 2) for (let x = 2; x < 17; x += 3) px(g, x, y, "n");
  for (let y = 3; y < 13; y += 2) for (let x = 3; x < 17; x += 3) px(g, x, y, "g");
  return [out(g)];
})();
const TRESTLE = (() => {
  const g = grid(20, 10);
  hl(g, 1, 18, 1, "t"); line(g, 3, 2, 0, 9, "a"); line(g, 6, 2, 8, 9, "a"); line(g, 16, 2, 19, 9, "a"); line(g, 13, 2, 11, 9, "a");
  hl(g, 2, 17, 5, "a");
  return [out(g)];
})();

const PV = (frames, o = {}) => ({ frames, pal: OR_PAL, ...o });
const over = (frames) => PV(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, PV(people(who))])),
  ...Object.fromEntries(Object.entries(GRIDS).flatMap(([g, f]) => [[`${g}Snow`, over(snowTop(f, { rel: true }))], [`${g}Shades`, over(shadesOn(f, shadesAt([], true)))]])),
  wheelWet: PV(WHEEL_WET), wheelBare: PV(WHEEL_BARE), wheelPacked: PV(WHEEL_PACKED), wheelBurnt: PV(WHEEL_BURNT), wheelBurn: PV(WHEEL_BURN),
  cart: PV(CART), cartSnow: over(snowTop(CART, { rel: true })),
  net: PV(NET), trestle: PV(TRESTLE),
  rope: PV([ROPE]), straw: PV([STRAW]), rods: PV([RODS]), coil: PV([COIL]), lantern: PV([LANTERN]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen: hauled, out, dried, packed, rolled (count).
// → { part, cell, scene, stage (the hero box's first picture), landed,
// rollIt, top, tries, glow, wind, lean, snow, kid, slipRisk, look }
const GLOW_MAX = 96;
const glowOf = (ctx) => {
  const f = ctx.family, base = f === "fog" ? GLOW_MAX : f === "rain" || WILD(f) ? 48 : lampsLit(ctx) ? 84 : 64;
  return Math.round(ctx.band === "hot" ? base * 0.8 : base);
};
const dryWet = (ctx) => (ctx.wet || 0) > 0 && !["rain", "storm", "snow", "exceptional"].includes(ctx.family);
function plan(ctx, st = {}) {
  const f = ctx.family, c = cell(ctx), part = ctx.part;
  const rolled = Math.min(3, st.rolled || 0);
  const w = {
    part, cell: c, tries: f === "rain" || f === "storm" || f === "snow" || dryWet(ctx) ? 2 : 1, glow: glowOf(ctx),
    wind: windOf(ctx), lean: -EMBER_LEAN[windOf(ctx)] || 0, snow: f === "snow",
    kid: false, slipRisk: ctx.band === "freezing" && f !== "snow" && f !== "rain" && f !== "storm",
    look: skyLook(ctx, { warm: part === "day" && c >= 4 }), landed: 0, rollIt: false, top: "none",
  };
  if (part === "lead") {
    if (c === 0) return { ...w, scene: "watchSunk", stage: "riverSunk" };
    if (c === 1) return { ...w, scene: "haul", stage: "riverHaul" };
    if (c === 2) return { ...w, scene: "haulOut", stage: "riverHaul" };
    if (c === 3) return { ...w, scene: "bank", stage: "bank" };
    if (c === 4) return { ...w, scene: "liftTrestle", stage: "bank" };
    return { ...w, scene: "trestleWatch", stage: "trestle" };
  }
  if (c === 0) return { ...w, scene: "trestleWatch", stage: "trestle" };
  if (c === 1) return { ...w, scene: "pathRoll", stage: "path", kid: false };
  if (c === 2) return { ...w, scene: "meadowRods", stage: "meadow", kid: true };
  if (c === 3) return { ...w, scene: "cartRide", stage: "street" };
  const rollIt = rolled < 3;
  return { ...w, scene: "packRun", stage: "hill", landed: rolled, rollIt, top: rollIt ? "packed" : "none" };
}
// Where a figure stands beside a box on leg L: `pref` side first (44 px
// clear of the box edge at dist), then the other side when that side has
// no room, always 36 px from the spots already taken and inside the leg.
// Never clamped onto the box or another figure: no room, no figure.
function spotFor(box, L, pref, dist, taken = []) {
  const half = 15, cx = box.x + box.w / 2;
  for (const s of [pref, -pref]) {
    const x = s > 0 ? box.x + box.w + dist : box.x - dist;
    if (x < Math.min(L.x0, L.x1) + half || x > Math.max(L.x0, L.x1) - half) continue;
    if (taken.some((t) => Math.abs(t - x) < 36)) continue;
    return { x, face: x < cx ? 1 : -1, side: s };
  }
  return null;
}
const onLegX = (L, x) => Math.max(Math.min(L.x0, L.x1), Math.min(Math.max(L.x0, L.x1), x));

// ---- the hero box: one stage picture on one card, drawn from box.data
// (stage, off, landed, top, rodsOn, coil, snow, fog). The slope surface
// runs highest at the box's left (where the packed wheel stands) down to
// the card top at the nets on the right.
const BOX_H = 96;
const slopeY = (box, x) => box.y + box.h * (0.4 + 0.57 * Math.max(0, Math.min(1, (x - box.x) / box.w)));
function heroHtml(box) {
  const S = sprites(), b = box.data, W = box.w, H = box.h, off = b.off || 0;
  const div = (style, inner = "") => `<div style="position:absolute;${style}">${inner}</div>`;
  const ground = div(`left:0;bottom:0;width:${W}px;height:10px;background:#4f7f4a`);
  let h = "";
  if (b.stage === "riverSunk" || b.stage === "riverHaul") {
    const sp = S.wheelWet, wx = Math.round(W * 0.3) - sp.w / 2 + off, wy = H - 6 - sp.h + (b.stage === "riverHaul" ? 6 : 0);
    h += div(`left:0;bottom:0;width:${Math.round(W * 0.62)}px;height:20px;background:#3d5a80;border-top:2px solid #a8c8ec`);
    h += div(`left:${Math.round(W * 0.62)}px;bottom:0;width:${W - Math.round(W * 0.62)}px;height:10px;background:#4f7f4a`);
    if (b.stage === "riverHaul") {
      const rx = wx + sp.w - 4, ry = wy + sp.h - 22;
      h += div(`left:${rx}px;top:${ry}px;width:96px;height:3px;background:#6e5636;transform:rotate(-16deg);transform-origin:0 50%`);
      h += frameHtml(sp, 0, wx, wy, { style: "transform:rotate(-12deg)" });
    } else h += frameHtml(sp, 0, wx, wy);
  } else if (b.stage === "bank") {
    const sp = S.wheelWet;
    h += div(`left:0;bottom:0;width:${Math.round(W * 0.2)}px;height:20px;background:#3d5a80;border-top:2px solid #a8c8ec`);
    h += div(`left:${Math.round(W * 0.2)}px;bottom:0;width:${W - Math.round(W * 0.2)}px;height:10px;background:#4f7f4a`);
    h += frameHtml(sp, 0, Math.round(W * 0.42) - sp.w / 2 + off, H - 8 - sp.h);
  } else if (b.stage === "trestle") {
    const sp = S.wheelBare, tr = S.trestle, cx = Math.round(W * 0.42) + off;
    h += div(`left:0;bottom:0;width:${Math.round(W * 0.22)}px;height:20px;background:#3d5a80;border-top:2px solid #a8c8ec`);
    h += ground;
    h += frameHtml(tr, 0, cx - tr.w / 2, H - 6 - tr.h);
    h += frameHtml(sp, 0, cx - sp.w / 2, H - 6 - tr.h - sp.h + 10);
  } else if (b.stage === "path") {
    const sp = S.wheelBare;
    h += ground + div(`left:0;bottom:0;width:${W}px;height:8px;background:#b09a6a`);
    h += frameHtml(sp, 0, Math.round(W * 0.4) - sp.w / 2 + off, H - 8 - sp.h);
  } else if (b.stage === "meadow") {
    const sp = S.wheelBare, rd = S.rods, cx = Math.round(W * 0.4) + off;
    h += div(`left:0;bottom:0;width:${W}px;height:14px;background:#4f7f4a`);
    h += frameHtml(sp, 0, cx - sp.w / 2, H - 12 - sp.h);
    if (b.rodsOn) h += frameHtml(rd, 0, cx + sp.w / 2 - 8, H - 12 - rd.h + 6, { style: "transform:rotate(-18deg)" });
    else h += frameHtml(rd, 0, cx + sp.w / 2 + 4, H - 4 - rd.h, { style: "transform:rotate(24deg)" });
  } else if (b.stage === "street") {
    h += div(`left:0;bottom:0;width:${W}px;height:10px;background:#8a7a5f`);
    h += div(`left:0;bottom:10px;width:${W}px;height:2px;background:#6e5f49`);
  } else if (b.stage === "hill") {
    const op = b.fog ? "opacity:.55;" : "";
    h += div(`left:0;top:0;width:${W}px;height:${H}px;background:#274d2e;clip-path:polygon(0 40%,100% 97%,100% 100%,0 100%);${op}`);
    if (b.snow) h += div(`left:0;top:0;width:${W}px;height:${H}px;background:#2a1c14;clip-path:polygon(0 44%,100% 100%,100% 97%,0 41%)`);
    const nt = S.net;
    h += frameHtml(nt, 0, W - nt.w - 4, H - 6 - nt.h);
    for (let i = 0; i < (b.landed || 0); i++) {
      const sp = S.wheelBurnt, cx = W - nt.w - 20 - i * 30, sy = slopeY(box, box.x + cx);
      h += frameHtml(sp, 0, cx - sp.w / 2, sy - box.y - sp.h + 3);
    }
    if (b.landed) h += steadyGlowHtml(34, W - nt.w - 16, H - 18, { opacity: 0.4 });
    if (b.top === "packed") {
      const sp = S.wheelPacked, cx = 36, sy = slopeY(box, box.x + cx);
      h += frameHtml(sp, 0, cx - sp.w / 2, sy - box.y - sp.h + 3);
    }
    if (b.coil) { const sp = S.coil; h += frameHtml(sp, 0, W - sp.w - 2, H - 8 - sp.h); }
  }
  box.el.innerHTML = h;
}
function heroCard(run, D) {
  const pass = DECOR.forPass(run.owner), all = [...pass, ...DECOR.forDecor(run.owner)];
  const kept = D.el && all.find((c) => c.el === D.el);
  if (kept) return kept;
  const own = ownCard(run);
  const c = pickCard(upperCards(pass, 190).filter((q) => q.width >= 200), 248, { room: BOX_H + 8, tall: BOX_H, own })
    || pickCard(upperCards(pass, 170), 200, { room: BOX_H + 8, tall: BOX_H, own })
    || pickCard(upperCards(all, 170), 200, { room: BOX_H + 8, tall: BOX_H, own });
  if (c) D.el = c.el;
  return c;
}
const heroData = (X) => ({
  stage: X.p.stage, off: 0, landed: X.p.landed, top: X.p.top, rodsOn: false,
  coil: X.p.stage === "hill" && !X.p.rollIt, snow: X.p.snow, fog: X.ctx.family === "fog",
});
function layHero(X) {
  const { run, D, W } = X;
  const live = W.hero && propLive(W.hero);
  if (live) {
    const want = heroData(X), changed = {};
    for (const k of Object.keys(want)) if (live.data[k] !== want[k]) changed[k] = want[k];
    if (Object.keys(changed).length) propSet(run, live, changed, false);
    return;
  }
  const card = heroCard(run, D);
  if (!card) return;
  const w = Math.max(140, Math.min(232, card.width - 150));
  W.hero = run.decorate({
    id: "wheel", zone: "centre-top", at: 0.5, w, h: BOX_H, inset: 8, sink: 2,
    pick: onCardEl(card.el), draw: heroHtml, grow: fadeIn, leave: fadeOut, data: heroData(X),
  });
}
const heroOf = (W) => propLive(W.hero);
const heroBox = (W) => { const d = heroOf(W); return d && firstBox(d); };
// the leg on the hero card that figures may stand on, or null (one row
// under the strip, or no cards): then the cast strolls the bottom edge.
function stageLeg(X) {
  const b = heroBox(X.W);
  if (!b) return null;
  const c = DECOR.forPass(X.run.owner).find((q) => q.el === b.card.el);
  return c ? { leg: cardLeg(c, X.side, 26), box: b, card: c } : null;
}

// ---- the people on the stage card
const paceOf = (X) => { const k = X.look.hurry ? LOOKS.HURRY : 1; return { speed: 70 * k, cycle: 480 / k }; };
function member(X, C, s) {
  const { run, look, S } = X, grid = PEOPLE[s.who][0], kid = grid === "kind";
  const lk = (s.carry && s.carry.length) || s.lantern ? { ...look, acc: look.acc === "umbrella" ? null : look.acc } : look;
  const a = C.actor(S[s.who], s.name, {
    dress: (el) => LOOKS.dress(run, el, lk, {
      umbrella: kid ? [2, -18] : [4, -16], strips: { snow: S[`${grid}Snow`], shades: S[`${grid}Shades`] },
      glow: s.lantern ? 0 : 80, mouth: kid ? [4, 9] : [6, 10],
    }),
  });
  for (const k of s.carry || []) run.wear(a.el, S[k], HOLD[k][0], HOLD[k][1], k);
  if (s.lantern) {
    run.wear(a.el, S.lantern, HOLD.lantern[0], HOLD.lantern[1], "lantern");
    a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(26, LANTERN_GLOW[0], LANTERN_GLOW[1], { opacity: 0.5, attrs: 'data-look="lantern-glow"' }));
  }
  if (s.laden) a.carry = CARRY;
  return { ...s, a, x: null, face: s.face || 1 };
}
const hold = (C, m, f, ms, d) => $(C.hold([[m.a, f, d != null ? d : m.a.d]], ms));
const walkTo = (Y, m, x) => $(Y.C.walk(m.a, Y.L, onLegX(Y.L, x)));
const leaveAll = (Y, M) => Promise.all(M.filter((m) => m.x != null).map((m, i) => Y.C.wait(i * 260).then((ok) => ok && Y.C.exit(m.a, m.a.x < Y.box.x + Y.box.w / 2 ? -1 : 1))));
// A short walk with its facing kept (hauling back from the rope): the
// actor slides along the leg and its tracked place follows.
async function stepAlong(Y, m, dx) {
  const x = m.a.x, y = m.a.y;
  if (!(await Y.C.move(m.a.el, [Y.C.at(m.a, x, y), Y.C.at(m.a, x + dx, y)], Math.abs(dx) * 14))) return false;
  Y.C.place(m.a, x + dx, y, m.a.d);
  m.x = x + dx;
  return true;
}
// One slip on ice for a figure that walks: pose, slide, stand again.
async function slipOnce(Y, m) {
  if (!Y.look.slip || Y.slipped) return true;
  Y.slipped = true;
  Y.C.pose(m.a, SLIPF, m.a.d);
  const ok = await stepAlong(Y, m, m.a.d * 24);
  if (ok) Y.C.pose(m.a, STAND, m.face);
  return ok;
}
// How a figure answers the sky: a nod, palms out in the cold near the
// fire, or a hand out to the sky (skyLook's "palm" faces the fire, "nod"
// plain). Rain goes through LOOKS (umbrella) and a nod.
async function skyBeat(Y, list, ms = 1200) {
  if (!list.length) return true;
  if (Y.p.look === "nod") { list.forEach((m) => nod(Y.run, m.a)); return $(Y.C.wait(600)); }
  const pose = (m) => [m.a, REACH, Y.p.look === "warm" ? m.face : m.a.d];
  return $(Y.C.hold(list.map(pose), ms));
}
// A scene on the stage card: each spec {who, name, carry, lantern, laden,
// pref, dist, lag} gets its spot from the decoration's real box (spotFor);
// specs with no room are left out entirely. act(Y, M) plays once all
// placed figures stand; then they leave. No leg (one row, no cards):
// quick(X) marks the date's step and strollCast walks the bottom edge.
async function atHero(X, specs, act, strollList, quick) {
  const st = stageLeg(X);
  const planned = [];
  if (st) {
    const taken = [];
    for (const s of specs) {
      if (!s) continue;
      const spot = spotFor(st.box, st.leg, s.pref || 1, s.dist || 26, taken);
      if (!spot) continue;
      taken.push(spot.x);
      planned.push({ s, spot });
    }
  }
  if (!st || !planned.length) {
    if (quick) quick(X);
    if (strollList) return strollCast(X, strollList);
    return strollCast(X, specs);
  }
  const { leg: L, box } = st, Y = { ...X, L, box, d: heroOf(X.W) };
  return castPass(X.run, { side: X.side, legs: [L], stand: STAND, ...paceOf(X) }, async (C, legs) => {
    Y.C = C;
    const M = planned.map(({ s, spot }) => ({ ...member(Y, C, { ...s, face: spot.face }), spot }));
    const go = async (m, i) => {
      if (!(await C.wait(m.lag != null ? m.lag : i * 800))) return false;
      if (!(await C.drop(m.a, L, m.spot.x, m.spot.face))) return false;
      m.x = m.a.x;
      C.pose(m.a, STAND, m.face);
      return true;
    };
    if (!(await Promise.all(M.map(go))).every(Boolean)) return;
    if ((await act(Y, M)) === false) return;
    await leaveAll(Y, M);
  });
}
// The short version along the bottom edge: people (and a wheel, or the
// cart) stroll the screen's foot, held props and all.
function strollCast(X, list) {
  const items = list.filter(Boolean).slice(0, 4);
  return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    const Y = { ...X, C };
    const go = async (s, i) => {
      if (!(await C.wait(s.lag != null ? s.lag : i * 900))) return;
      let a;
      if (s.sp) a = C.actor(X.S[s.sp], s.name, { n: X.S[s.sp].n, cycle: 420 });
      else a = member(Y, C, s).a;
      await C.stroll(a, X.side, s.ms || 10000);
    };
    await Promise.all(items.map(go));
  });
}

// ---- Holy Saturday at the river (the haul-out; its hours are the show's own)
const haulAct = (toBank) => async (Y, M) => {
  const { C, run } = Y;
  diaryMark(Y.D, "hauled");
  await $(C.hold(M.map((m) => [m.a, REACH, m.face]), 700));
  for (let i = 0; i < (toBank ? 3 : 2); i++) {
    await Promise.all(M.map((m) => stepAlong(Y, m, m.spot.side * 14)));
    if (i === 0) propSet(run, heroOf(Y.W), { off: (heroOf(Y.W).data.off || 0) + 10 }, false);
  }
  if (!toBank && M[1]) await slipOnce(Y, M[1]);
  if (toBank) {
    diaryMark(Y.D, "out");
    propSet(run, heroOf(Y.W), { stage: "bank", off: 16 }, false);
  }
  return $(C.hold(M.map((m) => [m.a, STAND, m.face]), 800));
};
const HAULERS = [
  { who: "helpA", name: "hauler", carry: ["rope"], pref: 1, dist: 24 },
  { who: "helpB", name: "hauler", pref: 1, dist: 60, lag: 700 },
];
const HAUL_STROLL = [
  { sp: "wheelWet", name: "wheel", lag: 0 }, { who: "helpA", name: "hauler", carry: ["rope"], lag: 600 }, { who: "helpB", name: "hauler", lag: 1200 },
];
async function paceOutside(Y, m) {
  const to = onLegX(Y.L, m.a.x + m.spot.side * 30);
  if (Math.abs(to - m.a.x) > 8) await walkTo(Y, m, to);
  await slipOnce(Y, m);
}
const SCENES = {
  watchSunk: (X) => atHero(X, [{ who: "watch", name: "watchman", lantern: true, pref: 1, dist: 26 }], async (Y, [m]) => {
    if (!m) return true;
    await hold(Y.C, m, STAND, 1500, m.face);
    nod(Y.run, m.a);
    await paceOutside(Y, m);
    return hold(Y.C, m, STAND, 700, m.face);
  }, [{ who: "watch", name: "watchman", lantern: true }]),
  haul: (X) => atHero(X, HAULERS, haulAct(false), HAUL_STROLL, (X) => diaryMark(X.D, "hauled")),
  haulOut: (X) => atHero(X, HAULERS, haulAct(true), HAUL_STROLL, (X) => { diaryMark(X.D, "hauled"); diaryMark(X.D, "out"); }),
  bank: (X) => atHero(X, [
    { who: "helpA", name: "helper", pref: 1, dist: 24 }, { who: "helpB", name: "helper", pref: -1, dist: 24, lag: 700 },
  ], async (Y, M) => {
    diaryMark(Y.D, "out");
    await $(Y.C.hold(M.map((m) => [m.a, REACH, m.face]), 800));
    const right = M.find((m) => m.spot.side > 0) || M[0];
    if (right) {
      await stepAlong(Y, right, 14);
      propSet(Y.run, heroOf(Y.W), { off: (heroOf(Y.W).data.off || 0) + 12 }, false);
      await stepAlong(Y, right, 12);
      propSet(Y.run, heroOf(Y.W), { off: (heroOf(Y.W).data.off || 0) + 12 }, false);
    }
    return $(Y.C.hold(M.map((m) => [m.a, STAND, m.face]), 700));
  }, [{ sp: "wheelWet", name: "wheel", lag: 0 }, { who: "helpA", name: "helper", lag: 600 }, { who: "helpB", name: "helper", lag: 1200 }], (X) => diaryMark(X.D, "out")),
  liftTrestle: (X) => atHero(X, [
    { who: "helpA", name: "helper", pref: 1, dist: 24 }, { who: "helpB", name: "helper", pref: -1, dist: 24, lag: 700 },
  ], async (Y, M) => {
    diaryMark(Y.D, "dried");
    await $(Y.C.hold(M.map((m) => [m.a, UP, m.face]), 1300));
    propSet(Y.run, heroOf(Y.W), { stage: "trestle", off: 0 }, false);
    await $(Y.C.hold(M.map((m) => [m.a, UP, m.face]), 600));
    return $(Y.C.hold(M.map((m) => [m.a, STAND, m.face]), 800));
  }, [{ sp: "wheelWet", name: "wheel", lag: 0 }, { who: "helpA", name: "helper", lag: 600 }], (X) => diaryMark(X.D, "dried")),
  trestleWatch: (X) => {
    const who = X.p.cell === 0 ? "watch" : "helpB", nm = X.p.cell === 0 ? "watchman" : "checker";
    return atHero(X, [{ who, name: nm, lantern: true, pref: 1, dist: 26 }], async (Y, [m]) => {
      if (!m) return true;
      await paceOutside(Y, m);
      await hold(Y.C, m, REACH, 1300, m.face);
      Y.C.pose(m.a, STAND, m.face);
      nod(Y.run, m.a);
      return $(Y.C.wait(500));
    }, [{ who, name: nm, lantern: true }]);
  },
  pathRoll: (X) => atHero(X, [{ who: "helpA", name: "helper", pref: -1, dist: 26 }], async (Y, [m]) => {
    if (!m) return true;
    await hold(Y.C, m, REACH, 700, m.face);
    await stepAlong(Y, m, 16);
    propSet(Y.run, heroOf(Y.W), { off: (heroOf(Y.W).data.off || 0) + 22 }, false);
    await hold(Y.C, m, STAND, 800, 1);
    return slipOnce(Y, m);
  }, [{ sp: "wheelBare", name: "wheel", lag: 0 }, { who: "helpA", name: "helper", lag: 600 }]),
  meadowRods: (X) => atHero(X, [
    { who: "helpA", name: "helper", carry: ["rods"], laden: true, pref: 1, dist: 24 },
    { who: "kind", name: "child", pref: 1, dist: 62, lag: 700 },
  ], async (Y, M) => {
    const [a, kid] = M;
    if (a) {
      await hold(Y.C, a, REACH, 800, a.face);
      propDrop(a.a, "rods");
      a.a.carry = null;
      propSet(Y.run, heroOf(Y.W), { rodsOn: true }, false);
      await hold(Y.C, a, STAND, 700, a.face);
    }
    if (kid) { nod(Y.run, kid.a); await hold(Y.C, kid, STAND, 800, kid.face); }
    return true;
  }, [{ sp: "wheelBare", name: "wheel", lag: 0 }, { who: "helpA", name: "helper", carry: ["rods"], laden: true, lag: 600 }, { who: "kind", name: "child", lag: 1200 }]),
};

// ---- Easter Sunday afternoon: the bare wheels on a horse cart through
// the old town. The cart rolls the whole stage leg, two helpers walk
// behind it on the same leg (they step in behind the moving cart, each
// clear of the one ahead), and the cart fades out at the leg's end. No
// cards: cart and helpers stroll the bottom edge.
async function cartRide(X) {
  const st = stageLeg(X);
  if (!st) return strollCast(X, [
    { sp: "cart", name: "cart", lag: 0, ms: 11000 }, { who: "helpA", name: "helper", lag: 1200 },
    { who: "helpB", name: "helper", lag: 2300 },
  ]);
  const { leg: L, box } = st, Y = { ...X, L, box }, pace = paceOf(X);
  return castPass(X.run, { side: X.side, legs: [L], stand: STAND, ...pace }, async (C) => {
    Y.C = C;
    const cart = C.actor(X.S.cart, "cart", {
      n: 2, cycle: 560, speed: pace.speed,
      dress: (el) => LOOKS.dress(X.run, el, X.look, { strips: { snow: X.S.cartSnow }, glow: 0, sweat: false }),
    });
    const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1), feet = L.y;
    const x0 = lo + cart.w / 2 + 4, x1 = hi - cart.w / 2 - 4;
    const helpers = [{ who: "helpA", name: "helper", lag: 1400, back: 74 }, { who: "helpB", name: "helper", lag: 2500, back: 114 }].map((s) => ({ ...member(Y, C, { ...s, face: 1 }), ...s }));
    const walkHelper = async (m) => {
      if (!(await C.wait(m.lag))) return false;
      const pos = actorAt(cart.el);
      if (!pos) return false;
      const sx = Math.max(lo + 15, pos.x - m.back);
      C.place(m.a, sx, feet, 1); m.x = sx;
      if (!(await C.walk(m.a, L, x1 - m.back))) return false;
      C.pose(m.a, STAND, 1);
      return true;
    };
    const hs = helpers.map(walkHelper);
    C.place(cart, x0, feet, 1);
    if (!(await C.move(cart.el, [{ ...C.at(cart, x0, feet), opacity: 0 }, { ...C.at(cart, x0, feet), opacity: 1 }], 500))) return;
    const okCart = await C.walk(cart, L, x1);
    if (okCart) await C.move(cart.el, [{ ...C.at(cart, cart.x, cart.y), opacity: 1 }, { ...C.at(cart, cart.x, cart.y), opacity: 0 }], 600);
    if (!okCart || !(await Promise.all(hs)).every(Boolean)) return;
    await leaveAll(Y, helpers);
  });
}
SCENES.cartRide = cartRide;

// ---- the heart: Easter Sunday dusk and evening. The packed wheel at the
// hilltop is patted, the helpers step clear off the slope, the straw
// catches with a slow glow (two tries on wet wood), and the burning wheel
// rolls down the slope into the nets, turning at the speed it rolls. One
// whole run a sequence, wheel after wheel, never more than three in the
// nets; then two adults by the embers.
async function packRun(X) {
  const { run, p, S } = X;
  if (!p.rollIt) {
    return atHero(X, [
      { who: "helpA", name: "helper", pref: 1, dist: 24 }, { who: "helpB", name: "helper", pref: 1, dist: 62, lag: 700 },
    ], async (Y, M) => {
      const [a] = M;
      if (a) {
        await hold(Y.C, a, REACH, 1200, a.face);
        const nx = Y.box.x + Y.box.w - 30;
        puff(run, nx, Y.box.y + Y.box.h - 26, { n: 2, spread: 8, colour: "#d8d8d8", dy: -10 });
        Y.C.pose(a.a, STAND, a.face);
      }
      return skyBeat(Y, M, 1600);
    }, [{ who: "helpA", name: "helper" }, { who: "helpB", name: "helper", lag: 900 }]);
  }
  const st = stageLeg(X);
  if (!st) return packRunStroll(X);
  const { leg: L, box } = st, Y = { ...X, L, box };
  return castPass(run, { side: X.side, legs: [L], stand: STAND, ...paceOf(X) }, async (C) => {
    Y.C = C;
    const taken = [], M = [];
    for (const s of [
      { who: "helpA", name: "packer", carry: ["straw"], laden: true, pref: -1, dist: 26 },
      { who: "helpB", name: "packer", pref: -1, dist: 64, lag: 700 },
      { who: "watch", name: "watcher", lantern: true, pref: 1, dist: 26, lag: 1300 },
    ]) {
      const spot = spotFor(box, L, s.pref, s.dist, taken);
      if (!spot) continue;
      taken.push(spot.x);
      M.push({ ...member(Y, C, { ...s, face: spot.face }), spot });
    }
    const go = async (m, i) => {
      if (!(await C.wait(m.lag != null ? m.lag : i * 700))) return false;
      if (!(await C.drop(m.a, L, m.spot.x, m.spot.face))) return false;
      m.x = m.a.x; C.pose(m.a, STAND, m.face); return true;
    };
    if (!(await Promise.all(M.map(go))).every(Boolean)) return;
    const packers = M.filter((m) => m.name === "packer"), watcher = M.find((m) => m.name === "watcher");
    diaryMark(Y.D, "packed");
    if (packers.length) await $(C.hold(packers.map((m) => [m.a, REACH, m.face]), 1700));
    // step clear: uphill off the slope, outside the box, before any roll
    for (const m of packers) {
      const edge = m.spot.side > 0 ? box.x + box.w + 80 : box.x - 80;
      const to = onLegX(L, edge), cx = box.x + box.w / 2;
      if (to > box.x - 16 && to < box.x + box.w + 16) {
        if (!(await C.exit(m.a, m.spot.side))) return;
        m.x = null;
      } else {
        if (!(await C.walk(m.a, L, to))) return;
        m.x = m.a.x = to; m.face = to < cx ? 1 : -1;
        C.pose(m.a, STAND, m.face);
      }
    }
    const present = M.filter((m) => m.x != null);
    // light it: a slow glow up on the hilltop wheel, smoke first on a miss
    const topCx = box.x + 36, topFeet = slopeY(box, topCx) + 3;
    const w = C.actor(S.wheelBurn, "burnWheel", { n: 4, cycle: 340 });
    w.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(p.glow, (BURN_C[0] + 1) * 2, (BURN_C[1] + 1) * 2, { opacity: 0.7, attrs: 'data-look="wheel-glow"' }));
    C.place(w, topCx, topFeet, 1);
    propSet(run, heroOf(X.W), { top: "none" }, false);
    for (let i = 0; i < p.tries; i++) run.later(i * 1400, () => puff(run, topCx - 12, topFeet - 34, { n: i === 0 && p.tries > 1 ? 3 : 2, spread: 10, colour: "#d8d8d8", dy: -12 }));
    if (!(await C.move(w.el, [{ ...C.at(w, topCx, topFeet), opacity: 0 }, { ...C.at(w, topCx, topFeet), opacity: 1 }], 2600))) return;
    C.pose(w, 0, 1);
    diaryMark(Y.D, "rolled", p.landed + 1);
    // roll: down the slope line to the nets, cross turning with the ground
    const endCx = box.x + box.w - 4 - S.net.w - 20, endFeet = slopeY(box, endCx) + 3;
    const midCx = (topCx + endCx) / 2, midFeet = slopeY(box, midCx) + 3;
    const dist = Math.hypot(endCx - topCx, endFeet - topFeet), speed = 88 * (X.look.hurry ? LOOKS.HURRY : 1);
    const dur = Math.round((dist / speed) * 1000), frameMs = Math.max(160, Math.round(((Math.PI * 34) / 4 / speed) * 1000));
    C.cycle(w, 0, 4, frameMs, 1);
    let rolling = true;
    (async () => {
      while (rolling && !C.halted && !run.dead) {
        const at = actorAt(w.el);
        if (at) puff(run, at.x - 26, at.y - 32, { n: 1, spread: 6, colour: "#d8d8d8", dy: -9 });
        if (!(await C.wait(540))) break;
      }
    })();
    const ok = await C.move(w.el, [C.at(w, topCx, topFeet), C.at(w, midCx, midFeet), C.at(w, endCx, endFeet)], dur, "linear");
    rolling = false;
    if (!ok) return;
    w.x = endCx; w.y = endFeet;
    C.pose(w, 2, 1);
    present.forEach((m) => nod(run, m.a));
    if (!(await C.wait(700))) return;
    propSet(run, heroOf(X.W), { landed: p.landed + 1 }, false);
    if (!(await C.move(w.el, [{ ...C.at(w, endCx, endFeet), opacity: 1 }, { ...C.at(w, endCx, endFeet), opacity: 0 }], 1300))) return;
    if (watcher && watcher.x != null) C.pose(watcher.a, STAND, watcher.face);
    await skyBeat(Y, present, 1800);
    await leaveAll(Y, present);
  });
}
SCENES.packRun = packRun;
// No cards: the packed wheel strolls in with its packer along the bottom
// edge, catches, and the burning wheel rolls past with two helpers behind.
async function packRunStroll(X) {
  const { run, p, S } = X, dir = X.side;
  diaryMark(X.D, "packed");
  return castPass(run, { side: X.side, legs: null }, async (C) => {
    const Y = { ...X, C };
    const packed = C.actor(S.wheelPacked, "wheel", { n: 1, cycle: 420 });
    const packer = member(Y, C, { who: "helpA", name: "packer", carry: ["straw"], laden: true, face: dir });
    const strollPacked = C.stroll(packed, dir, 9000);
    const strollPacker = C.wait(600).then((ok) => ok && C.stroll(packer.a, dir, 9000));
    if (!(await C.wait(2300))) return;
    const pos = actorAt(packed.el);
    if (!pos) { await Promise.all([strollPacked, strollPacker]); return; }
    await C.move(packed.el, [{ ...C.at(packed, pos.x, pos.y), opacity: 1 }, { ...C.at(packed, pos.x, pos.y), opacity: 0 }], 400);
    const w = C.actor(S.wheelBurn, "burnWheel", { n: 4, cycle: 340 });
    w.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(p.glow, (BURN_C[0] + 1) * 2, (BURN_C[1] + 1) * 2, { opacity: 0.7, attrs: 'data-look="wheel-glow"' }));
    C.place(w, pos.x, pos.y, dir);
    for (let i = 0; i < p.tries; i++) run.later(i * 1300, () => puff(run, pos.x - dir * 14, pos.y - 34, { n: 2, spread: 10, colour: "#d8d8d8", dy: -12 }));
    if (!(await C.move(w.el, [{ ...C.at(w, pos.x, pos.y), opacity: 0 }, { ...C.at(w, pos.x, pos.y), opacity: 1 }], 2300))) return;
    diaryMark(X.D, "rolled", p.landed + 1);
    propSet(run, heroOf(X.W), { top: "none", landed: p.landed + 1 }, false);
    const speed = 88 * (X.look.hurry ? LOOKS.HURRY : 1), toX = pos.x + dir * Math.max(160, innerWidth * 0.45);
    const frameMs = Math.max(160, Math.round(((Math.PI * 34) / 4 / speed) * 1000));
    C.cycle(w, 0, 4, frameMs, dir);
    const helpers = [{ who: "helpB", name: "helper", lag: 500 }, { who: "watch", name: "helper", lag: 1500 }].map((s) => member(Y, C, { ...s, face: dir }));
    const roll = C.move(w.el, [C.at(w, pos.x, pos.y), C.at(w, toX, pos.y)], Math.round((Math.abs(toX - pos.x) / speed) * 1000), "linear");
    const behind = Promise.all(helpers.map((m, i) => C.wait([500, 1500][i]).then((ok) => ok && C.stroll(m.a, dir, 8000))));
    const ok = await roll;
    await Promise.all([behind, strollPacker]);
    if (ok) await C.move(w.el, [{ ...C.at(w, toX, pos.y), opacity: 1 }, { ...C.at(w, toX, pos.y), opacity: 0 }], 1100);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const W = run.or || (run.or = { seq: 0, side: -1 });
  W.side = -W.side;
  W.seq++;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "orDate", { el: null }), p = plan(ctx, D.st);
  const X = { run, ctx, p, D, W, S: sprites(), side: W.side, look: LOOKS.of(ctx) };
  layHero(X);
  await SCENES[p.scene](X);
  await run.sleep(1200);
}

defineSeason({
  id: "osterraederlauf-de",
  name: "Osterräderlauf",
  aka: ["Osterrad"],
  since: "0.3.3",
  cultures: ["germany"],
  date: DATE.westernEaster(0),
  region: ["North Rhine-Westphalia"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the cart", select: '[data-sf-actor="cart"]' },
    decor: { name: "the wheel stage", id: "wheel", min: 1 },
  },
  internals: {
    ART, OR_PAL, sprites, ADULT, KIND, PEOPLE, people, WHEEL_WET, WHEEL_BARE, WHEEL_PACKED, WHEEL_BURN, WHEEL_BURNT,
    CART, NET, TRESTLE, ROPE, STRAW, RODS, COIL, LANTERN, SLIPF, STAND, REACH, UP, CARRY, plan, spotFor, glowOf, slopeY, GLOW_MAX, BURN_C,
  },
});
