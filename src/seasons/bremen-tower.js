// bremen-tower: everyday show, on a dry evening or night: a donkey, a dog, a cat and a cockerel try to stand on each other's backs, and somebody sneezes
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: all facing right, feet on the bottom row
const TOWER_PAL = { ...PAL, G: "#9aa1ac", M: "#666d79", c: "#3f3f4c", h: "#c58a4a", z: "#8a5a2c" };
const sheet = (w, h, f) => [...blank(w, h - f.length), ...f.map((r) => r.padEnd(w, "."))];
// the donkey, 28 × 14: long ears, a pale muzzle and belly, a tufted tail
const D_HEAD = [
  "..................MM...MM",
  "..................MsM..MsM",
  "...................MsM.MsM",
  "..................MGGGGGG",
  ".................MGGGGkGG",
  ".................MGGGGGGGGG",
  "................MGGGGGwwwwww",
];
const D_STAND = sheet(28, 14, [...D_HEAD,
  "...GGGGGGGGGGGGGGGGGGwwwwMw",
  "..MGGGGGGGGGGGGGGGGG..wwwww",
  ".M.GGGGGGGGGGGGGGGGG",
  ".M..GG.MwwwwwwwGG.MM",
  "MM..GG.MM.....GG.MM",
  "MM..GG.MM.....GG.MM",
  "....kk.kk.....kk.kk",
]);
const D_W1 = fr(D_STAND, { 11: "MM.GG...MM...GG...MM........", 12: "MM.GG...MM...GG...MM........", 13: "...kk...kk...kk...kk........" });
const D_W2 = fr(D_STAND, { 11: "MM...GGMM.......GGMM........", 12: "MM...GMMG.......GMMG........", 13: ".....kkkk.......kkkk........" });
const D_LEGS = [ // lying: the legs folded under, the back low and flat
  "MMGGGGwwwwwwwwwwGGGG",
  "MMkkMMMMGGGGGGGMMMkk",
];
const D_LOW = ["...GGGGGGGGGGGGGGGGGG", ".MGGGGGGGGGGGGGGGGGG", ...D_LEGS];
const D_LIE = sheet(28, 14, [...D_HEAD,
  "...GGGGGGGGGGGGGGGGGGwwwwMw",
  ".MGGGGGGGGGGGGGGGGGG..wwwww",
  ...D_LEGS,
]);
const D_SNIFF = sheet(28, 14, [ // ah... the head thrown back
  ".......................www",
  "......................wwMw",
  "............MMMM.....wwwww",
  ".............MssMMMGGwwkk",
  "...............MMGGGGGGww",
  "................MGGMMGG",
  "...............MGGGGGGG",
  ...D_LOW,
]);
const D_CHOO = sheet(28, 14, [ // ...choo: the head thrown forward, the mouth wide open
  ".....................MM.MM",
  "...................MMsMMsM",
  "..................MGGGGGG",
  ".................MGGGMMGwwww",
  "...GGGGGGGGGGGGGGGGGGGGwwwMw",
  ".MGGGGGGGGGGGGGGGGGG.Gwkk",
  "MMGGGGwwwwwwwwwwGGGG..wwww",
  D_LEGS[1],
]);
// looking back: the same head, the other way, held up
const round = (r) => ".".repeat(10) + [...r.padEnd(28, ".")].reverse().join("").slice(0, 18);
const D_TURN = sheet(28, 14, [
  ...[...D_HEAD, "................GGGGGwwwwMw", "................GGGG..wwwww"].map(round),
  ...D_LOW,
]);
const D_PROUD = sheet(28, 14, [ // chin high, eyes closed
  "................MM...MM",
  "................MsM..MsM",
  ".................MsM.MsM.ww",
  ".................MGGGGGGwwkw",
  ".................MGGMMGwwwww",
  "................MGGGGGGGwww",
  "................MGGGGGG",
  ...D_LOW,
]);
const DONKEY = [D_STAND, D_W1, D_STAND, D_W2, D_LIE, D_SNIFF, D_CHOO, D_TURN, D_PROUD];
// the dog, 17 × 10
const G_STAND = sheet(17, 10, [
  "........zzzz",
  ".......zzhhhh",
  "h......zzhhkh",
  "hh.....zzhhllll",
  ".hhhhhhhzzhlllk",
  ".hhhhhhhhhhll",
  ".hhhllllhhhh",
  ".hh.zz..hh.zz",
  ".hh.zz..hh.zz",
]);
const G_W1 = fr(G_STAND, { 8: "hh..zz...hh..zz..", 9: "hh..zz...hh..zz.." });
const G_W2 = fr(G_STAND, { 8: "..hhzz.....hhzz..", 9: "..zzhh.....zzhh.." });
const G_CROUCH = sheet(17, 10, [
  "h",
  "hh......zzzz",
  ".hh....zzhhhh",
  ".hhhhh.zzhhkh",
  ".hhhhhhzzhhllll",
  ".hhhhhhhzzhlllk",
  ".hhhllhhhhhh",
  "..hhzz...hhzz",
]);
const G_LEAP = sheet(17, 10, [
  "........zzzz",
  "h......zzhhkh",
  "hh.....zzhhllll",
  ".hhhhhhhzzhlllk",
  "..hhhllllhhhh",
  ".hh.zz...hh.zz",
  "hh.zz.....hh.zz",
  "",
]);
const G_LOW = [".hhhhhhhhhhh", ".hhhllllhhhh", ".hh.zz..hh.zz", ".hh.zz..hh.zz"];
const G_SNIFF = sheet(17, 10, [ // ah...
  "..........ll.k",
  ".........lllk",
  ".....zzzzlll",
  "....zzhhhhll",
  "h..zzzhzzhh",
  "hh.zz.hhhhh",
  ...G_LOW,
]);
const G_CHOO = sheet(17, 10, [ // the same, the ears flying
  "......zz.hhhh",
  ".....zzzzhzzhlll",
  "h.....zzhhhhhllkk",
  "hh.....hhhhhhkk",
  ".hhhhhhhhhhh.lll",
  ".hhhhhhhhhhh",
  ...G_LOW,
]);
const G_AH = fr(G_STAND, { 3: "h......zzhzzh...." }); // the eyes shut
const G_LOOK = sheet(17, 10, [ // the head up, the ears pricked
  ".......zz..zz",
  ".......zzhhzz",
  "........hhhkh",
  "h.......hhhllll",
  "h......hhhhlllk",
  "h.....hhhhhll",
  ...G_LOW,
]);
const G_LIE = sheet(17, 10, [
  "........zzzz",
  ".......zzhhhh",
  ".......zzhhzzh",
  ".......zzhhllll",
  ".hhhhhhhzzhlllk",
  "hhhhhhhhhhhhh",
  "hhzzllllhhhhhhll",
]);
const DOG = [G_STAND, G_W1, G_STAND, G_W2, G_CROUCH, G_LEAP, G_SNIFF, G_CHOO, G_LOOK, G_LIE, G_AH];
// the cat, 16 × 10: black, pointed ears, a white bib and paws, the tail up
const C_FEET = ["..cc.cc..cc.cc", "..nn.nn..nn.nn"];
const C_STAND = sheet(16, 10, [
  ".c.......c...c",
  "cc.......cc.cc",
  "c........ccccc",
  "c........cycyc",
  "cc.......ccnnn",
  ".cccccccccnnn",
  "..ccccccccnn",
  ...C_FEET,
]);
const C_W1 = fr(C_STAND, { 8: ".cc...cc.cc...cc", 9: ".nn...nn.nn...nn" });
const C_W2 = fr(C_STAND, { 8: "...cccc...cccc..", 9: "...nnnn...nnnn.." });
const C_CROUCH = sheet(16, 10, [
  "c",
  "cc.......c...c",
  ".c.......cc.cc",
  ".ccccc...ccccc",
  "..ccccccccycyc",
  "..ccccccccnnnn",
  "..nn.nn..nn.nn",
]);
const C_WIG = sheet(16, 10, [ // the rump up and the tail over
  "..ccc",
  "....c",
  "....c....c...c",
  "..cccc...cc.cc",
  ".cccccc..ccccc",
  ".cccccccccycyc",
  "..ccccccccnnnn",
  "..nn.nn..nn.nn",
]);
const C_LOOK = sheet(16, 10, [
  ".........c...c",
  "c........cc.cc",
  "cc.......ccccc",
  ".c.......cycyc",
  ".c.......ccnnn",
  ".c.......ccnnn",
  "..ccccccccnn",
  "..ccccccccnn",
  ...C_FEET,
]);
const C_LIE = sheet(16, 10, [ // a loaf, chin up, eyes closed
  ".........c...c",
  ".........cc.cc",
  ".........ccccc",
  ".........cnncn",
  "...cccccccccnn",
  "..ccccccccnnn",
  "cccccccnncnn.nn",
]);
const CAT = [C_STAND, C_W1, C_STAND, C_W2, C_CROUCH, C_WIG, C_LOOK, C_LIE];
// the cockerel, 13 × 12
const K_STAND = sheet(13, 12, [
  ".......r.r",
  ".ee....rrr",
  "ee.e...rrkr",
  "e..e...rrrryy",
  "e.ee...rrrd",
  ".eeerrrrrrd",
  "..errddrrr",
  "....rrrrr",
  ".....y.y",
  "....yy.yy",
]);
const K_W1 = fr(K_STAND, { 10: "....y...y....", 11: "...yy...yy..." });
const K_W2 = fr(K_STAND, { 10: "......y......", 11: ".....yyy....." });
const tall = (eye) => [ // the neck stretched
  ".......r.r",
  ".......rrr",
  eye,
  ".......rrrryy",
  "ee.....rrr",
  "e.e....rrrd",
  "e..e...rrr",
  "e.ee...rrrr",
];
const K_LOOK = sheet(13, 12, [
  ...tall(".......rrkr"),
  ".eeerrrrrr",
  "..errddrr",
  ".....y.y",
  "....yy.yy",
]);
const K_SIT = sheet(13, 12, [ // settled down, the chest out, eyes closed
  ...tall(".......rddr"),
  ".eeerrrrrrrrr",
  "..errddrrrrrr",
  "...rrrrrrrrr",
]);
const COCK = [K_STAND, K_W1, K_STAND, K_W2, K_LOOK, K_SIT];
const F = {
  donkey: { LIE: 4, SNIFF: 5, CHOO: 6, TURN: 7, PROUD: 8 },
  dog: { CROUCH: 4, LEAP: 5, SNIFF: 6, CHOO: 7, LOOK: 8, LIE: 9, AH: 10 },
  cat: { CROUCH: 4, WIG: 5, LOOK: 6, LIE: 7 },
  cock: { LOOK: 4, SIT: 5 },
};
const painted = (frames) => ({ frames, pal: TOWER_PAL });
const ART = { donkey: painted(DONKEY), dog: painted(DOG), cat: painted(CAT), cock: painted(COCK), drop: painted([["gg", "gg"]]) };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "cloudy", "clear-night", "windy", "windy-variant"], phase: ["dusk", "night"] };

