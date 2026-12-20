// Erster Mai on the mock dashboard: in the small hours of the eve two
// guards flank the lying pole and see off a creeping pair; in the morning
// the crews push it to half-way and it stays there; in the evening a
// chain of dancers crosses in front of the standing pole and back while
// the others clap; on the day the birch stands by its house on another
// card than the pole, set there in the small hours; the day after, an
// adult and a child walk by. Scrolling, dialogs, keep-clear and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "erster-mai-de";
const cfg = (part, condition, phase, rising, date) => ({
  ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3,
  preview: { date, condition, phase, rising, temperature: 9 },
});
const install = (p) => p.evaluate(() => {
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), w = img.parentElement.offsetWidth;
    return Math.round(-m.m41 / w);
  };
  window.__box = (id) => T.decor(id)[0] || null;
  window.__poleF = () => { const b = __box("pole"); const img = b && b.querySelector("img"); return img ? __frame(img) : null; };
  window.__birchF = () => { const b = __box("birchHouse"); const img = b && b.querySelector("img"); return img ? __frame(img) : null; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__centres = (name) => __seen(name).map((a) => { const r = a.getBoundingClientRect(); return r.left + r.width / 2; });
});
const poll = (p, body, ms = 60000) => p.evaluate(async ([body, ms]) => {
  const t0 = Date.now();
  let last = null;
  while (Date.now() - t0 < ms) {
    last = await eval(body);
    if (last) return last;
    await T.sleep(200);
  }
  return last;
}, [body, ms]);

