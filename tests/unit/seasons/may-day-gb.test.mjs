// May Day (England, 1 May): the calendar, one scene for each time of day, the
// plait that only grows, the answer to the weather, where the figures stand
// beside the maypole, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "may-day-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}, st) => CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising, ...extra }), st));
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];

describe("May Day on the calendar", () => {
  test("1 May 2027 to 2031, the day only", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 30), null, `${y}`);
      assert.deepEqual(beat(y, 5, 1), [ID, "day", 0]);
      assert.equal(beat(y, 5, 2), null, `${y}`);
    }
  });
  test("the facts: the United Kingdom calendar, England, no other name, the lengths from one constant", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 5, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [I.PARTS.lead.days, I.PARTS.after.days]);
    assert.deepEqual([I.PARTS.lead.days, I.PARTS.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["England"]);
    assert.equal(S.name, "May Day");
    assert.equal(S.aka, undefined);
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("one scene for each time of day", () => {
    assert.deepEqual(cells().map((p) => p.scene), ["wait", "choir", "crown", "dance", "dusk", "home"]);
  });
  test("no children in the small hours or at dawn, in any weather", () => {
    for (const family of FAMILIES) for (const p of cells({ family }).slice(0, 2)) assert.deepEqual([p.children, p.jack, p.tower], [false, false, true], family);
  });
  test("the plait is loose before the dance, grows from what was seen, and is whole at dusk and in the evening", () => {
    assert.deepEqual(cells().map((p) => p.stage), [0, 0, 0, 0, 4, 4]);
    for (let k = 0; k <= 4; k++) {
      const st = { plait: k, crowned: true };
      assert.deepEqual(cells({}, st).slice(2).map((p) => p.stage), [k, k, 4, 4]);
    }
  });
  test("the crown is set once a date: a morning seen already keeps it, and it is worn from then on", () => {
    const at = (phase, st) => I.plan(ctx({ phase, rising: phase === "morning" }), st);
    assert.deepEqual([at("morning", {}).crown, at("morning", {}).crowned], [true, false]);
    assert.deepEqual([at("morning", { crowned: true }).crown, at("morning", { crowned: true }).crowned], [false, true]);
    assert.equal(at("afternoon", {}).crowned, true);
    assert.equal(at("dusk", {}).crowned, true);
  });
  test("the weather: hoods and heavy ribbons in rain, blown in wind, quicker in storm, slower in heat; no weather stops the dance", () => {
    const at = (extra) => I.plan(ctx(extra));
    assert.deepEqual([at({}).hang, at({}).hoods], [1, false]);
    for (const family of ["rain", "storm"]) assert.deepEqual([at({ family }).hang, at({ family }).hoods], [3, true]);
    assert.equal(at({ condition: "windy", family: "partly" }).hang, 2);
    assert.ok(at({ family: "storm" }).turn < at({}).turn);
    assert.ok(at({ band: "hot" }).turn > at({}).turn);
    assert.equal(at({ family: "snow" }).snow, true);
    assert.equal(at({ family: "fog" }).lamp, true);
    for (const family of FAMILIES) assert.deepEqual([at({ family }).scene, at({ family }).children], ["dance", true], family);
  });
  test("the held ribbons follow the wind: they stream downwind when windy, whip in a storm, sag in rain, lift in the sun", () => {
    const top = { x: 0, y: 0 }, hand = { x: 40, y: 60 };
    const belly = (extra, t = 0) => { const p = I.plan(ctx(extra)); return I.ribbonBelly(top, hand, p.bow, t); };
    const span = (extra) => { const p = I.plan(ctx(extra)), b = p.bow; return Math.abs(I.ribbonBelly(top, hand, b, b.ms / 2).x - I.ribbonBelly(top, hand, b, (3 * b.ms) / 2).x); };
    const calm = belly({ family: "cloudy" }), windy = belly({ family: "cloudy", condition: "windy" }), storm = belly({ family: "storm" });
    assert.equal(calm.x, 22, "a breeze leaves the ribbon on the line to the hand");
    assert.ok(windy.x >= calm.x + 8, `windy: streams ${windy.x - calm.x}px`);
    assert.ok(storm.x > windy.x, "a storm streams it further");
    assert.equal(span({ family: "cloudy" }), 0, "no whip in a breeze");
    assert.ok(span({ family: "storm" }) >= 10, `storm whip ${span({ family: "storm" })}px`);
    assert.ok(span({ family: "storm" }) > span({ family: "cloudy", condition: "windy" }));
    assert.ok(belly({ family: "rain" }).y >= calm.y + 5, "rain: heavy");
    assert.ok(belly({ family: "clear" }).y <= calm.y - 8, "sun: lifted");
    // and the sun's ring is wider and the hands higher than on a grey day
    const sun = I.plan(ctx({ family: "clear" })), grey = I.plan(ctx({ family: "cloudy" }));
    assert.ok(sun.ring >= grey.ring + 5 && sun.lift > grey.lift);
    for (let w = 0; w <= 3; w++) assert.deepEqual(I.ribbonBow(w, false).ms, T.TOOLKIT.WIND_SWAY[w].ms);
  });
  test("the tower is dark in the small hours, lit only in fog at dawn", () => {
    for (const family of FAMILIES) assert.equal(cells({ family })[0].towerLit, false, family);
    assert.equal(cells({ family: "fog" })[1].towerLit, true);
  });
});

