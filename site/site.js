// The front page runs the real card on a sample dashboard: the same file
// Home Assistant loads, fed a made-up weather entity instead of a real one.
import "./skyfolk.js";

// ------------------------------------------------------------ the holidays
// show: the show and its part; wx: the weather state; phase and rising: where
// the sun is; t: °C. tone: "dark" where text on that sky must be light.
const SCENES = [
  { show: "new-year-us:day:0", name: "New Year's Eve", where: "United States · 31 December", wx: "clear-night", phase: "night", rising: false, t: -3, sky: "Clear night", about: "Neighbours in paper hats wait by the lit ball for midnight." },
  { show: "koningsdag-nl:day", name: "Koningsdag", where: "Netherlands · 27 April", wx: "sunny", phase: "morning", t: 16, sky: "Sunny morning", about: "King's Day: children sell their old toys from blankets on the card tops." },
  { show: "sf-ilie-ro:day", name: "Sfântul Ilie", where: "Romania · 20 July", wx: "lightning-rainy", phase: "afternoon", t: 22, sky: "Thunderstorm", about: "The day of summer storms: Elijah's chariot of fire crosses the sky." },
  { show: "martinstag-de:day", name: "Martinstag", where: "Germany · 11 November", wx: "clear-night", phase: "night", rising: false, t: 7, sky: "Clear evening", about: "The rider in the red cloak leads the children's lantern walk." },
  { show: "halloween-us:day", name: "Halloween", where: "United States · 31 October", wx: "partlycloudy", phase: "dusk", t: 12, sky: "Dusk", about: "Children in costume go from jack-o'-lantern to jack-o'-lantern." },
  { show: "bozic-rs:day", name: "Božić", where: "Serbia · 7 January", wx: "snowy", phase: "morning", t: -2, sky: "Snowy morning", about: "Orthodox Christmas morning by the fire, with snow on every card." },
  { show: "sao-joao-pt:day:0", name: "São João", where: "Portugal · 23 June", wx: "clear-night", phase: "night", rising: false, t: 20, sky: "Warm night", about: "The great night of Porto: a fire in the street and the lit hill village." },
  { show: "st-patricks-day-us:day", name: "St. Patrick's Day", where: "United States · 17 March", wx: "rainy", phase: "morning", t: 9, sky: "Rainy morning", about: "Shamrocks on every card for the day of Irish heritage." },
  { show: "quatorze-juillet-fr:day", name: "Le 14 Juillet", where: "France · 14 July", wx: "sunny", phase: "morning", t: 21, sky: "Summer morning", about: "The village band strolls along the cards under the bunting." },
  { show: "up-helly-aa-gb:day", name: "Up Helly Aa", where: "Shetland · late January", wx: "windy", phase: "dawn", t: 3, sky: "Windy dawn", about: "The squad in Viking dress sets out through Lerwick with the galley." },
  { show: "sinterklaas-nl:day", name: "Sinterklaas", where: "Netherlands · 5 December", wx: "cloudy", phase: "afternoon", t: 6, sky: "Grey afternoon", about: "Presents evening: a poem is written, and the sack waits at the window." },
  { show: "diwali-us:day", name: "Diwali", where: "United States · autumn", wx: "clear-night", phase: "night", rising: false, t: 14, sky: "Moonless night", about: "Rows of small clay lamps are lit along the cards." },
  { show: "easter-gb:day:0", name: "Easter Sunday", where: "United Kingdom · spring", wx: "sunny", phase: "morning", t: 16, sky: "Mild morning", about: "A chocolate egg is given and eaten, then the hunt in the garden." },
  { show: "fete-des-lumieres-fr:day", name: "Fête des Lumières", where: "Lyon · 8 December", wx: "fog", phase: "night", rising: false, t: 4, sky: "Foggy night", about: "Candles in glasses glow along the window ledges of Lyon." },
  { show: "junii-brasovului-ro:day:0", name: "Junii Brașovului", where: "Brașov · after Easter", wx: "sunny", phase: "morning", t: 10, sky: "Cool morning", about: "The horsemen of Brașov ride past the gate, a banner at their head." },
  { show: "hanukkah-us:day:2", name: "Hanukkah", where: "United States · winter", wx: "snowy", phase: "night", rising: false, t: -1, sky: "Snowy night", about: "One more light every night: the lamp is lit, and the family sings." },
  { show: "santo-antonio-pt:day:0", name: "Santo António", where: "Lisbon · 12 June", wx: "pouring", phase: "afternoon", t: 16, sky: "Downpour", about: "Lisbon's brides and grooms stand in a row, under umbrellas today." },
  { show: "pancake-day-gb:day", name: "Pancake Day", where: "United Kingdom · Shrove Tuesday", wx: "partlycloudy", phase: "morning", t: 10, sky: "Fresh morning", about: "The bell is rung in the tower, and then it is time for the batter." },
  { show: "thanksgiving-us:day", name: "Thanksgiving", where: "United States · November", wx: "cloudy", phase: "afternoon", t: 8, sky: "Cloudy afternoon", about: "The great American family meal, on the fourth Thursday of November." },
  { show: "christmas-us:day", name: "Christmas", where: "United States · 25 December", wx: "snowy", phase: "night", rising: false, t: -8, sky: "Snowy night", about: "Coloured lights along the eaves, and snow on every card." },
];
// as the card draws it: dark at night, in a storm and all day in the dark theme
const DARK = (s) => dark.matches || s.phase === "night" || s.wx === "lightning-rainy";
const SUN = { night: -20, dawn: 3, morning: 35, afternoon: 35, dusk: 3 };
const RUN = 30; // seconds each holiday stays up while the page plays by itself

