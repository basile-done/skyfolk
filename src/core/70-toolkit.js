// ---------------------------------------------------------------- season toolkit
// Reusable pieces for seasons; dev/SEASONS.md ("The toolkit") documents each
// contract and its options. What only some shows use lives in a helper file
// of its own (src/helpers/, loaded with the shows that need it:
// docs/DECISIONS.md, "Helper files"); what the core itself or most shows
// use stays here.

// A burst of particles at x, y (viewport px), held where its rise (up to
// PUFF_RISE px) stays out of the keep-clear zone. o.fixed: from something
// fixed to the screen (the bottom-edge stroll): the particles are too
// (data-sf-fixed), not held above a lower strip's floor. o.dx, o.dy: a
// drift every particle adds to its own (px; a splash thrown to one side,
// drops flung up), the start held further from the zone and the floor by it.
const PUFF_RISE = 16;
// A particle on the stage: data-sf-fixed when its source is fixed to the screen.
// Its animation places and shows it: without one it is not seen.
function particle(fixed) {
  const p = document.createElement("div");
  p.className = "pt";
  p.style.opacity = "0";
  if (fixed) p.dataset.sfFixed = "";
  return p;
}
function puff(run, x, y, o = {}) {
  const parent = o.parent || run.stage, n = o.n || 7, spread = o.spread || 32, ms = o.ms || 420, ox = o.dx || 0, oy = o.dy || 0;
  y = Math.max(y, KEEP.y + PUFF_RISE + Math.max(0, -oy));
  if (!o.fixed) y = Math.min(y, KEEP.floor - Math.max(0, oy));
  for (let i = 0; i < n; i++) {
    const p = particle(o.fixed);
    if (o.colour) p.style.background = o.colour;
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * spread + ox, dy = -3 - Math.random() * 10 + oy, base = `translate(${Math.round(x - 1)}px,${Math.round(y - 2)}px)`;
    run.fx(p, [{ transform: `${base} translate(0,0) scale(1)`, opacity: 0.95 }, { transform: `${base} translate(${dx}px,${dy}px) scale(.5)`, opacity: 0 }],
      { duration: ms + Math.random() * 220, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// One breath in the cold: a small white puff at x, y (viewport px). o: the
// puff's options (n, spread, ms, parent: a decoration's group).
const breath = (run, x, y, o) => puff(run, x, y, { n: 3, spread: 7, colour: "#eef3fb", ms: 650, ...o });
// A follow() tick that breathes now and then (every o.every ms, 1100, plus
// up to 600) from an actor's mouth: [dx, dy] px from its centre (towards
// the way it faces) and from its top; several mouths take turns. o.fx: what
// comes out instead of a breath (sweat). Only while the actor is shown; an
// actor fixed to the screen puts out fixed particles (o.fixed of puff).
function breather(run, mouths, o = {}) {
  const list = typeof mouths[0] === "number" ? [mouths] : mouths, fx = o.fx || breath;
  let next = 0, i = 0;
  return (pos, el) => {
    const now = performance.now();
    if (now < next || (el && (!shown(el) || (fx === breath && "sfIndoor" in el.dataset)))) return; // no breath indoors (LOOKS.inside)
    next = now + (o.every || 1100) + Math.random() * 600;
    const m = list[i++ % list.length];
    fx(run, pos.x + pos.d * m[0], pos.top + m[1], el && "sfFixed" in el.dataset ? { ...o.puff, fixed: true } : o.puff);
  };
}
// A drop of sweat in the heat: two small drops from the brow at x, y
// (viewport px) that fall a little and fade. o: n, parent, fixed (as puff's).
function sweat(run, x, y, o = {}) {
  const parent = o.parent || run.stage, n = o.n || 2;
  y = Math.max(y, KEEP.y + 2);
  if (!o.fixed) y = Math.min(y, KEEP.floor);
  for (let i = 0; i < n; i++) {
    const p = particle(o.fixed);
    p.style.background = "#9ad0ff";
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * 8, base = `translate(${Math.round(x - 1)}px,${Math.round(y)}px)`;
    run.fx(p, [{ transform: `${base} translate(0,0)`, opacity: 0.95 }, { transform: `${base} translate(${dx}px,${8 + Math.random() * 6}px)`, opacity: 0 }],
      { duration: 620 + Math.random() * 200, delay: i * 140, easing: "ease-in", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// ---- things in a hand
// A thing put on a figure that is seen fades in, and fades out when it is
// taken off with remove() (propDrop too): never a cut. What is removed is gone
// from the page at once, as a scene expects; a copy without its data marks
// stays in its place for the fade. The same picture taken off one place and
// put on another beside it in the same moment (a hand to the air, one hand to
// the other) is one thing moving on: it stays solid. Nothing fades on a figure
// not on the screen yet (its dress), nor once the show has faded it out
// itself. node: the picture; el: the actor that has it, or null (C.toss: on
// the stage). → node.
const HAND_MS = 200, HAND_NEAR = 26, HAND_SAME = 50; // ms of a fade; px and ms within which it is the same thing moving on
const middleOf = (n) => { const r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const urlOf = (n) => { const i = n.tagName === "IMG" ? n : n.querySelector("img"); return i ? i.src : ""; };
// The moves of this moment (run.hands), without what is older; the one that
// is the same thing as node (kind "off" or "on"), taken off the list.
function sameThing(run, kind, url, at) {
  const now = performance.now();
  run.hands = (run.hands || []).filter((m) => now - m.t < HAND_SAME);
  const i = run.hands.findIndex((m) => m.kind === kind && m.url === url && Math.hypot(m.at[0] - at[0], m.at[1] - at[1]) <= HAND_NEAR);
  return i < 0 ? null : run.hands.splice(i, 1)[0];
}
// An actor on the screen (placed: not at -999, where run.actor leaves it) and shown.
const inView = (el) => shown(el) && getComputedStyle(el).transform !== "none" && new DOMMatrixReadOnly(getComputedStyle(el).transform).m41 > -900;
function inHand(run, node, el) {
  const off = node.remove, gone = () => node.sfOut === true || (node.sfOut && node.sfOut.playState !== "idle"), seen = () => !run.dead && node.isConnected && (!el || inView(el));
  node.remove = () => {
    if (seen() && !gone() && shown(node) && getComputedStyle(node).visibility !== "hidden") {
      const url = urlOf(node), at = middleOf(node), on = sameThing(run, "on", url, at);
      if (on) on.drop();
      else {
        const copy = node.cloneNode(true);
        for (const [c, n] of [[copy, node], ...[...copy.querySelectorAll("*")].map((c, i) => [c, node.querySelectorAll("*")[i]])]) {
          for (const k of Object.keys(c.dataset)) delete c.dataset[k];
          c.style.transform = getComputedStyle(n).transform; // where a running animation has it
        }
        copy.classList.remove("st"); // no strip of the body any more, but placed as one
        copy.dataset.sfLeaving = "";
        node.after(copy);
        const a = run.fx(copy, [{ opacity: getComputedStyle(node).opacity }, { opacity: 0 }], { duration: HAND_MS, easing: "ease-in", fill: "forwards" }), done = () => copy.remove();
        a.finished.then(done, done);
        run.hands.push({ kind: "off", t: performance.now(), url, at, drop: () => { copy.remove(); a.cancel(); } });
      }
    }
    off.call(node);
  };
  if (seen()) {
    const url = urlOf(node), at = middleOf(node), left = sameThing(run, "off", url, at);
    if (left) left.drop();
    else if (el) { // (a thing thrown is solid from the start: it was in a hand, or drawn in one)
      const a = run.fx(node, [{ opacity: 0 }, {}], { duration: HAND_MS, easing: "ease-out" }); // to whatever opacity the scene gives it
      run.hands.push({ kind: "on", t: performance.now(), url, at, drop: () => a.cancel() });
    } else run.hands.push({ kind: "on", t: performance.now(), url, at, drop() {} });
  }
  return node;
}
// The umbrella sp at (x, y) on a figure of the sheet body, held: a fist of
// the holder's skin on the shaft, where a hand of the figure touches it, else
// near its end, and a sleeve to it where the shaft stands clear of the body.
// The folding frames have the same hand. Painted once for each holder. sp as
// it is when the figure's or the umbrella's art is not known (17 × 17, the
// shaft in column 8, as UMBRELLA).
const heldArt = new WeakMap();
function heldUmbrella(body, sp, x, y, row = null) {
  const fold = sp.fold || (sp === sharedArt().umbrella ? sharedArt().umbrellaFold : null);
  if (!body || !body.from || (fold && !fold.from) || !sp.from || sp.from.frames[0].length !== 17 || sp.from.frames[0][16][8] === "." || body.from.k !== sp.from.k) return sp;
  let of = heldArt.get(body);
  if (!of) heldArt.set(body, of = new Map());
  const key = `${x},${y},${row}`, had = of.get(key);
  if (had && had.sp === sp) return had.held;
  const g = umbrellaGrip(body.from, Math.round(x / sp.from.k), Math.round(y / sp.from.k), row);
  const long = (f) => [...f, ...Array(g.rows - f.length).fill(f[16])]; // the shaft down to a hand lower than its end
  const paintHeld = (s) => paint(s.from.frames.map((f) => dots(long(f), g.cells)), s.from.k, s.from.ring, { ...s.from.pal, H: g.skin, J: g.sleeve });
  const held = { ...paintHeld(sp), ...(fold ? { fold: paintHeld(fold) } : {}), row: g.cells[0][1] };
  of.set(key, { sp, held });
  return held;
}
// What the figure carries, put on with the umbrella img, may lie over the fist:
// the hand then holds the shaft higher up, where it is seen (the figure's own
// hand has the load). Nothing changes when it is covered there too.
function gripClear(el, img) {
  const w = img.sfWorn, at = (n, k) => parseFloat(n.style[k]) || 0;
  if (!w || w.sp.row == null || !img.isConnected) return;
  const k = w.sp.from.k, over = [], put = (row) => { w.sp = heldUmbrella(el.sfBody, w.whole, w.x, w.y, row); img.src = w.sp.url; img.height = w.sp.h; };
  if (at(img, "left") !== w.x || at(img, "top") !== w.y) { w.x = at(img, "left"); w.y = at(img, "top"); put(null); } // the show moved it as it put it on
  for (let n = img.nextElementSibling; n; n = n.nextElementSibling) if (n !== el.fr && n.className !== "glow" && !["umbrella", "hand", "hold"].includes(n.dataset.look)) over.push([at(n, "left"), at(n, "top"), at(n, "width") || +n.width || 0, at(n, "height") || +n.height || 0]);
  const x = at(img, "left") + 9 * k, covered = (row) => { const y = at(img, "top") + (row + 2) * k; return over.some(([l, t, wd, h]) => x >= l && x <= l + wd && y >= t && y <= t + h); };
  if (!covered(w.sp.row)) return;
  const row = [19, 17, 15, 13, 11, 9, 7].find((q) => q < w.sp.row && !covered(q));
  if (row != null) put(row);
}
// Skin: a warm tone, from pale to dark brown.
const isSkin = (hex) => { const [r, g, b] = SF.hex2rgb(hex); const t = (g - b) / (r - b); return r > g && g > b && r - b > 24 && r > 70 && t > 0.2 && t < 0.7; };
// Where the hand goes: { skin, sleeve (colours), cells: [[col, row, "H" the
// fist | "J" the sleeve]] on the umbrella's grid, rows (of that grid: 17, or more
// for a hand lower than the shaft's end) }. from: { frames, pal } of
// the body; dx, dy: the umbrella's place on it, art px; fixed: the fist's row, when the hand is
// not to be looked for. Pure.
function umbrellaGrip({ frames, pal }, dx, dy, fixed = null) {
  const f = frames[0], S = 8 + dx, hex = (ch) => (pal && pal[ch]) || PAL[ch];
  const at = (c, r) => { const ch = f[r] && f[r][c]; return ch && ch !== "." && hex(ch) ? ch : null; };
  // the holder: what stands within a body's width of the shaft (an actor may be several people)
  const cells = [];
  for (let r = 0; r < f.length; r++) for (let c = Math.max(0, S - 10); c <= S + 10; c++) { const ch = at(c, r); if (ch) cells.push([c, r, ch]); }
  const top = cells.length ? cells[0][1] : 0, neck = top + Math.round((f.length - top) * 0.45), hip = top + Math.round((f.length - top) * 0.7);
  const most = (list) => { const n = new Map(); for (const [, , ch] of list) n.set(ch, (n.get(ch) || 0) + 1); return [...n].sort((a, b) => b[1] - a[1]).map(([ch]) => ch)[0]; };
  const head = cells.filter(([, r, ch]) => r < neck && isSkin(hex(ch))), low = new Set(cells.filter(([, r]) => r >= neck).map(([, , ch]) => ch));
  // the skin of its hands (the ends of the rows under the neck) before that of the
  // head, which may be a mask; an animal's is its own colour
  const ends = cells.filter(([c, r, ch]) => r >= neck && ch === "s" && isSkin(hex(ch)) && !(at(c - 3, r) && at(c + 3, r)));
  const skin = ends.length || head.some(([, , ch]) => ch === "s") ? "s" : most(head.filter(([, , ch]) => low.has(ch))) || most(head) || most(cells) || "s";
  const torso = cells.filter(([, r, ch]) => r >= neck && r < hip && ch !== skin), sleeve = most(torso) || skin;
  const mid = torso.length ? torso.reduce((n, [c]) => n + c, 0) / torso.length : S, to = mid <= S ? -1 : 1; // the way to the body
  // a hand of its own at the shaft, or up to five rows under its end, in every
  // step of the walk holds it there (the shaft is drawn down to it), or one at
  // the shaft's end in another frame (a pose made for the umbrella); else the
  // fist is two rows above the shaft's end, or lower, level with the shoulder
  const has = (g, r) => [-1, 0, 1].some((i) => g[r + dy] && g[r + dy][S + i] === skin), walk = frames.slice(0, 4), own = (r) => walk.every((g) => has(g, r)) || (r >= 13 && r <= 18 && frames.slice(4).some((g) => has(g, r)));
  const hands = Array.from({ length: 13 }, (_, i) => 9 + i).filter((r) => r + dy >= neck - 1 && own(r));
  const row = fixed != null ? fixed : hands.length ? hands.sort((a, b) => Math.abs(a - 13) - Math.abs(b - 13))[0] : Math.max(13, Math.min(21, neck - dy)), rows = Math.max(17, row + 3);
  const out = [[8, row, "H"], [8, row + 1, "H"], [8 - to, row, "H"], [8 - to, row + 1, "H"]], arm = [];
  for (let i = 0; i <= 7; i++) {
    const r = row + dy < neck ? Math.min(15, row + i) : row;
    if ((r + dy >= neck || fixed != null) && (at(S + to * i, r + dy) || at(S + to * i, r + 1 + dy))) return { skin: hex(skin), sleeve: hex(sleeve), rows, cells: [...out, ...arm] };
    if (i) arm.push([8 + to * i, r, "J"], [8 + to * i, r + 1, "J"]);
  }
  return { skin: hex(skin), sleeve: hex(sleeve), rows, cells: out }; // no body beside it: the hand alone
}

// Weather looks, the same for every character, in every weather (every
// family, band and time of day: docs/DECISIONS.md, "A deliberate look in
// every weather"). acc: umbrella (rain, storm) > snow on the head > shades (hot);
// hurry: storm and exceptional weather; glow: night and fog; slip: ice
// (freezing without snow); trail: snow and night; sweat: the hot band when
// it is dry (no shades on: a drop from the brow now and then); breath: the
// freezing band (a puff from the mouth, for a character that says where).
// Indoors (docs/DECISIONS.md, "Indoors"): o.indoor gives the look of a scene
// played only at things indoors (a table, a shelf, the hats by the door):
// nothing for the weather (no umbrella, no snow on the head, no shades, no
// hurry, no slip, no breath), the glow at night only (the room's lamp, not
// the fog's), sweat in the hot band whatever falls outside.
const UMB_FOLD_MS = 640, UMB_STEP = 0.22; // ms from open to put away; each frame's share of it
// The umbrella w goes (on) or comes back: a picture of it folding, or opening,
// at its place in the hand; w itself is seen again only once it is open.
// Told the other way before it is done, it turns round where it is.
function umbrellaFolds(w, on) {
  if (w.sfFold) return w.sfFold.forEach((a) => a.reverse());
  const { run, sp } = w.sfWorn, fold = sp.fold || sharedArt().umbrellaFold;
  const box = frameEl(fold, 0, parseFloat(w.style.left), parseFloat(w.style.top)), o = { duration: UMB_FOLD_MS, direction: on ? "normal" : "reverse", fill: "both" };
  box.style.translate = w.style.translate;
  w.after(box);
  const at = (f, offset) => ({ transform: `translateX(${-f * fold.w}px)`, offset, easing: "step-end" });
  const put = (opacity, y, offset) => ({ opacity, transform: `translateY(${y}px)`, offset });
  const veil = run.fx(w, [{ opacity: 0 }, { opacity: 0 }], { duration: UMB_FOLD_MS, fill: "both" });
  const turn = run.fx(box.querySelector("img"), [at(0, 0), at(1, UMB_STEP), at(2, 2 * UMB_STEP), at(2, 1)], o);
  const away = run.fx(box, [put(1, 0, 0), put(1, 0, 3 * UMB_STEP), put(0, 8, 1)], o);
  w.sfFold = [turn, away];
  const done = () => { box.remove(); veil.cancel(); w.sfFold = null; };
  away.finished.then(done, done);
}
// Snow on the head, shades, an umbrella without folding frames: a short fade.
function wearFades(w, on) {
  if (w.sfFade) return w.sfFade.reverse();
  const seen = (opacity) => ({ opacity, visibility: "visible" }), done = () => { w.sfFade = w.sfOut = null; };
  w.sfFade = w.sfWorn.run.fx(w, on ? [seen(1), seen(0)] : [seen(0), seen(1)], { duration: 300 });
  w.sfFade.finished.then(done, done);
}
const LOOKS = {
  of(ctx, o = {}) {
    const f = ctx.family, wet = f === "rain" || f === "storm";
    if (o.indoor) return { acc: null, hurry: false, glow: ctx.phase === "night", slip: false, trail: false, sweat: ctx.band === "hot", breath: false, indoor: true };
    return {
      acc: wet ? "umbrella" : f === "snow" ? "snow" : ctx.band === "hot" ? "shades" : null,
      hurry: f === "storm" || f === "exceptional",
      glow: ctx.phase === "night" || f === "fog",
      slip: ctx.band === "freezing" && f !== "snow",
      trail: f === "snow" || ctx.phase === "night",
      sweat: ctx.band === "hot" && !wet && f !== "snow",
      breath: ctx.band === "freezing",
    };
  },
  HURRY: 1.5,
  // Put the look on an actor (at most one accessory, only what it has). o:
  // umbrella [x, y] (its top-left; the shaft ends in the hand), strips {
  // snow, shades } (overlays on the body's frame grid), glow (size), brow
  // [dx, dy] (where sweat starts: px from the centre towards the way it
  // faces, from the top; default a little ahead of the centre, a fifth
  // down), sweat: false (the show has its own look for the heat), mouth
  // [dx, dy] (the same way: breath in the freezing band; none without it).
  dress(run, el, look, o = {}) {
    let acc = null;
    if (look.acc === "umbrella") { if (o.umbrella) { run.wear(el, sharedArt().umbrella, o.umbrella[0], o.umbrella[1], "umbrella"); acc = "umbrella"; } }
    else if (look.acc && o.strips && o.strips[look.acc]) { run.wear(el, o.strips[look.acc], null, null, look.acc); acc = look.acc; }
    const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
    if (look.glow && o.glow) run.glow(el, o.glow, w / 2, h / 2);
    if (look.sweat && acc !== "shades" && o.sweat !== false) follow(run, el, breather(run, o.brow || [Math.round(w / 6), Math.round(h / 5)], { every: 1400, fx: sweat }), 150);
    if (look.breath && o.mouth) follow(run, el, breather(run, o.mouth, { every: 1300 }), 150);
  },
  // A figure on a walk over the cards that stops at a thing indoors (sits
  // at the table, sets an egg on the shelf) steps in for the stop: inside(el)
  // puts what it wears for the weather away (the umbrella, snow on the head,
  // the shades) and stops its breath; inside(el, false) as it walks on takes
  // them out again. Its glow and sweat stay as they were outside. Nothing
  // pops: the umbrella folds shut in the hand and is put away, and comes out
  // furled and opens again; snow and shades fade. The mark and the
  // visibility change at once, so a scene reads the state it is in; what is
  // seen of the change is drawn over it.
  WEATHER_WEAR: ["umbrella", "snow", "shades"],
  inside(el, on = true) {
    if (!el || !el.dataset) return;
    if (on) el.dataset.sfIndoor = ""; else delete el.dataset.sfIndoor;
    for (const k of LOOKS.WEATHER_WEAR) LOOKS.stow(el, k, on);
  },
  // One thing worn for the weather put away (on) or taken out again. Out of
  // doors under a roof (eaves, a porch, a stall) only the umbrella goes:
  // stow(el, "umbrella"), the snow, the shades and the breath stay.
  stow(el, k, on = true) {
    const v = on ? "hidden" : "";
    for (const w of el.querySelectorAll(`[data-look="${k}"]`)) {
      if (w.style.visibility === v) continue;
      w.style.visibility = v;
      const own = w.sfWorn; // put on by run.wear, and seen (a show may have faded it out itself)
      if (own && shown(el) && (w.sfFold || w.sfFade || shown(w))) (k === "umbrella" && own.x != null && (own.sp.fold || own.sp === sharedArt().umbrella) ? umbrellaFolds : wearFades)(w, on);
    }
  },
  // beat() played with els stepped in (each inside, and out again after it;
  // not after a halt, false: they hop out as they were). The stops of
  // groupPass and bringerPass take indoor: true for the same. → its result
  async within(els, beat) {
    const list = els.filter(Boolean), out = () => list.forEach((el) => LOOKS.inside(el, false));
    list.forEach((el) => LOOKS.inside(el));
    let r;
    try { r = await beat(); } catch (e) { out(); throw e; }
    if (r !== false) out();
    return r;
  },
};

// The wind, a shared look (in the core: the shows, the embers' smoke and the
// wind family all read it): how hard it blows on ribbons, cloth, leaves and
// poles, read from the condition: 0 wet and limp (the rain family), 1 a
// breeze (any other weather), 2 windy (windy, windy-variant, in whatever
// family), 3 a storm (the storm family). Without a context: 1.
function windOf(ctx) {
  if (!ctx) return 1;
  if (ctx.family === "storm") return 3;
  if (ctx.condition === "windy" || ctx.condition === "windy-variant") return 2;
  if (ctx.family === "rain") return 0;
  return 1;
}
// A family of wild weather (a storm, the exceptional), for a show's plan.
const WILD = (f) => f === "storm" || f === "exceptional";
// The time of day as one of six cells: 0 the small hours (night before
// sunrise: ctx.rising), 1 dawn … 5 night (DAY_PHASES); 3 without a phase.
const cell = (ctx) => (ctx.phase === "night" && ctx.rising === true ? 0 : DAY_PHASES.indexOf(ctx.phase) + 1 || 3);
// How a figure answers the sky: "palm" (a hand out: rain, a storm, snow,
// the exceptional), else "nod"; o.warm: "warm" (hands rubbed) in the cold
// and freezing bands; o.grey: "shrug" under a grey sky (cloudy, fog).
const skyLook = (ctx, o = {}) => (["rain", "storm", "snow", "exceptional"].includes(ctx.family) ? "palm"
  : o.warm && (ctx.band === "freezing" || ctx.band === "cold") ? "warm" : o.grey && (ctx.family === "cloudy" || ctx.family === "fog") ? "shrug" : "nod");

// ---- the evening, the small hours, lamps lit (by the sun, never the clock)
// Small checks several helper families and shows share (a family may use
// only core names). The evening: dusk, or a night whose sun is not on its
// way up (rising false, or unknown, which counts as the evening): Christmas
// Eve's "from dusk". The small hours: a night whose sun is rising (after
// solar midnight, already the next day's date).
const evening = (ctx) => !!ctx && (ctx.phase === "dusk" || (ctx.phase === "night" && ctx.rising !== true));
const smallHours = (ctx) => !!ctx && ctx.phase === "night" && ctx.rising === true;
// Lamps lit (a tree's lights, a lantern on a decoration): dusk, night or
// fog. Its own name, not LOOKS.of(ctx).glow: a character's lantern glow is
// night and fog only, and lamps are lit from dusk; one rule for both would
// change either every character's look at dusk or every lamp's.
const lampsLit = (ctx) => !!ctx && (ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog");

// ---- picking cards (as DECOR.forPass gives them)
// Top rows first (tops within 8 px are one row), then left to right.
const byTop = (cards, ok = () => true) => cards.filter(ok).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
// At least minW wide, top in the upper `below` of the screen.
const upperCards = (cards, minW = 90, below = 0.85) => byTop(cards, (c) => c.width >= minW && c.top < innerHeight * below);
// The cards with a blank spot for `spot` above them first (#81), the rest
// after them, each part in the order given. spot: a decoration (its width
// and how far it reaches above its card, spotNeed) or { w, up }, or a
// function giving one (called only when a card is measured, so a pure
// layout may name its painted sprites' sizes); none, or a strip along a
// whole edge: the list as given. A card not measured (no ink, free or room)
// is blank.
function blankFirst(cards, spot) {
  if (typeof spot === "function") spot = cards.some((c) => Array.isArray(c.ink) || c.free != null || c.room != null) ? spot() : null;
  const need = spotNeed(spot);
  if (!need) return cards.slice();
  const blank = [], rest = [];
  for (const c of cards) (blankCost(c, need) ? rest : blank).push(c);
  return [...blank, ...rest];
}
// The chosen cards (a Set of elements) still measured, topped up to max:
// byTop, the cards with a blank spot above them for spot first (default:
// the decoration whose pick this is, DECOR.picking).
function keepChoice(cards, chosen, max, ok = () => true, spot = DECOR.picking) {
  const vis = cards.filter((c) => chosen.has(c.el));
  for (const c of blankFirst(byTop(cards), spot)) {
    if (vis.length >= max) break;
    if (!chosen.has(c.el) && ok(c)) { chosen.add(c.el); vis.push(c); }
  }
  return vis.slice(0, max);
}
// A decoration's pick: only the card whose element is el.
const onCardEl = (el) => (cards) => cards.filter((c) => c.el === el);
// The show's own (weather) card element, or null.
const ownCard = (run) => (run.owner && run.owner.shadowRoot && run.owner.shadowRoot.querySelector("ha-card")) || null;
// A card for a scene need px wide; o: avoid, own, room (px it stands above
// the card: cards with that much under the keep-clear line, card.room,
// first), tall, rnd, spot (the blank spot it needs above the card: a
// decoration or { w, up }; default need × room). Among those, the cards with
// a blank spot above them come first (#81): nothing drawn there, or, where
// what is drawn is not known, no card closer above than that (card.free).
function pickCard(cards, need, o = {}) {
  const avoid = o.avoid || [], own = o.own || null, rnd = o.rnd || Math.random;
  let ob = own && o.tall && cards.find((c) => c.el === own);
  if (own && o.tall && !ob && own.getBoundingClientRect) { const b = own.getBoundingClientRect(); ob = { top: b.top, height: b.height, l: b.left, r: b.right }; }
  const under = (c) => ob && c.top >= ob.top && c.top - (ob.top + (ob.height || 0)) < o.tall && c.l < ob.r && c.r > ob.l;
  const fit = byTop(cards, (c) => c.width >= need && !avoid.includes(c.el) && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75);
  const roomOf = (c) => (c.room != null ? c.room : c.top - KEEP.y);
  const best = fit.filter((c) => !under(c) && (!o.room || roomOf(c) >= o.room));
  let list = best.length ? best : fit;
  const spot = spotNeed(o.spot !== undefined ? o.spot : o.room ? { w: need, up: o.room } : null);
  if (spot) { const blank = list.filter((c) => !blankCost(c, spot)); if (blank.length) list = blank; }
  return list.length ? list[Math.floor(rnd() * Math.min(4, list.length))] : null;
}
// How far a picture w × h turned about its origin (o.origin [x, y], px;
// default its bottom centre) through the angles degs (degrees) reaches past
// its box, then moved o.dy px down: { t, l, r } for a decoration's reach
// (spec.reach) or an actor's (data-sf-reach: t).
function turnReach(w, h, degs, o = {}) {
  const [ox, oy] = o.origin || [w / 2, h], dy = o.dy || 0;
  let x0 = 0, x1 = w, y0 = 0;
  for (const deg of degs) {
    const r = (deg * Math.PI) / 180, cs = Math.cos(r), sn = Math.sin(r);
    for (const [x, y] of [[0, 0], [w, 0], [0, h], [w, h]]) {
      const X = ox + (x - ox) * cs - (y - oy) * sn, Y = oy + (x - ox) * sn + (y - oy) * cs + dy;
      x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y);
    }
  }
  return { t: Math.max(0, Math.ceil(-y0 - 1e-9)), l: Math.max(0, Math.ceil(-x0 - 1e-9)), r: Math.max(0, Math.ceil(x1 - w - 1e-9)) };
}
// A decoration's boxes (none once gone), its first box.
const boxesOf = (d) => (d && !d.dead ? [...d.boxes.values()] : []);
// A decoration's data[k] to v, redrawn only when it changes (none once it is gone).
const setDecor = (d, k, v) => { if (d && !d.dead && d.data[k] !== v) { d.data[k] = v; DECOR.redraw(d); } };
// Two pictures of one thing (nu on the page, old put just under it) that
// cross-fade, the one's opacity from 1 to 0 as the other's goes from 0 to 1:
// what is the same in both stays solid (one over the other, two half-clear
// pictures let the card show through), what is only in the old one fades out
// and what is only in the new one fades in. The two are added up
// ("plus-lighter") inside a box of their own (isolation), so nothing else is
// added to; a browser without that blending draws them over each other.
// → end(): the old one goes, the new one is drawn as usual again. It stays
// in the box: taking it out would start its CSS animations (a glow) again.
function blendPair(old, nu) {
  const w = document.createElement("div");
  w.className = "dp"; // not a thing of its own to run.clear and showRects
  w.style.isolation = "isolate";
  nu.before(w);
  w.append(old, nu);
  nu.style.mixBlendMode = "plus-lighter";
  return () => { old.remove(); nu.style.mixBlendMode = ""; w.style.isolation = ""; };
}
// A decoration's data[k] (k "f": its frame) to v by a cross-fade of ms
// (2000): its boxes as they are fade out as the boxes drawn anew fade in
// (data.k is v from the start), never a cut, and what both show stays solid
// all through (blendPair); at once while the decorations are not
// shown. A call while a fade runs waits for it. → Promise (false once the
// decoration or the run is gone in it; true with nothing to do).
function fadeFrame(run, d, v, ms = 2000, k = "f") {
  if (!d || d.dead) return Promise.resolve(true);
  if (d.fading) return d.fading.then(() => fadeFrame(run, d, v, ms, k));
  if (d.data[k] === v) return Promise.resolve(true);
  const old = new Map([...d.boxes].map(([c, b]) => [c, b.el])), fades = [], ends = [], o = { duration: ms, easing: "ease-in-out", fill: "forwards" };
  d.data[k] = v;
  DECOR.redraw(d);
  for (const [c, b] of DECOR.state === "shown" ? d.boxes : []) {
    const e = old.get(c);
    if (!e || e === b.el) continue;
    ends.push(blendPair(e, b.el));
    fades.push(run.fx(e, [{ opacity: 1 }, { opacity: 0 }], o).finished, run.fx(b.el, [{ opacity: 0 }, { opacity: 1 }], o).finished);
  }
  const done = () => { d.fading = null; ends.forEach((end) => end()); return !d.dead && !run.dead; };
  return (d.fading = Promise.all(fades).then(done, done));
}
// A decoration's grow (its box fades in over ms) and leave (it fades out over ms).
const fadeIn = (box, ms = 900) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-out" });
const fadeOut = (g, ms = 2000) => g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished;
// A decoration's grow that settles in place from its foot: it swells up
// from a smaller self at its bottom centre, squats a little and stands,
// never reaching above its box (a box lowered onto a stand-in card has its
// top on the keep-clear line, and a box in a blank spot reaches no higher
// than that spot). Use it instead of a drop from above (translateY(-n px)).
// o: el (one part of the box to settle instead of the whole box, from that
// part's own foot: a figure among others, the picture of a spot), hang
// (true: a thing hanging from its top, a coat on a line or a shelter under a
// card, unfolds from its top centre instead, never reaching above its box
// either), ms (500), delay (0), easing ("ease-out"). It squats without
// widening: a box slid flush against the text beside it never covers it
// (#114), not even for the squat (#124). The settling thing's own
// transform origin is put back once it has stood up. → the Animation.
const SETTLE_IN = [{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1,.92)", opacity: 1, offset: 0.7 }, { transform: "scale(1,1)", opacity: 1 }];
function settleIn(run, box, o = {}) {
  const el = o.el || box.el, was = el.style.transformOrigin || "";
  el.style.transformOrigin = o.hang ? "50% 0" : "50% 100%";
  const a = run.fx(el, SETTLE_IN, { duration: o.ms || 500, delay: o.delay || 0, easing: o.easing || "ease-out", fill: "backwards" }), back = () => { el.style.transformOrigin = was; };
  a.finished.then(back, back);
  return a;
}
const firstBox = (d) => boxesOf(d)[0] || null;

// Each footstep of a walk on card c (x0 → x1 in ms, one every step ms,
// facing d) until halted(): a dent in its snow cap (dent: false, none) and a
// tiny splash where it lands in a puddle.
function footsteps(run, c, x0, x1, ms, step, d, halted, dent = true) {
  if (!c || !((c.cap && dent) || c.puddles)) return;
  for (let t = step / 2; t < ms; t += step) run.later(t, () => {
    if (halted()) return;
    const x = x0 + ((x1 - x0) * t) / ms - d * 3;
    if (dent) CAPS.dent(c, x);
    PUDDLES.splash(run, c, x);
  });
}

// ---- pictures: whole pixels, pixelated (never soft)
const PIXEL_IMG = "position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated";
// Frame f as a box at (x, y) holding its window; o: cls, attrs, flip, foot,
// style, filter (a CSS filter on the frame as it is shown, after the window
// has cut it from the sheet: a halo or a shadow goes round the figure's
// outline and past the frame's edges instead of being cut at them).
function frameHtml(sp, f = 0, x = 0, y = 0, o = {}) {
  return `<div${o.cls ? ` class="${o.cls}"` : ""}${o.attrs ? ` ${o.attrs}` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;${o.foot ? "transform-origin:50% 100%;" : ""}${o.filter ? `filter:${o.filter};` : ""}${o.style || ""}">`
    + `<div style="position:absolute;inset:0;overflow:hidden;transform-origin:50% 100%${o.flip ? ";transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIXEL_IMG};transform:translateX(${-f * sp.w}px)"></div></div>`;
}
function frameEl(sp, f, x, y, o) {
  const t = document.createElement("template");
  t.innerHTML = frameHtml(sp, f, x, y, o);
  return t.content.firstChild;
}
// Show frame f in a frameHtml box.
function setFrame(el, sp, f) {
  const img = el && el.querySelector("img");
  if (img) img.style.transform = `translateX(${-f * sp.w}px)`;
}
// The whole sheet as an <img> at (x, y); o: cls, attrs, style.
const imgHtml = (sp, x = 0, y = 0, o = {}) => `<img alt=""${o.cls ? ` class="${o.cls}"` : ""}${o.attrs ? ` ${o.attrs}` : ""} src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIXEL_IMG};left:${Math.round(x)}px;top:${Math.round(y)}px;${o.style || ""}">`;
// A frame window pinned on an actor (data-look=look); on one that is seen it
// fades in, and out when it is removed (inHand). → the box.
function wearFrame(el, sp, x, y, look = "", f = 0) {
  el.fl.insertAdjacentHTML("beforeend", frameHtml(sp, f, x, y, { attrs: `data-look="${look}"` }));
  const box = el.fl.lastElementChild;
  return el.sfRun ? inHand(el.sfRun, box, el) : box;
}
// A glow centred at (x, y) (bg: another gradient).
const glowHtml = (size, x, y, bg) => `<div class="glow" style="width:${size}px;height:${size}px;left:${Math.round(x - size / 2)}px;top:${Math.round(y - size / 2)}px${bg ? `;background:${bg}` : ""}"></div>`;
// A glow that never pulses, for candle and fire light (docs/DECISIONS.md,
// "Rules for every show"): glowHtml held still. o: opacity (fixed), bg
// (another gradient), attrs (more attributes on it).
const steadyGlowHtml = (size, x, y, o = {}) => `<div class="glow"${o.attrs ? ` ${o.attrs}` : ""} style="width:${size}px;height:${size}px;left:${Math.round(x - size / 2)}px;top:${Math.round(y - size / 2)}px;animation:none${o.opacity != null ? `;opacity:${o.opacity}` : ""}${o.bg ? `;background:${o.bg}` : ""}"></div>`;
// A picture floating up from (x, y) (its bottom centre) and fading; o: dx,
// up (30), ms (1800), delay, cls, frame (0), op (1: its opacity at the
// fullest), hold (0.25 to 1: it stays at the fullest up to that part of its
// way; none), clear (held low enough that it never rises into the keep-clear
// zone: for a parent fixed at the stage's origin). In a decoration (its
// group, a box, or something nested in a box) it never shows over the
// keep-clear line: it starts with its top under the line and rises no
// higher than the line, so on a box lowered onto a stand-in card (its top
// on the line) it rises as far as the box's top allows, or only fades in
// and out where it is (#123). Where the parent's top is comes from the
// inline tops up to the decoration's group (decorTop).
function rise(run, parent, sp, x, y, o = {}) {
  let up = o.up || 30;
  const top0 = o.clear ? null : decorTop(parent);
  if (o.clear) y = Math.max(KEEP.y + sp.h + up + 4, y);
  else if (top0 != null) {
    y = Math.max(y, Math.ceil(KEEP.y - top0 + sp.h));
    up = Math.max(0, Math.min(up, Math.floor(top0 + y - sp.h - KEEP.y)));
  }
  const el = frameEl(sp, o.frame || 0, x - sp.w / 2, y - sp.h, { cls: o.cls });
  // on the stage, from below the floor (a strip low on the dashboard): it
  // comes from something fixed to the screen, on its bottom edge, and is
  // fixed too, or the safety net would lift it over the strip
  if (parent === run.stage && y > KEEP.floor + 2) el.dataset.sfFixed = "";
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0px,0px) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,${-Math.min(8, up)}px) scale(1)`, opacity: o.op != null ? o.op : 1, offset: 0.25 }, ...(o.hold ? [{ opacity: o.op != null ? o.op : 1, offset: o.hold }] : []), { transform: `translate(${dx}px,${-up}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}

// ---- following an actor
// Where an actor is now (its running transform): { x, y (feet), left, top,
// w, h, d }, or null off the stage (-999 before it is placed).
function actorAt(el) {
  const t = el && el.isConnected ? getComputedStyle(el).transform : "none";
  if (!t || t === "none") return null;
  const m = new DOMMatrixReadOnly(t), w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, left: m.m41, top: m.m42, w, h, d: el.fl && /scaleX\(-1\)/.test(el.fl.style.transform) ? -1 : 1 };
}
// A point on an actor (a, or where actorAt says it is) from p = [x, y] in
// its unmirrored box (viewport px).
const onActor = (a, p) => ({ x: a.x + (a.d > 0 ? 1 : -1) * (p[0] - a.w / 2), y: a.y - a.h + 2 + p[1] });
// A little up-and-down of an actor's body (a cast actor: its .sq layer) or
// an element: translate(ax) through ys px (e.g. [0, 2, 0]); o: ms, or the
// animation's options. → the Animation (none without one). nod: a nod, 2 px down and back.
const bob = (run, a, ys, o = 450, ax = "Y") => { const el = a && (a.el ? a.el.sq : a); return el ? run.fx(el, ys.map((v) => ({ transform: `translate${ax}(${v}px)` })), typeof o === "number" ? { duration: o } : o) : null; };
const nod = (run, a, ms = 450) => bob(run, a, [0, 2, 0], ms);
// Is el on the page and shown (opacity 0.5 or more, as it is now)?
const shown = (el) => !!el && el.isConnected && +getComputedStyle(el).opacity >= 0.5;
// The keyframes of a low arc from `from` to `to` ({ x, y }), lift px above
// the straight line at its middle, in n steps; at(x, y) → one keyframe.
const arcFrames = (from, to, lift, at, n = 8) => Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n;
  return at(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t - lift * 4 * t * (1 - t));
});
// The newest actor of that name on the run's stage (the one a cardPass just
// made: call it right after starting the pass), or null.
function actorNamed(run, name) {
  const all = run.stage.querySelectorAll(`[data-sf-actor="${name}"]`);
  return all[all.length - 1] || null;
}
// tick(actorAt(el), el) every `every` ms while el is on the stage and the
// window lives; it stops when el's pass is halted (hopping out; an actor
// fixed to the screen goes on). Resolves when it stops.
async function follow(run, el, tick, every = 100) {
  while (el && el.isConnected && !run.dead) {
    if (run.halted && !("sfFixed" in el.dataset)) return;
    const pos = actorAt(el);
    if (pos) tick(pos, el);
    if (!(await run.sleep(every))) return;
  }
}

// The hop-out keyframes ending a card-tied pass: a hop up while fading out
// from the opacity it has now (call after committing and cancelling the
// running animation), so an actor not yet shown never flashes.
function hopOut(el, op = +getComputedStyle(el).opacity) {
  const tr = el.style.transform;
  return [{ transform: tr, opacity: Math.min(1, op > 0 ? op : 0) }, { transform: `${tr} translateY(-24px)`, opacity: 0 }];
}

// How far the pictures an actor carries behind its body (in el.fl, facing
// right: C.wear at x, y, a frameEl box; glows not counted) stick out, px: it
// leaves the screen that much further, so none of them stays at the edge.
function trailing(el) {
  let n = 0;
  for (const e of (el && el.fl && el.fl.children) || []) if (e !== el.fr && e.className !== "glow" && e.offsetWidth > 0) n = Math.max(n, -e.offsetLeft);
  return n;
}

// A character's pass along the card tops (drop in, 3–4 legs, jump off); a
// scroll, resize or dialog ends it with a hop-out. Without two usable cards:
// a stroll along the bottom edge. → the direction it left in.
async function cardPass(run, o) {
  const vw = innerWidth, vh = innerHeight, sp = o.sprite, { w, h } = sp, look = o.look || {};
  const k = look.hurry ? LOOKS.HURRY : 1, F = { walk: 4, jump: 4, slip: 5, ...o.frames };
  const SPEED = (o.speed || 70) * k, CYCLE = (o.cycle || 480) / k; // px/s; ms per step cycle
  const side = o.side || 1;
  run.halted = false; // before dress: a follow() it starts sees this pass
  const el = run.actor(sp, o.name);
  if (o.dress) o.dress(el);
  const strips = el.querySelectorAll("img.st");
  const at = (x, y) => ({ transform: `translate(${Math.round(x - w / 2)}px,${Math.round(y - h + 2)}px)` });
  const arc = (x0, y0, x1, y1, lift) => arcFrames({ x: x0, y: y0 }, { x: x1, y: y1 }, lift, at);
  let walk = [], d = 1, x = 0, y = 0;
  // frame: -1 = walk cycle, else that frame
  const pose = (frame, dir) => {
    walk.forEach((a) => a.cancel());
    walk = [];
    el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    strips.forEach((img) => {
      if (frame < 0) walk.push(run.loop(img, w, CYCLE, F.walk));
      else img.style.transform = `translateX(${-frame * w}px)`;
    });
  };
  const squash = () => run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
  const land = (g) => { squash(); if (g.c.cap && o.puffs !== false) puff(run, x, y); };
  const jump = (x1, y1, lift) => {
    const dist = Math.hypot(x1 - x, y1 - y);
    pose(F.jump, Math.sign(x1 - x) || d);
    const p = run.move(el, arc(x, y, x1, y1, lift), Math.min(1400, 420 + dist * 0.7));
    x = x1; y = y1;
    return p;
  };
  // Walk to x1 on leg g: footprints in its cap, pick-ups on the way.
  const walkTo = (g, x1) => {
    pose(-1, d);
    const ms = (Math.abs(x1 - x) / SPEED) * 1000, x0 = x, step = CYCLE / 2;
    footsteps(run, g.c, x0, x1, ms, step, d, () => run.halted, o.footprints !== false);
    if (o.pickUp) for (const gf of run.gifts) {
      if (gf.card !== g.c.el || Math.abs(gf.top - g.c.top) > 2 || (gf.x - x0) * d < 0 || (x1 - gf.x) * d < 0) continue;
      run.later((Math.abs(gf.x - x0) / SPEED) * 1000, () => {
        if (run.halted || !run.gifts.has(gf)) return;
        run.fx(gf.el.sq, [{ transform: "scale(1)" }, { transform: "translateY(-10px) scale(1.4)" }], { duration: 200, fill: "forwards" });
        run.vanish(gf, 200);
      });
    }
    const p = run.move(el, [at(x, y), at(x1, y)], ms);
    x = x1;
    return p;
  };
  // Slip on ice: steps stop, arms out, slide on with a wobble, recover.
  const slip = async () => {
    pose(F.slip, d);
    run.fx(el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
    const ok = await run.move(el, [at(x, y), at(x + d * 38, y)], 650, "cubic-bezier(.2,.7,.3,1)");
    x += d * 38;
    return ok && run.sleep(200);
  };
  // Only platforms (DECOR.forPass: never stand-ins) with room for all of it
  // (a tall rig needs more) under the line.
  const need = h - 2 + headroom(el), cards = DECOR.forPass(run.owner).filter((c) => c.room >= need);
  const legs = cards.length >= 2 ? route(cards, Math.ceil(w / 2) + 6, vw, vh, side, Math.random, o.start) : null;
  run.tied = !!legs; // only the card pass ends on scroll; the bottom-edge walk ignores it
  el.dataset[legs ? "sfTied" : "sfFixed"] = "";
  const long = legs ? legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 ? i : -1)).filter((i) => i >= 0) : [];
  const slipLeg = look.slip && long.length ? long[Math.floor(Math.random() * long.length)] : -1; // once per pass
  try {
    let ok;
    if (legs) {
      ({ x0: x, y } = legs[0]);
      d = side;
      pose(F.jump, d);
      ok = await run.move(el, [at(x, -8), at(x, y)], Math.min(1000, 450 + y * 0.6), "cubic-bezier(.5,0,1,1)");
      if (ok) land(legs[0]);
      for (let i = 0; ok && !run.halted; ) {
        const g = legs[i];
        d = Math.sign(g.x1 - g.x0) || d;
        if (i === slipLeg) {
          ok = (await walkTo(g, x + (g.x1 - x) * 0.35)) && !run.halted && (await slip()) && !run.halted;
          if (ok) ok = await walkTo(g, g.x1);
        } else ok = await walkTo(g, g.x1);
        if (!ok || run.halted || ++i >= legs.length) break;
        ok = await jump(legs[i].x0, legs[i].y, 30 + Math.abs(legs[i].x0 - x) * 0.15);
        if (ok) land(legs[i]);
      }
      const off = w + trailing(el);
      if (ok && !run.halted) ok = await jump(d > 0 ? vw + off : -off, y + 100, 90);
    } else {
      // Fallback: the bottom edge, in vw/vh (scrolling changes nothing).
      d = side;
      pose(-1, d);
      const past = trailing(el), bottom = (t) => { const u = d > 0 ? t : 1 - t; return { transform: `translate(calc(${u * 100}vw + ${(u - 1) * w + d * t * past}px),calc(100vh - ${h}px))` }; };
      ok = await run.move(el, [bottom(0), bottom(1)], Math.min(16000, ((vw + 2 * w) / SPEED) * 1000));
    }
    if (run.halted && !run.dead) {
      pose(F.jump, d);
      await run.move(el, hopOut(el), 350, "ease-out");
    }
  } finally {
    walk.forEach((a) => a.cancel());
    run.tied = false;
    el.remove();
  }
  return d;
}

// ---- several characters on the cards at once
// cast(run, tied, o) → C, the stage manager of a scene with several actors,
// on cardPass's rules (a halt hops them all out at once); its calls resolve
// false once halted. o: speed, cycle, jump, stand, jumpMax, halt. See castPass.
function cast(run, tied, o = {}) {
  const live = new Set(), air = new Set(), JUMP = o.jump != null ? o.jump : 4, STAND = o.stand;
  const C = { run, halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight, tied };
  // a = { el, sp, w, h, x, y (feet), d, … }; ao: speed, cycle, n, jumpK, who, dress.
  C.actor = (sp, name, ao = {}) => {
    const el = run.actor(sp, name);
    el.dataset[tied ? "sfTied" : "sfFixed"] = "";
    const a = { el, sp, w: sp.w, h: sp.h, x: -999, y: -999, d: 1, walk: [], n: ao.n || 4, speed: ao.speed || o.speed || 70, cycle: ao.cycle || o.cycle || 480, jumpK: ao.jumpK || 1, who: ao.who, strips: [] };
    if (ao.dress) ao.dress(el, a);
    a.strips = el.querySelectorAll("img.st");
    C.actors.push(a);
    return a;
  };
  C.at = (a, x, y) => ({ transform: `translate(${Math.round(x - a.w / 2)}px,${Math.round(y - a.h + 2)}px)` });
  // Animate (transform/opacity); true when finished, false if halted or the window ended.
  C.move = (el, kf, ms, easing = "linear", delay = 0) => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const an = run.fx(el, kf, { duration: Math.max(1, ms), delay, easing, fill: "both" });
    live.add(an);
    an.finished.then(() => {
      live.delete(an);
      if (C.halted || run.dead) return res(false);
      const end = an.effect.getKeyframes().pop(); // as the run kept them clear of the zone
      for (const k of ["transform", "opacity"]) if (end[k] != null) el.style[k] = end[k];
      an.cancel();
      res(true);
    }, () => { live.delete(an); res(false); });
  });
  // A pause that a halt cuts short (the hopped-out actors go at once).
  C.wait = async (ms) => {
    const end = performance.now() + ms;
    for (;;) {
      if (C.halted || run.dead) return false;
      const left = end - performance.now();
      if (left <= 0) return true;
      if (!(await run.sleep(Math.min(left, 60)))) return false;
    }
  };
  // frame: -1 walk cycle, a frame, or { from, n, ms }; dir: the facing.
  // The walk cycle of an actor with a.still (a frame) is that frame held;
  // with a.carry (a frame), two frames from it at half the cycle (laden).
  C.pose = (a, frame, dir = a.d) => {
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    const f = frame !== -1 ? frame : a.still != null ? a.still : a.carry ? { from: a.carry, n: 2, ms: a.cycle / 2 } : { from: 0, n: a.n, ms: a.cycle };
    [...a.strips, ...(a.old ? [a.old.img] : [])].forEach((img) => {
      if (a.old && a.old.img === img && (typeof f === "object" ? f.from + f.n : f + 1) * a.w > img.width) return; // a frame the sheet going out has not: it keeps its own
      if (typeof f !== "object") { img.style.transform = `translateX(${-f * a.w}px)`; return; }
      const k = (i) => ({ transform: `translateX(${-i * a.w}px)` });
      img.style.transform = k(f.from).transform;
      a.walk.push(run.fx(img, [k(f.from), k(f.from + f.n)], { duration: f.ms, easing: `steps(${f.n})`, iterations: Infinity }));
    });
  };
  C.cycle = (a, from, n, ms, dir = a.d) => C.pose(a, n > 1 ? { from, n, ms } : from, dir);
  // Another sheet of the same size for the body (a hat comes off, a load is
  // set down). On a figure that is seen, the new one fades in over the old,
  // which then fades out from under it, so the body never turns see-through.
  C.swap = (a, sp) => {
    const img = a.strips[0];
    if (img.src === sp.url) return;
    if (a.old) a.old.done();
    if (![...a.el.fr.querySelectorAll("img.st")].some((i) => i !== img && i.src === sp.url) && inView(a.el) && !C.halted && !run.dead) {
      const old = img.cloneNode(true), ms = HAND_MS;
      old.style.transform = getComputedStyle(img).transform;
      old.classList.remove("st");
      delete old.dataset.look;
      old.dataset.sfLeaving = "";
      img.before(old);
      for (const w of img.getAnimations()) { const kf = w.effect.getKeyframes(); if (w.playState === "running" && kf[0].transform) { const o = run.fx(old, kf, w.effect.getTiming()); o.currentTime = w.currentTime; a.walk.push(o); } } // in step with the walk
      const on = run.fx(img, [{ opacity: 0 }, {}], { duration: ms }), off = run.fx(old, [{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], { duration: 2 * ms, fill: "forwards" });
      const done = () => { on.cancel(); off.cancel(); old.remove(); if (a.old && a.old.img === old) a.old = null; };
      a.old = { img: old, done };
      off.finished.then(done, done);
    }
    img.src = sp.url;
  };
  // Pin one more strip on the body mid-scene (an overlay on its frame grid,
  // data-look=name): it shows the body's frame now and steps with it from
  // the next pose. → the img.
  C.wear = (a, sp, name) => {
    const img = run.wear(a.el, sp, null, null, name);
    img.style.transform = a.strips[0] ? a.strips[0].style.transform : "";
    a.strips = a.el.querySelectorAll("img.st");
    return img;
  };
  C.place = (a, x, y, d = a.d) => { a.x = x; a.y = y; a.d = d; Object.assign(a.el.style, C.at(a, x, y)); };
  // Walk to x1 on leg g (footprints in its snow cap); a step too short to
  // see is put there at once, so a walk always ends at x1.
  C.walk = (a, g, x1, speed = a.speed) => {
    const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / speed) * 1000, step = a.cycle / 2;
    if (ms < 30 && STAND != null) { C.place(a, x1, a.y, d); C.pose(a, STAND, d); return Promise.resolve(!C.halted && !run.dead); }
    C.pose(a, -1, d);
    if (g) footsteps(run, g.c, x0, x1, ms, step, d, () => C.halted);
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms).then((ok) => { if (ok && STAND != null) C.pose(a, STAND, d); return ok; });
  };
  C.jump = (a, x1, y1, lift, frame = JUMP, ms) => {
    const x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
    C.pose(a, frame, Math.sign(x1 - x0) || a.d);
    const kf = arcFrames({ x: x0, y: y0 }, { x: x1, y: y1 }, lift, (x, y) => C.at(a, x, y));
    a.x = x1;
    a.y = y1;
    return C.move(a.el, kf, ms || Math.min(o.jumpMax || 1400, 420 + dist * 0.7) * a.jumpK);
  };
  // Thrown up from where it is, lift px, to (x1, y1): up to the top (o.at
  // its x; halfway) in o.up ms easing out, o.top() there (a pose, a pause;
  // false stops), down in o.down ms (o.up) easing in. → true when landed.
  C.lob = async (a, x1, y1, lift, o = {}) => {
    const x0 = a.x, y0 = a.y, xt = o.at != null ? o.at : (x0 + x1) / 2;
    if (!(await C.move(a.el, [C.at(a, x0, y0), C.at(a, xt, y0 - lift)], o.up, "ease-out")) || (o.top && !(await o.top()))) return false;
    a.x = x1;
    a.y = y1;
    return C.move(a.el, [C.at(a, xt, y0 - lift), C.at(a, x1, y1)], o.down != null ? o.down : o.up, "ease-in");
  };
  // A picture (frame f of sp) thrown on the stage along arcFrames from `from`
  // to `to` (its bottom centre; o.mid: its centre), lift px, in ms: o.wait ms
  // shown at `from` first (frame o.f0), o.spin degrees turned in flight,
  // o.attrs. It is solid from the start and fades out where it lands, unless
  // it goes into a hand there (inHand). Removed when it lands
  // (o.keep: left there) and on a halt.
  // → true (o.keep: the element) once landed, false if halted.
  C.toss = async (sp, f, from, to, lift, ms = 700, o = {}) => {
    const dy = o.mid ? sp.h / 2 : sp.h, at = (x, y) => ({ transform: `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - dy)}px)` });
    const el = frameEl(sp, o.f0 != null ? o.f0 : f, 0, 0, { attrs: o.attrs });
    let ok = false;
    Object.assign(el.style, at(from.x, from.y));
    run.stage.appendChild(el);
    inHand(run, el, null);
    air.add(el);
    try {
      if (o.wait && !(await C.wait(o.wait))) return false;
      setFrame(el, sp, f);
      if (o.spin) run.fx(el.firstChild, [{ transform: "rotate(0deg)" }, { transform: `rotate(${o.spin}deg)` }], { duration: ms });
      ok = await C.move(el, arcFrames(from, to, lift, at), ms);
      return ok && (o.keep ? el : true);
    } finally { if (!ok || !o.keep) { if (!ok) el.sfOut = true; el.remove(); air.delete(el); } }
  };
  // Hold poses for ms: [[a, frame or [f, g, …] stepped every `every` ms, dir]].
  C.hold = async (list, ms, every = 420) => {
    const t0 = performance.now();
    for (let k = 0; ; k++) {
      for (const [a, f, dir] of list) C.pose(a, Array.isArray(f) ? f[k % f.length] : f, dir != null ? dir : a.d);
      const left = ms - (performance.now() - t0);
      if (left <= 0) return true;
      if (!(await C.wait(Math.min(every, left)))) return false;
    }
  };
  C.land = (a, g) => {
    run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (g && g.c && g.c.cap) puff(run, a.x, a.y);
    if (STAND != null) C.pose(a, STAND);
  };
  // Drop in at x on leg g (from under the weather strip, fading in).
  C.drop = async (a, g, x, d) => {
    if (C.halted || run.dead) return false;
    C.place(a, x, g.y, d);
    C.pose(a, JUMP, d);
    const ok = await C.move(a.el, [C.at(a, x, -8), C.at(a, x, g.y)], Math.min(1000, 450 + g.y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok) C.land(a, g);
    return ok;
  };
  C.exit = (a, d = a.d) => {
    const off = a.w + trailing(a.el);
    return C.jump(a, d > 0 ? C.vw + off : -off, a.y + 100, 90);
  };
  // Without cards: walk along the bottom edge of the screen, in d, in ms.
  C.stroll = (a, d, ms) => {
    const at = (u, on = 0) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w) + on}px),calc(100vh - ${a.h}px))` });
    C.pose(a, -1, d);
    return C.move(a.el, [at(d > 0 ? 0 : 1), at(d > 0 ? 1 : 0, d * trailing(a.el))], ms);
  };
  // A halt: every move stops where it is (the scene's own, and whatever
  // else animates an actor itself: a path of the show's own), o.halt(C) (a
  // pose for the hop-out, things in the air removed), then every actor hops out.
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    const stop = (an) => { try { an.commitStyles(); } catch (e) { /* not rendered */ } an.cancel(); };
    for (const an of live) stop(an);
    live.clear();
    for (const a of C.actors) if (a.el.isConnected) a.el.getAnimations().forEach(stop);
    for (const el of air) { el.sfOut = true; el.remove(); }
    air.clear();
    if (o.halt) safely(() => o.halt(C));
    C.hops = Promise.all(C.actors.filter((a) => a.el.isConnected).map((a) => run.fx(a.el, hopOut(a.el), { duration: 350, easing: "ease-out", fill: "forwards" }).finished.catch(() => {})));
  };
  // A halt of the run (scroll, resize, dialog) halts the scene in the same
  // event (run.onHalt): the actors start hopping out at once, however busy
  // the page is. → a function that stops watching.
  C.watch = () => {
    const f = () => C.halt();
    if (run.halted) f();
    run.onHalt.add(f);
    return () => run.onHalt.delete(f);
  };
  return C;
}
// A scene's script stops (halted, the window over) by throwing STOP:
// $(p) throws it when p resolves false, else → what p gave (true, or a
// picture C.toss kept); safe(f) runs f()
// (or awaits a promise) and turns STOP into false, other errors go on.
const STOP = Object.freeze({ stop: true });
const $ = async (p) => { const v = await p; if (!v) throw STOP; return v; };
const safe = (f) => new Promise((ok) => ok(typeof f === "function" ? f() : f)).catch((e) => { if (e === STOP) return false; throw e; });
// A scene of several actors: script(C, legs, cards) on a route from o.side
// (o.cards, o.pad) or o.legs; legs null without cards; a STOP it throws
// ends it quietly. → true if it ended.
async function castPass(run, o, script) {
  const cards = o.cards || DECOR.forPass(run.owner);
  const legs = o.legs !== undefined ? o.legs : route(cards, o.pad || 26, innerWidth, innerHeight, o.side || 1);
  const C = cast(run, !!legs, o);
  run.halted = false;
  run.tied = !!legs;
  const unwatch = legs ? C.watch() : null;
  try {
    await safe(() => script(C, legs, cards));
  } finally {
    if (unwatch) unwatch();
    C.done = true;
    if (C.hops) await C.hops;
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
    run.tied = false;
  }
  return !C.halted && !run.dead;
}

// The path lowered as a whole just enough that a sprite h px tall (tilted,
// with o.w) passes FLY_GAP px under the strip, the visible part of its glow
// too (o.glow: { size, x, y }, as flyby takes it, its round box tilted with
// the sprite); high: the path as given. When
// the shows play above a lower strip, the path also keeps FLY_GAP +
// FLY_TRAIL px (room for a trail) above the strip, raised if needed. Where
// the path climbs or falls more than the band between the top bar and the
// strip holds, it is squashed upright into the band (same ends along u,
// heights scaled), and only where even the sprite does not fit the band
// does the strip win (docs/DECISIONS.md, "A weather card lower on the
// dashboard").
const FLY_GAP = 4, FLY_TRAIL = 20;
function clearPath(run, path, h, high = false, o = {}) {
  if (high || path.cleared != null) return path;
  const z = keepClear(run.owner), vh = innerHeight || 1, vw = innerWidth || 1, e = 0.01;
  const under = z.under != null && z.under < Infinity ? z.under : null;
  // the glow's round box tilts with the sprite: its bounding box is G (cos r
  // + |sin r|) tall, and its centre (o.glow.x, o.glow.y in the sprite's box)
  // swings round the sprite's centre
  const g = o.glow, G = g ? 2 * g.size * GLOW_R * GLOW_PULSE : 0, gy = g ? Math.abs((g.y != null ? g.y : h / 2) - h / 2) : 0, gx = g && g.x != null && o.w ? Math.abs(g.x - o.w / 2) : 0;
  const tilt = (t) => {
    if (!o.w) return 0;
    if (o.slope) return Math.atan(o.slope(t));
    const a = path(Math.max(0, t - e)), b = path(Math.min(1, t + e));
    return Math.atan(((b.yv - a.yv) * vh) / (((b.u - a.u) * vw * 100) || 1e-6)); // yv in vh (%), u a fraction of vw
  };
  let s = -Infinity, up = Infinity, hmax = 0, lo = Infinity, hi = -Infinity;
  for (let i = 0; i <= 48; i++) {
    const t = i / 48, r = tilt(t), cr = Math.abs(Math.cos(r)), sr = Math.abs(Math.sin(r)), yv = path(t).yv;
    const half = Math.max((h * cr + (o.w || 0) * sr) / 2, g ? gy * cr + gx * sr + (G * (cr + sr)) / 2 : 0);
    s = Math.max(s, ((z.y + FLY_GAP + half) / vh) * 100 - yv);
    if (under != null) up = Math.min(up, ((under - FLY_GAP - FLY_TRAIL - half) / vh) * 100 - yv);
    hmax = Math.max(hmax, half); lo = Math.min(lo, yv); hi = Math.max(hi, yv);
  }
  if (up < s) {
    // No room for both as it is: squash its heights into the band between
    // the top bar and the strip; if the sprite itself does not fit, keep
    // the strip clear.
    const top = ((z.y + FLY_GAP + hmax) / vh) * 100, bottom = ((under - FLY_GAP - FLY_TRAIL - hmax) / vh) * 100;
    if (bottom > top && hi > lo) {
      const k = Math.min(1, (bottom - top) / (hi - lo)), a = top - k * lo;
      return Object.assign((t) => { const q = path(t); return { ...q, yv: a + k * q.yv }; }, { cleared: a + k * lo - lo, squashed: k });
    }
    s = up;
  } else if (!(s > 0)) s = up < 0 ? up : 0;
  if (!s) return Object.assign((t) => path(t), { cleared: 0 });
  return Object.assign((t) => { const q = path(t); return { ...q, yv: q.yv + s }; }, { cleared: s });
}

// The default flyby path, a gentle arc: t → { u (0 off left … 1 off right), yv }.
const ARC = (d) => (t) => ({ u: d > 0 ? t : 1 - t, yv: 16 + 5 * (1 - t) - 4 * Math.sin(t * Math.PI) });
const ARC_SLOPE = (aspect) => (t) => ((-5 - 4 * Math.PI * Math.cos(t * Math.PI)) * aspect) / 100;

// A pass fixed to the screen along path (vw/vh, so scrolling changes
// nothing), tilted with it. → true if it flew the whole way.
async function flyby(run, o) {
  const sp = o.sprite, { w, h } = sp, d = o.dir || 1, el = run.actor(sp, o.name);
  el.dataset.sfFixed = "";
  if (d < 0) el.fl.style.transform = "scaleX(-1)";
  if (o.glow) run.glow(el.fl, o.glow.size, o.glow.x, o.glow.y != null ? o.glow.y : h / 2);
  const cycle = (o.frames || 1) > 1 ? run.loop(el.querySelector("img.st"), w, o.frameMs || 300, o.frames, o.frameFrom) : null;
  const aspect = innerHeight / innerWidth; // only for the tilt
  const path0 = o.path || ARC(d);
  const slope = o.slope || (o.path ? (t) => { const e = 0.01, a = path0(Math.max(0, t - e)), b = path0(Math.min(1, t + e)); return ((b.yv - a.yv) * aspect) / ((b.u - a.u) * 100 || 1e-6) * d; } : ARC_SLOPE(aspect));
  const path = clearPath(run, path0, h, o.high, { w, slope, glow: o.glow }); // under the weather strip (the shape, so the slope, kept)
  const kf = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8, { u, yv } = path(t);
    const deg = ((Math.atan(slope(t)) * 180) / Math.PI) * d;
    return { transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w)}px),calc(${yv.toFixed(2)}vh - ${h / 2}px)) rotate(${deg.toFixed(1)}deg)` };
  });
  const ms = o.ms || 2500 + Math.random() * 1000, t0 = performance.now();
  if (o.drop && run.calm()) dropOnCards(run, { ...o.drop, d, w, h, path, ms });
  let flying = true;
  const flight = run.move(el, kf, ms).then((ok) => { flying = false; return ok; });
  const rear = d > 0 ? (o.trail && o.trail.rear) || 6 : w - ((o.trail && o.trail.rear) || 6);
  while (o.trail && flying) {
    const t = (performance.now() - t0) / ms;
    if (t > 0.97) break;
    const { u, yv } = path(t), p = document.createElement("div");
    p.className = "pt";
    p.style.background = o.trail.colour || "#ffffff";
    run.stage.appendChild(p);
    const base = `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w + rear + (Math.random() - 0.5) * 6)}px),calc(${yv.toFixed(2)}vh + ${Math.round(h / 2 - 5 + (Math.random() - 0.5) * 6)}px))`;
    run.fx(p, [{ transform: `${base} translate(0,0) scale(1)`, opacity: 1 }, { transform: `${base} translate(${-d * (4 + Math.random() * 10)}px,${10 + Math.random() * 10}px) scale(.4)`, opacity: 0 }],
      { duration: 650 + Math.random() * 300, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    if (!(await run.sleep(55))) break;
  }
  const ok = await flight;
  if (cycle) cycle.cancel();
  el.remove(); // the window's overlay lives on: take the flyer out
  return ok;
}

// 1–3 things fall from a flyby onto card tops below its path, sit 8 s and
// fade (flyby fills o.d…ms); card-tied: a scroll fades them for good.
function dropOnCards(run, o) {
  const { d, w, h, path, ms } = o, vw = innerWidth, vh = innerHeight, gen = run.giftGen, n = o.n || 1 + Math.floor(Math.random() * 3);
  const cards = DECOR.forPass(run.owner), plan = [];
  const yAt = (t) => (path(t).yv * vh) / 100 + h / 2 - 6; // under the flyer, px
  const tAt = (X) => { const u = (X - w / 2 + w) / (vw + w); return d > 0 ? u : 1 - u; }; // flyer centre over X
  if (cards.length >= 2) {
    for (const c of cards.slice().sort(() => Math.random() - 0.5)) {
      if (plan.length >= n || c.r - c.l < 40) continue;
      const X = c.l + 14 + Math.random() * (c.r - c.l - 28), t = tAt(X);
      if (t > 0.06 && t < 0.94 && c.top > yAt(t) + 30 && !plan.some((p) => Math.abs(p.t - t) < 0.08)) plan.push({ t, X, c });
    }
  } else for (let i = 0; i < n; i++) { const t = 0.2 + Math.random() * 0.6, u = d > 0 ? t : 1 - t; plan.push({ t, X: u * vw + (u - 1) * w + w / 2, c: null }); }
  for (const { t, X, c } of plan) run.later(t * ms, () => {
    if (gen !== run.giftGen) return; // a scroll came first: positions are stale
    const sp = o.sprites[Math.floor(Math.random() * o.sprites.length)], el = run.actor(sp, o.name || "drop");
    el.dataset.sfTied = "";
    const y0 = yAt(t), land = c ? c.top - (c.cap ? 2 : 0) : vh + sp.h + 10;
    const at = (y) => ({ transform: `translate(${Math.round(X - sp.w / 2)}px,${Math.round(y - sp.h + 2)}px)` });
    const g = { el, card: c && c.el, x: X, top: c && c.top };
    run.gifts.add(g);
    run.fx(el, [at(y0), at(land)], { duration: 350 + Math.sqrt(Math.max(1, land - y0)) * 30, easing: "cubic-bezier(.55,0,1,.45)", fill: "forwards" }).finished.then(() => {
      if (!run.gifts.has(g)) return;
      if (!c) { run.gifts.delete(g); el.remove(); return; }
      run.fx(el.sq, [{ transform: "translateY(0) scale(1.2,.8)" }, { transform: "translateY(-7px) scale(.95,1.05)", offset: 0.4 }, { transform: "translateY(0) scale(1,1)" }], { duration: 380, easing: "ease-out" });
      if (c.cap) { puff(run, X, land); CAPS.dent(c, X); }
      run.later(8000, () => run.vanish(g, 400));
    }, () => {});
  });
}

// The toolkit as the tests and the self-test see it: the core's names here,
// and each helper family's names once its file is loaded (core/85-loader.js
// adds them). Show files get theirs from kit() and the helper files.
const TOOLKIT = { evening, smallHours, lampsLit, windOf, WILD, cell, skyLook, onCardEl, fadeFrame, bob, nod, line, eyesOf, shadesAt, pinOn, basilPot, CLAY_JUG, STOP, $, safe, byTop, upperCards, keepChoice, ownCard, pickCard, blankFirst, turnReach, spotNeed, blankCost, inkCost, quietX, boxesOf, firstBox, setDecor, fadeIn, fadeOut, settleIn, SETTLE_IN, frameHtml, frameEl, setFrame, imgHtml, wearFrame, glowHtml, steadyGlowHtml, rise, puff, breath, breather, LOOKS, heldUmbrella, umbrellaGrip, inHand, actorAt, onActor, shown, arcFrames, actorNamed, follow, cardPass, hopOut, cast, castPass, flyby, ARC, clearPath, dropOnCards, paint, lazyArt, fr, tint, snowdrops, blank, stamp, dots, mirror, padTo, grid, out, px, hl, pen, shadesOn, snowTop, PAL, UMBRELLA, UMBRELLA_FOLD, sharedArt, FIREFLY, FIREFLY_LAMP, FIREFLY_PAL };
