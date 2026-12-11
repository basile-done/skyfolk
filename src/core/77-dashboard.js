// ---------------------------------------------------------------- the dashboard's configuration
// Read only. The cards and their editors never save the dashboard: an
// editor reports only its own card's config to Home Assistant's dialog
// (config-changed), and Home Assistant saves it when the user presses Save
// (docs/DECISIONS.md, "Why no extra requests"). What is read here: where the
// Skyfolk card sits (the "what's on today" card's editor points to it) and
// how the dashboard is kept (its mode). Nothing is requested.
//
// A path is a list of keys from the dashboard's config down to a card:
// ["views", 0, "sections", 1, "cards", 2] (in a stack: ..., "cards", 0).

// The card types of the background card of this build, and of the today card.
const BACKGROUND_TYPES = Object.freeze([`custom:${NAMES.tag}`, ...(NAMES.alias ? [`custom:${NAMES.alias}`] : [])]);
const TODAY_TYPE = `custom:${NAMES.todayTag}`;
const isBackgroundCard = (c) => isPlainMap(c) && BACKGROUND_TYPES.includes(c.type);
const isTodayCard = (c) => isPlainMap(c) && c.type === TODAY_TYPE;
// Home Assistant's own keys on a card entry, which are not Skyfolk settings
// ("Reset all" keeps them: where the card sits and when it shows).
const HA_CARD_KEYS = Object.freeze(["type", "grid_options", "layout_options", "view_layout", "visibility"]);

// Every card of a view with its path, in page order: any map with a `type`
// below the view, found by walking every map and list under it (the view's
// cards, each section's cards, stacks and grids, a conditional card's card,
// and the containers other cards bring: tabs, pop-ups, expanders), at most
// VIEW_WALK.depth levels down and VIEW_WALK.nodes maps and lists per view.
// The walk does not go into a Skyfolk or today card (their settings hold no
// cards), nor into a view or section made by a strategy (no cards of its
// own in the configuration).
const VIEW_WALK = { depth: 32, nodes: 5000 };
function viewCards(view, base) {
  const out = [];
  if (!isPlainMap(view) || view.strategy) return out;
  let nodes = 0;
  const walk = (v, p, depth) => {
    if (depth > VIEW_WALK.depth || ++nodes > VIEW_WALK.nodes) return;
    if (Array.isArray(v)) return v.forEach((x, i) => { if (x && typeof x === "object") walk(x, [...p, i], depth + 1); });
    if (!isPlainMap(v) || (depth && v.strategy)) return;
    const card = depth > 0 && typeof v.type === "string";
    if (card) out.push({ path: p, card: v });
    if (card && (isBackgroundCard(v) || isTodayCard(v))) return;
    for (const [k, x] of Object.entries(v)) if (x && typeof x === "object") walk(x, [...p, k], depth + 1);
  };
  walk(view, base, 0);
  return out;
}
// The views of a dashboard's config (none for a strategy dashboard).
const viewsOf = (dash) => (isPlainMap(dash) && !dash.strategy && Array.isArray(dash.views) ? dash.views : []);
// The Skyfolk card the today card's editor points to → { state, path, config,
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
// The settings of a Skyfolk card back to their defaults: only `type` and
// Home Assistant's own keys stay (HA_CARD_KEYS).
const resetSettings = (cfg) => Object.fromEntries(Object.entries(isPlainMap(cfg) ? cfg : {}).filter(([k]) => HA_CARD_KEYS.includes(k)));

// ---- where the page keeps the dashboard
// Home Assistant's dashboard object (Lovelace: its config and its mode)
// above an element on the page, and the view it is in → { lovelace, view }
// or null. The outermost one wins (the dashboard panel's own, which Home
// Assistant replaces on every save); a card in the edit dialog's preview has none.
function lovelaceOf(el) {
  let best = null, view = null;
  for (const n of ancestors(el)) {
    const l = n && n.lovelace;
    if (l && typeof l === "object" && isPlainMap(l.config) && typeof l.mode === "string") best = l;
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
// Can this dashboard's cards be edited in Home Assistant's dialog? → null,
// or why not: "yaml" (a YAML-mode dashboard), "generated" (made by Home
// Assistant until somebody takes control), "strategy" (made by a strategy).
function dashReadOnly(lovelace) {
  if (!lovelace) return null;
  if (lovelace.mode === "yaml") return "yaml";
  if (lovelace.mode === "generated") return "generated";
  if ((isPlainMap(lovelace.rawConfig) && lovelace.rawConfig.strategy) || (isPlainMap(lovelace.config) && lovelace.config.strategy)) return "strategy";
  return null;
}
