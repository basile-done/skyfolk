// 1 Mai (Romania) on the mock dashboard: the morning (the grill on a card,
// smoke, the mici browning, the table laid), dawn (the coals lit), the
// afternoon (the plate to the table, the ball, the board game), dusk, the
// evening's pack-up, rain (umbrellas, the blanket under its sheet), the coast
// along the bottom of the screen, a storm at dawn, snow, and the real date; that
// nobody walks, stands or hops in the grill or the table, on plain cards and on
// the demo, and the camp stays as it is from one sequence to the next. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "unu-mai-ro";
const SUNNY = { condition: "sunny", phase: "afternoon", temperature: 16 };
const cfg = (pv, wx = {}) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...SUNNY, ...wx } });
// Page helpers: the actors that can be seen, the frame a thing of the camp
// shows, what an actor carries.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__thing = (kind, fw) => {
    const b = T.decor(`unu-mai-${kind}`)[0], img = b && b.querySelector(".pic img");
    const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform);
    return img ? (m ? Math.round(-m[1] / fw) + 0 : 0) : null;
  };
  // The things' states in turn and the child's distance to the grill's picture
  // while it stands still (not over the ground it walks across), from now on.
  window.__watch = () => {
    const log = { near: [], grill: [], passes: 0 };
    let still = 0, x0 = null, on = false;
    log.stop = setInterval(() => {
      const b = T.decor("unu-mai-grill")[0], pic = b && +getComputedStyle(b).opacity > 0 && b.querySelector(".pic"), f = pic ? __thing("grill", 48) : null;
      if (log.grill.at(-1) !== f) log.grill.push(f);
      const here = __seen("griller").length > 0;
      if (here && !on) log.passes++;
      on = here;
      const k = __seen("child")[0];
      if (!k) { still = 0; x0 = null; return; }
      const r = __rect(k), x = (r.left + r.right) / 2;
      still = x0 != null && Math.abs(x - x0) < 0.5 ? still + 1 : 0;
      x0 = x;
      if (!pic || still < 4) return;
      const g = __rect(pic);
      // on the grill's own card only: its feet on the grill's level
      if (Math.abs(r.bottom - g.bottom) < 20) log.near.push(Math.round(Math.max(g.left - x, x - g.right)));
    }, 50);
    return (window.__log = log);
  };
  // Every person on every frame, walking, standing or hopping in and out:
  // where the middle is inside the box of the grill or the table that stands.
  window.__guard = () => {
    const log = { inside: [], seen: {}, passes: 0 };
    let on = false;
    const look = () => {
      const solid = ["grill", "table"].map((k) => [k, T.decor(`unu-mai-${k}`)[0]]).filter(([, b]) => b && b.querySelector(".pic") && b.dataset.state !== "none");
      let here = false;
      for (const who of ["griller", "mother", "child"]) for (const a of document.querySelectorAll(`#skyfolk-show [data-sf-actor="${who}"]`)) {
        if (+getComputedStyle(a).opacity < 0.05) continue;
        const r = __rect(a), x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2;
        if (x < 0 || x > innerWidth) continue;
        here = true;
        log.seen[who] = (log.seen[who] || 0) + 1;
        for (const [k, b] of solid) { const q = __rect(b); if (x > q.left && x < q.right && y > q.top && y < q.bottom) log.inside.push(`${who} in the ${k} at ${Math.round(x - q.left)} px`); }
      }
      if (here && !on) log.passes++;
      on = here;
      log.on = here;
      if (!log.off) requestAnimationFrame(look);
    };
    look();
    return (window.__guarded = log);
  };
  window.__wears = (a, prop) => !!a.querySelector(`[data-look="${prop}"]`);
});
// (frame widths: the grill 48 px, the table 56, the blanket 76)
const run = (name, wx, body, timeout = 90000, more = {}) => h.test(name, async (p) => { await install(p); await body(p); }, { mode: "window", cfg: cfg(`${ID}:day`, wx), timeout, ...more });

