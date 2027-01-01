// tucanijada-rs: Tucanijada, Orthodox Easter Sunday in Mokrin, and the day before (a grandmother chooses her egg by ear and a boy guards it; on Sunday the egg-tapping contest, the winning egg cut in two, the cup carried home in a cap)
//
// The village championship of Mokrin, Banat: tapping dyed hen's eggs, judges,
// the tap on the teeth, the winning egg eaten by champion and judge, a cup and
// a class for children. The people, the hen at the contest, the boy's cap, the
// ways and the nights are the show's own. Nobody real is drawn; Easter itself
// stays with the Easter show. No umbrellas: eggs, cap and cup need the hands.

// ---- art. Figures and things are composed from parts on grids: x in art px
// from the middle, h in art px above the feet (scale 2, outline added by paint).
const TU_PAL = {
  ...PAL,
  K: "#2e2a2a", m: "#8f342c", V: "#8a5bb0", v: "#6c4390", M: "#a2a4b0", D: "#7b7d89", G: "#35784e", F: "#255738",
  R: "#c4382f", q: "#e9b0ac", T: "#e9c766", t: "#b98f34", J: "#a9ccf0", j: "#7ea6d4", O: "#ee8a2c", Q: "#c46a18",
  Y: "#f2c443", Z: "#c99a28", U: "#3a68b4", C: "#8b5a2e", c: "#5f3a1c", H: "#d5d6de", h: "#3a3030", I: "#8a572c",
  S: "#55a85c", z: "#c5e4b4", N: "#f4f3ec", n: "#d3d2cc", W: "#ffffff", i: "#d3e1f2", E: "#6f87a8", B: "#e3ecf8",
  A: "#b7794a", P: "#c9a06a", p: "#8a6a3e", L: "#b9bcc7", l: "#858a99", 1: "#d62f25", 2: "#f6cf1e", 3: "#3fa344",
  4: "#f08a1c", 5: "#2a66d2", 6: "#b4dba4", 7: "#f7f4ea", 8: "#f3c93a", 9: "#b8860f", f: "#ffd76a", x: "#5c88c8",
};
const GW = 40, GH = 42, MID = 20; // a figure's grid
const dot = (g, x, h, ch) => px(g, MID + x, g.length - 1 - h, ch);
const box = (g, x0, x1, h0, h1, ch) => { for (let h = h0; h <= h1; h++) for (let x = x0; x <= x1; x++) dot(g, x, h, ch); };
const seg = (g, x0, h0, x1, h1, ch, thick = 2) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(h1 - h0), 1);
  for (let i = 0; i <= n; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / n), h = Math.round(h0 + ((h1 - h0) * i) / n);
    dot(g, x, h, ch); if (thick > 1) { dot(g, x + 1, h, ch); }
  }
};
// An arm of one length from the shoulder to the hand: the elbow hangs where it must.
function limb(g, sx, sh, hx, hh, len, sleeve, skin, bare, out = -1) {
  const d = Math.hypot(hx - sx, hh - sh), L = Math.min(len, d + 1.6), k = d < L ? Math.sqrt((L / 2) ** 2 - (d / 2) ** 2) : 0;
  let nx = (hh - sh) / (d || 1), nh = -(hx - sx) / (d || 1);
  if (nh * out < 0) { nx = -nx; nh = -nh; } // out -1: the elbow down
  const ex = Math.round((sx + hx) / 2 + nx * k), eh = Math.round((sh + hh) / 2 + nh * k);
  seg(g, sx, sh, ex, eh, sleeve); seg(g, ex, eh, hx, hh, bare ? skin : sleeve);
}
const EGG = [
  [4, 5, [[1, 2], [0, 3], [0, 3], [0, 3], [1, 2]]],
  [5, 6, [[1, 3], [1, 3], [0, 4], [0, 4], [0, 4], [1, 3]]],
  [7, 9, [[2, 4], [1, 5], [1, 5], [0, 6], [0, 6], [0, 6], [0, 6], [1, 5], [2, 4]]],
];
// An egg standing with its foot at h, its middle at x. crack: a white zigzag; lying: on its side.
function egg(g, x, h, size, ch, o = {}) {
  const [w, ht, rows] = EGG[size], x0 = x - (w >> 1);
  rows.forEach(([a, b], i) => {
    for (let k = a; k <= b; k++) {
      if (o.lying) dot(g, x - (ht >> 1) + i, h + k, ch);
      else dot(g, x0 + k, h + ht - 1 - i, ch);
    }
  });
  if (!o.lying && ch !== "7") dot(g, x0 + 1, h + ht - 3, ch === "2" || ch === "6" ? "W" : "q");
  if (o.crack) for (let k = 0; k < w; k++) { dot(g, x0 + k, h + (ht >> 1) + (k % 2), "W"); dot(g, x0 + k, h + (ht >> 1) + (k % 2) - 1, k % 2 ? "W" : ch); }
}
// The cap upside down: a bowl lined with wool, its peak out to one side.
function capBed(g, x, h, o = {}) {
  box(g, x - 3, x + 3, h, h, "c"); box(g, x - 5, x + 5, h + 1, h + 3, "A"); box(g, x - 5, x + 5, h + 4, h + 4, "c");
  box(g, x + 6, x + 9, h + 4, h + 4, "c"); box(g, x + 6, x + 8, h + 3, h + 3, "A");
  if (o.wool) { box(g, x - 4, x + 4, h + 4, h + 5, "L"); for (let k = -4; k <= 4; k += 2) dot(g, x + k, h + 5, "W"); }
  if (o.egg) egg(g, x, h + 4, 0, o.egg);
  if (o.cup) cupAt(g, x, h + 3);
}
function cupAt(g, x, h, lying) {
  if (lying) { box(g, x - 4, x + 2, h + 1, h + 5, "8"); box(g, x + 3, x + 4, h + 2, h + 4, "9"); box(g, x - 5, x - 5, h, h + 6, "9"); box(g, x - 2, x, h + 6, h + 6, "9"); return; }
  box(g, x - 3, x + 3, h, h, "9"); box(g, x - 1, x + 1, h + 1, h + 2, "8");
  box(g, x - 2, x + 2, h + 3, h + 3, "8"); box(g, x - 4, x + 4, h + 4, h + 7, "9"); box(g, x - 3, x + 3, h + 4, h + 7, "8"); box(g, x - 5, x + 5, h + 8, h + 8, "9"); box(g, x - 4, x + 4, h + 9, h + 9, "k");
  dot(g, x - 2, h + 6, "W"); dot(g, x - 2, h + 5, "W");
  for (const s of [-1, 1]) { dot(g, x + s * 4, h + 7, "9"); dot(g, x + s * 5, h + 6, "9"); dot(g, x + s * 5, h + 5, "9"); dot(g, x + s * 4, h + 4, "9"); }
}
function strawHat(g, x, h) { box(g, x - 7, x + 7, h, h, "T"); box(g, x - 4, x + 4, h + 1, h + 3, "T"); box(g, x - 4, x + 4, h + 1, h + 1, "R"); box(g, x - 3, x + 3, h + 4, h + 4, "t"); }
function cardigan(g, x, h) { box(g, x - 4, x + 4, h + 3, h + 5, "M"); box(g, x - 6, x - 4, h - 2, h + 4, "M"); box(g, x + 4, x + 6, h - 2, h + 4, "M"); box(g, x - 6, x - 4, h - 2, h - 2, "D"); box(g, x + 4, x + 6, h - 2, h - 2, "D"); box(g, x - 3, x + 3, h + 1, h + 2, "M"); box(g, x, x, h + 1, h + 5, "D"); box(g, x - 2, x + 2, h + 6, h + 6, "D"); }