describe("erster-mai-de", () => {
  h.test("the eve's small hours: guards flank the lying pole and a creeping pair is seen off", async (p) => {
    await install(p);
    await until(p, () => __seen("guard").length >= 2 && __poleF() != null && __poleF() % 8 === 0, null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    const saw = await poll(p, `__seen("sneak").length >= 1`, 30000);
    assert.ok(saw, "the neighbouring pair creeps in");
    const gone = await poll(p, `__seen("guard").length >= 2 && __seen("sneak").length === 0`, 40000);
    assert.ok(gone, "seen off, the guards still at the trunk");
  }, { mode: "window", cfg: cfg("lead", "clear-night", "night", true, "2027-04-30"), timeout: 150000 });

  h.test("the eve's morning: the pole starts lying, is pushed to half-way and stays there into the next scene", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const t0 = Date.now();
      let phase = 0, lying = false, half = false, left = false, crew = 0, crewNext = 0;
      while (Date.now() - t0 < 150000) {
        const f = __poleF(), raisers = __seen("raiser").length;
        if (phase === 0 && f != null && f % 8 === 0) { lying = true; phase = 1; }
        else if (phase === 1 && f != null && f % 8 === 4) {
          half = true;
          crew = Math.max(crew, raisers);
          if (raisers === 0) phase = 2; // that scene's crew has gone
        } else if (phase === 2) {
          if (raisers === 0) left = true;
          else if (left) {
            crewNext = Math.max(crewNext, raisers);
            if (f != null && f % 8 === 4 && raisers >= 2) return { lying, half, left, crew, crewNext, stayed: true };
            if (f != null && f % 8 !== 4) return { lying, half, left, crew, crewNext, stayed: false };
          }
        }
        await T.sleep(200);
      }
      return { lying, half, left, crew, crewNext, stayed: false };
    });
    assert.ok(r.lying, "the pole starts lying");
    assert.ok(r.half && r.crew >= 2, `pushed to half-way with its crew: ${JSON.stringify(r)}`);
    assert.ok(r.left, "that scene's crew leaves");
    assert.ok(r.stayed && r.crewNext >= 2, "half-way still, with its crew, in the next scene");
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning", true, "2027-04-30"), timeout: 240000 });

  h.test("the eve's afternoon: the pole is pushed upright and stays upright", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const t0 = Date.now();
      let half = false, upAt = 0, crew = 0;
      while (Date.now() - t0 < 100000) {
        const f = __poleF();
        if (f != null && f % 8 === 4) half = true;
        if (half && f != null && f % 8 === 7) {
          crew = Math.max(crew, __seen("raiser").length);
          if (!upAt) upAt = Date.now();
          if (Date.now() - upAt > 3500) return { half, crew, up: f % 8 === 7 };
        }
        await T.sleep(200);
      }
      return { half, crew, up: false };
    });
    assert.ok(r.half, "the afternoon starts at half-way");
    assert.ok(r.up && r.crew >= 2, `upright with its crew: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: cfg("lead", "partlycloudy", "afternoon", false, "2027-04-30"), timeout: 180000 });

  h.test("the eve's evening: the chain crosses together in order and back, clappers at the side", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const t0 = Date.now(), snaps = [];
      const analyse = () => {
        // runs of actors on one side of the trunk, gaps at most 44 px, in x order
        const runs = snaps.map((s) => {
          const pts = [...s.pts].sort((a, b) => a.x - b.x);
          const out = [];
          let run = [];
          for (const pt of pts) {
            const side = Math.sign(pt.x - s.tx);
            if (!side || (run.length && (Math.sign(run[run.length - 1].x - s.tx) !== side || pt.x - run[run.length - 1].x > 44))) { if (run.length >= 2) out.push(run); run = []; }
            run.push(pt);
          }
          if (run.length >= 2) out.push(run);
          return out;
        });
        const sameSeq = (a, b) => a.length === b.length && a.every((el, i) => el === b[i]);
        for (let i = 0; i < runs.length; i++) for (const r0 of runs[i]) {
          const side0 = Math.sign(r0[0].x - snaps[i].tx);
          for (let j = i + 1; j < runs.length; j++) {
            const cross = runs[j].filter((r1) => Math.sign(r1[0].x - snaps[j].tx) === -side0);
            for (const r1 of cross) {
              const members = r0.filter((pt) => r1.some((q) => q.a === pt.a)).map((pt) => pt.a);
              if (members.length < 2) continue;
              const farOrder = r1.filter((pt) => members.includes(pt.a)).map((pt) => pt.a);
              if (!sameSeq(farOrder, members)) continue;
              const gapsOk = r0.every((pt, k) => k === 0 || pt.x - r0[k - 1].x <= 44);
              if (!gapsOk) continue;
              for (let k = j + 1; k < runs.length; k++) {
                const back = runs[k].filter((r2) => Math.sign(r2[0].x - snaps[k].tx) === side0);
                for (const r2 of back) {
                  const backOrder = r2.filter((pt) => members.includes(pt.a)).map((pt) => pt.a);
                  if (sameSeq(backOrder, members)) {
                    const all = new Set(snaps.flatMap((s) => s.pts.map((pt) => pt.a)));
                    const clappers = [...all].filter((a) => !members.includes(a)).length;
                    return { ok: true, dancers: members.length, clappers };
                  }
                }
              }
            }
          }
        }
        return { ok: false };
      };
      const prog = new Map();
      while (Date.now() - t0 < 110000) {
        const b = __box("pole");
        const els = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
        if (b && els.length) {
          const TX = b.getBoundingClientRect().left + 32;
          const pts = els.map((a) => ({ a, x: a.getBoundingClientRect().left + a.getBoundingClientRect().width / 2 }));
          snaps.push({ tx: TX, pts });
          let returned = 0;
          for (const pt of pts) {
            if (Math.abs(pt.x - TX) <= 24) continue;
            const s = Math.sign(pt.x - TX), cur = prog.get(pt.a) || { side: s, crossed: false, returned: false };
            if (cur.side === s && !cur.crossed && prog.has(pt.a)) { /* still on its first side */ }
            else if (prog.has(pt.a) && cur.side !== s && !cur.crossed) cur.crossed = true;
            else if (cur.crossed && cur.side !== s) cur.returned = true;
            if (cur.side !== s && !cur.crossed) cur.side = s;
            else if (cur.crossed && cur.side !== s) cur.side = s;
            prog.set(pt.a, cur);
            if (cur.returned) returned++;
          }
          if (returned >= 2) return analyse();
        }
        await T.sleep(180);
      }
      return analyse();
    });
    assert.ok(r.ok, "each dancer crosses in order and comes back in order");
    assert.ok(r.dancers >= 2, `the whole chain on this card: ${r.dancers} dancers`);
    assert.ok(r.clappers >= 1, `clappers at the side: ${r.clappers}`);
  }, { mode: "window", cfg: cfg("lead", "clear-night", "night", false, "2027-04-30"), timeout: 200000 });

  h.test("1 May morning: the dressed pole up, the birch standing by its house on another card", async (p) => {
    await install(p);
    await until(p, () => __box("pole") && __box("birchHouse") && __seen("villager").length >= 2, null, 60000);
    const r = await p.evaluate(() => {
      const ds = sfTest.DECOR.list.filter((d) => ["pole", "birchHouse"].includes(d.id));
      const cardOf = (id) => { const d = ds.find((x) => x.id === id); const b = d && [...d.boxes.values()][0]; return b && b.card.el; };
      return { sameCard: cardOf("pole") === cardOf("birchHouse"), pole: __poleF() % 8, birch: __birchF() };
    });
    assert.equal(r.sameCard, false, "the birch and its house stand on another card than the pole");
    assert.equal(r.pole, 7, "the pole stands upright");
    assert.ok(r.birch >= 3, `the birch stands by the door: frame ${r.birch}`);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", true, "2027-05-01"), timeout: 150000 });

  h.test("1 May in the small hours: the setter carries the birch in and it stands by the door", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const t0 = Date.now();
      let first = null, setter = false;
      while (Date.now() - t0 < 70000) {
        if (__seen("setter").length) setter = true;
        const f = __birchF();
        if (f != null && first == null) first = f;
        if (f >= 3) return { first, f, setter };
        await T.sleep(200);
      }
      return { first, f: __birchF(), setter };
    });
    assert.ok(r.setter, "the setter is there with the birch");
    assert.ok(r.first != null && r.first < 3, `the house waits bare at first: ${r.first}`);
    assert.ok(r.f >= 3, `then the birch stands: ${r.f}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", true, "2027-05-01"), timeout: 150000 });

  h.test("2 May morning: an adult and a child walk by the standing pole", async (p) => {
    await install(p);
    await until(p, () => __seen("villager").length >= 1 && __seen("child").length >= 1 && __poleF() % 8 === 7, null, 60000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "after");
  }, { mode: "window", cfg: cfg("after", "sunny", "morning", true, "2027-05-02"), timeout: 150000 });

  h.test("on the real date, without a preview: the pole stands and the village dances round it", async (p) => {
    await install(p);
    await until(p, () => __box("pole") && __poleF() % 8 === 7 && __seen("villager").length >= 2, null, 90000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
    const r = await p.evaluate(async () => {
      const t0 = Date.now(), sideOf = new Map(), crossed = new Set(), seen = new Set();
      const tx = () => { const b = __box("pole"); return b ? b.getBoundingClientRect().left + 32 : null; };
      while (Date.now() - t0 < 120000) {
        const TX = tx();
        for (const a of [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")]) {
          if (+getComputedStyle(a).opacity <= 0.5) continue;
          const rect = a.getBoundingClientRect(), cx = rect.left + rect.width / 2;
          if (!(rect.right > 0 && rect.left < innerWidth && rect.top < innerHeight && rect.bottom > 0)) continue;
          seen.add(a);
          if (TX == null || Math.abs(cx - TX) <= 24) continue;
          const s = Math.sign(cx - TX);
          if (!sideOf.has(a)) sideOf.set(a, s);
          else if (sideOf.get(a) !== s) crossed.add(a);
        }
        if (crossed.size >= 2) return { crossed: crossed.size, seen: seen.size };
        await T.sleep(180);
      }
      return { crossed: crossed.size, seen: seen.size };
    });
    assert.ok(r.crossed >= 2, `dancers move round the pole, crossing it: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: { ...only(ID), breaks: true, play_minutes: 3, preview: { date: "2027-05-01", condition: "sunny", phase: "morning", rising: true, temperature: 9 } }, timeout: 240000 });

  h.test("on a phone in the afternoon: the dance plays and every figure stays on the screen while it plays", async (p) => {
    await install(p);
    await until(p, () => __box("pole") && __seen("villager").length >= 2, null, 60000);
    const r = await p.evaluate(async () => {
      const t0 = Date.now();
      let crossed = false, most = 0, minX = Infinity, maxX = -Infinity;
      const entered = new Map();
      const tx = () => { const b = __box("pole"); return b ? b.getBoundingClientRect().left + 32 : null; };
      while (Date.now() - t0 < 90000) {
        const els = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
        const TX = tx();
        let onScreen = 0;
        for (const a of els) {
          const rect = a.getBoundingClientRect(), cx = rect.left + rect.width / 2;
          // an actor counts once it has entered the screen; before that it sits off it, waiting
          if (rect.right > 0 && rect.left < innerWidth && !entered.has(a)) entered.set(a, 0);
          if (!entered.has(a)) continue;
          minX = Math.min(minX, cx); maxX = Math.max(maxX, cx);
          if (cx >= 0 && cx <= innerWidth) onScreen++;
          if (TX != null && Math.abs(cx - TX) > 24) {
            const s = Math.sign(cx - TX);
            if (!entered.get(a)) entered.set(a, s);
            else if (entered.get(a) !== s) crossed = true;
          }
        }
        most = Math.max(most, onScreen);
        if (crossed) return { crossed, most, minX, maxX, w: innerWidth };
        await T.sleep(180);
      }
      return { crossed, most, minX, maxX, w: innerWidth };
    });
    assert.ok(r.crossed, "the chain crosses the pole on the phone");
    assert.ok(r.most >= 2, `figures on the phone: ${r.most}`);
    assert.ok(r.minX >= -16 && r.maxX <= r.w + 16, `every figure's centre on the screen: ${Math.round(r.minX)}..${Math.round(r.maxX)} of ${r.w}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "sunny", "afternoon", false, "2027-05-01"), timeout: 180000 });
});
