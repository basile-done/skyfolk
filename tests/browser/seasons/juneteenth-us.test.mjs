// Juneteenth's story on the mock dashboard: the graves in the morning, the
// red table and the grill, the neighbour's dish and the ball game in the
// afternoon (her pot stays on the table), the reader at dusk, the lamps and the far festival at night,
// the small hours and dawn, rain, snow, heat, frost, storm and fog, a phone,
// and layouts with no card wide enough, where every scene plays whole on the
// bottom edge and nobody walks over a picture: a scene never splits between
// cards, or between a card and the edge.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "juneteenth-us";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const WIDE = { cols: "1" }; // full-width cards: room for the grill or the reader beside the table
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
// The decorations settled in (they grow from a smaller self when first drawn).
const settled = (p, ...ids) => until(p, (ids) => ids.every((id) => {
  const b = T.decor(id)[0];
  return b && !b.getAnimations({ subtree: true }).some((a) => a.playState === "running" && a.effect.getComputedTiming().iterations === 1);
}), ids, 12000);
// A decoration now: its box, the card under it and its picture's frame.
const decor = (p, id) => p.evaluate((id) => T.decor(id).map((b) => {
  const r = __rect(b), img = b.querySelector("img"), w = parseFloat(img.parentNode.parentNode.style.width);
  const x = r.left + r.width / 2;
  const card = T.cards().findIndex((c) => Math.abs(r.bottom - c.t - 2) < 2 && x >= c.l && x <= c.r);
  const frame = Math.round(-parseFloat(/translateX\((-?[\d.]+)px\)/.exec(img.style.transform || "translateX(0px)")[1]) / w) + 0;
  return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, card, frame, glows: b.querySelectorAll(".glow").length };
}), id);
// An actor now: where it stands, the card under its feet, what it wears.
const who = (p, name) => p.evaluate((sel) => {
  const e = document.querySelector(sel);
  if (!e) return null;
  const r = __rect(e), x = r.left + r.width / 2;
  const card = T.cards().findIndex((c) => Math.abs(r.bottom - c.t - 2) < 5 && x >= c.l - 8 && x <= c.r + 8);
  return { x, b: r.bottom, l: r.left, r: r.right, card, op: +getComputedStyle(e).opacity, wears: [...e.querySelectorAll("img[data-look]")].map((i) => i.dataset.look).filter(Boolean) };
}, actor(name));
// Shown, and in one place on the screen for 400 ms.
const NARROW = { viewport: PHONE, query: { cols: "5", stack: "0" } }; // no card wide enough for any picture
// Watch for ms, every 50 ms: the pictures on the bottom edge (or in a
// decoration) and the shown actors: the largest overlap in px of each actor
// with each picture, the actors seen, the frames each picture and actor showed,
// the smallest gap between the ball and the pitcher's head.
const watch = (p, ms, pictures) => p.evaluate(async ([ms, ids]) => {
  const out = { over: {}, seen: {}, frames: {}, order: {}, ball: 0, still: {} };
  const frameOf = (img, w) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / w) + 0;
  const all = (id) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${id}"]`)].concat(T.decor(id));
  const last = {};
  for (const t0 = performance.now(); performance.now() - t0 < ms; await T.sleep(50)) {
    const boxes = {};
    for (const id of ids) for (const e of all(id)) {
      boxes[id] = __rect(e);
      const img = e.querySelector("img");
      if (img) {
        const f = frameOf(img, boxes[id].width), seq = (out.order[id] = out.order[id] || []);
        (out.frames[id] = out.frames[id] || {})[f] = 1;
        if (seq[seq.length - 1] !== f) seq.push(f); // the frames in the order shown
      }
    }
    for (const e of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const name = e.dataset.sfActor;
      if (ids.includes(name) || +getComputedStyle(e).opacity < 0.5) continue;
      const r = __rect(e);
      if (r.right < 0 || r.left > innerWidth) continue;
      const img = e.querySelector("img.st"), wears = [...e.querySelectorAll("img[data-look]")].map((i) => i.dataset.look);
      const s = (out.seen[name] = out.seen[name] || { wears: {}, tied: 0, n: 0 });
      s.n++;
      s.tied += "sfTied" in e.dataset ? 1 : 0;
      for (const w of wears) if (w) s.wears[w] = 1;
      (out.frames[name] = out.frames[name] || {})[frameOf(img, r.width)] = 1;
      const same = last[name] === Math.round(r.left);
      last[name] = Math.round(r.left);
      out.still[name] = (out.still[name] || 0) + (same ? 50 : 0);
      for (const [id, b] of Object.entries(boxes)) out.over[id] = Math.max(out.over[id] ?? -999, Math.min(r.right, b.right) - Math.max(r.left, b.left));
    }
    const ball = document.querySelector('#skyfolk-show [data-sf-actor="ball"]'), dad = document.querySelector('#skyfolk-show [data-sf-actor="father"]');
    if (ball && dad && +getComputedStyle(ball).opacity > 0.5) {
      const b = __rect(ball), d = __rect(dad), cx = d.left + d.width / 2; // his head: 9 px each side of his middle, the top 14 px
      out.ball = Math.max(out.ball, Math.min(Math.min(b.right, cx + 9) - Math.max(b.left, cx - 9), Math.min(b.bottom, d.top + 14) - Math.max(b.top, d.top)));
    }
  }
  return out;
}, [ms, pictures]);
const keys = (o) => Object.keys(o || {}).map(Number).sort((a, b) => a - b);
const standing = (p, name, timeout = 30000) => until(p, (sel) => {
  const e = document.querySelector(sel);
  if (!e || +getComputedStyle(e).opacity < 0.95) return false;
  const x = Math.round(__rect(e).left), now = performance.now();
  if (e.dataset.jtX !== String(x)) { e.dataset.jtX = String(x); e.dataset.jtT = String(now); return false; }
  return now - +e.dataset.jtT > 400;
}, actor(name), timeout);