// The cast: leg, torso and half width of the torso, arm length, colours.
const CAST = {
  gran: { name: "gran", leg: 4, body: 9, hw: 4, arm: 15, top: "V", sh: "v", low: "V", skirt: 1, hair: "H", bun: 1, cardi: 1 },
  boy: { leg: 5, body: 6, hw: 3, arm: 13, top: "Y", sh: "Z", low: "U", hair: "I", cap: 1, ears: 1, kid: 1 },
  judge: { leg: 12, body: 11, hw: 3, arm: 16, top: "G", sh: "F", low: "D", legs: "s", hem: 5, skirt: 1, hair: "a", bun: 1, glasses: 1, front: 1, drawnBack: 1 },
  farmer: { leg: 7, body: 10, hw: 7, arm: 18, top: "R", sh: "d", low: "a", hair: "k", beard: 1, hat: 1, check: 1 },
  young: { leg: 10, body: 9, hw: 3, arm: 17, neck: 3, top: "J", sh: "j", low: "D", hair: "I" },
  woman: { leg: 8, body: 9, hw: 4, arm: 17, top: "O", sh: "Q", low: "F", hair: "h" },
  tiny: { leg: 3, body: 5, hw: 3, arm: 10, top: "S", sh: "z", low: "a", hair: "a", glasses: 1, stripes: 1, kid: 1 },
};
const headAt = (k, p = {}) => { const c = CAST[k]; return (p.sit ? 6 : c.leg) + c.body + (c.neck || 0) - (p.hd || 0) - (p.crouch || 0); };
// The head: 9 wide, 8 tall, its chin row at h. Side (looking right) or front.
function headOn(g, c, x, h, p, look) {
  const front = c.front || p.front, f = p.back ? -1 : 1;
  const lean = (dh) => (p.tilt ? (dh >= 5 ? -2 : dh >= 3 ? -1 : 0) * f : 0);
  const at = (dx, dh, ch) => dot(g, x + dx * (front ? 1 : f) + lean(dh), h + dh, ch);
  const run = (a, b, dh, ch) => { for (let k = a; k <= b; k++) at(k, dh, ch); };
  run(-3, 3, 0, "s"); for (let d = 1; d <= 6; d++) run(-4, 4, d, "s"); run(-3, 3, 7, "s");
  // hair
  run(-3, 3, 7, c.hair); run(-4, 4, 6, c.hair);
  if (front) { if (!c.drawnBack) for (let d = 2; d <= 5; d++) { at(-4, d, c.hair); at(4, d, c.hair); } }
  else { for (let d = 1; d <= 5; d++) { at(-4, d, c.hair); at(-3, d, c.hair); } }
  if (c.bun) { const bx = front ? 0 : -5, bh = front ? 8 : 5; for (let d = 0; d <= 2; d++) run(bx - 1, bx + 1, bh + d - (front ? 0 : 1), c.hair); }
  if (look.wind && !c.bun) { at(-5, 4, c.hair); at(-6, 5, c.hair); }
  if (c.ears) for (const s of front ? [-1, 1] : [-1]) { for (const d of [2, 3, 4]) { at(s * 5, d, "s"); at(s * 4, d, "s"); } at(s * 6, 3, "s"); at(s * 6, 4, "s"); at(s * 5, 3, "q"); }
  // eyes and mouth
  const ex = front ? [-2, 2] : c.glasses ? [-1, 3] : [0, 3];
  for (const e of ex) {
    if (p.eyes === "shut") { at(e, 4, "K"); at(e - 1, 4, "K"); }
    else { at(e, 4, "K"); if (!c.glasses) at(e, 5, "K"); }
    if (c.glasses) { // a dark rim round a white lens
      run(e - 1, e + 1, 2, "U"); run(e - 1, e + 1, 5, "U"); for (const d of [3, 4]) { at(e - 1, d, "U"); at(e + 1, d, "U"); }
      at(e, 3, look.frost ? "B" : "W"); if (look.frost) run(e - 1, e + 1, 5, "B"); // frosted over the top
    }
  }
  if (c.glasses) at(front ? 0 : 1, 4, "U"); // the bridge
  const mx = front ? -1 : 1;
  if (p.mouth === "teeth") { run(mx, mx + 2, 1, "m"); run(mx, mx + 2, 2, "W"); }
  else if (p.mouth === "open") { run(mx, mx + 2, 1, "m"); run(mx, mx + 2, 2, "m"); }
  else if (p.mouth === "gap") { run(mx - 1, mx + 3, 2, "m"); run(mx - 1, mx + 3, 0, "m"); run(mx - 1, mx + 3, 1, "m"); at(mx - 1, 2, "W"); at(mx + 3, 2, "W"); at(mx, 2, "W"); at(mx + 2, 2, "W"); }
  else run(mx, mx + 2 - (front ? 0 : 1), 1, "m");
  if (c.beard) { run(-3, 4, 0, "h"); run(-3, 4, -1, "h"); run(-2, 3, -2, "h"); run(-3, -1, 1, "h"); run(-3, -2, 2, "h"); at(4, 1, "h"); run(0, 2, 2, "h"); run(1, 2, 1, "m"); }
}
// One figure. p: the pose (near, far: [x, h] of each hand in the figure's own
// direction; hd: the head lower; hx: the head forward; lean; walk 0–3; sit).
function figure(k, p = {}, look = {}) {
  const c = CAST[k], g = grid(GW, GH), front = c.front || p.front;
  const wet = look.wet && !p.indoor, snow = look.snow && !p.indoor, wind = look.wind && !p.indoor ? p.wind || -1 : 0, hot = look.hot;
  const lg = p.sit ? 6 : c.leg - (p.crouch || 0), sh = lg + c.body - 1, lean = p.lean || 0;
  const top = p.gown ? "N" : c.top, shade = p.gown ? "n" : c.sh, low = p.gown ? "N" : c.low, hw = c.hw + (p.gown ? 1 : 0);
  const skin = "s", bare = hot, cardi = c.cardi && !hot && !p.nocardi;
  const sleeve = cardi && !p.gown ? "M" : wet ? c.top : top, under = cardi && !p.gown ? "D" : shade;
  const holdsHat = c.hat && wind && !p.bare && !p.far && !p.wing;
  const far = holdsHat ? [lean - 6, headAt(k, p) + 7] : p.far || [front ? 5 : -3, lg + 1], near = p.near || [front ? -5 : 3, lg + 1];
  const shF = front ? [hw - 1 + lean, sh - 1] : [lean - 2, sh - 1], shN = front ? [-hw + lean, sh - 1] : [lean + 1, sh - 1];
  if (p.wing) for (const s of [-1, 1]) { const ex = s * 13, eh = sh + p.wing * 2 + 2; seg(g, s * (hw - 1), sh - 1, ex, eh, shade); seg(g, ex, eh, s * 4, sh - 6, sleeve); box(g, s * 4, s * 4 + 1, sh - 7, sh - 6, skin); box(g, ex - 1, ex + 1, eh - 1, eh, sleeve); }
  const frontFar = p.frontFar || holdsHat;
  if (!frontFar && !p.wing && p.roof == null) { limb(g, shF[0], shF[1], far[0], far[1], c.arm, under, skin, bare, p.elbows ? 1 : -1); box(g, far[0], far[0] + 1, far[1] - 1, far[1], skin); }
  // legs
  const step = p.walk == null ? null : [[-3, 3], [-1, 1], [3, -3], [1, -1]][p.walk % 4], up = look.snow && !p.indoor && p.walk != null;
  if (p.sit) { for (const dx of [0, 2]) { box(g, -2 + dx, 4 + dx, 5, 6, low); box(g, 3 + dx, 4 + dx, 1, 4, low); box(g, 3 + dx, 5 + dx, 0, 0, "k"); } }
  else {
    const feet = step ? step : [-2, 2];
    feet.forEach((fx, i) => {
      const lift = step && p.walk % 2 && i === (p.walk === 1 ? 0 : 1) ? (up ? 3 : 1) : 0;
      seg(g, i ? 0 : -2, lg, fx - 1, lift + 1, c.skirt ? (p.gown ? "N" : c.legs || "k") : low);
      box(g, fx - 1, fx + 1, lift, lift, "k");
    });
  }
  if (c.skirt && !p.sit) {
    const end = p.gown ? 2 : Math.min(lg, c.hem || Math.max(2, lg - 4));
    for (let h = end; h <= lg; h++) { const w = hw + Math.round(((lg - h) * 2) / Math.max(1, lg - end)); box(g, -w + (wind < 0 && h < end + 3 ? -2 : 0), w + (wind > 0 && h < end + 3 ? 2 : 0), h, h, low); }
  }
  // body
  for (let h = lg; h <= sh; h++) {
    const d = Math.round((lean * (h - lg)) / Math.max(1, sh - lg)), w = h === sh ? hw - 1 : hw;
    box(g, -w + d, w - 1 + d + (front ? 1 : 0), h, h, top);
    if (c.check && (h - lg) % 3 === 1) for (let x = -w; x < w; x += 2) dot(g, x + d, h, "q");
    if (c.check && (h - lg) % 3 !== 1) { dot(g, -3 + d, h, "d"); dot(g, 3 + d, h, "d"); }
    if (c.stripes && h % 2) box(g, -w + d, w - 1 + d, h, h, "z");
    if (cardi && !p.gown) { box(g, -w + d, -w + 1 + d, h, h, "M"); box(g, w - 2 + d, w - 1 + d, h, h, "M"); }
  }
  if (wind && cardi && !p.sit) { const e = wind < 0 ? -hw - 4 : hw + 1; box(g, e, e + 2, lg, lg + 2, "M"); box(g, e + (wind < 0 ? 2 : 0), e + (wind < 0 ? 3 : 1), lg + 1, lg + 4, "M"); }
  if (wet && !c.front) box(g, -hw - 1 + (wind < 0 ? -2 : 0), hw + (wind > 0 ? 2 : 0), Math.max(2, lg - 3), lg, top);
  if (c.cardi) { box(g, 0, 2, lg - 1 > 2 ? lg - 1 : lg + 1, lg + 1, "v"); }
  // head
  const hh = headAt(k, p), hx = (p.hx || 0) + lean;
  const head = () => {
  if (c.neck) box(g, lean - 1 + Math.round(hx / 3), lean + 1 + Math.round(hx / 3), sh, hh, "s");
  headOn(g, c, hx, hh, p, { wind: wind !== 0, frost: look.frost });
  if ((wet || snow) && !c.hat && (!c.cap || p.bare)) {
    const f = p.back ? -1 : 1;
    box(g, hx - 4, hx + 4, hh + 7, hh + 8, top); box(g, hx - 3, hx + 3, hh + 9, hh + 9, top);
    for (const s of front ? [-1, 1] : [-f]) box(g, hx + s * 4 - (s > 0 ? 0 : 1), hx + s * 4 + (s > 0 ? 1 : 0), hh - 1, hh + 7, top);
    if (snow) { box(g, hx - 3, hx + 3, hh + 9, hh + 9, "i"); box(g, hx - 5, hx - 3, hh + 8, hh + 8, "i"); box(g, hx + 3, hx + 5, hh + 8, hh + 8, "i"); }
  }
  if (c.cap && !p.bare) {
    const f = p.back ? -1 : 1;
    box(g, hx - 5, hx + 4, hh + 7, hh + 8, "c"); box(g, hx - 5, hx + 4, hh + 9, hh + 10, "A"); box(g, hx - 3, hx + 2, hh + 11, hh + 11, "A"); box(g, hx + f * 6 - 1, hx + f * 6 + 1, hh + 7, hh + 7, "c");
    if (snow) box(g, hx - 3, hx + 2, hh + 12, hh + 12, "i");
  }
  if (c.hat && !p.bare) {
    strawHat(g, hx, hh + 7);
    if (look.storm && !p.indoor) { seg(g, hx - 4, hh + 7, hx - 3, hh - 1, "a", 1); seg(g, hx + 5, hh + 7, hx + 4, hh - 1, "a", 1); }
    if (snow) { box(g, hx - 7, hx - 4, hh + 8, hh + 8, "i"); box(g, hx - 3, hx + 3, hh + 12, hh + 12, "i"); }
  }
  };
  // the upper arm of a level reach goes behind the head, so the face stays free
  if (p.roof != null) seg(g, shN[0], shN[1], 7, 17, sleeve);
  if (!p.bow) head();
  if (snow) { box(g, -hw + lean, -hw + 2 + lean, sh, sh, "i"); box(g, hw - 2 + lean, hw - 1 + lean, sh, sh, "i"); }
  if (p.cape) { box(g, lean - hw - 2, lean + 1, sh - 5, sh, "M"); box(g, lean - hw - 1, lean + 2, sh + 1, sh + 1, "D"); box(g, lean - hw - 2, lean - hw - 1, sh - 7, sh - 5, "M"); }
  // the things in the hands, then the fingers over them
  if (p.hold) for (const t of p.hold) thing(g, t);
  if (frontFar && !p.wing && p.roof == null) { limb(g, shF[0], shF[1], far[0], far[1], c.arm, under, skin, bare, p.elbows ? 1 : -1); box(g, far[0], far[0] + 1, far[1] - 1, far[1], skin); }
  if (!p.wing && p.roof == null) { limb(g, shN[0], shN[1], near[0], near[1], c.arm, sleeve, skin, bare, p.elbows ? 1 : -1); box(g, near[0], near[0] + 1, near[1] - 1, near[1], skin); }
  // two hands like a flat roof on the egg, the forearms level
  if (p.roof != null) { const x = p.roof; box(g, 7, x - 3, 20, 20, shade); box(g, 7, x - 3, 18, 19, sleeve); box(g, x - 3, x + 3, 19, 20, skin); box(g, x - 3, x + 3, 21, 21, "A"); dot(g, x, 20, "A"); }
  // the bowed head, whole and in front of everything, a dark edge round it
  if (p.bow) {
    box(g, hx - 5, hx - 5, hh + 1, hh + 6, "K"); box(g, hx + 5, hx + 5, hh + 1, hh + 6, "K"); box(g, hx - 3, hx + 3, hh + 9, hh + 9, "K");
    head();
    box(g, hx - 3, hx + 3, hh + 8, hh + 8, c.hair);
    if (far[1] > hh + 5) box(g, far[0], far[0] + 1, far[1] - 1, far[1], skin);
  }
  // blue hands: broad palms in a lighter blue with a dark edge, beside the egg
  if (p.blue) for (const [i, [x, h]] of [near, far].entries()) {
    const t = i ? -1 : 1, cells = [[0, -2], [-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-2, 1], [-2, 2], [0, 1], [0, 2], [0, 3], [2, 1], [2, 2], [-1, 0], [1, 0], [2 * t, 0], [3 * t, 1]];
    for (const [dx, dh] of cells) box(g, x + dx - 1, x + dx + 1, h + dh - 1, h + dh + 1, "K");
    for (const [dx, dh] of cells) dot(g, x + dx, h + dh, "j");
  }
  // two hands before the eyes, over both of them
  if (p.cover) { box(g, hx - 3, hx + 6, hh + 2, hh + 6, "A"); box(g, hx - 2, hx + 1, hh + 3, hh + 6, "s"); box(g, hx + 3, hx + 5, hh + 3, hh + 6, "s"); for (const x of [-1, 0, 4]) box(g, hx + x, hx + x, hh + 4, hh + 6, x ? "A" : "s"); }
  // a finger at the front teeth
  if (p.finger) { box(g, hx + 5, hx + 8, hh - 3, hh, "A"); box(g, hx + 6, hx + 7, hh - 2, hh - 1, "s"); for (const [x, h] of [[5, 0], [4, 1], [3, 2]]) { dot(g, hx + x, hh + h - 1, "A"); dot(g, hx + x, hh + h, "s"); } }
  // one finger across a lens of the glasses
  if (p.wipe != null) { const x = hx + p.wipe; box(g, x - 2, x + 1, hh - 2, hh, "A"); box(g, x - 1, x, hh - 1, hh - 1, "s"); box(g, x, x, hh, hh + 4, "s"); box(g, x + (p.wipe < 0 ? -1 : 1), x + (p.wipe < 0 ? -1 : 1), hh + 1, hh + 3, "A"); }
  if (p.point) box(g, near[0] + 1, near[0] + 1, near[1] + 1, near[1] + 2, skin);
  if (p.over) for (const t of p.over) thing(g, t);
  // a short puff on the egg in the hands
  if (p.blow) { const x = hx + 4; box(g, x, x + p.blow, hh + 1, hh + 2, "B"); dot(g, x + p.blow + 1, hh + 1, "E"); dot(g, x + 1, hh, "E"); dot(g, x + 1, hh + 3, "E"); }
  if (p.breath) {
    const bx = hx + (front ? 5 : p.back ? -10 : 6) + (p.breath > 1 ? (p.back ? -2 : 2) : 0), bh = hh + (p.breath > 1 ? 1 : 0);
    box(g, bx + 1, bx + 3, bh - 1, bh - 1, "E"); box(g, bx, bx + 4, bh, bh + 1, "B"); box(g, bx + 1, bx + 3, bh + 2, bh + 2, "B"); box(g, bx + 2, bx + 2, bh + 3, bh + 3, "B"); dot(g, bx + 5, bh + 1, "E"); dot(g, bx + 4, bh, "E"); dot(g, bx, bh + 1, "E");
  }
  return out(g);
}
// A thing [kind, x, h, o] drawn with its foot at h.
function thing(g, [k, x, h, o = {}]) {
  if (k === "egg") egg(g, x, h, o.s || 0, o.c || "1", o);
  else if (k === "cap") capBed(g, x, h, o);
  else if (k === "cup") cupAt(g, x, h, o.lying);
  else if (k === "hat") strawHat(g, x, h);
  else if (k === "cardi") cardigan(g, x, h);
  else if (k === "wool") { box(g, x - 2, x + 2, h, h + 2, "L"); dot(g, x - 1, h + 3, "W"); dot(g, x + 2, h + 1, "l"); }
  else if (k === "basket") { box(g, x - 5, x + 5, h, h + 5, "P"); for (let i = -4; i <= 4; i += 2) box(g, x + i, x + i, h, h + 4, "p"); box(g, x - 6, x + 6, h + 5, h + 5, "p"); box(g, x - 4, x + 3, h + 6, h + 7, "L"); dot(g, x - 1, h + 8, "L"); }
  else if (k === "pot") { box(g, x - 5, x + 5, h, h + 6, "l"); box(g, x - 6, x + 6, h + 7, h + 7, "L"); box(g, x - 4, x + 4, h + 7, h + 7, "1"); box(g, x - 7, x - 6, h + 4, h + 5, "l"); box(g, x + 6, x + 7, h + 4, h + 5, "l"); }
  else if (k === "steam") for (let i = 0; i < 3; i++) { const dx = x - 3 + i * 3 + ((i + (o.f || 0)) % 2), dh = h + ((i + (o.f || 0)) % 3) * 2; box(g, dx, dx + 1, dh, dh + 3, "B"); box(g, dx - 1, dx - 1, dh + 1, dh + 2, "E"); box(g, dx + 1, dx + 2, dh + 4, dh + 4, "E"); }
  else if (k === "bowl") { box(g, x - 4, x + 4, h, h, "x"); box(g, x - 6, x + 6, h + 1, h + 3, "x"); box(g, x - 5, x + 5, h + 3, h + 3, o.c || "N"); }
  else if (k === "spoon") seg(g, x, h, x + (o.dx || -5), h + (o.dh || 3), "P", 1);
  else if (k === "drip") box(g, x, x + 1, h, h + 2, "1");
  else if (k === "board") box(g, x - (o.half || 9), x + (o.half || 9), h, h + 1, "P");
  else if (k === "knife") { const m = (a, b, h0, h1, ch) => box(g, o.flip ? x - b : x + a, o.flip ? x - a : x + b, h0, h1, ch); m(-7, 3, h, h + 1, "L"); m(-6, 3, h + 2, h + 2, "W"); m(4, 8, h, h + 1, "a"); }
  else if (k === "half") { box(g, x - 2, x + 2, h, h + 2, "1"); box(g, x - 1, x + 1, h + 3, h + 3, "1"); box(g, x - 1, x + 1, h + 1, h + 2, "7"); box(g, x, x, h + 1, h + 1, "2"); }
  else if (k === "shell") { dot(g, x, h, o.c || "1"); dot(g, x + 1, h, o.c || "1"); dot(g, x, h + 1, o.c || "1"); dot(g, x + 1, h + 1, "W"); }
  else if (k === "mark") { box(g, x - 1, x + 1, h, h + 2, "l"); dot(g, x, h + 3, "l"); dot(g, x, h + 1, "L"); }
  else if (k === "note") { box(g, x, x + 2, h, h + 1, "9"); box(g, x + 2, x + 2, h + 1, h + 7, "9"); box(g, x + 3, x + 4, h + 5, h + 6, "9"); box(g, x, x + 1, h, h + 1, "8"); }
  else if (k === "lamp") { box(g, x - 3, x + 3, h, h + 1, "9"); box(g, x - 2, x + 2, h + 2, h + 3, "8"); box(g, x - 2, x + 2, h + 4, h + 7, o.low ? "t" : "B"); box(g, x - (o.low ? 0 : 1), x + (o.low ? 0 : 1), h + 4, h + (o.low ? 4 : 6), "f"); box(g, x - 1, x + 1, h + 8, h + 8, "9"); }
  else if (k === "splash") { for (const dx of [-2, 2]) box(g, x + dx, x + dx, h + 1, h + 2, "x"); box(g, x, x, h + 3, h + 3, "x"); }
}
// The hen, looking right, feet at h = 0. p: sit, shut, peck, away, flat, neck, walk, wide, tail.
function henRows(p = {}, look = {}) {
  const g = grid(30, 22), at = (x, h, ch) => px(g, 15 + x, 21 - h, ch), bx = (a, b, c, d, ch) => { for (let h = c; h <= d; h++) for (let x = a; x <= b; x++) at(x, h, ch); };
  const flat = p.flat || look.hot, low = p.sit || flat, high = !low && p.step != null && (p.high || look.snow), y = low ? 0 : high ? 6 : 3, wide = p.wide || flat ? 2 : 0, tail = look.wind ? -2 : 0;
  if (high) { // one leg stands, the other is drawn up with the knee forward
    const stand = p.step ? -2 : 1, up = p.step ? 1 : -2;
    bx(stand, stand, 0, y, "4"); bx(stand + 1, stand + 2, 0, 0, "4");
    bx(up, up, 4, y, "4"); bx(up + 1, up + 3, 4, 4, "4"); bx(up + 3, up + 3, 2, 3, "4"); at(up + 4, 2, "4");
  } else if (!low) { const a = p.walk ? -2 : -1, b = p.walk ? 3 : 2; for (const x of [a, b]) { bx(x, x, 0, y, "4"); at(x + 1, 0, "4"); } }
  bx(-4 - wide, 3 + wide, y + 1, y + 4, "N"); bx(-3 - wide, 2 + wide, y, y, "n"); bx(-5 - wide, 2, y + 3, y + 5, "N");
  bx(-7 - wide + tail, -5 - wide, y + 4, y + 7, "N"); at(-7 - wide + tail, y + 8, "N"); at(-5 - wide, y + 7, "n");
  bx(-2, 1, y + 2, y + 3, "n"); if (flat) { bx(-9, -6, 0, 1, "n"); bx(5, 8, 0, 1, "n"); }
  if (p.flap) { bx(-3, 0, y + 6, y + 9, "N"); bx(-2, -1, y + 10, y + 10, "n"); }
  let hx = 4, hy = y + 6 - (flat ? 2 : 0);
  if (p.peck) { hx = 7; hy = y - 1; } else if (p.neck) { hx = 8 + (p.neck > 1 ? 1 : 0); hy = y + (p.neck > 1 ? 7 : 9); } else if (p.stretch) { hx = 5; hy = y + 11; } else if (p.away) { hx = -2; hy = y + 7; } else if (p.down) { hx = 3; hy = y + 1; }
  const f = p.away || p.down ? -1 : 1;
  for (let i = 0; i <= 5; i++) bx(Math.round(2 + ((hx - 2) * i) / 5), Math.round(2 + ((hx - 2) * i) / 5) + 1, Math.round(y + 4 + ((hy - y - 4) * i) / 5), Math.round(y + 4 + ((hy - y - 4) * i) / 5) + 1, "N");
  bx(hx - 1, hx + 2, hy, hy + 3, "N");
  bx(hx - 1, hx + 1, hy + 4, hy + 4, "1"); at(hx, hy + 5, "1");
  at(hx + (f > 0 ? 3 : -2), hy + 1, "4"); at(hx + (f > 0 ? 4 : -3), hy + 1, "4"); at(hx + (f > 0 ? 1 : 0), hy, "1");
  at(hx + (f > 0 ? 1 : 0), hy + 2, p.shut ? "n" : "K"); if (p.shut) at(hx, hy + 2, "l");
  return out(g);
}
// The long table: w wide, its top at h = 10, with what lies on it.
const TW = 110, TH = 40;
function tableRows(s, look) {
  const g = grid(TW, TH), c = Math.floor(TW / 2) - MID;
  if (s.w) {
    const th = s.out ? 12 : 10;
    for (const x of [s.x0 + 5, s.x0 + s.w - 8]) box(g, c + x, c + x + 1, 0, th - 2, "c");
    for (const x of [s.x0 + 1, s.x0 + s.w - 4]) box(g, c + x, c + x + 2, 0, th - 2, "A");
    box(g, c + s.x0, c + s.x0 + s.w - 1, th - 1, th, "A"); box(g, c + s.x0, c + s.x0 + s.w - 1, th, th, "P");
    if (look.snow && s.out) for (let x = s.x0; x < s.x0 + s.w; x += 1) if ((x & 7) > 1) dot(g, c + x, th + 1, "i");
  }
  for (const [k, x, h, o] of s.items) thing(g, [k, c + x, h, o]);
  return out(g);
}
// The places: the window, the nest, the door frame, the stools and the grass.
const SW = 220, SH = 40;
function setRows(s, look) {
  const g = grid(SW, SH), c = SW / 2 - MID;
  const B = (a, b, h0, h1, ch) => box(g, c + a, c + b, h0, h1, ch);
  if (s.grass) { B(s.grass[0], s.grass[1], 0, 0, look.snow ? "i" : "z"); for (let x = s.grass[0] + 2; x < s.grass[1]; x += 7) B(x, x, 1, 1, look.snow ? "i" : "S"); }
  if (s.ground != null) { B(s.ground[0], s.ground[1], 0, 1, look.snow ? "i" : "p"); }
  if (s.door != null) { const d = s.door; B(d, d + 2, 0, 30, "a"); B(d + 16, d + 18, 0, 30, "a"); B(d, d + 18, 30, 32, "a"); }
  if (s.nest != null) {
    const n = s.nest;
    B(n - 10, n + 10, 0, 7, "a"); B(n - 9, n + 9, 2, 6, "C"); B(n - 9, n + 9, 7, 8, "T");
    for (let x = -10; x <= 10; x += 3) { B(n + x, n + x, 9, 9, "T"); B(n + x + 1, n + x + 1, 8, 8, "t"); }
    if (s.egg) egg(g, c + n + s.egg, 9, 0, "7");
  }
  if (s.bracket != null) { const b = s.bracket; B(b, b + 2, 0, 32, "a"); B(b, b + 10, 30, 32, "a"); }
  if (s.straw != null) { const t = s.straw; B(t - 10, t + 10, 0, 1, "T"); for (let x = -10; x <= 10; x += 2) { B(t + x, t + x, 2, 2 + ((x + 10) % 3), x % 4 ? "t" : "T"); } }
  if (s.win != null) {
    const w = s.win, night = look.night, sky = night ? "U" : look.fog ? "L" : look.wet ? "l" : "J";
    B(w - 9, w + 9, 12, 32, "a"); B(w - 7, w + 7, 14, 30, sky);
    if (look.wet) for (let i = 0; i < 12; i++) { const x = w - 6 + ((i * 5) % 13), h = 15 + ((i * 7) % 13); B(x, x, h, h + 2, "B"); }
    if (look.snow) for (let i = 0; i < 16; i++) B(w - 6 + ((i * 5) % 13), w - 6 + ((i * 5) % 13), 15 + ((i * 7) % 15), 15 + ((i * 7) % 15), "W");
    if (night) { B(w + 3, w + 4, 26, 27, "7"); }
    if (s.peep) { B(w - 4, w + 2, 15, 19, "N"); B(w, w + 4, 19, 23, "N"); B(w + 1, w + 3, 24, 24, "1"); B(w + 5, w + 6, 21, 21, "4"); B(w + 3, w + 3, 22, 22, "K"); }
    B(w, w, 14, 30, "a"); B(w - 10, w + 10, 11, 11, "P");
  }
  for (const x of s.stools || []) { B(x - 5, x + 5, 4, 5, "P"); B(x - 4, x - 3, 0, 3, "c"); B(x + 3, x + 4, 0, 3, "c"); }
  if (s.cardi != null) cardigan(g, c + s.cardi, 3);
  return out(g);
}

