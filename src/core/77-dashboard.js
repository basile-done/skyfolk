// ---------------------------------------------------------------- the dashboard's configuration
// The "what's on today" card's editor sets up the whole of Skyfolk: it edits
// the options of the background card (the Skyfolk card of the view) and, on
// Save, they are written into that card's entry in the dashboard's own
// configuration (docs/DECISIONS.md, "The 'what's on today' card", "How a
// Save reaches the Skyfolk card"). Home Assistant's edit dialog saves only
// the card it edits, and only when that card's config changed, so the
// editor hands the dialog the today card's config with one transient key
// (PENDING_KEY: { id, path, config }); once the dialog has saved it, this
// page moves the config into the Skyfolk card's entry and takes the key
// away again, in one more save of the dashboard (the ordinary save Home
// Assistant's own editors make, started by the user's Save). Nothing else
// is ever written, and nothing is requested.
//
// A path is a list of keys from the dashboard's config down to a card:
// ["views", 0, "sections", 1, "cards", 2] (in a stack: ..., "cards", 0).
const PENDING_KEY = "save_to_skyfolk_card";
// The card types of the background card of this build, and of the today card.
const BACKGROUND_TYPES = Object.freeze([`custom:${NAMES.tag}`, ...(NAMES.alias ? [`custom:${NAMES.alias}`] : [])]);
const TODAY_TYPE = `custom:${NAMES.todayTag}`;
const isBackgroundCard = (c) => isPlainMap(c) && BACKGROUND_TYPES.includes(c.type);
const isTodayCard = (c) => isPlainMap(c) && c.type === TODAY_TYPE;
// Home Assistant's own keys on a card entry, which are not Skyfolk settings
// ("Reset all" keeps them: where the card sits and when it shows).
const HA_CARD_KEYS = Object.freeze(["type", "grid_options", "layout_options", "view_layout", "visibility"]);

// The value at a path, or undefined.
function atPath(root, path) {
  let n = root;
  for (const k of path) {
    if (n == null || typeof n !== "object") return undefined;
    n = n[k];
  }
  return n;
}
// A copy of root with the value at path replaced (each map and list on the
// way copied; nothing else). undefined as value removes a map's key.
function setAtPath(root, path, value) {
  if (!path.length) return value;
  const [k, ...rest] = path, copy = Array.isArray(root) ? [...root] : { ...(root || {}) };
  const v = setAtPath(copy[k], rest, value);
  if (v === undefined && !Array.isArray(copy)) delete copy[k];
  else copy[k] = v;
  return copy;
}
// Every card of a view with its path, in page order: the view's cards, each
// section's cards, and the cards inside stacks and grids (cards: [...]) and
// conditional cards (card: {...}), at any depth. A view made by a strategy
// has no cards of its own in the configuration.
function viewCards(view, base) {
  const out = [];
  const visit = (c, p, depth) => {
    if (!isPlainMap(c) || depth > 12) return;
    out.push({ path: p, card: c });
    if (Array.isArray(c.cards)) c.cards.forEach((x, i) => visit(x, [...p, "cards", i], depth + 1));
    if (isPlainMap(c.card)) visit(c.card, [...p, "card"], depth + 1);
  };
  const list = (cards, at) => (Array.isArray(cards) ? cards : []).forEach((c, i) => visit(c, [...at, "cards", i], 0));
  if (!isPlainMap(view) || view.strategy) return out;
  list(view.cards, base);
  (Array.isArray(view.sections) ? view.sections : []).forEach((s, i) => { if (isPlainMap(s) && !s.strategy) list(s.cards, [...base, "sections", i]); });
  return out;
}
// The views of a dashboard's config (none for a strategy dashboard).
const viewsOf = (dash) => (isPlainMap(dash) && !dash.strategy && Array.isArray(dash.views) ? dash.views : []);
// The Skyfolk card the today card's editor edits → { state, path, config,
// count, view: { index, title }, here }:
//   state "ok": path and config of the card; count: how many background
//     cards its view has; here: in the view shown now (else in another view,
//     the first that has one);
//   "strategy": the dashboard is made by a strategy (no cards to edit);
//   "none": no background card in any view.
// viewIndex: the view shown now (0 when not known). prefer: the raw config
// of the Skyfolk card drawing on the page: among several in the view, the
// one whose entry equals it, else the first.
function dashTarget(dash, viewIndex = 0, prefer = null) {
  if (isPlainMap(dash) && dash.strategy) return { state: "strategy" };
  const views = viewsOf(dash), here = Number.isInteger(viewIndex) && viewIndex >= 0 && viewIndex < views.length ? viewIndex : 0;
  const order = [here, ...views.map((v, i) => i).filter((i) => i !== here)];
  for (const i of order) {
    const found = viewCards(views[i], ["views", i]).filter((x) => isBackgroundCard(x.card));
    if (!found.length) continue;
    const same = prefer ? found.find((x) => JSON.stringify(x.card) === JSON.stringify(prefer)) : null;
    const t = same || found[0], v = views[i];
    return { state: "ok", path: t.path, config: t.card, count: found.length, index: found.indexOf(t), here: i === here, view: { index: i, title: (isPlainMap(v) && (v.title || v.path)) || String(i + 1) } };
  }
  return { state: "none" };
}
// The view shown now: the address's last part as a view's path or number
// (as Home Assistant reads it), else 0.
function viewFromUrl(dash, pathname = (typeof location !== "undefined" && location.pathname) || "") {
  const last = decodeURIComponent(String(pathname).split("/").filter(Boolean).slice(1).pop() || "");
  const views = viewsOf(dash), byPath = views.findIndex((v) => isPlainMap(v) && v.path === last);
  if (byPath >= 0) return byPath;
  return /^\d+$/.test(last) && Number(last) < views.length ? Number(last) : 0;
}
// A today card's transient key, when it is well formed → { id, path, config }, else null.
function pendingOf(cfg) {
  const p = isPlainMap(cfg) ? cfg[PENDING_KEY] : null;
  return isPlainMap(p) && typeof p.id === "string" && p.id && Array.isArray(p.path) && isPlainMap(p.config) ? p : null;
}
// The dashboard with a today card's transient key moved into the Skyfolk
// card's entry (id: the key's id) → { config, from, to } or { error }:
// "missing" (no today card holds it: not saved yet), "none" (no Skyfolk card
// to move it to). The Skyfolk card is the one at the key's path when it is
// still one there, else the first of the today card's view (dashTarget);
// its type is kept as it is (the alias stays the alias).
function pendingMove(dash, id) {
  const views = viewsOf(dash);
  let from = null;
  views.forEach((v, i) => { for (const x of viewCards(v, ["views", i])) if (!from && isTodayCard(x.card) && pendingOf(x.card) && pendingOf(x.card).id === id) from = x; });
  if (!from) return { error: "missing" };
  const p = pendingOf(from.card), at = atPath(dash, p.path);
  const to = isBackgroundCard(at) ? p.path : (dashTarget(dash, from.path[1]).path || null);
  if (!to) return { error: "none" };
  const { [PENDING_KEY]: gone, ...today } = from.card;
  let out = setAtPath(dash, from.path, today);
  out = setAtPath(out, to, { ...p.config, type: atPath(dash, to).type });
  return { config: out, from: from.path, to };
}
// The settings of a Skyfolk card back to their defaults: only `type` and
// Home Assistant's own keys stay (HA_CARD_KEYS).
const resetSettings = (cfg) => Object.fromEntries(Object.entries(isPlainMap(cfg) ? cfg : {}).filter(([k]) => HA_CARD_KEYS.includes(k)));

