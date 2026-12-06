// The about files (docs/DECISIONS.md, "About files"; dev/SEASONS.md, "The
// about file"): each src/about/<id>.json checked (its keys, lengths, plain
// text, scenes named and used, every day and phase of the show's date rule
// covered) and held against the show's own code (the guard against drift);
// the shows still without one (listed, not failing); the build of the
// files and the core's loader; and what the today card's dialog makes of
// them (matching, merged phases, before dawn and night, shows taking turns,
// shows hidden behind, the weather sentence, the closing note, the short
// view when a file is missing or of another version).
import { test, describe, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { isDeepStrictEqual } from "node:util";
import os from "node:os";
import path from "node:path";
import { T } from "./env.mjs";
import { aboutFiles, aboutProblems, buildFiles, seasonFiles, ABOUT_PREFIX, ABOUT_RULES, ABOUT_WARN_KB, isAboutFile, isShowFile, isHelperFile } from "../../dev/build.mjs";

const { DAY, makeSeason, DATE, ABOUT } = T;
const api = await T.TODAY.load();
const P = api.pure;
const FILES = aboutFiles();
const BUILT = buildFiles(), BUILT_DEV = buildFiles({ dev: true, stamp: "+abc" });
const IDS = seasonFiles().map((s) => s.id);
const CELLS = [["small", "night", true], ["dawn", "dawn", true], ["morning", "morning", true], ["afternoon", "afternoon", false], ["dusk", "dusk", false], ["night", "night", false]];
const list = (v) => (v == null ? v : [].concat(v));

// Every beat a show's date rule gives in these years (an even and an odd
// year at least; four, so moving dates such as Easter fall differently):
// [{ n, y, beat }], one per part, day and year parity. An everyday show has
// no date: its beat is the core's for a weather moment (forcedBeat), on a
// day of an even and an odd year.
function beatsOf(s, years = [2027, 2028, 2029, 2030]) {
  const out = [], seen = new Set();
  if (s.kind === "weather") return years.slice(0, 2).map((y) => { const n = DAY.num(y, 1, 15); return { n, y, beat: T.forcedBeat(s, n) }; });
  for (const y of years) for (let n = DAY.num(y, 1, 1); n < DAY.num(y + 1, 1, 1); n++) {
    const [b] = T.resolveAll(n, [s]);
    if (!b) continue;
    const key = [b.part, b.dayIndex, b.daysToDay, b.daysFromDay, y % 2].join(",");
    if (!seen.has(key)) { seen.add(key); out.push({ n, y, beat: b }); }
  }
  return out;
}
// A show's context on a day and in a cell, as the card hands it (seasonCtx
// and the beat), in mild, clear weather.
const ctxOf = (n, b, phase, rising) => ({
  date: DAY.date(n), condition: "sunny", family: "clear", band: "mild", phase, phaseBy: "sun", rising, noon: false, wet: 0, temperature: 18, feelsLike: 18, dark: phase === "night",
  part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, daysToDay: b.daysToDay, daysFromDay: b.daysFromDay,
});

// The guard against drift: which scenes the show's code plays in a context,
// under the about file's names. → { scenes, turns }: scenes as a list (the
// first opens, the others follow); turns: several sequences of a window
// were read (scenes that take turns, or that follow once the date remembers
// what played), so the text may give them in any order.
//
// By default from the show's pure choices, called once: plan(ctx) with a
// `scene` (and an `opener`, which plays first), else sceneOf(ctx). Per show,
// from each about file's "where each line comes from" notes and the code:
//   CALLS[id](ctx) → the calls of a window, [ctx, ...arguments] each: its
//     sequences (seqs), what the date remembers as scenes play (chain, or
//     the show's own marked), or the sun's noon hour.
//   RENAME[id] → { code scene: text scene }, where a draft names a scene
//     otherwise, folds several code scenes into one or splits one by what
//     the plan says (a function of the plan and the context).
//   ADAPT[id](ctx) → the text's scenes, for a plan of another shape (no
//     `scene`, or the scene's beats in other fields): read from its fields.
//   HAND[id](ctx) → the same for a show without a pure plan or sceneOf
//     (NO_PLAN), mapped by hand from its play() and pure helpers.
// Every entry of ADAPT and HAND is a hand map: it repeats what the code
// does and must follow it when the code changes.
const I = (id) => T.season(id).internals || {};
const seqs = (n) => (ctx) => Array.from({ length: n }, (_, i) => [ctx, i]);
const steps = (n) => (ctx) => Array.from({ length: n }, (_, step) => [ctx, { step }]);
// A date that remembers what played, from fresh: each scene leaves
// done[scene] in the memory and the show plans again, until a scene leaves
// nothing new.
const chain = (id, done) => (ctx) => {
  const out = [];
  let st = {};
  for (let i = 0; i < 8; i++) {
    out.push([ctx, st]);
    const d = done[I(id).plan(ctx, st).scene];
    if (!d || Object.entries(d).every(([k, v]) => st[k] === v)) break;
    st = { ...st, ...d };
  }
  return out;
};
// The same with the show's own marked(st, scene), for n sequences.
const marking = (id, n) => (ctx) => {
  const { plan, marked } = I(id), out = [];
  let st = {};
  for (let i = 0; i < n; i++) { out.push([ctx, st]); st = marked(st, plan(ctx, st).scene); }
  return out;
};
const CALLS = Object.freeze({
  "a-festa-pt": seqs(2),
  "armindeni": (ctx) => [[ctx, { laid: false }], [ctx, { laid: true, up: true }]],
  "bozic-rs": (ctx) => [[ctx, 0, null], [ctx, 1, { cut: true, lit: true }], [ctx, 2, { cut: true, lit: true }]],
  "dauwtrappen-nl": steps(3),
  // the noon hour (ctx.noon) starts at solar noon, when the sun stops rising: the afternoon
  "dia-da-espiga-pt": (ctx) => (ctx.phase === "afternoon" ? [[{ ...ctx, noon: true }], [ctx]] : [[ctx]]),
  "easter-us": chain("easter-us", { nests: { made: true, filled: true }, leave: { basket: true, hidden: true, filled: true }, hunt: { found: true } }),
  "jour-de-l-an-fr": marking("jour-de-l-an-fr", 3),
  "maios-pt": steps(2),
  "new-year-us": chain("new-year-us", { lit: { lit: true }, drop: { dropped: true } }),
  "noel-fr": seqs(2),
  "nova-godina-rs": chain("nova-godina-rs", { mraz: { came: true }, midnight: { struck: true } }),
  "ostern-de": chain("ostern-de", { pile: { pile: 99 }, light: { lit: true }, hide: { hidden: true }, hunt: { found: true } }),
  "oud-en-nieuw-nl": marking("oud-en-nieuw-nl", 2),
  "paques-fr": chain("paques-fr", { leave: { gone: true }, return: { back: true }, hunt: { found: true } }),
  "pasen-nl": chain("pasen-nl", { paint: { painted: 99 }, hide: { hidden: true }, breakfast: { sliced: true }, hunt: { found: true } }),
  "poisson-d-avril-fr": seqs(2),
  "sambra-oilor": steps(2),
  "santo-antonio-pt": seqs(2),
  "silvester-de": marking("silvester-de", 3),
  "weihnachten-de": chain("weihnachten-de", { wreath: { wreathLit: true }, door: { opened: true } }),
});
const RENAME = Object.freeze({
  "armindeni": { carry: (p) => (p.sprigsGrow ? "sprigs" : "carry"), pass: (p) => (p.sprigsGrow ? "sprigs" : "carry"), feast: (p, ctx) => (ctx.phase === "night" ? "nightrest" : p.dew ? "dew" : "feast"), home: "fold", wait: "wilt" },
  "caretos-pt": { scrollHome: "home", outDoor: "out", knockOut: "out", run2: "run", visitIn: "visit", leapIn: "visit", lastRound: "visit", glow: "lamps", gathering: "scroll", pegQuiet: "rest" },
  "dia-da-espiga-pt": { hora: "hour" },
  "dierendag-nl": { wake: "treats", home: "dinner" },
  "dragobete": { court: (p) => (p.sing ? "court" : "roost") },
  "easter-us": { calm: "hats", look: "nests", watch: "leave", basket: "hunt", evening: "hare", night: "hare" },
  "festa-da-coca-pt": { fightHome: "home" },
  "florii": { gather: (p) => (p.gather ? "gather" : "twigs"), tuck: (p) => (p.greet ? "tuck" : "night") },
  "fogaceiras-pt": { firstLoaf: "bake" },
  "groundhog-day-us": { day: (p) => (p.dusk ? "bed" : "day") },
  "independence-day-us": { string: "bunting", wait: "blanket", check: (p, ctx) => (ctx.rising === true ? "lantern" : "check"), parade: (p, ctx) => (ctx.phase === "dawn" ? "forms" : "parade") },
  "karneval-de": { ties: (p) => (p.home ? "home" : "ties"), parade: (p) => ({ small: "float", great: "great" })[p.float] || "parade", "last-parade": "last", "take-down": "takedown", purse: (p) => (p.fish ? "fish" : "purse") },
  "maios-pt": { last: "cards" },
  "opt-martie": { draw: (p) => (p.hide ? "hide" : "draw"), "vase-night": "vaseNight" },
  "ostern-de": { light: "fire", bread: "fire", watch: "hide", basket: "hunt", evening: "hare", night: "hare" },
  "paques-fr": { calm: (p, ctx) => (ctx.part !== "lead" || ctx.daysToDay < 2 ? "empty" : p.belfry === I("paques-fr").BELLS ? "bells" : "away"), leave: "away", return: "back", basket: "hunt" },
  "pasen-nl": { dry: "paint", watch: "hide", breakfast: "loaf", basket: "hunt", evening: "hare", night: "hare" },
  "paste": { paint: (p) => (p.characters ? "paint" : "quiet"), knock: (p) => (p.characters ? "knock" : "table"), "hunt-night": "huntNight" },
  "premier-mai-fr": { home: "glass", stall: "seller", last: "lastSprig" },
  "prvi-maj-rs": { pitch: (p) => (p.goIn ? "tent" : "pitch"), neighbours: (p) => (p.goIn ? "tent" : "pitch"), feast: (p, ctx) => (ctx.dayIndex >= 1 ? "slow" : "feast"), quiet: "camp", pack: "strike", home: "strike" },
  "sambra-oilor": { build: "fold", eve: (p) => (p.eve === "gate" ? "eve" : "fire"), meal: (p) => (p.quiet ? "supper" : "meal"), pasture: (p) => (p.beat === "camp" ? "camp" : "pasture") },
  "santo-antonio-pt": { olhar: "look", medir: "altar", forrar: "altar", flores: "altar", pires: "saucer", primeira: "saucer", chegada: "street", festoes: "street", mesa: "street", pao: "street", brasas: "grill", arraial: "grill", almoco: "grill", caminho: "brides", noivos: "brides", manjerico: "basil", cheirar: "basil", juntar: "gather", marcha: "march", regresso: "march", contar: "count", feriado: "count", fim: "end" },
  "sao-joao-pt": { moss: "build", casas: "build", figuras: "build", agua: "water", vespera: "water", ervas: "herbs", feira: "taps", toques: "taps", manjerico: "fire", noite: "night", madrugada: "still", nascer: "sunrise", manha: "home", visita: "home", casa: "home", depois: "after" },
  "vaskrs-rs": { first: "guardian", calm: "shelf", dye: "dyeing", evening: "held", visit: "guest", home: "walkHome" },
  "vinte-e-cinco-de-abril-pt": { fill: "jar", pin: "buttonhole", avenue: "walk", home: "last", sill: "window" },
  "weihnachten-de": { candles: "wreath" },
});
const ADAPT = Object.freeze({
  // hand map: one scene for the window, the cat with the fireflies, while the show fits (plan's beat); none otherwise
  "fireflies": (ctx) => (I("fireflies").plan(ctx).beat ? "cat" : null),
  // hand map: the eve's show, Santa, then the dancers of the day (and the far sleigh going home on the 26th)
  "christmas": (ctx) => { const p = I("christmas").plan(ctx); return p.show === "dancers" ? [...p.team.filter((w) => w === "capra" || w === "ursul"), ...(p.far ? ["home"] : [])] : p.show; },
  // hand map: the plan's parts (making, the bed, the nod, the raft) by day
  "caloianul": (ctx) => { const p = I("caloianul").plan(ctx); return p.making ? "make" : p.raft ? (ctx.part === "after" ? "pie" : "float") : p.nod ? "wait" : p.bed ? "lay" : undefined; },
  // hand map: the scene, and on the day the phase's beat (extra) in its place
  "cucii": (ctx) => { const p = I("cucii").plan(ctx, () => 0.5); return typeof p.extra === "string" ? p.extra : p.scene; },
  // hand map: the beat (chance at its middle); coil-try is the text's try
  "lazarelul": (ctx) => { const b = I("lazarelul").plan(ctx, () => 0.5).beat; return b === "coil-try" ? "try" : b; },
  // hand map: the sprigs and the crown (weave, and the hanging at dusk on the eve: crownAt) over the
  // flowers' stages (bloomAt: none and all tied) and two sequences
  "maias-pt": (ctx) => {
    const { sceneOf, bloomAt, crownAt } = I("maias-pt"), cap = bloomAt(ctx.part, ctx.phase, ctx.rising, 3)[1], out = [];
    if (crownAt(ctx.part, ctx.phase, ctx.rising) === "hang") out.push("crown");
    for (const bloom of [0, cap]) for (const step of [0, 1]) { const k = sceneOf(ctx, { step, bloom }), v = { weave: "crown", last: "tie", check: "tie" }[k] || k; if (!out.includes(v)) out.push(v); }
    return { scenes: out, turns: true };
  },
  // hand map: the cord (tie on the eve), the swallow and the coat on 1 March, the coats, the last on the 9th, the stork
  "martisor": (ctx) => { const p = I("martisor").plan(ctx); return p.part === "lead" ? (p.tie ? "tie" : "twist") : p.part === "day" ? (p.martisor ? ["swallow", "coat"] : p.mucenici ? "last" : "coat") : "stork"; },
  // hand map: the day's beat (chance at its middle)
  "maslenita": (ctx) => I("maslenita").plan(ctx, () => 0.5).beat,
  // hand map: the eve's beats (cut, fill, the ready bundle, the lantern at night), the smock on the day, the share-out
  "paparuda": (ctx) => {
    const p = I("paparuda").plan(ctx), ph = ctx.phase;
    if (ctx.part === "lead") return ph === "night" ? "lantern" : p.bundle ? "ready" : [...(p.cut ? ["cut"] : []), ...(p.fill ? ["fill"] : [])];
    if (ctx.part === "day") return ph === "night" ? "night" : { "leaves-on": "dress", "leaves-off": "undress" }[p.smock] || "dance";
    return "share";
  },
  // hand map: the table's scene; the litter crosses once a window, then the boats (play: P.scene "cross" with st.crossed)
  "senhora-da-agonia-pt": (ctx) => { const k = I("senhora-da-agonia-pt").plan(ctx).scene; return k === "cross" ? ["cross", "boats"] : { nightdrum: "parade", stencil: "lay", tidy: "watch" }[k] || k; },
  // hand map: the hives, the cloud on the eve, the chariot and the shared honey, the scorch, the hives taken away
  "sf-ilie": (ctx) => { const p = I("sf-ilie").plan(ctx); return ctx.part === "lead" ? (p.cloud ? "cloud" : "bees") : ctx.part === "day" ? ["chariot", ...(p.share ? ["honey"] : [])] : p.scorch ? "trail" : "away"; },
  // hand map: no verdict at night; the look on the first day, again on the second
  "sretenje-rs": (ctx) => { const p = I("sretenje-rs").plan(ctx); return p.verdict === "none" ? "night" : p.entry === "second" ? "again" : "look"; },
  // hand map: the furrow, the gate's poles on the eve, the procession and the dance, the poles home
  "tanjaua": (ctx) => { const p = I("tanjaua").plan(ctx); return ctx.part === "lead" ? (p.gate ? "dress" : "furrow") : ctx.part === "day" ? [...(p.procession ? ["procession"] : []), ...(p.dance ? ["dance"] : [])] : "home"; },
  // hand map: the kite (drag, hop) on the eve, the play, the fetch on the last day
  "unu-iunie": (ctx) => { const p = I("unu-iunie").plan(ctx); return ctx.part === "lead" ? p.kite : ctx.part === "day" ? "play" : p.show.includes("fetch") ? ["after", "fetch"] : "after"; },
});
const HAND = Object.freeze({
  // hand map: sceneFor(ctx, pass), the part's two scenes taking turns from one pass to the next
  "boboteaza": (ctx) => ({ scenes: [1, 2].map((pass) => I("boboteaza").sceneFor(ctx, pass)), turns: true }),
  // hand map: play() by part; the eve by eveBeat, the day's chase (the tiptoe gag only in fog), the afterglow by afterFood
  "ignat": (ctx) => { const { eveBeat, afterFood } = I("ignat"); return ctx.part === "lead" ? eveBeat(ctx) : ctx.part === "day" ? "chase" : afterFood(ctx); },
  // hand map: play(); Friday's toss, Saturday's meadow; on Sunday a group's ride and the phase's
  // favoured closing beat (beatFor, three times in five), at dawn the gathering under the tower first (decorPlan's church)
  "junii-brasovului": (ctx) => {
    const { decorPlan, beatFor } = I("junii-brasovului");
    if (ctx.part === "lead") return ctx.dayIndex === 0 ? "toss" : "meadow";
    if (decorPlan(ctx).church) return ["gathering", "ride"];
    const beat = beatFor(ctx, 0);
    return ["ride", beat === "rest" ? "doze" : beat];
  },
  // hand map: scene(ctx), one cell per day and phase, the eve's preparations folded into prepare and the lighting into ball
  "quatorze-juillet-fr": (ctx) => { const k = I("quatorze-juillet-fr").scene(ctx); return { polish: "prepare", bunting: "prepare", lanterns: "prepare", lighting: "ball", lastWaltz: "lastwaltz" }[k] || k; },
  // hand map: troupePlan and flagPlanted; practice, then the planted flag; the dance, with the Mut on the second day; home, then rest
  "rusalii": (ctx) => {
    const { troupePlan, flagPlanted } = I("rusalii");
    if (ctx.part === "lead") return flagPlanted(ctx) ? "flag" : "practise";
    if (ctx.part === "day") return troupePlan(ctx).members.includes("mut") ? ["dance", "mut"] : "dance";
    return ctx.dayIndex >= 1 ? "rest" : "leave";
  },
  // hand map: one scene for the whole window (the header comment: built in eight steps, melting when the snow stops)
  "snowman": () => "build",
  // hand map: play(); the walk, the candles (candleTime: dusk and night on the eve and the day), the ship, the
  // quiet evening of the day (quiet), the days after
  "sf-maria": (ctx) => { const { candleTime, quiet } = I("sf-maria"); return quiet(ctx) ? "evening" : candleTime(ctx) ? "candles" : { lead: "walk", day: "ship", after: "after" }[ctx.part]; },
});
const NO_PLAN = ["boboteaza", "ignat", "junii-brasovului", "quatorze-juillet-fr", "rusalii", "sf-andrei", "sf-maria", "snowman", "ziua-nationala"];
// Where an about file disagrees with its show's code (not a matter of
// names): the cell ("part dayIndex cell"), the text's scenes, the code's,
// and what differs. The guard lets exactly these pass and fails once one
// no longer occurs, so each is settled in the text or the code and dropped
// here.
const KNOWN_MISMATCH = Object.freeze({
  "armindeni": [
    { at: "day 0 small", text: ["raise"], code: ["raise", "nightrest"], why: "before dawn on 1 May the pole is not up yet (poleUp), so the code raises it and the night's feast (the fiddler resting) follows; the text gives the raising only" },
    { at: "day 0 night", text: ["nightrest"], code: ["raise", "nightrest"], why: "in the evening of 1 May poleUp is false too, so a window opened then raises the pole first, as the draft's own notes say; the text gives the fiddler's rest only" },
  ],
  "dia-da-espiga-pt": [
    { at: "day 0 morning", text: ["gather", "hour"], code: ["gather"], why: "the Hour plays only while ctx.noon is true, the hour from solar noon, when the sun has stopped rising: the afternoon; the text also lists it in the morning" },
  ],
  "paparuda": [
    { at: "lead 0 morning", text: ["cut"], code: ["cut", "fill"], why: "on the eve the morning both cuts the leaves and fills the bucket (plan: cut at dawn and in the morning, fill in the morning and afternoon); the text gives the cutting only" },
  ],
  "paques-fr": [
    { at: "day 0 small", text: ["back"], code: ["back", "still"], why: "once the bells are home (st.back) the small hours of Sunday play the still belfry; the text gives the return only" },
    { at: "day 0 dawn", text: ["back"], code: ["back", "hunt"], why: "once the bells are home the dawn of Sunday plays the hunt; the text lists the hunt after the return in the morning only" },
  ],
  "prvi-maj-rs": [
    { at: "day 1 small", text: ["camp"], code: ["slow"], why: "before dawn on 2 May the first sequence is the slow start (she is first out of the tent, he relights the grill); the text has the quiet camp" },
  ],
  "vaskrs-rs": [
    { at: "day 0 morning", text: ["wash", "tap"], code: ["wash"], why: "the file lists what plays until the thing is done, but here adds the egg tapping, which plays only once the washing is done (st.washed); the small hours and dawn list the washing alone" },
  ],
});
function codeScene(id) {
  const fixed = HAND[id] || ADAPT[id];
  if (fixed) return (ctx) => { const v = fixed(ctx); return v && v.scenes ? v : { scenes: list(v), turns: false }; };
  const C = I(id), ren = RENAME[id] || {};
  const one = typeof C.plan === "function" ? (...a) => { const p = C.plan(...a); return p && typeof p.scene === "string" ? [[p.opener, p], [p.scene, p]].filter(([k]) => k) : undefined; }
    : typeof C.sceneOf === "function" ? (...a) => (list(C.sceneOf(...a)) || []).map((k) => [k, k]) : null;
  if (!one) return null;
  const calls = CALLS[id] || ((ctx) => [[ctx]]);
  return (ctx) => {
    const all = calls(ctx), out = [];
    for (const a of all) {
      const got = one(...a);
      if (!got) return { scenes: undefined, turns: false };
      for (const [k, p] of got) { const r = ren[k], v = typeof r === "function" ? r(p, a[0]) : r || k; if (!out.includes(v)) out.push(v); }
    }
    return { scenes: out, turns: all.length > 1 };
  };
}

describe("the about files", () => {
  test("there are some, and each names a show", () => {
    assert.ok(FILES.length >= 1);
    for (const a of FILES) assert.ok(IDS.includes(a.id), a.id);
  });
  for (const a of FILES) {
    describe(a.id, () => {
      const s = T.season(a.id);
      test("its keys, lengths and plain text; every scene named in days exists and every scene is used", () => {
        assert.deepEqual(aboutProblems(a.data, a.id, IDS), []);
        const { summary, scenes, weather = {} } = a.data;
        assert.ok(summary.length >= ABOUT_RULES.summary[0] && summary.length <= ABOUT_RULES.summary[1], `summary: ${summary.length}`);
        for (const [k, t] of Object.entries(scenes)) assert.ok(t.length >= ABOUT_RULES.scene[0] && t.length <= ABOUT_RULES.scene[1], `${k}: ${t.length}`);
        for (const [k, t] of Object.entries(weather)) assert.ok(t.length <= ABOUT_RULES.weather, k);
        for (const t of [summary, ...Object.values(scenes), ...Object.values(weather), ...a.data.days.map((d) => d.title || "x")]) assert.doesNotMatch(t, /[\n\r\t<>]|https?:|\*\*|__/, t);
        const used = new Set(a.data.days.flatMap((d) => Object.values(d.phases).flatMap((v) => list(v) || [])));
        assert.deepEqual([...used].filter((k) => !(k in scenes)), [], "named but not written");
        assert.deepEqual(Object.keys(scenes).filter((k) => !used.has(k)), [], "written but never played");
      });
      test("the weather keys are the card's weather families and feel bands", () => {
        const families = Object.keys(P.TODAY_TEXT).filter((k) => k.startsWith("family.")).map((k) => k.slice(7));
        assert.deepEqual(ABOUT_RULES.weatherKeys, [...families, ...T.SF.ORDER]);
        for (const k of Object.keys(a.data.weather || {})) assert.ok(ABOUT_RULES.weatherKeys.includes(k), k);
      });
      test("every part, day and phase its date rule gives resolves to an entry (or to null on purpose)", () => {
        const beats = beatsOf(s);
        assert.ok(beats.length > 0);
        for (const { y, beat: b } of beats) {
          const d = P.aboutDay(a.data, b, y), at = `${b.part} ${b.dayIndex} (${y})`;
          assert.ok(d, `no entry for ${at}`);
          const cells = P.aboutCells(d);
          for (const [c, phase] of CELLS) if (!b.phases || b.phases.includes(phase)) assert.notEqual(cells[c], undefined, `${at}: ${c}`);
        }
      });
      test("the guard against drift: days gives the scenes the show's code plays, for every part, day and phase, in even and odd years (KNOWN_MISMATCH apart)", () => {
        const scene = codeScene(a.id), known = KNOWN_MISMATCH[a.id] || [], hit = new Set();
        assert.ok(scene, NO_PLAN.includes(a.id) ? `${a.id} has no pure plan or sceneOf: map it by hand in HAND` : `${a.id}: give it an adapter in ADAPT`);
        for (const { n, y, beat: b } of beatsOf(s)) {
          const cells = P.aboutCells(P.aboutDay(a.data, b, y));
          for (const [c, phase, rising] of CELLS) {
            if (b.phases && !b.phases.includes(phase)) continue;
            const { scenes: want, turns } = scene(ctxOf(n, b, phase, rising)), got = list(cells[c]);
            const same = (x, z) => isDeepStrictEqual(x && turns ? [...x].sort() : x, z && turns ? [...z].sort() : z);
            if (same(got, want)) continue;
            const at = `${b.part} ${b.dayIndex} ${c}`, k = known.findIndex((m) => m.at === at && same(m.text, got) && same(m.code, want));
            if (k >= 0) { hit.add(k); continue; }
            assert.fail(`${at} (${y}): the text says ${JSON.stringify(cells[c])}, the code plays ${JSON.stringify(want)}${turns ? " (in any order)" : ""}`);
          }
        }
        assert.deepEqual(known.filter((m, i) => !hit.has(i)).map((m) => m.at), [], "KNOWN_MISMATCH entries that no longer occur: drop them");
      });
      test("its scene names are the show code's (or the names RENAME gives them)", () => {
        const S = (s.internals || {}).SCENES;
        if (!Array.isArray(S)) return;
        const names = new Set([...S.flatMap((x) => (typeof x === "string" ? [x] : x && typeof x === "object" ? Object.values(x) : [])), ...Object.values(RENAME[a.id] || {}).filter((v) => typeof v === "string")]);
        for (const k of Object.keys(a.data.scenes)) assert.ok(names.has(k), k);
      });
    });
  }
  test("the shows still without an about file (listed for the writers; not a failure while the texts are written)", (t) => {
    const missing = IDS.filter((id) => !FILES.some((a) => a.id === id));
    t.diagnostic(`${missing.length} of ${IDS.length} shows have no about file yet: ${missing.join(", ")}`);
    for (const id of missing) assert.ok(T.season(id).about, `${id}: without an about file the card shows its short about`);
  });
  test("a show without a pure plan is in the hand-mapped list, so its about file needs a hand map", () => {
    for (const id of Object.keys(HAND)) assert.ok(NO_PLAN.includes(id), `${id}: HAND is for the shows without a pure plan`);
    for (const id of NO_PLAN) {
      const I = T.season(id).internals || {};
      assert.ok(typeof I.plan !== "function" && typeof I.sceneOf !== "function", `${id} has a plan or sceneOf now: drop it from NO_PLAN`);
    }
  });
});

describe("the about files' build", () => {
  const files = BUILT, dev = BUILT_DEV;
  test("one module per about file, after the helper files, stating the version and id, the data its default export", async () => {
    const got = files.filter((f) => f.about);
    assert.deepEqual(got.map((f) => f.name), FILES.map((a) => `${ABOUT_PREFIX.release}${a.id}.js`));
    assert.deepEqual(dev.filter((f) => f.about).map((f) => f.name), FILES.map((a) => `${ABOUT_PREFIX.dev}${a.id}.js`));
    assert.equal(ABOUT_PREFIX.release, T.names.aboutFile, "the build and the core agree on the name");
    assert.deepEqual(files.slice(-got.length), got, "last");
    for (const f of got) {
      assert.ok(isAboutFile(f.name) && !isShowFile(f.name) && !isHelperFile(f.name), f.name);
      assert.equal(f.id, undefined, "not a show file");
      assert.deepEqual(f.text.match(/^export /gm), ["export ", "export ", "export "]);
      assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}";\\nexport const id = "${f.about}";\\nexport default \\{`, "m"));
      const m = await import(`data:text/javascript,${encodeURIComponent(f.text)}`);
      assert.deepEqual(m.default, FILES.find((a) => a.id === f.about).data);
      assert.ok(Buffer.byteLength(f.text) <= ABOUT_WARN_KB * 1024, `${f.name}: ${Buffer.byteLength(f.text)} bytes (the build warns above ${ABOUT_WARN_KB} KB)`);
    }
    for (const f of dev.filter((x) => x.about)) assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}\\+abc";$`, "m"));
  });
  test("the core knows which shows have one (ABOUT_FILES, written by the build), so it never asks for a file that does not exist", () => {
    assert.deepEqual([...T.ABOUT_FILES], FILES.map((a) => a.id));
    assert.match(files[0].text, new RegExp(`^const ABOUT_FILES = ${JSON.stringify(FILES.map((a) => a.id)).replace(/[[\]]/g, "\\$&")};$`, "m"));
  });
  test("the build fails on a file whose id is not a show, and on a file that breaks the rules", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sf-about-"));
    try {
      const good = FILES[0].data;
      fs.writeFileSync(path.join(dir, "no-such-show.json"), JSON.stringify({ ...good, id: "no-such-show" }));
      assert.throws(() => buildFiles({ aboutDir: dir }), /no-such-show is not a show of this build/);
      fs.rmSync(path.join(dir, "no-such-show.json"));
      fs.writeFileSync(path.join(dir, `${good.id}.json`), "{ not json");
      assert.throws(() => buildFiles({ aboutDir: dir }), /not valid JSON/);
      fs.writeFileSync(path.join(dir, `${good.id}.json`), JSON.stringify({ ...good, summary: "Too short." }));
      assert.throws(() => buildFiles({ aboutDir: dir }), /summary: plain text of 120 to 600 characters/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  test("aboutProblems names each broken rule", () => {
    const sc = "x".repeat(80), base = { id: "t", summary: "s".repeat(120), days: [{ match: {}, phases: { all: "a" } }], scenes: { a: sc } };
    assert.deepEqual(aboutProblems(base, "t", ["t"]), []);
    const bad = (d, re) => assert.ok(aboutProblems({ ...base, ...d }, "t", ["t"]).some((m) => re.test(m)), String(re));
    bad({ id: "u" }, /id is "u", the file is t/);
    bad({ extra: 1 }, /unknown key extra/);
    bad({ summary: `${"s".repeat(120)}<b>` }, /summary: plain text/);
    bad({ summary: "s".repeat(601) }, /summary/);
    bad({ scenes: { a: "short" } }, /scenes\.a: plain text of 80 to 500/);
    bad({ scenes: { a: sc, b: sc } }, /scenes\.b: not used in days/);
    bad({ days: [{ match: {}, phases: { all: "zz" } }] }, /no scene zz/);
    bad({ days: [{ match: {}, phases: { noon: "a" } }] }, /unknown phase noon/);
    bad({ days: [{ match: { part: "eve" }, phases: { all: "a" } }] }, /match\.part/);
    bad({ days: [{ match: { part: "day", day: [3, 1] }, phases: { all: "a" } }] }, /match\.day/);
    bad({ days: [{ match: { part: "lead", day: 1 }, phases: { all: "a" } }] }, /day goes with part "day"/);
    bad({ days: [{ match: { year: "leap" }, phases: { all: "a" } }] }, /match\.year/);
    bad({ days: [{ match: {}, phases: { all: [] } }] }, /a scene name, a list of them, or null/);
    bad({ weather: { drizzle: "Wet." } }, /weather: unknown key drizzle/);
    bad({ weather: { rain: "r".repeat(201) } }, /weather\.rain/);
    assert.ok(aboutProblems(base, "t", ["u"]).some((m) => /t is not a show/.test(m)));
    assert.deepEqual(aboutProblems({ ...base, days: [{ match: { part: "day", day: [0, 2], year: "odd" }, title: "A day", phases: { small: null, night: ["a", "a"] } }], weather: { rain: "Wet.", hot: "Hot." } }, "t", ["t"]), []);
  });
});

describe("the core's loader of about files (ABOUT)", () => {
  const real = { base: ABOUT.base, importer: ABOUT.importer };
  const warn = console.warn;
  afterEach(() => { Object.assign(ABOUT, real); ABOUT.state.clear(); console.warn = warn; });
  const ID = FILES[0].id, mod = (o = {}) => ({ version: T.VERSION, id: ID, default: FILES[0].data, ...o });
  test("found next to the card with its query string; loaded once per page and kept; a show without a file is never asked for", async () => {
    const calls = [];
    ABOUT.base = "http://ha/local/skyfolk/skyfolk.js?v=3#x";
    ABOUT.importer = (url) => { calls.push(url); return Promise.resolve(mod()); };
    const [a, b] = await Promise.all([ABOUT.load(ID), ABOUT.load(ID)]);
    assert.equal(a, FILES[0].data);
    assert.equal(b, a);
    assert.equal(await ABOUT.load(ID), a);
    assert.equal(ABOUT.get(ID), a);
    assert.deepEqual(calls, [`http://ha/local/skyfolk/skyfolk-about-${ID}.js?v=3`]);
    const without = IDS.find((id) => !ABOUT.has(id));
    assert.equal(await ABOUT.load(without), null);
    assert.equal(calls.length, 1, "no request for a show without a file");
  });
  test("a file that cannot be fetched: null, one console line, and tried again (at another address) at the next call", async () => {
    const calls = [], lines = [];
    console.warn = (l) => lines.push(l);
    ABOUT.base = "http://ha/local/skyfolk/skyfolk.js?v=3";
    ABOUT.importer = (url) => { calls.push(url); return Promise.reject(new TypeError("Failed to fetch")); };
    assert.equal(await ABOUT.load(ID), null);
    assert.equal(ABOUT.failed(ID), true);
    assert.equal(lines.length, 1);
    assert.match(lines[0], new RegExp(`could not load skyfolk-about-${ID}\\.js`));
    ABOUT.importer = (url) => { calls.push(url); return Promise.resolve(mod()); };
    assert.equal(await ABOUT.load(ID), FILES[0].data);
    assert.equal(ABOUT.failed(ID), false);
    assert.match(calls[1], /\?v=3&sf_retry=1$/);
  });
  test("a file of another version, or of another show, is refused (and tried again next time)", async () => {
    console.warn = () => {};
    ABOUT.importer = () => Promise.resolve(mod({ version: "0.0.1" }));
    assert.equal(await ABOUT.load(ID), null);
    assert.equal(ABOUT.get(ID), null);
    assert.equal(ABOUT.failed(ID), true);
    ABOUT.importer = () => Promise.resolve(mod({ id: "christmas" }));
    assert.equal(await ABOUT.load(ID), null);
  });
  test("the Skyfolk card itself never asks for one: only the today card's file names ABOUT.load", () => {
    const core = BUILT[0].text;
    const uses = core.split("\n").filter((l) => /ABOUT\.load\(/.test(l) && !/^\s*\/\//.test(l));
    assert.deepEqual(uses, [], "the core only defines the loader");
    assert.match(BUILT.find((f) => f.today).text, /ABOUT\.load\(id\)/);
  });
});

describe("what the dialog makes of an about file", () => {
  const sc = (k) => `${k}: ${"a scene of the test show, long enough to pass the rule on scene lengths ".repeat(2)}`.slice(0, 120);
  const DATA = {
    id: "test-a", summary: "S".repeat(120),
    days: [
      { match: { part: "lead" }, phases: { all: "wait" } },
      { match: { part: "day", day: 0, year: "even" }, title: "The even day", phases: { small: "owl", dawn: "owl", morning: "walk", afternoon: "walk", dusk: "walk", night: "fire" } },
      { match: { part: "day", day: [0, 1] }, title: "The day", phases: { all: "walk", night: ["fire", "song"] } },
      { match: { part: "after", fromDay: 1 }, phases: { all: "rest", dusk: null } },
      { match: {}, phases: { all: "rest" } },
    ],
    scenes: Object.fromEntries(["wait", "owl", "walk", "fire", "song", "rest"].map((k) => [k, sc(k)])),
    weather: { rain: "In rain they walk faster.", freezing: "When it is freezing their breath shows." },
  };
  const beat = (part, o = {}) => ({ part, dayIndex: 0, partDays: 2, daysToDay: 0, daysFromDay: 0, ...o });
  test("matching: part, day (a number or a range), toDay, fromDay, year even or odd; the first that fits wins; {} fits anything", () => {
    assert.equal(P.aboutDay(DATA, beat("day"), 2028).title, "The even day");
    assert.equal(P.aboutDay(DATA, beat("day"), 2027).title, "The day", "odd year: the range");
    assert.equal(P.aboutDay(DATA, beat("day", { dayIndex: 1 }), 2028).title, "The day");
    assert.deepEqual(P.aboutDay(DATA, beat("lead", { daysToDay: 2 }), 2027).phases, { all: "wait" });
    assert.deepEqual(P.aboutDay(DATA, beat("after", { daysFromDay: 1 }), 2027).phases, { all: "rest", dusk: null });
    assert.deepEqual(P.aboutDay(DATA, beat("after", { daysFromDay: 2 }), 2027).match, {}, "the catch-all");
    assert.equal(P.aboutDay(DATA, beat("day", { dayIndex: 2 }), 2027).match.part, undefined);
    const lead = { days: [{ match: { part: "lead", toDay: [2, 3] }, phases: { all: "x" } }, { match: { part: "lead", toDay: 1 }, phases: { all: "y" } }] };
    assert.deepEqual([3, 2, 1, 4].map((n) => (P.aboutDay(lead, beat("lead", { daysToDay: n }), 2027) || {}).phases), [{ all: "x" }, { all: "x" }, { all: "y" }, undefined]);
    assert.equal(P.aboutDay({ days: [{ match: { day: 0 }, phases: {} }] }, beat("lead"), 2027), null, "day only fits the main days");
  });
  test("phases: all sets each, a phase given wins over all, small left out is night's, null is nothing", () => {
    const c = P.aboutCells({ phases: { all: "walk", night: ["fire", "song"] } });
    assert.deepEqual(c, { small: ["fire", "song"], dawn: "walk", morning: "walk", afternoon: "walk", dusk: "walk", night: ["fire", "song"] });
    assert.deepEqual(P.aboutCells({ phases: { all: "rest", dusk: null } }).dusk, null);
    assert.deepEqual(P.aboutCells({ phases: { dawn: "a" } }), { small: undefined, dawn: "a", morning: undefined, afternoon: undefined, dusk: undefined, night: undefined });
    assert.deepEqual(P.aboutCells({ phases: { constructor: "a" } }).dawn, undefined, "own keys only");
  });
  test("merging: phases that play the same scene are one heading, the phase now marked; before dawn apart from night only when they differ", () => {
    const even = P.aboutCells(P.aboutDay(DATA, beat("day"), 2028));
    const g = P.aboutGroups(even, null, "afternoon");
    assert.deepEqual(g.map((x) => [x.cells, x.value, x.now]), [[["small", "dawn"], "owl", false], [["morning", "afternoon", "dusk"], "walk", true], [["night"], "fire", false]]);
    assert.deepEqual(g.map((x) => P.cellsTitle(x.cells, x.now ? "afternoon" : null)), ["Before dawn and at dawn", "Morning, afternoon (now) and dusk", "Night"]);
    const odd = P.aboutGroups(P.aboutCells(P.aboutDay(DATA, beat("day"), 2027)), null, "small");
    assert.deepEqual(odd.map((x) => [x.cells, x.now]), [[["dawn", "morning", "afternoon", "dusk"], false], [["night"], true]], "small is night's: one Night, and the small hours are in it");
    assert.equal(P.cellsTitle(["night"], "night"), "Night (now)");
    assert.deepEqual(P.aboutGroups(even, ["dusk", "night"], "dusk").map((x) => x.cells), [["small"], ["dusk"], ["night"]], "a part limited to some phases: only those (small counts as night)");
    assert.equal(P.aboutNowCell({ phase: "night", rising: true }), "small");
    assert.equal(P.aboutNowCell({ phase: "night", rising: false }), "night");
    assert.equal(P.aboutNowCell({ phase: "night", rising: null }), "night", "an unknown rising is the evening");
  });
  // Two test shows on 10 July, taking turns, a third hidden behind them by
  // its afterglow, and an everyday show.
  const A = makeSeason({ id: "test-a", name: "Alpha", about: "Alpha's short about.", date: DATE.fixed(7, 9, 7, 10) });
  const B = makeSeason({ id: "test-b", name: "Beta", about: "Beta's short about.", date: DATE.fixed(7, 10) });
  const C = makeSeason({ id: "test-c", name: "Gamma", about: "Gamma's short about.", date: DATE.fixed(7, 8) });
  const E = makeSeason({ id: "test-e", name: "Snowfolk", about: "Snowfolk's short about.", weather: { family: "snow" } });
  const DATA_B = { ...DATA, id: "test-b", summary: "B".repeat(120), weather: undefined };
  const files = { "test-a": DATA, "test-b": DATA_B, "test-c": { ...DATA, id: "test-c", summary: "C".repeat(120) }, "test-e": { ...DATA, id: "test-e", summary: "E".repeat(120) } };
  const got = (id) => files[id] || null;
  const NOW = { phase: "dusk", rising: false, family: "rain", band: "cool", condition: "rainy" };
  test("shows taking turns: a block each, in the agenda's order, with its summary, where today sits, its title and phases; a hidden show: name and summary only", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, [A, B, C, E]);
    assert.deepEqual([w.shows.map((s) => s.id), w.hidden.map((s) => s.id)], [["test-a", "test-b"], ["test-c"]]);
    assert.deepEqual(P.aboutIds(w), ["test-a", "test-b", "test-c"], "the files asked for: the shows due and those hidden behind them");
    const v = P.aboutView(w, got);
    assert.equal(v.full, true);
    assert.deepEqual(v.shows.map((s) => [s.name, s.summary.slice(0, 3), s.where, s.title]), [["Alpha", "SSS", "Today, day 2 of 2", "The day"], ["Beta", "BBB", "Today, the day itself", "The even day"]]);
    assert.deepEqual(v.hidden, [{ id: "test-c", name: "Gamma", summary: "C".repeat(120) }]);
    const html = P.aboutHtml(v, w);
    assert.match(html, /<p>Alpha and Beta take turns, one run each\.<\/p>/);
    assert.ok(html.indexOf('data-show="test-a"') < html.indexOf('data-show="test-b"'));
    assert.match(html, /<p>Behind it today \(the overlap rule\): Gamma\.<\/p><p><b>Gamma\.<\/b> C{120}<\/p>/);
    assert.doesNotMatch(html, /data-show="test-c"/, "no phases for a hidden show");
    assert.match(html, /<h4>Night<\/h4><p>fire: [^<]*<\/p><p>song: /, "a list: the first opens, the others follow");
  });
  test("the weather now under the phase now, with the show's sentence for the weather family, else the feel band, else the generic line", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, [A, B, C, E]);
    const [a, b] = P.aboutView(w, got).shows;
    assert.equal(a.weather, "Weather now: rain, feels cool. In rain they walk faster.");
    assert.equal(b.weather, "Weather now: rain, feels cool. The shows play in the weather as it comes; the weather of later phases is not known yet.", "no sentence in Beta's file");
    assert.equal(P.aboutWeather(DATA, { family: "clear", band: "freezing" }), "When it is freezing their breath shows.");
    assert.equal(P.aboutWeather(DATA, { family: "rain", band: "freezing" }), "In rain they walk faster.", "the family first");
    assert.equal(P.aboutWeather(DATA, { family: "fog", band: "mild" }), "");
    const html = P.aboutHtml(P.aboutView(w, got), w);
    assert.match(html, /<h4 class="now">Dawn, morning, afternoon and dusk \(now\)<\/h4>/, "Alpha: before dawn is night's, so one Night");
    assert.match(html, /<h4>Before dawn and at dawn<\/h4>[^]*<h4 class="now">Morning, afternoon and dusk \(now\)<\/h4>/, "Beta: before dawn apart");
    assert.match(html, /<h4 class="now">[^<]*<\/h4><p>walk: [^<]*<\/p><p class="wx">Weather now: rain, feels cool\. In rain/);
    assert.equal((html.match(/class="wx"/g) || []).length, 2, "once per show");
  });
  test("a show without its file keeps its short about; no file of a show due: the short view (full false)", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, [A, B, C, E]);
    const half = P.aboutView(w, (id) => (id === "test-b" ? DATA_B : null));
    assert.equal(half.full, true);
    assert.deepEqual([half.shows[0].summary, half.shows[0].groups], ["Alpha's short about.", null]);
    assert.equal(half.hidden[0].summary, "Gamma's short about.");
    const none = P.aboutView(w, () => null);
    assert.equal(none.full, false);
    assert.deepEqual(P.aboutLines(w).map((x) => x.about), ["Alpha's short about.", "Beta's short about.", "Gamma's short about."]);
    assert.deepEqual(P.aboutLines(w, got).map((x) => x.about.slice(0, 1)), ["S", "B", "C"]);
  });
  test("a day without a holiday: the everyday shows' summaries, as before", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 20), {}, NOW, [A, B, C, E]);
    assert.deepEqual(P.aboutIds(w), ["test-e"]);
    assert.equal(P.aboutView(w, got).full, false);
    assert.deepEqual(P.aboutLines(w, got), [{ name: "Snowfolk", about: "E".repeat(120) }]);
    assert.deepEqual(P.aboutLines(w), [{ name: "Snowfolk", about: "Snowfolk's short about." }]);
  });
  test("the closing note: three wordings, by the dashboard's mode (todayMode)", () => {
    assert.equal(P.footText(null), "To choose which holidays and everyday shows you see, edit this card.");
    assert.equal(P.footText("yaml"), "To choose which holidays and everyday shows you see, set them in the Skyfolk card's YAML.");
    for (const m of ["generated", "strategy"]) assert.equal(P.footText(m), "To choose which holidays and everyday shows you see, take control of this dashboard, then edit this card.");
  });
  test("Nicolinas on 6 December 2026 in the evening reads as the sample: merged phases, before dawn apart, the day's title", () => {
    const nic = FILES.find((a) => a.id === "nicolinas-pt");
    if (!nic) return;
    const w = P.whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: ["portugal"] } }, { phase: "night", rising: false, family: "partly", band: "freezing", condition: "partlycloudy" });
    const [s] = P.aboutView(w, (id) => (id === nic.id ? nic.data : null)).shows;
    assert.equal(s.where, "Today, day 8 of 9");
    assert.equal(s.title, "6 December, Saint Nicholas's day: the Maçãzinhas (the little apples)");
    assert.deepEqual(s.groups.map((g) => g.title), ["Before dawn and at dawn", "Morning, afternoon, dusk and night (now)"]);
    assert.deepEqual(s.groups.map((g) => g.texts), [[nic.data.scenes.fitas], [nic.data.scenes.macas]]);
    assert.equal(s.summary, nic.data.summary);
    const rain = P.aboutView({ ...w, now: { ...w.now, family: "rain" } }, (id) => (id === nic.id ? nic.data : null)).shows[0];
    assert.equal(rain.weather, `Weather now: rain, feels freezing. ${nic.data.weather.rain}`);
  });
});