const ART = {
  ...Object.fromEntries(Object.keys(CAST).map((k) => [k, { frames: [figure(k), figure(k, { walk: 0 })], pal: TU_PAL }])),
  hen: { frames: [henRows(), henRows({ sit: true, shut: true })], pal: TU_PAL },
  table: { frames: [tableRows({ w: 66, x0: -38, out: true, items: [["cup", -30, 11, {}]] }, {})], pal: TU_PAL },
  place: { frames: [setRows({ grass: [-40, 40], nest: -20, win: 20, stools: [0] }, {}).map((r) => r.slice(50, 170))], pal: TU_PAL },
};
lazyArt(ART); // the catalogue; a scene paints the poses it plays and keeps them on its run

// ---- which scene plays when (pure)
const SCENES = {
  lead: { small: ["nest"], dawn: ["find"], morning: ["dye"], afternoon: ["choose", "forehead"], dusk: ["bed"], night: ["guard", "asleep"] },
  day: { small: ["cap"], dawn: ["road"], morning: ["check", "children"], afternoon: ["tap", "final", "half"], dusk: ["home"], night: ["cup"] },
};
const ONCE = { night: "lead" }; // "A then B": the first, then every later one
function sceneOf(ctx) {
  const part = ctx.part === "day" ? "day" : "lead", S = SCENES[part];
  const slot = smallHours(ctx) ? "small" : ctx.phase || "afternoon";
  if (slot === "dusk" && ctx.lastPhase === "dusk") return part === "lead" ? ["bed", "guard", "asleep"] : ["home", "cup"];
  return S[slot] || S.afternoon;
}
// The scene of the n-th sequence of this part of the day (from 0).
function planOf(ctx, n = 0) {
  const list = sceneOf(ctx), then = list[0] === "guard" || list.length === 3 && (list[0] === "bed" || list[0] === "home") || (list[0] === "home" && list.length === 2);
  return list[then ? Math.min(n, list.length - 1) : n % list.length];
}
function lookOf(ctx) {
  const f = ctx.family, t = ctx.temperature;
  return {
    wet: f === "rain" || f === "storm" || f === "exceptional" || f === "snow", rain: f === "rain" || f === "storm" || f === "exceptional",
    storm: f === "storm" || f === "exceptional", wind: windOf(ctx) >= 2, snow: f === "snow", frost: ctx.band === "freezing",
    fog: f === "fog", hot: Number.isFinite(t) ? t >= 25 : ctx.band === "hot", night: ctx.phase === "night" || ctx.phase === "dusk",
  };
}

