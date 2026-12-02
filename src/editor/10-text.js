// The visual editor of the card (dev/EDITOR.md). This file is built into
// skyfolk-editor.js, which the card's editor shell (card/30-editor.js) loads
// only when somebody opens the card's editor. The editor reads only the
// `hass` object it is handed, makes no request and stores nothing; the only
// thing that persists is the configuration Home Assistant saves.
//
// ---------------------------------------------------------------- text
// Every string the editor shows, by key; {name} is a placeholder. English
// only for now, like the card: translating is a second table, not a rewrite.
// Show names stay as each show's facts write them.
const TEXT = {
  weather: "Weather",
  shows: "Shows",
  calendars: "Calendars",
  holidays: "Holidays",
  everydayShows: "Everyday shows",
  rhythm: "Rhythm",
  sky: "Sky",
  advanced: "Advanced",
  // form fields
  "label.entity": "Weather entity",
  "label.feels_like": "Colour the sky by the \"feels like\" temperature",
  "label.seasonal": "Shows on",
  "label.cultures": "Calendars",
  "label.seasonal_run": "Play for (min)",
  "label.seasonal_pause": "Rest for (min)",
  "label.intensity": "Animation strength",
  "label.band_strength": "Temperature colour strength",
  "label.phase_strength": "Dawn and dusk tint",
  "label.sun": "Sun entity",
  "help.entityAuto": "Empty: follows the first weather entity (now {id})",
  "help.entityNone": "Empty: follows the first weather entity (there is none now)",
  "help.feels_like": "Off: the plain temperature",
  "help.seasonal": "Off: no shows; the sky stays",
  "help.seasonal_run": "Minutes a show keeps playing in one go, 0.25 to 10",
  "help.seasonal_pause": "Minutes of rest between two runs, 0.5 to 240",
  "help.intensity": "Speed and strength of the sky's animation, 0.3 to 1.5",
  "help.band_strength": "How far the temperature pushes the colours, 0.5 to 1.6",
  "help.phase_strength": "Strength of the dawn and dusk tint, 0.3 to 1.5",
  "help.sun": "Its elevation sets the time of day; empty: sun.sun",
  "help.cultures": "Each calendar ticks its holidays in the list below",
  // the label line under "Shows"
  custom: "custom",
  customOf: "{name} (custom)",
  countHolidays: "{on} of {all} holidays",
  countEveryday1: "1 everyday show",
  countEveryday: "{n} everyday shows",
  // the lists
  search: "Search holidays…",
  searchLabel: "Search holidays",
  sort: "Sort",
  sortDate: "next date",
  sortName: "name",
  regions: "Region",
  regionAll: "All",
  regionNationwide: "Nationwide",
  checkAll: "Check all {n}",
  uncheckAll: "Uncheck all {n}",
  checkAllHint: "Ticks the holidays of this release.",
  backTo: "Back to {name}",
  backToNone: "Back to the calendars",
  shown: "{n} of {all} shown",
  changed: "changed",
  onNow: "ON NOW",
  preview: "Preview {name}",
  "part.lead": "Lead-up",
  "part.day": "The day",
  "part.after": "Afterglow",
  copyLink: "Copy preview link",
  daysAround: "{lead} before, {after} after",
  days1: "1 day",
  days: "{n} days",
  phasesFrom: "{part}: from {phase}",
  phasesOnly: "{part}: {phases} only",
  "partWord.lead": "the lead-up",
  "partWord.day": "the day",
  "partWord.after": "the afterglow",
  everydayWhen: "{when}, on days without a holiday",
  // the conditions of an everyday show, in words (its weather facts)
  "family.clear": "under a clear sky",
  "family.partly": "under a partly cloudy sky",
  "family.cloudy": "under a cloudy sky",
  "family.rain": "while it rains",
  "family.storm": "in a storm",
  "family.snow": "while it snows",
  "family.fog": "in fog",
  "family.exceptional": "in exceptional weather",
  "band.any": "when it feels {band}",
  "phase.any": "at {phase}",
  "condition.any": "while the weather is {condition}",
  whenever: "whenever the weather fits",
  or: "{list} or {last}",
  // weather states in words (Home Assistant's own names otherwise, "-" as a blank)
  "state.clear-night": "clear",
  "state.partlycloudy": "partly cloudy",
  "state.lightning-rainy": "stormy with rain",
  "state.snowy-rainy": "sleet",
  // the preview
  pending: "{name}, {part}, plays on the dashboard when you close this dialog.",
  cancel: "Cancel",
  copied: "Preview link copied.",
  showsOff: "Shows are switched off.",
  reducedNote: "Animations are turned off on this device (reduced motion), so the card plays no shows here and the sky stays still. The ▶ preview still plays, with motion forced, for one window. Other devices are not affected.",
  // what the editor cannot show
  unreadable: "This part was written by hand in a form the editor does not know; edit it in YAML.",
  alsoYaml: "Also set in YAML: {keys}",
};
// The text for key, with {name} placeholders filled in from vars.
const tr = (key, vars = {}) => String(TEXT[key] == null ? key : TEXT[key]).replace(/\{(\w+)\}/g, (m, k) => (vars[k] == null ? m : String(vars[k])));
