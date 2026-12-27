// ---------------------------------------------------------------- puddles after rain
// The weather's second client of DECOR, no show needed (docs/DECISIONS.md,
// "Puddles after rain"). A log per weather entity of change points
// { t, r (rain weight), k (drying rate) }, fed by the owner card's state
// updates and once per page load by the entity's last 4 hours of history
// (the card's one request to Home Assistant: never waited for or repeated).
const PUD = { WINDOW: 4 * 3600000, FILL: 12, GAP: 30 * 60000, TIMEOUT: 10000, H: 8, MAX_RIPPLES: 60, WIND: 8 };
const PUD_RAIN = { rainy: 1, "snowy-rainy": 1, pouring: 2, hail: 2, "lightning-rainy": 2 };
// Levels dried per hour: 1, more when warm, hot or windy (at most 3); 1 in fog and snow.
function pudRate(sc) {
  const s = sc || {}, fam = SF.FAMILY[s.condition];
  if (fam === "fog" || fam === "snow") return 1;
  const k = (s.band === "hot" ? 2 : s.band === "warm" ? 1.5 : 1) * (s.condition === "windy" || s.condition === "windy-variant" || s.windMs >= PUD.WIND ? 1.5 : 1);
  return Math.min(3, k);
}
// The log up to now → { w (0–4), level, last (end of the last rain) }.
function pudReplay(points, now) {
  let w = 0, last = -Infinity;
  points.forEach((p, i) => {
    const end = Math.min(now, i + 1 < points.length ? points[i + 1].t : now), h = Math.max(0, end - p.t) / 3600000;
    if (p.r) { w = Math.min(4, w + PUD.FILL * p.r * h); last = end; } else w = Math.max(0, w - p.k * h);
  });
  const tail = points[points.length - 1];
  if (tail && tail.r) w = Math.max(w, 0.01); // rain that started this instant shows
  if (now - last >= PUD.WINDOW) w = 0; // nothing once the last rain is 4 hours old
  return { w, level: Math.max(0, Math.ceil(w - 1e-9)), last };
}
// A history list ([{ s, lu, lc? }], seconds) → points from start until `until` (ms); never throws.
function pudFromHistory(list, start, until, k) {
  if (!Array.isArray(list)) return [];
  const pts = [], out = [];
  for (const e of list) {
    const s = e && typeof e === "object" ? Number(e.lc != null ? e.lc : e.lu) : NaN;
    if (typeof (e && e.s) !== "string" || !Number.isFinite(s)) continue;
    const t = Math.min(until, Math.max(start, s * 1000));
    if (t < until) pts.push({ t, r: PUD_RAIN[e.s] || 0, k });
  }
  pts.sort((a, b) => a.t - b.t);
  for (const p of pts) {
    if (out.length && out[out.length - 1].t === p.t) out.pop(); // the later state at the same moment
    if (!out.length || out[out.length - 1].r !== p.r) out.push(p);
  }
  return out;
}
// A log as of now: time since the last update beyond PUD.GAP counts as dry.
function pudSeen(L, now) {
  const P = L.points, z = P[P.length - 1];
  return z && L.seen != null && now - L.seen > PUD.GAP ? [...P, { t: L.seen, r: 0, k: z.k }] : P;
}
const pudW = (stage) => PUD_FRAMES.water[stage][0].length * 2;
// A card's puddles: 1–3 slots inside the corners (12 px), one always taken,
// others at 45 %; rank 3/2/1 at 30/40/30 %, smaller in narrow slots.
// → [{ at (centre, px from the box's left), rank, slot }]
function pudLayout(width, seed) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const W = Math.max(0, width - 24), n = Math.min(3, Math.max(1, Math.floor(W / 110))), S = W / n, sure = Math.floor(rnd() * n), out = [];
  for (let i = 0; i < n; i++) {
    const a = rnd(), b = rnd(), c = rnd();
    if (i !== sure && a >= 0.45) continue;
    const rank = S < 50 ? 1 : Math.min(S < 70 ? 2 : 3, b < 0.3 ? 3 : b < 0.7 ? 2 : 1), w = pudW(rank);
    out.push({ at: Math.round(Math.min((i + 1) * S - w / 2, Math.max(i * S + w / 2, i * S + S * (0.25 + 0.5 * c)))), rank, slot: i });
  }
  return out;
}
// A puddle's stage at a level: 3 large … 0 damp mark, -1 none.
const pudStage = (rank, level) => Math.max(-1, rank - (4 - level));
// A forced level (preview `puddles`): true 4, false 0, a number clamped; else null.
function pudForced(v) {
  const n = v === true ? 4 : v === false ? 0 : v == null || v === "" ? NaN : Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(4, Math.max(0, n)) : null;
}
// Each card element's own layout seed (memory only).
const PUD_SEEDS = new WeakMap();
let pudSeq = 0;
function pudSeed(el) {
  if (!PUD_SEEDS.has(el)) PUD_SEEDS.set(el, (Math.imul(++pudSeq, 2654435761) ^ 0x5bd1e995) >>> 0);
  return PUD_SEEDS.get(el);
}
const pudHit = (a0, a1, b0, b1) => Math.min(a1, b1) - Math.max(a0, b0) >= 2;
// Are the puddles on for card o? `puddles: true` written, or `puddles` not
// false and the sky on (skyOn: with the sky off they go with it unless
// `puddles: true` brings them back; docs/DECISIONS.md, "Shows without the
// sky"). The one check the draw, the history request and ctx.wet use.
function puddlesOn(o) {
  const p = o && o._config ? o._config.puddles : undefined;
  return p === true || (p !== false && skyOn(o));
}