// ------------------------------------------------------------ small pictures
const svg = (box, body, attrs = "") => `<svg viewBox="0 0 ${box} ${box}" ${attrs} aria-hidden="true">${body}</svg>`;
// A pixel picture from rows of letters; each letter is a colour of `pal`.
function pixels(rows, pal, bg) {
  const n = rows.length + 2;
  let out = bg ? `<rect width="${n}" height="${n}" rx="2.5" fill="${bg}"/>` : "";
  rows.forEach((row, y) => [...row].forEach((c, x) => { if (pal[c]) out += `<rect x="${x + 1}" y="${y + 1}" width="1.02" height="1.02" fill="${pal[c]}"/>`; }));
  return svg(n, out, 'shape-rendering="crispEdges"');
}
const PAL = { y: "#ffd24a", o: "#f59e0b", m: "#f4ecc8", c: "#ffffff", d: "#dfe7ef", b: "#bfe3ff", w: "#ffffff", f: "#eef2f6", k: "currentColor", g: "#3fae5a", r: "#e2574c" };
const CLOUD = ["....ccc...", "...ccccc..", ".ccccccccc", "cccccccccc", "cccccccccc", ".cccccccc."];
const WX = {
  sunny: [["....yy....", ".y..yy..y.", "..y....y..", "...yyyy...", "yy.yyyy.yy", "yy.yyyy.yy", "...yyyy...", "..y....y..", ".y..yy..y.", "....yy...."], "#6db8ee"],
  "clear-night": [["...mmmm...", "..mmm.....", ".mmm....y.", ".mmm......", ".mmm...y..", ".mmm......", ".mmmm...m.", "..mmmmmmm.", "...mmmmm..", ".........."], "#1c2742"],
  partlycloudy: [[".y.y.y....", "..yyy.....", ".yyyyy....", "..yyyccc..", ".y.yccccc.", "..cccccccc", ".ccccccccc", ".ccccccccc", "..........", ".........."], "#7fc0ee"],
  cloudy: [["..........", "..........", ...CLOUD, "..........", ".........."], "#8f9db0"],
  windy: [["..........", ".ffffff...", "......ff..", ".....ff...", "ffffffffff", "..........", ".fffffff..", ".......f..", "......f...", ".........."], "#7fb4d8"],
  rainy: [[...CLOUD, "..........", ".b..b..b..", "b..b..b...", ".........."], "#6f8299"],
  pouring: [[...CLOUD, ".b.b.b.b..", "b.b.b.b...", ".b.b.b.b..", "b.b.b.b..."], "#55657a"],
  "lightning-rainy": [[...CLOUD, "....yy....", "b..yy...b.", "....yy....", ".b..y..b.."], "#3f4a60"],
  snowy: [[...CLOUD, "..........", ".w..w..w..", "..w..w..w.", ".w..w..w.."], "#9fb3c8"],
  fog: [["..........", ".ffffffff.", "..........", "ffffffff..", "..........", "..ffffffff", "..........", ".ffffff...", "..........", ".........."], "#a9b3be"],
};
const NIGHT_BG = { snowy: "#2a3654", fog: "#3a4356", cloudy: "#2f3a52" };
const wxPicture = (s) => { const [rows, bg] = WX[s.wx] || WX.cloudy; return pixels(rows, PAL, (s.phase === "night" && NIGHT_BG[s.wx]) || bg); };
const PX = {
  "px-cloud": [["....yy....", ".y..yy....", "..yyyy....", "..yyyddd..", ".yyydddddd", "..dddddddd", ".ddddddddd", "..........", ".b..b..b..", "b..b..b..."], { ...PAL, d: "#9fb6cc", b: "#4a9be0" }],
  "px-lantern": [["....kk....", "...kkkk...", "..oyyyyo..", "..oymmyo..", "..oymmyo..", "..oymmyo..", "..oyyyyo..", "...kkkk...", "....kk....", ".........."], PAL],
  "px-tap": [["k.........", "kk........", "kkk.......", "kkkk......", "kkkkk.....", "kkkkkk....", "kkkk......", "k..kk.....", "....kk....", ".........."], PAL],
  "px-check": [["..........", ".........g", "........gg", ".......gg.", "g.....gg..", "gg...gg...", ".gg.gg....", "..ggg.....", "...g......", ".........."], PAL],
};
// Plain glyphs for the sample dashboard's tiles (24 px grid).
const G = {
  lamp: '<path d="M8 3h8l3 9H5zM11 12h2v6h-2zM7 19h10v2H7z"/>', plug: '<path d="M8 2h2v5h4V2h2v5h2v5a6 6 0 0 1-5 5.9V22h-2v-4.1A6 6 0 0 1 6 12V7h2z"/>',
  cup: '<path d="M4 6h13v2h2a3 3 0 0 1 0 6h-2.2A6.5 6.5 0 0 1 4 12.5zM17 10v2h2a1 1 0 0 0 0-2zM4 20h14v2H4z"/>', lock: '<path d="M7 10V7a5 5 0 0 1 10 0v3h2v11H5V10zm2 0h6V7a3 3 0 0 0-6 0z"/>',
  door: '<path d="M6 2h12v20H6zm8.5 9a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z" fill-rule="evenodd"/>', bell: '<path d="M12 2a6 6 0 0 1 6 6v5l2 3v1H4v-1l2-3V8a6 6 0 0 1 6-6zm-2 17h4a2 2 0 0 1-4 0z"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.600-1.700-8-6-8-11V5zm-1.200 13.500l6-6-1.400-1.400-4.600 4.600-2.200-2.200-1.400 1.400z" fill-rule="evenodd"/>',
  sofa: '<path d="M5 5h14a2 2 0 0 1 2 2v3a2.500 2.500 0 0 1 1 2v7h-2v-2H4v2H2v-7a2.500 2.500 0 0 1 1-2V7a2 2 0 0 1 2-2zm0 2v3.200A2.500 2.500 0 0 1 6.500 12.500V14h11v-1.500A2.500 2.500 0 0 1 19 10.200V7z"/>',
  pot: '<path d="M4 8h16v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM1 10h2v3H1zm20 0h2v3h-2zM9 3h6v2h4v2H5V5h4z"/>',
  pane: '<path d="M4 3h16v18H4zm2 2v6h5V5zm7 0v6h5V5zm-7 8v6h5v-6zm7 0v6h5v-6z" fill-rule="evenodd"/>',
  prev: '<path d="M6 5h2v14H6zm3 7l9-7v14z"/>', next: '<path d="M16 5h2v14h-2zM6 5l9 7-9 7z"/>', pause: '<path d="M7 5h3.500v14H7zm6.500 0H17v14h-3.500z"/>',
  // the weather strip's icon
  sun: '<circle cx="12" cy="12" r="4.500"/><path d="M11 1h2v4h-2zm0 18h2v4h-2zM1 11h4v2H1zm18 0h4v2h-4zM4.200 5.600l1.400-1.400 2.800 2.800-1.400 1.400zm11.400 11.400l1.400-1.400 2.800 2.800-1.400 1.400zM4.200 18.400l2.800-2.800 1.400 1.400-2.800 2.800zM15.600 7l2.800-2.800 1.400 1.400L17 8.400z"/>',
  moon: '<path d="M14 2a10 10 0 1 0 8 14A8 8 0 0 1 14 2z"/>', cloud: '<path d="M6.500 19a4.500 4.500 0 0 1-.6-8.960A6 6 0 0 1 17.600 8.500h.4a5.250 5.250 0 0 1 0 10.500z"/>',
  wet: '<path d="M6.500 15a4.500 4.500 0 0 1-.6-8.960A6 6 0 0 1 17.600 4.500h.4a5.250 5.250 0 0 1 0 10.500zM7 17h2l-1.500 5h-2zm4.500 0h2L12 22h-2zm4.500 0h2l-1.500 5h-2z"/>',
};
const STRIP_ICON = [[/night/, "moon"], [/sunny/, "sun"], [/rain|pour|snow|hail|lightning/, "wet"]];
for (const el of document.querySelectorAll("[data-g]")) {
  const g = el.dataset.g;
  el.innerHTML = PX[g] ? pixels(...PX[g]) : svg(24, G[g] || "");
}