describe("where the figures stand", () => {
  const GROUP = I.GROUP;
  test("pole at the left end, the middle and the right end: nobody is put on the pole's side that has no room", () => {
    const at = (x0) => I.sides(0, 400, x0, x0 + I.BOX_W, GROUP, true);
    assert.deepEqual([at(2).queen, at(2).jack, at(2).jackAt], [1, 1, GROUP]);
    assert.deepEqual([at(140).queen, at(140).jack], [1, -1]);
    assert.deepEqual([at(278).queen, at(278).jack, at(278).jackAt], [-1, -1, GROUP]);
  });
  test("a card with no room beside the pole sends them to the next card", () => {
    const s = I.sides(0, 130, 5, 125, GROUP, true);
    assert.deepEqual([s.queen, s.jack], [0, 0]);
  });
  const card = (l, r, top) => ({ l, r, top });
  const box = (x) => ({ x, w: I.BOX_W });
  test("a short card and no other: the Queen and the Jack are left out, not put beside the pole", () => {
    const L = I.standAt(card(0, 130, 300), box(5), [], GROUP, 44);
    assert.deepEqual([L.queen, L.jack], [null, null]);
  });
  test("another card at a different top: they stand on that card's own top, inside it and apart", () => {
    const pole = card(0, 130, 300), other = card(200, 420, 180);
    const L = I.standAt(pole, box(5), [other], GROUP, 44);
    assert.equal(L.queen.leg.y, 180);
    assert.equal(L.jack.leg.y, 180);
    assert.ok(L.queen.edge >= 200 && L.queen.edge + GROUP <= 420);
    assert.ok(L.jack.a - I.JACK_HALF >= L.queen.edge + GROUP + 10, "10 px from the Queen's group");
    assert.ok(L.jack.b + I.JACK_HALF <= 420 && L.jack.a <= L.jack.b);
  });
  test("a card with no room for anyone is passed over; a 120 px card holds the Jack alone", () => {
    const pole = card(0, 250, 300); // the Queen fits on the right, the Jack nowhere beside the pole
    const L0 = I.standAt(pole, box(2), [card(300, 340, 200)], GROUP, 44);
    assert.equal(L0.queen.leg.y, 300);
    assert.equal(L0.jack, null);
    const L = I.standAt(pole, box(2), [card(300, 340, 200), card(500, 620, 240)], GROUP, 44);
    assert.equal(L.jack.leg.y, 240);
    assert.ok(L.jack.a - I.JACK_HALF >= 500 && L.jack.b + I.JACK_HALF <= 620);
  });
  test("beside the pole, nobody steps past the card's ends or onto the pole's box", () => {
    for (const x0 of [2, 60, 140, 278]) {
      const L = I.standAt(card(0, 400, 300), box(x0), [], GROUP, 44);
      const pb = [x0, x0 + I.BOX_W];
      if (L.queen) { const far = L.queen.edge + L.queen.side * GROUP; assert.ok(far >= 0 && far <= 400, `${x0}`); }
      if (L.jack) for (const x of [L.jack.a, L.jack.b]) {
        assert.ok(x - I.JACK_HALF >= 0 && x + I.JACK_HALF <= 400, `${x0}: the Jack at ${x}`);
        assert.ok(x + I.JACK_HALF <= pb[0] || x - I.JACK_HALF >= pb[1], `${x0}: the Jack on the pole`);
      }
    }
  });
  test("the crowd by the tower: whole figures on the card, off the tower and the pole, on cards of 124, 150 and 250 px", () => {
    const TW = 44, P = I.PERSON;
    const check = (c, tb, pb, why) => {
      const L = I.crowdAt(c, tb, pb);
      if (!L) return null;
      for (const x of [...L.spots, L.from]) {
        assert.ok(x - P >= c.l && x + P <= c.r, `${why}: a figure at ${x} off the card [${c.l}, ${c.r}]`);
        assert.ok(x + P <= tb.x || x - P >= tb.x + tb.w, `${why}: a figure at ${x} in the tower`);
        if (pb) assert.ok(x + P <= pb.x || x - P >= pb.x + pb.w, `${why}: a figure at ${x} on the pole's box`);
      }
      return L;
    };
    for (const W of [124, 150, 250]) {
      const c = card(0, W, 300);
      // the tower alone on the card: somebody always has room
      for (let x = 2; x <= W - 2 - TW; x += 6) assert.ok(check(c, { x, w: TW }, null, `${W} alone at ${x}`), `${W}: nobody beside the tower at ${x}`);
      // with the pole's box on the same card
      for (let px = 2; px <= W - 2 - I.BOX_W; px += 6) for (let x = 2; x <= W - 2 - TW; x += 6) check(c, { x, w: TW }, box(px), `${W} pole ${px} tower ${x}`);
    }
    // the review's case: a 150 px card, the pole at 2, the tower asked at 0.92 lies on the pole's box
    assert.equal(I.crowdAt(card(0, 150, 300), { x: 104, w: TW }, box(2)), null);
    // a 250 px card holds the pole and the tower with two of the crowd between them
    assert.equal(check(card(0, 250, 300), { x: 204, w: TW }, box(2), "250").spots.length, 2);
  });
  test("the walkers at dusk stop beside the pole on its card, all on the card, or not there at all", () => {
    for (const W of [124, 140, 186, 250, 400]) for (let x0 = 2; x0 <= W - 2 - I.BOX_W; x0 += 4) for (const n of [1, 2]) {
      const c = card(0, W, 300), L = I.strollBy(c, box(x0), n);
      if (!L) continue;
      const at = Array.from({ length: n }, (_, i) => L.stop - L.dir * I.WALK_STEP * i);
      for (const x of [...at, L.from]) {
        assert.ok(x - I.PERSON >= 0 && x + I.PERSON <= W, `${W}/${x0}/${n}: a walker at ${x} off the card`);
        assert.ok(x + I.PERSON <= x0 || x - I.PERSON >= x0 + I.BOX_W, `${W}/${x0}/${n}: a walker on the pole's box`);
      }
      assert.ok((L.stop - L.from) * L.dir >= 0, "they walk towards the pole");
    }
    assert.equal(I.strollBy(card(0, 140, 300), box(10), 1), null, "a 140 px card has no room beside the pole");
    assert.ok(I.strollBy(card(0, 400, 300), box(140), 2), "a wide card has");
  });
  test("the ring and its children stay on the pole's card", () => {
    for (const x0 of [0, 30, 66]) {
      const L = I.standAt(card(0, 186, 300), box(x0), [], GROUP, 50), cx = x0 + I.BOX_W / 2;
      assert.ok(cx - L.ring - 11 >= 0 && cx + L.ring + 11 <= 186, `${x0}: ring ${L.ring}`);
    }
  });
});

