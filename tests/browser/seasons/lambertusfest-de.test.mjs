// Lambertusfest on the mock dashboard: the call, the lanterns hung and the ring, the farmer's song with the apples,
// the small hours, each weather, and a phone with nothing wide enough. A recorder looks every 60 ms.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lambertusfest-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-09-17", temperature: 14, condition: "partlycloudy", phase: "dusk", rising: false, ...wx } });
const DUSK = {}, NIGHT = { phase: "night", condition: "clear-night" };
const install = (p) => p.evaluate(() => {
  const R = (window.__lf = { covered: {}, noteHits: 0, opened: 0, beats: [], scenes: [], most: 0, least: 99, hung: 0, carried: 0, arms: 0, mouth: false, window: false, head: 0, notes: false, finger: false, tail: 0, smock: false, apples: [], given: 0, claps: 0, turned: false, umbrella: false, hoods: 0, hoodCaller: false, caps: 0, scarves: 0, clouds: false, snow: 0, pyramidSnow: false, sway: false, lean: 0, glow: 0, buerUp: false, ground: false, buerOutside: false, empty: false, branch: false, gone: false, flicker: false, buerWorn: false, fixed: false, bottom: 0, n: 0, loose: 0, last: "", held: 0 });
  setInterval(() => {
    const G = document.querySelector('[data-lf="group"]'), St = document.querySelector('[data-lf="street"]');
    const roots = [G, St].filter(Boolean);
    if (!G) return;
    const scene = G.dataset.scene, beat = G.dataset.beat || "";
    if (R.scenes.at(-1) !== scene) R.scenes.push(scene);
    if (beat && R.beats.at(-1) !== beat) R.beats.push(beat);
    const all = (s) => roots.flatMap((r) => [...r.querySelectorAll(s)]);
    const lamps = all('[data-lf="lantern"]'), hung = lamps.filter((l) => l.dataset.hung != null).length;
    R.hung = Math.max(R.hung, hung);
    if (scene === "farmer" && beat === "stand") R.most = hung;
    R.carried = Math.max(R.carried, lamps.filter((l) => l.dataset.carried != null).length);
    R.glow = Math.max(R.glow, ...lamps.map((l) => parseFloat(l.querySelector(".glow").style.width)));
    R.flicker = R.flicker || lamps.some((l) => getComputedStyle(l.querySelector(".glow")).animationName !== "none");
    R.caps = Math.max(R.caps, lamps.filter((l) => l.querySelector('[data-look="cap"]')).length);
    const kids = all('[data-who^="kid"]'), buer = all('[data-who="buer"]')[0], caller = all('[data-who="caller"]')[0];
    const shown = kids.filter((k) => +k.style.opacity > 0.9);
    R.n = Math.max(R.n, shown.length);
    // while the ring goes round, every child's two hands are each in another child's
    // (from a few looks into the beat: the hands of the clap are still drawn as the beat turns)
    R.held = beat === R.last ? R.held + 1 : 0;
    R.last = beat;
    if (scene === "ring" && /^(round|back)$/.test(beat) && R.held > 4) {
      const at = all('[data-hand^="kid"]').map((e) => [e.dataset.hand, new DOMMatrixReadOnly(e.style.transform)]);
      R.loose += at.filter(([who, m]) => !at.some(([o, n]) => o !== who && Math.hypot(m.m41 - n.m41, m.m42 - n.m42) <= 2)).length;
    }
    // in the ring no arm is longer than an arm
    if (scene === "ring" && /^(closed|round|back)$/.test(beat) && R.held > 4) R.arms = Math.max(R.arms, ...all('[data-arm^="kid"]').map((e) => parseFloat(e.style.width)));
    R.umbrella = R.umbrella || !!document.querySelector('#skyfolk-decor [data-look="umbrella"], #skyfolk-show [data-look="umbrella"]');
    R.hoods = Math.max(R.hoods, kids.filter((k) => k.querySelector('[data-look="hood"]')).length);
    R.scarves = Math.max(R.scarves, kids.filter((k) => k.querySelector('[data-look="scarf"]')).length);
    R.snow = Math.max(R.snow, [...kids, ...(buer ? [buer] : [])].filter((k) => k.querySelector('[data-look="snow"]')).length);
    const pyr = G.querySelector('[data-lf="pyramid"] img');
    if (pyr) R.pyramidSnow = R.pyramidSnow || new DOMMatrixReadOnly(getComputedStyle(pyr).transform).m41 < 0;
    const frame = G.querySelector('[data-lf="frame"]');
    R.sway = R.sway || (!!frame && frame.getAnimations().length > 0 && lamps.some((l) => l.dataset.hung != null && l.getAnimations().length > 0));
    R.lean = Math.max(R.lean, kids.filter((k) => /rotate\(-?[1-9]/.test(k.firstElementChild.style.transform)).length);
    R.clouds = R.clouds || !!G.querySelector(".lf-cloud");
    R.notes = R.notes || !!G.querySelector(".lf-note");
    if (caller) {
      R.hoodCaller = R.hoodCaller || !!caller.querySelector('[data-look="hood"]');
      if (roots.some((r) => r.dataset.beat === "call" || r.dataset.beat === "nod")) R.mouth = true;
    }
    const win = all('[data-lf="window"]')[0];
    if (win && +win.style.opacity > 0.9) { R.window = true; const head = win.querySelector('[data-lf="head"]'); if (+head.style.opacity > 0.9) R.head = Math.max(R.head, 1 + (head.style.top === "5px" ? 1 : 0)); }
    R.finger = R.finger || !!G.querySelector('[data-lf="finger"]');
    if (/^tail2$/.test(beat)) R.tail = 2;
    // nobody stands in front of a child's face while the ring is open, and no note passes over a face or a lantern
    const hit = (a, c) => a.left < c.right && c.left < a.right && a.top < c.bottom && c.top < a.bottom;
    const seen = (e) => +e.style.opacity > 0.5;
    const face = (k) => { const r = k.getBoundingClientRect(); return { left: r.left + 6, right: r.right - 6, top: r.top + 9, bottom: r.top + 16 }; };
    // he comes and goes on foot: faded only outside the group, as he comes in
    if (scene === "farmer" && buer && +buer.style.opacity < 0.9) {
      const off = Math.abs(buer.getBoundingClientRect().x + 16 - G.getBoundingClientRect().x - G.offsetWidth / 2);
      if (off < G.offsetWidth / 2) R.ghost = beat;
    }
    if (scene === "farmer" && /^(enter|round|beckon|tail|chase|home|laugh|apples)/.test(beat)) {
      if (beat === "enter") R.opened = shown.filter((k) => Math.abs(k.getBoundingClientRect().x + 12 - G.getBoundingClientRect().x - G.offsetWidth / 2) > 40).length;
      for (const k of shown) for (const o of beat === "enter" ? [] : [buer, G.querySelector('[data-lf="basket"]'), ...shown]) {
        if (!o || o === k || +o.style.zIndex < +k.style.zIndex) continue;
        if (o === buer && !seen(o)) continue;
        const r = o.getBoundingClientRect(), in2 = { left: r.left + 4, right: r.right - 4, top: r.top + 3, bottom: r.bottom };
        if (hit(in2, face(k))) R.covered[beat] = `${o.dataset.who || "basket"} ${k.dataset.who}`;
      }
    }
    for (const n of all(".lf-note")) {
      const r = n.getBoundingClientRect(), in2 = { left: r.left + 2, right: r.right - 2, top: r.top + 2, bottom: r.bottom - 2 };
      if (+getComputedStyle(n).opacity > 0.3 && (shown.some((k) => hit(in2, face(k))) || lamps.some((l) => hit(in2, l.querySelector("img").parentElement.getBoundingClientRect())))) R.noteHits++;
    }
    R.claps = +G.dataset.claps || 0;
    R.given = +G.dataset.given || 0;
    const b = G.querySelector('[data-lf="basket"]');
    if (b) {
      if (b.dataset.on === "back") R.buerWorn = true;
      if (b.dataset.on === "ground") R.ground = true;
      if (R.apples.at(-1) !== b.dataset.apples) R.apples.push(b.dataset.apples);
    }
    if (beat === "chase" && buer && +buer.style.opacity > 0.9) R.buerUp = true;
    if (scene === "ring" && buer && b && b.dataset.apples === "0" && b.dataset.on === "ground") R.empty = true;
    const br = G.querySelector('[data-lf="branch"]');
    if (br && br.dataset.loose) R.branch = true;
    if (br && !br.dataset.loose && beat === "go") R.gone = true;
    R.fixed = "sfFixed" in G.dataset;
    if (R.fixed) R.bottom = Math.round(innerHeight - G.getBoundingClientRect().bottom);
  }, 60);
});
const run = async (p, done, ms) => { await install(p); await until(p, done, null, ms); return p.evaluate(() => window.__lf); };
const scene = (name, wx, done, check, o = {}) => h.test(name, async (p) => check(await run(p, done, o.ms || 60000), p), { mode: "window", cfg: cfg(wx), timeout: 120000, ...o });

describe("Lambertusfest", () => {
  scene("dusk: the caller under the window, two lanterns hung with both hands, the ring round and back", DUSK, () => __lf.claps >= 2 && __lf.beats.includes("back"), (r) => {
    assert.deepEqual(r.scenes.slice(0, 2), ["call", "ring"]);
    assert.ok(r.mouth && r.window && r.head === 2, JSON.stringify(r));
    assert.equal(r.carried, 2);
    assert.equal(r.hung, 6);
    assert.equal(r.n, 6);
    assert.equal(r.loose, 0);
    assert.ok(r.arms > 0 && r.arms <= 21, `${r.arms}`);
    assert.ok(r.notes && !r.flicker && !r.umbrella, JSON.stringify(r));
    assert.equal(r.noteHits, 0);
    for (const v of ["wait", "hang", "empty", "closed", "round", "clap", "back"]) assert.ok(r.beats.includes(v), v);
  });
  scene("night: six lanterns at once, the finger, the tail of two, the stamping, an apple for each, the basket put by", NIGHT, () => __lf.empty, (r) => {
    assert.equal(r.scenes[0], "farmer");
    assert.equal(r.most, 6);
    assert.ok(r.finger && r.buerWorn && r.ground && r.buerUp, JSON.stringify(r));
    assert.equal(r.opened, 6);
    assert.deepEqual(r.covered, {});
    assert.equal(r.ghost, undefined);
    assert.equal(r.tail, 2);
    assert.equal(r.given, 6);
    assert.equal(r.apples.at(-1), "0");
    for (const v of ["open", "enter", "beckon1", "tail1", "beckon2", "tail2", "chase", "home", "apples", "aside"]) assert.ok(r.beats.includes(v), v);
  }, { ms: 75000 });
  scene("the small hours: no lantern, no child, the farmer tucks the branch in", { ...NIGHT, rising: true }, () => __lf.gone, (r) => {
    assert.equal(r.hung, 0);
    assert.equal(r.n, 0);
    assert.ok(r.branch && r.buerWorn);
  });
  scene("rain: hoods in the ring and on the caller, a cap over every lantern, no umbrella", { condition: "rainy" }, () => __lf.hung === 6, (r) => {
    assert.equal(r.hoods, 6);
    assert.equal(r.caps, 6);
    assert.ok(r.hoodCaller && !r.umbrella);
  });
  scene("wind: the pyramid and lanterns sway, the ring leans in", { ...NIGHT, condition: "windy" }, () => __lf.beats.includes("enter"), (r) => {
    assert.ok(r.sway && r.lean >= 4, JSON.stringify(r));
  });
  scene("snow: white on branches, heads and cap; the empty basket and the farmer beside the pyramid", { ...NIGHT, condition: "snowy", temperature: -2 }, () => __lf.empty, (r) => {
    assert.ok(r.pyramidSnow && r.snow === 7, JSON.stringify(r));
  }, { ms: 75000 });
  scene("fog: wide soft halos", { condition: "fog" }, () => __lf.hung >= 4, (r) => assert.ok(r.glow >= 40, `${r.glow}`));
  scene("frost: scarves and breath", { temperature: -8 }, () => __lf.clouds, (r) => assert.equal(r.scarves, 6));
  scene("390 px with nothing wide: the group at the bottom of the screen", DUSK, () => __lf.hung === 6, (r) => {
    assert.ok(r.fixed && r.bottom >= 0 && r.bottom <= 6, JSON.stringify([r.fixed, r.bottom]));
  }, { viewport: PHONE, query: { cols: "4", stack: "0" } });
});