// ------------------------------------------------------------ stand-ins for Home Assistant
if (!customElements.get("ha-icon")) {
  customElements.define("ha-icon", class extends HTMLElement {
    static observedAttributes = ["icon"];
    connectedCallback() { this.style.cssText = "display:inline-flex;width:24px;height:24px"; this.attributeChangedCallback(); }
    attributeChangedCallback() {
      const icon = this.getAttribute("icon") || "";
      const hit = STRIP_ICON.find(([re]) => re.test(icon));
      this.innerHTML = svg(24, G[hit ? hit[1] : "cloud"], 'width="24" height="24" fill="currentColor"');
    }
  });
}
if (!customElements.get("ha-card")) customElements.define("ha-card", class extends HTMLElement {});

// ------------------------------------------------------------ the page
const $ = (id) => document.getElementById(id);
const root = document.documentElement, card = $("card"), rail = $("rail"), demo = rail.closest(".demo");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const dark = matchMedia("(prefers-color-scheme: dark)");
for (const el of document.querySelectorAll(".stage .tile:not(.bare), .stage .panel")) el.setAttribute("data-sf-perch", "");

let at = -1, auto = true, timer = 0, round = 0;
SCENES.forEach((s, i) => {
  const li = document.createElement("li"), b = document.createElement("button");
  b.type = "button";
  b.innerHTML = `<span class="wx">${wxPicture(s)}</span><b></b><small></small>`;
  b.querySelector("b").textContent = s.name;
  b.querySelector("small").textContent = `${s.sky} · ${s.t} °C`.replace("-", "−");
  b.addEventListener("click", () => { auto = false; show(i); });
  li.append(b); rail.append(li);
});

