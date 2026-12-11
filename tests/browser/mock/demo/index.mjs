// Demo look of the mock dashboard (?demo=home|outside|gallery): builds a
// realistic Home Assistant sections view from the data in views.mjs. Loaded
// by tests/browser/mock/index.html only when `demo` is set. Only build()
// touches the DOM, so Node can import the rest.
import { CARDS, resolve, rowsOf, heightOf } from "./cards.mjs";
import { ICONS, icon } from "./icons.mjs";
import { SCENES } from "./scenes.mjs";
import { VIEWS } from "./views.mjs";
import { CSS, SECTION_CSS, DARK, HEADINGS } from "./theme.mjs";

export { FONT, VIEW_CSS, SECTION_CSS, HEADER_CSS, DARK, HEADINGS } from "./theme.mjs";
export { VIEWS };

// The ambience of the camera pictures and the outdoor temperature:
// sf_preview tokens from the query (else the hash) say night, snow and the
// temperature; amb=day|night|snow|night-snow in the query overrides night
// and snow. Without tokens: the sun and the weather entity.
export function ambience(search = "", hash = "", hass = null) {
  const get = (s, k) => new URLSearchParams(String(s).replace(/^[?#]/, "")).get(k);
  const raw = get(search, "sf_preview") ?? get(hash, "sf_preview");
  const tokens = raw ? raw.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean) : [];
  const states = (hass && hass.states) || {}, wx = states["weather.home"] || Object.values(states).find((s) => /^weather\./.test(s.entity_id || ""));
  let night, snow;
  if (tokens.length) {
    night = tokens.some((t) => t === "night" || t === "clear-night" || t === "dusk");
    snow = tokens.some((t) => t === "snowy" || t === "snowy-rainy");
  } else {
    night = !!(states["sun.sun"] && states["sun.sun"].state === "below_horizon");
    snow = !!(wx && (wx.state === "snowy" || wx.state === "snowy-rainy"));
  }
  const num = tokens.find((t) => /^-?\d+(\.\d+)?$/.test(t));
  const temp = num !== undefined ? +num : wx && wx.attributes && typeof wx.attributes.temperature === "number" ? wx.attributes.temperature : null;
  const amb = get(search, "amb");
  if (amb && amb !== "auto") { night = amb === "night" || amb === "night-snow"; snow = amb === "snow" || amb === "night-snow"; }
  return { night, snow, temp };
}

// The view to show for a `demo` value: home, outside or gallery; anything
// else falls back to home. build() and headerHtml() both go through it.
export const viewName = (name) => (name === "gallery" || Object.hasOwn(VIEWS, name) ? name : "home");

// The top bar: menu, the two tabs, search, chat and edit.
export function headerHtml(name) {
  const view = viewName(name);
  const tabs = [["home", "Home"], ["outside", "Outside"], ...(view === "gallery" ? [["gallery", "Gallery"]] : [])];
  return `${icon("menu", 24)}<div class="tabs">${tabs.map(([k, t]) => `<span class="tab${k === view ? " on" : ""}">${t}</span>`).join("")}</div>`
    + `<div class="tools"><span class="hx">${icon("search", 24)}</span><span class="hx">${icon("chat", 24)}</span>${icon("pencil", 24)}</div>`;
}

// The review view: one of every card type and tile feature (their first use
// in VIEWS), every scene by day, at night and in snow, and every icon.
export function gallery() {
  const all = Object.values(VIEWS).flatMap((v) => v.sections.flatMap((s) => s.cards));
  const first = (pred) => all.find(pred);
  const wide = [], half = [];
  const add = (c) => c && !wide.includes(c) && !half.includes(c) && (c.cols === 12 ? wide : half).push(c);
  for (const type of Object.keys(CARDS)) if (type !== "heading") add(first((c) => c.type === type));
  for (const f of ["slider", "modes", "buttons", "target", "select"]) add(first((c) => (c.features || []).some((x) => x.type === f)));
  add(first((c) => c.avatar));
  // pairs of equal height: complete every odd group with another card of that height
  for (const r of new Set(half.map(rowsOf))) {
    if (half.filter((c) => rowsOf(c) === r).length % 2) add(first((c) => c.cols === 6 && rowsOf(c) === r && !half.includes(c)));
  }
  half.sort((x, y) => rowsOf(x) - rowsOf(y));
  const sections = [{ title: "Card types", icon: "chart", cards: [...wide, ...half] }];
  const label = { porch: "Porch", garden: "Garden", driveway: "Driveway", nursery: "Nursery" };
  for (const scene of Object.keys(SCENES)) {
    sections.push({ title: `${label[scene] || scene} camera`, icon: "camera", cards: [
      ["Day", { night: false, snow: false }], ["Night", { night: true, snow: false }], ["Snow", { night: false, snow: true }],
    ].map(([state, amb]) => ({ type: "picture", cols: 12, scene, name: `${label[scene] || scene} camera`, state, amb })) });
  }
  const names = Object.keys(ICONS);
  for (let i = 0, k = 1; i < names.length; i += 28, k++) {
    sections.push({ title: `Icons ${k}`, icon: "pencil", cards: names.slice(i, i + 28).map((n) => ({ type: "tile", cols: 6, icon: n, name: n, state: "24 px", color: "default" })) });
  }
  return { tab: "Gallery", sections };
}

// The heading variant for a `heading` value: demo (default), ha or big.
export const headingName = (name) => (Object.hasOwn(HEADINGS, name || "") ? name : "demo");

// Build the view into the mock. api: { name, section(span, css), hcard(el), tiles, amb, dark, heading }.
export function build(api) {
  const name = viewName(api.name);
  if (name !== api.name) console.warn(`demo: unknown view "${api.name}", showing "home"`);
  const view = name === "gallery" ? gallery() : VIEWS[name];
  if (api.heading && headingName(api.heading) !== api.heading) console.warn(`demo: unknown heading "${api.heading}", using "demo"`);
  const head = HEADINGS[headingName(api.heading)];
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(CSS + (api.dark ? DARK.css : "") + head.css);
  const ctx = { amb: api.amb };
  const element = (card) => {
    const { tag, html } = CARDS[card.type](card, ctx);
    const el = document.createElement(tag);
    const sr = el.attachShadow({ mode: "open" });
    sr.adoptedStyleSheets = [sheet];
    sr.innerHTML = html;
    return el;
  };
  const wrap = (el, css) => { const h = api.hcard(el); h.style.cssText = css; return h; };
  for (const s of view.sections) {
    const g = api.section(false, SECTION_CSS);
    g.appendChild(wrap(element({ type: "heading", title: s.title, icon: s.icon, badges: s.badges }), `display:block;grid-column:1/-1;${head.wrap}`));
    for (const raw of s.cards) {
      const card = resolve(raw, api.amb), rows = rowsOf(card);
      const el = element(card);
      if (card.type === "stack") {
        const box = el.shadowRoot.querySelector(".in");
        for (const inner of card.cards) box.appendChild(wrap(element(resolve(inner, api.amb)), `display:block;height:${heightOf(1)}px`));
      }
      const h = wrap(el, `display:block;grid-column:span ${card.cols};grid-row:span ${rows};height:${heightOf(rows)}px`);
      api.tiles.push(h);
      g.appendChild(h);
    }
  }
  return view;
}
