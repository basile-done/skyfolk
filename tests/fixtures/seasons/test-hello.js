// test-hello: TEST-ONLY season (never shipped), 15 Jun with a 1-day lead-up and afterglow: proves that the build and the conformance suite pick up a season file with no edit anywhere else
//
// It lives in tests/fixtures/seasons/ and goes only into the fixtures build
// (tests/.build/fixtures/skyfolk.js). It uses the toolkit the way a
// holiday would, with a different beat per part:
//   lead  (14 Jun): sprouts appear on two cards (a decoration with a build-up)
//   day   (15 Jun): a green blob walks the card tops (cardPass) and a balloon
//                   floats by (flyby on a custom path), the sprouts stay
//   after (16 Jun): only the balloon (fixed to the screen)

const HELLO_PAL = { ...PAL, h: "#7bd389" };
const BLOB = [
  ["..hhhh..", ".hhhhhh.", "hhkhhkhh", "hhhhhhhh", "hhhhhhhh", ".hhhhhh.", ".h....h."],
  ["..hhhh..", ".hhhhhh.", "hhkhhkhh", "hhhhhhhh", "hhhhhhhh", ".hhhhhh.", "..h..h.."],
  ["..hhhh..", ".hhhhhh.", "hhkhhkhh", "hhhhhhhh", "hhhhhhhh", ".hhhhhh.", ".hh..hh."],
];
const BALLOON = [[".uuuu.", "uuvvuu", "uvvvvu", "uuuuuu", "uuuuuu", ".uuuu.", "..uu..", "...k..", "..k...", "...k.."]];
const SPROUT = [[".e.e.", "eeeee", "..e..", "..e..", ".lll.", "bbbbb"]];
const ART = { blob: { frames: BLOB, pal: HELLO_PAL }, balloon: { frames: BALLOON }, sprout: { frames: SPROUT } };
const sprites = lazyArt(ART);

function sprouts(run) {
  if (run.sprouts) return;
  const sp = sprites().sprout;
  run.sprouts = run.decorate({
    id: "sprouts", zone: "top-left", w: sp.w, h: sp.h, inset: 14, sink: 1,
    pick: (cards) => cards.slice(0, 2),
    draw: (box) => { box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w}" height="${sp.h}">`; },
    grow: (box) => box.el.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 600, easing: "ease-out" }),
  });
}

async function hello(run, ctx) {
  const S = sprites();
  if (ctx.part !== "after") sprouts(run);
  if (ctx.part === "day" && (await run.settle(1500))) await cardPass(run, { sprite: S.blob, name: "blob", side: 1, look: LOOKS.of(ctx), frames: { walk: 2, jump: 2, slip: 2 }, speed: 90 });
  if (ctx.part !== "lead") await flyby(run, { sprite: S.balloon, name: "balloon", dir: -1, ms: 3000, path: (t) => ({ u: 1 - t, yv: 30 - 10 * t }) });
  else await run.sleep(1500);
}

defineSeason({
  id: "test-hello",
  name: "Test hello",
  since: "0.2.7",
  about: "A test-only show that waves hello from the cards.",
  date: DATE.fixed(6, 15),
  region: "nationwide",
  parts: { lead: 1, after: 1 },
  play: hello,
  art: ART,
  selftest: {
    part: "day",
    actor: { name: "blob", select: '[data-sf-actor="blob"]' },
    flyby: { name: "balloon", select: '[data-sf-actor="balloon"]' },
    decor: { name: "sprouts", id: "sprouts", min: 1 },
  },
  internals: { ART },
});