function weather(s) {
  const elevation = SUN[s.phase], rising = s.rising ?? (s.phase === "dawn" || s.phase === "morning");
  card.hass = {
    states: {
      "weather.home": { state: s.wx, attributes: { temperature: s.t, temperature_unit: "°C", humidity: /rain|pour|fog|snow/.test(s.wx) ? 90 : 60, wind_speed: s.wx === "windy" ? 40 : 10, wind_speed_unit: "km/h" } },
      "sun.sun": { state: elevation < 0 ? "below_horizon" : "above_horizon", attributes: { elevation, rising } },
    },
    themes: { darkMode: dark.matches },
  };
}

function show(i) {
  at = (i + SCENES.length) % SCENES.length;
  const s = SCENES[at], mine = ++round;
  root.dataset.tone = DARK(s) ? "dark" : "light";
  weather(s);
  $("now-name").textContent = `${s.name} · ${s.where}`;
  $("now-about").textContent = `${s.about} ${s.sky}, ${s.t} °C.`.replace("-", "−");
  [...rail.children].forEach((li, k) => {
    const b = li.firstChild;
    if (k === at) { b.setAttribute("aria-current", "true"); b.style.animation = "none"; void b.offsetWidth; b.style.animation = ""; }
    else b.removeAttribute("aria-current");
  });
  const b = rail.children[at].firstChild;
  rail.scrollTo({ left: b.offsetLeft - (rail.clientWidth - b.offsetWidth) / 2, behavior: still.matches ? "auto" : "smooth" });
  demo.classList.toggle("paused", !auto);
  clearTimeout(timer);
  // Nothing plays with reduced motion or in a hidden tab (the card refuses
  // both); coming back to the page starts this holiday again (below).
  if (still.matches || document.hidden) return;
  // The show's own window is longer than a visitor waits: while the page
  // plays by itself the next holiday comes after RUN seconds; a holiday the
  // visitor picked plays on and starts again when its window ends. Always
  // after a pause, never at once: a show that cannot play ends at once, and
  // starting it again at once would never let the page breathe.
  card.playSeasonal(s.show).catch(() => false).then((played) => {
    if (mine !== round || auto) return;
    timer = setTimeout(() => { if (mine === round) show(at); }, played ? 2000 : 10000);
  });
  if (auto) timer = setTimeout(() => show(at + 1), RUN * 1000);
}

