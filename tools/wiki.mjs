// Writes wiki pages (GitHub Markdown) from one country's holiday research:
// one country page and one page per holiday.
//
//   node tools/wiki.mjs <holidays.json> <output folder>
//
// Only the public fields named in this file are read. Sensitivity notes,
// about.not_said, wording notes, evidence, the timeline, lengths, scores,
// and the skipped and unverified lists are never printed. Hand-written
// wording for a country is in tools/wiki/<country>.json. A text that still
// holds a research note stops the script, so it gets its wording there.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const [input, out] = process.argv.slice(2);
if (!input || !out) { console.error("usage: node tools/wiki.mjs <holidays.json> <output folder>"); process.exit(2); }
const data = JSON.parse(fs.readFileSync(input, "utf8"));
const { country } = data;
const cfgFile = path.join(REPO, "tools", "wiki", `${country.id}.json`);
const cfg = { when: {}, replace: [], no_gloss: [], no_why: {}, source_title: {}, ...(fs.existsSync(cfgFile) ? JSON.parse(fs.readFileSync(cfgFile, "utf8")) : {}) };
const shows = new Set(fs.readdirSync(path.join(REPO, "src", "seasons")).map((f) => f.replace(/\.js$/, "")));
const sources = new Map(data.sources.map((s) => [s.id, s]));

const problems = [];
const NOTE = /\bs\d{1,3}\b|\b(the|a|this) (show|card)\b|sample dates?|pages? read\b|not found|not sourced|nothing sourced|maintainer|researcher|not drawn|completion pass|\bthe rule\b/i;
const usedFixes = new Set();
function text(t, where) {
  let r = String(t).trim();
  cfg.replace.forEach((f, i) => { if (where.startsWith(`${f.id}/`) && r.includes(f.from)) { r = r.replace(f.from, f.to); usedFixes.add(i); } });
  if (NOTE.test(r)) problems.push(`${where}: research note in "${r}"`);
  return r.replace(/([*_`<>|[\]])/g, "\\$1");
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const cc = country.iso.toLowerCase();
const showId = (h) => (h.id.endsWith(`-${cc}`) ? h.id : `${h.id}-${cc}`);
const page = (h) => `${country.name}-${h.names.public.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
const where = (h) => {
  const label = h.region_label.length ? h.region_label.join(", ") : "nationwide";
  return cap(text(h.lives_in && h.lives_in.length < 60 ? `${h.lives_in} (${label})` : label, `${h.id}/where`));
};

const D = (iso, add = 0) => { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + add); return d; };
const fmt = (d, o) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }).format(d);
const span = (iso, days, wd) => {
  const o = { ...(wd ? { weekday: "long" } : {}), day: "numeric", month: "long" };
  if (days < 2) return fmt(D(iso), o);
  const [a, b] = [D(iso), D(iso, days - 1)];
  return `${!wd && a.getUTCMonth() === b.getUTCMonth() ? a.getUTCDate() : fmt(a, o)} to ${fmt(b, o)}`;
};

// A reason needs two independent publishers; with one, the custom is
// described and not explained.
const independent = (ids) => new Set(ids.map((i) => sources.get(i)).filter((s) => s && s.counts !== false && !s.derived_from).map((s) => s.publisher)).size;

function holiday(h) {
  const cited = [];
  const cite = (ids) => {
    const n = [...new Set(ids)].map((id) => {
      if (!sources.has(id)) problems.push(`${h.id}: unknown source ${id}`);
      if (!cited.includes(id)) cited.push(id);
      return cited.indexOf(id) + 1;
    }).sort((a, b) => a - b);
    return n.length ? ` <sup>${n.join(", ")}</sup>` : "";
  };
  const L = [];
  const days = h.date.rule.days ?? 1;
  const has = shows.has(showId(h));
  L.push(`# ${text(h.names.public, `${h.id}/name`)}`, "", `**${text(h.names.english, `${h.id}/english`)}** · [${country.name}](${country.name})`, "");
  L.push(text(h.about.summary, `${h.id}/summary`) + cite(h.about.sources), "");
  L.push("| | |", "|---|---|");
  L.push(`| **When** | ${text(cfg.when[h.id] ?? h.date.text, `${h.id}/when`)}${cite(h.date.sources)} |`);
  L.push(`| **Where** | ${where(h)} |`);
  L.push(`| **Public holiday** | ${h.public_holiday === true ? (h.scope === "regional" ? "Yes, locally" : "Yes") : h.public_holiday === "some_regions" ? "In some regions" : "No"} |`);
  if (h.greeting) L.push(`| **Greeting** | ${text(h.greeting.text, `${h.id}/greeting`)} |`);
  L.push(`| **Skyfolk show** | ${has ? `Yes, \`${showId(h)}\`` : "Not yet"} |`, "");

  L.push("## Customs", "");
  for (const a of h.actions) {
    const at = `${h.id}/${a.id}`;
    let t = text(a.public_text, at);
    if (a.support !== "two" && !/\bone (source|publisher)\b/i.test(t)) t = `One source says: ${t}`;
    // The text was written to follow a scene ("This is Luilak: before dawn…").
    t = t.replace(/^(?:This is|These are) [^:.]{1,60}: (.)/, (_, c) => c.toUpperCase());
    let head = "";
    if (a.local_name) {
      const gloss = cfg.no_gloss.includes(at) ? "" : text(a.local_name.gloss.replace(/^"([^"]*)"$/, "$1").replace(/[()]/g, ""), at);
      head = `**${cap(text(a.local_name.term, at))}**${gloss ? ` (${gloss})` : ""}. `;
    }
    L.push(`- ${head}${t}${cite(a.sources)}`);
    if (a.why && !(at in cfg.no_why) && a.support === "two" && independent(a.why_sources) >= 2) L.push(`  <br>*Why:* ${text(a.why, `${at}/why`)}${cite(a.why_sources)}`);
  }
  L.push("");

  const names = [
    ...h.about.day_names.map((n) => [n.local, n.gloss, n.sources]),
    ...h.names.also.filter((n) => !h.about.day_names.some((d) => d.local.toLowerCase() === n.name.toLowerCase())).map((n) => [n.name, n.where, n.sources, true]),
  ].filter(([n]) => n !== h.names.public || h.about.day_names.length > 1);
  if (names.length) {
    L.push("## Names", "");
    for (const [n, g, s, other] of names) {
      const note = text(g, `${h.id}/names`).replace(/^nationwide( |$)/, "").replace(/^\((.*)\)$/, "$1").replace(/ \((.*)\)$/, ", $1");
      L.push(`- **${text(n, `${h.id}/names`)}**${!note ? "" : other ? ` (${note})` : `: ${note}`}${cite(s ?? [])}`);
    }
    L.push("");
  }

  const y = Object.entries(h.date.sample_dates);
  // A plain fixed date needs no calendar; every other date worked out from
  // its rule alone is marked.
  const calc = (v) => h.date.rule.type !== "fixed" && !/^s\d+$/.test(v.checked);
  L.push("## Dates", "", "| Year | Date |", "|---|---|");
  for (const [yr, v] of y) L.push(`| ${yr} | ${span(v.date, days, true)}${calc(v) ? " \\*" : ""} |`);
  L.push("");
  if (y.some(([, v]) => calc(v))) L.push("\\* Calculated from the rule, not checked against a published calendar.", "");
  const calendars = [...new Set(y.map(([, v]) => v.checked).filter((c) => /^s\d+$/.test(c)))];
  if (calendars.length) L.push(`${y.some(([, v]) => calc(v)) ? "The other dates are" : "Dates"} checked against a published calendar or programme.${cite(calendars)}`, "");

  L.push("## Sources", "");
  cited.forEach((id, i) => {
    const s = sources.get(id);
    const title = (cfg.source_title[id] ?? s.title).replace(/([*_`<>|[\]])/g, "\\$1");
    const gone = s.reread_failed || !/^https:\/\//.test(s.url);
    L.push(`${i + 1}. ${s.publisher}: ${gone ? `${title} (page no longer available)` : `[${title}](${s.url.replace(/\(/g, "%28").replace(/\)/g, "%29")})`}`);
  });
  L.push("", "---", "", `*In our own words, from the sources above. Something wrong or missing? [Open an issue](https://github.com/basile-done/skyfolk/issues).*`, "");
  return L.join("\n");
}