const PUDDLES = {
  deco: null,
  asked: 0, // when the history request was sent (0: not yet)
  logs: new Map(), // entity → { points, seen (last update) }; the last two entities
  ripples: 0,
  cur: null, // the state the current draw uses
  log(id) {
    let L = this.logs.get(id);
    if (!L) this.logs.set(id, (L = { points: [], seen: null }));
    for (const k of this.logs.keys()) if (this.logs.size > 2 && k !== id) this.logs.delete(k);
    return L;
  },
  // The owner card's real weather into its entity's log (also in a hidden tab).
  note(c, now = Date.now()) {
    const id = c._entity, st = c === SHOW.owner() && c._hass && c._hass.states && id && c._hass.states[id];
    if (!st) return;
    const L = this.log(id), P = L.points, r = PUD_RAIN[st.state] || 0, k = pudRate({ ...c._sc, condition: st.state });
    let z = P[P.length - 1];
    if (z && L.seen != null && now - L.seen > PUD.GAP) P.push((z = { t: L.seen, r: 0, k: z.k })); // unseen: dry
    if (!z || r !== z.r || k !== z.k) P.push({ t: now, r, k });
    L.seen = now;
    while (P.length > 1 && P[1].t < now - PUD.WINDOW) P.shift();
  },
  // The one history request (docs/DECISIONS.md, "the host stays idle").
  // Never with reduced motion on the device, also while the editor's
  // preview forces motion (SHOW.deviceReduced).
  ask(o, now = Date.now()) {
    if (this.asked || !puddlesOn(o) || SHOW.deviceReduced()) return;
    const h = o._hass, id = o._entity, ws = h && h.callWS;
    if (typeof ws !== "function" || !id || !h.states || !h.states[id]) return;
    this.asked = now;
    let late = false, p;
    try {
      p = Promise.resolve(ws.call(h, { type: "history/history_during_period", start_time: new Date(now - PUD.WINDOW).toISOString(), entity_ids: [id], include_start_time_state: true, significant_changes_only: true, minimal_response: true, no_attributes: true }));
    } catch (e) { return; }
    const timer = setTimeout(() => { late = true; }, PUD.TIMEOUT);
    p.then((res) => { clearTimeout(timer); if (!late) { this.take(res, id); DECOR.sync(); } }, () => clearTimeout(timer)).catch(() => {});
  },
  // The answer is the truth up to the moment it was asked for; the live log goes on from there.
  take(res, id) {
    const a = this.asked, o = SHOW.owner();
    const hist = pudFromHistory(res && typeof res === "object" ? res[id] : null, a - PUD.WINDOW, a, pudRate(o && o._sc));
    if (!hist.length) return;
    const L = this.log(id);
    L.points = [...hist, ...L.points.filter((p) => p.t >= a)];
    L.seen = Math.max(L.seen || 0, a);
  },
  // What to draw for the owner → { level, rain (weight), ice, pal, fog, key }.
  state(o, now = Date.now()) {
    const ov = o._overrides() || {}, sc = o._sc || {}, rain = PUD_RAIN[sc.condition] || 0, f = pudForced(ov.puddles), L = this.logs.get(o._entity);
    const level = f != null ? f : ov.condition ? (rain ? 4 : 0) : L ? pudReplay(pudSeen(L, now), now).level : 0;
    const ice = sc.band === "freezing", pal = sc.phase === "night" ? "night" : sc.phase === "dawn" || sc.phase === "dusk" ? "low" : "day", fog = SF.FAMILY[sc.condition] === "fog";
    return { level, rain, ice, pal, fog, key: [level, rain, ice, pal, fog].join() };
  },
  wanted(o, st = this.state(o)) {
    return puddlesOn(o) && st.level > 0;
  },
  // Another decoration's box over this spot of the card top.
  covered(el, x0, x1, y0, y1) {
    return DECOR.list.some((d) => { const b = !d.under && !d.dead && d.boxes.get(el); return b && pudHit(x0, x1, b.x, b.x + b.w) && pudHit(y0, y1, b.y, b.y + b.h); });
  },
  spec() {
    return {
      id: "rain-puddles", zone: "top", inset: 12, sink: PUD.H, h: PUD.H, all: true, weather: true, under: true,
      pick(cards, d) {
        const st = (PUDDLES.cur = PUDDLES.state(DECOR.owner)), s = DECOR.clear && DECOR.clear.strip;
        PUDDLES.ripples = 0;
        d.key = st.key;
        for (const c of DECOR.all) delete c.puddles;
        // room under the line, and never on the strip (a strip lower down, cards right under it)
        return cards.filter((c) => c.room >= PUD.H && !(s && c.top < s.bottom + KEEP_GAP && c.top + PUD.H > s.top && c.left + 12 < s.right && c.left + c.width - 12 > s.left));
      },
      draw(box) {
        const c = box.card, st = PUDDLES.cur, sp = pudArt[st.pal](), set = st.ice ? "i" : "w", list = [], wet = [];
        let s = pudSeed(c.el) ^ 0x2545f491, html = "";
        const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
        for (const { at, rank } of pudLayout(c.width, pudSeed(c.el))) {
          const stage = pudStage(rank, st.level);
          if (stage < 0) continue;
          const a = sp[set + stage], x = Math.round(at - a.w / 2), X0 = box.x + x;
          if (PUDDLES.covered(c.el, X0, X0 + a.w, box.y - 6, box.y + PUD.H)) continue; // also by what stands on the edge above it
          html += imgHtml(a, x, 0, { cls: "pd", attrs: `data-stage="${stage}"${st.ice ? " data-ice" : ""}` });
          if (!st.ice && stage) wet.push({ x0: X0, x1: X0 + a.w }); // a footstep splashes here
          // drops on large and medium puddles while it rains (not on ice)
          if (st.rain && !st.ice && stage >= 2) for (const rx of stage === 3 ? [4, 12] : [4]) {
            if (PUDDLES.ripples >= PUD.MAX_RIPPLES) break;
            PUDDLES.ripples++;
            html += frameHtml(sp.ripple, 7, x + rx * 2, 0, { cls: "rp" });
            list.push({ ms: (1600 + rnd() * 1600) * (st.rain > 1 ? 0.6 : 1), phase: rnd() });
          }
        }
        if (wet.length) c.puddles = wet;
        box.el.innerHTML = html;
        box.el.style.opacity = st.fog ? "0.8" : "";
        box.el.querySelectorAll(".rp img").forEach((img, i) => {
          const { ms, phase } = list[i];
          img.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-8 * sp.ripple.w}px)` }], { duration: ms, delay: -phase * ms, easing: "steps(8)", iterations: Infinity });
        });
      },
      grow(box) {
        box.el.animate([{ opacity: 0, offset: 0 }], { duration: 1200, delay: Math.min(1500, box.i * 60), easing: "ease-out", fill: "backwards" });
      },
      gone() { for (const c of DECOR.all) delete c.puddles; },
    };
  },
  // A footstep at x on card c: a tiny splash in a liquid puddle.
  splash(run, c, x) {
    const d = this.deco;
    if (c.puddles && d && !d.dead && this.cur && DECOR.state === "shown" && c.puddles.some((q) => x >= q.x0 && x <= q.x1)) puff(run, x, c.top, { n: 3, spread: 8, colour: PUD_PAL[this.cur.pal].p, ms: 380 });
  },
};