describe("1 Mai", () => {
  run("morning: the grill smokes on a card, the mici go from raw to brown, the table is laid", { phase: "morning" }, async (p) => {
    await until(p, () => __thing("grill", 48) === 2 && __thing("table", 56) != null, null, 20000);
    assert.ok(await p.evaluate(() => { const g = T.decor("unu-mai-grass")[0], b = T.decor("unu-mai-grill")[0]; return !!g && __rect(g).left <= __rect(b).left && __rect(g).right >= __rect(b).right; }), "grass under the grill");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("unu-mai-grill")[0].querySelector(".smk > *"), null, 10000);
    await until(p, () => __thing("table", 56) === 1, null, 30000);
    await until(p, () => __thing("grill", 48) === 4, null, 40000);
    await until(p, () => __thing("table", 56) === 2 && __thing("grill", 48) === 5, null, 40000);
  });
  run("dawn: he carries the grill in and lights it", { phase: "dawn", temperature: 10 }, async (p) => {
    await until(p, () => __seen("griller").some((a) => __wears(a, "kit")), null, 20000);
    await until(p, () => __thing("grill", 48) === 1, null, 30000);
    await until(p, () => __seen("mother").length === 1 && __seen("child").length === 1, null, 20000);
  });
  run("afternoon: the plate to the table, then the ball and the board game", {}, async (p) => {
    await until(p, () => __thing("table", 56) === 2, null, 40000);
    await until(p, () => document.querySelector('#skyfolk-show [data-um="ball"]'), null, 40000);
    await until(p, () => __thing("blanket", 76) >= 2, null, 40000);
    await until(p, () => __seen("child").length === 1 && __seen("mother").length === 1, null, 10000);
  }, 120000);
  // on plain cards and on the demo dashboard: a whole round, at dawn two (by
  // day and at dusk the second is the coast); the child, when it stands still
  // on the grill's card, keeps off the fire
  const PHASES = ["dawn", "morning", "afternoon", "dusk"], WIDE = { width: 1280, height: 800 };
  const WHERE = [
    ["plain cards, 440 px", { viewport: { width: 440, height: 800 } }, PHASES],
    ["plain cards, wide", { viewport: WIDE }, ["afternoon"]],
    ["plain cards in four columns", { viewport: WIDE, query: { sections: "4", stack: "0" } }, ["afternoon", "dusk"]],
    ["the demo's Home view", { viewport: WIDE, query: { demo: "home" } }, PHASES],
    ["the demo's Home view on a phone", { viewport: { width: 390, height: 800 }, query: { demo: "home" } }, ["afternoon"]],
    ["the demo's Outside view", { viewport: WIDE, query: { demo: "outside" } }, ["morning", "afternoon"]],
  ];
  for (const [where, more, phases] of WHERE) for (const phase of phases) {
    run(`${phase}, ${where}: nobody walks, stands or hops in the grill or the table`, { phase }, async (p) => {
      await p.evaluate(() => { __guard(); __watch(); });
      await until(p, (n) => __guarded.passes >= n && !__guarded.on, phase === "dawn" ? 2 : 1, 80000);
      const log = await p.evaluate(() => { __guarded.off = true; clearInterval(__log.stop); return { inside: [...new Set(__guarded.inside)], seen: Object.keys(__guarded.seen).sort(), near: __log.near }; });
      assert.deepEqual(log.seen, ["child", "griller", "mother"]);
      assert.deepEqual(log.inside, []);
      if (more.query && more.query.demo) assert.ok(log.near.length > 0 && Math.min(...log.near) >= 36, `the child ${log.near.length ? Math.min(...log.near) : "never seen"} px from the grill`);
    }, 150000, more);
  }
  run("the small hours: he comes with the blanket and dozes on it", { condition: "clear-night", phase: "night", rising: true }, async (p) => {
    await until(p, () => __seen("griller").some((a) => __wears(a, "roll")), null, 20000);
    await until(p, () => __thing("blanket", 76) === 0 && document.querySelector("#skyfolk-show .zed"), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("unu-mai-grill").length), 0, "the grill comes at dawn");
  });
  run("in the heat the coast plays first, then the camp", { temperature: 35 }, async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show .um-parasol"), null, 40000);
    assert.equal(await p.evaluate(() => __thing("grill", 48)), 5);
    await until(p, () => __seen("griller").length === 1 && !document.querySelector("#skyfolk-show .um-sea"), null, 50000);
  }, 120000);
  run("dusk in a clear freeze: nobody sits, no speaker and tiles are out, the table keeps what is on it", { phase: "dusk", temperature: -6 }, async (p) => {
    await until(p, () => __seen("mother").length, null, 30000);
    const seen = new Set();
    for (let i = 0; i < 40; i++) { seen.add(await p.evaluate(() => `${__thing("blanket", 76)} ${__thing("table", 56)}`)); await p.waitForTimeout(200); }
    assert.equal(seen.size, 1, [...seen].join("; "));
    assert.ok([...seen][0].startsWith("0 "), [...seen][0]);
  });
  run("dawn, two sequences: the lit grill stays, and nobody carries it in again", { phase: "dawn" }, async (p) => {
    await until(p, () => __thing("grill", 48) === 1, null, 40000);
    await p.evaluate(() => { __watch(); });
    await until(p, () => __log.passes >= 2 && __seen("child").length, null, 50000);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-look]")].some((e) => ["kit", "board", "roll"].includes(e.dataset.look))), false);
    assert.equal(await p.evaluate(() => { clearInterval(__log.stop); return __log.grill.includes(null) || __log.grill.includes(0); }), false, "never gone, never cold");
  }, 150000);
  for (const [name, at] of [["at dawn", { phase: "dawn" }], ["in the small hours", { phase: "night", rising: true }]]) {
    run(`a storm ${name}: he dashes to a grill that stands with its lid on`, { condition: "lightning-rainy", ...at }, async (p) => {
      await until(p, () => __seen("griller").length, null, 30000);
      assert.equal(await p.evaluate(() => __thing("grill", 48)), 5);
    });
  }
  run("snow: snow on the laid table, on the grass, no ball", { condition: "snowy", phase: "afternoon", temperature: -2 }, async (p) => {
    await until(p, () => __thing("table", 56) === 5, null, 20000);
    await until(p, () => __thing("table", 56) === 6 && __seen("child").length === 1, null, 40000);
    await until(p, () => !__seen("child").length, null, 40000);
    assert.equal(await p.evaluate(() => __thing("blanket", 76)), 4);
  }, 120000);
  run("dusk: music on the blanket, a note rises", { phase: "dusk" }, async (p) => {
    await until(p, () => __thing("blanket", 76) >= 2, null, 20000);
    await until(p, () => document.querySelector("#skyfolk-show .note"), null, 30000);
  });
  run("evening: the camp is packed and they walk home with their things", { phase: "night" }, async (p) => {
    await until(p, () => __seen("griller").some((a) => __wears(a, "kit")) && __seen("mother").some((a) => __wears(a, "board")) && __seen("child").some((a) => __wears(a, "roll")), null, 40000);
    await until(p, () => T.decor("unu-mai-grill").length === 0 && T.decor("unu-mai-blanket").length === 0, null, 20000);
  });
  run("rain: umbrellas, the lid on the grill, the blanket under a sheet", { condition: "rainy", phase: "morning" }, async (p) => {
    await until(p, () => __thing("blanket", 76) === 5, null, 20000);
    await until(p, () => __seen("griller").some((a) => __wears(a, "umbrella")), null, 20000);
    await until(p, () => __thing("grill", 48) === 5, null, 30000);
  });
  run("the second sequence is the coast: the sea and the sand along the bottom, two on towels", { phase: "morning" }, async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show .um-sea") && document.querySelector("#skyfolk-show .um-sand"), null, 60000);
    assert.equal(await p.evaluate(() => __thing("grill", 48)), 5, "the grill left with its lid on");
    await until(p, () => document.querySelector("#skyfolk-show .um-parasol"), null, 30000);
    await until(p, () => __seen("young-woman").length === 1 && __seen("young-man").length === 1, null, 10000);
  }, 120000);
  h.test("on its real date", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="griller"]'), null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), ID);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-01", ...SUNNY, phase: "morning" } } });
});
