// ---------------------------------------------------------------- puddles after rain
// The weather's second client of DECOR (after the snow caps): small puddles
// on the card tops when it rained in the last 4 hours, drying as that rain
// gets older (docs/DECISIONS.md, "Puddles after rain"). Not a show: no show
// needs to be due. PUDDLES keeps a wet log of change points { t, r, k } (r:
// the rain's weight, k: the drying rate from t on), fed by the card's own
// state updates and, once per page load, by the weather entity's history of
// the 4 hours before the page loaded: the card's one request to Home
// Assistant (never waited for, never repeated; a slow, failed or odd answer
// only means no rain known from before). Nothing is stored.
const PUD = { WINDOW: 4 * 3600000, FILL: 12, GAP: 15 * 60000, TIMEOUT: 10000, H: 8, MAX_RIPPLES: 60, WIND: 8 };
// What counts as rain, and how fast it fills (dry lightning, snow, fog: no).
const PUD_RAIN = { rainy: 1, "snowy-rainy": 1, pouring: 2, hail: 2, "lightning-rainy": 2 };
// The drying rate (levels per hour) in a scene { condition, band, windMs }:
// 1, faster when warm, hot or windy (at most 3), never slower than 1.
function pudRate(sc) {
  const s = sc || {}, fam = SF.FAMILY[s.condition];
  if (fam === "fog" || fam === "snow") return 1;
  let k = s.band === "hot" ? 2 : s.band === "warm" ? 1.5 : 1;
  if (s.condition === "windy" || s.condition === "windy-variant" || s.windMs >= PUD.WIND) k *= 1.5;
  return Math.min(3, Math.max(1, k));
}
// The log replayed up to now → { w (0–4), level (0–4), last (when the last rain ended) }.
function pudReplay(points, now) {
  let w = 0, last = -Infinity;
  points.forEach((p, i) => {
    const end = Math.min(now, i + 1 < points.length ? points[i + 1].t : now), h = Math.max(0, end - p.t) / 3600000;
    if (p.r) { w = Math.min(4, w + PUD.FILL * p.r * h); last = end; } else w = Math.max(0, w - p.k * h);
  });
  const tail = points[points.length - 1];
  if (tail && tail.r) w = Math.max(w, 0.01); // rain that started this instant already shows
  if (now - last >= PUD.WINDOW) w = 0; // the decided rule: nothing once the last rain is 4 hours old
  return { w, level: Math.max(0, Math.ceil(w - 1e-9)), last };
}
// A history answer's list for the entity ([{ s, lu, lc? }], times in s) →
// change points from start until `until` (ms), drying rate k. Anything it
// cannot read is left out; never throws.
function pudFromHistory(list, start, until, k) {
  if (!Array.isArray(list)) return [];
  const pts = [];
  for (const e of list) {
    const s = e && typeof e === "object" ? Number(e.lc != null ? e.lc : e.lu) : NaN;
    if (typeof (e && e.s) !== "string" || !Number.isFinite(s)) continue;
    const t = Math.min(until, Math.max(start, s * 1000));
    if (t < until) pts.push({ t, r: PUD_RAIN[e.s] || 0, k });
  }
  pts.sort((a, b) => a.t - b.t);
  const out = [];
  for (const p of pts) {
    if (out.length && out[out.length - 1].t === p.t) out.pop(); // the later state at the same moment
    if (!out.length || out[out.length - 1].r !== p.r) out.push(p);
  }
  return out;
}
// A puddle's width on screen by stage (0 damp mark … 3 large).
const pudW = (stage) => PUD_FRAMES.water[stage][0].length * 2;
// Where a card's puddles lie: the top edge inside the corners (12 px each
// side) in one to three slots, one always taken, the others at 45 %; a rank
// each (3 large 30 %, 2 medium 40 %, 1 small 30 %; a narrow slot holds only
// smaller ones). → [{ at (centre, px from the box's left), rank }]
function pudLayout(width, seed) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const W = Math.max(0, width - 24), n = Math.min(3, Math.max(1, Math.floor(W / 110))), S = W / n, sure = Math.floor(rnd() * n), out = [];
  for (let i = 0; i < n; i++) {
    const a = rnd(), b = rnd(), c = rnd();
    if (i !== sure && a >= 0.45) continue;
    let rank = b < 0.3 ? 3 : b < 0.7 ? 2 : 1;
    rank = S < 50 ? 1 : S < 70 ? Math.min(rank, 2) : rank;
    const w = pudW(rank);
    out.push({ at: Math.round(Math.min((i + 1) * S - w / 2, Math.max(i * S + w / 2, i * S + S * (0.25 + 0.5 * c)))), rank });
  }
  return out;
}
// What a puddle of this rank shows at this level: its stage, or -1 (none).
const pudStage = (rank, level) => Math.max(-1, rank - (4 - level));
// A forced level (preview `puddles`): true 4, false 0, a number clamped; else null.
function pudForced(v) {
  if (v === true) return 4;
  if (v === false) return 0;
  const n = typeof v === "number" || (typeof v === "string" && v.trim() !== "") ? Math.round(Number(v)) : NaN;
  return Number.isFinite(n) ? Math.min(4, Math.max(0, n)) : null;
}
// Each card element's own seed (in memory only): the layout stays with the
// card through scrolls, resizes and level changes.
const PUD_SEEDS = new WeakMap();
let pudSeq = 0;
function pudSeed(el) {
  if (!PUD_SEEDS.has(el)) PUD_SEEDS.set(el, (Math.imul(++pudSeq, 2654435761) ^ 0x5bd1e995) >>> 0);
  return PUD_SEEDS.get(el);
}

