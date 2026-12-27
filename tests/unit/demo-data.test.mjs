// The data of the demo dashboards (tests/browser/mock/demo/): names, icons,
// scenes, colours, the grid, the renderers' output, and what the strings must
// never contain. Plain Node: these modules hold data and string functions only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { VIEWS } from "../browser/mock/demo/views.mjs";
import { ICONS } from "../browser/mock/demo/icons.mjs";
import { SCENES } from "../browser/mock/demo/scenes.mjs";
import { CARDS, series, resolve, rowsOf } from "../browser/mock/demo/cards.mjs";
import { COLORS, CSS, VIEW_CSS, SECTION_CSS, HEADER_CSS } from "../browser/mock/demo/theme.mjs";
import { ambience, gallery, headerHtml, viewName } from "../browser/mock/demo/index.mjs";

const AMBS = { day: { night: false, snow: false, temp: 12 }, night: { night: true, snow: false, temp: 3 }, snow: { night: false, snow: true, temp: -8 } };
const views = { ...VIEWS, gallery: gallery() };
const cardsOf = (v) => v.sections.flatMap((s) => s.cards.flatMap((c) => [c, ...(c.cards || [])]));
const strings = (x, out = []) => {
  if (typeof x === "string") out.push(x);
  else if (typeof x === "function") for (const a of Object.values(AMBS)) strings(x(a), out);
  else if (x && typeof x === "object") for (const v of Object.values(x)) strings(v, out);
  return out;
};

test("every type, icon, scene and colour in the data exists", () => {
  for (const [name, v] of Object.entries(views)) {
    for (const s of v.sections) {
      assert.ok(ICONS[s.icon], `${name}/${s.title}: heading icon ${s.icon}`);
      for (const b of s.badges || []) assert.ok(ICONS[b.icon], `badge icon ${b.icon}`);
    }
    for (const raw of cardsOf(v)) for (const amb of Object.values(AMBS)) {
      const c = resolve(raw, amb), where = `${name}: ${c.name || c.title}`;
      assert.ok(CARDS[c.type], `${where}: type ${c.type}`);
      if (c.icon) assert.ok(ICONS[c.icon], `${where}: icon ${c.icon}`);
      for (const f of c.features || []) for (const o of f.options || []) assert.ok(ICONS[o.icon], `${where}: feature icon ${o.icon}`);
      for (const b of c.buttons || []) assert.ok(ICONS[b], `${where}: button icon ${b}`);
      if (c.scene) assert.ok(SCENES[c.scene], `${where}: scene ${c.scene}`);
      if (c.color) assert.ok(COLORS[c.color], `${where}: colour ${c.color}`);
      for (const s of c.series || []) assert.ok(COLORS[s.color], `${where}: series colour ${s.color}`);
    }
  }
});

test("cards are 6 or 12 columns, 1 to 5 rows, and half-width cards come in pairs", () => {
  for (const [name, v] of Object.entries(views)) for (const s of v.sections) {
    let sum = 0;
    for (const c of s.cards) {
      assert.ok(c.cols === 6 || c.cols === 12, `${name}/${s.title}: ${c.name} cols ${c.cols}`);
      const r = rowsOf(c);
      assert.ok(r >= 1 && r <= 5, `${name}/${s.title}: ${c.name} rows ${r}`);
      if (c.cols === 12) assert.equal(sum % 12, 0, `${name}/${s.title}: ${c.name} starts after an unpaired half-width card`);
      sum += c.cols;
    }
  }
});

test("every renderer gives { tag, html } with exactly one ha-card, in every ambience", () => {
  for (const [name, v] of Object.entries(views)) for (const s of v.sections) {
    for (const amb of Object.values(AMBS)) {
      const h = CARDS.heading({ title: s.title, icon: s.icon, badges: s.badges }, { amb });
      assert.equal(h.html.split("<ha-card").length - 1, 1);
      for (const raw of s.cards.flatMap((c) => [c, ...(c.cards || [])])) {
        const c = resolve(raw, amb), out = CARDS[c.type](c, { amb });
        assert.equal(typeof out.tag, "string", `${name}: ${c.name}`);
        assert.match(out.tag, /^[a-z]+(-[a-z]+)+$/);
        assert.equal(out.html.split("<ha-card").length - 1, 1, `${name}: ${c.name || c.title} has one ha-card`);
      }
    }
  }
});

test("series() is deterministic", () => {
  assert.deepEqual(series(11, 48, 21.4, 0.9), series(11, 48, 21.4, 0.9));
  assert.equal(series(61, 24, 0.36, 0.3).length, 24);
  assert.notDeepEqual(series(11), series(12));
});