describe("the pictures", () => {
  const sameSize = (f) => f.every((x) => x.length === f[0].length && x.every((r) => r.length === f[0][0].length));
  test("every figure has eight frames of one size; the Jack two, with the same leaves", () => {
    for (const [k, f] of Object.entries(I.FRAMES)) assert.ok(f.length === 8 && sameSize(f), k);
    assert.ok(I.JACK.length === 2 && sameSize(I.JACK));
    assert.deepEqual(I.JACK[0].slice(0, -3), I.JACK[1].slice(0, -3), "only the feet step");
    assert.notDeepEqual(I.JACK[0], I.JACK[1]);
  });
  test("the plait builds downward: each stage covers more of the trunk and keeps what was there", () => {
    const rows = [0, 1, 2, 3, 4].map((k) => I.poleRows(I.TALL, 0, k, false));
    for (let k = 1; k <= 4; k++) {
      const end = I.plaitRow(I.TALL, k), was = I.plaitRow(I.TALL, k - 1);
      assert.ok(end > was);
      assert.deepEqual(rows[k].slice(0, was), rows[k - 1].slice(0, was));
      assert.notDeepEqual(rows[k][end - 1], rows[k - 1][end - 1]);
    }
  });
  test("the tower's bells swing and the singers come and go", () => {
    const f = (s) => I.towerRows(I.TALL, s, 0, false).join("");
    assert.notEqual(f(0), f(1));
    assert.notEqual(f(3), f(5));
  });
});