// ---- the stage: every figure and thing is a layer (an actor) of its own
// A sprite is only as tall as what it draws: the empty rows of its grid would
// stand in the keep-clear zone over a low card.
const painted = (X, all) => {
  const top = all.findIndex((r) => /[^.]/.test(r));
  const rows = top > 0 ? all.slice(top) : all;
  const key = rows.join("\n");
  let sp = X.made.get(key);
  if (!sp) X.made.set(key, (sp = paint([rows], 2, true, TU_PAL)));
  return sp;
};
const place = (X, l) => X.C.place(l.a, X.cx + l.x * 2 + (l.off || 0), X.y - l.up * 2, l.d);
function redraw(X, l) {
  const rows = l.draw(l);
  const sp = painted(X, rows);
  if (l.img.getAttribute("src") !== sp.url) {
    l.img.src = sp.url;
    l.img.height = sp.h;
    // the feet stay where C.at puts them, whatever the height
    l.a.el.style.height = `${sp.h}px`;
    l.a.el.style.marginTop = `${l.a.h - sp.h}px`;
  }
  l.a.el.fl.style.transform = l.d < 0 ? "scaleX(-1)" : "";
}
function layer(X, name, draw, o = {}) {
  const l = { name, draw, x: 0, up: 0, d: 1, p: {}, ...o };
  l.a = X.C.actor(painted(X, draw(l)), name, o.ao || {});
  l.img = l.a.el.querySelector("img");
  place(X, l);
  redraw(X, l);
  if (o.hidden) l.a.el.style.opacity = "0";
  return l;
}
const pose = (X, l, p, over) => { l.p = over ? { ...l.p, ...p } : p; redraw(X, l); };
function person(X, k, x, d = 1, o = {}) {
  const l = layer(X, k, (f) => figure(f.k, { indoor: X.indoor, wind: -f.d, ...f.p, breath: f.p.blow ? 0 : X.breathes(f) }, X.look), { k, x, d, seed: (X.seeds += 2), ...o });
  l.a.tu = l;
  return l;
}
const hen = (X, x, p = {}, o = {}) => layer(X, "hen", (l) => henRows(l.p, X.indoor ? { hot: X.look.hot } : X.look), { x, p, ...o });
const table = (X, x0, w, items) => layer(X, "table", (l) => tableRows(l.s, X.look), { s: { x0, w, items, out: !X.indoor }, x: 0 });
const scenery = (X, s) => layer(X, "place", (l) => setRows(l.s, X.look), { s, x: 0 });
const put = (X, t, items) => { t.s = { ...t.s, items }; redraw(X, t); };
const add = (X, t, ...items) => put(X, t, [...t.s.items, ...items]);
const takeOff = (X, t, ...ids) => put(X, t, t.s.items.filter((i) => !ids.includes(i[3] && i[3].id)));
const setTo = (X, t, id, x, h, o) => put(X, t, t.s.items.map((i) => (i[3] && i[3].id === id ? [i[0], x, h, { ...i[3], ...o }] : i)));
const pause = (X, ms) => $(X.C.wait(ms));
const fade = (X, l, to, ms = 600) => $(X.C.move(l.a.el, [{ opacity: to ? 0 : 1 }, { opacity: to }], ms));
// (the wall, the fog and the lamp light come and go with the scene)
const show = (X, list, ms = 600) => Promise.all([...list, ...(X.mist.a.el.style.opacity === "0" ? [X.mist] : [])].map((l) => fade(X, l, 1, ms)));
const hide = (X, list, ms = 700) => Promise.all([...list, ...(list.length > 2 ? [X.mist] : [])].map((l) => fade(X, l, 0, ms)));
// The hand of layer l at a place on the stage: → the pose's [x, h].
const to = (l, x, h) => [Math.round((x - l.x) * l.d), Math.round(h - l.up)];
// A figure holds an egg upright at (x, h) in its near hand, the fingers over its foot.
const holding = (l, x, h, o = {}, more = {}) => { const [hx, hh] = to(l, x, h); return { near: [hx - 1, hh], hold: [["egg", hx, hh - 1, o]], ...more }; };
// Walk together to their places (x; up), the legs moving; ms from the longest way.
async function stroll(X, moves, speed = 46) {
  const from = moves.map(([l, x]) => ({ l, x0: l.x, x1: x, base: l.p }));
  const dist = Math.max(...from.map((m) => Math.abs(m.x1 - m.x0))) * 2;
  if (!dist) return;
  const ms = (dist / speed) * 1000, t0 = performance.now();
  for (;;) {
    const t = Math.min(1, (performance.now() - t0) / ms), f = Math.floor((performance.now() - t0) / 170);
    for (const m of from) {
      m.l.x = m.x0 + (m.x1 - m.x0) * t;
      if (m.l.k) m.l.p = t < 1 ? { ...m.base, walk: f % 4 } : m.base;
      else if (m.l.name === "hen") m.l.p = t < 1 ? { ...m.base, walk: f % 2, step: f % 2 } : m.base;
      redraw(X, m.l); place(X, m.l);
    }
    if (t >= 1) return;
    await pause(X, 60);
  }
}
// In from an end of the card: faded in standing there, then walking to the place.
async function enter(X, list, side, speed = 60) {
  const end = side < 0 ? -X.half + 8 : X.half - 8;
  const want = list.map((l) => l.x);
  list.forEach((l, i) => { l.x = end + (side < 0 ? want[i] - Math.min(...want) : want[i] - Math.max(...want)); l.keep = l.d; l.d = -side; place(X, l); redraw(X, l); });
  await show(X, list, 500);
  await stroll(X, list.map((l, i) => [l, want[i]]), speed);
  list.forEach((l) => { l.d = l.keep; redraw(X, l); });
}
async function goOff(X, list, side, speed = 60) {
  const end = side < 0 ? -X.half + 8 : X.half - 8;
  const lead = side < 0 ? Math.min(...list.map((l) => l.x)) : Math.max(...list.map((l) => l.x));
  list.forEach((l) => { l.d = side; redraw(X, l); });
  await stroll(X, list.map((l) => [l, l.x + end - lead]), speed);
  await hide(X, list, 500);
}
// A grey mark (a dull tick) drops, or a bright note rises, from a layer of its own.
async function tick(X, x, h, kind, dh, ms = 900) {
  const m = layer(X, kind, () => { const g = grid(GW, GH); thing(g, [kind, 0, 4, {}]); return out(g); }, { x, up: h - 4 });
  await $(X.C.move(m.a.el, [{ ...X.C.at(m.a, X.cx + x * 2, X.y - (h - 4) * 2), opacity: 1 }, { ...X.C.at(m.a, X.cx + x * 2 + (dh > 0 ? 6 : 0), X.y - (h - 4 + dh) * 2), opacity: kind === "note" ? 0.9 : 1 }], ms));
  await fade(X, m, 0, 250);
}

// ---- the contest
async function contest(X, o = {}) {
  const wide = X.wide, x0 = wide ? -50 : o.cup ? -40 : -27, w = wide ? 90 : o.cup ? 67 : 54;
  const set = scenery(X, { grass: [x0 - 4, x0 + w + 4] });
  const judge = person(X, "judge", 0, 1, { hidden: true });
  const items = [];
  const cupX = wide ? -44 : -33;
  if (wide || o.cup) items.push(["cup", cupX, 13, { id: "cup", lying: X.look.storm }]);
  if (X.look.fog) items.push(["lamp", wide ? 30 : 20, 13, {}]);
  const tb = table(X, x0, w, [...items, ...(o.items || [])]);
  const h = hen(X, -2, X.look.hot ? { flat: true } : { sit: true });
  set.a.el.style.opacity = tb.a.el.style.opacity = h.a.el.style.opacity = "0";
  if (X.look.fog) for (const s of [-1, 1]) haze(X, s);
  await show(X, [set, tb, h, judge]);
  if (X.look.rain) splashes(X, tb);
  return { set, judge, tb, h, cupX };
}
function haze(X, side) {
  const el = document.createElement("div");
  const g = (x, y, r) => `radial-gradient(circle at ${x}% ${y}%,rgba(176,184,196,.8),rgba(176,184,196,0) ${r}px)`;
  el.style.cssText = `position:absolute;left:${side < 0 ? -X.half * 2 : X.half * 2 - 96}px;top:${6 - Math.min(82, X.room)}px;width:96px;height:${Math.min(82, X.room) + 6}px;background:${[g(25, 70, 34), g(60, 85, 28), g(45, 40, 24), g(75, 60, 20)].join()}`;
  X.mist.a.el.fl.appendChild(el);
}
function splashes(X, tb) {
  const s = layer(X, "splash", (l) => { const g = grid(TW, TH), c = TW / 2 - MID; for (const x of [-34, -6, 12, 28]) if (X.wide || Math.abs(x) < 24) thing(g, ["splash", c + x + l.f * 3, 13, {}]); return out(g); }, { f: 0, x: 0 });
  (async () => { for (;;) { if (!(await X.C.wait(420))) return; s.f = 1 - s.f; redraw(X, s); } })().catch(() => {});
}
async function bend(X, j, deep, more = {}) {
  if (X.look.rain && deep && !j.wiped) {
    j.wiped = true;
    const hh = headAt("judge"), left = { wipe: -2, near: [-4, hh], elbows: true }, right = { wipe: 2, far: [2, hh], frontFar: true, elbows: true };
    for (const p of [left, right, left, right]) { pose(X, j, p); await pause(X, 450); }
  }
  for (const hd of deep ? [1, 2, deep] : [4, 2, 0]) { pose(X, j, { ...more, hd: deep ? Math.min(hd, deep) : hd, near: [-9, 13], far: [8, 13], elbows: true }); await pause(X, 140); }
  if (!deep) pose(X, j, more);
}
// Two hands on the egg and a blow on it, in the frost.
async function warmEgg(X, list) {
  if (!X.look.frost) return;
  const before = list.map(([l]) => l.p);
  for (let i = 0; i < 8; i++) {
    list.forEach(([l, , o]) => { const hh = headAt(l.k); pose(X, l, { near: [7, hh - 3], far: [12, hh - 3], frontFar: true, mouth: "open", blow: 1 + (i % 2) * 2, hold: [["egg", 10, hh - 3, o]] }); });
    await pause(X, 300);
  }
  list.forEach(([l], i) => pose(X, l, before[i]));
}
async function cheer(X, l, on) { pose(X, l, on ? { near: [6, headAt(l.k) + 10], far: [-6, headAt(l.k) + 10], mouth: "open" } : {}); }