// ---- where the page keeps the dashboard
// Home Assistant's dashboard object (Lovelace: { config, mode, saveConfig })
// above an element on the page, and the view it is in → { lovelace, view }
// or null. The outermost one wins (the dashboard panel's own, which a save
// updates at once); a card in the edit dialog's preview has none.
function lovelaceOf(el) {
  let best = null, view = null;
  for (const n of ancestors(el)) {
    const l = n && n.lovelace;
    if (l && typeof l === "object" && typeof l.saveConfig === "function" && isPlainMap(l.config)) best = l;
    if (view == null && n.localName === "hui-view" && Number.isInteger(n.index)) view = n.index;
  }
  return best ? { lovelace: best, view } : null;
}
// The dashboard of the page, found from a today card or a Skyfolk card on it.
function pageLovelace() {
  for (const set of [SkyfolkTodayCard._live, SkyfolkCard._live]) for (const c of set) {
    const l = lovelaceOf(c);
    if (l) return l;
  }
  return null;
}
// Can this dashboard be written? → null, or why not: "yaml" (a YAML-mode
// dashboard), "generated" (made by Home Assistant until somebody takes
// control), "strategy" (made by a strategy).
function dashReadOnly(lovelace) {
  if (!lovelace) return null;
  if (lovelace.mode === "yaml") return "yaml";
  if (lovelace.mode === "generated") return "generated";
  if ((isPlainMap(lovelace.rawConfig) && lovelace.rawConfig.strategy) || (isPlainMap(lovelace.config) && lovelace.config.strategy)) return "strategy";
  return null;
}
// The transient keys this page's editors handed out (in memory, never
// stored): only those are moved, and only by this page, so a viewer on
// another device never writes. status: id → { state: "saving" | "failed",
// message }, for the today card's line.
const DASH = { ids: new Set(), moving: new Set(), status: new Map(), WAIT: 1500 };
const dashId = () => `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e9).toString(36)}`;
// Move one transient key into the Skyfolk card (one save of the dashboard).
// → "moved", "waiting" (the dashboard does not hold it yet: the dialog was
// not saved), "failed" (DASH.status says why) or "none" (no dashboard here).
async function dashMove(id, found = pageLovelace()) {
  if (!DASH.ids.has(id) || DASH.moving.has(id)) return "waiting";
  if (!found) return "none";
  const ro = dashReadOnly(found.lovelace);
  const fail = (message) => { DASH.ids.delete(id); DASH.status.set(id, { state: "failed", message }); return "failed"; };
  if (ro) return fail(ro);
  const m = pendingMove(found.lovelace.config, id);
  if (m.error === "missing") return "waiting";
  if (m.error) return fail(m.error);
  DASH.moving.add(id);
  DASH.status.set(id, { state: "saving" });
  try {
    await found.lovelace.saveConfig(m.config);
    DASH.ids.delete(id);
    DASH.status.delete(id);
    return "moved";
  } catch (e) {
    return fail((e && e.message) || String(e));
  } finally {
    DASH.moving.delete(id);
  }
}
// After an editor closed (Save or Cancel): every key of this page that the
// dashboard now holds is moved.
async function dashMoveAll() {
  const found = pageLovelace();
  for (const id of [...DASH.ids]) await dashMove(id, found);
}