function countryPage(files) {
  const all = [...data.national, ...data.regional];
  const year = Object.keys(all[0].date.sample_dates)[0];
  const made = all.filter((h) => shows.has(showId(h))).length;
  const table = (list) => ["| Holiday | " + year + " | Where | Show |", "|---|---|---|---|",
    ...[...list].sort((a, b) => a.date.sample_dates[year].date.localeCompare(b.date.sample_dates[year].date))
      .map((h) => `| [${text(h.names.public, h.id)}](${files.get(h)})<br>${text(h.names.english, h.id)} | ${span(h.date.sample_dates[year].date, h.date.rule.days ?? 1)} | ${where(h)} | ${shows.has(showId(h)) ? "Yes" : "–"} |`)];
  return [`# ${country.name}`, "", `${all.length} holidays and customs, each with its dates, what people do, the reasons the sources give, and the sources themselves. ${made} of them have a Skyfolk show.`, "",
    ...(cfg.intro ? [text(cfg.intro, "country/intro"), ""] : []),
    "## Kept nationwide", "", ...table(data.national), "", "## Regional and community", "", ...table(data.regional), ""].join("\n");
}

const files = new Map();
for (const h of [...data.national, ...data.regional]) {
  const f = page(h);
  if ([...files.values()].includes(f)) problems.push(`two pages named ${f}`);
  files.set(h, f);
}
const pages = [[country.name, countryPage(files)], ...[...files].map(([h, f]) => [f, holiday(h)])];
cfg.replace.forEach((f, i) => { if (!usedFixes.has(i)) problems.push(`tools/wiki/${country.id}.json: "${f.from}" no longer occurs`); });
if (problems.length) { console.error(`Nothing written.\n${problems.join("\n")}`); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
for (const [f, md] of pages) fs.writeFileSync(path.join(out, `${f}.md`), md);
console.log(`${pages.length} pages in ${out}`);
