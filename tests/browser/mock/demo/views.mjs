// The demo dashboards as data: an invented home. Sections are rooms; cards
// are { type, cols, rows?, … } (rows default: tile = 1 + features, the others
// as in cards.mjs). A value that depends on the ambience is a function of it.
// People: Robin and Juno. No brands, places or clock times.

const T = (cols, icon, name, state, color, more = {}) => ({ type: "tile", cols, icon, name, state, color, ...more });
const slider = (value) => ({ type: "slider", value });
const modes = (on, ...icons) => ({ type: "modes", options: icons.map((icon) => ({ icon, on: icon === on })) });
const buttons = (...icons) => ({ type: "buttons", options: icons.map((icon) => ({ icon })) });
const minus = (v) => (v < 0 ? "−" + Math.abs(v).toFixed(1) : v.toFixed(1)); // U+2212 for negative values
const ALARM = T(12, "shield", "Alarm", "Armed home", "green", { features: [modes("home", "home", "away", "night", "lock-open")] });

const home = { tab: "Home", sections: [
  { title: "Living room", icon: "sofa", badges: [{ icon: "thermometer", text: "21.6 °C" }, { icon: "humidity", text: "46 %" }], cards: [
    T(6, "lamp", "Floor lamp", "On · 60 %", "amber"),
    T(6, "plug", "TV socket", "On", "amber"),
    T(12, "ceiling", "Ceiling light", "On · 80 %", "warm", { features: [slider(0.8)] }),
    { type: "media", cols: 12, name: "Living room speaker", title: "Rainy Day Mix", subtitle: "Playlist · 4 of 18", playing: true, volume: 0.35 },
    { type: "graph", cols: 12, rows: 3, name: "Living room climate", icon: "thermometer", series: [
      { seed: 11, base: 21.4, amp: 0.9, color: "deep-orange", value: "21.6", unit: "°C" },
      { seed: 12, base: 46, amp: 4, color: "blue", value: "46", unit: "%" }] },
    T(12, "snowflake", "Air conditioner", "Cool · 24 °C", "blue", { features: [modes("snowflake", "power", "snowflake", "flame", "fan", "auto"), { type: "target", text: "24 °C" }] }),
    { type: "tv", cols: 6, name: "Living room TV", state: "On · Nature film", icon: "tv", color: "default", buttons: ["power", "vol-down", "vol-up"] },
    { type: "tv", cols: 6, name: "Games console", state: "Standby", icon: "console", color: "default", buttons: ["power", "prev", "next"] },
    T(6, "humidity", "Mist diffuser", "On · 45 %", "blue"),
    T(6, "bolt", "Media corner", "84 W", "default"),
  ] },
  { title: "Dining area", icon: "pot", badges: [{ icon: "thermometer", text: "22.1 °C" }], cards: [
    T(6, "bulb", "Worktop lights", "Off", "inactive"),
    T(6, "coffee", "Coffee maker", "On", "amber"),
    { type: "thermostat", cols: 12, name: "Heating", mode: "Heating", color: "deep-orange", target: 22, current: 21.4, min: 7, max: 30 },
    T(6, "cooler", "Refrigerator", "4.1 °C", "default"),
    T(6, "freezer", "Freezer", "−18.4 °C", "default"),
    { type: "gauge", cols: 6, name: "Power now", value: 1.24, max: 6, text: "1.24 kW", color: "green" },
    { type: "gauge", cols: 6, name: "Humidity", value: 52, max: 100, text: "52 %", color: "blue" },
    { type: "graph", cols: 12, rows: 3, name: "Appliance power", icon: "bolt", series: [{ seed: 21, base: 0.9, amp: 0.7, color: "amber", value: "1.24", unit: "kW" }] },
    T(12, "dishwasher", "Dishwasher", "Running · 42 min left", "blue"),
    T(6, "door-closed", "Pantry door", "Closed", "inactive"),
    T(6, "fan", "Extractor fan", "Off", "inactive"),
  ] },
  { title: "Hallway", icon: "door", badges: [{ icon: "person", text: "1 home" }], cards: [
    T(6, "lock", "Door lock", "Locked", "green"),
    T(6, "door-closed", "Front door", "Closed", "inactive"),
    { type: "picture", cols: 12, scene: "porch", name: "Porch camera", state: "Idle" },
    T(6, "bell", "Door chime", "Pressed 14 min ago", "default"),
    T(6, "person", "Robin", "Home", "green", { avatar: { text: "R", color: "#7aa7c7" } }),
    T(6, "person", "Juno", "Away", "inactive", { avatar: { text: "J", color: "#c79a7a" } }),
    T(6, "motion", "Hallway motion", "Clear", "inactive"),
    ALARM,
    T(12, "vacuum", "Robot vacuum", "Docked · 100 %", "teal", { features: [buttons("play", "pause", "dock", "locate")] }),
    T(6, "bulb", "Hallway light", "Off", "inactive"),
    T(6, "siren", "Siren", "Off", "inactive"),
  ] },
  { title: "Loft", icon: "bed", badges: [{ icon: "thermometer", text: "19.8 °C" }], cards: [
    T(6, "lamp", "Bedside lamp", "Off", "inactive"),
    T(6, "bulb", "Wardrobe light", "On · 30 %", "amber"),
    T(12, "blinds", "Blinds", "Open · 70 %", "blue", { features: [slider(0.7)] }),
    T(12, "moon", "Scene", "Reading", "default", { features: [{ type: "select", text: "Reading" }] }),
    { type: "graph", cols: 12, rows: 2, name: "Loft temperature", icon: "thermometer", series: [{ seed: 31, base: 19.6, amp: 0.8, color: "deep-orange", value: "19.8", unit: "°C" }] },
    T(12, "sun", "Wake-up brightness", "40 %", "amber", { features: [slider(0.4)] }),
    T(12, "fan", "Air purifier", "On · 33 %", "cyan", { features: [slider(0.33)] }),
    { type: "tv", cols: 6, name: "Loft TV", state: "Off", icon: "tv", color: "inactive", buttons: ["power", "vol-down", "vol-up"] },
    { type: "gauge", cols: 6, name: "CO₂ level", value: 620, max: 2000, text: "620 ppm", color: "green" },
  ] },
  { title: "Bathroom and laundry", icon: "droplet", badges: [{ icon: "humidity", text: "61 %" }], cards: [
    T(6, "bulb", "Mirror light", "Off", "inactive"),
    T(6, "flame", "Towel rail", "On", "amber"),
    { type: "ring", cols: 6, name: "Washing machine", done: 5, color: "blue", value: "18", line: "min left · Rinse" },
    { type: "ring", cols: 6, name: "Toothbrush", done: 6, color: "teal", value: "72 %", line: "Battery" },
    T(6, "leak", "Leak sensor", "Dry", "inactive"),
    T(6, "boiler", "Boiler", "48 °C", "default"),
    { type: "graph", cols: 12, rows: 3, name: "Bathroom humidity", icon: "humidity", series: [{ seed: 41, base: 58, amp: 9, color: "blue", value: "61", unit: "%" }] },
    T(12, "fan", "Bathroom fan", "On · 50 %", "cyan", { features: [slider(0.5)] }),
  ] },
  { title: "Nursery", icon: "moon", badges: [{ icon: "thermometer", text: "20.3 °C" }], cards: [
    T(6, "lamp", "Night light", "On · 10 %", "warm"),
    T(6, "window", "Window", "Closed", "inactive"),
    { type: "picture", cols: 12, scene: "nursery", name: "Nursery camera", state: "Idle" },
    T(12, "speaker", "White noise", "Playing · Rain", "light-blue", { features: [slider(0.2)] }),
    { type: "gauge", cols: 6, name: "Temperature", value: 20.3, max: 30, text: "20.3 °C", color: "green" },
    { type: "gauge", cols: 6, name: "Humidity", value: 49, max: 100, text: "49 %", color: "blue" },
    T(12, "cloud", "Air quality", "Good", "green"),
  ] },
] };