// px behind the donkey's middle: each one's place, the dog's up on its back; how high that is
const BEHIND = [0, 46, 82, 116], BACK_AT = 10, BACK_UP = 10, SPEED = 62, STEP = 25;

// the drops of a sneeze: how far, from where, how much up, px
const SPRAY = [[36, 1, 3], [31, 0, 12], [19, -2, 18], [23, 3, 1], [17, 0, 8]];

// the row walks px on, in short pieces: a turn of the weather is seen soon
const march = async (S, list, px) => {
  const n = Math.max(1, Math.ceil(px / STEP));
  for (let i = 0; i < n; i++) await S.go(Promise.all(list.map((a) => S.walk(a, S.leg, a.x + (S.d * px) / n, SPEED))));
};

// the dog off the donkey's back, backwards
const hopOff = (S, [donkey, dog]) => {
  const e = dog.d, hop = S.jump(dog, donkey.x - S.d * BEHIND[1], S.y, 6, F.dog.LEAP, 450);
  S.pose(dog, F.dog.LEAP, e);
  return hop;
};

function play(run) {
  return skit(run, {
    w: 210, h: 30, max: 380, speed: SPEED, cycle: 400,
    async leave(S) {
      if (S.row[1].y < S.y) await $(hopOff(S, S.row));
      for (const a of S.row) S.walk(a, S.leg, a.x + S.d * 160, 70);
      await $(S.wait(1700));
    },
  }, async (S) => {
    const sp = sprites();
    const donkey = S.add(sp.donkey, "donkey"), dog = S.add(sp.dog, "dog"), cat = S.add(sp.cat, "cat"), cock = S.add(sp.cock, "cockerel");
    const row = S.row = [donkey, dog, cat, cock], start = S.X(0) - S.d * 34;
    row.forEach((a, i) => S.place(a, start - S.d * BEHIND[i], S.y, S.d));
    const pause = (ms) => S.go(S.wait(ms));
    const down = async () => {
      await S.go(hopOff(S, row));
      S.land(dog);
    };
    const lie = (a, f) => {
      S.pose(a, f);
      S.land(a);
      S.pose(a, f);
    };
    const stand = (...list) => { for (const a of list) S.pose(a, 0, S.d); };
    const up = async () => {
      S.pose(dog, F.dog.CROUCH);
      await pause(550);
      await S.go(S.jump(dog, donkey.x - S.d * BACK_AT, S.y - BACK_UP, 6, F.dog.LEAP, 460));
      S.land(dog);
    };
    // the eyes shut, the head back, a beat (ms), a jolt forward and a spray from the nose (px up), towards e
    const sneeze = async (a, ah, f, nose, ms = 900, e = S.d) => {
      S.pose(a, ah, e);
      await pause(400);
      S.pose(a, f.SNIFF);
      await pause(ms);
      S.pose(a, f.CHOO);
      for (const [dx, y, up] of SPRAY) rise(run, S.floor, sp.drop, a.x + e * (a.w / 2 + 3), S.y - nose + y, { dx: e * dx, up, ms: 900 });
      await S.go(S.slide(a, a.x + e * 5, 80));
    };
    const look = (...list) => { for (const a of list) S.pose(a, a === dog ? F.dog.LOOK : a === cat ? F.cat.LOOK : F.cock.LOOK); };

    await march(S, row, Math.abs(S.X(Math.max(0.62, 165 / S.wide)) - start));
    await pause(500);
    lie(donkey, F.donkey.LIE);
    await pause(700);
    await up(); // two high
    await pause(900);
    await S.go(S.hold([[cat, F.cat.CROUCH]], 600));
    await S.go(S.hold([[cat, [F.cat.WIG, F.cat.CROUCH]]], 1400, 230)); // it wiggles
    await sneeze(donkey, F.donkey.PROUD, F.donkey, 6);
    look(cat);
    await down();
    await pause(250);
    S.pose(donkey, F.donkey.LIE);
    look(dog, cat, cock);
    await pause(1200);
    stand(dog, cat, cock);
    await pause(400);
    await up(); // once more
    await pause(600);
    await S.go(S.hold([[cat, [F.cat.CROUCH, F.cat.WIG]]], 900, 230));
    await sneeze(dog, F.dog.AH, F.dog, 24, 1200, -S.d); // it turns away from the donkey first, so the cat gets it
    S.pose(cat, F.cat.CROUCH);
    await pause(550);
    await down();
    S.pose(donkey, F.donkey.TURN);
    look(cat, cock);
    await pause(1200);
    S.pose(donkey, F.donkey.LIE);
    stand(dog, cat, cock);
    await pause(500);
    if (S.rare) { // they give up: a tower lying down
      for (const [a, f] of [[dog, F.dog.LIE], [cat, F.cat.LIE], [cock, F.cock.SIT]]) {
        lie(a, f);
        await pause(500);
      }
      S.pose(donkey, F.donkey.PROUD);
      await pause(2500);
    }
    stand(...row);
    await pause(600);
    await march(S, row, Math.abs(S.X(1) - cock.x) + cock.w);
  });
}

defineSeason({
  id: "bremen-tower",
  name: "The tower of Bremen",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "dusk", band: "mild" },
    actor: { name: "the donkey", select: '[data-sf-actor="donkey"]' },
  },
  internals: { WHEN, F, ART, sprites },
});