describe("juneteenth-us", () => {
  h.test("morning: grandmother, parent and child stand beside the two stones on their card", async (p) => {
    await settled(p, "stones");
    const [stones] = await decor(p, "stones");
    assert.ok(stones.card >= 0, "the stones on a card top");
    for (const name of ["gran", "mother", "girl"]) await standing(p, name);
    const family = [await who(p, "gran"), await who(p, "mother"), await who(p, "girl")];
    for (const f of family) assert.equal(f.card, stones.card, "on the stones' card");
    const side = family[0].x < stones.l ? -1 : 1;
    for (const f of family) assert.ok(side < 0 ? f.x < stones.l : f.x > stones.r, "beside the stones, not on them");
    assert.ok(Math.abs(family[0].x - (side < 0 ? stones.l : stones.r)) < 30, "grandmother nearest");
    assert.equal(await p.evaluate(() => T.decor("table").length + T.decor("grill").length), 0, "no food at the graves");
    assert.equal(await p.$(actor("boy")), null);
    // where each was last seen, watched from now until all three are gone
    const leaving = p.evaluate(async (names) => {
      const out = {};
      for (const t0 = performance.now(); performance.now() - t0 < 25000; await T.sleep(30)) {
        const here = names.map((n) => [n, document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)]).filter(([, e]) => e && +getComputedStyle(e).opacity > 0.05);
        if (!here.length) return out;
        for (const [n, e] of here) { const r = __rect(e); out[n] = r.left + r.width / 2; }
      }
      return null;
    }, ["gran", "mother", "girl"]);
    const w = await watch(p, 9000, ["stones"]);
    assert.ok(keys(w.frames.gran).includes(8), `she tells: ${keys(w.frames.gran)}`);
    assert.ok(w.over.stones <= 0, `nobody on the stones: ${w.over.stones}`);
    // and they leave again, all three, the way they came
    const last = await leaving;
    assert.ok(last, "gone within 25 s");
    for (const [i, n] of ["gran", "mother", "girl"].entries()) assert.ok((last[n] - family[i].x) * side > 5, `${n} walks away from the stones: ${family[i].x} to ${last[n]}`);
    assert.equal((await decor(p, "stones")).length, 1, "the stones stay");
  }, { mode: "window", cfg: cfg("sunny", "morning", { rising: true }), timeout: 60000 });

  h.test("afternoon: the red table with the grill beside it; the neighbour brings a dish to the table; then the child bats the parent's pitch on the nearest other card", async (p) => {
    await settled(p, "table", "grill");
    const [table] = await decor(p, "table"), [grill] = await decor(p, "grill");
    assert.ok(table.card >= 0 && grill.card === table.card, "both on one card");
    assert.ok(grill.l >= table.r - 2 || grill.r <= table.l + 2, "side by side");
    assert.ok(table.frame >= 4 && table.frame < 12, `the laid table with its people, no pot on it yet: ${table.frame}`);
    await until(p, (s) => document.querySelector(s)?.querySelector('img[data-look="dish"]'), actor("neighbour"), 15000);
    await standing(p, "neighbour");
    const n = await who(p, "neighbour");
    assert.equal(n.card, table.card);
    assert.ok(Math.min(Math.abs(n.x - table.l), Math.abs(n.x - table.r)) < 30, "at the table's end");
    await until(p, (s) => { const e = document.querySelector(s); return e && !e.querySelector('img[data-look="dish"]'); }, actor("neighbour"), 8000);
    assert.ok((await decor(p, "table"))[0].frame >= 12, "the pot stands on the table");
    await until(p, (s) => document.querySelector(s), actor("ball"), 30000);
    assert.ok((await decor(p, "table"))[0].frame >= 12, "and stays");
    const boy = await who(p, "boy"), dad = await who(p, "father");
    assert.ok(boy.card >= 0 && boy.card === dad.card && boy.card !== table.card, `the game on its own card: ${boy.card} ${dad.card} ${table.card}`);
    assert.ok(boy.x < dad.x);
    // the ball goes from the pitcher to the batter and back
    const at = (near) => until(p, ([s, x]) => { const e = document.querySelector(s), r = e && __rect(e); return r && Math.abs(r.left + r.width / 2 - x) < 30; }, [actor("ball"), near], 10000);
    await at(boy.x);
    await at(dad.x);
    const w = await watch(p, 5000, ["table", "grill"]);
    assert.ok(w.ball <= 0, `the ball never over his face: ${w.ball}`);
    assert.ok([9, 10].every((f) => keys(w.frames.father).includes(f)), `held out and caught in the glove: ${keys(w.frames.father)}`);
    assert.ok(keys(w.frames.grill).length >= 2, "the cook's tongs move");
  }, { mode: "window", query: WIDE, cfg: cfg("sunny", "afternoon", { temperature: 24 }), timeout: 90000 });

  h.test("dusk: the reader and the listeners stand by the red table; the reader's gestures and the listeners' show; no one else", async (p) => {
    await settled(p, "reading", "table");
    const [reading] = await decor(p, "reading"), [table] = await decor(p, "table");
    assert.ok(reading.card >= 0 && reading.card === table.card, "on one card");
    const gap = Math.max(reading.l - table.r, table.l - reading.r);
    assert.ok(gap >= 8 && gap <= 12, `close by the table, 10 px off: ${gap}`);
    assert.equal(table.frame, 16, "the table with no one at it, lamps lit");
    assert.ok(table.glows >= 5);
    const w = await watch(p, 8000, ["reading"]);
    assert.deepEqual(keys(w.frames.reading), [0, 1, 2], "reading, an arm lifted, the paper lowered");
    assert.equal(await p.evaluate(() => T.decor("grill").length + T.decor("stones").length), 0);
  }, { mode: "window", query: WIDE, cfg: cfg("clear-night", "dusk"), timeout: 60000 });

  h.test("night: lamps over the table with its people, a neighbour comes by, and the small festival far off", async (p) => {
    await settled(p, "table", "park");
    const [table] = await decor(p, "table"), [park] = await decor(p, "park");
    assert.ok([8, 9].includes(table.frame), `people and lamps: ${table.frame}`);
    assert.ok(table.glows >= 5 && table.card >= 0 && park.card >= 0);
    assert.equal(park.card, table.card, "on one card");
    assert.ok(park.r <= table.l || park.l >= table.r, "beside the table");
    const w = await watch(p, 12000, ["table", "park"]);
    assert.ok(keys(w.frames.park).length === 2 && keys(w.frames.table).length === 2, JSON.stringify(w.frames));
    assert.ok(keys(w.frames.neighbour).includes(8), "she greets them");
    assert.ok(w.over.table <= 0 && w.over.park <= 0, JSON.stringify(w.over));
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: false }), timeout: 60000 });

  h.test("small hours: the cold grill, a parent with a lantern, no table", async (p) => {
    await settled(p, "grill");
    const [grill] = await decor(p, "grill");
    assert.equal(grill.frame, 0, "no one at the grill");
    await standing(p, "father");
    const f = await who(p, "father");
    assert.equal(f.card, grill.card);
    assert.ok(f.wears.includes("lantern"));
    assert.equal(await p.evaluate(() => T.decor("table").length), 0);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 60000 });

  h.test("dawn: a parent brings the cloth and the bare table gets it, and it stays when she comes again with the glasses", async (p) => {
    await settled(p, "table");
    assert.equal((await decor(p, "table"))[0].frame, 0, "bare boards");
    await until(p, (s) => document.querySelector(s)?.querySelector('img[data-look="clothRoll"]'), actor("mother"), 15000);
    await until(p, () => T.decor("table")[0].querySelector("img").style.transform !== "translateX(0px)", null, 30000);
    const [table] = await decor(p, "table"), m = await who(p, "mother");
    assert.equal(table.frame, 1, "the cloth is on");
    assert.equal(m.card, table.card);
    assert.ok(!m.wears.includes("clothRoll"), "laid down");
    // the next visit brings the glasses; on a slow machine the 16 s can also take in the
    // one after, with the bowl (frame 3, the dawn's last step): each step stays, in order
    const w = await watch(p, 16000, ["table"]), seq = w.order.table || [];
    assert.deepEqual(seq.slice(0, 2), [1, 2], `the cloth, then the glasses on it: ${JSON.stringify(seq)}`);
    assert.ok(seq.every((f, i) => f === i + 1), `each step stays, never bare again: ${JSON.stringify(seq)}`);
  }, { mode: "window", cfg: cfg("sunny", "dawn", { rising: true }), timeout: 60000 });

  h.test("afternoon rain: covers and held umbrellas at the table and the grill, the neighbour under one, no ball game", async (p) => {
    await settled(p, "table", "grill");
    assert.ok([0, 1].includes((await decor(p, "table"))[0].frame), "the wet table");
    await standing(p, "neighbour");
    assert.ok((await who(p, "neighbour")).wears.includes("umbrella"));
    await until(p, (s) => !document.querySelector(s), actor("neighbour"), 20000);
    await p.evaluate(() => T.sleep(2500));
    assert.equal(await p.$(actor("boy")), null);
    assert.equal(await p.$(actor("ball")), null);
  }, { mode: "window", cfg: cfg("rainy", "afternoon"), timeout: 60000 });

  h.test("on a phone: the table and the grill on cards, whole on the screen", async (p) => {
    await settled(p, "table", "grill");
    const both = [];
    for (const id of ["table", "grill"]) {
      const [d] = await decor(p, id);
      assert.ok(d.card >= 0 && d.l >= 0 && d.r <= 390, `${id}: ${JSON.stringify(d)}`);
      both.push(d);
    }
    assert.equal(both[0].card, both[1].card, "the grill on the table's card");
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "afternoon"), timeout: 60000 });

  h.test("afternoon, rain, later in the day: the neighbour comes by without a pot once hers stands on the table", async (p) => {
    await until(p, (s) => document.querySelector(s)?.querySelector('img[data-look="dish"]'), actor("neighbour"), 15000);
    await until(p, (s) => !document.querySelector(s), actor("neighbour"), 20000);
    await standing(p, "neighbour");
    const w = await watch(p, 2500, ["table"]);
    assert.ok(w.seen.neighbour && !w.seen.neighbour.wears.dish, JSON.stringify(w.seen));
    assert.ok(keys(w.frames.table).every((f) => f >= 20), `the pot is still there: ${keys(w.frames.table)}`);
  }, { mode: "window", cfg: cfg("rainy", "afternoon"), timeout: 60000 });

  // The drops and puffs of the show now: how far each starts from a decoration's foot.
  const marks = (p, id, ms) => p.evaluate(async ([id, ms]) => {
    const b = __rect(T.decor(id)[0]), out = [], had = new WeakSet();
    for (const t0 = performance.now(); performance.now() - t0 < ms; await T.sleep(16)) for (const e of document.querySelectorAll(".pt")) {
      if (had.has(e)) continue;
      had.add(e);
      const r = __rect(e), x = r.left + r.width / 2 - b.left;
      if (x > -14 && x < b.width + 14) out.push({ x, up: b.bottom - r.top });
    }
    return out;
  }, [id, ms]);
  h.test("afternoon, hot: the drops at the table start at the elders' brows, not at the cloth", async (p) => {
    await settled(p, "table", "grill");
    const m = await marks(p, "table", 6000), high = m.filter((q) => q.up > 28);
    assert.ok(high.length >= 2 && high.length >= m.length - 1, JSON.stringify(m));
    for (const q of high) assert.ok(q.x < 16 || q.x > 88, JSON.stringify(q));
  }, { mode: "window", query: WIDE, cfg: cfg("sunny", "afternoon", { temperature: 38 }), timeout: 60000 });

  h.test("night, snow and frost: breath at the elders' mouths, snow on the table and on the neighbour, the food covered, lamps lit", async (p) => {
    await settled(p, "table", "park");
    const [table] = await decor(p, "table");
    assert.ok([12, 13].includes(table.frame) && table.glows >= 5, JSON.stringify(table));
    assert.equal(await p.evaluate(() => T.decor("table")[0].querySelectorAll("img").length), 2, "the picture and its snow");
    const m = (await marks(p, "table", 6000)).filter((q) => Math.min(Math.abs(q.x - 10), Math.abs(q.x - 92)) < 8); // before a mouth, not the neighbour's
    assert.ok(m.filter((q) => q.up > 24 && q.up < 50).length >= 3, JSON.stringify(m));
    await until(p, (s) => document.querySelector(s)?.querySelector('img[data-look="snow"]'), actor("neighbour"), 20000);
  }, { mode: "window", query: WIDE, cfg: cfg("snowy", "night", { rising: false, temperature: -8 }), timeout: 60000 });

  h.test("dusk, storm: one umbrella over the listeners, one over the reader; the paper and the cloth flutter", async (p) => {
    await settled(p, "table", "reading");
    const w = await watch(p, 12000, ["table", "reading"]);
    assert.deepEqual(keys(w.frames.table), [18, 19], "covered, alone, the cloth still and fluttering");
    assert.ok(keys(w.frames.reading).includes(1) && keys(w.frames.reading).includes(2), JSON.stringify(w.frames));
    assert.equal(await p.evaluate(() => Math.round(__rect(T.decor("reading")[0]).height)), 50, "the tall picture with the umbrellas");
  }, { mode: "window", query: WIDE, cfg: cfg("lightning-rainy", "dusk"), timeout: 60000 });

  h.test("morning, rain: each of the three at the stones under an umbrella", async (p) => {
    await settled(p, "stones");
    const w = await watch(p, 8000, ["stones"]);
    for (const name of ["gran", "mother", "girl"]) assert.ok(w.seen[name] && w.seen[name].wears.umbrella, name);
    assert.ok(w.over.stones <= 14, "only an umbrella's rim may reach over the grass");
  }, { mode: "window", cfg: cfg("rainy", "morning", { rising: true }), timeout: 60000 });

  h.test("afternoon, fog: the lamps over the laid table are lit", async (p) => {
    await settled(p, "table", "grill");
    const [table] = await decor(p, "table");
    assert.ok([8, 9].includes(table.frame) && table.glows >= 5, JSON.stringify(table));
  }, { mode: "window", cfg: cfg("fog", "afternoon"), timeout: 60000 });

  // No card wide enough: each scene stands on the bottom edge, whole.
  const edge = (p, ...ids) => p.evaluate((ids) => ids.map((id) => {
    const e = document.querySelector(`#skyfolk-show [data-sf-actor="${id}"]`), r = __rect(e);
    return { id, l: r.left, r: r.right, b: r.bottom, fixed: e.hasAttribute("data-sf-fixed"), decor: T.decor(id).length };
  }), ids);
  // Cards wide enough for one picture but not for the scene: three columns
  // (114 px) hold the reading's or the grill's, two (175 px) also a ball game.
  // Nothing of a scene stands on a card then: all of it is on the edge.
  for (const [cols, phase, pictures, people] of [["3", "dusk", ["table", "reading"], []], ["3", "afternoon", ["table", "grill"], ["neighbour", "father", "boy"]], ["3", "night", ["table", "park"], ["neighbour"]], ["2", "afternoon", ["table", "grill"], ["neighbour", "father", "boy"]]]) {
    h.test(`a phone with ${cols} columns, ${phase}: a scene that no card holds whole is on the bottom edge, all of it, and so is whoever comes`, async (p) => {
      await until(p, (ids) => ids.every((id) => document.querySelector(`#skyfolk-show [data-sf-actor="${id}"]`) || T.decor(id).length), pictures, 15000);
      const feet = await p.evaluate(async ([ms, ids, people]) => {
        const out = {};
        for (const t0 = performance.now(); performance.now() - t0 < ms; await T.sleep(100)) {
          for (const id of ids) if (T.decor(id).length) out[`${id} on a card`] = 1;
          for (const name of [...ids, ...people]) {
            const e = document.querySelector(`#skyfolk-show [data-sf-actor="${name}"]`);
            if (e && +getComputedStyle(e).opacity > 0.9) out[name] = Math.min(out[name] ?? 1e9, Math.round(__rect(e).bottom));
          }
        }
        return out;
      }, [phase === "afternoon" ? 16000 : 8000, pictures, people]);
      assert.deepEqual(Object.keys(feet).sort(), [...pictures, ...people].sort(), JSON.stringify(feet));
      for (const [name, b] of Object.entries(feet)) assert.ok(b > 760, `${name} at the bottom edge (a hop is up to 30 px): ${b}`);
    }, { mode: "window", viewport: PHONE, query: { cols, stack: "0" }, cfg: cfg(phase === "afternoon" ? "sunny" : "clear-night", phase, { rising: false }), timeout: 60000 });
  }
  const SCENES = [
    ["morning", {}, ["stones"], ["gran", "mother", "girl"]],
    ["afternoon", {}, ["table", "grill"], ["neighbour", "father", "boy"]],
    ["dusk", {}, ["table", "reading"], []],
    ["night", { rising: false }, ["table", "park"], ["neighbour"]],
    ["night", { rising: true }, ["grill"], ["father"]],
    ["dawn", { rising: true }, ["table", "grill"], ["mother"]],
  ];
  for (const [phase, o, pictures, people] of SCENES) {
    h.test(`a narrow layout, ${o.rising && phase === "night" ? "small hours" : phase}: the whole scene on the bottom edge; whoever comes stops beside the pictures and never crosses them`, async (p) => {
      await until(p, (ids) => ids.every((id) => document.querySelector(`#skyfolk-show [data-sf-actor="${id}"]`)), pictures, 15000);
      const list = await edge(p, ...pictures);
      for (const r of list) assert.ok(r.fixed && !r.decor && r.l >= 0 && r.r <= 390 && Math.abs(r.b - 800) < 6, JSON.stringify(r));
      if (list[1]) assert.ok(list[0].r <= list[1].l || list[1].r <= list[0].l, "side by side");
      const w = await watch(p, phase === "afternoon" ? 20000 : 12000, pictures);
      for (const name of people) assert.ok(w.seen[name] && w.still[name] > 900, `${name} comes and stops: ${JSON.stringify(w.still)}`);
      assert.deepEqual(Object.keys(w.seen).filter((n) => n !== "ball").sort(), [...people].sort(), "no one else");
      for (const id of pictures) if (people.length) assert.ok(w.over[id] <= 0, `over ${id}: ${w.over[id]} px`);
      if (phase === "morning") assert.ok(keys(w.frames.gran).includes(8), "she tells");
      if (phase === "afternoon") {
        assert.ok(w.seen.ball && w.ball <= 0, "the ball is thrown, never over a face");
        assert.ok(w.seen.neighbour.wears.dish, "her dish");
      }
      if (phase === "dusk") assert.deepEqual(keys(w.frames.reading), [0, 1, 2]);
      if (phase === "night" && !o.rising) assert.ok(keys(w.frames.table).length === 2 && keys(w.frames.park).length === 2, "they move");
      if (phase === "dawn") assert.ok(!keys(w.frames.table).slice(1).includes(0) && keys(w.frames.table).includes(1), "the cloth is laid");
    }, { mode: "window", ...NARROW, cfg: cfg(phase === "night" || phase === "dusk" ? "clear-night" : "sunny", phase, o), timeout: 60000 });
  }
  h.test("a narrow layout, snow at night: snow and the lamps' light on the bottom edge too", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("table"), 15000);
    const r = await p.evaluate((s) => { const e = document.querySelector(s); return { pictures: e.querySelectorAll("img").length, glows: e.querySelectorAll(".glow").length }; }, actor("table"));
    assert.deepEqual(r, { pictures: 2, glows: 5 });
    await until(p, (s) => document.querySelector(s)?.querySelector('img[data-look="snow"]'), actor("neighbour"), 20000);
  }, { mode: "window", ...NARROW, cfg: cfg("snowy", "night", { rising: false, temperature: -8 }), timeout: 60000 });
});