const PLAY = {};
const GX = -16, OX = 18, EH = 16; // the players' places and the height the eggs meet at
PLAY.tap = async (X) => {
  const S = await contest(X), j = S.judge, red = { s: 0, c: "1" };
  const gran = person(X, "gran", GX, 1, { hidden: true }), boy = X.wide ? person(X, "boy", -33, 1, { hidden: true }) : null;
  const young = person(X, "young", OX, -1, { hidden: true });
  const or = { s: 1, c: "4" };
  pose(X, gran, holding(gran, -3, EH, red)); pose(X, young, holding(young, 3, EH, or));
  await Promise.all([enter(X, boy ? [gran, boy] : [gran], -1), enter(X, [young], 1)]);
  pose(X, gran, holding(gran, -3, EH, red)); pose(X, young, holding(young, 3, EH, or));
  await bend(X, j, 4);
  await warmEgg(X, [[gran, -5, red], [young, 5, or]]);
  await pause(X, 2800);
  // he taps
  pose(X, young, holding(young, 5, EH + 1, or)); await pause(X, 400);
  or.crack = true; pose(X, young, holding(young, 2, EH, or)); await pause(X, 700);
  pose(X, young, holding(young, 5, EH, or)); await pause(X, 900);
  await bend(X, j, 0);
  pose(X, j, { near: [-13, 34], mouth: "open" }); await pause(X, 3200);
  pose(X, j, {});
  for (const [x, hh] of [[9, 20], [7, 25], [9, 20]]) { pose(X, young, holding(young, x, hh, or, { far: to(young, x + 4, hh - 2), frontFar: true })); await pause(X, 600); }
  pose(X, young, holding(young, OX - 5, 15, or, { far: to(young, OX - 8, 18) }));
  peel(X, young, or);
  await goOff(X, [young], 1, 55);
  // the woman in orange: this time the grandmother taps
  const woman = person(X, "woman", OX, -1, { hidden: true }), gr = { s: 1, c: "3" };
  pose(X, woman, holding(woman, 4, EH, gr));
  await enter(X, [woman], 1);
  pose(X, woman, holding(woman, 3, EH, gr));
  await bend(X, j, 4);
  await warmEgg(X, [[gran, -5, red], [woman, 5, gr]]);
  pose(X, gran, holding(gran, -5, EH + 1, red)); await pause(X, 600);
  gr.crack = true; pose(X, woman, holding(woman, 3, EH, gr)); pose(X, gran, holding(gran, -2, EH, red)); await pause(X, 900);
  pose(X, gran, holding(gran, -3, EH, red));
  await bend(X, j, 0);
  pose(X, woman, holding(woman, 4, EH - 1, gr, { far: [1, headAt("woman") + 7], frontFar: true, hd: 1 })); await pause(X, 1800);
  pose(X, woman, holding(woman, OX - 5, 14, gr)); peel(X, woman, gr);
  await goOff(X, [woman], 1, 55);
  // the farmer
  const farmer = person(X, "farmer", OX, -1, { hidden: true }), ye = { s: 1, c: "2" };
  pose(X, farmer, holding(farmer, 5, EH, ye));
  await enter(X, [farmer], 1);
  if (X.look.fog) await pause(X, 300);
  const his = (p) => holding(farmer, 6, EH, ye, p);
  pose(X, farmer, his({ hd: 3 })); await pause(X, 1500); // at her egg
  pose(X, farmer, his({ hd: 3, far: to(farmer, 8, 17), frontFar: true })); await pause(X, 1500); // at his own hands
  pose(X, farmer, his({ hd: -1, hx: 2 })); await pause(X, 1200); // at the judge
  for (let i = 0; i < 3; i++) { pose(X, gran, holding(gran, -3, EH, red, { far: [12, 15], frontFar: false })); await pause(X, 320); pose(X, gran, holding(gran, -3, EH, red, { far: [8, 20] })); await pause(X, 320); }
  pose(X, gran, holding(gran, -3, EH, red));
  pose(X, S.h, X.look.hot ? { flat: true, stretch: true } : { sit: true, stretch: true });
  pose(X, farmer, his({}));
  if (X.look.hot) await fan(X, farmer);
  await pause(X, 2200);
  await hide(X, [gran, farmer, j, S.tb, S.h, S.set, ...(boy ? [boy] : [])]);
};
async function fan(X, f) {
  for (let i = 0; i < 6; i++) { const q = to(f, 7, i % 2 ? 24 : 19); pose(X, f, { bare: true, near: q, hold: [["hat", q[0] + 2, q[1]]] }); await pause(X, 320); }
  pose(X, f, {});
}
function peel(X, l, e) {
  (async () => {
    for (let i = 0; i < 12; i++) {
      if (!(await X.C.wait(420))) return;
      const h = 15 - (i % 3) * 4, o = l.p.hold && l.p.hold[0];
      if (!o) return;
      pose(X, l, { hold: [o, ["shell", o[1] + 3, Math.max(1, h), { c: e.c }]], far: [o[1] + 2, o[2] + 4 - (i % 2) * 2], frontFar: true }, true);
    }
  })().catch(() => {});
}
PLAY.final = async (X) => {
  const S = await contest(X), j = S.judge, red = { s: 0, c: "1" }, ye = { s: 1, c: "2" };
  const gran = person(X, "gran", GX, 1, { hidden: true }), farmer = person(X, "farmer", OX, -1, { hidden: true });
  const boy = X.wide ? person(X, "boy", -33, 1, { hidden: true }) : null;
  const g0 = (p) => holding(gran, -3, EH, red, p), f0 = (p) => holding(farmer, 4, EH, ye, p);
  pose(X, gran, g0()); pose(X, farmer, f0());
  await Promise.all([enter(X, boy ? [gran, boy] : [gran], -1), enter(X, [farmer], 1)]);
  pose(X, gran, g0()); pose(X, farmer, f0());
  await warmEgg(X, [[gran, -5, red], [farmer, 6, ye]]);
  await pause(X, 1200);
  pose(X, farmer, holding(farmer, 6, EH + 1, ye)); await pause(X, 450);
  pose(X, farmer, holding(farmer, 2, EH, ye)); await pause(X, 600);
  await bend(X, j, 4);
  pose(X, gran, g0({ lean: 2 })); pose(X, farmer, f0({ lean: 2 })); if (boy) pose(X, boy, { lean: 1, hx: 1, hd: 1 });
  await pause(X, 2500);
  const flat = { ...red, lying: true }, flaty = { ...ye, lying: true };
  pose(X, gran, holding(gran, -4, EH, flat)); pose(X, farmer, holding(farmer, 5, EH, flaty)); await pause(X, 700);
  pose(X, gran, g0()); pose(X, farmer, f0()); await pause(X, 700);
  pose(X, gran, holding(gran, -5, EH + 1, red)); await pause(X, 400);
  ye.crack = true; pose(X, gran, holding(gran, -2, EH, red)); pose(X, farmer, f0()); await pause(X, 300);
  pose(X, gran, g0());
  for (const h of [21, 18, 15, 13]) { put(X, S.tb, [...S.tb.s.items.filter((i) => i[3].id !== "sh"), ["shell", -3, h, { id: "sh", c: "1" }], ["shell", -2, h + 1, { id: "sh", c: "1" }], ["shell", 3, h - 1, { id: "sh", c: "2" }], ["shell", 2, h - 2, { id: "sh", c: "2" }]]); await pause(X, 220); }
  await pause(X, 1800);
  pose(X, gran, g0({ hd: -1, hx: 2 })); pose(X, farmer, f0({ hd: 2, hx: 2 })); await pause(X, 900);
  pose(X, gran, g0({ hd: 2 })); pose(X, farmer, f0({ hd: 2 })); await pause(X, 900);
  // the judge takes one in each hand
  await bend(X, j, 0);
  const jh = (a, b) => ({ near: [a[0], a[1]], far: [b[0], b[1]], frontFar: true, hold: [["egg", a[0], a[1] - 1, red], ["egg", b[0] + 1, b[1] - 1, ye]] });
  pose(X, j, { near: [-4, EH], far: [3, EH], frontFar: true }); await pause(X, 500);
  pose(X, j, jh([-4, EH], [3, EH])); pose(X, gran, { near: to(gran, -6, EH) }); pose(X, farmer, { near: to(farmer, 7, EH) }); await pause(X, 500);
  pose(X, gran, {}); pose(X, farmer, {});
  pose(X, j, jh([-5, 26], [8, 18])); await pause(X, 1300);
  pose(X, j, jh([-9, 18], [4, 26])); await pause(X, 1300);
  pose(X, j, jh([-4, EH], [3, EH])); pose(X, gran, { near: to(gran, -6, EH) }); pose(X, farmer, { near: to(farmer, 7, EH) }); await pause(X, 600);
  pose(X, gran, g0()); pose(X, farmer, f0()); pose(X, j, {}); await pause(X, 2200);
  // the farmer bows to her, then to the hen; the egg waits in his pocket meanwhile
  const held = to(farmer, OX + 4, 17), top = headAt("farmer") + 7, pocket = [2, 7];
  const hatIn = (p, h) => (X.look.storm ? { ...p, bow: true, near: pocket, far: [(p.lean || 0) + 1, top + 2 - (p.hd || 0) - (p.crouch || 0)], frontFar: true } : { ...p, bow: !!p.lean, bare: true, near: pocket, far: [held[0] - 6, h], frontFar: true, hold: [["hat", held[0] - 5, h - 1]] });
  pose(X, farmer, { near: [6, 11], hold: [["egg", 7, 10, ye]] }); await pause(X, 300);
  pose(X, farmer, { near: pocket, hold: [["egg", 3, 6, ye]] }); await pause(X, 300);
  pose(X, farmer, { bow: true, near: pocket, far: [1, top], frontFar: true }); await pause(X, 600);
  pose(X, farmer, hatIn({}, 14)); await pause(X, 700);
  pose(X, farmer, hatIn({ lean: 4, hd: 4 }, 11)); await pause(X, 1600);
  pose(X, farmer, hatIn({}, 14)); await pause(X, 600);
  pose(X, S.h, X.look.hot ? { flat: true } : { sit: true, down: false });
  pose(X, farmer, hatIn({ lean: 6, hd: 9, crouch: 2 }, 8)); await pause(X, 2600);
  pose(X, farmer, hatIn({}, 14)); await pause(X, 600);
  pose(X, farmer, { near: pocket }); await pause(X, 300);
  pose(X, farmer, { near: pocket, hold: [["egg", 3, 6, ye]] }); await pause(X, 300);
  pose(X, farmer, { near: [6, 11], hold: [["egg", 7, 10, ye]] }); await pause(X, 300);
  pose(X, farmer, f0()); await pause(X, 400);
  // she holds it up; the boy jumps and his cap flies off and comes down in his hands
  pose(X, gran, holding(gran, -8, 27, red, { mouth: "open" }));
  if (boy) {
    pose(X, boy, { bare: true, near: [6, 22], far: [-6, 22], mouth: "open" });
    const cap = layer(X, "capfly", () => { const g = grid(GW, GH); box(g, -5, 4, 2, 3, "c"); box(g, -5, 4, 4, 5, "A"); box(g, -3, 2, 6, 6, "A"); box(g, 5, 7, 2, 2, "c"); return out(g); }, { x: -33, up: 17 });
    for (const [up, cu] of [[4, 24], [7, 31], [5, 30], [2, 22], [0, 15]]) { boy.up = up; place(X, boy); cap.up = cu; place(X, cap); await pause(X, 170); }
    for (const cu of [10, 7]) { cap.up = cu; place(X, cap); await pause(X, 150); }
    await hide(X, [cap], 100);
    pose(X, boy, { bare: true, near: [4, 9], far: [-1, 9], frontFar: true, hold: [["cap", 2, 6, {}]] });
  } else {
    pose(X, gran, holding(gran, -8, 22, red, { far: [11, 24] }));
    pose(X, j, { near: to(j, -3, 24), hd: 1 });
  }
  await pause(X, 3500);
  await hide(X, [gran, farmer, j, S.tb, S.h, S.set, ...(boy ? [boy] : [])]);
};
PLAY.half = async (X) => {
  const red = { s: 0, c: "1" };
  // the knife lies at the left of the board, the egg free in its middle
  const S = await contest(X, { cup: true, items: [["board", 0, 13, { id: "board", half: 13 }], ["egg", 5, 15, { ...red, id: "egg" }], ["knife", -8, 13, { id: "knife", flip: true }]] });
  const j = S.judge, gran = person(X, "gran", -20, 1, { hidden: true }), boy = person(X, "boy", 19, -1, { hidden: true });
  // she comes in by a fade: walking in she would stand before the cup
  await Promise.all([show(X, [gran]), enter(X, [boy], 1)]);
  await pause(X, 900);
  pose(X, j, { near: [-6, 20], hd: 1 }); await pause(X, 400);
  pose(X, j, { near: [-13, 16], hd: 2, elbows: true }); await pause(X, 1200);
  pose(X, boy, { roof: to(boy, 5, 0)[0] });
  await pause(X, 500);
  pose(X, j, { near: [-6, 20], hd: 1 }); await pause(X, 500);
  pose(X, j, {}); await pause(X, 2200);
  // she comes to him and lays a hand on his shoulder; he steps back
  await stroll(X, [[gran, 6]], 50);
  X.C.run.stage.appendChild(gran.a.el);
  pose(X, gran, { near: to(gran, 17, 11) }); await pause(X, 900);
  pose(X, boy, {});
  await stroll(X, [[gran, 12], [boy, 25]], 22);
  boy.d = -1;
  pose(X, boy, { cover: true, near: [3, headAt("boy") + 3], far: [-1, headAt("boy") + 3], frontFar: true });
  pose(X, gran, { near: to(gran, 22, 11) }); await pause(X, 3000);
  pose(X, gran, {}); await stroll(X, [[gran, -20]], 60); gran.d = 1; redraw(X, gran);
  // one cut, downwards, well below her chin
  pose(X, j, { near: [-13, 16], elbows: true }); await pause(X, 600);
  takeOff(X, S.tb, "knife");
  const cut = (h, hd) => ({ near: [-2, h], hold: [["knife", 4, h - 1, { flip: true }]], hd });
  pose(X, j, cut(18, 1)); await pause(X, 900);
  pose(X, j, cut(16, 2)); await pause(X, 250);
  pose(X, j, cut(14, 2)); await pause(X, 400);
  takeOff(X, S.tb, "egg"); add(X, S.tb, ["half", 2, 15, { id: "h1" }], ["half", 10, 15, { id: "h2" }], ["shell", 6, 15, {}], ["shell", -8, 15, {}]); await pause(X, 600);
  pose(X, j, { near: [10, 15], hold: [["knife", 16, 14, {}]], hd: 2 }); await pause(X, 500);
  add(X, S.tb, ["knife", 16, 13, { id: "knife2" }]); pose(X, j, {}); await pause(X, 500);
  pose(X, boy, {});
  await stroll(X, [[gran, -8]], 30);
  pose(X, j, { near: [9, 16], hd: 2 }); pose(X, gran, { near: to(gran, 2, 15), lean: 2 }); await pause(X, 700);
  takeOff(X, S.tb, "h1", "h2");
  pose(X, j, { near: [9, 16], hold: [["half", 10, 16, {}]] }); pose(X, gran, { near: to(gran, 2, 15), hold: [["half", ...to(gran, 3, 15)]] }); await pause(X, 800);
  // each takes a bite: the half at the teeth
  for (let i = 0; i < 8; i++) {
    const m = i % 2 ? { mouth: "teeth" } : {}, jh = headAt("judge"), gh = headAt("gran");
    pose(X, j, { ...m, near: [-1, jh - 3], hold: [["half", 0, jh - 2, {}]], elbows: true });
    pose(X, gran, { ...m, near: [5, gh - 2], hold: [["half", 5, gh - 1, {}]] });
    await pause(X, 450);
  }
  pose(X, j, {}); pose(X, gran, {});
  for (let i = 0; i < 2; i++) { pose(X, j, { hd: 3, hx: 2 }); pose(X, gran, { hd: 2 }); await pause(X, 350); pose(X, j, { hx: 2 }); pose(X, gran, {}); await pause(X, 350); }
  // the cup; she goes to the right, so that it never passes behind her head
  await stroll(X, [[gran, 14]], 40); gran.d = -1; redraw(X, gran);
  // the hen walks off under the table, out of the way
  S.h.d = -1; pose(X, S.h, {});
  await stroll(X, [[S.h, -30]], 44);
  pose(X, S.h, X.look.hot ? { flat: true } : { sit: true });
  const sx = S.cupX + 7;
  await stroll(X, [[j, sx]], 60);
  pose(X, j, { near: to(j, S.cupX + 1, 15), hd: 2 }); await pause(X, 500);
  takeOff(X, S.tb, "cup");
  pose(X, j, { near: to(j, S.cupX + 2, 14), far: [-2, 14], frontFar: true, hold: [["cup", S.cupX - sx, 13, {}]] }); await pause(X, 500);
  pose(X, j, { near: [-6, 14], far: [4, 14], frontFar: true, hold: [["cup", 0, 13, {}]] });
  await stroll(X, [[j, 0]], 50);
  pose(X, gran, { near: to(gran, 5, 14), lean: 2 }); await pause(X, 400);
  pose(X, j, { near: to(j, 1, 15), far: [4, 15], frontFar: true, hold: [["cup", 4, 11, {}]] }); await pause(X, 700);
  pose(X, j, {});
  pose(X, gran, { near: [6, 11], far: [5, 9], frontFar: true, hold: [["cup", 10, 7, {}]] }); await pause(X, 1200);
  pose(X, gran, { near: [1, 7], far: [-1, 7], frontFar: true, hold: [["cup", 0, 3, {}]] }); await pause(X, 400);
  gran.d = 1; redraw(X, gran);
  const cap = (o) => ({ bare: true, near: [9, 7], far: [6, 7], frontFar: true, hold: [["cap", 10, 4, o]] });
  await stroll(X, [[boy, 34]], 30); boy.d = -1;
  pose(X, boy, cap({})); await pause(X, 900);
  pose(X, gran, { near: [6, 11], far: [4, 10], frontFar: true, lean: 2, hold: [["cup", 10, 7, {}]] }); await pause(X, 600);
  pose(X, gran, { lean: 1 });
  pose(X, boy, cap({ cup: true })); await pause(X, 1200);
  pose(X, boy, { ...cap({ cup: true }), hd: 2, hx: 2 }); await pause(X, 3000);
  await hide(X, [gran, boy, j, S.tb, S.h, S.set]);
};
async function waddle(X, l, by, left) {
  const x0 = l.x;
  for (const [i, dx] of (left ? [0, -by, -by, -by * 2, -by * 2, -by, 0] : [0, -by, -by, 0, by, by, 0]).entries()) { l.x = x0 + dx; place(X, l); pose(X, l, { wing: 1 + (i % 2) * 2, crouch: 3, front: true }); await pause(X, 450); }
  l.x = x0; place(X, l); pose(X, l, {});
}
PLAY.check = async (X) => {
  const S = await contest(X), j = S.judge;
  const gran = person(X, "gran", -16, 1, { hidden: true }), farmer = person(X, "farmer", 19, -1, { hidden: true });
  const boy = X.wide ? person(X, "boy", -34, 1, { hidden: true }) : null;
  await Promise.all([enter(X, boy ? [gran, boy] : [gran], -1), enter(X, [farmer], 1)]);
  const red = { s: 0, c: "1" }, duck = { s: 2, c: "6" }, ye = { s: 1, c: "2" };
  const later = X.D.st.duck;
  const pocket = [2, 5];
  pose(X, gran, { near: pocket }); await pause(X, 500);
  pose(X, gran, holding(gran, -11, 11, red)); await pause(X, 500);
  pose(X, gran, holding(gran, -5, 14, red, { lean: 2 })); await pause(X, 500);
  add(X, S.tb, ["egg", -5, 13, { ...red, id: "red" }]); pose(X, gran, { lean: 1, near: to(gran, -7, 13) }); await pause(X, 300); pose(X, gran, {});
  await bend(X, j, 3); await pause(X, 1200); await bend(X, j, 0);
  pose(X, j, { hx: -2 }); await pause(X, 900);
  for (let i = 0; i < 2; i++) { pose(X, j, { hx: -2, hd: 4 }); await pause(X, 350); pose(X, j, { hx: -2 }); await pause(X, 350); }
  // the farmer lays down a very large pale egg
  const his = (x, h, e) => holding(farmer, x, h, e);
  if (later) {
    await waddle(X, farmer, 2);
    pose(X, farmer, { near: [2, 8] }); await pause(X, 500);
    pose(X, farmer, his(11, 16, ye)); await pause(X, 600);
    pose(X, farmer, his(6, 14, ye)); await pause(X, 500);
    add(X, S.tb, ["egg", 4, 13, { ...ye, id: "ye" }]); pose(X, farmer, {});
    pose(X, j, { hd: 4 }); await pause(X, 350); pose(X, j, {});
    if (boy) await waddle(X, boy, 2);
  } else {
    pose(X, farmer, { near: [2, 8] }); await pause(X, 600);
    pose(X, farmer, his(12, 16, duck)); await pause(X, 700);
    pose(X, farmer, his(6, 14, duck)); await pause(X, 600);
    add(X, S.tb, ["egg", 6, 13, { ...duck, id: "duck" }]); pose(X, farmer, { near: to(farmer, 8, 14) }); await pause(X, 300); pose(X, farmer, {});
    await pause(X, 700);
    pose(X, j, { near: to(j, -6, 15), hd: 3 }); await pause(X, 500);
    for (const x of [-3, -1]) { setTo(X, S.tb, "red", x, 13, {}); pose(X, j, { near: to(j, x - 1, 14), hd: 3 }); await pause(X, 350); }
    pose(X, j, { hx: -2, hd: 4 }); await pause(X, 700);
    pose(X, j, { hx: 2, hd: 4 }); await pause(X, 700);
    pose(X, j, { hx: 3, hd: -1 }); await pause(X, 900);
    diaryMark(X.D, "duck");
    pose(X, farmer, { hd: 4, hx: 3 });
    await waddle(X, j, 4, true);
    await pause(X, 600);
    pose(X, farmer, { near: to(farmer, 7, 13) }); await pause(X, 500);
    takeOff(X, S.tb, "duck"); pose(X, farmer, his(6, 14, duck)); await pause(X, 600);
    pose(X, farmer, his(13, 12, duck)); await pause(X, 500);
    pose(X, farmer, { near: [2, 8] }); await pause(X, 500);
    pose(X, farmer, { far: [-4, 8] }); await pause(X, 500);
    pose(X, farmer, his(11, 16, ye)); await pause(X, 500);
    pose(X, farmer, his(6, 14, ye)); await pause(X, 400);
    add(X, S.tb, ["egg", 5, 13, { ...ye, id: "ye" }]); pose(X, farmer, {});
    for (let i = 0; i < 2; i++) { pose(X, j, { hd: 4 }); await pause(X, 350); pose(X, j, {}); await pause(X, 350); }
    if (boy) await waddle(X, boy, 2);
  }
  await pause(X, 2000);
  await hide(X, [gran, farmer, j, S.tb, S.h, S.set, ...(boy ? [boy] : [])]);
};
PLAY.children = async (X) => {
  const S = await contest(X), j = S.judge;
  const stools = scenery(X, { stools: [-12, 12] });
  stools.a.el.style.opacity = "0";
  const boy = person(X, "boy", -12, 1, { up: 5, hidden: true }), tiny = person(X, "tiny", 12, -1, { up: 5, hidden: true });
  const gran = X.wide ? person(X, "gran", -32, 1, { hidden: true }) : null;
  const blue = { s: 2, c: "5" }, green = { s: 0, c: "3" };
  const big = (p) => { const [hx, hh] = to(boy, -4, EH + 1); return { near: [hx - 2, hh], far: [hx - 4, hh + 3], frontFar: true, hold: [["egg", hx, hh - 2, blue]], ...p }; };
  const small = (x) => holding(tiny, x, EH + 2, green);
  pose(X, boy, big()); pose(X, tiny, small(4));
  await show(X, [stools, boy, tiny]);
  if (gran) await enter(X, [gran], -1);
  pose(X, boy, big({ back: true }));
  await bend(X, j, 2);
  await warmEgg(X, [[tiny, 5, green]]);
  await pause(X, 1200);
  pose(X, tiny, small(5)); await pause(X, 600);
  blue.crack = true; pose(X, boy, big({ back: true })); pose(X, tiny, small(1)); await pause(X, 900);
  pose(X, tiny, small(6)); pose(X, boy, big());
  await bend(X, j, 0);
  await pause(X, 900);
  const high = headAt("tiny") + 9;
  pose(X, tiny, { far: [3, high], frontFar: true, near: [3, 8] }); pose(X, j, { far: to(j, 10, high + 4), frontFar: true, hd: 2 }); await pause(X, 2600);
  pose(X, j, {}); pose(X, tiny, {}); await pause(X, 900);
  pose(X, tiny, { front: true, near: [-8, high - 1], far: [8, high - 1], mouth: "open" }); await pause(X, 2800);
  pose(X, tiny, {});
  // the grandson turns his egg round, shrugs, peels it and gives him half
  pose(X, boy, { near: [5, 11], far: [2, 13], frontFar: true, hold: [["egg", 7, 9, { ...blue, lying: true }]] }); await pause(X, 900);
  pose(X, boy, big()); await pause(X, 700);
  pose(X, boy, { near: [6, 12], far: [-6, 12], hd: -1 }); pose(X, boy, { near: [7, 13], far: [-7, 13], hd: 2, hold: [["egg", 9, 11, blue]] }); await pause(X, 900);
  for (let i = 0; i < 4; i++) { pose(X, boy, { near: [6, 12], far: [4, 14 + (i % 2) * 2], frontFar: true, hold: [["egg", 8, 11, { s: 2, c: i < 2 ? "5" : "7", crack: i < 2 }], ["shell", 10 - i, 8 - i * 2, { c: "5" }]] }); await pause(X, 500); }
  const halfw = (x) => ["egg", x, 10, { s: 1, c: "7" }];
  pose(X, boy, { near: [5, 11], far: [2, 11], frontFar: true, hold: [halfw(7), halfw(2)] }); await pause(X, 800);
  pose(X, boy, { near: to(boy, -1, EH), hold: [["egg", ...to(boy, -1, EH - 2), { s: 1, c: "7" }]] }); pose(X, tiny, { near: to(tiny, 2, EH) }); await pause(X, 900);
  pose(X, boy, { near: to(boy, -4, EH) }); pose(X, tiny, holding(tiny, 1, EH, { s: 1, c: "7" })); await pause(X, 700);
  for (let i = 0; i < 8; i++) {
    const m = i % 2 ? { mouth: "open" } : {};
    for (const l of [boy, tiny]) { const hh = headAt(l.k); pose(X, l, { ...m, near: [6, hh], hold: [["egg", 8, hh - 1, { s: 0, c: "7" }]] }); }
    await pause(X, 450);
  }
  await hide(X, [boy, tiny, j, stools, S.tb, S.h, S.set, ...(gran ? [gran] : [])]);
};