function arrows() {
  $("prev").disabled = rail.scrollLeft < 8;
  $("next").disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8;
}
rail.addEventListener("scroll", arrows, { passive: true });
$("prev").addEventListener("click", () => rail.scrollBy({ left: -rail.clientWidth * .8, behavior: "smooth" }));
$("next").addEventListener("click", () => rail.scrollBy({ left: rail.clientWidth * .8, behavior: "smooth" }));
addEventListener("resize", arrows);

root.style.setProperty("--run", `${RUN}s`);
card.setConfig({ entity: "weather.home", sun: "sun.sun" });
$("motion-note").hidden = !still.matches;
// A holiday of the season the visitor is in comes first: the nearest date at or after today.
const start = (() => {
  const m = new Date().getMonth();
  const month = [11, 3, 6, 10, 9, 0, 5, 2, 6, 0, 11, 10, 3, 11, 4, 11, 5, 1, 10, 11];
  let best = 0, gap = 13;
  month.forEach((mm, k) => { const g = (mm - m + 12) % 12; if (g < gap) { gap = g; best = k; } });
  return best;
})();
show(start);
arrows();
dark.addEventListener("change", () => { root.dataset.tone = DARK(SCENES[at]) ? "dark" : "light"; weather(SCENES[at]); });
still.addEventListener("change", () => { $("motion-note").hidden = !still.matches; show(at); });
document.addEventListener("visibilitychange", () => { if (document.hidden) clearTimeout(timer); else show(at); });