// Each section opens with a card whose lower edge is a picture-free strip
// (buttons, a slider, lines), not text: the show's characters stand on the
// second row and reach up over the bottom of the card above.
const outside = { tab: "Outside", sections: [
  { title: "Garden", icon: "tree", cards: [
    T(12, "mower", "Robot mower", "Docked", "teal", { features: [buttons("play", "pause", "dock")] }),
    { type: "picture", cols: 12, scene: "garden", name: "Garden camera", state: "Idle" },
    T(6, "thermometer", "Outside air", (amb) => (amb.temp == null ? "Unavailable" : `${minus(amb.temp)} °C`), "default"),
    T(6, "sprinkler", "Lawn sprinkler", "Closed", "inactive"),
    { type: "graph", cols: 12, rows: 3, name: "Soil moisture", icon: "droplet", series: [{ seed: 51, base: 40, amp: 6, color: "teal", value: "38", unit: "%" }] },
  ] },
  { title: "Driveway and garage", icon: "garage", cards: [
    T(12, "charger", "Car charger", "Charging · 7.2 kW · limit 80 %", "green", { features: [slider(0.8)] }),
    { type: "picture", cols: 12, scene: "driveway", name: "Driveway camera", state: "Idle" },
    T(6, "plug", "Outdoor socket", "Off", "inactive"),
    T(6, "lock", "Side gate", "Locked", "green"),
    T(6, "bulb", "Driveway lights", "Off", "inactive"),
    T(6, "motion", "Driveway motion", "Detected", "amber"),
    T(12, "garage", "Garage door", "Closed", "inactive", { features: [buttons("arrow-up", "stop", "arrow-down")] }),
  ] },
  { title: "Energy", icon: "bolt", cards: [
    { type: "graph", cols: 12, rows: 3, name: "Solar and use", icon: "sun", series: [
      { seed: 62, base: 2, amp: 1.4, color: "orange", value: "2.1", unit: "kW" },
      { seed: 63, base: 1.1, amp: 0.6, color: "primary", value: "1.2", unit: "kW" }] },
    { type: "gauge", cols: 6, name: "Solar now", value: 2.1, max: 5, text: "2.1 kW", color: "orange" },
    { type: "gauge", cols: 6, name: "Home battery", value: 76, max: 100, text: "76 %", color: "green" },
    T(6, "sun", "Solar today", "11.2 kWh", "orange"),
    T(6, "meter", "Used today", "8.6 kWh", "default"),
    { type: "bars", cols: 12, name: "Energy today", icon: "chart", value: "8.6", unit: "kWh", seed: 61, base: 0.36, amp: 0.3, highlight: [10, 15] },
    T(6, "bolt", "Grid", "Exporting 0.9 kW", "purple"),
    T(6, "water", "Water today", "124 L", "cyan"),
  ] },
  { title: "Security", icon: "shield", cards: [
    ALARM,
    T(6, "siren", "Siren", "Off", "inactive"),
    T(6, "smoke", "Smoke detector", "Clear", "inactive"),
    { type: "stack", cols: 12, rows: 4, title: "Doors and windows", cards: [
      T(12, "door-closed", "Front door", "Closed", "inactive"),
      T(12, "door-open", "Patio door", "Open", "amber"),
      T(12, "window", "Dining window", "Closed", "inactive")] },
    T(12, "home", "Hub software", "Up to date", "inactive"),
  ] },
  { title: "Terrace", icon: "sun", cards: [
    T(6, "bulb", "Terrace lights", (amb) => (amb.night ? "On · 40 %" : "Off"), (amb) => (amb.night ? "amber" : "inactive")),
    T(6, "flame", "Patio heater", "Off", "inactive"),
    T(12, "blinds", "Awning", "Open · 60 %", "blue", { features: [slider(0.6)] }),
    { type: "media", cols: 12, name: "Terrace speaker", title: "Summer Evening", subtitle: "Album · 2 of 11", playing: false, volume: 0.5 },
  ] },
  { title: "Family", icon: "person", cards: [
    T(6, "phone", "Robin's phone", "Home", "green"),
    T(6, "phone", "Juno's phone", "Away", "inactive"),
    { type: "ring", cols: 6, name: "Car battery", done: 6, color: "green", value: "78 %", line: "Range 310 km" },
    { type: "ring", cols: 6, name: "E-bike battery", done: 4, color: "teal", value: "52 %", line: "Charging" },
  ] },
] };

export const VIEWS = { home, outside };