// ---- the kitchen and the hen house
function kitchen(X, items, o = {}) {
  X.indoor = true;
  const wall = document.createElement("div"), w = Math.min(X.half * 2 * 2 - 8, 300);
  const high = Math.min(104, X.room);
  wall.style.cssText = `position:absolute;left:${-w / 2}px;top:${6 - high}px;width:${w}px;height:${high}px;background:rgba(150,108,72,.3);border-radius:10px 10px 0 0`;
  X.mist.a.el.fl.appendChild(wall);
  const set = scenery(X, { win: X.wide ? -Math.min(X.half - 12, 60) : null, ...o.set });
  set.a.el.style.opacity = "0";
  return set;
}
function glow(X, x, h, low) {
  const el = document.createElement("div");
  el.innerHTML = steadyGlowHtml(low ? 26 : 56, x * 2, 6 - h * 2, { opacity: low ? 0.45 : 0.85 });
  X.mist.a.el.fl.appendChild(el);
  return el;
}
const KT = { x0: -17, w: 34 }; // the kitchen table
PLAY.nest = async (X) => {
  const nx = X.nx;
  const set = scenery(X, { ground: [nx - 15, nx + 18], nest: nx, door: X.wide ? nx + 13 : null });
  const h = hen(X, nx, { sit: true, shut: true }, { up: 8 });
  set.a.el.style.opacity = h.a.el.style.opacity = "0";
  await show(X, [set, h]);
  await pause(X, 2400);
  pose(X, h, { sit: true }); await pause(X, 1000);
  pose(X, h, {}); await pause(X, 1200);
  pose(X, h, { down: true }); await pause(X, 1800);
  pose(X, h, {}); await pause(X, 400);
  for (const d of [-1, 1]) { h.d = d; pose(X, h, { walk: 1 }); await pause(X, 600); }
  pose(X, h, { sit: true, wide: true }); await pause(X, 1200);
  pose(X, h, { sit: true, wide: true, shut: true }); await pause(X, 2600);
  await hide(X, [set, h]);
};
PLAY.find = async (X) => {
  const nx = X.nx;
  const sc = { ground: [nx - 15, nx + 18], nest: nx, door: X.wide ? nx + 13 : null };
  const set = scenery(X, sc);
  const h = hen(X, nx - 2, {}, { up: 8 });
  set.a.el.style.opacity = h.a.el.style.opacity = "0";
  await show(X, [set, h]);
  const gran = person(X, "gran", nx + 24, -1, { hidden: true });
  await enter(X, [gran], 1, 40);
  const arm = { far: to(gran, nx + 11, 12), frontFar: true };
  X.C.run.stage.appendChild(h.a.el);
  pose(X, gran, arm); await pause(X, 900);
  for (const [x, up] of [[nx + 2, 10], [nx + 5, 14], [nx + 8, 13]]) { pose(X, h, { walk: 1 }); h.x = x; h.up = up; place(X, h); await pause(X, 450); }
  pose(X, h, {});
  set.s = { ...sc, egg: 7 }; redraw(X, set); await pause(X, 1800);
  pose(X, gran, { ...arm, near: to(gran, nx + 8, 10), lean: 3, hd: 2 }); await pause(X, 700);
  set.s = sc; redraw(X, set);
  const e = (x, hh) => ({ ...arm, near: to(gran, x + 2, hh), hold: [["egg", ...to(gran, x, hh), { s: 0, c: "7" }]] });
  pose(X, gran, { ...e(nx + 7, 10), lean: 3, hd: 2 }); await pause(X, 600);
  pose(X, h, {}); pose(X, gran, e(nx + 18, 20)); await pause(X, 2200);
  pose(X, h, { away: true }); await pause(X, 2600);
  pose(X, gran, { ...arm, near: to(gran, nx + 23, 9), hold: [["egg", ...to(gran, nx + 23, 9), { s: 0, c: "7" }]] }); await pause(X, 900);
  pose(X, gran, { ...arm, near: to(gran, nx + 23, 5) }); await pause(X, 900);
  for (const [x, up] of [[nx + 6, 14], [nx + 2, 10], [nx, 8]]) { h.x = x; h.up = up; place(X, h); pose(X, h, { walk: 1 }); await pause(X, 450); }
  pose(X, h, { sit: true }); pose(X, gran, {}); await pause(X, 2000);
  await goOff(X, [gran], 1, 40);
  await hide(X, [set, h]);
};
PLAY.dye = async (X) => {
  const set = kitchen(X);
  const tb = table(X, KT.x0, KT.w, [["pot", -6, 11, { id: "pot" }], ["bowl", 10, 11, { id: "bowl", c: "5" }]]);
  const gran = person(X, "gran", -21, 1), boy = person(X, "boy", 22, -1);
  const steam = layer(X, "steam", (l) => { const g = grid(GW, GH); thing(g, ["steam", 0, 1, { f: l.f }]); return out(g); }, { f: 0, x: -2, up: 20 });
  (async () => { for (;;) { if (!(await X.C.wait(350))) return; steam.f = (steam.f + 1) % 6; redraw(X, steam); } })().catch(() => {});
  const big = (x, hh, c, blue) => { const a = to(boy, x, hh); return { blue, near: [a[0] - (blue ? 5 : 3), a[1] + (blue ? -2 : 1)], far: [a[0] + (blue ? 5 : 2), a[1] + (blue ? -2 : 1)], frontFar: true, hold: [["egg", a[0], a[1] - 2, { s: 2, c }]] }; };
  const sp = (x, hh, c) => { const a = to(gran, x - 6, hh + 3), b = to(gran, x, hh); return { near: a, hold: [["spoon", b[0], b[1], { dx: a[0] - b[0], dh: 3 }], ...(c ? [["egg", b[0], b[1], { s: 0, c }]] : [])] }; };
  pose(X, gran, sp(-9, 23, "7")); pose(X, boy, big(13, 14, "7"));
  for (const l of [tb, gran, boy, steam]) l.a.el.style.opacity = "0";
  await show(X, [set, tb, gran, boy, steam]);
  await pause(X, 2000);
  pose(X, gran, sp(-6, 20, "7")); await pause(X, 700);
  pose(X, gran, sp(-6, 16, null)); await pause(X, 3500);
  pose(X, gran, sp(-6, 19, "1")); await pause(X, 600);
  pose(X, gran, sp(-6, 24, "1"));
  for (let i = 0; i < 5; i++) { add(X, tb, ["drip", -6, 21, { id: "d" }]); await pause(X, 350); takeOff(X, tb, "d"); await pause(X, 250); }
  const dip = (hh) => { const a = to(boy, 10, hh); return { near: [a[0] - 3, a[1]], far: [a[0] + 2, a[1]], frontFar: true, lean: 3 }; };
  pose(X, boy, big(13, 19, "7")); await pause(X, 700);
  pose(X, boy, big(10, 18, "7")); await pause(X, 700);
  pose(X, boy, dip(14)); await pause(X, 3000);
  pose(X, boy, big(10, 18, "5", true)); await pause(X, 900);
  pose(X, boy, big(12, 20, "5", true)); await pause(X, 900);
  pose(X, boy, { ...big(12, headAt("boy") + 6, "5", true), mouth: "open" }); await pause(X, 3500);
  pose(X, boy, big(11, 17, "5", true)); await pause(X, 500);
  add(X, tb, ["egg", 10, 13, { s: 2, c: "5" }]);
  pose(X, boy, { blue: true, near: [9, headAt("boy") + 2], far: [-9, headAt("boy") + 2], mouth: "open" }); await pause(X, 3500);
  await hide(X, [set, tb, gran, boy, steam]);
};
const BOWL = (red, at = 0) => [["bowl", at + 3, 11, { id: "bowl" }], ["egg", at, 13, { s: 1, c: "2", id: "ye" }], ["egg", at + 4, 13, { s: 1, c: "4", id: "or" }], ...(red ? [["egg", at + 8, 13, { s: 0, c: "1", id: "red" }]] : [])];
PLAY.choose = async (X) => {
  const set = kitchen(X, [], { set: { stools: [22] } });
  const gran = person(X, "gran", -12, 1);
  const tb = table(X, -25, 44, [...BOWL(true, 3), ["egg", 16, 11, { s: 2, c: "5" }]]);
  const boy = person(X, "boy", 22, -1);
  const chin = { sit: true, hd: 0, lean: 3 };
  pose(X, boy, chin);
  for (const l of [gran, tb, boy]) l.a.el.style.opacity = "0";
  await show(X, [set, tb, gran, boy]);
  await pause(X, 2600);
  const mouth = headAt("gran") + 1;
  const teeth = (e, dx = 0) => ({ near: [8 + dx, mouth - 1], tilt: true, mouth: "teeth", hold: [["egg", 5 + dx, mouth - 2, e]] });
  const tap = async (e) => { for (const dx of [2, 0, 2, 0]) { pose(X, gran, teeth(e, dx)); await pause(X, 300); } };
  for (const [id, c] of [["ye", "2"], ["or", "4"]]) {
    const e = { s: 1, c };
    if (id === "or") { await pause(X, 400); }
    pose(X, gran, { near: to(gran, id === "ye" ? 3 : 7, 16), lean: 3 }); await pause(X, 400);
    takeOff(X, tb, id); pose(X, gran, { near: [10, 17], hold: [["egg", 11, 16, e]] }); await pause(X, 600);
    await tap(e);
    await tick(X, -4, mouth + 1, "mark", -10);
    await pause(X, 900);
    pose(X, gran, { near: [-6, 14], hold: [["egg", -7, 13, e]] }); await pause(X, 500);
    add(X, tb, ["egg", id === "ye" ? -22 : -18, 11, { ...e }]); pose(X, gran, {}); await pause(X, 500);
  }
  const red = { s: 0, c: "1" };
  pose(X, boy, { sit: true, near: to(boy, 8, 16), lean: 1 }); await pause(X, 400);
  takeOff(X, tb, "red"); pose(X, boy, { sit: true, ...holding(boy, 7, 18, red), hd: 1 }); await pause(X, 2000);
  pose(X, gran, { near: to(gran, 6, 18) }); await pause(X, 500);
  pose(X, boy, chin); pose(X, gran, holding(gran, 6, 18, red)); await pause(X, 600);
  await tap(red);
  await Promise.all([tick(X, -5, mouth + 5, "note", 12, 1800), pause(X, 700).then(() => tick(X, -8, mouth + 8, "note", 12, 1800))]);
  pose(X, boy, { sit: true, hd: -2 }); await pause(X, 2800);
  await stroll(X, [[boy, 7]], 24);
  pose(X, boy, { hd: 2, hx: 4, lean: 3 }); await pause(X, 1600);
  await tap(red);
  await tick(X, -5, mouth + 7, "note", 12, 1600);
  await pause(X, 700);
  for (let i = 0; i < 3; i++) { pose(X, boy, { hd: 4, hx: 2 }); await pause(X, 600); pose(X, boy, { hx: 2 }); await pause(X, 600); }
  await pause(X, 1500);
  await hide(X, [set, tb, gran, boy]);
};
PLAY.forehead = async (X) => {
  const set = kitchen(X);
  const gran = person(X, "gran", -10, 1);
  const tb = table(X, KT.x0, KT.w, [...BOWL(true), ["egg", 13, 11, { s: 2, c: "5", id: "blue" }]]);
  const boy = person(X, "boy", 22, -1);
  for (const l of [gran, tb, boy]) l.a.el.style.opacity = "0";
  await show(X, [set, tb, gran, boy]);
  await pause(X, 1200);
  const blue = { s: 2, c: "5" }, hh = headAt("boy");
  const with_ = (x, h, p) => ({ near: [x - 1, h], far: [x - 3, h - 2], frontFar: true, hold: [["egg", x + 1, h - 2, blue]], ...p });
  pose(X, boy, { near: to(boy, 15, 15), lean: 2 }); await pause(X, 400);
  takeOff(X, tb, "blue"); pose(X, boy, with_(9, 12)); await pause(X, 900);
  pose(X, boy, with_(10, 9, { mouth: "gap" })); await pause(X, 2800);
  pose(X, boy, with_(8, hh + 2, { mouth: "gap" })); await pause(X, 2500);
  pose(X, boy, with_(10, 10)); await pause(X, 500);
  pose(X, boy, with_(7, hh - 2, { hd: -1 })); await pause(X, 2000);
  pose(X, boy, with_(10, 10)); await pause(X, 500);
  pose(X, boy, with_(8, hh + 6, {})); await pause(X, 600);
  await tick(X, 12, hh + 10, "mark", -10);
  await pause(X, 1000);
  pose(X, boy, { near: [3, hh + 11], far: [-4, hh + 11], mouth: "open", hold: [["egg", 0, hh + 11, blue]] }); await pause(X, 3000);
  pose(X, gran, { near: [7, 25], point: true }); await pause(X, 2000);
  pose(X, gran, { near: [8, 16], point: true }); await pause(X, 1000);
  pose(X, gran, {});
  for (let i = 0; i < 3; i++) { pose(X, gran, { hd: 3, hx: 1 }); await pause(X, 450); pose(X, gran, {}); await pause(X, 450); }
  await pause(X, 2000);
  await hide(X, [set, tb, gran, boy]);
};
const henIn = (X, set, peep) => { set.s = { ...set.s, peep }; redraw(X, set); };
PLAY.bed = async (X) => {
  const set = kitchen(X, [], { set: { stools: [27] } });
  const tb = table(X, KT.x0, KT.w, [...BOWL(true), ["lamp", 13, 11, {}]]);
  const basket = layer(X, "basket", () => { const g = grid(GW, GH); thing(g, ["basket", 0, 0, {}]); return out(g); }, { x: 33 });
  const gran = person(X, "gran", -23, 1), boy = person(X, "boy", 22, -1);
  glow(X, 13, 17);
  for (const l of [tb, basket, gran, boy]) l.a.el.style.opacity = "0";
  await show(X, [set, tb, basket, gran, boy]);
  await pause(X, 1200);
  const hh = headAt("boy");
  pose(X, boy, { near: [3, hh + 8] }); await pause(X, 500);
  pose(X, boy, { bare: true, near: [5, hh + 8], hold: [["cap", 5, hh + 6, {}]] }); await pause(X, 700);
  const cap = (x, h, o) => ({ bare: true, near: [x - 4, h + 2], far: [x - 5, h], frontFar: true, hold: [["cap", x, h, o]] });
  pose(X, boy, cap(8, 8, {})); await pause(X, 900);
  boy.d = 1; pose(X, boy, { bare: true, near: to(boy, 30, 7), far: [6, 10], hold: [["cap", 6, 8, {}]], lean: 3 }); await pause(X, 700);
  pose(X, boy, { bare: true, near: [6, 13], far: [4, 10], hold: [["cap", 6, 8, {}], ["wool", 7, 13]] }); await pause(X, 700);
  boy.d = -1; pose(X, boy, cap(8, 8, { wool: true })); await pause(X, 900);
  pose(X, boy, cap(11, 11, { wool: true })); await pause(X, 500);
  add(X, tb, ["cap", 5, 11, { id: "cap", wool: true }]); pose(X, boy, { bare: true }); await pause(X, 900);
  pose(X, gran, { near: to(gran, 8, 13), lean: 3 }); await pause(X, 600);
  takeOff(X, tb, "red");
  const red = { s: 0, c: "1" };
  pose(X, gran, holding(gran, -6, 19, red)); await pause(X, 700);
  await stroll(X, [[gran, -10]], 30);
  pose(X, gran, holding(gran, -1, 20, red, { lean: 3 })); await pause(X, 500);
  pose(X, gran, holding(gran, 2, 18, red, { lean: 4 })); await pause(X, 500);
  setTo(X, tb, "cap", 5, 11, { egg: "1" }); pose(X, gran, { near: to(gran, 0, 20), lean: 3 }); await pause(X, 500);
  pose(X, gran, {}); await stroll(X, [[gran, -23]], 30); gran.d = 1; redraw(X, gran);
  pose(X, boy, { bare: true, near: to(boy, 10, 16), lean: 3, hold: [["wool", ...to(boy, 10, 16)]] }); await pause(X, 700);
  add(X, tb, ["wool", 10, 13, {}]); pose(X, boy, { bare: true, lean: 2, hd: 2, hx: 2 }); await pause(X, 1500);
  await stroll(X, [[boy, 30]], 30);
  for (const x of [24, 21]) { set.s = { ...set.s, stools: [x] }; redraw(X, set); pose(X, boy, { bare: true, near: to(boy, x + 4, 5), lean: 5, crouch: 1 }); boy.x = x + 9; place(X, boy); await pause(X, 600); }
  pose(X, boy, { bare: true });
  if (X.wide) { henIn(X, set, true); }
  else { const h = hen(X, -X.half + 10, {}, {}); h.a.el.style.opacity = "0"; await show(X, [h]); await pause(X, 2500); await hide(X, [h]); }
  pose(X, boy, { bare: true, back: false }); await pause(X, 4000);
  await hide(X, [set, tb, basket, gran, boy]);
};
const SEAT = { sit: true, bare: true };
function sleeper(X, p) { return { ...SEAT, near: [9, 11], far: [6, 11], frontFar: true, ...p }; }
PLAY.guard = async (X) => {
  const set = kitchen(X, [], { set: { stools: [20] } });
  const tb = table(X, -19, 38, [["cap", 3, 11, { id: "cap", wool: true, egg: "1" }], ["lamp", -16, 11, { id: "lamp" }]]);
  const boy = person(X, "boy", 23, -1);
  const light = glow(X, -16, 17);
  pose(X, boy, sleeper(X, {}));
  for (const l of [tb, boy]) l.a.el.style.opacity = "0";
  await show(X, [set, tb, boy]);
  await pause(X, 2000);
  const nodTo = async (hd, ms) => { pose(X, boy, sleeper(X, { hd: hd >> 1, hx: hd >> 1, eyes: "shut" })); await pause(X, 500); pose(X, boy, sleeper(X, { hd, hx: hd, lean: 2, eyes: "shut" })); await pause(X, ms); };
  await nodTo(1, 1200); pose(X, boy, sleeper(X, { hd: -1 })); await pause(X, 2000);
  await nodTo(2, 1200); pose(X, boy, sleeper(X, { hd: -1 })); await pause(X, 2000);
  const down = (p) => ({ ...SEAT, near: to(boy, 10, 16), far: [6, 11], frontFar: true, hd: 3, hx: 4, lean: 3, eyes: "shut", ...p });
  await nodTo(3, 400); pose(X, boy, down()); await pause(X, 2000);
  const gran = person(X, "gran", -24, 1, { hidden: true });
  pose(X, gran, { gown: true, near: [5, 11], hold: [["cardi", 6, 7]] });
  await enter(X, [gran], -1, 36);
  X.C.run.stage.insertBefore(gran.a.el, tb.a.el);
  await stroll(X, [[gran, 33]], 36);
  gran.d = -1;
  pose(X, gran, { gown: true, near: to(gran, 25, 12), lean: 2, hold: [["cardi", ...to(gran, 27, 9)]] }); await pause(X, 900);
  pose(X, boy, down({ cape: true })); pose(X, gran, { gown: true, near: to(gran, 26, 11), lean: 2 }); await pause(X, 1000);
  pose(X, gran, {gown: true}); await stroll(X, [[gran, -10]], 30);
  gran.d = 1; pose(X, gran, { gown: true, hx: 1, lean: 2 }); await pause(X, 2200);
  await stroll(X, [[gran, -7]], 20); gran.d = -1;
  pose(X, gran, { gown: true, near: to(gran, -14, 14) }); await pause(X, 900);
  setTo(X, tb, "lamp", -16, 11, { low: true }); light.remove(); glow(X, -16, 16, true); await pause(X, 900);
  pose(X, gran, { gown: true });
  await goOff(X, [gran], -1, 36);
  await pause(X, 1200);
  await hide(X, [set, tb, boy]);
};
PLAY.asleep = async (X) => {
  const set = kitchen(X, [], { set: { stools: [20] } });
  const tb = table(X, -19, 38, [["cap", 3, 11, { wool: true, egg: "1" }], ["lamp", -16, 11, { low: true }]]);
  const boy = person(X, "boy", 23, -1);
  glow(X, -16, 16, true);
  const down = (p) => ({ ...SEAT, cape: true, near: [6, 11], far: [4, 11], frontFar: true, hd: 3, hx: 4, lean: 3, eyes: "shut", ...p });
  pose(X, boy, down());
  for (const l of [tb, boy]) l.a.el.style.opacity = "0";
  await show(X, [set, tb, boy]);
  await pause(X, 3500);
  pose(X, boy, down({ hd: 1, hx: 3 })); await pause(X, 500);
  pose(X, boy, down({ back: true, hx: 2 })); await pause(X, 1500);
  for (const [x, h] of [[14, 18], [12, 14], [11, 18], [10, 16]]) { pose(X, boy, down({ back: true, hx: 2, near: to(boy, x, h) })); await pause(X, 600); }
  await pause(X, 3500);
  await hide(X, [set, tb, boy]);
};
PLAY.cap = async (X) => {
  const set = kitchen(X, [], { set: { stools: [21], cardi: 21 } });
  const tb = table(X, KT.x0, KT.w, [["cap", 3, 11, { wool: true, egg: "1" }]]);
  for (const l of [tb]) l.a.el.style.opacity = "0";
  await show(X, [set, tb]);
  const h = hen(X, X.half - 10, {}, { hidden: true, d: -1 });
  await show(X, [h]);
  await stroll(X, [[h, 29]], 34);
  for (const [x, up, ms] of [[26, 9, 150], [23, 10, 150], [21, 5, 400]]) { h.x = x; h.up = up; place(X, h); pose(X, h, { flap: ms < 300 }); await pause(X, ms); }
  await pause(X, 400);
  pose(X, h, { neck: 1 }); await pause(X, 3200);
  for (const [x, up] of [[18, 13], [13, 11]]) { h.x = x; h.up = up; place(X, h); pose(X, h, { flap: up > 11 }); await pause(X, 250); }
  pose(X, h, { sit: true }); await pause(X, 800);
  pose(X, h, { sit: true, shut: true }); await pause(X, 2000);
  await hide(X, [set, tb, h]);
};
PLAY.cup = async (X) => {
  const nx = X.nx, cx = nx + 20;
  const set = scenery(X, { ground: [nx - 15, cx + 20], nest: nx, door: X.wide ? nx - 15 : null, bracket: X.wide ? null : nx - 14, straw: cx });
  const lamp = layer(X, "lamp", () => { const g = grid(GW, GH); box(g, -1, 0, 9, 13, "a"); thing(g, ["lamp", 0, 0, {}]); return out(g); }, { x: nx - 6, up: 17 });
  const light = glow(X, nx - 6, 21);
  const cup = layer(X, "cup", () => { const g = grid(GW, GH); cupAt(g, 0, 0); for (let x = -8; x <= 8; x++) { dot(g, x, 0, x % 3 ? "T" : "t"); if (Math.abs(x) > 3 && x % 2) { dot(g, x, 1, "T"); dot(g, x + (x > 0 ? 1 : -1), 2, "t"); } } return out(g); }, { x: cx, up: 0 });
  const h = hen(X, cx - 13, {}, {});
  for (const l of [set, lamp, cup, h]) l.a.el.style.opacity = "0";
  await show(X, [set, lamp, cup, h]);
  await pause(X, 900);
  pose(X, h, { neck: 1 }); await pause(X, 2000);
  pose(X, h, {});
  X.C.run.stage.insertBefore(h.a.el, cup.a.el);
  h.d = 1; await stroll(X, [[h, cx + 13]], 22);
  h.d = -1; X.C.run.stage.appendChild(h.a.el); pose(X, h, { neck: 1 }); await pause(X, 2200);
  pose(X, h, {}); await pause(X, 300);
  h.x = cx + 10; place(X, h); cup.x = cx - 1; place(X, cup); await pause(X, 300);
  cup.x = cx - 2; place(X, cup); h.x = cx + 9; place(X, h); await pause(X, 700);
  pose(X, h, { sit: true }); await pause(X, 900);
  pose(X, h, { sit: true, neck: 1 }); await pause(X, 1200);
  pose(X, h, { sit: true, neck: 2 }); await pause(X, 700);
  pose(X, h, { sit: true, neck: 2, shut: true }); await pause(X, 4000);
  light.remove();
  await hide(X, [set, lamp, cup, h]);
};
// On the road and home: a walk across the card, one behind another.
const capCarry = (o) => ({ bare: true, near: [6, 6], far: [4, 6], frontFar: true, hold: [["cap", 11, 4, o]] });
async function across(X, list, side, speed) {
  const end = side < 0 ? -X.half + 8 : X.half - 8, start = -end;
  const last = Math.max(...list.map(([, back]) => back));
  list.forEach(([l, back]) => { l.x = start + side * (last - back); l.d = side; place(X, l); redraw(X, l); });
  const all = list.map(([l]) => l);
  await show(X, all, 500);
  await stroll(X, list.map(([l, back]) => [l, end - side * back]), speed);
  await hide(X, all, 500);
}
const roadSpeed = (X) => Math.max(30, Math.min(70, (X.half * 4) / 16));
PLAY.road = async (X) => {
  const set = scenery(X, { grass: [-X.half + 2, X.half - 2] });
  set.a.el.style.opacity = "0";
  await show(X, [set]);
  const boy = person(X, "boy", 0, 1, { hidden: true }), gran = person(X, "gran", 0, 1, { hidden: true }), h = hen(X, 0, {}, { hidden: true });
  pose(X, boy, capCarry({ wool: true, egg: "1" }));
  const end = X.half - 8, start = -end, mid = Math.max(2, Math.round(X.half * 0.1));
  boy.x = start + 36; gran.x = start + 18; h.x = start;
  for (const l of [boy, gran, h]) { place(X, l); }
  await show(X, [boy, gran, h], 600);
  const sp = roadSpeed(X);
  await stroll(X, [[boy, mid + 18], [gran, mid], [h, mid - 18]], sp);
  gran.d = -1; pose(X, gran, { near: [10, 12], point: true });
  await pause(X, 1200);
  pose(X, h, { away: true }); await pause(X, 900);
  for (let i = 0; i < 3; i++) { pose(X, h, { peck: true }); await pause(X, 350); pose(X, h, {}); await pause(X, 350); }
  gran.d = 1; pose(X, gran, {});
  const left = end - (mid + 18);
  await stroll(X, [[boy, end], [gran, mid + left], [h, mid - 18 + left]], sp);
  await hide(X, [boy], 400);
  await stroll(X, [[gran, end], [h, end - 18]], sp);
  await hide(X, [gran], 400);
  await stroll(X, [[h, end]], sp);
  await hide(X, [h, set], 400);
};
PLAY.home = async (X) => {
  const set = scenery(X, { grass: [-X.half + 2, X.half - 2] });
  set.a.el.style.opacity = "0";
  await show(X, [set]);
  const h = hen(X, 0, { high: true }, { hidden: true, d: -1 }), boy = person(X, "boy", 0, -1, { hidden: true }), gran = person(X, "gran", 0, -1, { hidden: true });
  pose(X, boy, capCarry({ cup: true }));
  pose(X, gran, { near: [6, headAt("gran") - 1], finger: true, mouth: "teeth" });
  const end = -X.half + 8, start = -end;
  h.x = start - 52; boy.x = start - 18; gran.x = start;
  for (const l of [h, boy, gran]) place(X, l);
  await show(X, [h, boy, gran], 600);
  const sp = roadSpeed(X), go = h.x - end;
  await stroll(X, [[h, end], [boy, boy.x - go], [gran, gran.x - go]], sp);
  await hide(X, [h], 400);
  await stroll(X, [[boy, end], [gran, end + 18]], sp);
  await hide(X, [boy], 400);
  await stroll(X, [[gran, end]], sp);
  await hide(X, [gran, set], 400);
};
// No card wide enough: a walk along the bottom of the screen.
async function bottom(X, name) {
  const small = name === "nest" || name === "cap";
  if (name === "road") return PLAY.road(X);
  if (name === "home") return PLAY.home(X);
  if (name === "cup") {
    const cup = layer(X, "cup", () => { const g = grid(GW, GH); cupAt(g, 0, 0); return out(g); }, { x: 10, hidden: true });
    const h = hen(X, -X.half + 10, {}, { hidden: true });
    await show(X, [cup, h]);
    await stroll(X, [[h, -2]], 30);
    pose(X, h, { sit: true }); await pause(X, 1500);
    pose(X, h, { sit: true, neck: 2, shut: true }); await pause(X, 3000);
    return hide(X, [cup, h]);
  }
  const day = /check|children|tap|final|half/.test(name), dawn = name === "find", night = name === "guard" || name === "asleep";
  let list = [];
  if (small) list = [[hen(X, 0, {}, { hidden: true }), 0]];
  else if (dawn) {
    const g = person(X, "gran", 0, 1, { hidden: true });
    pose(X, g, { near: [8, 12], hold: [["egg", 9, 13, { s: 0, c: "7" }]] });
    list = [[g, 0], [hen(X, 0, {}, { hidden: true }), 22]];
  } else if (day) {
    const g = person(X, "gran", 0, 1, { hidden: true }), f = person(X, "farmer", 0, 1, { hidden: true }), j = person(X, "judge", 0, 1, { hidden: true });
    pose(X, g, { near: [7, 18], hold: [["egg", 8, 17, { s: 0, c: "1" }]] }); pose(X, f, { near: [9, 18], hold: [["egg", 10, 17, { s: 1, c: "2" }]] });
    pose(X, j, { hd: 5, hx: 3, lean: 3, front: false });
    list = [[g, 0], [f, 22], [j, 44]];
  } else if (night) {
    const b = person(X, "boy", 0, 1, { hidden: true }), g = person(X, "gran", 0, 1, { hidden: true });
    pose(X, b, capCarry({ wool: true, egg: "1" })); pose(X, g, { gown: true });
    list = [[b, 0], [g, 22]];
  } else {
    const g = person(X, "gran", 0, 1, { hidden: true }), b = person(X, "boy", 0, 1, { hidden: true });
    pose(X, g, { near: [7, 10], far: [4, 10], frontFar: true, over: [["egg", 7, 12, { s: 1, c: "2" }], ["egg", 11, 12, { s: 1, c: "4" }], ["egg", 9, 13, { s: 0, c: "1" }], ["bowl", 9, 8, {}]] });
    pose(X, b, { near: [6, 10], far: [3, 9], frontFar: true, hold: [["egg", 8, 8, { s: 2, c: "5" }]] });
    list = [[g, 0], [b, 22]];
  }
  await across(X, list, 1, Math.max(34, Math.min(80, X.half / 5)));
}

