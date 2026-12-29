// ---------------------------------------------------------------- preview from the page address
// ?sf_preview=… or #sf_preview=… (dev/DEVELOPER.md, "Preview from the page
// address"). Remembered in URLP for the page's lifetime (HA drops the query
// on view changes), never stored; ignored with sf_selftest.
let URLP = null; // { season, overrides, force, label } or null
const URLP_WARNED = new Set();
const URLP_PARAMS = { sf_season: "season", sf_weather: "condition", sf_phase: "phase", sf_band: "band", sf_temp: "temperature", sf_date: "date", sf_motion: "force", sf_puddles: "puddles", sf_rising: "rising", sf_noon: "noon", sf_last: "last_phase", sf_sky: "sky" };

// Pure: the address parts → null or { selftest, off, season, overrides,
// force, unknown, later, label }. Never throws. Without seasonIds (the
// shows SEASONS knows now) and while some calendar file is not in yet
// (CALENDARS.complete), a show-like token that names no known show is put
// in `later`, not in `unknown`: its calendar file may still bring it.
function parseUrlPreview(search, hash, seasonIds) {
  try {
    const ids = seasonIds || SEASONS.map((s) => s.id), open = !seasonIds && !CALENDARS.complete();
    const q = (s) => new URLSearchParams(String(s || "").replace(/^[?#]/, "").replace(/^[^?=&]*\?/, ""));
    const params = new Map([...q(search), ...q(hash)]); // the hash wins over the query, key by key
    if (params.has("sf_selftest")) return { selftest: true, off: false, season: null, overrides: {}, force: false, unknown: [], later: [], label: "" };
    if (!params.has("sf_preview") && !Object.keys(URLP_PARAMS).some((k) => params.has(k))) return null;
    const r = { selftest: false, off: false, season: null, overrides: {}, force: false, unknown: [], later: [], label: "" };
    const kind = (t) => {
      if (t === "force") return ["force", true];
      if (/^rising(:[01])?$/.test(t)) return ["rising", t.length > 6 ? t.slice(7) === "1" : true];
      if (/^noon(:[01])?$/.test(t)) return ["noon", t.length > 4 ? t.slice(5) === "1" : true];
      if (/^last:(night|dusk|afternoon)$/.test(t)) return ["last_phase", t.slice(5)];
      if (/^sky(:[01])?$/.test(t)) return ["sky", t.length > 3 ? t.slice(4) === "1" : true];
      if (/^puddles(:[0-4])?$/.test(t)) return ["puddles", t.length > 7 ? +t.slice(8) : 4];
      if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(t)) {
        const [y, m, d] = t.split("-").map(Number), dt = new Date(y, m - 1, d, 12);
        return dt.getMonth() === m - 1 && dt.getDate() === d ? ["date", `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`] : null;
      }
      if (/^[-+]?(\d+(\.\d*)?|\.\d+)°?$/.test(t)) return ["temperature", Number(t.replace("°", ""))];
      if (SF.FAMILY[t]) return ["condition", t];
      if (SF.PHASE[t]) return ["phase", t];
      if (SF.BAND[t]) return ["band", t];
      const p = parsePick(t), n = t.split(":"), id = showId(p.id); // an old id (SHOW_ALIASES) names its new show
      if (ids.includes(id) && p.part !== "?" && n.length <= 3 && Number.isInteger(p.index) && p.index >= 0 && (n.length < 3 || n[2] !== "")) return ["season", [id, ...n.slice(1)].join(":")];
      return null;
    };
    const seen = new Set();
    const take = (t, want, label) => {
      const k = want === "puddles" && /^[0-4]$/.test(t) ? ["puddles", +t] : (want === "rising" || want === "noon" || want === "sky") && /^[01]$/.test(t) ? [want, t === "1"] : want === "last_phase" ? kind(`last:${t}`) : kind(t);
      if (!k && open && (!want || want === "season") && /^[a-z][a-z0-9-]*(:|$)/.test(t)) return r.later.push(label);
      if (!k || (want && k[0] !== want) || seen.has(k[0])) return r.unknown.push(label);
      seen.add(k[0]);
      if (k[0] === "season") r.season = k[1];
      else if (k[0] === "force") r.force = true;
      else r.overrides[k[0]] = k[1];
    };
    const tokens = params.has("sf_preview") ? params.get("sf_preview").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean) : [];
    if (tokens.length === 1 && tokens[0] === "off" && ![...params.keys()].some((k) => URLP_PARAMS[k])) return { ...r, off: true };
    for (const t of tokens) take(t, null, t);
    for (const [k, want] of Object.entries(URLP_PARAMS)) if (params.has(k)) take(params.get(k).trim().toLowerCase(), want, `${k}=${params.get(k)}`);
    const o = r.overrides;
    r.label = [r.season, o.condition, o.phase, o.band, o.temperature != null ? `${o.temperature}°` : null, o.date, o.puddles != null ? `puddles ${o.puddles}` : null, o.rising != null ? (o.rising ? "rising" : "rising 0") : null, o.noon != null ? (o.noon ? "noon" : "noon 0") : null, o.last_phase ? `last ${o.last_phase}` : null, o.sky != null ? `sky ${o.sky ? 1 : 0}` : null, r.force ? "force" : null].filter((v) => v != null).join(" · ");
    return r;
  } catch (e) {
    return null;
  }
}

// Read the address into URLP (none: keep it); true when it changed. The
// shows it names that no loaded calendar file knows (r.later) are kept in
// URLP_LATER: a Skyfolk card that may request files loads every calendar
// file for them (CALENDARS.card, with the show files' gates: not in a hidden
// tab, with reduced motion unless forced, or without a card), and the
// address is read again as each comes in (calendarsArrived); once every
// file is in, a name still unknown is ignored like any unknown token.
let URLP_LATER = [];
function urlPreviewRead() {
  const r = typeof location === "object" && location ? parseUrlPreview(location.search, location.hash) : null;
  URLP_LATER = r ? r.later : [];
  if (!r) return false;
  if (r.unknown.length && !URLP_WARNED.has(r.unknown.join(","))) {
    URLP_WARNED.add(r.unknown.join(","));
    console.warn(`${NAMES.log}: sf_preview ignored: ${r.unknown.join(", ")}`);
  }
  const next = r.selftest || r.off || !r.label ? null : { season: r.season, overrides: r.overrides, force: r.force, label: r.label };
  if (JSON.stringify(next) === JSON.stringify(URLP)) return false;
  URLP = next;
  return true;
}
urlPreviewRead();
