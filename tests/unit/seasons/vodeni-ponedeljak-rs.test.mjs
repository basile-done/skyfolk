// Vodeni ponedeljak (Bunjevac and Croat communities, Easter Monday by the
// western calendar): the sample dates, which scene and which beats play in
// which time of day, the sprinkling and the gifts in one scene, the buckets
// for the hostess alone, the answer to the weather, where the figures stand
// (the girl's face free under the jug and beside every umbrella, the bucket
// and the jug within reach, the hostess on the doorstep), the plain dress,
// both community names together, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card } from "../env.mjs";

const ID = "vodeni-ponedeljak-rs";
const S = T.season(ID);
const I = S.internals;
const about = JSON.parse(fs.readFileSync(new URL(`../../../src/about/${ID}.json`, import.meta.url)));
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const every = (fn) => {
  for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) for (const n of [0, 1]) fn(ctx({ family, condition, band, phase, rising }), n);
};
const chars = (rows) => rows.join("");
const after = (beats, a, b) => beats.indexOf(a) >= 0 && beats.indexOf(b) > beats.indexOf(a);

describe("Vodeni ponedeljak on the calendar", () => {
  test("2027 to 2031: Western Easter Monday only (the research's sample dates)", () => {
    const days = { 2027: [3, 29], 2028: [4, 17], 2029: [4, 2], 2030: [4, 22], 2031: [4, 14] };
    for (const [y, [m, d]] of Object.entries(days)) {
      assert.deepEqual(beat(+y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(+y, m, d - 1), null, `${y}: Easter Sunday is not the show's`);
      assert.equal(beat(+y, m, d + 1), null, `${y}: nor the Tuesday`);
    }
  });
  test("the facts: one day, Serbia, both community names together, the other names", () => {
    assert.deepEqual(S.date.how.slice(0, 2), ["westernEaster", 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Bunjevac and Croat communities"]);
    assert.equal(T.holidayKind(S), "regional");
    assert.deepEqual(S.aka, ["Водени понедељак", "Vodeni ponedjeljak", "Polivači"]);
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
  });
});

describe("the story", () => {
  test("each time of day has its scene; the afternoon takes turns between the round and the buckets", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["rest"], ["lay"], ["sprinkle"], ["round", "buckets"], ["home"], ["home"]]);
    assert.deepEqual([0, 1, 2].map((n) => I.beatOf(ctx({ phase: "afternoon" }), n).scene), ["round", "buckets", "round"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", rising: null })), ["home"]);
  });
  test("every beat of every plan is one the scene knows", () => {
    every((c, n) => {
      const P = I.beatOf(c, n);
      for (const b of P.beats) assert.ok(I.BEATS[P.scene].includes(b), `${P.scene}: ${b}`);
    });
  });
  test("the sprinkling: the carriage, the jug, a few drops, and the girl's gifts follow in the same scene", () => {
    every((c, n) => {
      const P = I.beatOf(c, n);
      if (P.scene !== "sprinkle" && P.scene !== "round") return;
      assert.ok(after(P.beats, "bells", "arrive") && after(P.beats, "arrive", "dip") && after(P.beats, "dip", "pour"));
      assert.ok(after(P.beats, "pour", "laugh") && after(P.beats, "laugh", "flower") && after(P.beats, "flower", "egg") && after(P.beats, "egg", "show"));
      assert.deepEqual([P.water.on, P.water.vessel], ["girl", "jug"]);
      assert.ok(P.water.drops <= 5, "a few drops only, a second pour included");
      assert.ok(P.water.drops - P.water.again >= 2, "and most of them in the first");
      assert.equal(P.beats.includes("again"), P.water.again > 0);
      assert.ok(!P.beats.includes("douse") && !P.beats.includes("flick"), "never a dousing of the girl");
    });
  });
  test("the buckets: for the hostess on the doorstep alone, and she gives back", () => {
    every((c, n) => {
      const P = I.beatOf(c, n);
      if (P.scene !== "buckets") { assert.notEqual(P.water && P.water.vessel, "bucket"); return; }
      assert.equal(P.water.on, "host");
      const wet = P.water.vessel === "bucket" ? "douse" : "flick";
      assert.ok(P.beats.includes(P.water.vessel === "bucket" ? "swing" : "stoop"), "he swings the bucket, or dips a hand in it");
      assert.ok(after(P.beats, wet, "laugh") && after(P.beats, "laugh", "flower") && after(P.beats, "flower", "gifts"));
    });
  });
  test("the dance: in the afternoon round, in the morning only to warm up, never in a storm", () => {
    const dances = (c) => I.beatOf(c, 0).beats.includes("dance");
    assert.equal(dances(ctx({ phase: "afternoon" })), true);
    assert.equal(dances(ctx()), false);
    assert.equal(dances(ctx({ band: "cold" })), true);
    assert.equal(dances(ctx({ band: "freezing" })), true);
    assert.equal(dances(ctx({ condition: "windy", family: "partly" })), true);
    assert.equal(dances(ctx({ family: "storm", condition: "lightning-rainy", phase: "afternoon" })), false);
    assert.equal(dances(ctx({ family: "rain", condition: "rainy", phase: "afternoon" })), false, "nobody dances hand in hand under umbrellas");
  });
  test("the weather: ice cracked first in frost, more drops in the heat, a hurry without music in a storm, the rest as usual", () => {
    const P = (o, n = 0) => I.beatOf(ctx(o), n);
    const frost = P({ band: "freezing" });
    assert.ok(after(frost.beats, "ice", "dip") && frost.well === "ice" && frost.chill);
    assert.ok(!P({}).beats.includes("ice"));
    const hot = P({ band: "hot" });
    assert.ok(after(hot.beats, "laugh", "again") && after(hot.beats, "again", "flower"));
    assert.ok(!hot.chill);
    const storm = P({ family: "storm", condition: "lightning-rainy" });
    assert.ok(storm.wild && storm.rain && !storm.music && storm.speed > 1);
    assert.ok(P({ family: "rain", condition: "rainy" }).rain && P({ family: "rain", condition: "rainy" }).water.vessel === "jug");
    assert.equal(P({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(P({ condition: "windy", family: "cloudy" }).flap, true);
    assert.equal(P({}).flap, false);
    const bucket = (o) => P({ phase: "afternoon", ...o }, 1).water.vessel;
    assert.equal(bucket({}), "bucket");
    assert.equal(bucket({ band: "freezing" }), "hand");
    assert.equal(bucket({ family: "storm", condition: "lightning-rainy" }), "hand");
  });
  test("what stands in the yard: the table laid by day, bare before dawn, carried in from dusk; the doorstep for the buckets; the jug on the rim at the end", () => {
    const at = (o, n, end) => I.yardAt(I.beatOf(ctx(o), n), end);
    assert.deepEqual([at({}).side, at({ phase: "dusk", rising: false }).side, at({ phase: "afternoon" }, 1).side], ["table", "home", "door"]);
    assert.equal(at({}).table, I.tableFrame(2, false, false));
    assert.equal(at({ phase: "dawn" }).table, I.tableFrame(0, false, false));
    assert.equal(at({ phase: "dawn" }, 0, true).table, I.tableFrame(2, false, false));
    assert.equal(at({ phase: "night" }).well, I.wellFrame(false, "full", false), "before the hostess brings the jug");
    assert.equal(at({ phase: "night" }, 0, true).well, I.wellFrame(true, "full", false));
    assert.equal(at({ band: "freezing" }, 0, true).well, I.wellFrame(true, "cracked", false));
  });
});

// The pictures laid where the show puts them: px of the yard, the ground 0,
// y upwards negative, as [colour letter by "x,y"], one entry per art pixel.
// d: facing; box [x, y]: a picture pinned at that place of the figure's.
const OUT = "o";
function outline(f) {
  const at = (x, y) => (f[y] && f[y][x]) || ".";
  return Array.from({ length: f.length + 2 }, (_, j) => Array.from({ length: f[0].length + 2 }, (_, i) => {
    const ch = at(i - 1, j - 1);
    return ch !== "." ? ch : [at(i - 2, j - 1), at(i, j - 1), at(i - 1, j - 2), at(i - 1, j)].some((c) => c !== ".") ? OUT : ".";
  }).join(""));
}
const sheetOf = (name, f = 0) => { const a = I.ART[name]; return a.ring === false ? a.frames[f] : outline(a.frames[f]); };
function put(X, d, body, name, f, box) {
  const W = sheetOf(body, 0)[0].length * 2, H = sheetOf(body, 0).length * 2, out = new Map(), rows = sheetOf(name, f), [bx, by] = box || [0, 0];
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === ".") return;
    const px = bx + x * 2, left = d > 0 ? X - W / 2 + px : X + W / 2 - px - 2;
    out.set(`${left},${by + y * 2 - H + 2}`, ch);
  }));
  return out;
}
const xy = (k) => k.split(",").map(Number);
const hits = (a, b) => [...a.keys()].filter((k) => b.has(k));
const pick = (m, letters) => new Map([...m].filter(([, ch]) => letters.includes(ch)));
const spanX = (m) => { const xs = [...m.keys()].map((k) => xy(k)[0]); return [Math.min(...xs), Math.max(...xs) + 2]; };
const spanY = (m) => { const ys = [...m.keys()].map((k) => xy(k)[1]); return [Math.min(...ys), Math.max(...ys) + 2]; };
const q = I.placesOf(I.STAGE);
const lad = (pose, x = q.man, d = 1) => put(x, d, "lad", "lad", I.M[pose]);
const girl = (pose, x = q.girl) => put(x, -1, "girl", "girl", I.G[pose]);
// the face: skin, eyes, cheeks and mouth between the hair and the collar
const faceOf = (m) => { const [top] = spanY(m), cx = q.girl; return new Map([...m].filter(([k, ch]) => "skFdn".includes(ch) && xy(k)[1] < top + 18 && Math.abs(xy(k)[0] - cx) <= 10)); };

describe("where they stand", () => {
  test("the pour: the jug over her hair with air between, its picture and his arm clear of her, her laughing face free", () => {
    const him = lad("tip"), her = girl("sprinkled"), face = faceOf(her);
    assert.ok(face.size >= 20 && [...face.values()].includes("d"), `a face with an open mouth: ${face.size}`);
    assert.deepEqual(hits(him, her), [], "nothing of him or his jug on her");
    const jug = new Map([...pick(him, "Iq")].filter(([k]) => xy(k)[0] > q.man + 12));
    assert.ok(jug.size >= 10, "the jug");
    const hair = pick(her, "a"), gap = spanY(hair)[0] - spanY(jug)[1];
    assert.ok(gap >= 2 && gap <= 16, `air between the jug and her hair: ${gap} px`);
    assert.ok(spanX(jug)[1] > spanX(her)[0] + 6, "the jug reaches over her");
    assert.ok(spanX(jug)[1] - spanX(jug)[0] <= 14, "a small jug");
  });
  test("she waits an arm's length away while he dips, and nobody covers the other", () => {
    for (const pose of ["wave", "carry", "raise", "reach", "gifts"]) for (const hers of ["stand", "laugh"]) assert.deepEqual(hits(pick(lad(pose), "smkqIE"), faceOf(girl(hers))), [], `${pose} / ${hers}`);
    assert.deepEqual(hits(lad("dip", q.bucket, -1), girl("stand")), []);
    assert.ok(q.stand > q.girl && q.girl - q.man >= 24);
  });
  test("under umbrellas: each shaft and canopy clear of both faces, of the jug and of each other, in every pose of the visit, both ways round", () => {
    const [mc, , mx, my] = I.UMBRELLAS.lad, [gc, , gx, gy] = I.UMBRELLAS.girl;
    for (const [pose, x, d] of [["wave", q.man, 1], ["carry", q.bucket, -1], ["dip", q.bucket, -1], ["carry", q.man, 1], ["raise", q.man, 1], ["tip", q.man, 1], ["stand", q.man, 1], ["reach", q.man, 1], ["gifts", q.man, 1]]) {
      const his = put(x, d, "lad", mc, 0, [mx, my]), hers = put(q.girl, -1, "girl", gc, 0, [gx, gy]), him = lad(pose, x, d);
      const her = girl(pose === "tip" ? "sprinkled" : "stand");
      assert.deepEqual(hits(his, faceOf(her)), [], `his on her face: ${pose}`);
      assert.deepEqual(hits(hers, faceOf(her)), [], `hers on her face: ${pose}`);
      assert.deepEqual(hits(his, pick(him, "sIqE")), [], `his on his face, hands or jug: ${pose}`);
      assert.deepEqual(hits(hers, pick(him, "sIqE")), [], `hers on him: ${pose}`);
      assert.deepEqual(hits(his, hers), [], `one on the other: ${pose}`);
      // held: the shaft ends in the hand that is up at it
      const hand = pick(put(x, d, "lad", "ladHand", I.M[pose]), "s"), shaft = pick(his, "k");
      assert.ok([...hand.keys()].some((k) => { const [hx, hy] = xy(k); return [...shaft.keys()].some((s) => Math.abs(xy(s)[0] - hx) <= 2 && Math.abs(xy(s)[1] - hy) <= 2); }), `in his hand: ${pose}`);
    }
  });
  test("the dip and the rim: the jug goes into the bucket, and is set down where it stands on the well", () => {
    const at = (f) => { const rows = sheetOf("well", f), out = new Map(); rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") out.set(`${q.well - r.length + x * 2},${(y - rows.length) * 2 + 2}`, ch); })); return out; };
    const bare = at(I.wellFrame(false, "full", false)), jug = new Map([...at(I.wellFrame(true, "full", false))].filter(([k, ch]) => bare.get(k) !== ch));
    const water = spanX(pick(bare, "q")), dipped = spanX(pick(lad("dip", q.bucket, -1), "I"));
    assert.ok(dipped[0] >= water[0] - 4 && dipped[1] <= water[1] + 4, `${dipped} in ${water}`);
    const held = spanX(pick(lad("carry", q.man, -1), "I")), stands = spanX(pick(jug, "I"));
    assert.ok(Math.abs(held[0] - stands[0]) <= 8, `${held} by ${stands}`);
  });
  test("the hostess is wetted before her own door, the older man a bucket's throw away", () => {
    for (const w of [I.LEAST, I.STAGE]) { const p = I.placesOf(w, "door"); assert.ok(!p.table && Math.abs(p.door - p.side) <= 10 && p.door - p.older >= 34 && p.older > 60, JSON.stringify(p)); }
  });
  // what a picture covers of the yard, its ink from left to right
  const ink = (name, f, x, d = 1) => spanX(put(x, d, name, name, f));
  test("from dusk: the carriage, the girl and the well stand in this order from the left, clear of each other, on a wide and a narrow yard", () => {
    for (const w of [I.LEAST, 260, I.STAGE]) {
      const p = I.placesOf(w, "home"), at = I.wellFrame(true, "full", false);
      assert.equal(I.sideOf("home"), "home");
      assert.equal(p.table, 0, "the table is carried in");
      for (const k of [0, 1, 2, 3, 4]) assert.ok(ink("cart2fm", k, p.cart, -1)[1] < p.girl - 20, `the carriage's back to her: ${w}`);
      assert.ok(p.cart - 54 >= 0, "it starts on the yard, and drives off to the left");
      const well = ink("well", at, p.well);
      assert.ok(well[0] >= p.girl + 12 && well[1] <= w, `the well behind her: ${well} on ${w}`);
    }
  });
  test("before the carriage comes there is a table on every yard, clear of the well, and room to stand at it", () => {
    for (const w of [I.LEAST, 260, 291, 292, I.STAGE]) for (const scene of ["rest", "lay"]) {
      const p = I.placesOf(w, I.sideOf(scene));
      assert.ok(p.table, `a table: ${scene}, ${w}`);
      const t = ink("table", I.tableFrame(2, false, false), p.table), well = ink("well", 0, p.well), x = p.table - Math.sign(p.table - p.well) * 46;
      assert.ok(t[0] >= 0 && t[1] <= w && (t[1] < well[0] - 30 || t[0] > well[1] + 30), `${t} by the well ${well}: ${w}`);
      assert.ok(x > 14 && x < w - 14 && p.out <= w - 14, `she stands in the yard: ${x}`);
    }
  });
  test("a narrow yard drops the table by day and keeps everybody inside; the dancers stand side by side", () => {
    assert.ok(q.table && !I.placesOf(I.LEAST).table);
    const p = I.placesOf(I.LEAST);
    assert.ok(p.cart < p.well && p.well < p.bucket && p.bucket < p.man && p.man < p.girl && p.stand < I.LEAST - 14);
    for (const [a, b] of [[0, 1], [1, 2]]) assert.ok(p.dance[b] - p.dance[a] >= 26);
    assert.ok(q.dance[2] + 6 + 14 <= q.side - 28, "clear of the table");
  });
});

describe("the content and the pictures", () => {
  const letters = (frames) => new Set(frames.flatMap((f) => [...chars(f)]));
  test("the girl wears plain festive dress with no head-scarf; the older women keep theirs", () => {
    assert.ok(!letters(I.ART.girl.frames).has("u"), "no kerchief on the girl");
    assert.ok(letters(I.ART.host.frames).has("u"), "the hostess's kerchief");
  });
  test("nothing to drink, no car, no perfume, no siphon: the pictures are these and no others", () => {
    const known = /^(lad|girl|host|older|herBrolly|cart\d?|well|table|door|bucket|drop|heart|note|bell)([A-Z][a-z]+|[lfcm]*)?\d?$/;
    for (const k of Object.keys(I.ART)) { assert.match(k, known); assert.doesNotMatch(k, /wine|glass$|bottle|perfume|siphon|^car$|orange/i); }
  });
  test("the text: both community names together every time, the water's reason not stated, nobody drinking", () => {
    const text = [about.summary, ...Object.values(about.scenes), ...Object.values(about.weather)].join(" ");
    for (const m of text.matchAll(/Bunjev\w+|Croats?\b/g)) assert.ok(/Bunjevac and Croat/.test(text.slice(Math.max(0, m.index - 14), m.index + 30)), `one name alone near "${m[0]}"`);
    assert.match(about.summary, /Bunjevac and Croat/);
    assert.doesNotMatch(text, /sins|luck|bride|wine|drink|toast|perfume/i);
    // told by one source only (the jug and the well, the cloths, the dance): said so
    for (const k of ["sprinkle", "lay"]) assert.match(about.scenes[k], /one account/i, k);
    assert.match(about.scenes.round, /one source/i);
    assert.match(about.scenes.sprinkle, /bells[^.]* one account/i);
    assert.match(about.scenes.buckets, /one account sets it on the doorstep/i);
    // what the research does not tell: said to be the show's own
    assert.match(about.scenes.buckets, /flower and egg for him are the show's own/);
    assert.match(about.scenes.round, /at the end of a visit; here .* before the egg/);
    for (const k of ["storm", "freezing"]) assert.match(about.weather[k], /older man .*by hand/, k);
  });
  test("the sources are the two the text rests on, both of the western Easter Monday", () => {
    assert.deepEqual(about.sources.map((x) => x.publisher), ["Danas", "Zavod za kulturu vojvođanskih Hrvata"]);
  });
  test("the flower, the egg and the cakes are laid over the young man's poses; the egg is an egg", () => {
    const n = (frames, ch) => (chars(frames[I.M.gifts]).match(new RegExp(ch, "g")) || []).length;
    assert.ok(n(I.ART.ladFlower.frames, "f") >= 6, "a flower on the lapel");
    assert.ok(n(I.ART.ladCake.frames, "C") >= 6 && n(I.ART.ladCake.frames, "c") >= 6, "cakes on a plate");
    assert.ok(!letters(I.ART.lad.frames).has("f") && !letters(I.ART.lad.frames).has("E"), "none before she gives them");
    // on the way to the next farm only the young man wears one; the musician too from dusk
    const reds = (name) => (chars(I.ART[name].frames[0]).match(/f/g) || []).length;
    assert.ok(reds("cart2m") === 0 && reds("cart2lm") >= 6 && reds("cart2fm") === 2 * reds("cart2lm"), "flowers in the carriage");
    // taller than wide, narrow at the top, widest below the middle, with an outline; no bigger than a head
    const rows = I.ART.ladEgg.frames[I.M.gifts].map((r) => (r.match(/[Eyn]/g) || []).length).filter(Boolean), widest = Math.max(...rows);
    assert.ok(rows.length > widest, `${rows}`);
    assert.ok(widest <= 4 && rows.length <= 6, `${rows}`);
    assert.ok(rows[0] <= widest / 2 && rows.lastIndexOf(widest) >= rows.length / 2, `${rows}`);
    assert.ok(n(I.ART.ladEgg.frames, "o") >= 10, "outlined");
  });
  test("collars turned up are cloth of the suit's own kind, not a pale beard; only the older man has grey hair", () => {
    const light = (ch) => { const v = parseInt(I.VP_PAL[ch].slice(1), 16); return ((v >> 16) + ((v >> 8) & 255) + (v & 255)) / 3; };
    for (const k of ["ladCollar", "olderCollar"]) for (const ch of letters(I.ART[k].frames)) if (ch !== ".") assert.ok(light(ch) < 130, `${k}: ${ch}`);
    const plain = letters(I.ART.cart2.frames), up = letters(I.ART.cart2c.frames);
    for (const ch of up) if (!plain.has(ch)) assert.ok(light(ch) < 130, `riders: ${ch}`);
    assert.ok(!letters(I.ART.lad.frames).has("G"));
  });
  test("as many riders as came: the young man and the musician, then the musician alone", () => {
    const hats = (name) => I.ART[name].frames[0][4].match(/k+/g).length;
    assert.deepEqual([hats("cart2m"), hats("cart1m")], [2, 1]);
  });
  test("the jug: a small glass jug dipped, raised and tipped; the bucket only in the older man's poses", () => {
    for (const f of ["dip", "raise", "tip", "carry"]) assert.ok(/I/.test(chars(I.ART.lad.frames[I.M[f]])), `glass in ${f}`);
    for (const f of ["stand", "stoop", "flick", "gifts"]) assert.ok(!/[IW]/.test(chars(I.ART.lad.frames[I.M[f]])), f);
  });
  test("every frame of a sheet is one size and every letter is in the palette", () => {
    for (const [k, a] of Object.entries(I.ART)) {
      assert.ok(a.frames.every((f) => f.length === a.frames[0].length && f.every((r) => r.length === a.frames[0][0].length)), k);
      for (const f of a.frames) for (const ch of chars(f)) if (ch !== ".") assert.ok(a.pal[ch] || ch === "o", `${k}: ${ch}`);
    }
  });
  test("the carriage's wheels and horse step; the well's and table's frames are where the show asks for them", () => {
    assert.notEqual(chars(I.ART.cart2.frames[0]), chars(I.ART.cart2.frames[1]));
    const jugThere = I.ART.well.frames[I.wellFrame(true, "full", false)], gone = I.ART.well.frames[I.wellFrame(false, "full", false)];
    assert.notEqual(chars(jugThere), chars(gone));
    assert.notEqual(chars(I.ART.well.frames[I.wellFrame(false, "ice", false)]), chars(I.ART.well.frames[I.wellFrame(false, "cracked", false)]));
    assert.equal(I.ART.table.frames.length, 12);
    assert.ok(I.tableFrame(2, true, true) < 12);
  });
});