test("no address, host, mail or clock time in the data, the scenes or the CSS", () => {
  const net = /https?:|\/\/|\.local|url\(|\d+\.\d+\.\d+\.\d+/i;
  const data = strings(views), scenes = Object.values(SCENES).flatMap((f) => Object.values(AMBS).map((a) => f(a)));
  for (const s of [...data, ...scenes, CSS, VIEW_CSS, SECTION_CSS, HEADER_CSS, headerHtml("home")]) assert.doesNotMatch(s, net, s.slice(0, 80));
  for (const s of [...data, ...scenes]) assert.ok(!s.includes("@"), s.slice(0, 80));
  for (const s of data) assert.doesNotMatch(s, /\d{1,2}:\d{2}/, s);
  for (const s of [CSS, VIEW_CSS, SECTION_CSS, HEADER_CSS]) assert.doesNotMatch(s, /@import|@font-face/);
  assert.doesNotMatch(CSS, /--ha-heading-card-title-color\s*:|--app-header-[a-z-]+\s*:/, "the demo reads the card's night variables, never sets them");
});

test("data strings are escaped in the HTML", () => {
  const out = CARDS.tile({ type: "tile", cols: 6, icon: "bulb", name: 'A <b>"x"</b> & y', state: "Off", color: "inactive" }, { amb: AMBS.day });
  assert.ok(out.html.includes("A &lt;b&gt;&quot;x&quot;&lt;/b&gt; &amp; y"));
});

test("ambience() from the preview tokens, the hash, the amb override and the weather", () => {
  assert.deepEqual(ambience("", "", null), { night: false, snow: false, temp: null });
  assert.deepEqual(ambience("?sf_preview=craciun-ro:day:1,snowy,night,freezing,-8", ""), { night: true, snow: true, temp: -8 });
  assert.deepEqual(ambience("?mode=window", "#sf_preview=craciun-ro:day:1,snowy,night,freezing,-8"), { night: true, snow: true, temp: -8 });
  assert.deepEqual(ambience("?sf_preview=lightning-rainy,dusk,14,2026-10-15", ""), { night: true, snow: false, temp: 14 });
  assert.deepEqual(ambience("?sf_preview=craciun-ro:day:1,snowy,night,-8&amb=day", ""), { night: false, snow: false, temp: -8 });
  assert.deepEqual(ambience("?sf_preview=sunny,afternoon&amb=night-snow", ""), { night: true, snow: true, temp: null });
  const hass = { states: { "weather.home": { entity_id: "weather.home", state: "snowy", attributes: { temperature: -2 } }, "sun.sun": { state: "below_horizon" } } };
  assert.deepEqual(ambience("", "", hass), { night: true, snow: true, temp: -2 });
  assert.deepEqual(ambience("?sf_preview=sunny,afternoon", "", hass), { night: false, snow: false, temp: -2 });
});

test("the outdoor temperature follows the ambience, with a real minus sign", () => {
  const t = VIEWS.outside.sections.flatMap((s) => s.cards).find((c) => c.name === "Outside air");
  assert.equal(resolve(t, { temp: -8 }).state, "−8.0 °C");
  assert.equal(resolve(t, { temp: 12 }).state, "12.0 °C");
  assert.equal(resolve(t, { temp: null }).state, "Unavailable"); // weather=none: no weather entity
});

test("an unknown demo value shows home, in the view and in the top bar", () => {
  for (const v of ["home", "outside", "gallery"]) assert.equal(viewName(v), v);
  for (const v of ["", null, undefined, "kitchen", "toString", "__proto__"]) assert.equal(viewName(v), "home");
  const active = (html) => /<span class="tab on">([^<]*)</.exec(html)?.[1];
  assert.equal(active(headerHtml("outside")), "Outside");
  assert.equal(active(headerHtml("kitchen")), "Home");
  assert.equal(active(headerHtml("toString")), "Home");
});

test("the gallery shows every card type, every icon and every scene by day, night and in snow", () => {
  const g = cardsOf(views.gallery);
  for (const type of Object.keys(CARDS)) if (type !== "heading") assert.ok(g.some((c) => c.type === type), type);
  for (const name of Object.keys(ICONS)) assert.ok(g.some((c) => c.type === "tile" && c.icon === name && c.name === name), name);
  assert.equal(g.filter((c) => c.type === "picture" && c.amb).length, Object.keys(SCENES).length * 3);
});