// ---- one sequence
async function play(run, ctx) {
  const D = diaryOf(run, "tuDate", { n: {} });
  const key = `${ctx.part}-${ctx.phase}-${ctx.rising ? 1 : 0}`, n = D.n[key] || 0;
  const name = planOf(ctx, n);
  D.n[key] = n + 1;
  if (!(await run.settle(1500))) return;
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 180 && c.room >= 84);
  const spot = { w: 160, up: 70 };
  let pool = blankFirst(upperCards(cards, 300, 0.9), spot);
  if (!pool.length) pool = blankFirst(upperCards(cards, 180, 0.9), spot);
  const st = run.tu || (run.tu = { made: new Map(), els: new Set() });
  const card = keepChoice(pool, st.els, 1, (c) => pool.some((k) => k.el === c.el), spot).find((c) => pool.some((k) => k.el === c.el)) || pool[0] || null;
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 6;
  const width = card ? card.width : innerWidth;
  const legs = card ? [{ c: card, x0: card.l + 20, x1: card.r - 20, y }] : null;
  await castPass(run, { legs }, async (C) => {
    const half = Math.floor(width / 4), look = lookOf(ctx);
    const X = { C, D, ctx, look, made: st.made, y, room: card ? card.room : innerHeight, cx: card ? Math.round(card.l + width / 2) : Math.round(width / 2), half, wide: width >= 300, indoor: false };
    X.nx = -Math.min(half - 14, 66);
    // breath comes and goes at every mouth in the frost
    X.breathes = (l) => (look.frost && !X.indoor && !l.p.sit ? l.puff || 0 : 0);
    X.seeds = 0;
    X.mist = layer(X, "mist", () => out(grid(2, 2)), { x: 0, hidden: true });
    if (look.frost) {
      (async () => {
        for (let i = 0; ; i++) {
          if (!(await C.wait(450))) return;
          for (const a of C.actors) if (a.tu && a.tu.a.el.isConnected) { const l = a.tu; const b = (i + l.seed) % 5; l.puff = b < 2 ? b + 1 : 0; redraw(X, l); }
        }
      })().catch(() => {});
    }
    if (card) await PLAY[name](X);
    else await bottom(X, name);
  });
}

defineSeason({
  id: "tucanijada-rs",
  name: "Tucanijada",
  aka: ["Туцанијада"],
  since: "0.3.4",
  version: 2,
  cultures: ["serbia"],
  region: "Banat",
  date: DATE.orthodoxEaster(0),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: { part: "day", actor: { name: "the grandmother", select: '[data-sf-actor="gran"]' } },
  internals: { sceneOf, planOf, lookOf, figure, henRows, CAST },
});