const PUDDLES = {
  deco: null,
  asked: false, // the one history request of this page load is sent
  points: [],
  seen: null, // when note() last ran
  entity: null, // whose log it is
  ripples: 0, // drawn in this pass (at most PUD.MAX_RIPPLES)
  cur: null, // the state the current pass draws
  _st: null,
  // Every state update of the owner card (also in a hidden tab): the real
  // state of its weather entity into the log. Unobserved time (no update for
  // PUD.GAP) counts as dry.
  note(c, now = Date.now()) {
    if (c !== SHOW.owner() || !c._hass || !c._hass.states) return;
    const id = c._entity, st = id && c._hass.states[id];
    if (!st) return;
    if (id !== this.entity) Object.assign(this, { entity: id, points: [], seen: null, _st: null });
    const P = this.points, r = PUD_RAIN[st.state] || 0, k = pudRate({ ...c._sc, condition: st.state });
    let L = P[P.length - 1], push = !L;
    if (L && this.seen != null && now - this.seen > PUD.GAP) { P.push((L = { t: this.seen, r: 0, k: L.k })); push = true; }
    if (push || r !== L.r || k !== L.k) { P.push({ t: now, r, k }); this._st = null; }
    this.seen = now;
    while (P.length > 1 && P[1].t < now - PUD.WINDOW) P.shift();
  },
  // The one history request (once per page load, when the owner draws and
  // the card may ask; docs/DECISIONS.md, "the host stays idle").
  ask(o, now = Date.now()) {
    if (this.asked || !o || !o._config || o._config.puddles === false) return;
    const h = o._hass, id = o._entity, ws = h && h.callWS;
    if (typeof ws !== "function" || !id || !h.states || !h.states[id]) return;
    this.asked = true;
    const start = now - PUD.WINDOW;
    let late = false, p;
    try {
      p = Promise.resolve(ws.call(h, { type: "history/history_during_period", start_time: new Date(start).toISOString(), entity_ids: [id], include_start_time_state: true, significant_changes_only: true, minimal_response: true, no_attributes: true }));
    } catch (e) { return; }
    const timer = setTimeout(() => { late = true; }, PUD.TIMEOUT);
    p.then((res) => {
      clearTimeout(timer);
      if (late || (this.entity && this.entity !== id)) return;
      this.take(res, start, id);
      DECOR.sync();
    }, () => clearTimeout(timer)).catch(() => {});
  },
  // The answer's points go in front of the live log (they end where it begins).
  take(res, start, id, now = Date.now()) {
    const list = res && typeof res === "object" ? res[id] : null, o = SHOW.owner();
    const until = this.points.length ? this.points[0].t : now;
    const hist = pudFromHistory(list, start, until, pudRate(o && o._sc));
    if (!hist.length) return;
    this.entity = id;
    this.points = [...hist, ...this.points];
    this._st = null;
  },
  // What to draw for the owner → { level, rain (its weight), ice, pal, fog, key }.
  state(o, now = Date.now()) {
    const s = this._st;
    if (s && s.o === o && s.sc === o._sc && now - s.at < 1000 && now >= s.at) return s.v;
    const ov = (o._overrides && o._overrides()) || {}, sc = o._sc || {}, wet = PUD_RAIN[sc.condition] || 0, forced = pudForced(ov.puddles);
    const level = forced != null ? forced : ov.condition ? (wet ? 4 : 0) : o._entity === this.entity ? pudReplay(this.points, now).level : 0;
    const ice = sc.band === "freezing", pal = sc.phase === "night" ? "night" : sc.phase === "dawn" || sc.phase === "dusk" ? "low" : "day", fog = SF.FAMILY[sc.condition] === "fog";
    const v = { level, rain: wet, ice, pal, fog, key: [level, wet, ice, pal, fog].join("|") };
    this._st = { o, sc: o._sc, at: now, v };
    return v;
  },
  wanted(o) {
    return !!o && !!o._config && o._config.puddles !== false && this.state(o).level > 0;
  },
  // Another decoration's box over this spot of the card top (2 px or more each way).
  covered(el, x0, x1, y0, y1) {
    for (const d of DECOR.list) {
      const b = !d.under && !d.dead && d.boxes.get(el);
      if (b && Math.min(x1, b.x + b.w) - Math.max(x0, b.x) >= 2 && Math.min(y1, b.y + b.h) - Math.max(y0, b.y) >= 2) return true;
    }
    return false;
  },
  spec() {
    return {
      id: "rain-puddles", zone: "top", inset: 12, sink: 2, h: PUD.H, all: true, weather: true, under: true,
      pick(cards, d) {
        PUDDLES.ripples = 0;
        const st = (PUDDLES.cur = PUDDLES.state(DECOR.owner));
        d.key = st.key;
        for (const c of DECOR.all) delete c.puddles;
        return cards.filter((c) => c.room >= PUD.H);
      },
      draw(box) {
        const c = box.card, st = PUDDLES.cur, sp = pudArt[st.pal](), set = st.ice ? "i" : "w", list = [];
        let s = pudSeed(c.el) ^ 0x2545f491, html = "";
        const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
        c.puddles = [];
        for (const { at, rank } of pudLayout(c.width, pudSeed(c.el))) {
          const stage = pudStage(rank, st.level);
          if (stage < 0) continue;
          const a = sp[set + stage], x = Math.round(at - a.w / 2), y = PUD.H - a.h, X0 = box.x + x;
          if (PUDDLES.covered(c.el, X0, X0 + a.w, box.y, box.y + PUD.H)) continue;
          html += imgHtml(a, x, y, { cls: "pd", attrs: `data-stage="${stage}"${st.ice ? " data-ice" : ""}` });
          c.puddles.push({ x0: X0, x1: X0 + a.w, stage, ice: st.ice });
          // drops on large and medium puddles while it rains (not on ice)
          if (st.rain && !st.ice && stage >= 2) for (const rx of stage === 3 ? [4, 12] : [4]) {
            if (PUDDLES.ripples >= PUD.MAX_RIPPLES) break;
            PUDDLES.ripples++;
            html += frameHtml(sp.ripple, 7, x + rx * 2, y - 2, { cls: "rp" });
            list.push({ ms: (1600 + rnd() * 1600) * (st.rain > 1 ? 0.6 : 1), phase: rnd() });
          }
        }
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
  // A footstep at x (viewport px) on card c: a tiny splash in a liquid puddle.
  splash(run, c, x) {
    const d = this.deco, st = this.cur;
    if (!c.puddles || !d || d.dead || !st || DECOR.state !== "shown") return;
    if (c.puddles.some((q) => !q.ice && q.stage >= 1 && x >= q.x0 && x <= q.x1)) puff(run, x, c.top, { n: 3, spread: 8, colour: PUD_PAL[st.pal].p, ms: 380 });
  },
};