// docs/DECISIONS.md, "Overlap rule": two main days on one date take turns,
// from a random start, then in a fixed order; no show wins by its id, its
// kind or its region, and no holiday has a rule of its own ("Lead-up and
// afterglow lengths are judged show by show"). So on a 1 May that is
// 'Obby 'Oss's day too, May Day does not win: the two take turns.
describe("May Day and 'Obby 'Oss on 1 May: they take turns", () => {
  const OSS = T.season("obby-oss-gb"), both = [S, OSS];
  const on = (n) => T.resolveAll(n, both).map((b) => `${b.id}:${b.part}`).join("+");
  test("2027 to 2040: both main days on 1 May, window by window in turn; when 1 May is a Sunday the 'Oss moves to the 2nd and each plays alone", () => {
    for (let y = 2027; y <= 2040; y++) {
      const n = T.DAY.num(y, 5, 1);
      if (T.DAY.weekday(n) === 0) {
        assert.equal(on(n), "may-day-gb:day", `${y}: a Sunday, May Day alone`);
        assert.equal(on(n + 1), "obby-oss-gb:day", `${y}: the 'Oss on Monday 2 May`);
        continue;
      }
      assert.equal(on(n), "may-day-gb:day+obby-oss-gb:day", `${y}: both on 1 May`);
      for (const first of ["may-day-gb", "obby-oss-gb"]) {
        let turn = first;
        const played = [];
        for (let i = 0; i < 4; i++) { const b = T.resolveDate(n, both, turn); played.push(b.id); turn = T.CALENDAR.nextTurn(["may-day-gb", "obby-oss-gb"], b.id); }
        const other = first === "may-day-gb" ? "obby-oss-gb" : "may-day-gb";
        assert.deepEqual(played, [first, other, first, other], `${y}: from ${first}, neither left out`);
      }
    }
  });
  test("a page just opened on 1 May 2027 starts with either, at random; May Day has no lead", () => {
    const at0 = T.TURN.at, rng0 = T.TURN.rng;
    try {
      const el = card({ ...only("may-day-gb", "obby-oss-gb"), preview: { date: "2027-05-01" } });
      el._sc = { condition: "sunny", band: "mild", phase: "afternoon" };
      const start = (r) => { T.TURN.at = null; T.TURN.rng = () => r; return T.seasonFor(el).id; };
      assert.deepEqual([0, 0.49, 0.5, 0.99].map(start), ["may-day-gb", "may-day-gb", "obby-oss-gb", "obby-oss-gb"]);
      for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) {
        el._sc = { condition: "sunny", band: "mild", phase };
        assert.deepEqual(T.seasonFor(el).turns, ["may-day-gb", "obby-oss-gb"], `${phase}: both in the turn`);
      }
    } finally {
      T.TURN.at = at0;
      T.TURN.rng = rng0;
    }
  });
});
